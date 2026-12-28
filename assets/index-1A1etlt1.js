(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,F=35840,te=35841,I=35842,ne=35843,re=36196,ie=37492,ae=37496,oe=37488,se=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,et=36283,tt=36284,nt=36285,rt=36286,it=2300,at=2301,L=2302,ot=2303,st=2400,ct=2401,R=2402,lt=3200,ut=`srgb`,z=`srgb-linear`,dt=`linear`,ft=`srgb`,pt=7680,mt=7682,ht=35044,gt=`300 es`,_t=2e3;function vt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xt(){let e=bt(`canvas`);return e.style.display=`block`,e}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,B(...e))}function Et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function sn(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new U,gn=new mn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new W,vn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:z,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?dt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[z]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=bt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new U,rr=class r extends tn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=on(),this.name=``,this.source=new En(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cr=class extends rr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new U,dr=new lr,fr=new U(0,0,0),pr=new U(1,1,1),mr=new U,hr=new U,gr=new U,_r=new lr,vr=new mn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new U,Cr=new mn,wr=new lr,Tr=new U,Er=new U,ei=new U,ti=new mn,ni=new U(1,0,0),ri=new U(0,1,0),ii=new U(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new yr,r=new mn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new W}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new U(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var yi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=cn(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=hi[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return bn.workingToColorSpace(bi.copy(this),e),Math.round(sn(bi.r*255,0,255))*65536+Math.round(sn(bi.g*255,0,255))*256+Math.round(sn(bi.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ut){bn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=ln(gi.h,_i.h,t),r=ln(gi.s,_i.s,t),i=ln(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new yi;yi.NAMES=hi;var xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new U,aa=new ir,oa=new ir,sa=new ir,ca=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),!wa(Ca,pa,ma,ha,ba)))return!1;ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return wa(t,pa,ma,ha,ba)?(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],wa(t,pa,ma,ha,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new U,new U,new U,new U,new U,new U,new U,new U],da=new U,fa=new la,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=new U,Ca=[1,0,0,0,1,0,0,0,1];function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new U,Ea=new H,eo=0,to=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint8Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new la,oo=new U,so=new U,co=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new lr,fo=new di,po=new U,mo=new la,ho=new la,go=new U,_o=new U,vo=new U,yo=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vt(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,mo.min),vo.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(mo.min,ho.min),vo.addVectors(mo.max,ho.max),mo.expandByPoint(_o),mo.expandByPoint(vo)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ht,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=on()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var So=new U,Co=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix4(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyNormalMatrix(e),this.setXYZ(t,So.x,So.y,So.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.transformDirection(e),this.setXYZ(t,So.x,So.y,So.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new to(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},wo=new U,To=new U,Eo=new W,es=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wo.subVectors(n,t).cross(To.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eo.getNormalMatrix(e),r=this.coplanarPoint(wo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ts=0,ns=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pt,this.stencilZFail=pt,this.stencilZPass=pt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new es().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rs=new U,is=new U,as=new U,os=new U,ss=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){is.copy(e).add(t).multiplyScalar(.5),as.copy(t).sub(e).normalize(),os.copy(this.origin).sub(is);let i=e.distanceTo(t)*.5,a=-this.direction.dot(as),o=os.dot(this.direction),s=-os.dot(as),c=os.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(is).addScaledVector(as,d),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),r=rs.dot(rs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,I=E-ee*D,ne=O-P*A,re=k-ee*A,ie=j-P*N,ae=M-ee*N,oe=ie*re-ae*ne,se=te*ae-I*ie,ce=ne*I-re*te;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=F*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cs=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new yi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ls=new lr,us=new ss,ds=new co,fs=new U,ps=new U,ms=new U,hs=new U,gs=new U,_s=new U,vs=new U,ys=new H,bs=new H,xs=new H,Ss=new ir,Cs=new ir,ws=new U,Ts=new U,Es=class extends di{constructor(e=new yo,t=new cs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ss.fromBufferAttribute(a[e],t),o?Cs.addScaledVector(Ss,r):Cs.addScaledVector(Ss.sub(n),r))}n.add(Cs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(i),us.copy(e.ray).recast(e.near),ds.containsPoint(us.origin)===!1&&(us.intersectSphere(ds,fs)===null||us.origin.distanceToSquared(fs)>(e.far-e.near)**2)||(ls.copy(i).invert(),us.copy(e.ray).applyMatrix4(ls),(n.boundingBox===null||us.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=tc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=tc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=tc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=tc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ec(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ts.copy(s),Ts.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ts);return c<n.near||c>n.far?null:{distance:c,point:Ts.clone(),object:e}}function tc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ps),e.getVertexAttribute(`position`,c,ms),e.getVertexAttribute(`position`,l,hs);let u=ec(e,t,n,r,ps,ms,hs,ws);if(u){let t=new U;ca.getBarycoord(ws,ps,ms,hs,t),i&&(e.getVertexAttribute(`uv`,s,ys),e.getVertexAttribute(`uv`,c,bs),e.getVertexAttribute(`uv`,l,xs),u.uv=new H().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ys),e.getVertexAttribute(`uv1`,c,bs),e.getVertexAttribute(`uv1`,l,xs),u.uv1=new H().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z)),o&&(e.getVertexAttribute(`normal`,s,gs),e.getVertexAttribute(`normal`,c,_s),e.getVertexAttribute(`normal`,l,vs),u.normal=new U().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};ca.getNormal(ps,ms,hs,n.normal),u.face=n,u.barycoord=t}return u}var nc=class extends rr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rc=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ic=new co,ac=new H(.5,.5),oc=new U,sc=class{constructor(e=new es,t=new es,n=new es,r=new es,i=new es,a=new es){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ic.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ic.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ic)}intersectsSprite(e){return ic.center.set(0,0,0),ic.radius=.7071067811865476+ac.distanceTo(e.center),ic.applyMatrix4(e.matrixWorld),this.intersectsSphere(ic)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oc.x=r.normal.x>0?e.max.x:e.min.x,oc.y=r.normal.y>0?e.max.y:e.min.y,oc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cc=new lr,lc=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sc),n[e].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uc=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new yi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dc=new lr,fc=new ss,pc=new co,mc=new U,hc=class extends di{constructor(e=new yo,t=new uc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=i,e.ray.intersectsSphere(pc)===!1)return;dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);mc.fromBufferAttribute(l,n),gc(mc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)mc.fromBufferAttribute(l,a),gc(mc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gc(e,t,n,r,i,a,o){let s=fc.distanceSqToPoint(e);if(s<n){let n=new U;fc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _c=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yc=class extends rr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bc=class extends yc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xc=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sc=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cc=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new lr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(sn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(sn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tc=class extends wc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ec=class extends Tc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function el(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var tl=new U,nl=new U,rl=new el,il=new el,al=new el,ol=class extends wc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(nl.subVectors(r[0],r[1]).add(r[0]),c=nl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(tl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=tl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),rl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),il.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),al.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(rl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),il.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),al.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(rl.calc(s),il.calc(s),al.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function cl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ll(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ul=class extends wc{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ll(e,r.x,i.x,a.x,o.x),ll(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends wc{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ll(e,r.x,i.x,a.x,o.x),ll(e,r.y,i.y,a.y,o.y),ll(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends wc{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends wc{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends wc{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cl(e,r.x,i.x,a.x),cl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends wc{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cl(e,r.x,i.x,a.x),cl(e,r.y,i.y,a.y),cl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends wc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(sl(o,s.x,c.x,l.x,u.x),sl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},_l=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:ol,CubicBezierCurve:ul,CubicBezierCurve3:dl,EllipseCurve:Tc,LineCurve:fl,LineCurve3:pl,QuadraticBezierCurve:ml,QuadraticBezierCurve3:hl,SplineCurve:gl}),vl=class extends wc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new _l[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new _l[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},yl=class extends vl{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fl(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ml(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ul(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new gl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Tc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bl=class extends yl{constructor(e){super(e),this.uuid=on(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new yl().fromJSON(n))}return this}};function xl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Sl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=nu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return wl(a,o,n,s,c,l,0),o}function Sl(e,t,n,r,i){let a;if(i===Eu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Cu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Cu(i/r|0,e[i],e[i+1],a);return a&&hu(a,a.next)&&(wu(a),a=a.next),a}function Cl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(hu(n,n.next)||mu(n.prev,n,n.next)===0)){if(wu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function wl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&su(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?El(e,r,i,a):Tl(e))t.push(c.i,e.i,l.i),wu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=eu(Cl(e),t),wl(e,t,n,r,i,a,2)):o===2&&tu(e,t,n,r,i,a):wl(Cl(e),t,n,r,i,a,1);break}}}function Tl(e){let t=e.prev,n=e,r=e.next;if(mu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&fu(i,s,a,c,o,l,m.x,m.y)&&mu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function El(e,t,n,r){let i=e.prev,a=e,o=e.next;if(mu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=lu(p,m,t,n,r),v=lu(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fu(s,u,c,d,l,f,y.x,y.y)&&mu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fu(s,u,c,d,l,f,b.x,b.y)&&mu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fu(s,u,c,d,l,f,y.x,y.y)&&mu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fu(s,u,c,d,l,f,b.x,b.y)&&mu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function eu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!hu(r,i)&&gu(r,n,n.next,i)&&bu(r,i)&&bu(i,r)&&(t.push(r.i,n.i,i.i),wu(n),wu(n.next),n=e=i),n=n.next}while(n!==e);return Cl(n)}function tu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&pu(o,e)){let s=Su(o,e);o=Cl(o,o.next),s=Cl(s,s.next),wl(o,t,n,r,i,a,0),wl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function nu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Sl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(uu(o))}i.sort(ru);for(let e=0;e<i.length;e++)n=iu(i[e],n);return n}function ru(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function iu(e,t){let n=au(e,t);if(!n)return t;let r=Su(n,e);return Cl(r,r.next),Cl(n,n.next)}function au(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(hu(e,n))return n;do{if(hu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&du(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);bu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ou(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ou(e,t){return mu(e.prev,e,t.prev)<0&&mu(t.next,e,e.next)<0}function su(e,t,n,r){let i=e;do i.z===0&&(i.z=lu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,cu(i)}function cu(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function lu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function uu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function du(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function fu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&du(e,t,n,r,i,a,o,s)}function pu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!yu(e,t)&&(bu(e,t)&&bu(t,e)&&xu(e,t)&&(mu(e.prev,e,t.prev)||mu(e,t.prev,t))||hu(e,t)&&mu(e.prev,e,e.next)>0&&mu(t.prev,t,t.next)>0)}function mu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function hu(e,t){return e.x===t.x&&e.y===t.y}function gu(e,t,n,r){let i=vu(mu(e,t,n)),a=vu(mu(e,t,r)),o=vu(mu(n,r,e)),s=vu(mu(n,r,t));return!!(i!==a&&o!==s||i===0&&_u(e,n,t)||a===0&&_u(e,r,t)||o===0&&_u(n,e,r)||s===0&&_u(n,t,r))}function _u(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function vu(e){return e>0?1:e<0?-1:0}function yu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&gu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function bu(e,t){return mu(e.prev,e,e.next)<0?mu(e,t,e.next)>=0&&mu(e,e.prev,t)>=0:mu(e,t,e.prev)<0||mu(e,e.next,t)<0}function xu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Su(e,t){let n=Tu(e.i,e.x,e.y),r=Tu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Cu(e,t,n,r){let i=Tu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function wu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Tu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ed=class{static triangulate(e,t,n=2){return xl(e,t,n)}},td=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];nd(e),rd(n,e);let a=e.length;t.forEach(nd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,rd(n,t[e]);let o=ed.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function nd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var id=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ad=class e extends yo{constructor(e=new bl([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;td.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];td.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=td.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return od(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function od(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var sd=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function cd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ud(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ud(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ld(e){let t={};for(let n=0;n<e.length;n++){let r=cd(e[n]);for(let e in r)t[e]=r[e]}return t}function ud(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var pd={clone:cd,merge:ld},md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gd=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cd(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new yi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_d=class extends gd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vd=class extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new yi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yd=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=lt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bd=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Cd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wd=class extends Cd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:st,endingEnd:st}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ct:i=e,o=2*t-n;break;case R:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ct:a=e,s=2*n-t;break;case R:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Td=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ed=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ef=class extends Cd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=rf(n,t,g,y,r);i[p]=tf(x,o,_,b,m)}return i}};function tf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function nf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function rf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=tf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=nf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var af=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xd(t,this.TimeBufferType),this.values=xd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xd(e.times,Array),values:xd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sd(e.settings)&&(n.settings={inTangents:xd(e.settings.inTangents,Array),outTangents:xd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ef(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case it:t=this.InterpolantFactoryMethodDiscrete;break;case at:t=this.InterpolantFactoryMethodLinear;break;case L:t=this.InterpolantFactoryMethodSmooth;break;case ot:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return it;case this.InterpolantFactoryMethodLinear:return at;case this.InterpolantFactoryMethodSmooth:return L;case this.InterpolantFactoryMethodBezier:return ot}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sd(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sd(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===L,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function of(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function sf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}af.prototype.ValueTypeName=``,af.prototype.TimeBufferType=Float32Array,af.prototype.ValueBufferType=Float32Array,af.prototype.DefaultInterpolation=at;var cf=class extends af{constructor(e,t,n){super(e,t,n)}};cf.prototype.ValueTypeName=`bool`,cf.prototype.ValueBufferType=Array,cf.prototype.DefaultInterpolation=it,cf.prototype.InterpolantFactoryMethodLinear=void 0,cf.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends af{constructor(e,t,n,r){super(e,t,n,r)}};lf.prototype.ValueTypeName=`color`;var uf=class extends af{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`number`;var df=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ff=class extends af{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new df(this.times,this.values,this.getValueSize(),e)}};ff.prototype.ValueTypeName=`quaternion`,ff.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends af{constructor(e,t,n){super(e,t,n)}};pf.prototype.ValueTypeName=`string`,pf.prototype.ValueBufferType=Array,pf.prototype.DefaultInterpolation=it,pf.prototype.InterpolantFactoryMethodLinear=void 0,pf.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends af{constructor(e,t,n,r){super(e,t,n,r)}};mf.prototype.ValueTypeName=`vector`;var hf=new U,gf=new mn,_f=new U,vf=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hf,gf,_f),_f.x===1&&_f.y===1&&_f.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hf,gf,_f.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hf,gf,_f),_f.x===1&&_f.y===1&&_f.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hf,gf,_f.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yf=new U,bf=new H,xf=new H,Sf=class extends vf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yf.x,yf.y).multiplyScalar(-e/yf.z),yf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yf.x,yf.y).multiplyScalar(-e/yf.z)}getViewSize(e,t){return this.getViewBounds(e,bf,xf),t.subVectors(xf,bf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cf=class extends vf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wf=class extends yo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Tf=-90,Ef=1,ep=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sf(Tf,Ef,e,t);r.layers=this.layers,this.add(r);let i=new Sf(Tf,Ef,e,t);i.layers=this.layers,this.add(i);let a=new Sf(Tf,Ef,e,t);a.layers=this.layers,this.add(a);let o=new Sf(Tf,Ef,e,t);o.layers=this.layers,this.add(o);let s=new Sf(Tf,Ef,e,t);s.layers=this.layers,this.add(s);let c=new Sf(Tf,Ef,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tp=class extends Sf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},np=RegExp(`[\\[\\]\\.:\\/]`,`g`),rp=`[^\\[\\]\\.:\\/]`,ip=`((?:WC+[\\/:])*)`.replace(`WC`,rp),ap=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rp),op=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rp),sp=RegExp(`^`+ip+`([^\\[\\]:\\/]+)?`+ap+op+`$`),cp=[`material`,`materials`,`bones`,`map`],lp=[`__proto__`,`constructor`,`prototype`],up=class{constructor(e,t,n){let r=n||dp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(np,``)}static parseTrackName(e){let t=sp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lp.includes(r)||lp.includes(n.objectIndex)||lp.includes(i)||lp.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dp.Composite=up,dp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dp.prototype.GetterByBindingType=[dp.prototype._getValue_direct,dp.prototype._getValue_array,dp.prototype._getValue_arrayElement,dp.prototype._getValue_toArray],dp.prototype.SetterByBindingTypeAndVersioning=[[dp.prototype._setValue_direct,dp.prototype._setValue_direct_setNeedsUpdate,dp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dp.prototype._setValue_array,dp.prototype._setValue_array_setNeedsUpdate,dp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dp.prototype._setValue_arrayElement,dp.prototype._setValue_arrayElement_setNeedsUpdate,dp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dp.prototype._setValue_fromArray,dp.prototype._setValue_fromArray_setNeedsUpdate,dp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fp=new lr,pp=class{constructor(e,t,n=0,r=1/0){this.ray=new ss(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return fp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fp),this}intersectObject(e,t=!0,n=[]){return hp(e,this,n,t),n.sort(mp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)hp(e[r],this,n,t);return n.sort(mp),n}};function mp(e,t){return e.distance-t.distance}function hp(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)hp(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var gp=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function _p(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=sn(e,-65504,65504),gp.floatView[0]=e;let t=gp.uint32View[0],n=t>>23&511;return gp.baseTable[n]+((t&8388607)>>gp.shiftTable[n])}function vp(e){let t=e>>10;return gp.uint32View[0]=gp.mantissaTable[gp.offsetTable[t]+(e&1023)]+gp.exponentTable[t],gp.floatView[0]}var yp=class{static toHalfFloat(e){return _p(e)}static fromHalfFloat(e){return vp(e)}};function bp(e,t,n,r){let i=xp(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case ne:return Math.max(e,16)*Math.max(t,8)/4;case F:case I:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xp(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Sp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},wp=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sc(5,5,5),i=new gd({name:`CubemapFromEquirect`,uniforms:cd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Es(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ep(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ep(1,10,null),this._boxMesh=new Es(new Sc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ep(e,t,n){return new wp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:z,depthBuffer:n})}function em(e,t,n){return new gd({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tm(e){return em(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nm(e){return em(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rm=256,im=256,am=512,om=class{constructor(e){this._cubeMapGenerator=new Tp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),rm),s=Math.min(2*a,im),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ep(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sm());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),im),am);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ep(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sm(){return em(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var q={common:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},cm={basic:{uniforms:ld([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:ld([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new yi(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:ld([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new yi(0)},specular:{value:new yi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:ld([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new yi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:ld([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new yi(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:ld([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:ld([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:ld([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:ld([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:ld([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:ld([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:ld([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:ld([q.lights,q.fog,{color:{value:new yi(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};cm.physical={uniforms:ld([cm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new yi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new yi(0)},specularColor:{value:new yi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var lm={r:0,b:0,g:0},um=new lr,dm=new W;dm.set(-1,0,0,0,1,0,0,0,1);function fm(e,t,n,r,i,a){let o=new yi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new om(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(lm,fd(e)),n.buffers.color.setClear(lm.r,lm.g,lm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Es(new Sc(1,1,1),new gd({name:`BackgroundCubeMaterial`,uniforms:cd(cm.backgroundCube.uniforms),vertexShader:cm.backgroundCube.vertexShader,fragmentShader:cm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dm),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==ft,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Es(new id(2,2),new gd({name:`BackgroundMaterial`,uniforms:cd(cm.background.uniforms),vertexShader:cm.background.vertexShader,fragmentShader:cm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==ft,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function pm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function mm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function gm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new es,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _m=256,vm=3,ym=20,bm=256,xm=16,Sm=3,Cm=new U,wm=new yi,Tm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(wm));let h=new ep(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_m,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_m:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ep(e,!1,!1),n=Math.log2(e)-vm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ep(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Em(),this._integrationMaterial=eh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Sm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=th());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Em(){return em(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eh(){return em(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function th(){return em(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ym}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function nh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new wp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Tm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Tm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ih(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ah(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function oh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function sh(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new sr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ch(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uh(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new _d({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Es(u,d),p=new Cf(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var dh=new rr,fh=new yc(1,1),ph=new bc(1),mh=new sr,hh=new cr,gh=new _c,_h=[],vh=[],yh=new Float32Array(16),bh=new Float32Array(9),xh=new Float32Array(4);function Sh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_h[i];if(a===void 0&&(a=new Float32Array(i),_h[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ch(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Th(e,t){let n=vh[t];n===void 0&&(n=new Int32Array(t),vh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2fv(this.addr,t),wh(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ch(n,t))return;e.uniform3fv(this.addr,t),wh(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4fv(this.addr,t),wh(n,t)}}function rg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;xh.set(r),e.uniformMatrix2fv(this.addr,!1,xh),wh(n,r)}}function ig(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;bh.set(r),e.uniformMatrix3fv(this.addr,!1,bh),wh(n,r)}}function ag(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;yh.set(r),e.uniformMatrix4fv(this.addr,!1,yh),wh(n,r)}}function og(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2iv(this.addr,t),wh(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ch(n,t))return;e.uniform3iv(this.addr,t),wh(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4iv(this.addr,t),wh(n,t)}}function ug(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2uiv(this.addr,t),wh(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ch(n,t))return;e.uniform3uiv(this.addr,t),wh(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4uiv(this.addr,t),wh(n,t)}}function mg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?mg(fh):dh,n.setTexture2D(t||a,i)}function gg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hh,i)}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?mg(ph):gh,n.setTextureCube(t||a,i)}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mh,i)}function yg(e){switch(e){case 5126:return Eh;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return rg;case 35675:return ig;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return sg;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function bg(e,t){e.uniform1fv(this.addr,t)}function xg(e,t){let n=Sh(t,this.size,2);e.uniform2fv(this.addr,n)}function Sg(e,t){let n=Sh(t,this.size,3);e.uniform3fv(this.addr,n)}function Cg(e,t){let n=Sh(t,this.size,4);e.uniform4fv(this.addr,n)}function wg(e,t){let n=Sh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Tg(e,t){let n=Sh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Eg(e,t){let n=Sh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e_(e,t){e.uniform1iv(this.addr,t)}function t_(e,t){e.uniform2iv(this.addr,t)}function n_(e,t){e.uniform3iv(this.addr,t)}function r_(e,t){e.uniform4iv(this.addr,t)}function i_(e,t){e.uniform1uiv(this.addr,t)}function a_(e,t){e.uniform2uiv(this.addr,t)}function o_(e,t){e.uniform3uiv(this.addr,t)}function s_(e,t){e.uniform4uiv(this.addr,t)}function c_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i),o;Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?mg(fh):dh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function l_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hh,a[e])}function u_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i),o;Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?mg(ph):gh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function d_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mh,a[e])}function f_(e){switch(e){case 5126:return bg;case 35664:return xg;case 35665:return Sg;case 35666:return Cg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return r_;case 5125:return i_;case 36294:return a_;case 36295:return o_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}var p_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}},m_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},h_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g_=/(\w+)(\])?(\[|\.)?/g;function __(e,t){e.seq.push(t),e.map[t.id]=t}function v_(e,t,n){let r=e.name,i=r.length;for(g_.lastIndex=0;;){let a=g_.exec(r),o=g_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){__(n,l===void 0?new p_(s,e,t):new m_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h_(s),__(n,e)),n=e}}}var y_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);v_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function b_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var x_=37297,S_=0;function C_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var w_=new W;function T_(e){bn._getMatrix(w_,bn.workingColorSpace,e);let t=`mat3( ${w_.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case dt:return[t,`LinearTransferOETF`];case ft:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function E_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+C_(e.getShaderSource(t),r)}return i}var e1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t1=new U;function n1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function r1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function i1(e){return e!==``}function a1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function o1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function c1(e){return e.replace(s1,l1)}function l1(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return c1(n)}var u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d1(e){return e.replace(u1,f1)}function f1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function p1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var m1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},h1={302:`ENVMAP_MODE_REFRACTION`},g1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return m1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:h1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:g1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(i1).join(`
`),p=n1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i1).join(`
`)).length>0&&(g+=`
`)):(h=[p1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(i1).join(`
`),g=[p1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e1[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=T_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(t1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t1.x.toFixed(4)}, ${t1.y.toFixed(4)}, ${t1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(i1).join(`
`)),o=c1(o),o=a1(o,n),o=o1(o,n),s=c1(s),s=a1(s,n),s=o1(s,n),o=d1(o),s=d1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=b_(i,i.VERTEX_SHADER,v),x=b_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E_(i,b,`vertex`),n=E_(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new y_(i,m),w=r1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,x_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=S_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var v1=0,y1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new b1(e),t.set(e,n)),n}},b1=class{constructor(e){this.id=v1++,this.code=e,this.usedTimes=0}};function x1(e,t,n,r,i,a){let o=new br,s=new y1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=cm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,te=!!x,I=te&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,R=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:I,envMapMaxLod:I?lt.length-1:null,envMapSize:I?lt[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=cm[t];n=pd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function S1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function C1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function w1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||C1),r.length>1&&r.sort(t||w1),i.length>1&&i.sort(t||w1)}}}function E1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new T1,e.set(t,[i])):n>=r.length?(i=new T1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function e0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new yi};break;case`SpotLight`:n={position:new U,direction:new U,color:new yi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new yi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new yi,groundColor:new yi};break;case`RectAreaLight`:n={color:new yi,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function t0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var n0=0;function r0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i0(e){let t=new e0,n=t0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a0(e){let t=new i0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a0(e),t.set(n,[a])):r>=i.length?(a=new a0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l0=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],u0=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],d0=new lr,f0=new U,p0=new U;function m0(e,t,n){let i=new sc,a=new H,s=new H,c=new ir,l=new yd,u=new bd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new gd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:s0,fragmentShader:c0}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new yo;y.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Es(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new yc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new wp(a.x),p.map.depthTexture=new bc(a.x,m)):(p.map=new or(a.x,a.y),p.map.depthTexture=new yc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f0.setFromMatrixPosition(d.matrixWorld),e.position.copy(f0),p0.copy(e.position),p0.add(l0[t]),e.up.copy(u0[t]),e.lookAt(p0),e.updateMatrixWorld(),n.makeTranslation(-f0.x,-f0.y,-f0.z),d0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(d0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h0(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new ir().fromArray(ee),I=new ir().fromArray(F);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g0(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):bt(`canvas`)}function O(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?dt:bn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,te),F(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,I),F(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ne(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let de={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},fe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},pe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function me(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,de[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,de[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,de[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,fe[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,fe[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,pe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function he(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te),ee(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ge(r.start,t.width,4),c=ge(n.start,t.width,4);r.start<=o+1&&s===c&&ge(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ve(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=he(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=bn.getPrimaries(bn.workingColorSpace),n=t.colorSpace===``?null:bn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=et(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=M(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);me(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=P(t,s);if(t.isDepthTexture)f=N(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&_e(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=bp(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=bp(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=tt(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=tt(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n){if(t.image.length!==6)return;let r=he(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=bn.getPrimaries(bn.workingColorSpace),o=t.colorSpace===``?null:bn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=et(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h),C;if(me(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=tt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Te(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function xe(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Se(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ue(t.depthTexture,0):le(t.depthTexture,0);let o=i.__webglTexture,s=Te(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Se(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Se(t.__webglFramebuffer[0],e,0):Se(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),xe(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),xe(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=le,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ue,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&be(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ce(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,I),ee(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ee(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Te(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),xe(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),me(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)be(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),me(o,r),be(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),me(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else be(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ce(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Ee(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(we.length=0,we.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&we.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,we))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function _0(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`,b0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gd({vertexShader:v0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Es(new id(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x0=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new b0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,k=null,A=null,j=new Sf;j.viewport=new ir;let M=new Sf;M.viewport=new ir;let N=[j,M],P=new tp,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new yc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;re(P,i);for(let e=0;e<a.length;e++)re(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,P,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new Sp;oe.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Sf,o.layers.enable(n),o.viewport=new ir,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new xc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},S0=new lr,C0=new W;C0.set(-1,0,0,0,1,0,0,0,1);function w0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function T0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ev=null;function tv(){return ev===null&&(ev=new nc(E0,16,16,k,g),ev.name=`DFG_LUT`,ev.minFilter=o,ev.magFilter=o,ev.wrapS=t,ev.wrapT=t,ev.generateMipmaps=!1,ev.needsUpdate=!0),ev}var nv=class{constructor(e={}){let{canvas:t=xt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,M=null,N=[],P=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=ut;let ae=0,oe=0,se=null,ce=-1,le=null,ue=new ir,de=new ir,fe=null,pe=new yi(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new ir(0,0,he,ge),xe=new ir(0,0,he,ge),Se=!1,Ce=new sc,we=new lc,Te=!1,Ee=!1,et=new lr,tt=new U,nt=new ir,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return se===null?_e:1}let L=n;function ot(e,n){return t.getContext(e,n)}let st,ct,R,lt,z,dt,ft,pt,mt,ht,gt,vt,yt,bt,St,wt,Tt,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),L===null){let t=`webgl2`;if((L=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),V(`WebGLRenderer: `+e.message),e}function sn(){st=new rh(L),st.init(),rn=new _0(L,st),ct=new hm(L,st,e,rn),R=new h0(L,st),ct.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),ne=L.createFramebuffer(),re=L.createFramebuffer(),ie=L.createFramebuffer(),lt=new oh(L),z=new S1,dt=new g0(L,st,R,z,ct,rn,lt),ft=new nh(F),pt=new Cp(L),an=new pm(L,pt),mt=new ih(L,pt,lt,an),ht=new ch(L,mt,pt,an,lt),en=new sh(L,ct,dt),St=new gm(z),gt=new x1(F,ft,st,ct,an,St),vt=new w0(F,z),yt=new E1,bt=new o0(st),Tt=new fm(F,ft,R,ht,x,s),wt=new m0(F,ht,ct),on=new T0(L,lt,ct,R),tn=new mm(L,st,lt),nn=new ah(L,st,lt),lt.programs=gt.programs,F.capabilities=ct,F.extensions=st,F.properties=z,F.renderLists=yt,F.shadowMap=wt,F.state=R,F.info=lt}S!==1009&&(ee=new uh(S,t.width,t.height,o,r,i));let cn=new x0(F,L);this.xr=cn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){cn.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=C.has(t)}if(e){let e=se.texture.type,t=w.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),ee!==null&&ee.dispose(),Tt.dispose(),yt.dispose(),bt.dispose(),dt.dispose(),z.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),an.dispose(),on.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,hn),gn.stop()};function ln(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),te=!0}function un(){Ct(`WebGLRenderer: Context Restored.`),te=!1;let e=lt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;sn(),lt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function dn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=er(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=pt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*at()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*at()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Te===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),M=bt.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Ee=this.localClippingEnabled,(Te=St.init(this.clippingPlanes,Ee))===!0&&St.setGlobalState(this.clippingPlanes,t),I!==null&&wt.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),M=P.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let H=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new Sp;gn.setAnimationLoop(function(e){H&&H(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){H=e,cn.setAnimationLoop(e),e===null?gn.stop():gn.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;I!==null&&I.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=ee!==null&&(se===null||n)&&ee.begin(F,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,se),M=bt.get(e,P.length),M.init(t),M.state.textureUnits=dt.getTextureUnits(),P.push(M),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,_t,t.reversedDepth),Ee=this.localClippingEnabled,Te=St.init(this.clippingPlanes,Ee),k=yt.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&W(e,t,-1/0,F.sortObjects)}W(e,t,0,F.sortObjects),k.finish(),I!==null&&I.updateLights(M.state.lightsArray),F.sortObjects===!0&&k.sort(ve,ye),(it=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Tt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&St.beginShadows();let i=M.state.shadowsArray;if(wt.render(i,e,t),Te===!0&&St.endShadows(),(r&&ee.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);it&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(k,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),it&&Tt.render(e),_n(k,e,t)}se!==null&&oe===0&&(dt.updateMultisampleRenderTarget(se),dt.updateRenderTargetMipmap(se)),r&&ee.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),an.resetDefaultState(),ce=-1,le=null,P.pop(),P.length>0?(M=P[P.length-1],dt.setTextureUnits(M.state.textureUnits),Te===!0&&St.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,I!==null&&I.renderEnd()};function W(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=ht.update(e),a=e.material;a.visible&&k.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,nt.z,s,t)}}else a.visible&&k.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)W(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),Te===!0&&St.setGlobalState(F.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(pe),(me=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),it&&Tt.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),Te===!0&&St.setGlobalState(F.clippingPlanes,r),yn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(pe,me),p!==void 0&&(r.viewport=p),F.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=rt);let r=z.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=gt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=y_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e,t,n,r,i){t.isScene!==!0&&(t=rt),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=se===null?F.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:bn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=M.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;St.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wn(r,t,i,s,h):Cn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(T=w=C=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,dt),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,dt),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,dt),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,dt)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,dt),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,dt),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,dt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&en.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=tv()),w){if(E.setValue(L,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&tr(O,T),a&&r.fog===!0&&vt.refreshFogUniforms(O,a),vt.refreshMaterialUniforms(O,r,_e,ge,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}y_.upload(L,Tn(v),O,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(y_.upload(L,Tn(v),O,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,S),on.bind(n,S)}}return S}function tr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).round(),de.copy(xe).multiplyScalar(_e).round(),fe=Se;if(n!==0&&(r=ne),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function nr(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Et(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,re),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ae=0,oe=0,se=null,R.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},rv={E:`W`,W:`E`,N:`N`,S:`S`},iv={N:`S`,S:`N`,E:`E`,W:`W`},av={row(e,t){let[n,r,i,a]=[-e/2,e/2,-t/2,t/2],o=i+t*.385,s=o+6;return{core:[-3.5,o,3.5,s],rooms:[[`great`,`great`,[n,i,-1,o],`S`],[`dining`,`dining`,[-1,i,6,o],`S`],[`kitchen`,`kitchen`,[6,i,r,o],`S`],[`foyer`,`foyer`,[-8,o,-3.5,s],`W`],[`study`,`study`,[n,o,-8,s],`W`],[`primary`,`primary`,[n,s,-4,a],`N`],[`bath`,`bath`,[-4,s,1.5,a],`N`],[`hall`,`hall`,[3.5,o,5.5,s],`E`],[`bed2`,`bed`,[5.5,o,r,s],`E`],[`bed3`,`bed`,[1.5,s,r,a],`N`]],doors:[[`great`,`dining`,`open`],[`dining`,`kitchen`,`open`],[`foyer`,`great`,`wide`],[`foyer`,`study`,`door`,.3],[`foyer`,`primary`,`door`],[`primary`,`bath`,`door`,.3],[`hall`,`dining`,`wide`],[`hall`,`bed2`,`door`,.35],[`hall`,`bed3`,`door`]]}},long(e,t){let[n,r,i,a]=[-e/2,e/2,-t/2,t/2],o=i+t*.36,s=o+6,c=n+e*.32;return{core:[c+4.2,o,c+11,s],rooms:[[`great`,`great`,[n,i,c,o+4.6],`W`],[`dining`,`dining`,[c,i,c+8,o],`S`],[`kitchen`,`kitchen`,[c+8,i,r,o],`S`],[`foyer`,`foyer`,[c,o,c+4.2,s],`W`],[`study`,`library`,[n,o+4.6,c,a],`N`],[`bed2`,`bed`,[c,s,c+4.8,a],`N`],[`bath`,`bath`,[c+4.8,s,c+10,a],`N`],[`primary`,`primary`,[c+10,s,r,a],`N`],[`hall`,`hall`,[c+11,o,c+13,s],`E`],[`bed3`,`bed`,[c+13,o,r,s],`E`]],doors:[[`great`,`dining`,`open`],[`dining`,`kitchen`,`open`],[`foyer`,`dining`,`wide`],[`great`,`study`,`wide`],[`foyer`,`bed2`,`door`],[`bath`,`primary`,`door`,.3],[`hall`,`kitchen`,`wide`],[`hall`,`primary`,`door`],[`hall`,`bed3`,`door`,.35]]}},wide(e,t){let[n,r,i,a]=[-e/2,e/2,-t/2,t/2],o=i+t*.4,s=o+5.6;return{core:[-6,o,1,s],rooms:[[`great`,`great`,[n,i,2,o],`S`],[`kitchen`,`eatin`,[2,i,r,o],`S`],[`study`,`music`,[n,o,-6,s],`W`],[`foyer`,`foyer`,[1,o,5,s],`S`],[`bed2`,`bed`,[5,o,r,s],`E`],[`bed3`,`bed`,[n,s,-4,a],`N`],[`bath`,`bath`,[-4,s,2,a],`N`],[`primary`,`primary`,[2,s,r,a],`N`]],doors:[[`great`,`kitchen`,`open`],[`great`,`study`,`wide`],[`foyer`,`kitchen`,`wide`],[`foyer`,`bed2`,`door`,.35],[`foyer`,`primary`,`door`],[`bath`,`primary`,`door`,.3],[`study`,`bed3`,`door`]]}},half(e,t){let[n,r,i,a]=[-e/2,e/2,-t/2,t/2],o=i+t*.38,s=o+5.6;return{core:[r-3.4,o,r,s],rooms:[[`great`,`great`,[n,i,r-5.6,o],`S`],[`kitchen`,`eatin`,[r-5.6,i,r,o],`S`],[`foyer`,`foyer`,[r-7.4,o,r-3.4,s],`W`],[`bed2`,`bed`,[n,o,r-7.4,s],`W`],[`primary`,`primary`,[n,s,r-6,a],`N`],[`bath`,`bath`,[r-6,s,r,a],`N`]],doors:[[`great`,`kitchen`,`open`],[`foyer`,`great`,`wide`],[`foyer`,`bed2`,`door`,.35],[`foyer`,`primary`,`door`],[`primary`,`bath`,`door`,.3]],party:`E`}}},ov={great:`Great room`,dining:`Dining room`,kitchen:`Kitchen`,eatin:`Kitchen and dining`,foyer:`Foyer`,study:`Study`,library:`Library`,music:`Music room`,primary:`Primary bedroom`,bath:`Primary bath`,hall:`Hall`},sv={S:`South`,N:`North`,E:`East`,W:`West`},cv=[{id:`PH60`,layout:`wide`,size:[27,22.4],at:[.6,.4],z:240.8,f2f:6.6,theme:`walnut`,t:[[`S`,0,.62,3.2],[`W`,0,.42,3],[`N`,.62,1,2.8]],line:`The top of the building. Walnut, dark marble and ceilings of nearly six metres.`},{id:`PH59`,layout:`long`,size:[25.6,21],at:[-1.6,-.6],z:235.4,f2f:5.4,theme:`concrete`,t:[[`W`,.1,.62,3],[`E`,.62,1,2.6]],line:`A Tribeca loft in the sky: raw concrete, steel and one long room along the Hudson.`},{id:`PH58`,layout:`row`,flip:`xy`,size:[25,20.8],at:[1.8,.8],z:230.1,f2f:5.3,theme:`rosewood`,t:[[`N`,.52,1,3],[`E`,.6,1,3]],line:`Rosewood and deep red. The great room turns north, towards the Empire State Building.`},{id:`PH57`,layout:`wide`,flip:`x`,size:[24,20.6],at:[-.8,1.2],z:224.9,f2f:5.2,theme:`coast`,t:[[`S`,.35,1,3]],line:`Pale stone, linen and sea blue, with the harbour straight ahead.`},{id:`PH56`,layout:`long`,flip:`x`,size:[26,21.2],at:[1.2,-1],z:219.7,f2f:5.2,theme:`noir`,t:[[`E`,.05,.62,3],[`S`,.6,1,2.8]],line:`Black oak and bottle green, looking east over the bridges to Brooklyn.`},{id:`PH55`,layout:`row`,size:[25,21],at:[-1.8,.2],z:214.7,f2f:5,theme:`gallery`,t:[[`S`,0,.5,3],[`W`,0,.36,3]],line:`White walls, pale maple and room for big paintings.`},{id:`PH54`,layout:`wide`,flip:`y`,size:[25,20.8],at:[1,-.8],z:209.7,f2f:5,theme:`saddle`,t:[[`N`,.1,.66,3]],line:`Saddle leather, walnut and warm stone, facing Midtown.`},{id:`PH53`,layout:`row`,flip:`x`,size:[27.5,22],at:[-.4,.6],z:204.7,f2f:5,theme:`parquet`,t:[[`E`,0,.62,3.2],[`S`,.4,1,3.2],[`N`,0,.32,2.8]],line:`Herringbone oak, white marble and brass, with a terrace that wraps the kitchen.`},{id:`PH52A`,layout:`half`,size:[15,23],at:[-7.5,0],z:200,f2f:4.7,theme:`oak`,t:[[`W`,.02,.46,3]],line:`The west half of the floor. White oak, bouclé and every sunset.`},{id:`PH52B`,layout:`half`,flip:`x`,size:[15,23],at:[7.5,0],z:200,f2f:4.7,theme:`ink`,t:[[`E`,.02,.46,3],[`N`,.45,.95,2.6]],line:`The east half of the floor. Grey oak and ink-blue velvet.`}],lv=e=>Math.round(e*1e3)/1e3,uv=cv.map(function(e){let t=av[e.layout](...e.size),n=e.flip?.includes(`x`),r=e.flip?.includes(`y`),i=([t,i,a,o])=>(n&&([t,a]=[-a,-t]),r&&([i,o]=[-o,-i]),[t+e.at[0],i+e.at[1],a+e.at[0],o+e.at[1]].map(lv)),a=e=>(n&&(e=rv[e]),r&&(e=iv[e]),e),o=i([-e.size[0]/2,-e.size[1]/2,e.size[0]/2,e.size[1]/2]),s=t.rooms.map(([e,t,n,r])=>({id:e,type:t,r:i(n),front:a(r)}));for(let e of s)e.area=lv((e.r[2]-e.r[0])*(e.r[3]-e.r[1])),e.glass=[`S`,`N`,`E`,`W`].filter(t=>({S:e.r[1]===o[1],N:e.r[3]===o[3],E:e.r[2]===o[2],W:e.r[0]===o[0]})[t]);let c=t.party&&a(t.party);if(c)for(let e of s)e.glass=e.glass.filter(e=>e!==c);for(let e of s)e.name=ov[e.type]??`${sv[e.glass.find(e=>e===`E`||e===`W`)??e.glass[0]]} bedroom`;for(let e of s)e.glass?.length>1&&s.some(t=>t!==e&&t.name===e.name)&&(e.name=`${sv[e.glass.find(e=>e===`N`||e===`S`)]}${sv[e.glass.find(e=>e===`E`||e===`W`)].toLowerCase()} bedroom`);let[l,u,d,f]=o,p=d-l,m=f-u,h=e.t.map(([e,t,n,r])=>({side:e,r:(e===`S`?[l+p*t,u-r,l+p*n,u]:e===`N`?[l+p*t,f,l+p*n,f+r]:e===`W`?[l-r,u+m*t,l,u+m*n]:[d,u+m*t,d+r,u+m*n]).map(lv)})),g=(e,t)=>{let[n,r]=`SN`.includes(e.side)?[e,t]:[t,e];if(!`SN`.includes(n.side)||!`EW`.includes(r.side))return!1;let i=r.side===`W`?n.r[0]===l:n.r[2]===d,a=n.side===`S`?r.r[1]<=u+.3:r.r[3]>=f-.3;return!i||!a?!1:(r.side===`W`?n.r[0]=r.r[0]:n.r[2]=r.r[2],n.side===`S`?r.r[1]=u:r.r[3]=f,!0)},_=[];for(let e of h){let t=_.find(t=>t.some(t=>g(t,e)));t?t.push(e):_.push([e])}let v=_.map((e,t)=>{let n=e.reduce((e,{r:t})=>e+(t[2]-t[0])*(t[3]-t[1]),0),r=[0];for(let{side:t,r:n}of e)for(let e of s){if(!e.glass.includes(t))continue;let i=`EW`.includes(t),a=Math.max(n[+!!i],e.r[+!!i]),o=Math.min(n[i?3:2],e.r[i?3:2]),s={great:1.6,kitchen:1.3,primary:1.2,bath:.1}[e.id]??1;(o-a)*s>r[0]&&(r=[(o-a)*s,e.id,t,lv((a+o)/2),o-a])}return{id:`terrace${t+1}`,type:`terrace`,name:e.length>1?`Wraparound terrace`:`${sv[e[0].side]} terrace`,parts:e,area:lv(n),door:{room:r[1],side:r[2],at:r[3],width:Math.min(3.6,r[4]-.8)}}});return new Set(v.map(e=>e.name)).size<v.length&&v.forEach(e=>{e.name=`${sv[e.parts[0].side]} terrace`}),{id:e.id,floor:+e.id.match(/\d+/)[0],half:e.layout===`half`,theme:e.theme,line:e.line,z:e.z,f2f:e.f2f,ceiling:lv(e.f2f-(e.id===`PH60`?.8:.5)),plate:o,party:c,core:i(t.core),rooms:s,doors:t.doors.map(([e,t,n,r=.5])=>({a:e,b:t,kind:n,p:r})),terraces:v,area:Math.round(s.reduce((e,t)=>e+t.area,0)),outside:Math.round(v.reduce((e,t)=>e+t.area,0))}});function dv(e,t){let n=e.rooms.find(e=>e.id===t.a).r,r=e.rooms.find(e=>e.id===t.b).r,i=(e,t)=>Math.abs(e-t)<.01,a,o,s,c;i(n[2],r[0])||i(n[0],r[2])?(a=`x`,o=i(n[2],r[0])?n[2]:n[0],s=Math.max(n[1],r[1]),c=Math.min(n[3],r[3])):(a=`y`,o=i(n[3],r[1])?n[3]:n[1],s=Math.max(n[0],r[0]),c=Math.min(n[2],r[2]));let l=c-s,u=t.kind===`open`?l:Math.min(t.kind===`wide`?2.6:1.1,l-.5),d=t.kind===`open`?(s+c)/2:Math.min(c-u/2-.25,Math.max(s+u/2+.25,s+l*t.p));return{axis:a,at:o,lo:lv(d-u/2),hi:lv(d+u/2),kind:t.kind,a:t.a,b:t.b}}var fv={note:`The three times of day, shared by the page and by the light bake. sun: compass bearing on the street grid and height, in degrees. skyTurn: where the sky picture is turned to, in full turns. sunlight: strength and colour where the sun hits a surface square on.`,morning:{sky:`sky-morning.webp`,skyTurn:-.0611,skyGain:[.95,1.02,1.14],sun:[112,26],sunlight:[10.4,8.2,5.6],ground:[.3,.28,.25]},sunset:{sky:`sky.webp`,skyTurn:.05,skyGain:[1.5,1.52,1.5]},night:{sky:`sky-night.webp`,skyTurn:.05,skyGain:[.4,.47,.66],sun:[205,34]}},pv=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})();async function mv(e,t,n){let r=new Uint32Array(e,0,1)[0],i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,r))),a=new Uint8Array(e,4+r),o=new ArrayBuffer(i.raw+(-i.raw&3));for(let[e,r,s,c,l,u]of i.z){await n?.();let i=new Uint8Array(o,r,s*c),d=a.subarray(l,l+u);e===`v`?t.decodeVertexBuffer(i,s,c,d):e===`i`?t.decodeIndexBuffer(i,s,c,d):i.set(d)}return{buf:o,at:0,head:i}}var hv=2e4,gv=`?475a3c1b`;async function _v(e,t,n=3){let r=new AbortController,i,a=()=>{clearTimeout(i),i=setTimeout(()=>r.abort(Error(`${e} stopped coming`)),hv)};try{a();let n=await fetch(`./`+e+gv,{signal:r.signal});if(n.ok)return await t(new Response(n.body.pipeThrough(new TransformStream({transform(e,t){a(),t.enqueue(e)}})),n));throw Object.assign(Error(`${e} ${n.status}`),{gone:n.status<500&&n.status!==429})}catch(e){if(e.gone||n<2)throw e}finally{clearTimeout(i)}return await new Promise(e=>setTimeout(e,2e3/n)),_v(e,t,n-1)}var vv=(e=5)=>{let t=performance.now();return async()=>{performance.now()-t<e||(document.hidden||await new Promise(e=>setTimeout(e)),t=performance.now())}},yv=e=>_v(e,e=>e.json()),bv=e=>_v(e,e=>e.arrayBuffer()).then(e=>new Uint8Array(e)),xv=(e,t)=>_v(e,e=>e.blob()).then(e=>createImageBitmap(e,{premultiplyAlpha:`none`,colorSpaceConversion:`none`,...t}));async function Sv(e,t){let n=e=>{let n=+e.headers.get(`content-length`),r=0;return t&&n?e.body.pipeThrough(new TransformStream({transform(e,i){t(Math.min(1,(r+=e.length)/n)),i.enqueue(e)}})):e.body},[r]=await Promise.all([_v(e,e=>new Response(n(e).pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),pv.ready]);return mv(r,pv,vv())}var Cv=`
uniform highp sampler2DArray uAirMap;
uniform float uAir;
const vec3 airMid = vec3(.18087,.21016,.16877); // the average colour of the widest photograph
// what brings the average of each photograph to that one (a table with a variable index would be very slow, see KIT in city.js)
vec3 airEven(int i){ return i == 0 ? airMid / vec3(.20049,.21099,.19292) : i == 1 ? airMid / vec3(.21056,.22389,.20212) : i == 2 ? airMid / vec3(.18823,.22422,.18924) : i == 3 ? airMid / vec3(.20755,.23769,.21062) : vec3(1.); }
const vec3 airRoof = vec3(.12825,.12825,.1305); // evening roof albedo
const vec3 airLand = vec3(.145,.1415,.135);     // evening open ground
const vec3 airRoad = vec3(.075,.076,.080);     // evening asphalt
const float airDay = 1.22;                     // morning multiplier
const float airLift = .23;                     // neutral share under dark roof gaps
const vec2 airGrain = vec2(35.,150.);          // metres to fade fine roof grain
const vec2 airEdge = vec2(.74,.97);            // fraction of each radius to crossfade
const vec2 airStreet = vec2(.075,.165);        // street transition in metres per pixel
const vec2 airTown = vec2(1700.,2600.);        // distant lights fade in, metres

// Evaluate derivatives before branching on the surface or the level.
vec2 airDx, airDz;
void airFootprint(vec2 xz){ airDx = dFdx(xz); airDz = dFdy(xz); }
float airCoverage(){ return uAir * smoothstep(airStreet.x, airStreet.y, max(length(airDx),length(airDz))); }
vec3 airSample(vec2 xz, int layer, float radius){
  float scale = .5 / radius;
  return textureGrad(uAirMap, vec3(.5 + xz * scale, float(layer)), airDx * scale, airDz * scale).rgb * airEven(layer);
}
vec3 aerial(vec2 xz){
  float r = length(xz);
  int layer = 0;
  float radius = 230.;
  for(int i=0; i<4; ++i){
    if(r < radius * airEdge.y) break;
    radius *= 3.;
    layer++;
  }
  float blend = smoothstep(airEdge.x, airEdge.y, r / radius);
  if(blend >= 1.) return airMid;
  vec3 a = airSample(xz,layer,radius);
  if(blend > 0.){
    vec3 b = airMid;
    if(layer < 4) b = airSample(xz,layer+1,radius*3.);
    a = mix(a,b,blend);
  }
  return a;
}
vec3 airAlbedo(vec2 xz, vec3 target){
  return aerial(xz) * (target / airMid) * mix(airDay,1.,min(uLamp,1.));
}
`;function wv(e,{uAirMap:t,uAir:n}){let r=matchMedia(`(pointer: coarse)`).matches?1024:2048,i=()=>new Promise(e=>requestAnimationFrame(e)),a;function s(){n.value=0,t.value=null,a?.dispose(),a=null}async function l(){let l=e.getContext(),u=()=>{let e=[];for(let t=0,n;t<8&&(n=l.getError())!==l.NO_ERROR;t++){if(n===l.OUT_OF_MEMORY)throw Error(`not enough graphics memory`);e.push(n)}return e},d=a=new sr(null,r,r,5);d.colorSpace=ut,d.magFilter=o,d.minFilter=c,d.anisotropy=8,d.generateMipmaps=!0,d.source.dataReady=!1,d.mipmapsAutoUpdate=!1,d.needsUpdate=!0;try{for(let t=0;t<5;t++){let n=await xv(`photo/air`+t+`.webp`,{resizeWidth:r,resizeHeight:r,resizeQuality:`high`,imageOrientation:`none`});try{if(await i(),a!==d||l.isContextLost())return;t===0&&e.initTexture(d);let o=l.TEXTURE_2D_ARRAY;e.state.bindTexture(o,e.properties.get(d).__webglTexture,l.TEXTURE0),t===4&&u();try{if(l.texSubImage3D(o,0,0,0,t,r,r,1,l.RGBA,l.UNSIGNED_BYTE,n),t===4){l.generateMipmap(o);let e=u();if(e.length)throw Error(`WebGL texture upload failed (`+e+`)`)}}finally{e.state.unbindTexture()}}finally{n.close()}}t.value=d;let o=await i();for(;a===d&&n.value<1;){let e=await i();a===d&&(n.value=Math.min(1,(e-o)/450))}}catch(e){a===d&&(s(),console.warn(`Aerial photographs`,e))}}e.domElement.addEventListener(`webglcontextlost`,s),e.domElement.addEventListener(`webglcontextrestored`,l),l()}var Tv=(e,t,n,r=255)=>{let i=new nc(new Uint8Array([e,t,n,r]),1,1);return i.needsUpdate=!0,i},Ev={uAir:{value:0},uAirMap:{value:null},uSkyT:{value:Tv(70,90,140)},uFronts:{value:Tv(90,80,70,51)},uShops:{value:Tv(60,60,70,51)},uTrees:{value:Tv(50,60,30,0)},uPeople:{value:Tv(50,50,50,0)},uAsph:{value:Tv(60,60,60)},uAsphN:{value:Tv(128,128,255)},uPav:{value:Tv(120,118,112)},uPavN:{value:Tv(128,128,255)},uWaves:{value:Tv(128,128,128)},uEnv:{value:null},uOn:{value:0}},ey={sunset:{clear:1,spark:0,open:1,amb0:[.052,.064,.098],amb1:[.125,.185,.33],west:[.264,.108,.048],town:[.03,.034,.045],room:[0,0,0],glit:[0,0,0],deep:1,lamp:1,lit:1,win:1,shop:1,wet:1,stars:.34,disc:0,glow:1,fill:1},morning:{clear:.85,spark:0,open:0,amb0:[.135,.135,.145],amb1:[.16,.255,.45],west:[0,0,0],town:[.17,.18,.2],room:[.14,.15,.17],glit:[30,25,17],deep:1.7,lamp:0,lit:.2,win:.35,shop:.4,wet:.3,stars:0,disc:1,glow:.3,fill:2,sunIn:.7},night:{clear:1.7,spark:1,open:.55,amb0:[.02,.018,.02],amb1:[.014,.02,.038],west:[0,0,0],town:[.014,.014,.019],room:[0,0,0],glit:[.35,.42,.55],deep:.3,lamp:1.1,lit:1.12,win:1.1,shop:1,wet:1,stars:1,disc:2,glow:1,fill:1}},ty=[`morning`,`sunset`,`night`],ny=e=>new U(...e),ry=([e,t])=>{let n=e*Math.PI/180,r=t*Math.PI/180;return new U(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))},J={now:`sunset`,glow:1,fill:1,sunIn:1,u:(e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,{value:t}])))({uSkyTurn:0,uSkyGain:ny([1,1,1]),uAmb0:ny([0,0,0]),uAmb1:ny([0,0,0]),uWest:ny([0,0,0]),uTown:ny([0,0,0]),uRoom:ny([0,0,0]),uGlit:ny([0,0,0]),uClear:1,uSpark:0,uOpen:1,uDeep:1,uLamp:1,uLit:1,uWin:1,uShop:1,uWet:1,uStars:0,uDisc:0,uSunD:ny([0,1,0]),uSunC:ny([0,0,0]),uSunOn:0,uSunNear:null,uSunFar:null,uSunNearM:new lr,uSunFarM:new lr})},iy=e=>fv[e].sun?ry(fv[e].sun):null;function ay(e){let t=ey[e],n=fv[e],r=J.u,i=n.sunlight;J.now=e,J.glow=t.glow,J.fill=t.fill,J.sunIn=t.sunIn??1,r.uSkyTurn.value=n.skyTurn,r.uSkyGain.value.set(...n.skyGain),oy[e]&&(Ev.uSkyT.value=oy[e]);for(let e of[`amb0`,`amb1`,`west`,`town`,`room`,`glit`])r[`u`+e[0].toUpperCase()+e.slice(1)].value.set(...t[e]);for(let e of[`clear`,`spark`,`open`,`deep`,`lamp`,`lit`,`win`,`shop`,`wet`,`stars`,`disc`])r[`u`+e[0].toUpperCase()+e.slice(1)].value=t[e];n.sun&&r.uSunD.value.copy(ry(n.sun)),r.uSunOn.value=+!!i,r.uSunC.value.set(...i??[0,0,0]).divideScalar(Math.PI)}var oy={};async function sy(n,r,i,a={}){let o=n.capabilities.maxTextureSize,s=new rr(await xv(r,a.w>o&&{resizeWidth:o,resizeHeight:Math.round(a.h*o/a.w),resizeQuality:`high`}));return s.flipY=!1,s.wrapS=s.wrapT=e,a.clampV&&(s.wrapT=t),s.colorSpace=i?ut:``,s.anisotropy=a.aniso??4,s.needsUpdate=!0,s}var cy={},ly=(e,t)=>cy[t]??=sy(e,`photo/`+fv[t].sky,!0,{w:5120,h:1024,clampV:!0,aniso:1}).then(n=>{oy[t]=n,e.initTexture(n)},e=>{throw cy[t]=null,e}),uy=[[`uDayFront`,`photo/day.webp`,!0,{aniso:1}],[`uBlank`,`photo/blank.webp`,!0,{aniso:1}],[`uFronts`,`photo/fronts.webp`,!0,{aniso:8}],[`uWaves`,`tex/waves.webp`,!1,{aniso:4}],[`uPav`,`tex/pavement.webp`,!0,{aniso:8}]],dy=[[`uTrees`,`photo/trees.webp`,!0],[`uPeople`,`photo/people.webp`,!0],[`uShops`,`photo/shops.webp`,!0],[`uAsph`,`tex/asphalt.webp`,!0,{aniso:8}],[`uAsphN`,`tex/asphalt_n.webp`,!1,{aniso:8}],[`uPavN`,`tex/pavement_n.webp`,!1,{aniso:8}]];async function fy(e,t,n){let r=e=>console.warn(`photo`,e.message),i=([t,...n])=>sy(e,...n).then(n=>{e.initTexture(n),Ev[t].value=n}).catch(r);return await Promise.all([ly(e,J.now).catch(r),...[...uy,...n?dy:[]].map(i)].map(e=>e.then(()=>t()))),async t=>{if(wv(e,Ev),!n)for(let e of dy)await i(e),e[0]===`uPeople`&&t()}}var py=class extends gd{constructor(e={},...t){super({...e,uniforms:{uSkyT:Ev.uSkyT,...J.u,...Object.fromEntries(t.map(e=>[e,Ev[e]])),...e.uniforms}})}},my=`
uniform sampler2D uSkyT; uniform vec3 uSkyGain, uAmb0, uAmb1, uWest, uTown, uRoom, uGlit, uSunD, uSunC; uniform float uSkyTurn, uClear, uSpark, uOpen, uDeep, uLamp, uLit, uWin, uShop, uWet, uSunOn;
vec3 skyL(vec3 d, float lod){ vec2 u = vec2(atan(d.x, -d.z) * .15915494 + uSkyTurn, 1. - asin(clamp(d.y, 0., 1.)) * .7957747); return textureLod(uSkyT, u, lod).rgb * uSkyGain; }
vec3 glint(vec3 r, float k){ return uGlit * pow(max(dot(r, uSunD), 0.), k); } // the sun or the moon in something shiny
vec3 duskSky(vec3 d){ return skyL(d, 3.); }`,hy=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 17.; a *= .5; } return s; }`,gy=new gd({side:2,vertexShader:`void main(){ vec4 p = vec4(position, 1.);
#ifdef USE_INSTANCING
p = instanceMatrix * p;
#endif
gl_Position = projectionMatrix * modelViewMatrix * p; }`,fragmentShader:`void main(){ gl_FragColor = vec4(1.); }`}),_y=(e,t)=>new gd({side:2,uniforms:{t:{value:e},k:{value:t}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform sampler2D t; uniform float k; void main(){ if (texture2D(t, u).a < k) discard; gl_FragColor = vec4(1.); }`}),vy=[`sky`,`water`,`land`,`roads`,`pave`,`zebra`],yy=new lr().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),by=class{constructor(e,t){let n=new yc(e,t,m);n.compareFunction=515,n.minFilter=n.magFilter=o,this.target=new or(e,t,{format:D,depthTexture:n}),this.map=n,this.matrix=new lr}take(e,t,n,r){let i=e.capabilities.maxTextureSize;(this.target.width>i||this.target.height>i)&&this.target.setSize(Math.min(this.target.width,i),Math.min(this.target.height,i));let a=iy(`morning`),o=new Cf;o.position.copy(a).multiplyScalar(1e3),o.lookAt(0,0,0),o.updateMatrixWorld();let s=new la().setFromPoints(n.map(e=>e.clone().applyMatrix4(o.matrixWorldInverse)));Object.assign(o,{left:s.min.x,right:s.max.x,bottom:s.min.y,top:s.max.y,near:-s.max.z-r,far:-s.min.z+1}),o.updateProjectionMatrix();let c=[],l=J.u.uSunOn.value;t.traverseVisible(e=>{(e.isPoints||e.isMesh)&&c.push([e,e.material])});for(let[e,t]of c){let n=e.userData.cast;e.isPoints||n===!1||vy.includes(e.name)||!n&&t.transparent?e.visible=!1:e.material=n??gy}let u=t.matrixWorldAutoUpdate;t.matrixWorldAutoUpdate=!0,J.u.uSunOn.value=0;try{e.setRenderTarget(this.target),e.clear(),e.render(t,o)}finally{for(let[e,t]of c)e.material=t,e.visible=!0;J.u.uSunOn.value=l,t.matrixWorldAutoUpdate=u,e.setRenderTarget(null)}return this.matrix.copy(yy).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),this}dispose(){this.map.dispose(),this.target.dispose()}},xy=(e,t,n,r,i,a)=>[e,r].flatMap(e=>[t,i].flatMap(t=>[n,a].map(n=>new U(e,n,-t)))),Sy={RECT:[[.20833,.17708,.79167,.79688],[.3125,.17708,.69792,.84896],[.125,.20833,.89063,.79688],[.13542,.15104,.86979,.8125],[.1875,.20313,.81771,.79688],[.21354,.14583,.79167,.77604],[.21875,.10417,.79688,.67188],[.33333,.1875,.67188,.78125],[.21875,.19271,.78646,.83333],[.24479,.23958,.77083,.75521],[.28646,.19271,.71354,.79688],[.11979,.31771,.88542,.84375],[.15625,.25,.83854,.78125],[.21354,.1875,.80729,.77604],[.03646,.125,.95833,.75521],[.16146,.14063,.84375,.83333],[.04167,.10938,.96354,.875],[.0625,.04167,.94792,.85938],[.10938,.14583,.89063,.84896]],WALL:[[.20968,.11051,.08741],[.45158,.41563,.37974],[.41905,.32143,.25581],[.44996,.42199,.38411],[.35672,.33298,.29697],[.44209,.40554,.36592],[.14012,.07729,.06156],[.29453,.14153,.09774],[.46238,.35416,.26119],[.43997,.34984,.27364],[.4632,.40775,.34187],[.42528,.41742,.41288],[.23356,.12715,.09889],[.38361,.34814,.3122],[.33878,.28336,.23267],[.34788,.28388,.27717],[.1548,.16792,.19126],[.49074,.45654,.4258],[.08848,.07903,.07449]],MEAN:[[.16192,.10211,.08429],[.35512,.32826,.29882],[.26718,.2206,.18524],[.28519,.2701,.24466],[.28316,.26497,.23447],[.31112,.28806,.26088],[.12057,.07702,.06261],[.24684,.12985,.09474],[.31914,.25327,.19479],[.34024,.27636,.22021],[.37332,.33003,.27734],[.2978,.29491,.28828],[.19645,.13495,.11616],[.27419,.2551,.23287],[.19633,.17218,.14371],[.21781,.18763,.18049],[.11512,.12929,.13391],[.18469,.1803,.16923],[.07727,.07505,.06932]],PANE:[[.11066,.10381,.09107],[.09913,.09583,.08348],[.13101,.13362,.12514],[.09886,.09803,.08558],[.14404,.13527,.11398],[.07587,.0772,.07182],[.08269,.07914,.06656],[.10362,.09912,.08986],[.08075,.08334,.07971],[.12865,.12204,.10871],[.08628,.08381,.07425],[.12224,.12465,.11302],[.10975,.11236,.10494],[.10597,.1119,.11018],[.10248,.09752,.08238],[.10193,.10139,.09315],[.10006,.1146,.1126],[.10203,.10598,.10002],[.07776,.08022,.07256]],SHARE:[[.29376],[.2475],[.36557],[.4224],[.32718],[.28689],[.24085],[.19368],[.29796],[.25732],[.20296],[.3988],[.34499],[.36946],[.57664],[.49812],[.71257],[.75047],[.52639]],DEPTH:[[.2],[.2],[.2],[.35],[.35],[.3],[.2],[.2],[.24],[.3],[.32],[.15],[.18],[.45],[.1],[.2],[.04],[.07],[.15]],BLANK:[[.17012,.1208,.10394],[.4401,.41736,.3801],[.38411,.26835,.22844]]},Cy=new nc(Uint8Array.from(atob(`xEmSIIVq1kuwjA8erOYD1H4iO64syqI44WelKwqJ7kp1tD6WvB1nAdr4j7UKeFMwt+GLTmMckAM/UPQwzqD+rTbstN1W9Z4jYS7JoXVi+Z1t4f2QGt18C/FCG+rRPGvFJ/PQLHD+O61YEUzhONP3D1xvribE6m+7gOCwdYk+WRybBXVAqTELzu24VfI3FIoxyglXwWZJtG/Pkr9enbUVhVkHp34N3o7Besxslx++hp9F0fsKnTHVWKMkCUrpu3xrz4rmEmbFjnhDBpXTSMKvIE21eZwz9Y1VFTGBR3PlMq3XkGRPyKBIKOoZpPBbcSjmGX03VoWqRRDvxWmYFdwM8k1cKrj9Txyl54RsJX3eW5TzQBbqDdYmxqv/4CMEzE78G0Li7jMXX7iHQC+yA0eny2W6k9zIF/h4LYs51FSyLqa/Hn7UlnHYWzi9F/+eBHDmgtOpa4RDowJkmVG7j6Nme5m6JISsdfQF21N31sP9jTQH9CFyTGe3lFzNqfsfZJE9+eKjRjMN8Ceu4GPIQi63DzdhK8q5WeV4PdkQfPUrC+k4cADCVtSVaaj5kGMTf1LamkOw6QQ63yHoBkN5huvLdBaLaQOxwYhIlBBRiqnrU8WiGvxOlB34iSy1btFZQ8SxW9yd+hE+Jco3DyOeP+IfrHdbLImhzoGuT2+8FqEpSQmvOspV5ntlzvp3M9UeaJHZdonhBXM2r8tM8Rw3qu0Uic0pR2WMtuZNgcLr0S25bQzuwNMS/l8vDZ32NONZuNdhnt8r95gUPCChALrwfwz5JkezPp6/2hJoCY6dwIRql1Aaf6jrMXeiCF6tcVSI9V7JOZFOarpEdsPViGXJAZbzeFC8gh9f2azpbsddm0s6vV0Tz2rsIl6Bpt5W5iUD1DLi9r0N0lMc2/GWG0O0AJdIoigZfeEjmfFYGydIq39AMBrsDm+mSL0wUo9BKLDgdKiU5H4uU5DzRijEeD1j+EimdmA6bpPEh0Vt0DT/fNoW6IPX+KayAoflPLWS3hP/asONXTzSkQXwhRHQ9RqHCNMx8AKhxxeu0TiW/BiruX7KHwi2nyX8A7AruRCMxSVmMcFxB2I9VjLHEWik7nRUziSj2nyu+yzGdZ1ktHvkUWfDH1VkPf2HC2O7A25P1g2aV96L7UzVXD7nY/VWpUvlmqpXRLaUy/Nu2UuAGcE5CoW2SgTKIkxm4z4k3Qo4pJf6Qn2M27VxSed336GG6jKOKW1Awi17F6uDc54gfdcFdD3O+hDqK3odjJyt+10u0pvlYfE1352LtxVVrP1Lcr8sFbLOpREpwh2aL1chzUNhvOL/sBJll/LIMd8KwzjtX7sYfiKIoFDcC8BAKQXhj2uvQxWTbhlZCPSA1Y5fyB3YWW7qNUz1lVrXq/k/tA/2px16AVDRp+BEDpFRskeWhy2w8pNp1r45qGPrVc15t08f9norqb097XSmNb8FL36S8AGJnA534Wo5fQaMxmx9lVPKOp6GM3QjWrpr0Rj4Zs0SUtxFL10BdP6FshFt8aA92wLHUvuD0SrERh9sn+dEqrc73MBfIscLuOxIYhjbKuUIae/ZXvPGCYv9KKHjdiWn6HIHn67lzBVJMiTfljMWhb1fjtcMZaCN5WLbT/bMDmkoU39F/66FUqAk06jzNqC+SI22IhWVS+erej9ehgG/PlqOvR74UYyZudWjfERhyOgncZw2s0t5CrIVla90F1uZ984ZpC7SP/GPMsB1T4ddEnQvqUR5vmk61hrC7DJP2Jr/M8mAPXco8WtaBsH4rwhUqEbuEuMj7FU4/4IpPYrgwXYL62yUA2MX420QmACy0v3G6VjP+QSjLVWXB7SQqhx6DWpL1w9ixRs76ZBPHYrTe/4buoFsyZS/cdAExfC6HzZKsYxX37t4p8haRN3uJT+AHZcMgynjs4f2yW5E9WXM4rckmOmntt+eghHLc+QqZzmVzDBbq0EsGaRdR5pkUKSD3CvIIDr3SyiC/B6LuWdTqm033WSRT3EQYSLdfhMqVUCI8l0wjwVVR7D8MapAu6DeC06K2QD5TuB+8jHYD+dvAvxin36uEtWZN6/PeDCf2Qfyu6JAzBvA7Z42TqXlw3KjA63QFmz3eyrZaFuZAfRZGXKx9CCeZo4MuCCMrHomtZLRQwlO6IlqB79RDV/lE8eNTCN4+60z2UN3udOJCpb4MtpPdkO7NuTIC40i0XpKhMbkYD7CdNGqQMtSaetBzVk4HKvycsEyXfDhb6L0R4M262DSE1cHgFyOAP4cWjy7GGGBIcbrhpgepXJNwvAV2DKoJ5p/EzTnJ2L7mAa+Fpz2fb1o2JUjz7McjUAnk7wfc5yxLpXG7J8l6agvaK976kiRtP2cEFbUYUG65zitbZK5/AVI7rZYhMYXeDbWhS1N3g6MLFYUPp5JfKrXBcusV90DQvWGaEm3bsRRz5jzJMht3gg7aSuxAvp/EpuFCWBBH1WLaNekCPJKs+KlW/BwsGHIReengt7/C1cw9mV6Oftpw30c4jUO2hc5gwxG2AVUqC3NWqbgR5HKL+1YJdv3osp06jnJHnCQnWsKJUbFkQSkIXL3AcVhdLjpwocXUOgRK6PQVL2pd/eQYOS1c403nH8T8orBe+xuIalnxbRKey7gFryVK1PePC3P83+3Gjv+4jWZt00zkRsol2xCpNKYi7VJC49iJ5pCzCGi+ypk7r/mQnIjThY1ulHfP44Oz5gCrINfDLF+/rwUh06W32nQelCI1BhqsO/NUNYI4iO9M13bb+o8/tYCT697ElbFD7AdXtS3m/cK2IOaF3j/NWxb8z1N0vVEoQFc6a1jMxChVykKwF1/5BBBooI4sV/8cwGC8yWbGLGCcMHqMtuXPNV3TJMBNmfMjqpi8ATTpB/nvowkb5sd42eN1nYd+cdC6LyPru0/LceNcVr3EnqQS82vPxPBespWL+8bXYltSfKEpi/+h67kKVk9HsdIXLKFUBTXs+3CNHjLJjvCVp0Ec4L2FGbZHaX8CNcit+XGLZ4dV9alTGTjB6aSPtAKrL8DI2jeyFYZRnzA+3S1kyf1ckGhL2IHhlgQuEym4SuJ27AiMkiadlKTZEqrMZJpRAfyhuhtk/oyi0TaaLec+SniWp+2Pwx07qPaB50v6Ws4zAbC4nmWSd2l+JPvCEO5aEvQXqjhywbxvDeEwu1UG9KqY7g5Kgm1G7129w8jTXU6jn3SGOqZvyZrixlS1IIM3J6LYBH8yRqwQCJvYIGZ/Rk37wxviDuzKtIU43cDn4jfeFEOyN5/XNGdJ1PFg+djzBH0RixigU2wOfW5ZEKpFlhJ7yWnUzps6X7NMtUUWXnKj5y8UfwWXH9smyRePve5MyOX/3CiSvE8a+WrNtWhGruqUnHFkPvUCV3LLOOSxP2xfLoz04K0KpAAUqK16iWuAtwqfR7DkdupQ/mx2clvEEnqvj4WjyStBYcYk14CRP4ylQbfsg82IOaWe6QBcyQ7ZhzlcZQM8NpcwvsPizrETm5AYeelRi/sAFSKDk0sgq9lzYpastpl6MdQ9tl5wIptWIDtPKB4VKduQBNL71rRipnKBUJkwEt1GJhmRnPe8Iih97YJ0HZmnMkh5r6TpBvkmwB7LvMLgTB1tkMNLrHvJNzHG2gmzeG8ifi12oS8DvQrT6PZ+iKgOKzhL9GnHGMx0xOEOVT5D7g8fG81Yf3TVzvvHtVFwFSmGpfOauNSmQulSLaL9UdgAy7JVyE0n0ZutOiDF1mNzgWE8iG6gAaWvyJa45exII7XW/St3QdFfijEc6uea5LQO/1fI6OCFT7Pdi5a2RGYgewZm3atY+IZ1Fs1dLyuLexRtkBwWOtL/6x3RcZvLN+AShMpiBnNbI8NtU1f+REm7AOI4L03+MNl5of7BajDNK9QajzXB/6ReqkDlPYOP2t62GGTEp/LPWoK24/2AqFgvqfoxp9Suqjm9JcU4TR9uFyrcEoSeFmQryBNvWx8Qh760rjmhUy/KT/yxCVMy+CbHMAL+d4qiBm2VaM1HFDqQQ00cmVC+iE6WjGB00GNyk7klS7Ys+0nANY1nRbulN5kdQyPI6YUb81Th2jcpGCG/yhHgTapw3blzibwf2e1zHr+1ZUEgteZeQLHZx++pwZsGz7HCYacyUZz9l/NOiZVyKMtRV3zNZfrCrk4FHkxBlSzoNJoTwBeN0iKEsPYmCeLGVWz7TAQYOCvSqH+dSru1YP5omNRO2rfqH8Jtomt6AKF7M/Be9utYSCf5pCw78WO6XMX7pCy9pngcKpCWAY5rmrDIkzLjrzxJ4foClJimUexJ3jlIP25GJQsUORpFEq7NpppGlEDQoPSdUZY1h1DZQ3LLUHYH34NvWDsL/p03fFEnuR3qGw/UxfPO5HcuzQVwlcOrNCMC1brwNI+oP991VgOsvyMuyr1xQ79Kb5wqTTfTqWGulYwpNQhCZOEvqIOXYEHN/Ya1J9xtl8Rq3v0iWndlEUvcKM4Zh+LD3UwIZPxcyc8oeNwVjSnZ4YAmvh+kr9gBv1t6T95Usy0ZhVPxy7RkrhYKogJ9H4wyUMi5AHLN/e8gfHD3Hv6sVzaxKhjQuCB1GANlrQakeBNOs9bIhPwdieYyBOO95435EYq6olv+hTbZsTkrknanPttUaRenXcbUwVfJkqcAkWZ6VIIuRbGrE0ezO5F2XzB8RW35kWw0DvgqkpksSldGH2oz5YetDxMoHxElzRaIAS8hdMYuEkp66bUkxatzS6+bSWA+Iw0mwD4eTiGZQQmXKxyiixrnAxUgBw13ASG17n+AXVY8GKq5yUB/xJqwY/rYyuVOfnbjWezP+Nr71mF8xc5ykZw5Vdqkborq8b7ozYLl9tRyYT1YraP879x6EuRaD/fvzMIgMdxz7KF7tZ3QRSp7XAOf8gIM3nGiQw6dtaSs92gHM8o7UXeEVSYdUzO7EEf/xilMePSCVCgPasNxCahEErYnBhTkjBeHZtQJrPhV0fCryRVmv4aTSu64aUPUWYEXq18wA+iX9DrPB7khGayfV67AnNEI2zKfB7OMlfyg7KNZ/m7PfTcSb46BsuggdAHkGDmQda4XKL1lGRHKMH8ii7yTzqItCGCbgi1jxDEKJ/YPJLFrprvLVz6aZp51BvoLXch04gKonvjq3H7NGgg+Hwwpm0Sg+lyANMer+x9nUHiDJTY/XM19MCmW9UxVfMIbudO91oThLMPjOIGtztNXsapRVu0ayYRZfGKVBCWtz3XFvTOkjUhrEGAVMluNRTHdrhrGlkEnU4p3UT6cpVG0IYsIHnZN0ndvUAY9qVx75YV4gKbNO/BzpQtF9rE6Exymr5SBEjD2mW9MPqMBtiqWSTRR6fD586KFWeAIKS+E6lbs8wNjafrcpVTgGIszAm6OX/8cNxOgz5YuUemYoQA71wkiLN5+laYEd2fGmDnS4fumzOAJmRBrO2YyQE77nrdNvybZ8AdYQAo1Q==`),e=>e.charCodeAt(0)),64,64,D);Cy.needsUpdate=!0;var wy={uPrev:{value:null},uPVP:{value:new lr},uSSR:{value:0},uTurn:{value:1},uLod:{value:0},uPx:{value:new H(1,1)},uBlue:{value:Cy}},Ty=`
uniform highp sampler2D uPrev; uniform mat4 uPVP; uniform float uSSR, uTurn;
uniform sampler2D uBlue; float ign(vec2 p){ return texelFetch(uBlue, ivec2(p) & 63, 0).r * .99609375 + .002; }
`,Ey=`${Ty}
float nook(vec3 P, vec3 n){
  if (uSSR < .5) return 1.;
  vec2 here = floor(gl_FragCoord.xy), sz = vec2(textureSize(uPrev, 0)); vec2 dice = fract(vec2(ign(here + 29.), ign(here.yx + 41.)) + uTurn * vec2(.75487767, .56984029)); vec3 s = normalize(abs(n.y) < .9 ? vec3(n.z, 0., -n.x) : vec3(1., 0., 0.) - n * n.x), u = cross(n, s); float shut = 0., far = max(1., length(P - cameraPosition) * .35);
  for (int i = 0; i < 6; i++) {
    float k = (float(i) + dice.x) / 6., a = 6.2832 * (dice.y + float(i) * .61803399), h = sqrt(1. - k * .92), r = .115 * far * (.12 + .88 * fract(dice.x + float(i) * .3819660)); vec3 Q = P + n * .003 * far + (n * h + (s * cos(a) + u * sin(a)) * sqrt(1. - h * h)) * r;
    vec4 c = uPVP * vec4(Q, 1.); if (c.w < .05) continue; vec2 q = c.xy / c.w * .5 + .5; if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) continue;
    float dz = c.w - texelFetch(uPrev, ivec2(q * sz), 0).a; shut += smoothstep(.0012 * c.w, .0012 * c.w + .10 * r + .002, dz) * smoothstep(r * 3.2, r * 1.4, dz);
  }
  return 1. - shut / 6.; }`,e2=`
// how far away the picture is at a point: even between its pixels where a surface goes on, so that things seen at a low angle are not met in steps, and exact at the edges of things
float depthAt(vec2 u, vec2 sz){ float n = texelFetch(uPrev, ivec2(u * sz), 0).a, l = textureLod(uPrev, u, 0.).a; return abs(l - n) < .03 * n ? l : n; }
// rgb: what the ray sees, a: how far to trust it. first = length of the first step in metres, floor_ = 1 for a floor
vec4 screenRay(vec3 P, vec3 R, float rough, float first, float floor_){
  if (uSSR < .5) return vec4(0.);
  vec2 here = floor(gl_FragCoord.xy); vec3 dice = fract(vec3(ign(here), ign(here + 17.), ign(here.yx + 5.)) + uTurn * vec3(.54970048, .81917251, .67104361)); // three numbers that fill their range evenly from frame to frame, so the average gets smooth soon
  { float a = 6.2832 * dice.y, k = sqrt(dice.z) * (rough * rough * .42 + .003); vec3 s = normalize(vec3(R.z, .02, -R.x)), u = cross(R, s); R = normalize(R + (s * cos(a) + u * sin(a)) * k); } // nothing is perfectly smooth: every frame looks a little to the side, and the average is a soft reflection
  vec2 sz = vec2(textureSize(uPrev, 0)), uv = vec2(0.); float j = dice.x, k0 = pow(1.23, j), st = first * k0, t = first * (.35 + (k0 - 1.) / .23), last = 0., w = 1., hit = 0., was = -1., hid = 0., cover = 0., from = (uPVP * vec4(P, 1.)).w; vec2 lost = vec2(0.), slip = (dice.yz - .5) * .98; // the picture that is searched has only half the points of the screen: shifted a little in every frame, its stairs turn into smooth edges
  // the steps get longer on the way. Each frame begins at another part of the first one, so that all steps together leave no gap: otherwise far reflections get teeth
  for (int i = 0; i < 22; i++) {
    vec4 c = uPVP * vec4(P + R * t, 1.); if (c.w < .08) break; uv = c.xy / c.w * .5 + .5; if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) break; w = c.w;
    float z = texelFetch(uPrev, ivec2(clamp(uv * sz + slip, vec2(0.), sz - 1.)), 0).a, dz = w - z; bool behind = dz > .004 * w;
    if (behind && was <= 0.) { // it went behind something: find the place, and see whether that is a surface it meets or only the edge of a thing in front
      float a = last, b = t, g = dz, v = w; vec2 q = uv;
      for (int k = 0; k < 5; k++) { float m = (a + b) * .5; vec4 e = uPVP * vec4(P + R * m, 1.); vec2 o = e.xy / e.w * .5 + .5; float h = e.w - depthAt(clamp(o + slip / sz, vec2(0.), 1. - 1. / sz), sz); if (h > 0.) { b = m; q = o; v = e.w; g = h; } else a = m; }
      if (g < (b - a) * 2. + .012 * v + .03) { hit = 1.; uv = q; w = v; t = b; break; }
      if (floor_ > .5 && v - g > from - .5 && cameraPosition.y + (P.y + R.y * b - cameraPosition.y) * (v - g) / v < P.y + .28) return vec4(min(textureLod(uPrev, q, 3.).rgb, vec3(2.)) * .4, .95); // it went in under something low that stands right there, such as a sideboard: it is dark there, and what shows above it is not what the ray meets
      hid = b; cover = v - g; lost = q;
    }
    if (behind) { if (z < cover + .06 + .03 * w) cover = z; else if (dz < (t - hid) * 1.15 + .05) { hit = 1.; break; } } // out again from behind a chair leg, and already past what stands there: it met that while it was hidden
    was = behind ? 1. : -1.; last = t; t += st; st *= 1.23;
  }
  if (hit < .5) {
    vec4 c = uPVP * vec4(P + R * 600., 1.); if (c.w < .08) return vec4(0.); uv = c.xy / c.w * .5 + .5;
    if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1. || texelFetch(uPrev, ivec2(uv * sz), 0).a < 120.) return cover > 0. ? vec4(min(textureLod(uPrev, lost, 3.6).rgb, vec3(2.)), .8) : vec4(0.); // lost behind something: about as bright as its surroundings
    t = 600.; w = c.w;
  }
  vec2 e = smoothstep(vec2(0.), vec2(.09), uv) * smoothstep(vec2(1.), vec2(.91), uv); float lod = min(log2(max(1.9, rough * rough * 1.1 * t / w * sz.y)), 5.);
  // near the edge of a thing the soft look-up would mix in what lies far behind it, in steps like stairs: there only the very point that was met counts
  vec4 c = textureLod(uPrev, uv, lod), o = texelFetch(uPrev, ivec2(clamp(uv * sz + slip, vec2(0.), sz - 1.)), 0); c.rgb = mix(c.rgb, o.rgb, smoothstep(.01, .05, t > 500. ? abs(c.a - o.a) / o.a : abs(c.a - w) / w) * (1. - smoothstep(1.5, 3., lod)));
  return vec4(min(c.rgb, vec3(9.)), e.x * e.y);
}`,t2=Ty+e2,n2=`
vec3 haze(vec3 c, vec3 p){ vec3 v = p - cameraPosition; float d = length(v); vec3 r = v / d; float a = pow(d / (uClear * (9200. + max(cameraPosition.y - 200., 0.) * 12.)), 1.3); if (a < .004) return c; vec3 f = 1. - exp(-a * vec3(.80,.97,1.25)) /* air takes the blue away first, and gives it back as haze */; return mix(c, skyL(normalize(vec3(r.x, .012 + max(r.y, 0.), r.z)), 3.5), f); }
#ifndef SUNP
#define SUNP vP
#endif
uniform sampler2DShadow uSunNear, uSunFar; uniform mat4 uSunNearM, uSunFarM;
// how much of the sun reaches a point: a sharp map around the tower and the corner below, a wide one for the city
float sunShade(vec3 P, vec3 n){
  float s = 1.; vec3 q = (uSunNearM * vec4(P + n * .10 + uSunD * .12, 1.)).xyz; vec2 e = min(q.xy, 1. - q.xy);
  if (min(e.x, e.y) > .002 && q.z < 1.) { vec2 t = 1.1 / vec2(textureSize(uSunNear, 0)); s = (texture(uSunNear, q + vec3(t.x, t.y * .4, 0.)) + texture(uSunNear, q + vec3(-t.x * .4, t.y, 0.)) + texture(uSunNear, q - vec3(t.x, t.y * .4, 0.)) + texture(uSunNear, q - vec3(-t.x * .4, t.y, 0.))) * .25; }
  else { q = (uSunFarM * vec4(P + n * 1.1 + uSunD * 1.2, 1.)).xyz; e = min(q.xy, 1. - q.xy); float k = smoothstep(0., .05, min(e.x, e.y)); if (k > 0.) { vec2 t = .8 / vec2(textureSize(uSunFar, 0)); s = mix(1., (texture(uSunFar, q + vec3(t.x, t.y, 0.)) + texture(uSunFar, q - vec3(t.x, t.y, 0.))) * .5, k); } }
  return s; }
// daylight on a surface that looks towards n (the name is from the first version, when it was always evening)
vec3 dusk(vec3 n){ float w = clamp(-(n.x * .95 - n.z * .31), 0., 1.); vec3 c = mix(uAmb0, uAmb1, n.y * .5 + .5) + uWest * w * w; if (uSunOn > .5) { float l = dot(n, uSunD); if (l > 0.) c += uSunC * l * sunShade(SUNP, n); } return c; }`;Ev.uDayFront={value:Ev.uFronts.value},Ev.uBlank={value:Ev.uFronts.value};var r2=(()=>{let{RECT:e,WALL:t,MEAN:n,PANE:r,SHARE:i,DEPTH:a,BLANK:o}=Sy,s=[e,t.map((e,t)=>[...e,...i[t]]),n.map((e,t)=>[...e,...a[t]]),r,[[.255,.11,.73,.866],[.13,.108,.885,.86],[.015,.2,.935,.8],[.035,.105,.985,.905],[.125,.195,.84,.86],[.2,.155,.81,.845]],[[.116,.061,.03,.537],[.11,.055,.026,.582],[.095,.072,.048,.498],[.116,.064,.039,.493],[.122,.059,.027,.494],[.123,.069,.039,.576]],o,...[[7,0,1,8,11,12],[3,4,5,6,2],[14,15,13,16,8],[16,17],[18,17,15,12],[9,10,8]].map(e=>e.map(e=>[e]))],c=e.length,l=new Float32Array(c*s.length*4);s.forEach((e,t)=>e.forEach((e,n)=>l.set(e,(t*c+n)*4)));let u=new nc(l,c,s.length,w,h);return u.needsUpdate=!0,u})(),i2=`
varying vec3 vP; varying vec2 vB; flat varying float vStyle; flat varying float vSeed;
flat varying float vStreet;
#ifdef CLOSE_FRONT
uniform sampler2D uFronts, uShops, uDayFront;
#endif
uniform sampler2D uBlank;
${my}${hy}${n2}
${Cv}
uniform highp sampler2D uKit; // see KIT
vec4 kit(int kind, int row){ return texelFetch(uKit, ivec2(kind, row), 0); }
int frontKind(int st, float r, float h){ // some fronts are only for high or for low buildings: those stand at the end of their list
  float n = st == 0 ? (h > 25. ? 6. : 4.) : st == 1 ? 5. : st == 2 ? (h < 90. ? 5. : 4.) : st == 3 ? 2. : st == 4 ? 4. : 3.;
  return int(kit(int(r * n), 7 + min(st, 5)).r + .5);
}
// Integral of one periodic opening per bay, independently along each axis.
vec2 openingIntegral(vec2 x, vec2 span){
  return floor(x) * span + min(fract(x), span);
}
vec2 openingCoverage(vec2 f, vec4 rect, vec2 w, vec2 detail){
  vec2 span = rect.zw - rect.xy, p = f - rect.xy;
  vec2 halfPixel = .5 * w;
  vec2 area = openingIntegral(p + halfPixel, span) - openingIntegral(p - halfPixel, span);
  return mix(span, clamp(area / w, 0., 1.), detail);
}
#ifdef CLOSE_FRONT
float inside(vec2 p, vec4 rect, vec2 w){
  vec2 d = min(p - rect.xy, rect.zw - p) / max(w,.002);
  return smoothstep(-.5,.5,min(d.x,d.y));
}
#endif
float band(float x, float a, float b, float w){ return smoothstep(a - w, a + w, x) * (1. - smoothstep(b - w, b + w, x)); }
float pick(float a, float b){ return fract(sin(a * 12.9898 + b * 78.233) * 43758.5453); } // for whole floors: h21 repeats every few numbers, which drew stripes
float seam(float f, float k, float w){ float a = max(k * .5, w); return (1. - smoothstep(a - w * .5, a + w * .5, min(f, 1. - f))) * k * .5 / a; } // a thin line that gets fainter, not wider, far away
float litWindow(vec2 id, float x, float s, float r2, bool office, float lit){
  float r = h21(id + s * vec2(17.3, 5.1));
  if (!office) return step(r, lit);
  float zone = h21(vec2(floor(x / 5. + r2 * 5.), id.y) + s * 5.);
  return step(zone, lit) * step(.12, r);
}
vec3 roomLight(vec2 id, float s, float gain){
  float br = .45 + 1.1 * h21(id * 1.7 + s);
  return mix(vec3(1.05,.92,.85), vec3(1.,1.02,1.12), h21(id + s * 11.)) * br * gain;
}
void main(){
  airFootprint(vP.xz);
  vec3 dPdx = dFdx(vP), dPdy = dFdy(vP);
  vec3 n = normalize(cross(dPdx, dPdy)); if (dot(n, cameraPosition - vP) < 0.) n = -n;
  float s = vSeed, y = vP.y; int st = int(vStyle + .5); vec3 am = dusk(n), V = normalize(vP - cameraPosition), c; float up = abs(n.y), r1 = h21(vec2(s, 3.)), r2 = h21(vec2(s, 5.)), glow = exp(-max(y, 0.) / 9.) * .85; vec3 warm = vec3(1.,.56,.24) * glow * .30 * uLamp;
  // Take gradients before any face can choose a different path.
#ifdef TRADE_CENTER
  vec3 T = normalize(vec3(n.z, 0., -n.x));
  vec2 q = vec2(dot(vP, T) / 1.525, (y - 57.) / 4.06);
  vec2 w = max(abs(dFdx(q)), abs(dFdy(q))) + 1e-4;
#else
  int L = st;
  float floorH = L == 3 ? 4. : (L == 2 || L == 5) ? 3.9 : L == 1 ? 4.2 : 3.45;
  float top = max(vB.y - 5., 3.), nf = max(1., floor(top / floorH + .5));
  vec2 q = vec2(vB.x, (y - 5.) / top * nf), dx = dFdx(q), dy = dFdy(q);
#endif
  if (up > .6 || (st >= 6 && st < 10)) { // roofs, tanks and plain walls
    bool roof = up > .6 && st != 6 && st != 8 && st != 9 && vStreet >= 0.;
    float photo = roof ? uAir : 0.;
    vec3 a = vec3(0.);
    if (photo < 1.) {
      float g = vn(vP.xz * .35) * .5 + vn(vP.xz * 2.1) * .3; a = st == 7 || up > .6 ? mix(vec3(.085,.09,.10), vec3(.20,.195,.19), h21(vec2(s, 2.))) * (.65 + .7 * g) : st == 8 ? vec3(.20,.13,.085) * (.75 + .5 * step(.5, fract(atan(vP.z, vP.x) * 40.))) : st == 9 ? vec3(.12,.12,.125) : mix(vec3(.30,.29,.28), vec3(.16,.13,.12), step(.6, r1)); if (st < 7 && up < .6) a *= .8 + .3 * vn(vec2(vP.x + vP.z, y) * 1.3);
    }
    if (photo > 0.) {
      vec3 tile = mix(airAlbedo(vP.xz, airRoof), airRoof, airLift);
      float grain = 1. - smoothstep(airGrain.x, airGrain.y, length(vP - cameraPosition));
      if (grain > 0.) tile *= 1. + .10 * grain * (vn(vP.xz * 2.1) - .5);
      a = mix(a, tile, photo);
    }
    c = a * (am + warm * (1. - up * .8));
#ifdef TRADE_CENTER
  } else { // One World Trade Center: each tall triangle is a mirror that leans its own way
    vec2 id = floor(q), f = fract(q);
    float calm = 1. - smoothstep(.25, .9, max(w.x, w.y));
    vec3 tn = normalize(n + (vec3(h21(id + .1), h21(id + .3), h21(id + .7)) - .5) * .012 * calm), Rp = reflect(V, tn); float F = .30 + .70 * pow(1. - clamp(dot(-V, tn), 0., 1.), 3.2);
    vec3 town = uTown * (.55 + .9 * vn(vec2(atan(Rp.x, Rp.z) * 60., Rp.y * 90.))) + vec3(1.,.62,.32) * .02 * uWin * vn(vec2(atan(Rp.x, Rp.z) * 210., Rp.y * 260.)), mir = mix(town, skyL(vec3(Rp.x, max(Rp.y, .004), Rp.z), 1.), smoothstep(-.02, .035, Rp.y + .03 * (vn(vec2(atan(Rp.x, Rp.z) * 30., s)) - .5))) + glint(Rp, 700.);
    // lit offices are stretches of a floor with dark ones between them. Each measure (stretch, pane, height of a window) turns into its average only when it gets too small to see
    float part = floor(q.x / 7. + pick(id.y, 3.) * 7.), many = (.05 + .62 * pow(pick(id.y, 11.), 1.7)) * (.45 + 1.1 * vn(vec2(part * .31 + 4., id.y * .13))) * uLit * uLit, on = mix(many, step(pick(part, id.y), many), 1. - smoothstep(.25, .9, w.x / 7.)), each = mix(.69, step(.16, h21(id * 1.3 + 2.)) * (.45 + .75 * h21(id + 5.)), 1. - smoothstep(.25, .9, w.x)), tall = mix(.67, .10 + 1.5 * band(f.y, .52, .90, .05 + .5 * w.y), 1. - smoothstep(.35, .95, w.y)), some = on * each * tall * (1. - band(y, 372., 386., .5));
    c = (vec3(.020,.030,.040) * (am * 3.4 + .06) + uRoom * vec3(.16,.19,.22)) * (1. - F) + mir * F * vec3(.90,.96,1.) + mix(vec3(1.,.74,.47), vec3(.80,.86,.92), pick(id.y, 7.)) * some * .34 * uWin * (1. - F * .5);
    c *= (1. - .42 * seam(f.x, .07, w.x)) * (1. - .55 * seam(f.y, .10, w.y)) * (1. - .30 * band(y, 372., 386., .5)); c += vec3(.62,.74,1.) * .10 * uLamp * uWin * smoothstep(405., 416., y); c *= .62 + .38 * smoothstep(0., 40., y);
#else
  } else {
    float dirt = .06 + .12 * exp(-max(vB.y - y, 0.) * .48) + .16 * glow;
    vec3 tint = (.82 + .36 * h21(vec2(s, 8.))) * (1. + vec3(.15,.025,-.15) * (r2 - .5)) * (1. - dirt * (.35 + vn(vec2(vB.x * 1.8, y * .073) + s)));
    vec3 light = tint * (am * 1.15 + warm);
    if (st == 11) {
      int b = vStreet < 0. ? 0 : 1 + int(r1 * 2.);
      vec2 p = vec2(vB.x * .22, -y / 11.) + s * 8.;
      vec2 bx = vec2(dx.x * .22, -dPdx.y / 11.), by = vec2(dy.x * .22, -dPdy.y / 11.);
      float h = min(.5, max(length(bx), length(by)) + .001);
      vec3 a = kit(b, 6).rgb;
      if (h < .5) {
        vec2 uv = vec2(fract(p.x), (float(b) + clamp(fract(p.y), h, 1. - h)) / 3.);
        a = mix(textureGrad(uBlank, uv, bx / vec2(1,3), by / vec2(1,3)).rgb, a, smoothstep(.12,.45,h));
      }
      c = a * light;
    } else {
      int j = frontKind(st, r1, vB.y); vec4 W = kit(j, 0), brick = kit(j, 1), whole = kit(j, 2), rooms = kit(L, 5); vec3 dark = kit(j, 3).rgb; // where the window is, the wall and the share of glass, the average and how deep the windows sit, an unlit pane
      vec2 id = floor(q), f = fract(q), w = max(abs(dx), abs(dy));
      float px = max(length(dx), length(dy)), far = smoothstep(.18, .92, px);
      bool office = L == 2 || (L == 3 && r2 < .6);
      float lit = (office ? .40 : L == 3 ? .34 : .40) * uLit * smoothstep(.2,.6,uLit), gain = (office ? 1.9 : 2.5) * uWin;
      // Oblique fronts still show their floors long after the bays have merged.
      vec2 footprint = max(w * 1.2, vec2(.0001)), detail = 1. - smoothstep(.40, .74, footprint); // rows of windows finer than two pixels would swim
      float day = (1. - smoothstep(.2,.9,uLit)) * max(detail.x,detail.y);
      float individual = 1. - smoothstep(.12,.58,px);
      bool glass = j == 14 || j == 16 || j == 17;
      vec3 randomPane = vec3(h21(id + .1), h21(id + .3), h21(id + .7));
      float tilt = mix((L == 3 ? .035 : .05) * (1. - far), (glass ? .006 : .009) * individual, day);
      vec3 tn = normalize(n + (randomPane - .5) * tilt), Rp = reflect(V, tn);
      // A downward ray sees the opposite buildings. Keep their outlines continuous
      // across the glass and let the sky take over gradually towards the roof.
      Rp.y = mix(abs(Rp.y), Rp.y, day);
      float cosv = clamp(dot(-V, tn), 0., 1.);
      float F = mix(L == 3 ? .20 : .07, glass ? .29 : .075, day)
              + (glass ? .80 - .09 * day : .80) * pow(1. - cosv, 4.5);
      float az = atan(Rp.x, Rp.z), skyline = vn(vec2(az * 14., s * 40.)), house = floor(az * 30.), block = h21(vec2(house, s)); if (day > 0.) block = mix(block, h21(vec2(house + 1., s)), smoothstep(.45, 1., fract(az * 30.)));
      float line = mix(.04 + .20 * skyline + .10 * step(.6,block), -.18 + .13 * skyline + .07 * block, day);
      float blur = mix(.012,.094,day), sky = smoothstep(line - blur, line + blur, Rp.y);
      vec3 town = uTown + vec3(1.,.6,.3) * .03 * uWin * (1. - far) * step(.93, h21(floor(vec2(az * 260., Rp.y * 160.))));
      town = mix(town, uTown * (.44 + .36 * block + .23 * skyline), day);
      vec3 skyColor = skyL(vec3(Rp.x, max(Rp.y,0.), Rp.z), 1.5);
      skyColor *= mix(vec3(1.), vec3(.72,.84,.94) * (.65 + .45 * smoothstep(-.17,.19,Rp.y)), day);
      vec3 mir = mix(town, skyColor, sky) + glint(Rp, 900.);
      vec3 mirror = mir * F, dim = mix(vec3(.035), .38 * am + uRoom * .52, 1. - smoothstep(.2,1.,uLit)) * (1. - F);
#ifdef CLOSE_FRONT
      if (y < 5. && vStreet > .5) { // shops at the foot of the street
        float rate = (L == 0 ? 2.9 : L == 4 ? 3.6 : 4.3) / 7.6, m = vB.x * rate + s * 3., si = floor(m), sh = h21(vec2(si, s * 5.)), ny = clamp(y / 4.75, 0., 1.); vec2 a = vec2(fract(m), 1. - ny), dX = vec2(dx.x * rate, -dPdx.y / 4.75), dY = vec2(dy.x * rate, -dPdy.y / 4.75); float ph = min(.5, .7 * max(length(dX) * 1024., length(dY) * 512.) / 512.), kind = floor(h21(vec2(si, s * 9.)) * 6.); vec4 q2 = textureGrad(uShops, (vec2(mod(kind, 2.), floor(kind / 2.)) + clamp(a, ph * .5 + .001, .999 - ph * .5)) / vec2(2., 3.), dX / vec2(2., 3.), dY / vec2(2., 3.));
        float se = clamp((q2.a - .2) * 1.25, 0., 1.), openS = step(.24, sh); float Fs = .04 + .7 * pow(1. - clamp(dot(-V, n), 0., 1.), 5.); vec3 shop = q2.rgb * (1. - se) * mix(vec3(2.6,2.3,1.9), vec3(4.4,2.6,1.6), step(.72, sh)) * (light + .03) + q2.rgb * se * mix(.05, 2.3, openS) * uShop + mir * Fs * .5; c = mix(shop, brick.rgb * light, step(4.75, y)); } else
#endif
      {
        vec3 basePane = dark * dim + mirror;
        vec3 dayPane = basePane;
        vec2 cover;
#ifdef CLOSE_FRONT
        if (day > 0.) cover = openingCoverage(f, W, footprint, detail);
#else
        if (day > 0. || far < 1.) cover = openingCoverage(f, W, footprint, detail);
#endif
        if (day > 0.) {
          float floorTone = pick(id.y,s * 19.), paneTone = randomPane.x - .5;
#ifdef CLOSE_FRONT
          if (individual > 0.) {
            float blind = office ? h21(vec2(floor(id.x / 4. + floorTone),id.y) + s * 17.) : randomPane.z;
            float pull = mix(W.w, W.y, .27 + .73 * fract(blind * 31.));
            float curtain = step(.835,blind) * smoothstep(pull - .5 * w.y, pull + .5 * w.y + .001, f.y);
            float ceiling = office ? smoothstep(mix(W.y,W.w,.68) - .5 * w.y, mix(W.y,W.w,.68) + .5 * w.y + .001,f.y) : 0.;
            dayPane *= 1. + individual * (.18 * paneTone - .43 * step(.965,randomPane.y) + .17 * ceiling);
            dayPane = mix(dayPane, vec3(.23,.212,.19) + .42 * mirror, .38 * individual * curtain);
          }
          float sill = cover.x * band(f.y,W.y - .13,W.y,.01 + .5 * w.y);
#endif
          float course = j <= 10 ? band(mod(q.y,4.),.04,.17,.01 + .5 * w.y) : 0.;
          float slab = glass ? .34 * seam(f.y,.10,w.y) : 0.;
          float cornice = 1. - smoothstep(0., .44 + w.y, nf - q.y);
          float tone = 1. + .08 * (floorTone - .5) * detail.y + .07 * paneTone * individual;
#ifdef CLOSE_FRONT
          tone -= detail.y * (.15 * sill + .19 * course + slab + .32 * cornice);
#else
          tone -= detail.y * (.19 * course + slab + .32 * cornice);
#endif
          vec3 wall = brick.rgb * light * tone;
          vec3 gridFace = mix(wall, dayPane, cover.x * cover.y);
          float loose = smoothstep(.26, .85, px); // what is left of windows, piers and rooms when each is smaller than a pixel
          if (nf > 14. && r2 > .3) { float half_ = floor(nf * (.42 + .2 * r1)); gridFace *= 1. - .30 * (band(q.y, half_, half_ + 1.5, .5 * w.y + .02) + band(q.y, nf - 3.2, nf - 1.4, .5 * w.y + .02)); }
          if (loose > 0.) { float lg = log2(max(px * 1.9, 1.)), o = exp2(floor(lg)), t = fract(lg); vec2 u = q / o + s * 57.; gridFace *= 1. + loose * (.42 * (mix(vn(u * vec2(.95,.5)), vn(u * vec2(.475,.25)), t) - .5) + .30 * (mix(vn(vec2(u.x * 1.1, s * 91.)), vn(vec2(u.x * .55, s * 91.)), t) - .5)); }
          far = mix(far, smoothstep(.08,.20,px),day);
          c = gridFace;
        } else c = vec3(0.);
        if (far > 0. && day < 1.) {
          float some = lit * (office ? .88 : 1.);
          if (uSpark > 0.) { float lg = log2(max(px * 1.7, 1.)), e0 = exp2(floor(lg)); some *= mix(1., .16 + 2.3 * mix(step(.70, h21(floor(q / e0) + s * 31.)) * h21(floor(q / e0) + 4.), step(.70, h21(floor(q / e0 * .5) + s * 31.)) * h21(floor(q / e0 * .5) + 4.), fract(lg)) * (.5 + r2), uSpark) / mix(1.,.16 + .345 * (.5 + r2),uSpark); }
          float a = brick.a, e = some * rooms.a;
          vec3 pane = basePane;
          vec3 meanFace = (whole.rgb - a * dark) * light + a * (pane - e * (pane - mirror * .35) + some * rooms.rgb * vec3(1.025,.97,.985) * gain);
          c = mix(meanFace,c,day);
        }
        if (far < 1.) {
#ifdef CLOSE_FRONT
          float flip = step(.5,h21(id + s * 13.)), bay = floor(12. * h21(id * 1.9 + s * 3.));
          vec2 g = vec2(mix(f.x,1. - f.x,flip), f.y), uv = g;
          float edge = 0., shade = 0., depth = whole.a * (1. - smoothstep(.042,.08,px));
          if (depth > 0.) {
            // Recover the direction and spacing of the actual bays, including clipped wall segments.
            vec3 T = vec3(n.z,0.,-n.x);
            vec2 ds = vec2(dot(dPdx,T),dot(dPdy,T));
            float rate = dot(ds,vec2(dx.x,dy.x)) / max(dot(ds,ds),1e-10);
            vec2 size = depth * vec2(rate * (1. - 2. * flip), nf / top);
            vec4 aperture = W + vec4(-.024,-.024,.024,.024);
            float opening = inside(g,aperture,w);
            vec2 back = g + vec2(dot(V,T),V.y) * size / max(dot(-V,n),.025);
            edge = opening * (1. - inside(back,aperture,w));
            uv = mix(g,clamp(back,aperture.xy,aperture.zw),opening);
            float sun = dot(n,uSunD);
            if (uSunOn > .5 && sun > 0.) {
              vec2 hit = uv + vec2(dot(uSunD,T),uSunD.y) * size / sun;
              shade = opening * (1. - inside(hit,aperture,w));
            }
          }
          vec2 dir = vec2(1. - flip * 2.,-1.), grid = vec2(12.,19.);
          float h = min(.5,.65 * px + .003);
          vec4 t = textureGrad(uDayFront, (vec2(bay,float(j)) + clamp(vec2(uv.x,1. - uv.y),h,1. - h)) / grid, dx * dir / grid, dy * dir / grid);
          vec3 pane = mix(t.rgb * dim + mirror, dayPane + .22 * (t.rgb - dark) * dim, day) - t.rgb * dim * shade * .55;
          if (lit > 0.) {
            float want = litWindow(id, q.x, s, r2, office, lit);
            if (want > .5) {
              float row = floor(h21(id * 1.9 + s * 3.) * 3.), k = floor(h21(id * 2.7 + s) * 2.), col = 2. * k + mod(row + 1. - want + (L == 0 ? 1. : 0.), 2.), cell = float(L) * 12. + row * 4. + col;
              vec4 win = kit(L, 4); vec2 ratio = (win.zw - win.xy) / (W.zw - W.xy);
              vec2 at = win.xy + (uv - W.xy) * ratio;
              vec2 stepUV = dir * ratio / vec2(8.,9.);
              vec4 room = textureGrad(uFronts, (vec2(mod(cell,8.),floor(cell / 8.)) + clamp(vec2(at.x,1. - at.y),h,1. - h)) / vec2(8.,9.),dx * stepUV,dy * stepUV);
              pane = mix(pane, room.rgb * roomLight(id, s, gain) + mirror * .35, clamp((room.a - .2) * 1.25,0.,1.));
            }
          }
          vec3 frame = light;
          if (shade > 0.) frame -= tint * uSunC * (1.15 * shade * max(dot(n,uSunD),0.) * sunShade(vP,n));
          vec3 face = mix(t.rgb * max(frame,vec3(0.)),pane,t.a);
          c = mix(mix(face,brick.rgb * light * (.42 - .18 * shade),edge),c,far);
#else
          // Keep the same lit rooms until even the bays merge into the average front.
          vec3 pane = basePane;
          if (lit > 0. && litWindow(id, q.x, s, r2, office, lit) > .5)
            pane += rooms.rgb * roomLight(id, s, gain) + rooms.a * (mirror * .35 - pane);
          vec3 face = mix(brick.rgb * light, pane, cover.x * cover.y);
          c = mix(face, c, far);
#endif
        }
      }
    }
    c *= .62 + .38 * smoothstep(0., 24., y + glow * 14.);
#endif
  }
  gl_FragColor = vec4(haze(c, vP), 1.);
}`,a2=`
uniform sampler2D uAsph, uAsphN, uPav, uPavN; uniform samplerCube uEnv; uniform float uOn;
vec3 wet(vec3 al, sampler2D nm, vec2 uv, vec3 P, vec3 light, float damp, float d){
  float near = 1. - smoothstep(30., 90., d), pud = smoothstep(.50, .66, vn(P.xz * .23) * .62 + vn(P.xz * .9 + 7.) * .25 + vn(P.xz * 4.) * .1 + damp * .22 - (1. - uWet) * .16); vec3 V = normalize(P - cameraPosition); vec2 t = (texture2D(nm, uv).rg - .5) * 2.; vec3 N = normalize(vec3(t.x * mix(.55, .035, pud), 1., -t.y * mix(.55, .035, pud))); vec3 R = reflect(V, N); R.y = max(R.y, .012); float rough = mix(.42, .05, pud), F = (.028 + .972 * pow(1. - clamp(dot(-V, N), 0., 1.), 5.)) * mix(.62 * uWet, 1., pud);
  vec3 fall = mix(uTown + vec3(.025,.011,0.) * uLamp, skyL(R, 3.), smoothstep(.22, .55, R.y)); if (uOn > .5) fall = textureLod(uEnv, R, 1. + rough * 7.).rgb; vec3 mir = fall; if (near > 0.) { vec4 s = screenRay(P + vec3(0., .02, 0.), R, rough, .22, 1.); mir = mix(fall, s.rgb, s.a * near); }
  return al * mix(mix(1.15, .62, uWet), .34, pud) * light + mir * F; }`;function o2(e){let t=new Map,n=(e,t)=>(e<<16)+t;for(let[r,i,...a]of e)for(let e=0;e+3<a.length;e+=2){let i=a[e],o=-a[e+1],s=a[e+2],c=-a[e+3],l=r/2+8,u=s-i,d=c-o,f=[i,o,u,d,u*u+d*d,l*l];for(let e=Math.floor((Math.min(i,s)-l)/64);e<=(Math.max(i,s)+l)/64;e++)for(let r=Math.floor((Math.min(o,c)-l)/64);r<=(Math.max(o,c)+l)/64;r++){let i=n(e,r);t.has(i)||t.set(i,[]),t.get(i).push(f)}}return(e,r,i,a)=>{let o=t.get(n(Math.floor(e/64),Math.floor(r/64)));if(o)for(let[t,n,s,c,l,u]of o){if((s*i+c*a)**2<.5*l*(i*i+a*a)||!l)continue;let o=Math.max(0,Math.min(1,((e-t)*s+(r-n)*c)/l));if((e-t-o*s)**2+(r-n-o*c)**2<u)return!0}return!1}}function s2(e,t,n,r){for(let i=0;i<e.length;i+=4){let a=e[i+3]+32768>>8;if(a===7&&i>=64&&e[i-1]!==e[i+3]){let r=e[i-1]+32768>>8;if((r===6||r===9)&&e[i-61]===e[i-1]&&e[i+15]===e[i+3]&&e[i+19]!==e[i+3]&&e[i-3]===e[i+1]&&Math.hypot(e[i+8]-e[i],e[i+10]-e[i+2])*n<9)for(let e=i/2+1;e<i/2+8;e+=2)t[e]|=32768}if(a>5&&a!==11)continue;let o=0;if(a===11)for(let t of[-4,4]){let n=i+t;for(;e[n+3]===e[i+3];)n+=t;if((e[n+3]&255)!=(e[i+3]&255))continue;let r=e[n+3]+32768>>8;(r<2||r===5)&&(o=32768)}else e[i+1]===0&&r((e[i]+e[i+4])*n*.5,(e[i+2]+e[i+6])*n*.5,e[i+4]-e[i],e[i+6]-e[i+2])&&(o=16384);if(o)for(let e=i/2+1;e<i/2+8;e+=2)t[e]|=o;i+=12}}async function c2(e){let t=`gl_Position = projectionMatrix * viewMatrix * vec4(aPos.xyz * uS, 1.);`,n=`invariant gl_Position; attribute vec4 aPos; uniform float uS;`;function r(e){let r={side:2,uniforms:{uS:{value:e},uKit:{value:r2}}},i=(e,...i)=>new py({...r,defines:e,depthWrite:!1,vertexShader:`${n} attribute vec2 aU; varying vec3 vP; varying vec2 vB; flat varying float vStyle, vSeed, vStreet;
      void main(){
        float w = aPos.w + 32768.; vStyle = floor(w / 256.); vSeed = mod(w, 256.) / 256.;
        vP = aPos.xyz * uS; vB = vec2(aU.x / 64., mod(aU.y,16384.) / 10.);
        vStreet = aU.y >= 32768. ? -1. : floor(aU.y / 16384.);
        ${t}
      }`,fragmentShader:i2},`uAir`,`uAirMap`,...i),a=new gd({...r,colorWrite:!1,vertexShader:`${n} void main(){ ${t} }`,fragmentShader:`void main(){}`});return{near:i({CLOSE_FRONT:1},`uBlank`,`uFronts`,`uShops`,`uDayFront`),far:i({},`uBlank`),tower:i({TRADE_CENTER:1}),depth:a}}let i=new nc(new Uint8Array(65536),256,256,D);i.magFilter=i.minFilter=o,i.needsUpdate=!0;let a={value:i},s=new py({uniforms:{...wy,uGlow:a},side:2,depthWrite:!1,vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vP; uniform sampler2D uGlow; ${my}${hy}${n2}${t2}${a2}
    ${Cv}
    vec3 originalLand(vec3 day){ // the ground until the photographs are here
      float g = vn(vP.xz * .05), h = vn(vP.xz * .006 + 4.); vec2 t = vP.xz; float d = length(vP - cameraPosition); vec3 al = mix(vec3(.12,.118,.115), vec3(.17,.165,.155), g), li = day + vec3(1.,.56,.24) * .13 * (.5 + h) * uLamp * uOpen, c = al * li; if (d > 1700.) { vec2 q = t / vec2(58., 84.), w = fwidth(t); float bl = h21(floor(q)), k = smoothstep(1700., 2600., d); vec2 e = abs(fract(q) - .5); float roof = step(max(e.x, e.y), .42) * (1. - smoothstep(20., 60., max(w.x, w.y))); vec2 g2 = t / 21.; float sp = h21(floor(g2) + 3.), pt = smoothstep(.34, .10, length(fract(g2) - .5)), fine = 1. - smoothstep(5., 22., max(w.x, w.y)); float on = step(.80, sp) * mix(.11, pt, fine) * (.4 + 1.4 * h21(floor(g2))); vec2 fq = fract(q), lot = vec2(floor(q.x) * 2. + step(.5, fq.x), floor(t.y / 8.5)); float hl = h21(lot + 11.), see = 1. - smoothstep(5., 16., max(w.x, w.y)), park = smoothstep(.62, .72, vn(t * .0021 + 5.)); vec3 house = mix(mix(vec3(.105,.103,.10), vec3(.27,.265,.255), hl * hl), vec3(.17,.10,.08), step(.84, h21(lot + 5.))), yard = mix(vec3(.060,.080,.040), vec3(.13,.12,.10), h21(lot + 2.)), road = mix(vec3(.105,.104,.105), vec3(.055,.075,.038), step(h21(floor(t / 6.5)), .42)); house = mix(house * smoothstep(.0, .012, abs(fq.x - .5) - .045) + yard * (1. - smoothstep(.0, .012, abs(fq.x - .5) - .045)), vec3(.150,.143,.132) * (.75 + .5 * bl), 1. - see); vec3 day = li * mix(mix(mix(vec3(.118,.116,.104), road, see), house, roof), vec3(.066,.080,.044) * (.7 + .6 * h21(floor(t / 9.))), park); c = mix(c, mix(day, c * mix(.75, .5 + .9 * bl, roof), min(uLamp, 1.)) + mix(vec3(1.,.55,.22), vec3(.9,.85,.8), step(.93, sp)) * on * .95 * uLamp, k); } 
      return c;
    }
    void main(){
      vec2 t = vP.xz;
      airFootprint(t);
      float d = length(vP - cameraPosition);
      vec3 c = vec3(0.), day = dusk(vec3(0,1,0)), li = day + vec3(1.,.56,.24) * .13 * uLamp * uOpen;
      if (uAir < 1.) c = originalLand(day);
      if (uAir > 0.) {
        vec3 seen = airAlbedo(t, airLand), city = seen * li;
        if (d > airTown.x && uLamp > 0.) { // what all the lamps there give together: town centres glow, parks and marshes stay dark. The single lights are points, see below
          float g = texture2D(uGlow, t / 37260. + .5).r;
          city = city * mix(1., .55, smoothstep(airTown.x,airTown.y,d) * min(uLamp,1.)) + mix(vec3(.026,.0150,.0070), vec3(.024,.0185,.0135), vn(t * .0011)) * (uLamp * g * g * smoothstep(airTown.x,airTown.y,d));
        }
        c = mix(c,city,uAir);
      }
      if (d < 160.) { // paving close by
        vec2 uv = t / 2.4;
        vec3 paving = texture2D(uPav,uv).rgb * .62 * (.7 + .5 * vn(t * .05));
        c = mix(wet(paving,uPavN,uv,vP,li,0.,d),c,smoothstep(70.,160.,d));
      }
      gl_FragColor = vec4(haze(c,vP),1.);
    }`},`uAir`,`uAirMap`,`uPav`,`uPavN`,`uAsph`,`uAsphN`,`uEnv`,`uOn`),c=new py({uniforms:wy,side:2,depthWrite:!1,vertexShader:`attribute vec4 aR; varying vec3 vP; varying vec4 vR; void main(){ vP = position; vR = aR; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vP; varying vec4 vR; ${my}${hy}${n2}${t2}${a2}
    ${Cv}
    void main(){
      airFootprint(vP.xz);
      float photo = airCoverage();
      float d = length(vP - cameraPosition), far = smoothstep(250., 900., d); float a = abs(vR.y), across = vR.y * vR.z * .5; float lx = (fract(vR.x / 28.) - .5) * 28.; float pool = exp(-(lx * lx) / 90.) * (.45 + .75 * a); pool = mix(pool, .5, far);
      float edge = vR.z * .5 - abs(across), fw = fwidth(across) + .01;
      vec2 ru = vP.xz / 2.6;
      vec3 al = vec3(0.);
      float g = .5;
      if (photo < 1.) {
        g = vn(vP.xz * .9) * .4 + vn(vP.xz * .12) * .6;
        al = vec3(.075,.076,.080) * (.75 + .5 * g); if (d < 200.) { vec3 tx = mix(textureGrad(uAsph,ru,airDx/2.6,airDz/2.6).rgb, textureGrad(uAsph,ru.yx*.37+.3,airDx.yx*(.37/2.6),airDz.yx*(.37/2.6)).rgb, .4) * .24 * (.7 + .6 * g); float patchy = smoothstep(.02, 0., abs(vn(floor(vP.xz * .11) + 3.) - .5) - .12); al = mix(tx * mix(1., .72, patchy), al, smoothstep(80., 200., d)); } float dash = step(.45, fract(vR.x / 9.)); float line = (1. - smoothstep(.07, .07 + fw, abs(abs(across) - (vR.w > 1.5 ? .12 : 99.)))) + dash * (1. - smoothstep(.06, .06 + fw, abs(abs(across) - vR.z * .22))); al = mix(al, vR.w > 1.5 && abs(across) < .4 ? vec3(.5,.36,.06) : vec3(.42), clamp(line, 0., 1.) * (1. - far) * .8 * smoothstep(.25, .6, vn(vP.xz * 5.) * .6 + vn(vP.xz * 1.3) * .5)); al = mix(al, vec3(.20,.195,.185), (1. - smoothstep(.16, .20, edge)) * (1. - far)); al *= 1. - .55 * smoothstep(.6, .2, edge) * step(.18, edge) * (1. - far);
      }
      if (photo > 0.) al = mix(al,airAlbedo(vP.xz,airRoad),photo);
      vec3 V = normalize(vP - cameraPosition); float F = pow(1. - clamp(-V.y, 0., 1.), 5.); vec3 li = dusk(vec3(0,1,0)) + vec3(1.,.60,.29) * mix(.85, .42, smoothstep(120., 500., d)) * pool * uLamp, c = al * li + vec3(1.,.44,.13) * far * .055 * uLamp * clamp(vR.z / 12., .6, 1.6) * (.55 + .9 * vn(vP.xz * .03)) + skyL(normalize(vec3(V.x, .12, V.z)), 5.) * F * .22 * (.6 + .6 * g); if (d < 160.) c = mix(wet(al, uAsphN, ru, vP, li, smoothstep(1.6, .3, edge), d), c, smoothstep(80., 160., d));
      gl_FragColor = vec4(haze(c, vP), 1.); }`},`uAir`,`uAirMap`,`uAsph`,`uAsphN`,`uPav`,`uPavN`,`uEnv`,`uOn`),l=new id,u=new yo().setAttribute(`position`,l.attributes.position),d=new yo;e(new Es(l,s),new Es(u,c),...Object.values(r(1)).map(e=>new Es(d,e)));let{buf:f,head:p}=await Sv(`data/city.bin`),m=new fi,h=[],g=o2(p.roads),_=[],v=[];function y(e,t){if(!t){if(y.on){for(let e of v)e.mesh.visible=e.twin.visible=!0;y.on=!1}return}y.on=!0;let[n,r]=t,i=Math.sin(n),a=Math.cos(n),o=Math.sin(r),s=Math.cos(r),c=(t,n,{min:r,max:i})=>t*((t>0?i.x:r.x)-e.x)+n*((n>0?i.z:r.z)-e.z)>-6;for(let{mesh:e,twin:n,box:r}of v)e.visible=n.visible=t.length>0&&c(-i,-a,r)&&c(o,s,r)}p.layers.forEach((e,t)=>{let n=new yo,i=p.scales[t];n.setAttribute(`position`,new to(new Int16Array(f,e.p,e.verts*4),4)),n.setAttribute(`aU`,new to(new Uint16Array(f,e.u,e.verts*2),2)),n.setIndex(new to(new Uint32Array(f,e.i,e.index),1)),s2(n.getAttribute(`position`).array,n.getAttribute(`aU`).array,i,g);let{near:a,far:o,tower:s,depth:c}=r(i),l=n.getAttribute(`position`),u=n.index.array,d=e=>l.array[u[e]*4+3]+32768>>8==10;for(let[t,r,i,u,f,p,h,g]of e.groups){let e=new la(new U(i,u,f),new U(p,h,g));function y(t,r,i){let u=new yo;u.setAttribute(`aPos`,l),u.setAttribute(`aU`,n.getAttribute(`aU`)),u.setIndex(n.index),u.setDrawRange(t,r),u.boundingBox=e,u.boundingSphere=e.getBoundingSphere(new co);let d=new Es(u,i),f=new Es(u,c);d.matrixAutoUpdate=f.matrixAutoUpdate=!1,f.renderOrder=-1,f.userData.cast=!1,d.userData.cast=c,m.add(f,d),v.push({mesh:d,twin:f,box:e}),i!==s&&_.push({mesh:d,near:a,far:o})}for(let e=t;e<t+r;){let n=d(e),i=e+3;for(;i<t+r&&d(i)===n;)i+=3;y(e,i-e,n?s:a),e=i}}});let b={value:0};h.push(e=>b.value=e),i.image.data.set(new Uint8Array(f,p.glow,65536)),i.needsUpdate=!0;let x=new Es(new id(6e4,6e4).rotateX(-Math.PI/2),new py({depthWrite:!1,uniforms:{uT:b,uGlow:a},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vP; uniform float uT; uniform sampler2D uWaves, uGlow; ${my}${hy}${n2}${Cv}
    vec2 turn(vec2 p, vec2 a){ return vec2(a.x * p.x - a.y * p.y, a.y * p.x + a.x * p.y); }
    vec2 waves(vec2 p, float size, vec2 a, vec2 drift){ return turn(texture2D(uWaves, turn(p, a) / size + drift * uT).xy * 2. - 1.004, vec2(a.x, -a.y)); } // slopes, 1 is three times the usual one
    void main(){
      vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec2 p = vP.xz; airFootprint(p); float point = max(length(airDx), length(airDz)); // how many metres one point of the picture covers
      vec3 own = vec3(1.); if (uAir > 0.) { vec3 w = aerial(p) / vec3(.128,.196,.128); own = mix(own, clamp(w * w, .45, 2.6), uAir); } // currents, mud and the wakes of ships, from the photographs
      float wind = vn(p * vec2(.0017, .0031) + uT * .004) * .55 + vn(p * vec2(.0062, .0105) + 7. - uT * .008) * .45, force = mix(.55, 1.3, wind * wind * (3. - 2. * wind));
      float a = 1. / (1. + point * point * .30), b = 1. / (1. + point * point * 2.2);
      vec2 s = (waves(p, 61., vec2(.81,.58), vec2(.020,.012)) * .30 + (b > .02 ? waves(p, 19., vec2(-.50,.866), vec2(-.05,.06)) * .27 : vec2(0.)) + waves(p, 293., vec2(.96,-.28), vec2(.0045,.003)) * .16) * force;
      float rough = (.0105 * (1. - a) + .0085 * (1. - b) + .0025) * force * force, sv = sqrt(rough);
      vec3 N = normalize(vec3(-s.x, 1., -s.y)), R = reflect(V, N); float c0 = max(dot(-V, N), .02), F = .02 + .98 * pow(1. - c0, 5. * exp(-2.69 * sv)) / (1. + 22.7 * pow(sv, 1.5));
      R.y = abs(R.y) + sv * .55; vec3 up = dusk(vec3(0,1,0)), sky = skyL(normalize(R), 3.5); sky = mix(uTown * .9 + sky * .25, sky, smoothstep(.02, .16, R.y)); // low down it mirrors the far bank
      vec3 c = vec3(.021,.030,.025) * own * up + sky * F;
      if (uSunOn > .5) { vec3 h = normalize(uSunD - V); vec2 q = -h.xz / h.y - s; float w = rough + .0016; c += min(uSunC * 3.14 * exp(-dot(q, q) / (2. * w)) / (6.283 * w) * F * .25 / max(-V.y, .12), vec3(14.)) * (up.r > uAmb1.r * 1.02 ? 1. : 0.); } // the path of light towards the sun
      else c += min(glint(R, 90.) * .35 * (.4 + 1.2 * vn(p * .31 + uT)), vec3(4.)) * F * 6.;
      if (uLamp > 0.) { // the lights of the bank behind, drawn out into streaks by the waves
        vec2 way = normalize(V.xz); float bank = texture2D(uGlow, (p + way * 190.) / 37260. + .5).r + .45 * texture2D(uGlow, (p + way * 430.) / 37260. + .5).r;
        if (bank > .01 && max(abs(p.x), abs(p.y)) < 18000.) { float az = atan(way.x, way.y) * 57.3 + s.x * .35, m = vn(vec2(az * 9.7, 2.)), q = vn(vec2(az * 2.7, 9.)); m *= m * m; q *= q;
          c += mix(vec3(1.,.58,.25), vec3(.95,.90,.90), smoothstep(.45, .8, vn(vec2(az * 4.1, 21.)))) * (m * 1.3 + q * .22) * bank * bank * (.35 + 2.2 * clamp(.38 + s.y * 2.2, 0., 1.)) * exp(V.y * 2.6) * .16 * uLamp; } }
      gl_FragColor = vec4(haze(c, vP), 1.); }`},`uAir`,`uAirMap`,`uWaves`));x.name=`water`,x.frustumCulled=!1,m.add(x);let S=new Es(new ad(p.land.map(({ring:e})=>new bl(e.map(([e,t])=>new H(e,t))))).rotateX(-Math.PI/2),s);S.name=`land`,S.frustumCulled=!1,m.add(S);let C=[],w=[],T=[],E=0,O=[];for(let[e,t,...n]of p.roads){let r=0;for(let i=0;i+3<n.length;i+=2){let[a,o,s,c]=n.slice(i,i+4),l=s-a,u=c-o,d=Math.hypot(l,u);if(d<.5)continue;let f=-u/d*(e/2),p=l/d*(e/2),m=l/d*e*.25,h=u/d*e*.25;C.push(a-m+f,.05,-(o-h+p),a-m-f,.05,-(o-h-p),s+m+f,.05,-(c+h+p),s+m-f,.05,-(c+h-p)),w.push(r,1,e,t,r,-1,e,t,r+d,1,e,t,r+d,-1,e,t),T.push(E,E+1,E+2,E+2,E+1,E+3),E+=4,r+=d,Math.hypot((a+s)/2,(o+c)/2)<5200&&d>14&&O.push([a,o,s,c,d,e,t])}}let k=new yo;k.setAttribute(`position`,new G(C,3)),k.setAttribute(`aR`,new G(w,4)),k.setIndex(T);let A=new Es(k,c);A.name=`roads`,A.frustumCulled=!1,m.add(A);let j=O.reduce((e,t)=>e+t[4],0),M=9e3,N=new Float32Array(M*4),P=new Float32Array(M*4),ee=0,F=(e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff)(4242);for(let[e,t,n,r,i,a,o]of O){let s=Math.floor(i/j*M*.5+F());for(let c=0;c<s&&ee<8999;c++){let s=o===2?F()<.5:o===-1,c=(o===2?.25:(Math.floor(F()*2)-.5)*.5)*a*.9,l=(r-t)/i,u=-(n-e)/i,d=s?[n,r,e,t]:[e,t,n,r],f=s?-1:1,p=F(),m=(6+F()*5)/i;for(let e of[0,1])N.set([d[0]+l*c*f,d[1]+u*c*f,d[2]+l*c*f,d[3]+u*c*f],ee*4),P.set([p-e*4.2/i,m,e,F()],ee*4),ee++}}let te=new yo;te.setAttribute(`position`,new to(new Float32Array(M*3),3)),te.setAttribute(`aA`,new to(N,4)),te.setAttribute(`aB`,new to(P,4)),te.setDrawRange(0,ee);let I={value:1},ne=new hc(te,new gd({transparent:!0,depthWrite:!1,blending:2,uniforms:{uT:b,uPx:I,uLamp:J.u.uLamp},vertexShader:`attribute vec4 aA, aB; uniform float uT, uPx, uLamp; varying vec3 vC;
    void main(){ float k = fract(aB.x + uT * aB.y); vec2 p = mix(aA.xy, aA.zw, k), dir = normalize(aA.zw - aA.xy); vec3 w = vec3(p.x, .75, -p.y); vec3 v = cameraPosition - w; float d = length(v), face = dot(normalize(v.xz), vec2(dir.x, -dir.y)) * (aB.z > .5 ? -1. : 1.); float vis = smoothstep(-.2, .35, face) * smoothstep(70., 130., d); vC = mix(vec3(.34,.35,.37), aB.z > .5 ? vec3(1.,.07,.03) * .9 : vec3(1.,.86,.64) * 1.35, min(uLamp, 1.)) * vis * smoothstep(0., .04, k) * smoothstep(1., .96, k) * (.6 + .6 * aB.w) * clamp(1400. / d, .28, 1.); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); gl_PointSize = clamp(420. / d, 1.6, 26.) * uPx; }`,fragmentShader:`varying vec3 vC; void main(){ vec2 p = gl_PointCoord - .5; float r = dot(p, p) * 4.; gl_FragColor = vec4(vC * (exp(-r * 7.) * 1.6 + exp(-r * 2.2) * .25 * (1. - r)) * step(r, 1.), 1.); }`}));ne.frustumCulled=!1,ne.renderOrder=5,m.add(ne);let re=[];for(let[e,t,n,r,i,a]of O)for(let o=14;o<i;o+=28)for(let s of[-1,1])re.push(e+(n-e)*o/i+-(r-t)/i*a*.56*s,8,-(t+(r-t)*o/i+(n-e)/i*a*.56*s));let ie=new yo;ie.setAttribute(`position`,new G(re,3));let ae=new hc(ie,new gd({transparent:!0,depthWrite:!1,blending:2,uniforms:{uPx:I,uLamp:J.u.uLamp},vertexShader:`uniform float uPx, uLamp; varying float vA; void main(){ float d = length(cameraPosition - position); vA = clamp(900. / d, .14, 1.) * smoothstep(45., 100., d) * uLamp; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); gl_PointSize = clamp(300. / d, 1.4, 16.) * uPx; }`,fragmentShader:`varying float vA; void main(){ vec2 p = gl_PointCoord - .5; float r = dot(p, p) * 4.; gl_FragColor = vec4(vec3(1.,.62,.28) * vA * exp(-r * 4.) * step(r, 1.) * 1.1, 1.); }`}));ae.frustumCulled=!1,ae.renderOrder=4,m.add(ae);{let e=i.image.data,t=[],n=[],r=37260/256;for(let i=0;i<256;i++)for(let a=0;a<256;a++){let o=e[i*256+a]/255,s=(a+.5)*r-18630,c=(i+.5)*r-18630,l=Math.hypot(s,c);if(!o||l<2500)continue;let u=o*o*Math.min(14,Math.max(1.3,14*(3300/l)**1.5)),d=(Math.imul((a>>3)*73+(i>>3)*179+11,0x9e3779b1)>>>16)%7*.224,f=Math.cos(d),p=Math.sin(d);for(let e=Math.floor(u+F());e>0;e--){let e=s+(F()-.5)*r,i=c+(F()-.5)*r,a=F(),o=F();if(a<.75){let t=e*f+i*p,n=i*f-e*p;a<.5?t=Math.round(t/82)*82+o*7:n=Math.round(n/190)*190+o*7,e=t*f-n*p,i=t*p+n*f}t.push(e,a<.75?9:8+26*o*o,i);let l=.2+.8*F()**5,[u,d,m]=a>.985?[1,.12,.08]:o>.55||a>.75?[1,.88,.72]:[1,.58,.24];n.push(u*l*255,d*l*255,m*l*255)}}let a=new yo;a.setAttribute(`position`,new G(t,3)),a.setAttribute(`aC`,new no(n,3,!0));let o=new hc(a,new gd({transparent:!0,depthWrite:!1,blending:2,uniforms:{uPx:I,uLamp:J.u.uLamp,uClear:J.u.uClear},vertexShader:`attribute vec3 aC; uniform float uPx, uLamp, uClear; varying vec3 vC; void main(){ float d = length(cameraPosition - position), s = clamp(4600. / d, .9, 2.) * uPx; vC = aC * uLamp * clamp(4200. / d, .30, 1.3) * exp(-d / (9000. * uClear)) * min(1., s * s) * step(.01, uLamp); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); gl_PointSize = max(s, 1.); }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.); }`}));o.name=`beyond`,o.frustumCulled=!1,o.renderOrder=4,m.add(o)}let[oe,se]=p.trees,ce=new Int16Array(f,se,oe*4),le={value:0},ue={value:1e3},de=new fi;m.add(de);{let e=new yo;e.setAttribute(`position`,new to(new Float32Array(oe*3),3)),e.setAttribute(`aT`,new to(ce,4));let t={uHigh:le,uFocal:ue},n=`attribute vec4 aT; uniform float uHigh, uFocal; varying vec3 vP; varying vec2 vS; varying float vR;
      vec3 foot(){ vR = aT.z * .01 * uHigh; vS = vec2(aT.w / 32767., fract(aT.w * .0137)); return vec3(aT.x / 15., 0., -aT.y / 15.); }
      void show(vec3 p, float r, float bias){ vP = p; vec4 v = viewMatrix * vec4(p, 1.); gl_PointSize = 2. * r * uFocal / max(-v.z, 1.); v.xyz *= 1. - bias / max(-v.z, 20.); gl_Position = r > 0. ? projectionMatrix * v : vec4(0., 0., 9., 1.); }`,r=new hc(e,new py({uniforms:t,vertexShader:`${n} void main(){ vec3 p = foot(); show(p + vec3(0., 4.2 + vR * .9, 0.), vR * 1.12, 0.); }`,fragmentShader:`varying vec3 vP; varying vec2 vS; varying float vR; ${my}${hy}${n2}
      void main(){ vec2 p = gl_PointCoord * 2.24 - 1.12; p.y = -p.y; float seed = vS.x * 91., r = length(p), a = atan(p.y, p.x), rim = .80 + .24 * vn(vec2(a * 2.2 + seed, seed)) + .10 * vn(p * 9. + seed); if (r > rim) discard; r /= rim; // ragged, no circle
        vec3 s = vec3(p, sqrt(max(0., 1. - r * r))), n = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]) * s.x + vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]) * s.y + vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) * s.z);
        float clump = vn(p * 3.3 + seed), leaf = vn(p * 9. + seed * 3.), deep = smoothstep(.12, .85, clump * .62 + leaf * .38); n = normalize(n + vec3(clump - .5, .25, leaf - .5) * .9);
        vec3 al = mix(vec3(.040,.058,.020), vec3(.105,.125,.040), deep) * mix(vec3(.82,.92,.95), vec3(1.22,1.04,.80), vS.y); al = mix(al, vec3(.13,.085,.030), step(.93, vS.x) * .7);
        gl_FragColor = vec4(haze(al * (dusk(n) * mix(.55, 1.25, deep) + vec3(1.,.56,.22) * .13 * uLamp * smoothstep(.6, -.7, n.y)), vP), 1.); }`})),i=new hc(e,new py({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`${n}${my}${n2} varying float vK, vA; void main(){ vec3 p = foot(); float sun = uSunOn > .5 ? sunShade(p + vec3(0., 7., 0.), vec3(0., 1., 0.)) : 0.; vec2 o = -uSunD.xz / max(uSunD.y, .35) * 5. * sun; p += vec3(o.x, .1, o.y); vA = mix(.34, .60, sun); vK = clamp(normalize(cameraPosition - p).y, .08, 1.); show(p, vR * 1.2, 4.); }`,fragmentShader:`varying float vK, vA; varying vec3 vP; void main(){ vec2 p = gl_PointCoord * 2. - 1.; p.y /= vK; float r = dot(p, p); if (r > 1.) discard; gl_FragColor = vec4(vec3(.004,.005,.007), vA * (1. - r)); }`}));for(let e of[i,r])e.frustumCulled=!1,e.matrixAutoUpdate=!1,de.add(e);r.name=`trees`,r.renderOrder=0,i.renderOrder=7.5}let fe=[];for(let e of p.bridges)for(let t of[0,24])for(let[n,r,i]of e.cab)fe.push(new U(n-e.e[1]*t,i,-(r+e.e[0]*t)));let pe=new hc(new yo().setFromPoints(fe),ae.material.clone());return pe.material.uniforms.uPx=I,pe.material.uniforms.uLamp=J.u.uLamp,pe.frustumCulled=!1,pe.renderOrder=4,m.add(pe),{group:m,labels:p.labels,look:function(e,t){let n=.95/t;for(let t=0;t<_.length;t++){let{mesh:r,near:i,far:a}=_[t],o=r.geometry.boundingBox.distanceToPoint(e);o>n?r.material=a:o<.95*n&&(r.material=i)}},only:y,trees:ce,crown:de,tick:(e,t,n,r)=>{h.forEach(t=>t(e)),I.value=t,ue.value=r,le.value=Math.min(1,Math.max(0,(n-14)/30)),de.visible=le.value>0}}}var l2=[`zebra`,`pave`,`roads`,`land`,`water`,`sky`];function u2(e,t){for(let n of e){let e=l2.indexOf(n.name),r=n.material;r.depthWrite=t&&e<5,n.renderOrder=t?1+e:e-100+(l2.length-e)*2-l2.length,t&&!r.stencilWrite&&(r.stencilWrite=!0,r.stencilRef=0,r.stencilFunc=514,r.stencilZPass=n.name===`sky`?pt:mt)}}var d2=(e,t)=>{let n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let[r,i]=t[n],[a,o]=t[n+1],s=Math.min(1,Math.max(0,(e-r)/(a-r))),c=s*s*(3-2*s);return i+(o-i)*c};function f2(e){let t=[],n=[],r=[],i=0,a=(e,a,o)=>{for(let r=0;r<=e;r++)for(let i=0;i<=a;i++){let[s,c,l,u,d]=o(r/e,i/a);t.push(s,c,l),n.push(u,d)}for(let t=0;t<e;t++)for(let e=0;e<a;e++){let n=i+t*(a+1)+e,o=n+a+1;r.push(n,o,n+1,o,o+1,n+1)}i+=(e+1)*(a+1)},o=(e,t)=>Math.sign(e)*Math.abs(e)**t,s=e?.12:0,c=[[-2.36,.74],[-2.28,.92],[-2.05,1+s*.6],[-1.6,1.02+s*.7],[.7,.98+s*.7],[1.15,.95+s*.7],[1.9,.82+s*.7],[2.2,.72+s*.6],[2.34,.58]],l=[[-2.36,.42],[-2.2,.27],[-1.8,.21],[1.8,.2],[2.2,.24],[2.34,.36]],u=[[-2.36,.62],[-2.27,.8],[-2,.875],[-1.2,.91],[1,.905],[1.8,.875],[2.15,.79],[2.34,.56]];a(44,36,(e,t)=>{let n=e*2-1,r=2.35*Math.sin(n*Math.PI/2)*.6+2.35*n*.4,i=t*Math.PI*2,a=Math.min(1,(1-Math.abs(r)/2.352)*40),s=d2(r,c),d=d2(r,l),f=d2(r,u),p=(s+d)/2,m=(s-d)/2,h=o(Math.sin(i),.34),g=o(Math.cos(i),.3),_=p+m*h*a,v=1-.055*Math.max(0,h)**2-.05*Math.max(0,-h);return[r,_,f*g*v*a,0,0]});let d=e?[[0,1.3],[.55,.78],[1,.34]]:[[0,1.22],[.55,.72],[1,.22]],f=e?[[0,-2.2],[.55,-2.02],[1,-1.72]]:[[0,-2],[.55,-1.5],[1,-1]],p=e?1.6:1.44,m=.94+s*.7;a(18,48,(e,t)=>{let n=Math.min(1,e/.72),r=e>.72?(e-.72)/.28:0,i=d2(n,d),a=d2(n,f),s=(i+a)/2,c=(i-a)/2*(1-r),l=(.83-.2*n**1.4)*(1-r),u=t*Math.PI*2,h=s+c*o(Math.cos(u),.42),g=l*o(Math.sin(u),.46);return[h,m+(p-m)*n+.045*(1-(1-r)**2),g,1,n+r]});let h=new yo;h.setAttribute(`position`,new G(t,3)),h.setAttribute(`aK`,new G(n,2)),h.setIndex(r),h.computeVertexNormals();let g=h.attributes.normal,_=(e,t)=>{let n=[g.getX(e)+g.getX(t),g.getY(e)+g.getY(t),g.getZ(e)+g.getZ(t)],r=Math.hypot(...n)||1;for(let i of[e,t])g.setXYZ(i,n[0]/r,n[1]/r,n[2]/r)};for(let e=0;e<=44;e++)_(e*37,e*37+36);let v=1665;for(let e=0;e<=18;e++)_(v+e*49,v+e*49+48);let y=[],b=(e,t,n)=>{e=(e.index,e);let r=e.attributes.position.count;e.setAttribute(`aK`,new G(Array.from({length:r*2},(e,r)=>r%2?n:t),2)),y.push(e)};for(let e of[-1.42,1.42])for(let t of[-1,1])b(new Cc(.335,.335,.22,28).rotateX(Math.PI/2).translate(e,.335,t*.79),2,e);for(let e of[-1,1])b(new sd(1,12,8).scale(.07,.065,.1).translate(.78,m+.07,e*.96),3,0);y.unshift(h);let x=[],S=[],C=[],w=[],T=0;for(let e of y){x.push(...e.attributes.position.array),S.push(...e.attributes.normal.array),C.push(...e.attributes.aK.array);for(let t of e.index.array)w.push(t+T);T+=e.attributes.position.count}let E=new yo;return E.setAttribute(`position`,new G(x,3)),E.setAttribute(`normal`,new G(S,3)),E.setAttribute(`aK`,new G(C,2)),E.setIndex(w),E}var p2,m2,h2=[[.8,.46,.012],[.012,.013,.016],[.34,.35,.36],[.016,.028,.055],[.62,.62,.6],[.14,.012,.014]],g2=(e,t,n)=>new py({side:2,uniforms:{uLive:{value:n?1.3:1},uC:{value:new yi(...h2[e])},uTall:{value:+!!t}},vertexShader:`attribute vec2 aK; varying vec3 vP, vN, vO; varying vec2 vK; void main(){ vO = position; vK = aK; vP = (modelMatrix * vec4(position, 1.)).xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`varying vec3 vP, vN, vO; varying vec2 vK; uniform vec3 uC; uniform float uTall, uLive; uniform samplerCube uEnv; uniform float uOn; ${my}${n2}
  float bx(vec2 p, vec2 c, vec2 h, float r){ vec2 d = abs(p - c) - h + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
  void main(){
    vec3 n = normalize(vN), V = normalize(vP - cameraPosition); if (dot(n, V) > 0.) n = -n; vec3 o = vO, col = uC, emit = vec3(0.); float rough = .06, coat = .05, az = abs(o.z), fw = fwidth(o.x) + fwidth(o.y) + .002; float kind = floor(vK.x + .5), lift = uTall * .05;
    if (kind < .5) { // body
      vec2 w1 = o.xy - vec2(1.42, .335), w2 = o.xy - vec2(-1.42, .335); float arch = min(length(w1), length(w2)); float side = smoothstep(.45, .6, az);
      float seam = min(min(abs(o.x - .82 + (o.y - .6) * .08), abs(o.x + .28)), abs(o.x + 1.12 - max(0., .55 - o.y) * .35)); seam = max(seam, .32 - o.y); col *= 1. - .85 * side * (1. - smoothstep(.004, .004 + fw, seam)) * step(o.y, .97 + lift * 2.);
      if (abs(o.x) < 1.4 && side > .5) { float hd = min(bx(o.xy, vec2(.02, .84 + lift), vec2(.085, .012), .01), bx(o.xy, vec2(-.9, .84 + lift), vec2(.085, .012), .01)); col = mix(vec3(.10), col, smoothstep(0., fw, hd)); }
      if (o.x > 1.95) { float hl = bx(vec2(az, o.y), vec2(.63, .66 + lift), vec2(.17, .055), .03); if (hl < 0.) { col = vec3(.03); emit = vec3(1.,.93,.80) * ((2.2 * exp(-pow(length(vec2(az - .66, (o.y - .66 - lift) * 1.6)) * 11., 2.)) * 3. + .35) * max(uLamp, .12)); } float gr = bx(vec2(o.z, o.y), vec2(0., .47), vec2(.52, .10), .05); if (gr < 0.) col = vec3(.006) + .05 * step(.6, fract(o.y * 26.)); if (o.y < .33) col = vec3(.012); }
      if (o.x < -2.02) { float tl = bx(vec2(az, o.y), vec2(.62, .83 + lift), vec2(.19, .06), .03); if (tl < 0.) { col = vec3(.08,.004,.004); emit = vec3(1.,.035,.015) * (.75 + 1.8 * exp(-pow(length(vec2(az - .62, o.y - .83 - lift)) * 12., 2.))) * max(uLamp, .1); } float pl = bx(vec2(o.z, o.y), vec2(0., .72), vec2(.155, .075), .01); if (pl < 0.) { col = vec3(.55,.5,.38); coat = .02; } if (o.y < .38) col = vec3(.012); }
      if (o.y < .255) { col = vec3(.010); coat = .01; } if (arch < .405 && side > .5) { col = vec3(.002); coat = 0.; }
    } else if (kind < 1.5) { // windows and roof
      float t = vK.y, front = smoothstep(.2, .3, abs(normalize(n.xz).x)); vec3 on = vec3(0.); float glass = step(.05, t) * step(t, .90); float pB = step(abs(o.x + .28 + (t - .5) * .06), .035), pC = uTall > .5 ? step(abs(o.x + 1.28), .035) : 0.; float corner = 0.; { float f = mix(1.22, .22, t); } if (az > .5) { if (pB + pC > .5) glass = 0.; }
      if (glass > .5) { col = vec3(.008,.010,.012); coat = .07; rough = .02; } else if (t < .06 || (t < .93 && glass < .5)) { col = vec3(.012); }
    } else if (kind < 2.5) { vec2 p = o.xy - vec2(vK.y, .335); float r = length(p), a = atan(p.y, p.x); if (r < .235 && az > .88) { float sp = smoothstep(.30, .42, abs(fract(a / 1.2566) - .5) + (.2 - r) * .5); col = mix(vec3(.42,.43,.45), vec3(.01), sp * step(.05, r) * step(r, .215)); rough = .25; coat = .25; } else { col = vec3(.012); rough = .6; coat = .015; } }
    vec3 R = reflect(V, n), env = uOn > .5 ? textureLod(uEnv, R, 1. + rough * 7.).rgb : skyL(vec3(R.x, abs(R.y), R.z), 3.) * smoothstep(-.1, .3, R.y); float F = coat + (1. - coat) * pow(1. - clamp(dot(-V, n), 0., 1.), 5.) * step(.001, coat); float ao = smoothstep(.1, .75, o.y) * .6 + .4;
    vec3 light = dusk(n) * 1.3 + vec3(1.,.60,.30) * exp(-max(vP.y, 0.) / 8.) * (.14 + .34 * max(n.y, 0.)) * uLamp; vec3 c = col * light * ao + min(env, vec3(6.)) * F * mix(.35, 1., smoothstep(-.4, .1, R.y)) + min(glint(R, 500.), vec3(10.)) * F * uSunOn * sunShade(vP, n) + emit; gl_FragColor = vec4(haze(c, vP), uLive);
  }`},`uEnv`,`uOn`),_2={},v2=new cs({color:new yi(2.6,2.1,1.3)}),y2=new gd({uniforms:{c:{value:v2.color}},vertexShader:`void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.3); }`}),b2={blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:201,blendDstAlpha:201};function x2(e,t){p2??=f2(!1),m2??=f2(!0);let n=new fi,r=new gd({transparent:!0,depthWrite:!1,...t&&b2,vertexShader:`varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 u; void main(){ vec2 d = max(abs(u) - vec2(.62, .34), 0.) / vec2(.38, .66); gl_FragColor = vec4(0., 0., .004, .86 * smoothstep(1., 0., length(d))); }`}),i=new id(5.9,3.1).rotateX(-Math.PI/2).translate(0,.06,0);for(let[a,o,s,c,l]of e){let e=c===0||c===1||c===4,u=new fi,d=_2[c+`-`+e+`-`+!!t]??=g2(c,e,t),f=new Es(i,r);if(f.renderOrder=7,u.add(f,new Es(e?m2:p2,d)),!c){let e=new Es(new Sc(.16,.13,.5),t?y2:v2);e.position.set(-.45,1.7,0),u.add(e)}u.position.set(a,0,-o),u.rotation.y=(s?Math.PI/2:0)+(l?Math.PI:0),n.add(u)}return n}var S2=(e,t)=>e.map((e,n)=>e+t[n]),C2=(e,t)=>e.map((e,n)=>e-t[n]),w2=(e,t)=>e.map(e=>e*t),T2=([e,t,n],[r,i,a])=>[t*a-n*i,n*r-e*a,e*i-t*r],E2=e=>w2(e,1/Math.hypot(...e)),{sin:e4,cos:t4,PI:n4}=Math,r4=[0,0,1],i4=[153,159,159,.48],a4=[192,195,189,.65],o4=[40,44,46,.36],s4=[22,24,25,.18],c4=[241,163,25,.4],l4=[[-20,19.6],[-11,19.6],[-2,19.6],[20.8,8],[20.8,-1],[20.8,-10],[42.6,6],[42.6,-6],[42.8,46],[21,46],[21,58],[42.8,-19],[42.8,-31],[20.8,71],[42.8,59]];function u4(){let e=()=>({p:[],n:[],c:[],i:[],parts:[],closed:[]}),t=e(),n=e(),r=e(),i=[t,n,r],a=t,o=[0,0,0],s=1,c=0,l=.05;function u(e,t=0,n=0,r=0,a=0){o=[t,n,a],s=t4(r),c=e4(r);for(let t of i)t.parts.push({name:e,start:t.i.length})}function d([e,t,n],[i,l,u],d){return a.p.push(o[0]+e*s-t*c,o[2]+n,-o[1]-e*c-t*s),a.n.push(i*s-l*c,u,-i*c-l*s),a===r?a.c.push(...d):a.c.push(d[0],d[1],d[2],Math.round(d[3]*255)),a.p.length/3-1}function f(e,t,n,r,i,o){let s=E2(T2(C2(t,e),C2(n,e))),c=d(e,o?.[0]??s,i);d(t,o?.[1]??s,i),d(n,o?.[2]??s,i),a.i.push(c,c+1,c+2),r&&(d(r,o?.[3]??s,i),a.i.push(c,c+2,c+3))}function p(e,t,n,r,i=8,o=n,s=!0){let c=a.i.length,l=C2(t,e),u=E2(l),f=E2(T2(Math.abs(u[2])>.95?[0,1,0]:r4,u)),p=T2(u,f),m=a.p.length/3;for(let s=0;s<i;s++){let c=s*2*n4/i,h=S2(w2(f,t4(c)),w2(p,e4(c))),g=E2(S2(h,w2(u,(n-o)/Math.hypot(...l)))),_=d(S2(e,w2(h,n)),g,r),v=m+(s+1)%i*2;d(S2(t,w2(h,o)),g,r),a.i.push(_,v,_+1,v,v+1,_+1)}if(s){for(let s of[-1,1]){let c=a.p.length/3;for(let l=0;l<i;l++){let m=s*l*2*n4/i;d(S2(s<0?e:t,w2(S2(w2(f,t4(m)),w2(p,e4(m))),s<0?n:o)),w2(u,s),r),l>1&&a.i.push(c,c+l-1,c+l)}}a.closed.push([c,a.i.length])}}let m=(e,t,n,r,i,a,o=12,s=i,c=!0)=>p([e,t,n],[e,t,n+r],i,a,o,s,c);function h(e,t){let n=a.i.length,r=e[0].length;for(let n=1;n<e.length;n++)for(let i=0;i<r;i++){let a=e[n-1],o=e[n],s=(i+1)%r;f(a[i],a[s],o[s],o[i],t)}for(let n of[e[0].slice().reverse(),e.at(-1)])for(let e=2;e<r;e++)f(n[0],n[e-1],n[e],null,t);a.closed.push([n,a.i.length])}function g([e,t,n],[r,i,a],o,s=0){let c=(a,o)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,c])=>[e+s*(r/2-o),t+c*(i/2-o),n+a]);h(s?[c(-a/2,s),c(s-a/2,0),c(a/2-s,0),c(a/2,s)]:[c(-a/2,0),c(a/2,0)],o)}for(let[e,r]of[[21.6,3.5],[-14,20.4],[21.8,-13],[41.4,20.4],[20.91,32.72],[41.6,-8],[41.6,56]]){u(`lamp`,e,r,e<0?n4/2:e>31?n4:0),m(0,0,0,8.2,.1,i4,8,.055),m(0,0,0,.055,.226,o4,16),m(0,0,.055,.27,.21,i4,16,.187),m(0,0,.325,.105,.187,i4,16,.109);for(let e of[.43,7.53,7.68,8.16])m(0,0,e,.04,e<1?.119:.073,a4);let i=e=>[2.4*e,0,8.19-.6*(1-e)**3],o=(e,t)=>{let n=e/7,r=t*n4/4,a=.054-.003*e,o=E2([-.75*(1-n)**2,0,1]),s=S2([0,t4(r),0],w2(o,e4(r)));return[S2(i(n),w2(s,a)),s]};for(let e=0;e<7;e++)for(let t=0;t<8;t++){let n=[o(e,t),o(e,t+1),o(e+1,t+1),o(e+1,t)];f(...n.map(e=>e[0]),i4,n.map(e=>e[1]))}let s=(e,t,n)=>Array.from({length:16},(r,i)=>[2.68+t*t4(i*n4/8),n*e4(i*n4/8),e]);h([s(8.12,.31,.13),s(8.15,.35,.15),s(8.21,.35,.15),s(8.26,.26,.116)],i4),a=n,h([s(8.105,.23,.101),s(8.121,.257,.113)],[255,229,185,1]),a=t}let _=typeof document>`u`?null:document.createElement(`canvas`);if(_){_.width=1024,_.height=512;let e=_.getContext(`2d`);e.textAlign=`center`,e.textBaseline=`middle`;for(let[t,n]of[`Leonard St`,`Church St`,`ONE WAY`].entries()){if(e.save(),e.translate(0,t*156),e.fillStyle=t===2?`#17191a`:`#006944`,e.fillRect(0,0,1024,156),e.strokeStyle=e.fillStyle=`white`,e.lineWidth=5,e.strokeRect(10,9,1004,138),t===2){e.beginPath();for(let t of[[57,35],[776,35],[776,16],[979,78],[776,140],[776,121],[57,121]])e.lineTo(...t);e.fill(),e.fillStyle=`black`}e.scale(1.48,1),e.font=`600 `+(t===2?80:128)+`px "Helvetica Neue", Arial, sans-serif`,e.fillText(n,t===2?288:346,84,620),e.restore()}}function v(e,n,i,o,s){let c=e===2?.455:.45,l=e===2?.15:.115;g([n,i,o],[2*c,.018,2*l],i4),a=r;for(let t of[1,-1]){let r=a.p.length/3;for(let[r,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])d([n+r*c*t,i-t*.01,o+a*l],[0,-t,0],[(1+r*(e===2?t*s:1)*.997)/2,1-(156*e+78-a*77)/512]);a.i.push(r,r+1,r+2,r,r+2,r+3)}a=t}for(let e of[!0,!1]){let r=e?-1:1;u(`signal`,e?43.18:15.9,e?34.99:20.01,e?0:n4/2),m(0,0,0,6.2,.085,i4,16),m(0,0,0,.41,.205,i4,12,.12),p([0,0,5.6],[5.5*r,0,5.6],.074,i4,12,.048),p([0,0,6.14],[4.93*r,0,5.63],.016,a4);for(let e of[2.6,3,3.2,3.7,5.6,6.13])m(0,0,e-.035,.07,.103,i4);for(let i of[5.5,3.3,-.32]){let o=i*r,s=i>0?5.58:3;i<0&&p([0,0,s],[o,0,s],.041,i4),g([o,-.048,s],[.095,.106,.18],o4,.005),g([o,-.133,s],[.34,.2,1.05],c4,.007);for(let r=0;r<3;r++){let i=s+.34-r*.34,c=r===(e?2:0);p([o,-.23,i],[o,-.257,i],.158,s4,16),c&&(a=n),p([o,-.256,i],[o,-.271,i],.14,c?e?[39,255,162,.7]:[255,42,21,.7]:[[63,17,15,.8],[65,41,12,.8],[11,48,40,.8]][r],20,.136),a=t;let l=(e,t)=>{let n=(e/10-.5)*3.65;return[o+.15*e4(n),-.249-t*(.115+.1*t4(n)),i+.15*t4(n)]};for(let e=0;e<10;e++){let t=l(e,0),n=l(e+1,0),r=l(e+1,1),i=l(e,1);f(t,n,r,i,s4),f(i,r,n,t,s4)}}}v(+!e,.48*r,0,3.7,r),v(2,.49*r,0,3.2,r),p([0,0,2.6],[.174*r,0,2.6],.044,o4),g([.245*r,0,2.6],[.18,.42,.46],s4,.006),g([.344*r,0,2.824],[.16,.42,.014],o4),a=n;let i=e?[255,110,14,.35]:[255,250,240,.35];function o(e,t,n,a,o){let s=Math.hypot(n-e,a-t),c=(a-t)*o/s,l=(e-n)*o/s,u=(e,t,n)=>[.337*r,r*(e+n*c),2.6+t+n*l];f(u(e,t,1),u(n,a,1),u(n,a,-1),u(e,t,-1),i)}if(e){o(0,-.129,0,.03,.078),o(-.051,-.08,-.127,.024,.022);for(let e=0;e<4;e++)o(e*.043-.065,.01,e*.043-.065,.157-.017*Math.abs(e-1),.016)}else{p([.335,0,2.744],[.338,0,2.744],.034,i,10);for(let e of[[0,.093,-.021,-.015,.028],[-.02,0,.082,-.15,.019],[-.02,0,-.09,-.155,.019],[-.01,.08,-.103,.006,.016],[0,.08,.091,.014,.016]])o(...e)}a=t}function y(e,n,r,i,a){let o=t.i.length,s=t.n.length;m(0,0,e,n,r,a,24,i,!1);for(let e=o;e<t.i.length;e+=3)[t.i[e],t.i[e+1]]=[t.i[e+1],t.i[e]];for(let e=s;e<t.n.length;e++)t.n[e]*=-1}let b=[232,85,19,.18],x=[225,221,202,.26];u(`stack`,31.4,5.5,0,l),g([0,0,.037],[.8,.8,.074],o4,.007);for(let e of[-.33,.33])for(let t of[-.33,.33])m(e,t,.074,.021,.033,i4,6);let S=.074;for(let[e,t]of[[.29,[143,68,32,.1]],[.67,b],[.94,x],[1.48,b],[1.75,x],[2.29,b],[2.56,x],[3,b]])m(0,0,S,e-S,.19,t,24,.19,!1),S=e;m(0,0,2.53,.01,.18,s4,24),y(3,-.46,.177,.177,o4);for(let e=0;e<24;e++){let t=(e,t)=>[t*t4(e*n4/12),t*e4(e*n4/12),3];f(t(e,.177),t(e,.19),t(e+1,.19),t(e+1,.177),b)}for(let e of[-1,1])for(let t of[-1,1]){u(`cone`,31.4+e*.6364,5.5+t*.6364,0,l),g([0,0,.024],[.394,.394,.048],s4,.006);let n=e=>.169-.186*e,r=.048;for(let e of[.28,.366,.47,.566,.7095])m(0,0,r,e-r,n(r),e===.366||e===.566?x:b,12,n(e),e===.7095),r=e;m(0,0,.7095,5e-4,.022,s4)}for(let e of[!1,!0]){u(`hydrant`,e?41.5:21.9,e?41.2:11.5,e?n4:0);for(let e of[-1,1])m(0,e,0,.887,.05,i4),m(0,e,.887,.013,.05,a4,12,.042);m(0,0,0,.09,.19,o4,16,.178),m(0,0,.09,.44,.143,s4,16);for(let e of[.103,.499])m(0,0,e,.029,.161,o4,16);for(let[e,t,n]of[[1,0,.096],[0,1,.069],[0,-1,.069]]){let r=n=>[e*n,t*n,.346];p(r(.09),r(.198),n,s4,12),p(r(.19),r(.237),n+.012,a4,12,n),p(r(.237),r(.266),.032,i4,5)}m(0,0,.53,.039,.18,a4,16),m(0,0,.569,.096,.155,a4,16,.112),m(0,0,.665,.039,.112,a4,16,.048),m(0,0,.704,.046,.035,i4,5);for(let e=0;e<8;e++)m(.164*t4(e*n4/4),.164*e4(e*n4/4),.569,.015,.012,o4,6)}for(let[e,t]of[[21.4,19.4],[43.4,33.94],[42.2,12.6]]){u(`basket`,e,t);let n=[30,83,60,.38];m(0,0,.018,.465,.213,s4,24,.242),m(0,0,.483,.344,.242,s4,24,.257,!1),y(.829,-.35,.256,.241,s4);for(let e=0;e<24;e++){let t=(t,n,r)=>{let i=e*n4/12+n*.061;return[(r+.058*t)*t4(i),(r+.058*t)*e4(i),t]};h([0,.834].map(e=>[t(e,-1,.218),t(e,-1,.23),t(e,1,.23),t(e,1,.218)]),n)}for(let e of[.046,.59])m(0,0,e,.04,.234+.058*e,n,24,.237+.058*e,!1);m(0,0,.773,.082,.28,s4,24,.28,!1),m(0,0,.855,.025,.28,o4,24,.272,!1),y(.88,-.055,.272,.256,s4)}u(`mail`,43.4,36.2,-n4/2);let C=[26,62,113,.43],w=[16,41,77,.4];for(let e of[-.209,.209])for(let t of[-.209,.209])g([e,t,.17],[.065,.067,.34],w);g([0,0,.655],[.51,.53,.7],C,.006);for(let e=0;e<14;e++){let t=(e,t)=>[e,.265*t4(t*n4/14),1.005+.265*e4(t*n4/14)],n=e=>[0,t4(e*n4/14),e4(e*n4/14)];f(t(-.255,e),t(-.255,e+1),t(.255,e+1),t(.255,e),C,[n(e),n(e+1),n(e+1),n(e)]);for(let n of[-.255,.255])f([n,0,1.005],t(n,e+ +(n<0)),t(n,e+(n<0?0:1)),null,C)}g([0,-.27,.87],[.444,.021,.25],w),g([0,-.289,.853],[.42,.032,.203],C,.005);for(let e of[-.117,.117])g([e,-.33,.92],[.02,.063,.024],a4);p([-.13,-.36,.92],[.13,-.36,.92],.013,a4),g([0,0,.33],[.52,.54,.044],w,.005),u(`kiosk`,21.7,-4.6),g([0,0,1.45],[.9,.28,2.9],o4,.008),g([0,0,.086],[.92,.31,.172],s4,.006);for(let e of[-1,1]){g([0,e*.142,1.81],[.814,.012,1.42],s4),a=n;let r=(t,n,r,i,a,o)=>f([e*t,-e*o,r],[e*n,-e*o,r],[e*n,-e*o,i],[e*t,-e*o,i],[...a,.12]);r(-.375,.375,1.135,2.485,[91,118,163],.15),r(-.375,.375,1.135,2.14,[213,152,142],.151);for(let e=0;e<5;e++)r(-.375+.15*e,-.225+.15*e,1.135,[1.64,1.84,1.53,2.02,1.76][e],e%2?[37,55,85]:[58,77,106],.152);r(-.375,.375,1.135,1.42,[69,102,126],.153),a=t}{let e=[164,172,173,.73],t=[30,31,32,.07],n=[68,73,74,.48],{sin:r,cos:i,PI:o}=Math;for(let t of[-14.5,-16,-17.5]){u(`rack`);for(let a of[-1,1]){let s=21.9+a*.325;p([s,t,0],[s,t,.027],.065,n,10);let c=[s,t,.02];for(let n=0;n<=4;n++){let s=n*o/8,l=[21.9+a*(.205+.12*i(s)),t,.705+.12*r(s)];p(c,l,.025,e,8),c=l}}p([21.695,t,.825],[22.105,t,.825],.025,e,8)}function s(s,c,l,d,m,h,_,v){u(`bike`);let y=d*o/180,b=m*o/180,x=[r(y),0,i(y)],S=[0,l,0],C=T2(S,x),w=(e,t,n=0)=>S2([s,c,0],S2(w2(S,e),S2(w2(x,t),w2(C,n)))),T=S2(w2(S,i(b)),w2(C,r(b))),E=T2(T,x),D=w(.381,.812),O=(e,t,n=0)=>S2(D,S2(w2(T,e),S2(w2(x,t-.812+e*r(b)*l*Math.tan(y)),w2(E,n)))),k=w(-.083,.305),A=w(-.204,.785),j=w(-.527,.34),M=O(.145,.34),N=O(.049,.648),P=(e,t,n=.013,r=h,i=6)=>p(e,t,n,r,i);function ee(s,c,l){let u=(e,t,n)=>S2(s,S2(w2(l,t),w2(e,n))),d=e=>S2(w2(c,i(e)),w2(x,r(e)));P(u(x,-.052,0),u(x,.052,0),.024,e,8);for(let t=0;t<20;t++)P(u(x,t%2?.029:-.029,0),u(d(t*o/10),0,.296),.0015,e,3);let p=[[0,.34],[.014,.333],[.0175,.32],[.011,.306],[.011,.291],[-.011,.291],[-.011,.306],[-.0175,.32],[-.014,.333]],m=a.i.length,h=(e,t)=>{let[n,r]=C2(p[(t+1)%9],p[(t+8)%9]);return E2(C2(w2(e,n),w2(l,r)))};for(let n=0;n<24;n++){let r=d(n*o/12),i=d((n+1)*o/12);for(let n=0;n<p.length;n++){let a=p[n],o=p[(n+1)%p.length],s=n>=3&&n<=5;f(u(r,...a),u(i,...a),u(i,...o),u(r,...o),s?e:t,s?void 0:[h(r,n),h(i,n),h(i,n+1),h(r,n+1)])}}if(a.closed.push([m,a.i.length]),_)for(let e=0;e<14;e++){let t=d((e-1)*o/12),r=d(e*o/12);f(u(t,-.026,.353),u(r,-.026,.353),u(r,.026,.353),u(t,.026,.353),n,[t,r,r,t]),f(u(t,.026,.353),u(r,.026,.353),u(r,-.026,.353),u(t,-.026,.353),n,[t,r,r,t].map(e=>w2(e,-1)))}}ee(j,S,C),ee(M,T,E),P(k,A,.017),P(k,N,.021),P(w(-.182,.697),D,.016),P(N,D,.024),P(A,w(-.237,.909),.013,e),P(D,O(0,.977),.014,e),P(O(0,.977),O(.07,1),.015,n),P(O(.07,1,-.118),O(.07,1,.118),.011,e);let F=_?[99,61,43,.21]:t;P(w(-.309,.932),w(-.103,.931),.031,F,8),P(w(-.282,.93,-.068),w(-.282,.93,.068),.043,F,8),P(w(-.083,.305,-.101),w(-.083,.305,.101),.021,n),P(w(-.083,.305,.058),w(-.083,.305,.069),.085,n,12),P(w(-.527,.368,.062),w(-.083,.366,.062),.024,_?h:n),P(w(-.527,.312,.062),w(-.083,.227,.062),.004,t,4);for(let n of[-1,1]){let r=w(-.527,.34,n*.043),i=O(.05,.602,n*.039),a=O(.023,1.029,n*.238);P(r,A,.009),P(r,k,.01),P(N,i),P(i,O(.145,.34,n*.043),.012),P(O(.07,1,n*.118),a,.015,F),P(w(-.083,.305,n*.093),w(-.083+.13*n,.305+.092*n,n*.093),.012,e,5),g(w(-.083+.13*n,.305+.092*n,n*.146),[.105,.069,.022],t)}let te=(v-c)*l,I=(e,t)=>w(te+e*.054,t,e*.047);for(let e of[-1,1])P(I(e,.636),I(e,.887),.009,t,5);for(let e of[.636,.887])P(I(-1,e),I(1,e),e>.8?.009:.016,t,5)}s(21.708,-14.34,1,6,-13,[34,38,39,.42],!0,-14.5),s(22.141,-15.77,1,-7,8,[29,73,59,.42],!1,-16),s(21.704,-17.39,1,5,16,[224,205,165,.39],!0,-17.5),s(22.137,-17.685,-1,-6,-7,[164,46,37,.42],!1,-17.5)}for(let[e,[t,n]]of l4.entries()){u(e%2?`pit`:`planted`,t,n,t<0?n4/2:t>31?n4:0),g([0,0,.015],[1.2,2.4,.03],[67,51,39,0]);for(let e of[-1,1])g([.65*e,0,.025],[.1,2.6,.05],[142,137,127,.06]),g([0,1.25*e,.025],[1.2,.1,.05],[142,137,127,.06]);function r(e,t,n,r,i){let a=(a,o)=>[e+n*a/i,t+r*a/i,o];for(let e of[.117,.336])p(a(0,e),a(i,e),.013,s4,4,.013,!1);for(let e=0;e<i;e++)p(a(e,.045),a(e,.342),.011,s4,3,.011,!1);for(let e=0;e<i;e+=2){let t=(t,n)=>a(e+1-n*t4(t*n4/3),.336+.096*n*e4(t*n4/3));for(let e=0;e<3;e++){let n=[t(e,1),t(e+1,1),t(e+1,.88),t(e,.88)];f(...n,s4),f(...n.reverse(),s4)}}}if(r(.65,-1.25,-1.3,0,10),r(-.65,-1.25,0,2.5,18),r(-.65,1.25,1.3,0,10),p([.65,1.25,.045],[.65,1.25,.342],.011,s4,3,.011,!1),!(e%2))for(let t=0;t<32;t++){let n=t*2.4+e,r=[[54,87,42,.04],[72,108,52,.04],[106,129,61,.05]][t%3],i=[t%8<4?-.32:.32,(Math.floor(t/8)-1.5)*.51,.03],a=(e,t,r)=>S2(i,[e*t4(n)-t*e4(n),e*e4(n)+t*t4(n),r]),o=a(.24,0,.187+.088*e4(3*n)),s=a(.1,-.057,.17),c=a(.1,.057,.17),l=a(.11,0,.19);f(i,s,l,null,r),f(s,o,l,null,r),f(o,c,l,null,r),f(c,i,l,null,r)}}for(let[e,t]of[[29.6,12],[33,-9],[27,27.5],[35.5,40]]){u(`cover`,e,t,0,l),m(0,0,0,.002,.38,[40,44,46,.1],32),m(0,0,.002,6e-4,.35,[22,24,25,.06],32);for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++)e*e+t*t<=12&&g([e*.088,t*.088,.0033],[.052,.052,.0014],[70,69,65,.15])}u(`plate`,30.8,-20,0,l);let T=(e,t,n)=>[[-e,-t,n],[e,-t,n],[e,t,n],[-e,t,n]];h([T(.89,1.64,0),T(.75,1.5,.023)],[52,50,47,.04]);for(let e of[-1,1])g([0,e*.751,.014],[1.5,1.494,.022],[83,79,73,.2],.004);let[E,D,O]=i.map(e=>{let t=new yo;return t.setAttribute(`position`,new G(e.p,3)),t.setAttribute(`normal`,new G(e.n,3)),e===r?t.setAttribute(`uv`,new G(e.c,2)):t.setAttribute(`aC`,new no(e.c,4,!0)),t.setIndex(e.i),t.userData={parts:e.parts,closed:e.closed},t});return{solid:E,lit:D,signs:O,sheet:_,tops:{steam:[31.4,3,-5.5]}}}var d4=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},f4=class{constructor(){this.P=[],this.N=[],this.U=[],this.I=[],this.n=0}quad(e,t,n,r,i,a=[0,0,1,1],o=0){for(let[s,c,l]of[[e,a[0],a[1]],[t,a[2],a[1]],[n,a[2],a[3]],[r,a[0],a[3]]])this.P.push(s[0],s[2],-s[1]),this.N.push(i[0],i[2],-i[1]),this.U.push(c,l,o);this.I.push(this.n,this.n+1,this.n+2,this.n,this.n+2,this.n+3),this.n+=4}box(e,t,n,r,i,a){this.quad([e,t,n],[r,t,n],[r,t,a],[e,t,a],[0,-1,0]),this.quad([r,i,n],[e,i,n],[e,i,a],[r,i,a],[0,1,0]),this.quad([r,t,n],[r,i,n],[r,i,a],[r,t,a],[1,0,0]),this.quad([e,i,n],[e,t,n],[e,t,a],[e,i,a],[-1,0,0]),this.quad([e,t,a],[r,t,a],[r,i,a],[e,i,a],[0,0,1]),this.quad([e,i,n],[r,i,n],[r,t,n],[e,t,n],[0,0,-1])}walls(e,t,n,r,i,a,o){let s=a-i;this.quad([e,t,i],[n,t,i],[n,t,a],[e,t,a],[0,-1,0],[e,0,n,s],o),this.quad([n,r,i],[e,r,i],[e,r,a],[n,r,a],[0,1,0],[-n,0,-e,s],o+.25),this.quad([n,t,i],[n,r,i],[n,r,a],[n,t,a],[1,0,0],[t,0,r,s],o+.5),this.quad([e,r,i],[e,t,i],[e,t,a],[e,r,a],[-1,0,0],[-r,0,-t,s],o+.75)}mesh(e){let t=new yo;return t.setAttribute(`position`,new G(this.P,3)),t.setAttribute(`normal`,new G(this.N,3)),t.setAttribute(`aU`,new G(this.U,3)),t.setIndex(this.I),new Es(t,e)}},p4=e=>new py({defines:{HOMES:e.length},uniforms:{uC:{value:new yi(.47,.455,.43)},uPlate:{value:e.map(e=>new ir(...e.plate))},uLevel:{value:e.map(e=>new H(e.z,e.z+e.ceiling))}},vertexShader:`varying vec3 vP, vN; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`varying vec3 vP, vN; uniform vec3 uC; uniform vec4 uPlate[HOMES]; uniform vec2 uLevel[HOMES]; uniform sampler2D uPav; ${my}${hy}${n2}
  float gap(vec2 f, float k, float w){ vec2 e = .5 - abs(f - .5); float a = max(k * .5, w); return (1. - smoothstep(a - w * .6, a + w * .6, min(e.x, e.y))) * min(1., k * .5 / a); } // joints
  void main(){
    vec3 n = normalize(vN); bool top = n.y > .5, under = n.y < -.5; vec2 q = top || under ? vP.xz : vec2(vP.x + vP.z, vP.y); float d = length(vP - cameraPosition), near = 1. - smoothstep(20., 70., d), glass = 99.;
    for (int i = 0; i < HOMES; i++) { float h = vP.y - (top ? uLevel[i].x : uLevel[i].y); if (top ? abs(h + .045) < .03 : under && h > -.1 && h < 1.5) { vec2 p = vec2(vP.x, -vP.z), e = max(max(uPlate[i].xy - p, p - uPlate[i].zw), 0.); glass = min(glass, length(e)); } } // metres to the nearest window
    float g = .86 + .22 * vn(q * 1.7) * vn(q * vec2(.4, 6.)) + .06 * vn(q * 14.), lamp = n.y < -.5 ? .30 : n.y > .5 ? .05 : .035; vec3 c = uC, li = dusk(n); li = mix(vec3(dot(li, vec3(.3,.5,.2))), li, .70); float wetness = 0.; vec3 N = n;
    if (near > 0.) {
      vec2 u = q / 1.7; float grain = dot(texture2D(uPav, u).rgb + texture2D(uPav, u.yx * .31 + .4).rgb, vec3(.5)) / max(dot(textureLod(uPav, u, 12.).rgb, vec3(1.)), .02), cloud = vn(q * .42) * .6 + vn(q * 1.3 + 9.) * .4, x = 1.;
      if (top && glass < 90.) {
        vec2 s = q / .75, id = floor(s); float w = max(fwidth(s.x), fwidth(s.y)), j = gap(fract(s), .016, w), sharp = 1. - smoothstep(.25, .8, w); x = mix(.92, .80 + .26 * h21(id + 3.), sharp) * mix(1., grain, .75) * (.80 + .36 * cloud) * (1. - .62 * j);
        vec2 pq = q * 26.; float stones = 1. - smoothstep(.30, .36, glass), sw = smoothstep(.9, .3, fwidth(pq.x) + fwidth(pq.y)), peb = mix(.5, vn(pq) * .65 + vn(pq * 2.3 + 5.) * .35, sw); x = mix(x, .20 + .95 * peb * peb, stones); li *= .62 + .38 * smoothstep(0., 3.2, glass);
        wetness = smoothstep(.50, .66, cloud * .8 + vn(q * 3.1) * .16 - (1. - uWet) * .22) * (1. - stones) * .9; x *= 1. - .34 * max(wetness, .35 * uWet); lamp = .03 + .30 * exp(-glass / 1.4);
      } else if (under) {
        vec2 s = q / vec2(2.44, 1.22), f = fract(s); float w = max(fwidth(s.x), fwidth(s.y)), j = gap(f, .010, w); vec2 h = abs(abs(f - .5) - vec2(.34, .25)) * vec2(2.44, 1.22); float hole = 1. - smoothstep(.014, .020 + fwidth(q.x), length(h)); x = (.90 + .14 * h21(floor(s) + 7.)) * mix(1., grain, .45) * (.84 + .28 * cloud) * (1. - .38 * j) * (1. - .55 * hole); lamp = .10 + .30 * exp(-glass / 2.4);
      } else x = mix(1., grain, .5) * (.80 + .34 * vn(vec2(q.x * 3.2, q.y * .5))) * (.92 + .12 * vn(q * 9.));
      g = mix(g, x, near); lamp = mix(n.y < -.5 ? .30 : n.y > .5 ? .05 : .035, lamp, near);
    }
    c = uC * g * li + uC * g * vec3(1.,.62,.32) * lamp * uLamp + uC * vec3(1.,.55,.24) * exp(-max(vP.y, 0.) / 14.) * .34 * uLamp * (n.y > .5 ? .5 : 1.);
    if (top && near > 0.) { vec3 V = normalize(vP - cameraPosition), R = reflect(V, normalize(vec3((vn(q * 5.) - .5) * .02, 1., (vn(q * 5. + 7.) - .5) * .02))); c += (skyL(vec3(R.x, max(R.y, .01), R.z), mix(4., 1.5, wetness)) + glint(R, 400.) * wetness) * (.03 + .97 * pow(1. - clamp(-V.y, 0., 1.), 5.)) * mix(.22, .95, wetness) * near; }
    gl_FragColor = vec4(haze(c, vP), 1.); }`},`uPav`),m4=()=>new py({vertexShader:`attribute vec3 aU; varying vec3 vP, vN, vU; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; vU = aU; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`varying vec3 vP, vN, vU; uniform sampler2D uFronts; uniform samplerCube uEnv; uniform float uOn; ${my}${hy}${n2}
   // what the glass mirrors of the street: the picture that the bean took, seen from another place. The fronts across Church and Leonard Street and the ground stand where they really are
   vec3 across(vec3 P, vec3 R){ vec3 k = vec3(R.x > 0. ? (45.5 - P.x) / R.x : 1e4, R.y < 0. ? -P.y / R.y : 1e4, R.z < 0. ? (-37.5 - P.z) / R.z : 1e4); return textureLod(uEnv, P + R * min(min(max(k.x, 0.), max(k.y, 0.)), min(max(k.z, 0.), 160.)) - vec3(20.,3.,-20.), 0.).rgb; }
  void main(){
    vec3 n = normalize(vN), V = normalize(vP - cameraPosition), t = normalize(cross(vec3(0,1,0), n)); float W = 4.2, H = 3.35, D = 6.;
    vec2 u = vec2(vU.x, vU.y); float id = floor(u.x / W), fl = floor(vU.z * 4. + .5), r = h21(vec2(id * 1.7 + fl * 3.1, fl)), r2 = h21(vec2(fl, id + 9.)); vec3 ray = vec3(dot(V, t), V.y, max(-dot(V, n), 1e-3)); vec3 p = vec3(u.x - id * W, u.y, 0.);
    vec3 farP = vec3(ray.x > 0. ? W : 0., ray.y > 0. ? H : 0., D), k = (farP - p) / (abs(ray.x) < 1e-4 ? vec3(1e4, ray.yz) : ray); float d = min(min(k.x > 0. ? k.x : 1e4, k.y > 0. ? k.y : 1e4), k.z); vec3 h = p + ray * d; float lit = step(r, .66 * (.2 + .8 * uLit)); float br = mix(.35, 1.15, r2 * r2);
    vec3 warm = mix(vec3(1.,.60,.30), vec3(1.,.80,.56), h21(vec2(id, fl * 2.))), wall = mix(vec3(.78,.72,.64), vec3(.42,.34,.27), step(.7, r2)); vec3 c;
    if (d == k.z) { c = wall * (.45 + .5 * h.y / H); vec2 a = vec2(h.x / W - .5 + (r2 - .5) * .3, h.y - 1.65); if (abs(a.x) < .17 && abs(a.y) < .55) c = mix(vec3(.12,.18,.26), vec3(.7,.35,.15), h21(vec2(id, fl))); if (h.y < .8 && abs(h.x - W * .5) < 1.2) c = wall * .22; }
    else if (d == k.y) { c = ray.y > 0. ? vec3(.88,.84,.78) * .85 + step(length(vec2(mod(h.x, 1.4) - .7, mod(h.z, 1.5) - .75)), .11) * 3.2 : vec3(.30,.19,.11) * .8; } else c = wall * (.42 + .4 * h.y / H) * (.75 + .25 * smoothstep(D, 0., h.z));
    vec3 dayIn = c * uRoom; c *= warm * br * lit * .62 * uWin; c += (1. - lit) * vec3(.012,.016,.024) * (.3 + .7 * uLamp) + dayIn; float ph = step(.22, r2) * lit; { bool off = r2 > .72; float row = floor(h21(vec2(id * 2.3, fl)) * 3.), col = 2. * floor(h21(vec2(fl * 1.3, id)) * 2.) + mod(row, 2.), cell = (off ? 24. : 36.) + row * 4. + col; vec4 wn = off ? vec4(.02,.24,.93,.79) : vec4(.05,.115,.97,.89); vec2 g = vec2(p.x / W, u.y / H), sh = ray.xy / ray.z * vec2(.075, .09); g = clamp((g - .5) * .84 + .5 + clamp(sh, -.08, .08), .002, .998); if (h21(vec2(id, fl * 7.)) > .5) g.x = 1. - g.x; vec2 q = mix(wn.xy, wn.zw, g); vec2 dx = dFdx(u) / vec2(W, H) / vec2(8., 9.), dy = dFdy(u) / vec2(W, H) / vec2(8., 9.); vec4 tx = textureGrad(uFronts, (vec2(mod(cell, 8.), floor(cell / 8.)) + vec2(q.x, 1. - q.y)) / vec2(8., 9.), dx, dy); c = mix(c, tx.rgb * mix(1.5, 3.3, h21(vec2(id * 5., fl))) * (off ? 1. : 1.15) * uWin + dayIn * .5, ph); }
    float cur = r > .3 ? .16 : .34, q = p.x / W; float cl = max(smoothstep(cur + .01, cur, q), smoothstep(1. - cur - .01, 1. - cur, q)); c = mix(c, vec3(.75,.68,.58) * warm * (lit * br * .42 * uWin + .02 + uRoom * 1.4) * (.7 + .3 * sin(p.x * 46.)), cl * step(.45, r2) * (1. - ph));
    float fw = fwidth(u.x) + .004, mm = abs(mod(u.x + W * .25, W * .5) - W * .25); float mul = 1. - smoothstep(.045, .045 + fw, W * .25 - mm); float rail = max(1. - smoothstep(.09, .09 + fw, u.y), smoothstep(H - .02, H + .04, u.y));
    vec3 tn = normalize(n + (vec3(h21(vec2(id, fl)), h21(vec2(fl, id)), r) - .5) * .03), R = reflect(V, tn), Q = R; R.y = abs(R.y); float noon = 1. - min(uLamp, 1.), F = mix(.09, .17, noon) + .80 * pow(1. - clamp(-dot(V, tn), 0., 1.), 4.5), sk = .05 + .3 * vn(vec2(atan(R.x, R.z) * 9., 3.)) * step(vP.y, 60.); vec3 seen = mix(uTown + vec3(.005,.004,.005), skyL(R, 1.5), smoothstep(sk - .015, sk + .015, R.y)) + glint(R, 900.); if (uOn > .5 && vP.y < 75.) seen = mix(across(vP, Q), seen, smoothstep(40., 75., vP.y));
    c = c * (1. - F) * mix(1., .40, noon) + seen * F; c = mix(c, vec3(.05,.048,.045) * (dusk(n) * 2. + .1), clamp(max(mul, rail), 0., 1.)); gl_FragColor = vec4(haze(c, vP), 1.); }`},`uFronts`,`uEnv`,`uOn`),h4=(e,t,n,r=0)=>new py({uniforms:{uC:{value:new yi(e,t,n)},uE:{value:r}},vertexShader:`varying vec3 vP, vN; void main(){ vec4 q = vec4(position, 1.); vec3 m = normal;
#ifdef USE_INSTANCING
q = instanceMatrix * q; m = mat3(instanceMatrix) * m;
#endif
vP = (modelMatrix * q).xyz; vN = normalize(mat3(modelMatrix) * m); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`varying vec3 vP, vN; uniform vec3 uC; uniform float uE; ${my}${n2} void main(){ vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 V = normalize(vP - cameraPosition), R = reflect(V, n); vec3 c = uC * (dusk(n) + vec3(1.,.56,.25) * exp(-max(vP.y, 0.) / 8.) * (.30 + .30 * max(n.y, 0.)) * uLamp) + uC * uE; c += duskSky(vec3(R.x, abs(R.y), R.z)) * (.03 + .5 * pow(1. - clamp(dot(-V, n), 0., 1.), 5.)); gl_FragColor = vec4(haze(c, vP), 1.); }`}),g4=()=>new py({transparent:!0,depthWrite:!1,side:2,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec3 vP, vN; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`varying vec3 vP, vN; ${my} void main(){ vec3 V = normalize(vP - cameraPosition), n = normalize(vN); if (dot(V, n) > 0.) n = -n; float F = .05 + .95 * pow(1. - clamp(dot(-V, n), 0., 1.), 5.); vec3 R = reflect(V, n); gl_FragColor = vec4((duskSky(vec3(R.x, abs(R.y) + .02, R.z)) + min(glint(R, 700.), vec3(14.))) * F, .05 + F * .8); }`});function _4(e){let t=e.terraces.flatMap(e=>e.parts.map(e=>e.r)),n=e.plate,r=(e,r)=>[n,...t].some(t=>e>t[0]&&e<t[2]&&r>t[1]&&r<t[3]),i=[];for(let[e,a,o,s]of t)for(let[c,l,u,d]of[[`W`,e,a,s],[`E`,o,a,s],[`S`,a,e,o],[`N`,s,e,o]]){let e=c===`W`||c===`E`,a=c===`W`||c===`S`?-.05:.05,o=[...new Set([u,d,...[n,...t].flatMap(t=>e?[t[1],t[3]]:[t[0],t[2]]).filter(e=>e>u&&e<d)])].sort((e,t)=>e-t);for(let t=0;t+1<o.length;t++){let n=(o[t]+o[t+1])/2;r(e?l+a:n,e?n:l+a)||i.push(e?[l,o[t],l,o[t+1],c]:[o[t],l,o[t+1],l,c])}}return i}function v4(e){let t=new fi,n=new fi,r=new fi,i=new fi;t.add(n,r,i);let a=d4(5656),o=p4(e),s=g4(),c=new f4,l=new f4,u=new f4,d=new f4,f=0;for(let e of[[-26,-16.4,7.4,16.4],[7.4,-16.4,17.6,4.4]])l.walls(e[0],e[1],e[2],e[3],.1,3.5,900),l.walls(e[0],e[1],e[2],e[3],3.7,7.1,901),c.box(e[0]-.12,e[1]-.12,3.45,e[2]+.12,e[3]+.12,3.75);f=7.5;for(let e=0;f<199;e++){let t=e<7,n=e>41,r=t?4.4:e===48?199.55-f:3.86,i=Math.min(r,199.55-f);if(i<2)break;let o=t?2.6:n?1.8:.35,s=()=>(a()-.5)*2*o,[p,m,h,g]=t?[-24.4+s(),-14.6+s(),15.4+s(),14.6+s()]:[-13.4+s(),-11.4+s(),13.4+s(),11.4+s()];c.box(p-.45,m-.45,f-.42,h+.45,g+.45,f),l.walls(p,m,h,g,f,f+i-.42,e);let _=t||n?3:2;for(let e=0;e<_;e++){let r=`SENW`[(e+Math.floor(a()*4))%4],i=r===`E`||r===`W`,o=i?g-m:h-p,s=o*(.22+a()*.3),l=(i?m:p)+a()*(o-s),_=t||n?2.2+a()*1.6:1.7,v={S:[l,m-_,l+s,m],N:[l,g,l+s,g+_],W:[p-_,l,p,l+s],E:[h,l,h+_,l+s]}[r];c.box(v[0],v[1],f-.4,v[2],v[3],f-.01);let[y,b,x,S]=v,C=1.1,w={S:[[y,b,x,b],[y,b,y,S],[x,b,x,S]],N:[[y,S,x,S],[y,b,y,S],[x,b,x,S]],W:[[y,b,y,S],[y,b,x,b],[y,S,x,S]],E:[[x,b,x,S],[y,b,x,b],[y,S,x,S]]}[r];for(let[e,t,n,r]of w)u.quad([e,t,f],[n,r,f],[n,r,f+C],[e,t,f+C],e===n?[1,0,0]:[0,1,0]),d.box(Math.min(e,n)-.03,Math.min(t,r)-.03,f+C,Math.max(e,n)+.03,Math.max(t,r)+.03,f+C+.05)}f+=r}for(let[e,t]of[[-12,-10],[0,-10],[12,-10],[-12,10],[0,10],[12,10]])c.box(e-.45,t-.45,e===12&&t<0?7.2:0,e+.45,t+.45,199.4);let p=h4(.05,.048,.045),m=u.mesh(s);m.renderOrder=3,m.layers.set(1),n.add(c.mesh(o),l.mesh(m4()),d.mesh(p),m);let h=new f4,g=new f4,_={};for(let t of e){let[n,i,a,o]=t.plate,c=.32,l=t.z,u=t.ceiling;if(h.box(n-c,i-c,l-.47,a+c,o+c,l-.035),h.box(n-.02,i-.02,l+u+.03,a+.02,o+.02,l+t.f2f-(t.id===`PH60`?0:.05)),t.party){let e=t.party===`E`?a:n;h.box(e-.06,i,l,e+.06,o,l+u)}for(let e of t.terraces)for(let{r:t}of e.parts)h.box(t[0]-.1,t[1]-.1,l-.47,t[2]+.1,t[3]+.1,l-.035);let d=new f4,f=new f4,m=new fi;m.position.y=0;for(let e of`SNEW`){if(e===t.party)continue;let r=e===`E`||e===`W`,s={S:i,N:o,W:n,E:a}[e],c=r?i:n,p=r?o:a,m=Math.round((p-c)/2.05);for(let e=0;e<=m;e++){let t=c+(p-c)*e/m;r?d.box(s-.07,t-.035,l,s+.07,t+.035,l+u):d.box(t-.035,s-.07,l,t+.035,s+.07,l+u)}r?f.quad([s,c,l],[s,p,l],[s,p,l+u],[s,c,l+u],[1,0,0]):f.quad([c,s,l],[p,s,l],[p,s,l+u],[c,s,l+u],[0,1,0])}for(let[e,n,r,i]of _4(t))f.quad([e,n,l],[r,i,l],[r,i,l+1.08],[e,n,l+1.08],e===r?[1,0,0]:[0,1,0]),d.box(Math.min(e,r)-.03,Math.min(n,i)-.03,l+1.08,Math.max(e,r)+.03,Math.max(n,i)+.03,l+1.12);let v=f.mesh(s);v.renderOrder=3,v.layers.set(1),m.add(d.mesh(p),v),_[t.id]=m,r.add(m);let y=l+t.f2f-(t.id===`PH60`?0:.05),b=e.filter(e=>e.z>l&&e.z<l+t.f2f+.5).flatMap(e=>[e.plate,...e.terraces.flatMap(e=>e.parts.map(e=>e.r))]);for(let e of`SNEW`){if(e===t.party)continue;let r=e===`E`||e===`W`,s={S:i,N:o,W:n,E:a}[e],c=e===`E`||e===`N`?s-.13:s-.02,l=+!r,u=1-l,d=[[r?i:n,r?o:a]];for(let e of b)s>e[l]-.32&&s<e[l+2]+.32&&(d=d.flatMap(([t,n])=>[[t,Math.min(n,e[u]-.32)],[Math.max(t,e[u+2]+.32),n]]).filter(([e,t])=>t-e>.05));for(let[e,t]of d)for(let[n,i,a,o]of[[h,0,y,y+.2],[g,.015,y+.2,y+.225]])r?n.box(c-i,e,a,c+.15+i,t,o):n.box(e,c-i,a,t,c+.15+i,o)}}let v=e[0],y=v.z+v.f2f,[b,x,S,C]=v.plate;h.box(b+3,x+5,y,S-6,C-5,y+2.6),r.add(h.mesh(o),g.mesh(p));let w=new f4;w.quad([-27,-17.2,.02],[22.4,-17.2,.02],[22.4,21,.02],[-27,21,.02],[0,0,1]);let T=new py({uniforms:wy,depthWrite:!1,vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vP; ${my}${hy}${n2}${t2}${a2}${Cv} void main(){ airFootprint(vP.xz); float photo = airCoverage(); float g = .8 + .35 * vn(vP.xz * .8), d = length(vP - cameraPosition); vec2 u = vP.xz / 2.4; vec2 q = vP.xz - vec2(12., -11.); float shop = exp(-max(0., length(max(abs(vP.xz - vec2(-4.5, 0.)) - vec2(22., 16.5), 0.))) / 2.6); vec3 li = dusk(vec3(0,1,0)) + vec3(1.,.62,.34) * (.16 + .85 * shop) * uLamp; vec3 c = wet(texture2D(uPav, u).rgb * g * .85, uPavN, u, vP, li, -.4 * shop, d); if (photo > 0.) c = mix(c,airAlbedo(vP.xz,airLand) * li,photo); gl_FragColor = vec4(haze(c, vP), 1.); }`},`uAir`,`uAirMap`,`uPav`,`uPavN`,`uAsph`,`uAsphN`,`uEnv`,`uOn`),E=w.mesh(T);E.name=`pave`,i.add(E);let D=new f4;for(let e=0;e<9;e++){let t=23.6+e*1.85;D.quad([t,14.5,.03],[t+.75,14.5,.03],[t+.75,18.5,.03],[t,18.5,.03],[0,0,1]),D.quad([t,32.6,.03],[t+.75,32.6,.03],[t+.75,36.6,.03],[t,36.6,.03],[0,0,1])}for(let e=0;e<5;e++){let t=21.7+e*1.75;for(let e of[16.5,42.5])D.quad([e,t,.03],[e+4,t,.03],[e+4,t+.75,.03],[e,t+.75,.03],[0,0,1])}let O=new py({uniforms:wy,depthWrite:!1,vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vP; ${my}${hy}${n2}${t2}${a2}${Cv} void main(){ airFootprint(vP.xz); float photo = airCoverage(); float d = length(vP - cameraPosition), near = smoothstep(45., 15., d), w = vn(vP.xz * 2.1) * .5 + vn(vP.xz * 9.) * .3 + vn(vP.xz * 31.) * .2; if (w * near + (1. - near) > .62 && near > 0. && w > .62) discard; vec2 u = vP.xz / 2.6; vec3 al = mix(vec3(.50,.49,.46), texture2D(uAsph, u).rgb * .5, smoothstep(.42, .62, w) * .7), c = wet(al, uAsphN, u, vP, dusk(vec3(0,1,0)) + vec3(1.,.55,.22) * .42 * uLamp, .1, d); if (photo > 0.) c = mix(c,airAlbedo(vP.xz,airRoad) * (dusk(vec3(0,1,0)) + vec3(1.,.55,.22) * .42 * uLamp),photo); gl_FragColor = vec4(haze(c, vP), 1.); }`},`uAir`,`uAirMap`,`uAsph`,`uAsphN`,`uPav`,`uPavN`,`uEnv`,`uOn`),k=D.mesh(O);k.name=`zebra`,i.add(k);let A=new py({vertexShader:`varying vec3 vP, vN; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`varying vec3 vP, vN; uniform samplerCube uEnv; uniform float uOn; ${my} void main(){ vec3 R = reflect(normalize(vP - cameraPosition), normalize(vN)); vec3 c = uOn > .5 ? textureLod(uEnv, R, 0.).rgb : duskSky(vec3(R.x, abs(R.y), R.z)); gl_FragColor = vec4(c * vec3(.90,.92,.94), 1.); }`},`uEnv`,`uOn`),j=new sd(1,72,48),M=j.attributes.position;for(let e=0;e<M.count;e++){let t=M.getX(e),n=M.getY(e),r=M.getZ(e);n=n>0?n**.72*(1-.16*Math.exp(-((t*t+r*r)*5))):-((-n)**.5)*(1-.14*Math.exp(-((t*t+r*r)*6))),M.setXYZ(e,t*(1+.1*t)*6.1,n*3.35+3.3,r*4.2)}j.computeVertexNormals();let N=new Es(j,A);N.position.set(12.9,0,-10.6),N.rotation.y=.62,i.add(N);let P=(e,t)=>{let n=new wf;n.setAttribute(`position`,new G([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),n.setIndex([0,1,2,0,2,3]);for(let[r,i]of Object.entries(t))n.setAttribute(r,new rc(new Float32Array(i),i.length/e));return n},ee=e=>P(e.length,{aT:e.flatMap(([e,t,n],r)=>[e,-t,n,r%3?1:0]),aF:e.map((e,t)=>t*5%2)}),F=l4.map(([e,t],n)=>[e,t,7.6+n*37%11*.14]),te=new Es(ee(F),new py({side:2,vertexShader:`attribute vec4 aT; attribute float aF; varying vec2 u; varying vec3 vP; void main(){ vec3 b = vec3(aT.x, 0., aT.y), f = normalize(vec3(cameraPosition.x - b.x, 0., cameraPosition.z - b.z)), r = vec3(f.z, 0., -f.x); vP = b + (r * position.x + vec3(0., position.y, 0.)) * aT.z; u = vec2((aT.w + (aF > .5 ? .5 - position.x : .5 + position.x)) * .5, 1. - position.y); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`varying vec2 u; varying vec3 vP; uniform sampler2D uTrees; ${my}
#define SUNP (vP + uSunD * 3.)
${n2} void main(){ vec4 t = texture2D(uTrees, u); if (t.a < .43) discard; vec3 c = t.rgb * (dusk(vec3(0,1,0)) * 1.5 + vec3(1.,.62,.30) * .55 * uLamp * exp(-pow((vP.y - 4.2) * .34, 2.))) * 1.25; gl_FragColor = vec4(haze(c, vP), 1.); }`},`uTrees`));te.frustumCulled=!1,i.add(te),te.userData.cast=new gd({side:2,uniforms:{uTrees:Ev.uTrees},vertexShader:te.material.vertexShader,fragmentShader:`varying vec2 u; varying vec3 vP; uniform sampler2D uTrees; void main(){ if (texture2D(uTrees, u).a < .45) discard; gl_FragColor = vec4(1.); }`});let I=[[35,300,118,916,17.3,17.2],[320,610,82,917,44,12],[632,902,88,914,19.3,35.7],[915,1206,121,916,20.7,34.2],[1232,1472,92,914,42,16.9],[42,322,112,921,9.4,18.3,,1],[328,552,76,920,8.7,18.7,,1],[585,856,110,919,16,17.7,,1],[856,1212,118,919,21.4,13.6,,1],[1235,1516,124,923,-6.4,18.3,,1]].map(([e,t,n,r,i,a,,o])=>[i,-a,(t-e)*.00214,(r-n)*.00214,e/1536,(n-70+(o?856:0))/1712,t/1536,(r-70+(o?856:0))/1712]),ne=`attribute vec4 aT, aU; varying vec2 u; varying vec3 vP; void main(){ vec3 b = vec3(aT.x, .02, aT.y), f = normalize(vec3(cameraPosition.x - b.x, 0., cameraPosition.z - b.z)), r = vec3(f.z, 0., -f.x); vP = b + r * position.x * aT.z + vec3(0., position.y * aT.w, 0.); u = vec2(mix(aU.x, aU.z, .5 + position.x), mix(aU.w, aU.y, position.y)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,re=new Es(P(I.length,{aT:I.flatMap(e=>e.slice(0,4)),aU:I.flatMap(e=>e.slice(4))}),new py({side:2,vertexShader:ne,fragmentShader:`varying vec2 u; varying vec3 vP; uniform sampler2D uPeople; ${my}
#define SUNP (vP + uSunD * .35)
${n2} void main(){ vec4 t = texture2D(uPeople, u); vec3 V = cameraPosition - vP; if (t.a < .5 || dot(V.xz, V.xz) < .8) discard; vec3 n = normalize(vec3(V.x, 0., V.z) / length(V.xz) * .55 + vec3(0., 1., 0.)); gl_FragColor = vec4(haze(t.rgb * (dusk(n) * 1.55 + vec3(1.,.60,.30) * .42 * uLamp), vP), 1.); }`},`uPeople`));re.frustumCulled=!1,i.add(re),re.userData.cast=new gd({side:2,uniforms:{uPeople:Ev.uPeople},vertexShader:ne,fragmentShader:`varying vec2 u; varying vec3 vP; uniform sampler2D uPeople; void main(){ if (texture2D(uPeople, u).a < .5) discard; gl_FragColor = vec4(1.); }`});{let e=[...[[21.6,3.5],[-14,20.4],[21.8,-13],[41.4,20.4],[20.91,32.72],[41.6,-8],[41.6,56],[43.18,34.99],[15.9,20.01]].map(e=>[...e,.5,.5,.75]),[31.4,5.5,.95,.95,.8],...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,t])=>[31.4+e*.64,5.5+t*.64,.36,.36,.6]),[21.9,11.5,.5,.5,.75],[41.5,41.2,.5,.5,.75],[21.4,19.4,.6,.6,.8],[43.4,33.94,.6,.6,.8],[42.2,12.6,.6,.6,.8],[43.4,36.2,.6,.6,.7],[21.7,-4.6,.85,.42,.85],...[-14.4,-15.9,-17.5].map(e=>[21.9,e,.45,1.15,.5]),[12.9,10.6,6.4,4.5,.9,.62],...I.map(e=>[e[0],-e[1],.42,.36,.7])],t=[],n=[],r=[];e.forEach(([e,i,a,o,s,c=0],l)=>{for(let[r,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let u=r*a,d=l*o;t.push(e+u*Math.cos(c)-d*Math.sin(c),.07,-(i+u*Math.sin(c)+d*Math.cos(c))),n.push(r,l,s)}r.push(l*4,l*4+1,l*4+2,l*4,l*4+2,l*4+3)});let a=new yo;a.setAttribute(`position`,new G(t,3)),a.setAttribute(`aC`,new G(n,3)),a.setIndex(r);let o=new Es(a,new gd({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aC; varying vec3 vC; void main(){ vC = aC; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vC; void main(){ float r = 1. - dot(vC.xy, vC.xy); if (r < 0.) discard; gl_FragColor = vec4(0., 0., 0., vC.z * r * r * (2. - r)); }`}));o.userData.cast=!1,o.renderOrder=7,i.add(o)}let ie=u4(),ae=`varying vec3 vP, vN; varying vec4 vC; attribute vec4 aC; void main(){ vP = position; vN = normal; vC = vec4(pow(aC.rgb, vec3(2.2)), aC.a); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,oe=new fi;oe.add(new Es(ie.solid,new py({vertexShader:ae,fragmentShader:`varying vec3 vP, vN; varying vec4 vC; uniform samplerCube uEnv; uniform float uOn; ${my}${hy}${n2} void main(){ vec3 n = normalize(vN), V = normalize(vP - cameraPosition), R = reflect(V, n); float s = vC.a, metal = smoothstep(.42, .66, s), F = .04 + .96 * pow(1. - clamp(dot(-V, n), 0., 1.), 5.), low = mix(.62, 1., smoothstep(0., .45, vP.y)), dirt = .82 + .30 * vn(vP.xz * 3. + vP.y * 2.3) - .16 * smoothstep(.7, 0., vP.y);
    vec3 al = vC.rgb * dirt, li = (dusk(n) + vec3(1.,.56,.25) * exp(-max(vP.y, 0.) / 8.) * (.30 + .30 * max(n.y, 0.)) * uLamp) * low, sky = uOn > .5 ? textureLod(uEnv, R, mix(5.5, 1.5, s)).rgb : duskSky(vec3(R.x, abs(R.y), R.z));
    gl_FragColor = vec4(haze(al * li * (1. - .75 * metal) + sky * mix(vec3(F * smoothstep(0., .4, s)), al * 1.5 + F * .3, metal) * low, vP), 1.); }`},`uEnv`,`uOn`)));let se=new Es(ie.lit,new py({vertexShader:ae,fragmentShader:`varying vec3 vP, vN; varying vec4 vC; ${my}${n2} void main(){ gl_FragColor = vec4(haze(vC.rgb * vC.a * 6. * (vC.a > .9 ? max(uLamp, .03) : 1.), vP), 1.); }`}));if(oe.add(se),ie.sheet){let e=new vc(ie.sheet);e.anisotropy=8,e.colorSpace=ut,oe.add(new Es(ie.signs,new py({uniforms:{uSheet:{value:e}},vertexShader:`varying vec3 vP, vN; varying vec2 vU; void main(){ vP = position; vN = normal; vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vP, vN; varying vec2 vU; uniform sampler2D uSheet; ${my}${n2} void main(){ gl_FragColor = vec4(haze(texture2D(uSheet, vU).rgb * (dusk(normalize(vN)) + vec3(1.,.72,.45) * .42 * uLamp), vP), 1.); }`})))}i.add(oe),i.add(x2([[24.1,6,1,0],[24.1,-2,1,1],[24.1,-14,1,2],[39.2,8,1,1],[39.2,-4,1,3],[-6,22.2,0,2],[-16,22.2,0,1],[39.2,44,1,2],[59,23.6,0,3],[66,23.6,0,2],[24.1,-21,1,5],[24.1,-28,1,2],[39.2,-11,1,4],[39.2,-18.5,1,0],[39.2,51,1,1],[24.1,46,1,3],[24.1,52.5,1,4]]));let ce=[[33.4,0,0,7],[33.4,62,1,7],[33.4,118,0,7],[33.4,210,2,7],[29.4,30,0,8.4],[29.4,96,3,8.4],[29.4,170,0,8.4],[29.4,244,1,8.4]].map(([e,t,n,r])=>{let a=x2([[e,0,1,n]],!0);return a.traverse(e=>{e.userData.cast=!1}),i.add(a),{g:a,y:t,v:r}}),le=v2.color.clone(),ue=()=>v2.color.copy(le).multiplyScalar(Math.max(J.u.uLamp.value,.12)),de=(e,t)=>{if(te.visible=t<44,i.parent?.visible!==!1&&(fe.material.uniforms.uT.value=e),i.parent?.visible!==!1)for(let t of ce)t.g.position.z=160-(t.y+e*t.v)%320},fe=new Es(new id(4.6,8,1,1).translate(0,4,0),new py({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:{value:0}},vertexShader:`varying vec2 u; varying vec3 vP; void main(){ u = uv; vec3 b = modelMatrix[3].xyz, f = normalize(vec3(cameraPosition.x - b.x, 0., cameraPosition.z - b.z)), r = vec3(f.z, 0., -f.x); vP = b + r * position.x + vec3(0., position.y, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`varying vec2 u; varying vec3 vP; uniform float uT; ${my}${hy} void main(){ vec2 p = vec2((u.x - .5) * 3.2 - u.y * .8, u.y * 4.2 - uT * .55); float n = fbm(p + fbm(p * 1.3 - uT * .16)), w = .036 + u.y * .36, x = abs(u.x - .5 + .10 * sin(uT * .3 + u.y * 3.) * u.y); float a = smoothstep(w, w * .2, x) * smoothstep(.28, .74, n) * smoothstep(1., .35, u.y) * smoothstep(0., .05, u.y) * .5; gl_FragColor = vec4(mix(vec3(.60,.40,.26), vec3(.20,.24,.34), smoothstep(0., .6, u.y)) * .8 * uLamp + uAmb1 * (1. - min(uLamp, 1.)) * 1.3, a); }`}));return fe.position.set(...ie.tops.steam),fe.renderOrder=8,i.add(fe),{group:t,shaft:n,crown:r,street:i,skins:_,tick:de,light:ue,things:oe,tree:te,plant:function(e){let t=[];for(let n=l4.length*4;n<e.length;n+=4){let r=e[n]/15,i=e[n+1]/15;(Math.abs(r-31.7)<21&&Math.abs(i-26)<460&&Math.abs(i-26)>58||Math.abs(i-26.7)<17&&Math.abs(r-31)<460&&Math.abs(r-31)>30)&&t.push([r,i,e[n+2]*.0215+1.7])}te.geometry.dispose(),te.geometry=ee([...F,...t])},bean:A,beanAt:new U(12.9,3.4,-10.6)}}var y4={hudson:[[-1050,-2500],[-1250,-1300],[-1450,-200],[-1780,900],[-2180,2300],[-2780,4300],[-2950,4260],[-2380,2300],[-1980,900],[-1650,-200],[-1470,-1300],[-1250,-2560]],ferry:[[-150,-2560],[-420,-4200],[-480,-6500],[-250,-9e3],[-420,-9060],[-690,-6500],[-650,-4200],[-330,-2650]],east:[[250,-2380],[850,-2080],[1180,-1500],[1330,-950],[1640,-480],[2150,-20],[2620,380],[2760,1e3],[2660,1010],[2520,430],[2060,50],[1550,-430],[1250,-920],[1090,-1470],[780,-1990],[200,-2270]],bay:[[-900,-3200],[-1550,-3950],[-2e3,-5400],[-1550,-6e3],[-1e3,-5600],[-700,-4100]],cross:[[-900,-650],[-1500,-520],[-1990,-490],[-1990,-580],[-1500,-640],[-900,-760]]},b4=[[`ferry`,`orange`,8,.04],[`ferry`,`orange`,8,.55],[`cross`,`white`,6.5,.12],[`cross`,`white`,6.5,.62],[`east`,`white`,9,.3],[`east`,`white`,9,.78],[`hudson`,`white`,9.5,.23],[`hudson`,`barge`,3.4,.16],[`hudson`,`boat`,11,.8],[`hudson`,`sail`,2.6,.1],[`hudson`,`sail`,2.4,.885],[`bay`,`sail`,2.6,.07],[`bay`,`sail`,2.3,.9],[`bay`,`boat`,12,.5],[`east`,`barge`,3.2,.06]],x4={orange:21,white:8.6,barge:17,boat:3.4,sail:1.6},S4=16;function C4(e){let t=[],n=[],r=[],i=new U,a=new U,o=(e,o,s,c)=>{i.subVectors(o,e),a.subVectors(s,e),i.cross(a).normalize();for(let a of[e,o,s])t.push(a.x,a.y,a.z),n.push(i.x,i.y,i.z),r.push(...c)},s=(e,t,n,r,i,a=i)=>{let s=e.map(([e,n])=>new U(e*(r+1)*.5,t,n*r)),c=e.map(([e,t])=>new U(e,n,t)),l=e.length;for(let e=0;e<l;e++){let t=(e+1)%l;o(s[e],s[t],c[t],i),o(s[e],c[t],c[e],i),e>0&&t&&o(c[0],c[e],c[t],a)}},c=(e,t,n,r)=>r?[[-e/2,0],[-e/2+n,t/2],[e/2-n,t/2],[e/2,0],[e/2-n,-t/2],[-e/2+n,-t/2]]:[[-e/2,t*.42],[e/2-n,t/2],[e/2,0],[e/2-n,-t/2],[-e/2,-t*.42]],l=(e,t,n,r,i,a,o)=>s([[e,n/2],[t,n/2],[t,-n/2],[e,-n/2]],r,i,1,a,o),u=[.72,.73,.72,0],d=[.03,.04,.05,1],f=[.05,.055,.06,0];if(e===`orange`){let e=[.72,.23,.035,0],t=[.34,.33,.31,0];s(c(94,21,17,!0),-.4,4.6,.9,e,t),l(-37,37,19,4.6,5.6,e),l(-37,37,18.8,5.6,7.6,d),l(-37,37,19,7.6,9,e),l(-35,35,18.4,9,11,d),l(-35,35,18.8,11,12,e,t);for(let t of[-27,27])l(t-3,t+3,8,12,13,e),l(t-3,t+3,7.8,13,14.6,d),l(t-3,t+3,8,14.6,15,e);l(-5,5,5,12,17.5,[.05,.07,.16,0])}else if(e===`white`)s(c(29,8.6,7),-.3,2,.8,[.05,.13,.3,0],u),l(-12,7,7.6,2,2.6,u),l(-12,7,7.5,2.6,4,d),l(-12,7.4,7.6,4,4.7,u),l(1,5,5,4.7,5.2,u),l(1,5,4.9,5.2,6.5,d),l(.6,5.4,5.2,6.5,6.9,u);else if(e===`barge`){let e=[.16,.07,.05,0];s(c(72,17,5),-.3,2.6,.95,e,[.13,.12,.11,0]);for(let e=0;e<4;e++)s([[-24+e*14.5,6],[-13+e*14.5,6],[-13+e*14.5,-6],[-24+e*14.5,-6]].map(([e,t])=>[e,t]),2.6,5.4,1,[.2,.18,.15,0]);s(c(26,8.6,6).map(([e,t])=>[e-50,t]),-.3,2.8,1,f,e),l(-54,-43,6,2.8,5.4,u),l(-50,-45,4.6,5.4,6,u),l(-50,-45,4.5,6,7.6,d),l(-50.3,-44.7,4.8,7.6,8.1,e)}else if(e===`boat`)s(c(11,3.4,4.4),-.2,1.2,.7,u,u),l(-2.5,1.6,2.4,1.2,1.6,u),l(-2.4,1.2,2.3,1.6,2.2,d),l(-2.6,.9,2.4,2.2,2.4,u);else{let e=[.8,.79,.75,0],t=(e,t,n=0)=>new U(e,t,n);s(c(12,3.4,6),-.2,1.1,.7,u,[.32,.2,.11,0]),l(-3,1.4,1.8,1.1,1.7,u);for(let[n,r,i]of[[t(1,2),t(-4.8,2.2,.9),t(1,16.5)],[t(1.4,15),t(5.7,1.4),t(1.6,1.7,.8)]])o(n,r,i,e),o(n,i,r,e)}return{p:t,n,c:r}}var w4=1024,T4=`uniform sampler2D uWay; uniform float uT;
vec2 way(float row, float s){ float k = fract(s) * ${w4}.; int i = int(k), r = int(row + .5); return mix(texelFetch(uWay, ivec2(i, r), 0).xy, texelFetch(uWay, ivec2((i + 1) & 1023, r), 0).xy, fract(k)); } // s: 1 is once round`;function E4(){let e=Object.keys(y4),t=new Float32Array(w4*e.length*4),n={},r={value:0};e.forEach((e,r)=>{let i=new ol(y4[e].map(([e,t])=>new U(e,0,-t)),!0,`centripetal`);i.arcLengthDivisions=1200,n[e]=i.getLength(),i.getSpacedPoints(w4).slice(0,w4).forEach((e,n)=>t.set([e.x,e.z],(r*w4+n)*4))});let i={value:new nc(t,w4,e.length,w,h)};i.value.needsUpdate=!0;let a=b4.map(([t,,r,i])=>[e.indexOf(t),1/n[t],r/n[t],i]),o=new fi;o.name=`ships`;let s=[],c=[],l=[],u=[];b4.forEach(([,e],t)=>{let n=C4(e);for(let e of n.p)s.push(e);for(let e of n.n)c.push(e);for(let e of n.c)l.push(Math.round(e*255));for(let e=0;e<n.p.length/3;e++)u.push(...a[t])});let d=new yo;d.setAttribute(`position`,new G(s,3)),d.setAttribute(`normal`,new G(c,3)),d.setAttribute(`aC`,new no(l,4,!0)),d.setAttribute(`aS`,new G(u,4));let f=new Es(d,new py({side:2,uniforms:{uWay:i,uT:r},vertexShader:`attribute vec4 aC, aS; varying vec3 vP, vN; varying vec4 vC; varying float vX; ${T4}
    void main(){ float s = aS.w + aS.z * uT; vec2 at = way(aS.x, s), d = normalize(way(aS.x, s + 14. * aS.y) - at); vC = aC; vX = position.x; vP = vec3(at.x + d.x * position.x - d.y * position.z, position.y, at.y + d.y * position.x + d.x * position.z); vN = vec3(d.x * normal.x - d.y * normal.z, normal.y, d.y * normal.x + d.x * normal.z); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`varying vec3 vP, vN; varying vec4 vC; varying float vX; ${my}
#define SUNP (vP + vN * .6)
${n2} void main(){ vec3 n = normalize(vN), V = normalize(vP - cameraPosition), c = vC.rgb * dusk(n); if (vC.a > .5) { float w = smoothstep(.10, .16, abs(fract(vX / 2.2) - .5)); c = mix(c, skyL(reflect(V, n), 3.), .25) + vec3(1.,.74,.42) * w * uLamp * .9; } else c += vC.rgb * vec3(1.,.72,.42) * .10 * uLamp; gl_FragColor = vec4(haze(c, vP), 1.3 /* it moves: see RANGE in post.js */); }`})),p=[],m=[],g=[],_=[];b4.forEach(([,e,t],n)=>{let r={orange:47,barge:62,white:14}[e]??5;for(let i=0;i<=S4;i++){for(let o of[-1,1])p.push(o,i/S4,n*3.7+.3),m.push(...a[n]),g.push(r*.8,40+t*26,x4[e]*.5+.6,t);if(i){let e=(n*17+i)*2;_.push(e-2,e-1,e,e,e-1,e+1)}}});let v=new yo;v.setAttribute(`position`,new G(p,3)),v.setAttribute(`aS`,new G(m,4)),v.setAttribute(`aW`,new G(g,4)),v.setIndex(_);let y=new Es(v,new py({transparent:!0,depthWrite:!1,side:2,uniforms:{uWay:i,uT:r},vertexShader:`attribute vec4 aS, aW; varying vec4 vW; varying vec3 vP; ${T4}
    void main(){ float far = pow(position.y, 1.3) * aW.y, s = aS.w + aS.z * uT - (aW.x + far) * aS.y; vec2 at = way(aS.x, s), d = normalize(way(aS.x, s + 14. * aS.y) - at); at += vec2(-d.y, d.x) * position.x * (aW.z + far * .13); vW = vec4(position, aW.w); vP = vec3(at.x, .12, at.y); vec4 v = viewMatrix * vec4(vP, 1.); v.xyz *= 1. - 5. / max(-v.z, 20.); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec4 vW; varying vec3 vP; ${my}${hy}${n2} void main(){ float s = abs(vW.x), k = vW.y, fast = smoothstep(2., 9., vW.w), wide = mix(.42, .10, sqrt(k)), n = vn(vP.xz * .16 + vW.z) * .6 + vn(vP.xz * .47) * .4;
      float mid = smoothstep(wide, wide * .35, s) * exp(-k * 3.2) * smoothstep(.18, .62, n + .34 * (1. - k)), arm = smoothstep(.20, .02, abs(s - .80)) * exp(-k * 2.1) * smoothstep(.25, .75, n + .2) * .55;
      float a = clamp((mid * .95 + arm) * mix(.35, 1., fast), 0., 1.) * smoothstep(1., .8, k); if (a < .01) discard; vec3 up = dusk(vec3(0., 1., 0.)); gl_FragColor = vec4(haze(vec3(.62,.66,.66) * up, vP), a); }`}));for(let e of[f,y])e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.userData.cast=!1,o.add(e);return y.renderOrder=7.4,{group:o,tick:e=>r.value=e}}var e3={uMir:{value:null},uMirOn:{value:0},uMirO:{value:new U},uMirX:{value:new U(1,0,0)},uMirS:{value:new H(1,1)}},t3=.022,n3=` uniform sampler2D uMir; uniform float uMirOn; uniform vec3 uMirO, uMirX; uniform vec2 uMirS, uMirPx;
vec3 mirrorAt(vec3 P){ vec2 p = vec2(dot(P - uMirO, uMirX), P.y - uMirO.y), q = min(p, uMirS - p); float e = min(q.x, q.y), rim = 1. - smoothstep(.0135, .0150, e); vec2 g = vec2(dFdx(e), dFdy(e)); g /= max(length(g), 1e-6);
  vec2 u = gl_FragCoord.xy * uMirPx - g * rim * ${t3}; vec3 c = texture2D(uMir, vec2(1. - u.x, u.y)).rgb * vec3(.905,.935,.918); return mix(c, c * 1.12 + .012, rim) + .05 * c * smoothstep(.0035, 0., abs(e - .0145)); }`,r3=new U,i3=new ir,a3=new ir,o3=new es,s3=new lr,c3=new lr,l3=new U,u3=new U,d3=new U,f3=null,p3=class{constructor(e,t,n){this.mesh=e,this.gl=n,this.cam=new Sf,this.seen=!1,this.live=!1,this.asked=0,e.renderOrder=1;let r=e.geometry.attributes.position,i=new la;for(let e=0;e<r.count;e++)i.expandByPoint(r3.fromBufferAttribute(r,e));this.n=new U().fromBufferAttribute(e.geometry.attributes.normal,0).round();for(let n of[i.min,i.max])n.multiplyScalar(e.scale.x).add(e.position).setY(n.y+t);this.o=new U,this.x=new U(Math.abs(this.n.z),0,Math.abs(this.n.x)),this.size=new H(i.max.clone().sub(i.min).dot(this.x),i.max.y-i.min.y),this.o.copy(i.min),this.corners=[0,1,2,3].map(e=>this.o.clone().addScaledVector(this.x,e&1?this.size.x:0).setY(e&2?i.max.y:i.min.y)),e.onBeforeRender=()=>{this.live&&!this.asked&&(this.query&&n.isQuery(this.query)||(this.query=n.createQuery()),n.beginQuery(n.ANY_SAMPLES_PASSED_CONSERVATIVE,this.query),this.asked=1)},e.onAfterRender=()=>{this.asked===1&&(n.endQuery(n.ANY_SAMPLES_PASSED_CONSERVATIVE),this.asked=2)}}wanted(e,t,n){let{gl:r}=this;if(e3.uMirOn.value=0,this.asked===2&&(r.isQuery(this.query)?r.getQueryParameter(this.query,r.QUERY_RESULT_AVAILABLE)&&(this.seen=!!r.getQueryParameter(this.query,r.QUERY_RESULT),this.asked=0):this.asked=0),r3.copy(e.position).sub(this.o).dot(this.n)<.03)return this.seen=!1;s3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let i=1,a=1,o=-1,s=-1,c=0;for(let e of this.corners)i3.set(e.x,e.y,e.z,1).applyMatrix4(s3),i3.w<.05?(c++,i=a=-1,o=s=1):(i=Math.min(i,i3.x/i3.w),o=Math.max(o,i3.x/i3.w),a=Math.min(a,i3.y/i3.w),s=Math.max(s,i3.y/i3.w));if(c===4||(i=Math.max(i,-1),a=Math.max(a,-1),o=Math.min(o,1),s=Math.min(s,1),o<=i||s<=a))return this.seen=!1;if(!this.seen)return!1;let l=Math.ceil(t*t3)+3,u=Math.ceil(n*t3)+3,d=Math.max(0,Math.floor((.5-o/2)*t)-l),f=Math.max(0,Math.floor((a/2+.5)*n)-u);return this.part=[d,f,Math.min(t,Math.ceil((.5-i/2)*t)+l)-d,Math.min(n,Math.ceil((s/2+.5)*n)+u)-f],this.W=t,this.H=n,!0}begin(e){((f3??=new or(4,4,{type:g})).width!==this.W||f3.height!==this.H)&&f3.setSize(this.W,this.H),f3.scissorTest=!0,f3.scissor.set(...this.part),e.setRenderTarget(f3),this.mesh.visible=!1}end(){this.mesh.visible=!0,e3.uMir.value=f3.texture,e3.uMirOn.value=1,e3.uMirO.value.copy(this.o),e3.uMirX.value.copy(this.x),e3.uMirS.value.copy(this.size)}eye(e){let t=this.cam,n=(e,t)=>e.addScaledVector(this.n,-2*e.dot(this.n)).multiplyScalar(t);e.matrixWorld.extractBasis(l3,u3,d3),c3.makeBasis(n(l3,-1),n(u3,1),n(d3,1)),t.quaternion.setFromRotationMatrix(c3),t.position.copy(e.position).addScaledVector(this.n,-2*r3.copy(e.position).sub(this.o).dot(this.n)),t.updateMatrixWorld();let r=t.projectionMatrix.copy(e.projectionMatrix).elements;return r[8]=-r[8],o3.setFromNormalAndCoplanarPoint(this.n,this.o).applyMatrix4(t.matrixWorldInverse),i3.set(o3.normal.x,o3.normal.y,o3.normal.z,o3.constant),a3.set((Math.sign(i3.x)+r[8])/r[0],(Math.sign(i3.y)+r[9])/r[5],-1,(1+r[10])/r[14]),i3.multiplyScalar(2/i3.dot(a3)),r[2]=i3.x,r[6]=i3.y,r[10]=i3.z+1,r[14]=i3.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t}},m3=.48,h3={cut:{n:[74,62],lean:.004,r:.0046,jit:.8,turn:1},shag:{n:[46,42],lean:.021,r:.005,jit:1,turn:2.4},loop:{n:[58,72],lean:.0075,r:.0042,jit:.35,turn:.12,arch:1}},g3=new Map,_3;function v3(e,t,n){let r=h3[t];_3??=new Es(new id(2,2),new gd({glslVersion:gt,depthTest:!1,depthWrite:!1,uniforms:{uN:{value:new H},uK:{value:new ir},uArch:{value:0}},vertexShader:`out vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`in vec2 vU; layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB; uniform vec2 uN; uniform vec4 uK; uniform float uArch;
      vec4 dice(vec2 p){ vec4 q = fract(vec4(p.xyx, p.y + 7.) * vec4(.1031, .1030, .0973, .1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); }
      void main(){
        vec2 S = ${m3} / uN, m = vU * ${m3}, c0 = floor(vU * uN), nn = vec2(0.), root = m; float top = 0., tone = .5; const float T = 6.2831853;
        for (int j = -3; j <= 3; j++) for (int i = -3; i <= 3; i++) {
          vec2 c = c0 + vec2(i, j), id = mod(c, uN), u = id / uN; vec4 r = dice(id + 3.), o = dice(id.yx + 91.); vec2 a = (c + .5 + (r.xy - .5) * uK.z) * S;
          float w = uK.w * (.9 * sin(T * (u.x + .16 * sin(T * u.y))) + .8 * cos(T * (u.y * 2. + .2 * sin(T * u.x)))) + (r.z - .5) * (.5 + uK.w * .5); // the way it lies: neighbours nearly the same, turning slowly, and the tile closes on itself
          vec2 d = vec2(cos(w), sin(w)) * uK.x * (.65 + .7 * r.w); float t = clamp(dot(m - a, d) / dot(d, d), 0., 1.); vec2 q = m - a - d * t; float rad = uK.y * (1. - .30 * t * (1. - uArch)) * (.82 + .36 * o.x), e = dot(q, q) / (rad * rad); if (e >= 1.) continue;
          float z = .10 + mix(t, sin(3.1416 * clamp(t, .08, .92)), uArch) * .42 + .30 * sqrt(1. - e) + .18 * o.y; if (z > top) { top = z; nn = q / rad * .8 + (uArch > .5 ? normalize(d) * (t - .5) * .9 : normalize(d) * .22); tone = o.z; root = a; }
        }
        oA = vec4(nn * .5 + .5, top, tone); oB = vec4((root - m) / .06 + .5, 0., 1.);
      }`})),_3.frustumCulled=!1;let i=_3.material.uniforms;i.uN.value.set(...r.n),i.uK.value.set(r.lean,r.r,r.jit,r.turn),i.uArch.value=r.arch??0;let a=e.getRenderTarget(),o=e.autoClear;e.setRenderTarget(n),e.render(_3,new vf),e.setRenderTarget(a),e.autoClear=o}function y3(t,n){let r=g3.get(n);return r||(r=new or(1024,1024,{count:2,depthBuffer:!1,generateMipmaps:!0,minFilter:c,magFilter:o,wrapS:e,wrapT:e,anisotropy:4}),g3.set(n,r),v3(t,n,r)),r.textures}var b3={rug_01:[`shag`,.024,.1,.62],rug_02:[`loop`,.013,.05,.6],rug_03:[`cut`,.009,.12,.42],rug_04:[`cut`,.014,.1,.5],rug_05:[`cut`,.011,.16,.42],rug_06:[`cut`,.009,.24,.36],rug_07:[`cut`,.008,.12,.4],rug_08:[`cut`,.008,.18,.36],rug_09:[`loop`,.006,.05,.46]},x3=`
uniform sampler2D uPile, uRoot; uniform vec3 uWool; vec3 tuft; float deep; // tuft: which way it faces (xy) and its shade. deep: how much light gets down to this point
// where the line of sight meets the wool, as a way over the floor (m)
vec2 comb(vec3 P){
  vec3 V = P - cameraPosition; float d = length(V); V /= d; vec2 p = P.xz / ${m3}, gx = dFdx(p), gy = dFdy(p), q = p; float lod = max(0., log2(sqrt(max(length(gx) * length(gy), 1e-12)) * 1024.) - .6 + uLod), near = 1. - smoothstep(2.4, 4.2, d); vec2 go = V.xz / max(-V.y, .28) * (uWool.x / ${m3}); vec4 c = textureLod(uPile, q, lod);
  if (near > 0.) { float h = 1.; for (int i = 0; i < 6; i++) { if (c.b >= h) break; h -= .15; q = p + go * (1. - h) * near; c = textureLod(uPile, q, lod); } }
  float fine = 1. - smoothstep(2., 6., lod); deep = mix(1., (1. - uWool.z) + uWool.z * 1.5 * c.b, fine); tuft = vec3((c.rg - .5) * 2. * fine, mix(1., .86 + .28 * c.a, fine)); return (q - p) * ${m3} + (textureLod(uRoot, q, lod).rg - .5) * .06 * fine; }`,S3=new Sc(1,1,1),C3=`uniform vec3 uS; varying vec3 vP, vC; void main(){ vP = position * uS * 2.; vC = cameraPosition - modelMatrix[3].xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.); }`,w3=`varying vec3 vP, vC; uniform float uT, uK, uDim; uniform vec3 uS; ${hy}
  float n3(vec3 p){ float z = floor(p.z), f = p.z - z; f *= f * (3. - 2. * f); vec2 o = z * vec2(37., 17.); return mix(vn(p.xy + o), vn(p.xy + o + vec2(37., 17.)), f); }
  // p in metres: x along the burner, y above it, z across. How much gas burns there
  float gas(vec3 p){
    float h = p.y / (2. * uS.y), a = n3(vec3(p.x * 6.5, p.y * 5. - uT * 1.5, p.z * 5. + uT * .2)) - .5, b = n3(vec3(p.x * 19. + 5., p.y * 13. - uT * 3.2, p.z * 17.)) - .5, along = max(uS.x, uS.z);
    float x = p.x + (a * .15 + b * .05) * (.08 + h), z = p.z + (b * .05 - a * .06) * (.08 + h), s = x / .044, j = floor(s), sum = 0.;
    for (float i = -1.; i < 2.; i++) {
      float n = j + i, r = h21(vec2(n, 3.)), at = (n + .5 + .6 * (r - .5)) * .044, rim = 1. - smoothstep(along - .16, along - .02, abs(at));
      float tall = (.16 + .98 * pow(vn(vec2(n * .47, uT * 1.1)) * .55 + vn(vec2(n * 1.31, uT * (1. + .6 * r) + r * 9.)) * .45, 1.6)) * (.45 + .55 * rim), k = h / tall;
      if (rim <= 0. || k >= 1.) continue;
      float w = .029 * sqrt(1. - k) * (.85 + 1.4 * k * (1. - k)), e = length(vec2(x - at, z * .8 - .012 * (r - .5))) / w;
      sum += smoothstep(1.05, .1, e) * (1. - .5 * k);
    }
    return sum * smoothstep(-.42, .02, b + .30 - .62 * h);
  }
  void main(){
    bool turn = uS.z > uS.x; vec3 o = turn ? vC.zyx : vC, q = turn ? vP.zyx : vP, d = normalize(q - o), half_ = turn ? uS.zyx : uS;
    vec3 inv = 1. / (sign(d + 1e-9) * max(abs(d), vec3(1e-5))), t0 = (-half_ - o) * inv, t1 = (half_ - o) * inv, lo = min(t0, t1), hi = max(t0, t1); float a = max(max(lo.x, lo.y), max(lo.z, 0.)), b = min(hi.x, min(hi.y, hi.z)); if (b <= a) discard;
    float st = (b - a) / 15., t = a + st * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + uT * 7.3); vec3 sum = vec3(0.); float left = 1.;
    for (int i = 0; i < 15; i++, t += st) {
      vec3 p = o + d * t; p.y += half_.y; float g = gas(p); if (g < .01) continue;
      vec3 c = mix(mix(vec3(1.,.13,.014), vec3(1.,.40,.075), smoothstep(.05, .5, g)), vec3(1.,.62,.22), smoothstep(.45, 1.15, g)) * smoothstep(.0, .055, p.y) * (1. - .25 * p.y / (2. * half_.y));
      float hide = exp(-g * st * 17.); sum += left * (1. - hide) * (c + vec3(.05,.13,.62) * .30 * exp(-p.y * 38.)); left *= hide; // the gas in front covers a part of the gas behind it
    }
    if (left > .999) discard; gl_FragColor = vec4(sum * 5.4 * (.45 + .55 * uK) * uDim, 1.);
  }`;function T3(e,t,n,r){let i=[];for(let r=0;r<e.length;r+=4){let a=new U(...[0,1,2].map(i=>t[i]+e[r+i]/32767*n)),o=i.find(e=>e.distanceToPoint(a)<.4||e.min.distanceTo(a)<1.75&&e.max.distanceTo(a)<1.75);o||i.push(o=new la),o.expandByPoint(a)}return i.map(e=>{let t=new Es(S3,new gd({transparent:!0,depthWrite:!1,blending:2,uniforms:{...r,uS:{value:e.getSize(new U).multiplyScalar(.5)}},vertexShader:C3,fragmentShader:w3}));return e.getCenter(t.position),t.frustumCulled=!1,t.renderOrder=2,t.name=`flame`,t.layers.set(1),t.updateMatrix(),t.matrixAutoUpdate=!1,t})}var E3=.35,e6=.7,t6=e=>Math.atan2(Math.sin(e),Math.cos(e)),n6=class{constructor(e){let[t,n,r,i]=this.plate=e.plate;this.rooms=new Map(e.rooms.map(({id:e,r:t})=>[e,{r:t,ways:[],out:[]}])),this.windows=[],this.open=null;for(let t of e.doors){let{axis:n,at:r,lo:i,hi:a}=dv(e,t),o=n===`x`?[r,i-E3,r,a+E3]:[i-E3,r,a+E3,r];this.rooms.get(t.a).ways.push({to:t.b,s:o}),this.rooms.get(t.b).ways.push({to:t.a,s:o})}for(let{id:a,r:o}of e.rooms)for(let[e,s,c]of[[o[0]===t,[t,o[1],t,o[3]],e=>e<t],[o[2]===r,[r,o[1],r,o[3]],e=>e>r],[o[1]===n,[o[0],n,o[2],n],(e,t)=>t<n],[o[3]===i,[o[0],i,o[2],i],(e,t)=>t>i]])e&&(this.windows.push({to:a,s,out:c}),this.rooms.get(a).out.push(s))}from(e,t,n,r){let i=new Set,a=[...this.rooms].filter(([,{r:n}])=>e>=n[0]&&e<=n[2]&&t>=n[1]&&t<=n[3]),[o,s,c,l]=this.plate;if(this.open=null,a.length){this.start(n);for(let[o]of a)this.enter(i,[],o,e,t,n,r);this.end()}else if(e>o&&e<c&&t>s&&t<l)return null;else for(let a of this.windows)a.out(e,t)&&this.pass(i,[],a,e,t,n,r);return i}through(e,t,n,r){let i=new Set,a=this.part(t,n,r,0,9);return this.start(a?a[0]:0),this.pass(i,[],{to:e,s:t},n,r,0,9),this.end(),i}start(e){this.mid=e,this.lo=9,this.hi=-9}end(){this.open=this.hi-this.lo>3?null:this.hi>this.lo?[this.mid+this.lo-.05,this.mid+this.hi+.05]:[]}enter(e,t,n,r,i,a,o){e.add(n);for(let e of this.rooms.get(n).out){let t=this.part(e,r,i,a,o);if(t){let e=t6(t[0]-this.mid);this.lo=Math.min(this.lo,e-t[1]),this.hi=Math.max(this.hi,e+t[1])}}let s=[...t,n];for(let t of this.rooms.get(n).ways)s.includes(t.to)||this.pass(e,s,t,r,i,a,o)}pass(e,t,{to:n,s:r},i,a,o,s){let c=this.part(r,i,a,o,s);c&&this.enter(e,t,n,i,a,...c)}part([e,t,n,r],i,a,o,s){let c=n-e,l=r-t,u=Math.max(0,Math.min(1,((i-e)*c+(a-t)*l)/(c*c+l*l)));if(Math.hypot(e+c*u-i,t+l*u-a)<e6)return[o,s];let d=Math.atan2(t-a,e-i),f=t6(Math.atan2(r-a,n-i)-d)/2,p=d+f,m=Math.abs(f);if(s<3){p=o+t6(p-o);let e=Math.max(o-s,p-m),t=Math.min(o+s,p+m);if(e>=t)return null;p=(e+t)/2,m=(t-e)/2}return[p,m]}},r6,i6,a6,o6,s6=new Map,c6={value:0},l6=c6;async function u6(e){r6=e,(a6=new Tm(e)).compileCubemapShader(),y3(e,`cut`),d6(),i6=await yv(`data/materials.json`)}function d6(){{let e=r6;for(let[t,n]of g3)v3(e,t,n)}let e=new xi;e.background=new yi(.12,.13,.16),o6=a6.fromScene(e,0,.1,10,{size:128}).texture}function f6(t,n,r,i){let a=t+(n?`s`:``),s=s6.get(a);if(!s){let i=new Uint8Array([200,200,200,255]),l=new Uint8Array([128,128,255,255]),u=new Uint8Array([255,200,0,255]),d=new rr;d.image={data:n?i:/_n$/.test(t)?l:u,width:1,height:1},d.isDataTexture=!0,d.flipY=!1,d.wrapS=d.wrapT=e,d.generateMipmaps=!1,d.minFilter=d.magFilter=o,d.colorSpace=n?ut:``,d.needsUpdate=!0,s={uses:0,ready:null,tex:d},s.ready=xv(`tex/${t}.webp`,r&&{imageOrientation:`flipY`}).then(e=>{if(s.dead)return e.close();d.dispose(),d.isDataTexture=!1,d.image=e,d.generateMipmaps=!0,d.minFilter=c,d.anisotropy=8,d.needsUpdate=!0}).catch(e=>console.warn(`texture`,e.message)).then(()=>{s.here=!0}),s6.set(a,s)}return s.uses++,i?.push(s.ready),s.tex}function p6(e){for(let t of e){let e=s6.get(t);e&&--e.uses<=0&&(e.dead=!0,e.tex.dispose(),e.tex.image?.close?.(),s6.delete(t))}}var m6=`
uniform vec3 uB0, uB1, uProbe;
vec3 roomRay(vec3 r, vec3 p){ if (uB1.x <= uB0.x) return r; vec3 a = (uB1 - p) / r, b = (uB0 - p) / r, m = max(a, b); float k = min(min(m.x, m.y), m.z); return k > 0. ? normalize(p + r * k - uProbe) : r; }`,h6=`
uniform sampler2DShadow uSunMap; uniform mat4 uSunM; uniform vec3 uSunC, uSunD; uniform float uSunOn, uSunK; // uSunK: rooms are brightened against the view, and the sun in them with everything else
float sunIn(vec3 P, vec3 n, float back){ float s = 1.; vec3 q = (uSunM * vec4(P + n * mix(.055, .018, clamp(dot(n, uSunD) * 2., 0., 1.)) + uSunD * back, 1.)).xyz; if (min(min(q.x, q.y), min(1. - q.x, 1. - q.y)) > 0.) { vec2 t = 1.2 / vec2(textureSize(uSunMap, 0)); s = (texture(uSunMap, q + vec3(t.x, t.y * .5, 0.)) + texture(uSunMap, q + vec3(-t.x * .5, t.y, 0.)) + texture(uSunMap, q - vec3(t.x, t.y * .5, 0.)) + texture(uSunMap, q - vec3(-t.x * .5, t.y, 0.))) * .25; } return s; }`,g6=/^(velvet|boucle|wool|linen|curtain|bedlinen)/,_6=/leather/,v6=/^(f_|s_|w_|tile_|lacquer|screen|porcelain|marble|lift)/,y6=/^(wall_|tile_)|_slab$/,b6=/^wall_(?!slat)/,x6={wall_clay:1.35,wall_lime:1.1,wall_earth:1.1,wall_sweep:1,wall_comb:.8},S6=`
float mott(vec3 p){ return .5 + .25 * sin(p.x * 2.3 + 1.7 * sin(p.z * 1.9 + p.y)) + .25 * sin(p.z * 2.9 + 1.3 * sin(p.x * 2.1 - p.y * 1.7)); }
vec3 folds(vec3 p){ vec3 q = p * 9. + 1.6 * sin(p.yzx * 6.3 + 1.2 * sin(p.zxy * 11.)); vec3 r = p.zxy * 21. + 1.4 * sin(p * 15.); return cos(q) * .65 + cos(r) * .35; }`,C6=e=>K[e].replace(`varying vec2 vLightMapUv`,`centroid varying vec2 vLightMapUv`),w6=e=>K[e].replace(/texture2D\( (map|normalMap), (\w+) \)/g,`texture2D( $1, $2, uLod )`);function T6(e,t,n,r,i,a,o,s){let c=i6[o]?.thin??.3,l=/curtain|sheer/.test(o)&&c>.05,u=/^rug_/.test(o),d=/^c_/.test(o),f=y6.test(o),p=g6.test(o),m=_6.test(o),h=/^velvet/.test(o),g=/^w_/.test(o),_=t===`vtx`&&(p||m||g),v=v6.test(o)&&e.roughness<.55,y=/^lift/.test(o),b=u&&(b3[o]??b3.rug_03),[x,S]=b?y3(r6,b[0]):[];return e.onBeforeCompile=C=>{Object.assign(C.uniforms,b?{uPile:{value:x},uRoot:{value:S},uWool:{value:new U(...b.slice(1))}}:{},{uB0:{value:n.min},uB1:{value:n.max},uProbe:{value:n.probe},uRange:r,uSunC:J.u.uSunC,uSunD:J.u.uSunD,uSunOn:J.u.uSunOn,uSunK:a,...i,...wy},l?{uThin:{value:c}}:{},s?{uGrain:{value:s.tex},uFine:{value:s.k},uBite:{value:s.bite}}:{},o===`mirror`?{...e3,uMirPx:wy.uPx}:{}),C.vertexShader=C.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;${t===`vtx`?`
attribute vec4 aL; attribute float aBent; centroid varying vec3 vL; centroid varying float vBent;`:``}`).replace(`#include <uv_pars_vertex>`,C6(`uv_pars_vertex`)).replace(`#include <project_vertex>`,`#include <project_vertex>
vWP = (modelMatrix * vec4(transformed, 1.)).xyz;${t===`vtx`?` vL = aL.rgb; vBent = aBent;`:``}`),C.fragmentShader=C.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; uniform float uRange, uLod;${l?` uniform float uThin;`:``}${u?x3:``}${t===`vtx`?` centroid varying vec3 vL; centroid varying float vBent;`:``}${m6}${h6}${S6}${Ey}${v?e2:``}${s?` uniform sampler2D uGrain; uniform float uFine, uBite;`:``}${o===`mirror`?n3:``}`).replace(`#include <opaque_fragment>`,`${o===`mirror`?`if (uMirOn > .5) outgoingLight = mirrorAt(vWP);`:``}
#include <opaque_fragment>`).replace(`#include <uv_pars_fragment>`,C6(`uv_pars_fragment`)).replace(`#include <map_fragment>`,`${u?`
        vec2 toRoot = comb(vWP); { mat2 dP = mat2(dFdx(vWP.xz), dFdy(vWP.xz)), dU = mat2(dFdx(vMapUv), dFdy(vMapUv)); float D = determinant(dP); diffuseColor *= textureGrad(map, vMapUv + (abs(D) > 1e-9 ? dU * inverse(dP) * toRoot : vec2(0.)), dU[0] * exp2(uLod), dU[1] * exp2(uLod)); }`:w6(`map_fragment`)}
 diffuseColor.rgb *= ${p?`.97 + .05`:`.95 + .09`} * mott(vWP * ${/^f_/.test(o)?`.8`:`1.7`});${u?` { vec3 Vd = normalize(vWP - cameraPosition); float turn = 6.2832 * mott(vWP * 1.4 + 2. * mott(vWP * .7)); diffuseColor.rgb *= deep * tuft.z * (1. + uWool.y * dot(vec2(cos(turn), sin(turn)), Vd.xz) + .6 * uWool.y * (mott(vWP * 3.1 + 2.) - .5)); }`:``}${_?` { float up = max(vBent, 0.), in_ = max(-vBent, 0.); ${m?`float m = mott(vWP * 2.3 + 1.2 * mott(vWP * 5.1)); diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(.38, .47, .15)) * vec3(1.42, 1.10, .86), .32 * up); diffuseColor.rgb *= 1. + .50 * up - .55 * in_ + .22 * (m - .5);`:g?`diffuseColor.rgb *= 1. + .28 * up - .30 * in_;`:`diffuseColor.rgb *= 1. + .10 * up - .30 * in_;`} }`:``}${h?` { vec3 Vd = normalize(vWP - cameraPosition); float turn = 6.2832 * mott(vWP * 3.1 + 2.4 * mott(vWP * 1.9)); diffuseColor.rgb *= 1. + .16 * dot(vec3(cos(turn), sin(turn) * .6, sin(turn)), Vd); float rim = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition))); diffuseColor.rgb += vec3(.040, .035, .032) * rim * rim; }`:``}${s?` vec2 speck = (texture2D(uGrain, vNormalMapUv * uFine).xy * 2. - 1.) * uBite; diffuseColor.rgb *= clamp(1. + .6 * (speck.x + speck.y), .7, 1.2);`:``}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
${v?` roughnessFactor *= .82 + .36 * mott(vWP * 1.3 + 4.);`:``}${m?` roughnessFactor *= .84 + .32 * mott(vWP * 3.7 + 1.);${_?` roughnessFactor *= 1. - .22 * max(vBent, 0.) + .25 * max(-vBent, 0.);`:``}`:``}${s?` roughnessFactor = clamp(roughnessFactor * (1.3 - .55 * dot(diffuseColor.rgb, vec3(.4, .4, .2))), .2, 1.);`:``}`).replace(`#include <normal_fragment_begin>`,p||m||e.side===2?K.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`dot(vNormal, vViewPosition) > 0. ? 1. : -1.`):`#include <normal_fragment_begin>`).replace(`#include <normal_fragment_maps>`,`${w6(`normal_fragment_maps`)}
${p||m?` { vec3 w = folds(vWP); normal = normalize(normal + (viewMatrix * vec4(w, 0.)).xyz * ${m?`.04`:`.025`}); }`:``}${s?` normal = normalize(normal + tbn[0] * speck.x - tbn[1] * speck.y);`:``}${u?` normal = normalize(normal + (viewMatrix * vec4(tuft.x, 0., tuft.y, 0.)).xyz * .7);`:``}`).replace(`#include <envmap_physical_pars_fragment>`,K.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = roomRay(transformDirectionByInverseViewMatrix( reflectVec, viewMatrix ), vWP); { vec2 h = floor(gl_FragCoord.xy); reflectVec += (fract(vec3(ign(h), ign(h + 17.), ign(h.yx + 5.)) + uTurn * vec3(.54970048, .81917251, .67104361)) - .5) * .021; }`)).replace(`#include <lights_fragment_maps>`,`
        ${t===`vtx`?`vec3 baked = vL * vL * uRange * PI;`:`vec4 lm = texture2D(lightMap, vLightMapUv); lm.a *= lm.a; vec3 baked = lm.rgb * lm.a * lm.a * uRange * PI;`}
        #ifdef USE_NORMALMAP
          { vec3 g = normalize(nonPerturbedNormal)${f?`, up = (viewMatrix * vec4(0., 1., 0., 0.)).xyz`:``}, l = normalize(${d?`g * .55 + (viewMatrix * vec4(.62, 0., .5, 0.)).xyz`:f?`g * .55 + up * .62 + cross(up, g) * .5`:`g + (viewMatrix * vec4(.25, .75, .2, 0.)).xyz`}); baked *= clamp(${d||f?`.05 + .95`:`.25 + .75`} * dot(normal, l) / max(dot(g, l), .25), ${f?`.3, 1.8`:`.4, 1.6`}); }
        #endif
        ${p?`{ float g = 1. - clamp(dot(geometryViewDir, normal), 0., 1.); baked *= ${h?`.74 + 1.25 * g * g`:`.92 + .55 * g * g * g`}; } `:``}${u?`{ float g = 1. - clamp(dot(geometryViewDir, nonPerturbedNormal), 0., 1.); baked *= (.96 + .34 * g * g * g) * (1. + .30 * tuft.x + .24 * tuft.y); } `:``}
        float shut = nook(vWP, normalize((vec4(nonPerturbedNormal, 0.) * viewMatrix).xyz));${t===`lit`?` shut = mix(1., shut, .68);`:``} baked *= mix(vec3(shut), vec3(1.), diffuseColor.rgb * (1. - shut) * .7); irradiance += baked;
        if (uSunOn > .5) {
          vec3 Nf = normalize((vec4(nonPerturbedNormal, 0.) * viewMatrix).xyz); float fl = dot(Nf, uSunD);
          if (fl > 0.) { float sh = sunIn(vWP, Nf, .004); if (sh > 0.) { IncidentLight sun; sun.color = uSunC * uSunK * PI * sh * smoothstep(0., .06, fl); sun.direction = normalize((viewMatrix * vec4(uSunD, 0.)).xyz); sun.visible = true; RE_Direct(sun, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); } }
          ${l?`else irradiance += uSunC * uSunK * PI * uThin * -fl * sunIn(vWP, Nf, .12);`:``}
        }
        float occ = clamp(dot(baked, vec3(.3,.5,.2)) * .9, .12, 1.);
        vec3 mirrored = getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * mix(occ, 1., ${v?`.62`:`.35`}) * (.35 + .65 * shut);
        ${v?`if (material.roughness < .7) { vec3 Vw = normalize(vWP - cameraPosition), Nf = normalize((vec4(nonPerturbedNormal, 0.) * viewMatrix).xyz), Nw = normalize((vec4(geometryNormal, 0.) * viewMatrix).xyz); vec3 Rw = reflect(Vw, normalize(mix(Nf, Nw, ${y?`.25`:`.6`})));${y?` float k = fract(ign(floor(gl_FragCoord.yx) + 23.) + uTurn * .61803399) * 2. - 1.; Rw = normalize(Rw + vec3(Nf.z, 0., -Nf.x) * k * abs(k) * .34); /* the brush lines spread what they mirror sideways */ if (dot(Rw, Nf) > .01) { vec4 s = screenRay(vWP + Nf * .012, Rw, material.roughness, .07, 0.); mirrored = mix(mirrored, s.rgb, s.a); } }`:` if (dot(Rw, Nf) > .01) { vec4 s = screenRay(vWP + Nf * .012, Rw, material.roughness, .07, step(.9, Nf.y)); mirrored = mix(mirrored, s.rgb, s.a); } }`}`:``}
        ${e.metalness>.5?`mirrored = mix(vec3(dot(mirrored, vec3(.35, .45, .2))) * vec3(1.03, 1., .95), mirrored, .45);`:``}
        radiance += mirrored;`)},e.customProgramCacheKey=()=>[`home`,t,p,m,l,d,f,!!s,v,y,u,h,_&&g,o===`mirror`,e.side,e.metalness>.5,/^f_/.test(o)].join(),e}function E6(e,t,n,r){let i=i6[e]??{color:[.5,.45,.4],rough:.7,metal:0},a=new vd({roughness:i.rough,metalness:i.metal,side:i.two||i.cut||g6.test(e)||_6.test(e)?2:0,envMap:n.env??o6,envMapIntensity:i.metal>.5?1.15:1});if(a.color.setRGB(...i.map?i.tint??[1,1,1]:i.color),i.map&&(a.map=r(i.map,!0,i.own)),i.nmap&&(a.normalMap=r(i.nmap,!1,i.own),a.normalScale.set(1,-1)),i.rep)for(let e of[a.map,a.normalMap])e.repeat.set(i.rep,i.rep);return i.orm&&(a.roughnessMap=a.metalnessMap=r(i.orm,!1,i.own)),i.cut&&(a.alphaTest=.45),g6.test(e)&&(a.envMapIntensity=.5,a.normalScale.multiplyScalar(1.7)),_6.test(e)&&a.normalScale.multiplyScalar(1.35),/^c_plaster/.test(e)&&a.normalScale.multiplyScalar(1.5),/^wall_(venetian|sweep|linen|lime)/.test(e)&&a.normalScale.multiplyScalar(1.3),T6(a,t,n.box,n[t===`vtx`?`vr`:`lr`],n.sun,n.sk,e,b6.test(e)&&{tex:r(`grain_n`,!1,i.own),k:i.s/.55,bite:x6[e]??.5}),n.mats.push(a),a}var eb=new Map;function tb(e){if(eb.has(e))return eb.get(e);let t,n=i6[e];return e===`glow_screen`?t=new cs({color:0xffffff}):e===`glow_shade`?t=new gd({side:2,uniforms:{uK:nb},vertexShader:`varying vec3 vN, vV; varying vec2 vU; void main(){ vU = vec2(uv.x, position.y); vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec3 vN, vV; varying vec2 vU; uniform float uK; void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float hot = 1.; gl_FragColor = vec4(mix(vec3(1.,.60,.31), vec3(1.,.79,.55), hot * f) * (.42 + .85 * f) * uK + vec3(.42,.40,.37) * (1. - uK), 1.); }`}):e===`glow_linen`?t=new gd({side:2,uniforms:{uK:nb},vertexShader:`varying vec3 vN, vV; varying vec2 vU; void main(){ vU = uv; vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec3 vN, vV; varying vec2 vU; uniform float uK; ${hy}
    void main(){ // a shade of woven linen: brightest level with the bulb, turned over twice along both edges, seen from inside it is white
      float d = dot(normalize(vN), normalize(vV)), f = abs(d), in_ = step(d, 0.), h = (vU.y - .48) / .50, hot = exp(-h * h), e = min(vU.y, 1. - vU.y), hem = 1. - smoothstep(.040, .046, e), s = (e - .048) / .005, seam = exp(-s * s);
      vec2 g = vec2(vU.x, vU.y * .26) / .0013, w = fwidth(g); float near = 1. - smoothstep(.35, 1.1, max(w.x, w.y)), slub = vn(vec2(vU.x * 26., vU.y * 210.)) * .6 + vn(vec2(vU.x * 420., vU.y * 9.)) * .4, cloth = (1. + .16 * (slub - .5) * (1. - smoothstep(.002, .012, fwidth(vU.y)))) * mix(1., .90 + .20 * (.5 + .5 * cos(g.x * 6.2832)) * (.5 + .5 * cos(g.y * 6.2832)), near);
      vec3 on = mix(vec3(1.,.58,.29), vec3(1.,.80,.56), clamp(hot * f + .12, 0., 1.)) * (.40 + .85 * f) * mix(.66, 1.06, hot) * (1. - .36 * hem) * (1. - .22 * seam), off = vec3(.42,.40,.37) * (.80 + .20 * f) * (1. - .10 * hem);
      on = mix(on, vec3(1.,.80,.57) * mix(.9, 1.7, hot), in_); gl_FragColor = vec4((on * uK + off * (1. - uK)) * cloth, 1.); }`}):(t=new cs({side:2}),t.userData.lit=n.color.map(e=>e*n.emit*.55),rb(t)),eb.set(e,t),t}var nb={value:1},rb=e=>{e.userData.lit&&e.color.setRGB(...e.userData.lit.map((e,t)=>e*J.glow+[.3,.29,.27][t]*(1-J.glow)))},ib=[`pane`,`guard`,`shower`,`reeded`,`ware`,`water`];function ab(e,t=`pane`){return new py({transparent:!0,depthWrite:!1,side:2,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,defines:{KIND:Math.max(0,ib.indexOf(t))},uniforms:{uEnv:{value:e.env??o6},uB0:{value:e.box.min},uB1:{value:e.box.max},uProbe:{value:e.box.probe},uTurn:wy.uTurn},vertexShader:`varying vec3 vWP, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vWP, vN; uniform samplerCube uEnv; uniform float uTurn; ${m6}${my}${hy}
      float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
      // the picture of the room has few points: every frame looks a little to the side of the last one, and on average the edges of a lamp in it turn smooth
      vec3 room(vec3 r, float lod, float calm){ vec3 q = roomRay(r, vWP); vec2 h = floor(gl_FragCoord.xy); q += (fract(vec3(ign(h), ign(h + 17.), ign(h.yx + 5.)) + uTurn * vec3(.54970048, .81917251, .67104361)) - .5) * .021 * exp2(lod); vec3 e = textureLod(uEnv, q, lod).rgb; return e / (1. + calm * max(e.r, max(e.g, e.b))); }
      float mirror(float c){ float F = .04 + .96 * pow(1. - c, 5.); return 2. * F / (1. + F); } // both faces of a sheet
      void main(){
        vec3 V = normalize(vWP - cameraPosition), n = normalize(vN); float c = dot(V, n); if (c > 0.) n = -n; c = min(abs(c), 1.); vec3 col; float a;
        #if KIND == 0
          bool inside = all(greaterThan(cameraPosition, uB0 - .2)) && all(lessThan(cameraPosition, uB1 + .2)); vec3 r = reflect(V, n); float F = mirror(c); vec3 e = inside ? room(r, 0., .7) : duskSky(vec3(r.x, abs(r.y), r.z)) * 1.35;
          col = e * min(F * .95, 1.) + vec3(.012,.016,.015) * uAmb1; a = .03 + F * .8;
        #elif KIND == 1
          float F = mirror(c); vec3 far = room(n, 5., .5); col = room(reflect(V, n), 0., .35) * min(F * 1.25, 1.) + far * vec3(.055,.085,.078); a = .10 + F * .85;
        #elif KIND == 2
          vec3 t = normalize(cross(vec3(0.,1.,0.), n)); vec2 p = vec2(dot(vWP, t), vWP.y); float F = mirror(c), haze = fbm(p * vec2(3.1, 1.3) + 7.) * smoothstep(2.1, .4, vWP.y - uB0.y); vec3 soft = room(n, 5., .4);
          col = room(reflect(V, n), 0., .25) * min(F * 1.8, 1.) + soft * vec3(.092,.142,.128) * (.75 + 1.1 * haze); a = .125 + .09 * haze + F * .85;
          vec2 g = p * 34., id = floor(g), f = fract(g) - .5; float h = h21(id), px = fwidth(g.x) + fwidth(g.y); // drops that dried on it
          if (h > .58 && px < .9) { vec2 o = (vec2(h21(id + 7.1), h21(id + 3.7)) - .5) * .5, q = (f - o) * vec2(1., .82) / (.07 + .2 * pow(h21(id + 1.3), 3.)); float d = length(q), on = smoothstep(1.05, .75, d) * smoothstep(.9, .35, px); if (on > 0.) { vec3 m = normalize(n + (t * q.x + vec3(0.,q.y,0.)) * .9); vec3 e = room(normalize(V - (t * q.x + vec3(0.,q.y,0.)) * .8), 0., .3) * .75 + room(reflect(V, m), 0., .2) * .25; col = mix(col, e, on * .6); a = mix(a, .75, on * .6); } }
        #elif KIND == 3
          vec3 t = normalize(cross(vec3(0.,1.,0.), n)); float q = dot(vWP, t) / .026, w = fwidth(q), f = fract(q) - .5, sharp = clamp(1.5 - w * 2.2, 0., 1.), s = f * 2. * sharp; vec3 m = normalize(n + t * s * .8); float cm = min(abs(dot(V, m)), 1.), F = mirror(cm), rib = smoothstep(.36, .5, abs(f)) * sharp;
          vec3 back = min(textureLod(uEnv, roomRay(normalize(V - t * s * .30), vWP), .5 + 1.5 * (1. - sharp)).rgb, vec3(6.)); col = back * vec3(.80,.86,.84) * (1. - .42 * rib) * .86 + room(reflect(V, m), .4, .3) * F * 1.2 + room(n, 5., .4) * .045; a = .90;
        #elif KIND == 4
          float e = 1. - c, F = .04 + .96 * pow(e, 5.), A = .014 + .9 * pow(e, 2.); vec3 d = normalize(mix(V, refract(V, n, .66), 1.15)); // at the rim one looks along the glass, and it shows another part of the room
          col = room(reflect(V, n), 0., .12) * min(F * 1.5, 1.) + room(d, 0., .3) * A * vec3(.74,.81,.80); a = min(1., F + A);
        #else
          float e = 1. - c, F = .02 + .98 * pow(e, 5.), A = .05 + .5 * pow(e, 1.8); vec3 d = normalize(mix(V, refract(V, n, .75), 1.3)); col = room(reflect(V, n), 0., .2) * F + room(d, 0., .3) * A * vec3(.88,.95,.97); a = min(1., F + A);
        #endif
        gl_FragColor = vec4(col, a);
      }`})}function ob({box:e,group:t},n,r){let i=e.probe,a=[],o=Math.min(2.4,(e.max.x-e.min.x)*.3),s=Math.min(2.4,(e.max.z-e.min.z)*.3);for(let e of[...t.children,...r.children]){let t=e.geometry.attributes.position.array,r=e.geometry.index.array,c=e.userData.full??r.length,l=e.scale.x/32767/3,{x:u,y:d,z:f}=e.position,p=3*Math.ceil(c/9e3);for(let e=0;e<c;e+=p){let c=r[e]*4,p=r[e+1]*4,m=r[e+2]*4,h=d+(t[c+1]+t[p+1]+t[m+1])*l;if(h<.95||h>3.2)continue;let g=u+(t[c]+t[p]+t[m])*l-i.x,_=f+(t[c+2]+t[p+2]+t[m+2])*l-i.z;Math.abs(g)<o+1.4&&Math.abs(_)<s+1.4&&a.push(g,h+n-i.y,_)}}let c=[-9];for(let e=-6;e<=6;e++)for(let t=-6;t<=6;t++){let n=e/6*o,r=t/6*s,i=1.96;for(let e=0;e<a.length;e+=3){let t=(a[e]-n)**2+a[e+1]**2+(a[e+2]-r)**2;t<i&&(i=t)}let l=Math.sqrt(i)-.12*Math.hypot(n,r);l>c[0]&&(c=[l,n,r])}i.x+=c[1],i.z+=c[2]}var sb=new gd({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,vertexShader:`invariant gl_Position; void main(){ vec4 mvPosition = vec4(position, 1.); mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition; }`,fragmentShader:`void main(){ gl_FragColor = vec4(1.); }`}),cb=new xi,lb={lit:`art_08 blacksteel c_plaster f_walnut w_walnut wall_venetian s_black_slab soil s_black wall_slat_walnut deck lacquer_white`,vtx:`art_02 blacksteel boucle curtain_linen_sand drink_whisky lacquer_white leaf leather_dark ph_chess_set_board ph_modern_arm_chair_01_legs rug_01 w_walnut lift_brass mirror concrete s_travertine s_black velvet_ochre`,glass:`pane ware water shower guard reeded`,emit:`glow_bulb glow_linen glow_shade`};function*ub(e){let{programs:t}=r6.info,n=t.length,r=new yo,i=new bo(new Int8Array([0,0,127,0,0,0,127,0,0,0,127,0]),4),a=()=>{let e=new nc(new Uint8Array([128,128,255,255]),1,1);return e.needsUpdate=!0,e},o=a();o.channel=1,r.setAttribute(`position`,new to(new Int16Array([0,0,0,0,9,0,0,0,0,9,0,0]),4,!0)),r.setAttribute(`normal`,new Co(i,3,0,!0)),r.setAttribute(`aBent`,new Co(i,1,3,!0)),r.setAttribute(`uv`,new to(new Float32Array(6),2)),r.setAttribute(`uv1`,new to(new Uint16Array(6),2,!0)),r.setAttribute(`aL`,new to(new Uint8Array(12),4,!0)),r.setIndex(new to(new Uint16Array([0,1,2]),1));let s=()=>new U,c={value:1},l={box:{min:s(),max:s(),probe:s()},mats:[],lr:c,vr:c,sk:c,sun:{uSunMap:{value:null},uSunM:{value:new lr}},env:null},u=[...T3(new Int16Array([0,0,0,0,9,9,9,0]),[0,0,0],1,{uT:c6,uK:nb,uDim:c}),new Es(r,sb)];for(let e in lb)for(let t of lb[e].split(` `)){let n=e===`emit`?tb(t):e===`glass`?ab(l,t):E6(t,e,l,a);e===`lit`&&(n.lightMap=o),u.push(new Es(r,n))}u.map(e=>e.material);for(let t of u)t.frustumCulled=!1,r6.compile(t,e,cb);for(let e of t.slice(n))db(e);yield 0;for(let n of u){let r;for(;(r=r6.properties.get(n.material).currentProgram)&&!r.isReady();)yield 1/0;if(r6.info.programs!==t)return;r6.render(n,e),yield 1}for(let{material:e}of u)e.isMeshStandardMaterial&&e.dispose();r.dispose()}var db=e=>{e.kept||(e.kept=!0,e.usedTimes++)},fb=null;function*pb(e,t){fb||(fb=new ep(.08,9e3,new wp(256,{type:g,colorSpace:z})),fb.coordinateSystem=r6.coordinateSystem,fb.updateCoordinateSystem());let n=t.clone();for(let t=0;t<6;t++)fb.position.copy(n),fb.updateMatrixWorld(),r6.setRenderTarget(fb.renderTarget,t),r6.clear(),r6.render(e,fb.children[t]),yield 4;return a6.fromCubemap(fb.renderTarget.texture)}var mb=class{constructor(e){this.ph=e,this.id=e.id,this.group=new fi,this.group.position.y=e.z,this.rooms={},this.texNames=[],this.state=`idle`,this.probes=[],this.lights={},this.time=null,this.soft=[],this.levels=[],this.sun={uSunMap:{value:null},uSunM:{value:new lr}}}load(e,t){return this.promise??=this._load(e,t)}async _load(e,t){this.state=`loading`;let{ph:n}=this,r=[],i=J.now,[a,o]=await Promise.all([Sv(`homes/${n.id}.shell.mesh`),Sv(`homes/${n.id}.rooms.mesh`,t=>e?.(.4*t)),this.fetchLight(i)]);if(this.dead)return;this.range=a.head.range,this.fill=a.head.fill??1,this.grid={...o.head.grid,data:new Uint8Array(o.buf,o.at+o.head.grid.o,o.head.grid.nx*o.head.grid.ny)};let s=[...n.rooms.map(e=>({id:e.id,r:e.r})),...n.terraces.map(e=>({id:e.id,out:1,r:e.parts.reduce((e,t)=>[Math.min(e[0],t.r[0]),Math.min(e[1],t.r[1]),Math.max(e[2],t.r[2]),Math.max(e[3],t.r[3])],[1e9,1e9,-1e9,-1e9]),first:e.parts[0].r}))];for(let e of s){let[t,r,i,a]=e.r,o=e.first??e.r,s=e.out?{min:new U(1,1,1),max:new U(0,0,0),probe:new U((o[0]+o[2])/2,n.z+1.5,-(o[1]+o[3])/2)}:{min:new U(t,n.z,-a),max:new U(i,n.z+n.ceiling,-r),probe:new U((t+i)/2,n.z+1.6,-(r+a)/2)},c=new fi;this.group.add(c),this.rooms[e.id]={id:e.id,box:s,mats:[],glass:[],lr:{value:1},vr:{value:1},sk:{value:1},out:!!e.out,sun:this.sun,group:c,env:null}}this.group.add(this.frame=new fi);let c=(e,t,n)=>(this.texNames.push(e+(t?`s`:``)),f6(e,t,n,r)),l=vv();for(let[e,t]of[[`lit`,a],[`etc`,o]])for(let r of t.head.groups){if(await l(),this.dead)return;let a=this.rooms[r.r],o=new yo,s=t.at,u=t.buf;if(r.m===`flame`){a.group.add(...T3(new Int16Array(u,s+r.p,r.n*4),r.c,r.s,{uT:c6,uK:nb,uDim:{value:1}}));continue}let d=new to(new Int16Array(u,s+r.p,r.n*4),4,!0);o.setAttribute(`position`,d);let f=new bo(new Int8Array(u,s+r.nm,r.n*4),4);o.setAttribute(`normal`,new Co(f,3,0,!0)),r.k===`vtx`&&o.setAttribute(`aBent`,new Co(f,1,3,!0));let p=new Uint16Array(u,s+r.u,r.n*2),m=new Float32Array(r.n*2);for(let e=0;e<r.n;e++)m[e*2]=r.uo[0]+p[e*2]/65535*r.uo[2],m[e*2+1]=r.uo[1]+p[e*2+1]/65535*r.uo[3];if(o.setAttribute(`uv`,new to(m,2)),e===`lit`)o.setAttribute(`uv1`,new to(new Uint16Array(u,s+r.x,r.n*2),2,!0));else if(r.k===`vtx`){let e=new to(new Uint8Array(r.n*4),4,!0);o.setAttribute(`aL`,e),this.soft.push(e)}let h=r.l?.at(-1),g=h?h[0]+h[1]:r.i;o.setIndex(new to(new(r.b===4?Uint32Array:Uint16Array)(u,s+r.f,g),1)),o.setDrawRange(0,r.i);let _=r.h.map(e=>e/r.s),v;o.boundingBox=new la(new U(-_[0],-_[1],-_[2]),new U(..._)),o.boundingSphere=new co(new U,Math.hypot(..._)),r.k===`emit`?v=tb(r.m):r.k===`glass`?(v=ab(a,r.m),a.glass.push(v)):v=E6(r.m,r.k,a,c),r.k===`lit`&&(v.lightMap=this.lights[i].tex);let y=new Es(o,v);y.position.set(...r.c),y.scale.setScalar(r.s),y.updateMatrix(),y.matrixAutoUpdate=!1,y.renderOrder=r.k===`glass`?3:0,y.name=r.m,r.k===`glass`?y.layers.set(1):r.k!==`emit`&&!v.alphaTest&&r.m!==`mirror`&&y.layers.enable(2),i6[r.m]?.cut&&v.map&&(y.userData.cast=_y(v.map,.45)),(r.m===`concrete`?this.frame:a.group).add(y),r.m===`mirror`&&(this.mirror=new p3(y,n.z,r6.getContext()),this.mirror.room=r.r),r.l&&(y.userData.full=r.i,this.levels.push({mesh:y,h:r.h,ranges:[[0,r.i,0],...r.l],level:0}))}this.sight=new n6(n),this.apply(i),t?.();let u=0;if(await Promise.all(r.map(t=>t.then(()=>e?.(.4+.6*++u/r.length)))),!this.dead)return this.state=`ready`,this}*prepare(e){let{programs:t}=r6.info,n=()=>r6.info.programs!==t,r=this.group.children.flatMap(e=>e.children),i=new Set(this.texNames),a=new Map,o=e=>(r6.initTexture(e),.5+e.image.width*e.image.height/2e5),s=()=>{for(let e of i){let t=s6.get(e);if(t?.here)return i.delete(e),o(t.tex)}return i.size?1/0:0};for(let n of r){let r=t.length;r6.compile(n,e,cb);let i=t.slice(r);i.length&&a.set(n,i),yield 0}let c=[...a.values()].flat();for(yield o(this.lights[this.time].tex);i.size;)yield s();for(;!n()&&c.some(e=>!e.isReady());)yield 1/0;if(n())return yield*this.prepare(e);for(let e of c)e.getUniforms(),e.getAttributes();c.length&&(yield 1/0);for(let t of r){if(n())return yield*this.prepare(e);t.frustumCulled=!1,r6.render(t,e),t.frustumCulled=!0,yield a.has(t)?6:.3}}fetchLight(e){return this.lights[e]??=(this.lights[e]={},Promise.all([Sv(`homes/${this.id}.${e}.light`),xv(`homes/${this.id}.${e}.webp`)]).then(([t,n])=>this.dead?n.close():this.lights[e]={tex:hb(n,``),soft:t},t=>{throw delete this.lights[e],t}))}apply(e){let t=this.lights[e];if(!t?.tex)return!1;this.time=e,this.turn=(this.turn??0)+1;for(let n of Object.values(this.rooms)){let r=n.out?1:e===`morning`?J.fill*this.fill:J.fill;n.lr.value=this.range[e]*r,n.vr.value=t.soft.head.range*r,n.sk.value=n.out?1:r*J.sunIn}this.soft.forEach((e,n)=>{e.array.set(new Uint8Array(t.soft.buf,t.soft.at+t.soft.head.at[n],e.array.length)),e.needsUpdate=!0});for(let e of Object.values(this.rooms))for(let n of e.mats)n.lightMap&&=t.tex;return this.probes=Object.keys(this.rooms),!0}show(e){for(let t of Object.values(this.rooms))t.group.visible=!e||t.out||e.has(t.id)}look({x:e,y:t,z:n,yaw:r,pitch:i},a,o){let{ph:s}=this,c=Math.cos(i)-o*Math.abs(Math.sin(i)),l=s.plate,u=e>l[0]&&e<l[2]&&t>l[1]&&t<l[3]&&(n<s.z-.1||n>s.z+s.ceiling);u&&(this.sight.open=null),this.show(u?null:this.sight.from(e,t,r,c>.05?Math.atan(a/c)+.03:9))}detail(e,t){let n=this.group.position,r=e&&e.x-n.x,i=e&&e.y-n.y,a=e&&e.z-n.z;for(let n=0;n<this.levels.length;n++){let o=this.levels[n],{mesh:s,h:c,ranges:l,level:u}=o,d=0;if(e){let e=s.position,n=Math.max(0,Math.abs(r-e.x)-c[0]),o=Math.max(0,Math.abs(i-e.y)-c[1]),f=Math.max(0,Math.abs(a-e.z)-c[2]),p=(n*n+o*o+f*f)*t*t;for(let e=l.length-1;e>0;e--){let t=l[e][2];if(e>u?t*t<p*.85*.85:t*t<=p){d=e;break}}}d!==u&&(s.geometry.setDrawRange(l[d][0],l[d][1]),o.level=d)}}shadow(e,t){this.detail(),this.shaded=!0,this.show(null);let{ph:n}=this,[r,i,a,o]=[n.plate,...n.terraces.flatMap(e=>e.parts.map(e=>e.r))].reduce((e,t)=>[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]),s=this.group.visible;this.group.visible=!0;let c=(this.sunMap??=new by(2048,2048)).take(e,t,xy(r-.2,i-.2,n.z-.1,a+.2,o+.2,n.z+n.ceiling+.2),90);this.group.visible=s,this.sun.uSunMap.value=c.map,this.sun.uSunM.value.copy(c.matrix)}*capture(e,t){let n=this.rooms[t],{turn:r}=this;if(!n||!this.probes.includes(t))return;!n.out&&!n.placed&&(ob(n,this.ph.z,this.frame),n.placed=!0,yield 8);let i=pb(e,n.box.probe),a;do{this.show(null);let e=this.group.visible;if(this.group.visible=!0,this.detail(n.box.probe,.006),a=i.next(),this.group.visible=e,a.done||(yield a.value),this.dead||this.turn!==r)return}while(!a.done);n.target?.dispose(),n.target=a.value,n.env=n.target.texture;for(let e of n.mats)e.envMap=n.env;for(let e of n.glass)e.uniforms.uEnv.value=n.env;this.probes.splice(this.probes.indexOf(t),1)}dispose(){for(let e of r6.info.programs)db(e);this.dead=!0,this.group.removeFromParent(),this.group.traverse(e=>e.geometry?.dispose());for(let e of Object.values(this.rooms))e.mats.forEach(e=>e.dispose()),e.glass.forEach(e=>e.dispose()),e.target?.dispose();for(let e of Object.values(this.lights))e.tex?.dispose();this.sunMap?.dispose(),p6(this.texNames),this.texNames=[]}};function hb(e,t=ut){let n=new rr(e);return n.flipY=!1,n.channel=1,n.colorSpace=t,n.generateMipmaps=!1,n.minFilter=n.magFilter=o,n.needsUpdate=!0,n}var gb={value:.001},_b=e=>new gd({side:2,uniforms:{uK:e,uOn:nb,uPx:gb},vertexShader:`attribute vec4 aC; uniform float uPx; centroid varying vec3 vC; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); float r = max(aC.w, length(p.xyz) * uPx * .5); vec3 n = normalMatrix * normal; p.xyz += n / max(length(n), 1e-4) * (r - aC.w); vC = aC.rgb * aC.w / r; gl_Position = projectionMatrix * p; }`,fragmentShader:`centroid varying vec3 vC; uniform float uK, uOn; void main(){ gl_FragColor = vec4(mix(vec3(.30, .29, .27), vC, uOn) * uK, 1.); }`});async function vb(e){let t={},n=n=>t[n]??=xv(`homes/${e.id}.${n}.small.webp`).then(e=>t[n]=hb(e),e=>{throw delete t[n],e}),[r]=await Promise.all([Sv(`homes/${e.id}.shell.mesh`),n(J.now)]),i=new fi;i.position.y=e.z;let a=r.head.groups,o=a.reduce((e,t)=>e+t.n,0),s=a.reduce((e,t)=>e+t.i,0),c=new Float32Array(o*3),l=new Uint16Array(o*2),u=new Float32Array(o*3),d=new Uint32Array(s),f=0,p=0;for(let e of a){let t=new Int16Array(r.buf,r.at+e.p,e.n*4),n=new Uint16Array(r.buf,r.at+e.x,e.n*2),i=new(e.b===4?Uint32Array:Uint16Array)(r.buf,r.at+e.f,e.i),a=i6[e.m]?.far??[.5,.5,.5];for(let n=0;n<e.n;n++)for(let r=0;r<3;r++)c[(f+n)*3+r]=e.c[r]+t[n*4+r]/32767*e.s,u[(f+n)*3+r]=a[r];l.set(n,f*2);for(let t=0;t<e.i;t++)d[p++]=i[t]+f;f+=e.n}let m=new yo;m.setAttribute(`position`,new to(c,3)),m.setAttribute(`uv1`,new to(l,2,!0)),m.setAttribute(`color`,new to(u,3)),m.setIndex(new to(d,1));let h={value:1},g={value:null},_={value:1},v={value:1},y;i.add(new Es(m,new gd({uniforms:{uL:g,uR:_,uK:h},vertexShader:`attribute vec2 uv1; attribute vec3 color; centroid varying vec2 vU; centroid varying vec3 vC; void main(){ vU = uv1; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D uL; uniform float uR, uK; centroid varying vec2 vU; centroid varying vec3 vC; void main(){ gl_FragColor = vec4(texture2D(uL, vU).rgb * uR * vC * uK, 1.); }`})));let b=r.head.far;if(b){let e=new yo;e.setAttribute(`position`,new to(new Int16Array(r.buf,r.at+b.p,b.n*4),4,!0)),y=new to(new Uint8Array(b.n*4),4,!0),e.setAttribute(`aL`,y),e.setIndex(new to(new Uint16Array(r.buf,r.at+b.f,b.i),1));let t=new Es(e,new gd({side:2,uniforms:{uK:h,uF:v},vertexShader:`attribute vec4 aL; centroid varying vec3 vC; void main(){ vC = aL.rgb * aL.rgb; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`centroid varying vec3 vC; uniform float uK, uF; void main(){ gl_FragColor = vec4(vC * uK * uF, 1.); }`}));t.position.set(...b.c),t.scale.setScalar(b.s),i.add(t)}let{glow:x,fire:S}=r.head,C=(e,t)=>{let n=new yo;n.setAttribute(`position`,new to(new Int16Array(r.buf,r.at+e.p,e.n*4),4,!0)),n.setIndex(new to(new Uint16Array(r.buf,r.at+e.f,e.i),1));let a=new Es(n,t);return a.position.set(...e.c),a.scale.setScalar(e.s),i.add(a),a};if(x){let{geometry:e}=C(x,_b(h)),t=e.attributes.position.array,n=new Float32Array(x.n*4),r=[[...i6.glow_warm.color.map(e=>e*i6.glow_warm.emit*.55),.015],[.98,.72,.47,.12],[.78,.55,.34,.15]];for(let e=0;e<x.n;e++)n.set(r[t[e*4+3]],e*4);e.setAttribute(`aC`,new to(n,4)),e.computeVertexNormals()}S&&i.add(...T3(new Int16Array(r.buf,r.at+S.p,S.n*4),S.c,S.s,{uT:c6,uK:nb,uDim:h}));let w=e=>{t[e]?.isTexture&&(g.value=t[e],_.value=r.head.farRange[e],b&&(y.array.set(new Uint8Array(r.buf,r.at+b[`l_`+e],b.n*4)),y.needsUpdate=!0,v.value=b.range[e]))};return w(J.now),{group:i,lift:h,fetch:n,apply:w}}var yb=1.58,bb=e=>Math.atan2(Math.sin(e),Math.cos(e)),xb=(e,t)=>bb(t-e),Sb=class{constructor(e,t,n){this.ph=e,Object.assign(this,{gx:t.x,gy:t.y,nx:t.nx,ny:t.ny,c:t.cell,d:t.data}),this.labels=n;let{nx:r,ny:i,d:a}=this,o=this.D=new Float32Array(r*i);for(let e=0;e<o.length;e++)o[e]=(a[e]&3)==1?99:0;let s=(e,t,n,a,s)=>{let c=e+n,l=t+a,u=t*r+e,d=c<0||l<0||c>=r||l>=i?0:o[l*r+c];d+s<o[u]&&(o[u]=d+s)};for(let e=0;e<i;e++)for(let t=0;t<r;t++)s(t,e,-1,0,1),s(t,e,0,-1,1),s(t,e,-1,-1,1.414),s(t,e,1,-1,1.414);for(let e=i-1;e>=0;e--)for(let t=r-1;t>=0;t--)s(t,e,1,0,1),s(t,e,0,1,1),s(t,e,1,1,1.414),s(t,e,-1,1,1.414);this.spots={}}cell(e,t){return[Math.floor((e-this.gx)/this.c),Math.floor((t-this.gy)/this.c)]}at(e,t){let n=Math.floor((e-this.gx)/this.c),r=Math.floor((t-this.gy)/this.c);return n<0||r<0||n>=this.nx||r>=this.ny?0:this.d[r*this.nx+n]}clear(e,t){let[n,r]=this.cell(e,t);return n<0||r<0||n>=this.nx||r>=this.ny?0:this.D[r*this.nx+n]*this.c}space(e,t){for(let n of this.ph.rooms)if(e>=n.r[0]&&e<=n.r[2]&&t>=n.r[1]&&t<=n.r[3])return n;for(let n of this.ph.terraces)for(let{r}of n.parts)if(e>=r[0]&&e<=r[2]&&t>=r[1]&&t<=r[3])return n;return null}spot(e){if(!this.spots[e])for(let t of this.look(e));return this.spots[e]}*look(e){let t=this.ph.terraces.find(t=>t.id===e);this.spots[e]??=t?yield*this._terrace(t):yield*this._room(this.ph.rooms.find(t=>t.id===e)??this.ph.rooms[0])}*_room(e){let[t,n,r,i]=e.r,a=(e,a)=>e>t&&e<r&&a>n&&a<i,o=this.ph.plate,s={great:.62,dining:.6,kitchen:.3,eatin:.4,study:.5,library:.5,music:.5,primary:.5,bed:.45,bath:.42,foyer:.12,hall:.2}[e.type]??.5,c=null;for(let l of[.45,.3,.18]){for(let u=t+.4;u<r-.3;u+=.3,yield 0)for(let d=n+.4;d<i-.3;d+=.3)if(!(this.clear(u,d)<l))for(let l=0;l<24;l++){let f=l/24*Math.PI*2,p=0,m=0;for(let e=-5;e<=5;e++){let t=f+e*.13,n=Math.cos(t)*.15,r=Math.sin(t)*.15,i=u,s=d,c=0,l=0,h=0,g=0;for(;c<80;){i+=n,s+=r,c++;let e=this.at(i,s);if(e&4)break;if(i<o[0]||i>o[2]||s<o[1]||s>o[3]){g=1;break}a(i,s)&&(l++,e&2&&c>9&&h++)}let _=1.2-Math.abs(e)*.06;m+=g,p+=_*(Math.min(l,62)*.05+Math.min(h,24)*.07),c<8&&!g?p-=3.2:c<14&&!g&&(p-=1.4),Math.abs(e)<4&&h&&c>9&&this.at(u+n*7,d+r*7)&2&&(p-=.5)}if(p-=Math.abs(m/11-s)*13,e.type===`hall`){let e=Math.cos(f),a=Math.sin(f),o=r-t>i-n;p+=(o?e>0?r-u:u-t:a>0?i-d:d-n)*1.6-7*Math.abs(o?a:e)}(!c||p>c.s)&&(c={s:p,x:u,y:d,yaw:f,pitch:-.055})}if(c)break}return c??{x:(t+r)/2,y:(n+i)/2,yaw:0,pitch:0}}*_terrace(e){let{side:t}=e.parts[0],n={S:-Math.PI/2,N:Math.PI/2,E:0,W:Math.PI}[t],r=this.ph.plate,i=(e,t)=>e>r[0]&&e<r[2]&&t>r[1]&&t<r[3],a=this.labels.map(([e,t,n,r])=>({name:e,a:Math.atan2(n,t),w:(r+60)/(Math.hypot(t,n)+700)})),o=null;for(let{r:t}of e.parts)for(let e=t[0]+.4;e<t[2]-.3;e+=.3,yield 0)for(let r=t[1]+.4;r<t[3]-.3;r+=.3){let t=this.clear(e,r);if(!(t<.3))for(let s=-5;s<=5;s++){let c=n+s*.22,l=0,u=0,d=0;for(let t=-5;t<=5;t++){let n=c+t*.13,a=Math.cos(n)*.15,o=Math.sin(n)*.15,s=e,f=r,p=0,m=0,h=0;for(;p<60;){s+=a,f+=o,p++;let e=this.at(s,f);if(p<14&&!h&&i(s,f)&&(h=1,d++),e&4){p<12&&d++;break}if(!(e&1)){i(s,f)||l++;break}e&2&&!i(s,f)&&(p<7?d+=.25:m++)}u+=Math.min(m,12)}for(let t of[-.92,-.79,.79,.92])for(let n=1;n<14;n++)if(i(e+Math.cos(c+t)*.15*n,r+Math.sin(c+t)*.15*n)){d+=.8;break}let f=null;for(let e of a){let t=Math.abs(xb(c,e.a)),n=e.w*(1.1-t*1.6);t<.45&&(!f||n>f.w)&&(f={name:e.name,w:n})}let p=Math.min(u,60)*.075-Math.abs(l/11-.74)*9-d*.7+Math.min(t,.7)+(f?f.w*4.5:0)-Math.abs(s)*.09;(!o||p>o.s)&&(o={s:p,x:e,y:r,yaw:c,pitch:-.1,see:f?.name})}}let s=e.parts[0].r;return o??{x:(s[0]+s[2])/2,y:(s[1]+s[3])/2,yaw:n,pitch:-.1}}door(e){let{at:t,side:n}=e.door,r=this.ph.plate,i=1.5;return{S:[[t,r[1]-i],[t,r[1]+i],-Math.PI/2],N:[[t,r[3]+i],[t,r[3]-i],Math.PI/2],W:[[r[0]-i,t],[r[0]+i,t],Math.PI],E:[[r[2]+i,t],[r[2]-i,t],0]}[n]}nearest(e,t,n=.2){let r=null,[i,a]=this.cell(e,t);for(let e=0;e<40;e++){for(let t=a-e;t<=a+e;t++)for(let o=i-e;o<=i+e;o++)if(!(Math.max(Math.abs(o-i),Math.abs(t-a))!==e||o<0||t<0||o>=this.nx||t>=this.ny)&&this.D[t*this.nx+o]*this.c>=n){let e=Math.hypot(o-i,t-a);(!r||e<r[2])&&(r=[o,t,e])}if(r)return r}return null}path(e,t,n,r){let{nx:i,ny:a,D:o,c:s}=this,c=this.nearest(e,t),l=this.nearest(n,r);if(!c||!l)return null;let u=i*a,d=new Float32Array(u).fill(1e9),f=new Int32Array(u).fill(-1),p=l[1]*i+l[0],m=c[1]*i+c[0],h=[[0,m]];d[m]=0;let g=(e,t)=>{let n=h.push([e,t])-1;for(;n;){let e=n-1>>1;if(h[e][0]<=h[n][0])break;[h[e],h[n]]=[h[n],h[e]],n=e}},_=()=>{let e=h[0],t=h.pop();if(h.length){h[0]=t;let e=0;for(;;){let t=e;for(let n of[2*e+1,2*e+2])n<h.length&&h[n][0]<h[t][0]&&(t=n);if(t===e)break;[h[t],h[e]]=[h[e],h[t]],e=t}}return e};for(;h.length;){let[,e]=_();if(e===p)break;let t=e%i,n=e/i|0;for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++){if(!c&&!r)continue;let u=t+c,p=n+r;if(u<0||p<0||u>=i||p>=a)continue;let m=p*i+u,h=o[m]*s;if(h<.17)continue;let _=d[e]+(c&&r?1.414:1)*(1+(h<.75?(.75-h)*5:0));_<d[m]-1e-4&&(d[m]=_,f[m]=e,g(_+Math.hypot(u-l[0],p-l[1]),m))}}if(f[p]<0&&p!==m)return null;let v=[];for(let e=p;e>=0;e=f[e])v.push([this.gx+(e%i+.5)*s,this.gy+((e/i|0)+.5)*s]);v.reverse(),v[0]=[e,t];let y=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=Math.ceil(n/.1),i=Math.min(.38,this.clear(...e),this.clear(...t));for(let n=1;n<r;n++)if(this.clear(e[0]+(t[0]-e[0])*n/r,e[1]+(t[1]-e[1])*n/r)<Math.max(.16,i-.06))return!1;return!0},b=[v[0]],x=0;for(;x<v.length-1;){let e=Math.min(v.length-1,x+60);for(;e>x+1&&!y(v[x],v[e]);)e--;b.push(v[e]),x=e}return Math.hypot(b.at(-1)[0]-n,b.at(-1)[1]-r)<.5&&(b[b.length-1]=[n,r]),b}open(e,t){let n=Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1])/.07);for(let r=0;r<=n;r++)if(this.clear(e[0]+(t[0]-e[0])*r/(n||1),e[1]+(t[1]-e[1])*r/(n||1))<.16)return!1;return!0}roomy(e,t){if(!this.area){let{nx:e,ny:t,D:n}=this,r=new Int32Array(e*t),i=[0];for(let a=0;a<e*t;a++){if(r[a]||n[a]<=0)continue;let o=i.length,s=[a];r[a]=o;let c=0;for(;s.length;){let i=s.pop(),a=i%e;c++;for(let[c,l]of[[i-1,a>0],[i+1,a<e-1],[i-e,i>=e],[i+e,i<e*(t-1)]])l&&!r[c]&&n[c]>0&&(r[c]=o,s.push(c))}i.push(c*this.c*this.c)}this.area=r.map(e=>+(i[e]>=1))}let[n,r]=this.cell(e,t);return n>=0&&r>=0&&n<this.nx&&r<this.ny&&this.area[r*this.nx+n]===1}exit(e,t){for(let n=.1;n<=3;n+=.1)for(let r=0,i=Math.ceil(n*40);r<i;r++){let a=r/i*2*Math.PI,o=e+Math.cos(a)*n,s=t+Math.sin(a)*n;if(this.clear(o,s)>.1&&this.roomy(o,s))return[o,s]}return null}step(e,t,n,r,i=.24){let a=this.clear(e,t);if(this.roomy(e,t))this.way=null;else{let i=this.way,a=i&&i.x===e&&i.y===t?i.to:this.exit(e,t);if(!a)return[e,t];let o=Math.hypot(a[0]-e,a[1]-t),s=Math.min(1,Math.hypot(n,r)/o);return this.way={to:a,x:e+(a[0]-e)*s,y:t+(a[1]-t)*s},[this.way.x,this.way.y]}let o=(e,t)=>this.clear(e,t)>=Math.min(i,a);return o(e+n,t+r)?[e+n,t+r]:o(e+n,t)?[e+n,t]:o(e,t+r)?[e,t+r]:[e,t]}},Cb=class{constructor(e,{vmax:t=3.4,from:n,aim:r,look:i=1.6,accel:a=.75,slow:o=.62,v0:s=1.1,hold:c,free:l}={}){this.raw=e;let u=e.filter((t,n)=>!n||Math.hypot(t[0]-e[n-1][0],t[1]-e[n-1][1],t[2]-e[n-1][2])>.02);u.length<2&&(u=[u[0],[u[0][0]+.001,u[0][1],u[0][2]]]);for(let e=0;e<4;e++){let e=[u[0]],t=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n);for(let n=1;n<u.length-1;n++){let r=t(u[n],u[n-1],.25),i=t(u[n],u[n+1],.25);!l||l(r,i)?e.push(r,i):e.push(u[n])}e.push(u.at(-1)),u=e}this.p=u,this.s=[0];for(let e=1;e<u.length;e++)this.s.push(this.s[e-1]+Math.hypot(...u[e].map((t,n)=>t-u[e-1][n])));this.len=this.s.at(-1);let d=Math.max(40,Math.min(1200,Math.ceil(this.len/.05)));this.t=[0];let f=typeof t==`function`?t:()=>t;for(let e=1;e<=d;e++){let t=this.len*(e-.5)/d,n=Math.min(f(t,this.len),s+a*t,s*.7+o*(this.len-t));this.t.push(this.t[e-1]+this.len/d/Math.max(.25,n))}this.n=d,this.dur=this.t.at(-1),this.time=0,this.from=n,this.aim=r,this.look=i,this.hold=c}point(e){e=Math.max(0,Math.min(this.len,e));let t=0,n=this.s.length-1;for(;n-t>1;){let r=t+n>>1;this.s[r]<=e?t=r:n=r}let r=(e-this.s[t])/Math.max(1e-6,this.s[n]-this.s[t]);return this.p[t].map((e,t)=>e+(this.p[n][t]-e)*r)}advance(e){this.time=Math.min(this.dur,this.time+e);let t=0,n=this.n;for(;n-t>1;){let e=t+n>>1;this.t[e]<=this.time?t=e:n=e}let r=this.len*(t+(this.time-this.t[t])/Math.max(1e-6,this.t[n]-this.t[t]))/this.n,i=this.point(r),a=this.dur>0?this.time/this.dur:1,o=this.point(r+this.look).map((e,t)=>e-i[t]),s=Math.hypot(o[0],o[1]),c=typeof this.aim==`function`?this.aim(i,a):this.aim,l=s>.05&&!this.hold?Math.atan2(o[1],o[0]):c.yaw,u=this.hold?c.pitch:Math.atan2(o[2],Math.max(s,.05))*.55,d=wb(1-(this.dur-this.time)/Math.min(this.dur*.62,2.6));if(l+=xb(l,c.yaw)*d,u+=(c.pitch-u)*d,this.from){let e=1-wb(this.time/Math.min(this.dur*.45,1.3));l+=xb(l,this.from.yaw)*e,u+=(this.from.pitch-u)*e}return{pos:i,yaw:l,pitch:u,done:this.time>=this.dur,k:a}}},wb=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),Tb=`http://www.w3.org/2000/svg`,Eb=(e,t={},n=[])=>{let r=document.createElementNS(Tb,e);for(let e in t)t[e]!=null&&r.setAttribute(e,t[e]);return r.append(...n),r},e8=.3,t8=.62,n8=1.15,r8={"Kitchen and dining":`Kitchen, dining`,"Primary bedroom":`Primary bed`,"Primary bath":`Bath`,"Wraparound terrace":`Terrace`,"Dining room":`Dining`},i8=class{constructor(e,t){this.host=e,this.onGo=t,this.svg=Eb(`svg`,{class:`plan`,role:`group`}),e.append(this.svg),this.cache={}}async show(e,t=!0){this.ph=e,this.feet=null,this.marker=null,this.svg.setAttribute(`aria-label`,`Floor plan of ${e.id}`);let n=await(this.cache[e.id]??=yv(`homes/${e.id}.plan.json`).catch(()=>[]));this.ph===e&&(this.feet=n,this.draw(t))}p(e,t,n=0){return[this.ox+(e-this.cx)*this.k+(t-this.cy)*e8*this.k,this.oy-(t-this.cy)*t8*this.k-n*this.k*.62]}inv(e,t){let n=(this.oy-t)/(t8*this.k);return[this.cx+(e-this.ox)/this.k-n*e8,this.cy+n]}draw(e){let{ph:t}=this;if(!t)return;let n=this.host.clientWidth,r=this.host.clientHeight;if(n<40||r<40)return;let i=[t.plate,...t.terraces.flatMap(e=>e.parts.map(e=>e.r))],a=Math.min(...i.map(e=>e[0])),o=Math.min(...i.map(e=>e[1])),s=Math.max(...i.map(e=>e[2])),c=Math.max(...i.map(e=>e[3]));this.cx=(a+s)/2,this.cy=(o+c)/2;let l=s-a,u=c-o;this.k=Math.min((n-28)/(l+u*e8),(r-26)/(u*t8+n8*.62)),this.ox=n/2,this.oy=r/2+n8*.62*this.k/2;let d=(e,t=!0)=>`M`+e.map(e=>e.map(e=>e.toFixed(1)).join(` `)).join(`L`)+(t?`Z`:``),f=(e,t=0)=>[this.p(e[0],e[1],t),this.p(e[2],e[1],t),this.p(e[2],e[3],t),this.p(e[0],e[3],t)];this.svg.setAttribute(`viewBox`,`0 0 ${n} ${r}`),this.svg.replaceChildren(),this.svg.classList.remove(`drawing`);let p=Eb(`g`),m=Eb(`g`,{class:`feet`}),h=Eb(`g`,{class:`walls`}),g=Eb(`g`,{class:`names`});this.hit={};let _=(e,t,r,i)=>{let a=Eb(`g`,{class:`space `+i,tabindex:0,role:`button`,"aria-label":`Go to the ${t.toLowerCase()}`,"data-id":e},[Eb(`path`,{d:r})]);a.addEventListener(`click`,t=>{let r=this.svg.getBoundingClientRect(),i=n/r.width;this.onGo(e,t.detail?this.inv((t.clientX-r.left)*i,(t.clientY-r.top)*i):null)}),a.addEventListener(`keydown`,t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.onGo(e))}),p.append(a),this.hit[e]=a};for(let e of t.terraces)_(e.id,e.name,e.parts.map(e=>d(f(e.r))).join(``),`out`);for(let e of t.rooms)_(e.id,e.name,d(f(e.r)),`in`);p.append(Eb(`path`,{d:d(f(t.core)),class:`core`}));let[v,y,b,x]=f(t.core);p.append(Eb(`path`,{d:d([v,b],!1)+d([y,x],!1),class:`corex`}));for(let[,e,,t]of this.feet??[])m.append(Eb(`path`,{d:d(t.map(([e,t])=>this.p(e,t))),class:e}));let S=[],C=(e,t,n,r,i)=>{Math.hypot(n-e,r-t)>.05&&S.push({a:[e,t],b:[n,r],cls:i,d:Math.max(t,r)})},w=new Set,T=t.doors.map(e=>dv(t,e)),E=t.terraces;for(let e of[...t.rooms.map(e=>e.r),t.core])for(let[n,r,i,a]of[[`x`,e[0],e[1],e[3]],[`x`,e[2],e[1],e[3]],[`y`,e[1],e[0],e[2]],[`y`,e[3],e[0],e[2]]]){let e=n===`x`?r===t.plate[0]||r===t.plate[2]:r===t.plate[1]||r===t.plate[3],o=e&&t.party&&r==={E:t.plate[2],W:t.plate[0]}[t.party]&&n===`x`,s=(e?E.filter(e=>({W:t.plate[0],E:t.plate[2],S:t.plate[1],N:t.plate[3]})[e.door.side]===r&&`EW`.includes(e.door.side)===(n===`x`)).map(e=>({lo:e.door.at-e.door.width/2,hi:e.door.at+e.door.width/2})):T.filter(e=>e.axis===n&&Math.abs(e.at-r)<.01)).filter(e=>e.hi>i&&e.lo<a).sort((e,t)=>e.lo-t.lo),c=i,l=(t,i)=>{if(i-t<.05)return;let a=[n,r.toFixed(2),t.toFixed(2),i.toFixed(2)].join();w.has(a)||(w.add(a),n===`x`?C(r,t,r,i,e&&!o?`glass`:`wall`):C(t,r,i,r,e&&!o?`glass`:`wall`))};for(let e of s)l(c,Math.max(i,e.lo)),c=Math.min(a,e.hi);l(c,a)}S.sort((e,t)=>t.d-e.d),S.forEach((e,t)=>{let n=e.cls===`glass`?n8*.86:n8,r=[this.p(...e.a),this.p(...e.b),this.p(...e.b,n),this.p(...e.a,n)];h.append(Eb(`path`,{d:d(r),class:e.cls}),Eb(`path`,{d:d([r[3],r[2]],!1),class:e.cls+` top`,pathLength:1,style:`--i:${t}`}))});let D=(e,t)=>{let n=(e[2]-e[0])*this.k-8,r=t,i=e=>e.length*5.9;i(r)>n&&(r=r8[t]??t.replace(` bedroom`,` bed`));let[a,o]=this.p((e[0]+e[2])/2,(e[1]+e[3])/2,.3),s=(e[3]-e[1])*t8*this.k;if(s<13)return;let c=[r];if(i(r)>n&&(c=r.split(` `),Math.max(...c.map(i))>n+6||s<13*c.length))return;let l=Eb(`text`,{x:a,y:o+4-(c.length-1)*6.5});c.forEach((e,t)=>{let n=Eb(`tspan`,{x:a,dy:t?13:0});n.textContent=e,l.append(n)}),g.append(l)};for(let e of t.rooms)D(e.r,e.name);for(let e of E)D(e.parts[0].r,e.name);let[O,k]=[n-26,r-20],A=[e8*20,-21.08],j=Eb(`g`,{class:`north`},[Eb(`path`,{d:`M${O} ${k}l${A[0]} ${A[1]}m-4 5l4 -5l3 6`}),Eb(`text`,{x:O+A[0]+1,y:k+A[1]-5})]);j.lastChild.textContent=`N`,this.cone=Eb(`path`,{class:`cone`}),this.dot=Eb(`circle`,{class:`dot`,r:4.5}),this.svg.append(p,m,h,j,this.cone,this.dot,g),this.cone.style.display=this.dot.style.display=`none`,e&&(this.svg.getBoundingClientRect(),this.svg.classList.add(`drawing`)),this.mark(this.active),this.here&&this.at(...this.here)}mark(e){this.active=e;for(let t in this.hit)this.hit[t].classList.toggle(`on`,t===e);for(let t in this.hit)t===e?this.hit[t].setAttribute(`aria-current`,`location`):this.hit[t].removeAttribute(`aria-current`)}at(e,t,n,r=.6){if(this.here=[e,t,n,r],!this.dot)return;let[i,a]=this.p(e,t),o=4.2,s=[];for(let i=0;i<=8;i++){let a=n-r+r*2*i/8;s.push(this.p(e+Math.cos(a)*o,t+Math.sin(a)*o).map(e=>e.toFixed(1)).join(` `))}this.dot.style.display=this.cone.style.display=``,this.dot.setAttribute(`cx`,i),this.dot.setAttribute(`cy`,a),this.cone.setAttribute(`d`,`M${i.toFixed(1)} ${a.toFixed(1)}L${s.join(`L`)}Z`)}hide(){this.here=null,this.dot&&(this.dot.style.display=this.cone.style.display=`none`)}};function a8(e,t,n){let r=Eb(`svg`,{class:`crown`,role:`group`,"aria-label":`Choose a penthouse`,viewBox:`-22 -2 44 52`,preserveAspectRatio:`xMidYMid meet`}),i=t[0].z+t[0].f2f,a={};for(let e of t){let t=i-e.z-e.f2f,o=Math.min(e.plate[0],...e.terraces.flatMap(e=>e.parts.map(e=>e.r[0]))),s=Math.max(e.plate[2],...e.terraces.flatMap(e=>e.parts.map(e=>e.r[2]))),c=Eb(`g`,{class:`bar`,tabindex:0,role:`button`,"aria-label":`Penthouse ${e.id.slice(2)}`},[Eb(`rect`,{x:o,y:t+e.f2f-1.5,width:s-o,height:1.2,class:`ter`}),Eb(`rect`,{x:e.plate[0],y:t+.15,width:e.plate[2]-e.plate[0],height:e.f2f-.35,class:`box`}),Eb(`text`,{x:(e.plate[0]+e.plate[2])/2,y:t+e.f2f/2+1.05})]);c.lastChild.textContent=e.id.slice(2),c.addEventListener(`click`,()=>n.pick(e)),c.addEventListener(`keydown`,t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),n.pick(e))}),c.addEventListener(`pointerenter`,t=>t.pointerType===`mouse`&&n.hover(e)),c.addEventListener(`pointerleave`,()=>n.hover(null)),r.append(c),a[e.id]=c}return e.append(r),{mark(e){for(let t in a)a[t].classList.toggle(`on`,t===e),a[t].setAttribute(`aria-pressed`,t===e)},hover(e){for(let t in a)a[t].classList.toggle(`hot`,t===e)}}}var o8=`varying vec2 vU; void main(){ vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,s8=`uniform highp sampler2D d; uniform vec4 uL; float lin(float z){ float n = uL.x, f = uL.y; if (uL.z > .5) { if (z >= .5) return 9000.; z *= 2.; } return min(n * f / (f - z * (f - n)), 9000.); }`,c8=`vec3 cubic(sampler2D t, vec2 u, vec2 size, float sharp){ vec2 p = u * size - .5, i = floor(p), f = p - i; vec2 w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w12 = w1 + w2, a = (i - .5) / size, c = (i + .5 + w2 / w12) / size, e = (i + 2.5) / size;
        vec3 s = texture2D(t, c).rgb, r = min(s, vec3(24.)) * w12.x * w12.y + min(texture2D(t, vec2(c.x, a.y)).rgb, vec3(24.)) * w12.x * w0.y + min(texture2D(t, vec2(a.x, c.y)).rgb, vec3(24.)) * w0.x * w12.y + min(texture2D(t, vec2(e.x, c.y)).rgb, vec3(24.)) * w3.x * w12.y + min(texture2D(t, vec2(c.x, e.y)).rgb, vec3(24.)) * w12.x * w3.y; float w = w12.x * w12.y + w12.x * w0.y + w0.x * w12.y + w3.x * w12.y + w12.x * w3.y; return mix(s, max(r / w, vec3(0.)), sharp); }`,l8=class{constructor(e){this.r=e,this.cam=new vf,this.scene=new xi;let t=new yo;t.setAttribute(`position`,new G([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new Es(t),this.quad.frustumCulled=!1,this.scene.add(this.quad);let n=g,i={type:n,depthBuffer:!1},a=e=>Array.from({length:e},()=>new or(4,4,i));this.hdr=new or(4,4,{type:n,stencilBuffer:!0}),this.hdr.depthTexture=new yc(4,4,y),this.hdr.depthTexture.format=E,this.jitter=[0,0],this.key=0,this.still=0,this.fresh=!0,this.view=new lr,this.turn={value:0},this.past=a(2),this.mips=a(5),this.ups=a(4),this.prev=new or(4,4,{...i,generateMipmaps:!0,minFilter:c});let o={depthBuffer:!1,type:n,format:k};this.ao=[new or(4,4,o),new or(4,4,o)];let s=(e,t,n={})=>new gd({uniforms:t,vertexShader:o8,fragmentShader:`varying vec2 vU; `+e,depthTest:!1,depthWrite:!1,...n}),l=()=>({value:new H}),u=()=>({value:null}),d=this.lens={value:new ir(.06,900,1,0)},f=this.tan=l(),p={value:this.hdr.depthTexture};this.down=s(`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = min(texture2D(t, vU + o * px).rgb, vec3(14.)); return first > .5 ? c * smoothstep(.9, 3., max(c.r, max(c.g, c.b))) : c; } void main(){ gl_FragColor = vec4((s(vec2(0)) * 4. + s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1))) / 8., 1.); }`,{t:u(),px:l(),first:{value:0}}),this.up=s(`uniform sampler2D t, b; uniform vec2 px; vec3 s(float x, float y){ return texture2D(t, vU + vec2(x, y) * px).rgb; } void main(){ vec3 c = (s(-1.,0.) + s(1.,0.) + s(0.,-1.) + s(0.,1.)) / 6. + (s(-.6,-.6) + s(.6,-.6) + s(-.6,.6) + s(.6,.6)) / 12.; gl_FragColor = vec4(c * .95 + texture2D(b, vU).rgb, 1.); }`,{t:u(),b:u(),px:l()}),this.keep=s(`uniform sampler2D t; uniform vec2 px; ${s8} void main(){ vec3 c = min(texture2D(t, vU).rgb, vec3(20.)); gl_FragColor = vec4(c, lin(texelFetch(d, ivec2(gl_FragCoord.xy * 2.), 0).r)); }`,{t:u(),d:p,uL:d,px:l()}),this.meters=[0,1].map(()=>new or(1,1,{...i,minFilter:r,magFilter:r})),this.meter=s(`uniform sampler2D t, p; uniform float k; void main(){ ivec2 z = textureSize(t, 3); float s = 0., w = 0.; for (int y = 0; y < 9; y++) for (int x = 0; x < 14; x++) { vec2 u = (vec2(x, y) + .5) / vec2(14., 9.), q = u * 2. - 1.; vec4 c = texelFetch(t, ivec2(u * vec2(z)), 3); float m = (1. - .35 * dot(q, q)) * (c.a > 90. ? .2 : 1.); s += m * log2(clamp(dot(c.rgb, vec3(.2126, .7152, .0722)), .004, 6.)); w += m; } s /= w; gl_FragColor = vec4(mix(texelFetch(p, ivec2(0), 0).r, s, k), 0., 0., 1.); }`,{t:u(),p:u(),k:{value:1}}),this.shade=s(`${s8} uniform vec2 px, tanF; uniform float turn; vec3 at(vec2 u){ u = (floor(u / px) + .5) * px; float z = lin(texelFetch(d, ivec2(u / px), 0).r); return vec3((u * 2. - 1.) * tanF * z, z); }
      void main(){ vec2 vU = (floor(gl_FragCoord.xy) * 2. + .5) * px; vec3 P = at(vU); if (P.z > 160.) { gl_FragColor = vec4(1., P.z, 0., 1.); return; }
        vec3 l = P - at(vU - vec2(px.x, 0.)), r = at(vU + vec2(px.x, 0.)) - P, b = P - at(vU - vec2(0., px.y)), t = at(vU + vec2(0., px.y)) - P; vec3 N = normalize(cross(abs(b.z) < abs(t.z) ? b : t, abs(l.z) < abs(r.z) ? l : r)); if (dot(N, P) > 0.) N = -N;
        float R = P.z < 60. ? .6 : 1.4, rp = min(R / (P.z * tanF.y) * .5, .22), a0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832 + turn, occ = 0.; vec2 asp = vec2(tanF.y / tanF.x, 1.);
        for (int i = 0; i < 11; i++) { float q = (float(i) + .6) / 11., a = a0 + float(i) * 2.4; vec3 v = at(vU + vec2(cos(a), sin(a)) * asp * rp * q * q) - P; float vv = dot(v, v), vn = dot(v, N) - .004 * P.z; occ += max(0., vn) / (sqrt(vv) + .02) * max(0., 1. - vv / (R * R)); }
        gl_FragColor = vec4(clamp(1. - occ * 2.3 / 11., 0., 1.), P.z, 0., 1.); }`,{d:p,uL:d,px:l(),tanF:f,turn:this.turn}),this.soften=s(`uniform sampler2D t; uniform vec2 px; void main(){ vec2 c = texture2D(t, vU).rg; float s = c.r, w = 1.; for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 q = texture2D(t, vU + (vec2(x, y) + .5) * px).rg; float k = exp(-abs(q.g - c.g) / (c.g * .02 + .01)); s += q.r * k; w += k; } gl_FragColor = vec4(s / w, c.g, 0., 1.); }`,{t:u(),px:l()});let m=this.know={t:u(),p:u(),low:u(),high:u(),size:l(),full:l(),shift:l(),tanF:f,tanP:l(),back:{value:new lr},name:{value:this.nameAt=new ir},slide:l(),most:{value:1},loose:{value:1}},h=`exp(-dot(r, r) * 5.)`;this.start=s(`uniform sampler2D t; uniform vec2 size, shift; ${c8} void main(){ gl_FragColor = vec4(cubic(t, vU - shift / size, size, 1.), .25); }`,m);let _=`layout(location = 0) out vec4 low; layout(location = 1) out vec4 high; uniform sampler2D t;`,v={glslVersion:gt};this.range=new or(4,4,{...i,count:2,minFilter:r,magFilter:r}),this.calm=s(`${_} uniform float loose; vec4 at(ivec2 i){ return min(texelFetch(t, clamp(i, ivec2(0), textureSize(t, 0) - 1), 0), vec4(30.)); }
      void main(){ ivec2 i = ivec2(gl_FragCoord.xy); vec4 lo = at(i), hi = lo; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec4 n = at(i + ivec2(x, y)); lo = min(lo, n); hi = max(hi, n); }
        for (int k = 0; k < 8; k++) { ivec2 e = ivec2(k < 4 ? 3 : 2) * ivec2(k == 0 || k == 4 || k == 5 ? 1 : k == 1 || k > 5 ? -1 : 0, k == 2 || k == 4 || k == 6 ? 1 : k == 3 || k == 5 || k == 7 ? -1 : 0); hi.rgb = max(hi.rgb, at(i + e).rgb); }
        vec3 m = (hi.rgb - lo.rgb) * loose + .004 + loose * .02; low = vec4(lo.rgb - m, 0.); high = vec4(hi.rgb + m, hi.a); }`,m,v),this.mix=s(`uniform sampler2D t, p, low, high; uniform vec2 size, shift; uniform vec4 name; uniform float most;
      void main(){ vec2 s = vU * size - shift, r = fract(s) - .5; ivec2 i = clamp(ivec2(floor(s)), ivec2(0), ivec2(size) - 1); vec3 c = min(texelFetch(t, i, 0).rgb, vec3(30.)); vec4 a = texelFetch(low, i, 0), b = texelFetch(high, i, 0), o = texelFetch(p, ivec2(gl_FragCoord.xy), 0);
        float w = ${h} + .002, sum = min(o.a + w, mix(most, min(most, 4.), any(lessThan(name.zw, abs(vU * 2. - 1. - name.xy))) ? smoothstep(1.02, 1.25, b.a) : 0.)); gl_FragColor = vec4(mix(clamp(o.rgb, a.rgb, b.rgb), c, min(1., w / sum)), sum); }`,m);let b=`vec3 T(vec3 c){ c = clamp(c, 0., 60.); return c / (1. + max(c.r, max(c.g, c.b))); } vec3 U(vec3 c){ return c / max(1. - max(c.r, max(c.g, c.b)), .03); }`,x=(e,t,n)=>`uniform sampler2D t, p, low, high; uniform vec2 size, full, shift, tanF, tanP; uniform mat4 back; uniform vec4 name; uniform vec2 slide; ${b}
      vec4 old(vec2 u){ vec2 g = u * full - .5, i = floor(g), f = g - i; vec2 w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, a = (i - .5) / full, c = (i + .5 + w2 / w) / full, e = (i + 2.5) / full;
        vec4 o = texture2D(p, c); vec3 r = T(o.rgb) * w.x * w.y + T(texture2D(p, vec2(c.x, a.y)).rgb) * w.x * w0.y + T(texture2D(p, vec2(a.x, c.y)).rgb) * w0.x * w.y + T(texture2D(p, vec2(e.x, c.y)).rgb) * w3.x * w.y + T(texture2D(p, vec2(c.x, e.y)).rgb) * w.x * w3.y; return vec4(max(r / (w.x * w.y + w.x * w0.y + w0.x * w.y + w3.x * w.y + w.x * w3.y), vec3(0.)), o.a); }
      void main(){ vec2 s = vU * size - shift, f = fract(s - .5); ivec2 i = ivec2(floor(s - .5)), end = ivec2(size) - 1; vec3 c = vec3(0.), g = c; float w = 0.; ${e}
        for (int k = 0; k < 4; k++) { ivec2 o = ivec2(k & 1, k >> 1); vec4 n = texelFetch(t, clamp(i + o, ivec2(0), end), 0); n.rgb = T(n.rgb); vec2 r = vec2(o) - f, l = 1. - abs(r); float a = ${h}; c += n.rgb * a; w += a; g += n.rgb * l.x * l.y; ${t} } c /= w;
        vec3 e = mat3(back) * vec3((vU * 2. - 1.) * tanF, -1.); ${n}
        gl_FragColor = vec4(U(mix(k, mix(g, c, smoothstep(.3, 2.5, had)), min(1., w / sum))), sum); }`,S=`if (e.z > -.01 || min(min(u.x, u.y), min(1. - u.x, 1. - u.y)) < 0.) { gl_FragColor = vec4(U(g), .25); return; } vec4 h = old(u);`;this.swing=s(x(`vec4 lo = vec4(9.), hi = vec4(0.);`,`lo = min(lo, n); hi = max(hi, n);`,`vec2 u = e.xy / (max(-e.z, .01) * tanP) * .5 + .5; ${S} float live = smoothstep(1.02, 1.25, hi.a), had = h.a, sum = min(had + w, mix(16., 4., live)); vec3 k = mix(h.rgb, clamp(h.rgb, lo.rgb, hi.rgb), live);`),m),this.near=s(`${_} uniform vec2 full, tanF, tanP; uniform mat4 back; ${s8} ${b} float dist(float z){ float n = uL.x, f = uL.y; if (uL.z > .5) { z *= 2.; if (z >= 1.) { z -= 1.; n = 3.; f = 60000.; } } return n * f / (f - z * (f - n)); }
      void main(){ ivec2 i = ivec2(gl_FragCoord.xy), end = textureSize(t, 0) - 1; vec3 m = vec3(0.), v = m, lo = vec3(9.), hi = m; float z = 1., hot = 0.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { ivec2 q = clamp(i + ivec2(x, y), ivec2(0), end); vec4 n = texelFetch(t, q, 0); vec3 k = T(n.rgb); m += k; v += k * k; lo = min(lo, k); hi = max(hi, k); hot = max(hot, n.a); z = min(z, texelFetch(d, q, 0).r); }
        m /= 9.; z = dist(z); vec3 e = mat3(back) * vec3((vU * 2. - 1.) * tanF, -1.), b = e * z + back[3].xyz; float par = length((b.xy / max(-b.z, .01) - e.xy / max(-e.z, .01)) / tanP * .5 * full); v = sqrt(max(v / 9. - m * m, vec3(0.))) * mix(2., 1.1, smoothstep(.2, 4., par)); low = vec4(max(lo, m - v) - .002, z); high = vec4(min(hi, m + v) + .002, hot); }`,{...m,d:p,uL:d},v),this.flow=s(x(`ivec2 j = clamp(ivec2(floor(s)), ivec2(0), end); vec4 lo = texelFetch(low, j, 0), hi = texelFetch(high, j, 0);`,``,`e = e * lo.a + back[3].xyz; vec2 u = e.xy / (max(-e.z, .01) * tanP) * .5 + .5; float live = smoothstep(1.02, 1.25, hi.a); if (hi.a > 1.02 && all(lessThan(abs(vU * 2. - 1. - name.xy), name.zw))) { u = vU - slide; live = 0.; }
        ${S} vec3 k = clamp(h.rgb, lo.rgb, hi.rgb); float off = length(h.rgb - k) / (length(hi.rgb - lo.rgb) * .3 + .03), had = h.a / (1. + 2. * off), sum = min(had + w, mix(7., 4., live));`),m),this.out=s(`uniform sampler2D t, b, ao, was; uniform mediump sampler3D film; uniform highp sampler2D meter; uniform float time, fade, shade, old, expose, aim, ease; uniform vec3 fadeC, wb; uniform mediump float sat;
      float h(vec2 p){ uvec2 q = uvec2(p) * uvec2(1597334673u, 3812015801u); return float((q.x ^ q.y) * 1597334673u) * 2.3283064e-10; }
      void main(){ vec3 c = texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb; float l = max(c.r, max(c.g, c.b)), o = texture2D(ao, vU).r; c *= mix(vec3(1.), mix(vec3(o), vec3(1.), vec3(.10, .055, .03) * (1. - o)), shade * smoothstep(3.2, .8, l)); c += texture2D(b, vU).rgb * vec3(.046, .040, .036); vec2 q = vU - .5; c *= wb * (1. - dot(q, q) * .34);
        float ev = (aim - texelFetch(meter, ivec2(0), 0).r) * ease; ev = clamp(ev < 0. ? ev * .3 : ev, -.4, 1.3); // much light may also mean much white: a white wall that fills the picture must not turn grey
        c = texture(film, (clamp((log2(max(c * expose * exp2(ev), 1e-7)) + 11.) / 17., 0., 1.) * 31. + .5) / 32.).rgb; float g = dot(c, vec3(.2126, .7152, .0722)); c = max(mix(vec3(g), c, sat), 0.); vec2 s = gl_FragCoord.xy + floor(time * 24.) * 17.; c += (h(s) + h(s + 9.) - 1.) * .017 * (1. - g * .7); c = mix(c, fadeC, fade); if (old > 0.) c = mix(c, texture2D(was, vU).rgb, old); gl_FragColor = vec4(c, 1.); }`,{t:u(),b:u(),ao:u(),was:u(),film:u(),old:{value:0},shade:{value:.9},sat:{value:1},wb:{value:new U(1,1,1)},expose:{value:1.25},meter:u(),aim:{value:-3},ease:{value:0},time:{value:0},fade:{value:0},fadeC:{value:new yi(.055,.1,.18)}}),this.exposure=this.out.uniforms.expose,this.name=s(`uniform sampler2D t; uniform float a, gain; void main(){ float m = texture2D(t, vU).a; gl_FragColor = vec4(mix(vec3(.62,.74,1.), vec3(1.,.93,.88), vU.y) * gain, m * a * smoothstep(-.1, .5, vU.y)); }`,{t:u(),a:{value:0},gain:{value:1.7},box:{value:new ir(0,0,1,1)}},{transparent:!0,depthTest:!0,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:201,blendDstAlpha:201,vertexShader:`varying vec2 vU; uniform vec4 box; void main(){ vU = position.xy * .5 + .5; gl_Position = vec4(box.xy + position.xy * box.zw, 0., 1.); }`}),this.nameMesh=new Es(new id(2,2),this.name),this.nameMesh.frustumCulled=!1,this.nameScene=new xi,this.nameScene.add(this.nameMesh)}async load(){let e=await bv(`data/film.bin`),t=e.length/3,n=new Uint8Array(t*4).fill(255);for(let r=0;r<t;r++)n[r*4]=e[r*3],n[r*4+1]=e[r*3+1],n[r*4+2]=e[r*3+2];let r=new cr(n,32,32,32);r.format=w,r.type=l,r.minFilter=r.magFilter=o,r.unpackAlignment=1,r.needsUpdate=!0,this.out.uniforms.film.value=r}size(e,t){let n=this.r.domElement,r=this.past[0];if((r.width!==n.width||r.height!==n.height)&&(this.fresh=!0,this.past.forEach(e=>e.setSize(n.width,n.height)),this.still=0),e===this.w&&t===this.h)return;this.w=e,this.h=t,wy.uPx.value.set(1/e,1/t),this.hdr.setSize(e,t);let i=(n,r)=>n.setSize(Math.max(2,e>>r),Math.max(2,t>>r));i(this.range,0),this.mips.forEach((e,t)=>i(e,t+2)),this.ups.forEach((e,t)=>i(e,t+2)),this.ao.forEach(e=>i(e,1))}freeze(){let e=this.r.domElement,t=this.out.uniforms,[n,r]=this.stills??=[0,1].map(()=>new or(4,4,{depthBuffer:!1}));t.t.value&&(n.setSize(e.width,e.height),this.pass(this.out,n),t.was.value=n.texture,t.old.value=1,this.stills=[r,n],this.still=0,this.key=NaN,this.fresh=!0)}read(){let e=new Uint16Array(4);return this.r.readRenderTargetPixels(this.meters[0],0,0,1,1,e),yp.fromHalfFloat(e[0])}settle(e,t){this.still=Math.abs(e-this.key)<1e-6?this.still+1:0,this.key=e,this.busy=t}begin(){let e=(this.count=((this.count??0)+1)%32)+1,t=t=>{let n=1,r=0,i=e;for(;i;)n/=t,r+=i%t*n,i=Math.floor(i/t);return r-.5};this.jitter[0]=t(2),this.jitter[1]=t(3),this.turn.value=e*2.4,wy.uTurn.value=1+(this.frames=((this.frames??0)+1)%128),wy.uLod.value=Math.min(0,Math.log2(this.w/this.r.domElement.width))-(this.still?.3:0)}open(){this.r.setRenderTarget(this.hdr)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}finish(e,t,n,r,i){let a=this.hdr,o=this.down.uniforms,s=this.up.uniforms,c=this.out.uniforms,l=(e,t)=>e.value.set(1/t.width,1/t.height),u=this.was??=new H;this.lens.value.set(n,r,+!!i,0);let d=Math.tan(t.fov*Math.PI/360);this.tan.value.set(d*t.aspect,d),l(this.shade.uniforms.px,this.hdr),this.pass(this.shade,this.ao[0]),this.soften.uniforms.t.value=this.ao[0].texture,l(this.soften.uniforms.px,this.ao[0]),this.pass(this.soften,this.ao[1]);let[f,p]=this.past,m=this.know,h=this.nameWas??this.nameAt,g=m.back.value.multiplyMatrices(this.view,t.matrixWorld).elements,_=this.nameAt.z>0||h.z>0;m.t.value=this.hdr.texture,m.p.value=f.texture,[m.low.value,m.high.value]=this.range.textures,m.size.value.set(this.w,this.h),m.full.value.set(f.width,f.height),m.shift.value.set(...this.jitter),m.tanP.value.copy(u),m.slide.value.set(this.nameAt.x-h.x,this.nameAt.y-h.y).multiplyScalar(.5),this.fresh?this.pass(this.start,p):this.still?(m.loose.value=this.busy?.3:1.5,m.most.value=Math.min(50,Math.max(14,this.still/2)),this.pass(this.calm,this.range),this.pass(this.mix,p)):Math.hypot(g[12],g[13],g[14])<1e-5&&!_?this.pass(this.swing,p):(this.pass(this.near,this.range),this.pass(this.flow,p)),this.past=[p,f];let v=a=p;this.fresh=!1,(this.nameWas??=new ir).copy(this.nameAt),this.view.copy(t.matrixWorldInverse),u.copy(this.tan.value),(this.prev.width!==Math.max(2,this.w>>1)||this.prev.height!==Math.max(2,this.h>>1))&&this.prev.setSize(Math.max(2,this.w>>1),Math.max(2,this.h>>1)),this.keep.uniforms.t.value=v.texture,this.pass(this.keep,this.prev),wy.uPrev.value=this.prev.texture,wy.uPVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),wy.uSSR.value=1;let y=this.meter.uniforms,[b,x]=this.meters;y.t.value=this.prev.texture,y.p.value=b.texture,y.k.value=this.quick?1:1-Math.exp(-Math.min(.2,Math.max(0,e-(this.then??0)))*1.7),this.then=e,this.quick=!1,this.pass(this.meter,x),this.meters=[x,b],c.meter.value=x.texture,this.mips.forEach((e,t)=>{o.t.value=a.texture,l(o.px,t?a:this.hdr),t||o.px.value.multiplyScalar(1.5),o.first.value=+!t,this.pass(this.down,e),a=e});for(let e=3;e>=0;e--)s.t.value=a.texture,l(s.px,a),s.b.value=this.mips[e].texture,this.pass(this.up,this.ups[e]),a=this.ups[e];c.t.value=v.texture,c.b.value=a.texture,c.ao.value=this.ao[1].texture,c.time.value=e%10,this.pass(this.out,null)}},u8=[1,.92,.84,.77,.7,.64,.58,.53,.48,.44,.4],d8=8,f8=.86,p8=.68,m8=(e,t)=>[...e].sort((e,t)=>e-t)[Math.min(e.length-1,Math.floor(e.length*t))],h8=(e,t)=>.3+.7*(u8[t]/u8[e])**2,g8=class{constructor(e){this.gl=e,this.size=5,this.easy=!1,this.screen=this.beat=16.7,this.beats=[],this.count=0,this.top=0,this.slow=0,this.rest=0,this.again=0,this.wait=3e4,this.reset()}reset(){this.clock=this.gl?.getExtension(`EXT_disjoint_timer_query_webgl2`),this.asked=[],this.open=null,this.forget(30)}forget(e){this.quiet=e,this.work=[],this.gaps=[]}get scale(){return this.fix??u8[this.size]}get every(){return this.easy?Math.max(1,Math.floor(17/this.screen)):1}span(e=this.easy){return e?this.screen<8.6?this.screen*Math.floor(17/this.screen):Math.max(this.screen,16.7):this.screen}skip(e,t){let n=e-this.then;if(this.then=e,n>2&&n<45&&(this.beats.push(n),this.beats.length>60&&this.beats.shift(),this.beats.length>20&&this.beats.length%10==0&&(this.screen=Math.max(4,Math.min(21,m8(this.beats,.25))))),t&&this.rest&&(this.rest=0,this.wait/=2,this.again=e+3e3),this.rest){if(this.idle.push(n),--this.rest)return!0;this.know(this.idle,.5)}return this.every>1&&this.count++%this.every>0}know(e,t=.3){let n=e.filter(e=>e>2&&e<45);n.length>9&&(this.beat=m8(n,t))}start(){!this.clock||this.fix||this.open||this.asked.length>5||(this.open=this.gl.createQuery(),this.gl.beginQuery(this.clock.TIME_ELAPSED_EXT,this.open))}stop(){this.open&&=(this.gl.endQuery(this.clock.TIME_ELAPSED_EXT),this.asked.push([this.open,this.size]),null)}answers(){let{gl:e}=this;for(;this.asked.length&&e.getQueryParameter(this.asked[0][0],e.QUERY_RESULT_AVAILABLE);){let[t,n]=this.asked.shift(),r=e.getQueryParameter(t,e.QUERY_RESULT)/1e6;e.deleteQuery(t),r>.2&&n===this.size&&this.work.push(r)}this.work.length>60&&this.work.splice(0,this.work.length-60)}step(e,t,n){if(this.fix)return!1;if(this.clock&&this.answers(),e>200&&!t&&++this.slow>4&&this.size<u8.length-1)return this.slow=0,this.forget(12),this.size=u8.length-1,!0;if(e<=200&&(this.slow=0),t||e>200)return this.forget(12),!1;if(this.quiet>0)return this.quiet--,this.work=[],!1;this.gaps.push(e),this.gaps.length>150&&this.gaps.shift();let{size:r,easy:i}=this;return(this.work.length?this.work.length>9:this.gaps.length>29)&&(this.work.length?this.byWork():this.byRhythm(n)),r===this.size&&i===this.easy?!1:(this.forget(8),r!==this.size)}byWork(){let e=m8(this.work,.5),{size:t}=this,n=(n,r=this.easy)=>e*h8(t,n)/this.span(r);if(n(t)>f8){let e=!this.easy&&this.screen<16&&n(d8)>f8;e&&(this.easy=!0);let r=!this.easy&&this.screen<16?d8:u8.length-1,i=e?0:t+1;for(;i<r&&n(i)>.78;)i++;this.size=Math.min(i,r)}else this.work.length>44&&(this.easy&&n(d8,!1)<p8*.9?(this.easy=!1,this.size=Math.max(t,d8)):t>0&&n(t)<p8&&n(t-1)<.8&&m8(this.work,.9)/this.span()<f8&&this.size--)}byRhythm(e){let{gaps:t,size:n}=this,r=this.screen<20?Math.min(this.beat,this.screen):this.beat,i=Math.max(17.6,(Math.max(1,Math.floor(17/r))+.4)*r),a=t.slice(-30).filter(e=>e>i).length,o=performance.now();a>3?(n===this.top&&o<this.wary&&(this.wary=o+6e4),n<u8.length-1?(this.size++,this.top=this.size,this.wary=o+2e4):e&&o>this.again&&(this.again=o+(this.wait*=2),this.idle=[],this.rest=14,this.wary=0)):t.length>140&&!a&&n>0&&(n>this.top||o>this.wary)&&this.size--}},_8=e=>document.querySelector(e),v8=_8(`#view`),y8=matchMedia(`(prefers-reduced-motion: reduce)`).matches||/[?&]calm/.test(location.search),b8=()=>innerWidth<=760,x8=e=>uv.find(t=>t.id===e),S8=(e,t,n)=>new U(e,n,-t),C8;try{C8=new nv({canvas:v8,antialias:!1,powerPreference:`high-performance`,stencil:!1})}catch{throw _8(`#load-text`).textContent=`This page needs WebGL 2. Turn on graphics acceleration in your browser, then reload.`,Error(`no webgl`)}C8.autoClear=!1,C8.toneMapping=0,C8.outputColorSpace=z,C8.setClearColor(0,1),C8.debug.checkShaderErrors=!1;var w8=C8.getContext(),Y=new l8(C8),T8=new xi,X=new Sf(50,1,.05,700),E8=function(){let e=new py({side:1,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform float uTime, uStars, uDisc; ${my} ${hy}
      void main(){ vec3 d = normalize(vD); vec3 c = skyL(d, 0.); float m = dot(d, uSunD), a = acos(min(m, 1.)) * 57.29578;
        if (uDisc > 1.5) { c += vec3(.10,.13,.19) * exp(-a * .55) + vec3(.03,.04,.06) * exp(-a * .12); if (a < 1.1) { vec3 x = normalize(cross(uSunD, vec3(0.,1.,0.))), y = cross(x, uSunD); vec2 p = vec2(dot(d, x), dot(d, y)) * 57.29578; float sea = smoothstep(.42, .62, fbm(p * 1.7 + 3.1)), rim = sqrt(max(0., 1. - a * a / .81)); c = mix(c, vec3(2.1,2.05,1.9) * (1. - .42 * sea) * (.72 + .28 * rim) * (.92 + .16 * vn(p * 9.)), smoothstep(.90, .86, a)); } }
        else if (uDisc > .5) c += vec3(1.,.92,.76) * (smoothstep(.62, .42, a) * 26. + 1.5 * exp(-a * .85) + .40 * exp(-a * .16));
        if (d.y > .3 && uStars > 0.) { vec2 g = d.xz / (1. + d.y) * 260.; float s = h21(floor(g)); vec2 o = fract(g) - .5; c += step(.9972, s) * smoothstep(.13, .0, length(o)) * smoothstep(.35, .85, d.y) * uStars; } gl_FragColor = vec4(c * (1. + (h21(gl_FragCoord.xy + fract(uTime) * 91.) - .5) * .02), 1.); }`}),t=new Es(new sd(1,48,24),e);return t.frustumCulled=!1,t.name=`sky`,t}(),ex=new fi,tx=new fi;T8.add(ex,tx),ex.add(E8);var Z={view:`tower`,ph:null,space:null,sel:uv[0],hover:null,home:null,walk:null,trip:null,after:null,want:new Set},Q={x:0,y:0,z:0,yaw:0,pitch:0},nx={yaw:0,pitch:0},$={target:S8(0,0,222),r:100,az:-1.95,el:.02,vaz:0,vel:0,to:null},rx={v:1,to:1},ix={x:36.8,y:43,z:1.72,yaw:Math.atan2(-53,8-36.8),pitch:.36},ax={tower:()=>({target:S8(0,0,220.5),r:b8()?118:96,az:-1.92,el:.015,rMin:58,rMax:190,elMin:-.18,elMax:.6}),area:()=>({target:S8(0,0,215),r:b8()?1150:820,az:.78,el:.27,rMin:260,rMax:3400,elMin:.07,elMax:1.25})},ox=[],sx,cx,lx,ux={},dx,fx,px={},mx=[],hx=!1,gx=0,_x=1,vx=1,yx=0,bx=0,xx={n:0,of:18},Sx=e=>{xx.n++,_8(`#load b`).style.transform=`scaleX(${Math.min(1,xx.n/xx.of)})`,e&&(_8(`#load-text`).textContent=e)},Cx=`The city did not load. Check the connection, then reload the page.`,wx=null,Tx=!1;function Ex(e){if(Tx)return x5(Cx);wx=e,x5(`Taking you there once the city has loaded`,6e5)}function e5(){let e=location.hash.slice(1).split(`/`).filter(Boolean);return{h:e,t:ty.includes(e.at(-1))?e.pop():null}}function t5(){let{h:e,t}=e5(),n=e[0]??`tower`,r=x8(n);if(h5(t??`sunset`),r)S7(r,e[1]);else if(n===`street`||n===`area`||n===`tower`&&Z.view!==`tower`)o9(n);else return!1;return!0}function n5(){let e=px[Z.sel?.id],t=_8(`#homes`);e&&b8()&&t.scrollTo({left:e.offsetLeft-(t.clientWidth-e.offsetWidth)/2,behavior:y8?`auto`:`smooth`})}function r5(e){let t=Z.sel===e&&dx.ph===e;Z.sel=e,fx.mark(e.id);for(let t in px)px[t].classList.toggle(`on`,t===e.id),px[t].setAttribute(`aria-pressed`,t===e.id);n5(),t||dx.show(e,!y8),_8(`#card h3`).textContent=`Penthouse ${e.id.slice(2)}`,_8(`#card-line`).textContent=e.line,_8(`#card-size`).textContent=`${e.area} m² inside, ${e.outside} m² outside`,_8(`#rooms`).replaceChildren(...[...e.rooms,...e.terraces].map(e=>{let t=document.createElement(`li`),n=document.createElement(`button`);return n.type=`button`,n.textContent=e.name,n.dataset.id=e.id,n.onclick=()=>p7(e.id),t.append(n),t}))}function i5(e){_8(`#title`).classList.toggle(`filling`,e!=null),e!=null&&(_8(`#title b`).style.transform=`scaleX(${e})`)}var a5={S:`south`,N:`north`,E:`east`,W:`west`},o5=e=>e<950?`${Math.round(e/10)*10} m`:`${(e/1e3).toFixed(1)} km`,s5;function c5(e,t){let n=_8(`#title`);n.dataset.k!==e+t&&(n.dataset.k=e+t,n.classList.add(`off`),clearTimeout(s5),s5=setTimeout(()=>{n.querySelector(`h2`).textContent=e,n.querySelector(`p`).textContent=t,e&&n.classList.remove(`off`)},e&&n.querySelector(`h2`).textContent?240:0))}function l5(e){if(e&&Z.ph){if(e.type===`terrace`){let t=Z.walk?.spot(e.id).see,n=sx.labels.find(e=>e[0]===t);return c5(e.name,n?`${n[0]}, ${o5(Math.hypot(n[1],n[2]))} away`:`${Math.round(e.area)} m²`)}c5(e.name,`${Math.round(e.area)} m²${e.glass.length?`, looking ${e.glass.map(e=>a5[e]).join(` and `)}`:``}`)}}function u5(){let e=!!Z.ph&&(Z.view===`inside`||Z.view===`balcony`);document.body.classList.toggle(`home`,e),document.querySelectorAll(`#views button`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.view===Z.view)),dx.mark(e?Z.space:null),e||dx.hide(),document.querySelectorAll(`#rooms button`).forEach(t=>t.dataset.id===Z.space&&e?t.setAttribute(`aria-current`,`location`):t.removeAttribute(`aria-current`));let t=_8(`#rooms [aria-current]`);t&&b8()&&t.scrollIntoView({block:`nearest`,inline:`center`,behavior:y8?`auto`:`smooth`});let n=Z.fly&&Z.sel!==Z.ph&&Z.sel,r=[n?n.id:e?Z.ph.id:Z.view===`tower`?``:Z.view,e&&!n&&Z.space,J.now!==`sunset`&&J.now].filter(Boolean).join(`/`);history.replaceState(null,``,r?`#`+r:location.pathname+location.search)}var d5=0,f5=null,p5=null;function m5(e,t){document.body.dataset.hour=e,document.querySelectorAll(`#hours button`).forEach(n=>{n.setAttribute(`aria-pressed`,n.dataset.hour===e),n.classList.toggle(`wait`,!!t&&n.dataset.hour===e)})}async function h5(e){if(!hx)return p5=e,m5(e,!0);let t=++d5;if(C5(),e===J.now)return m5(e);m5(e,!0);try{for(await Promise.all([ly(C8,e),...Object.values(ux).map(t=>t.fetch(e)),Z.home?.state===`ready`&&Z.home.fetchLight(e)]);t===d5&&Z.home?.state===`ready`&&!Z.home.lights[e]?.tex;)await Z.home.fetchLight(e)}catch(e){console.error(e),t===d5&&(x5(`That light did not load. Try again.`),m5(J.now));return}t===d5&&(document.hidden||Y.freeze(),y5(e),bS(Z.view,1),m5(e),u5())}function g5(){let e=Z.ph,t=e&&!ux[e.id].group.visible,{tree:n}=cx,r=n.visible;t&&a9(e,!0),Z.home&&(Z.home.group.visible=!1),n.visible=!0;try{return[new by(2048,4096).take(C8,T8,xy(-75,-75,0,75,75,262),700),new by(4096,4096).take(C8,T8,xy(-1700,-1700,0,1700,1700,60),900)]}finally{n.visible=r,t&&a9(e,!1),Z.home&&(Z.home.group.visible=!0)}}function _5(){f5??=g5();let e=J.u;e.uSunNear.value=f5[0].map,e.uSunNearM.value.copy(f5[0].matrix),e.uSunFar.value=f5[1].map,e.uSunFarM.value.copy(f5[1].matrix)}function v5(){if(f5){for(let e of f5)e.dispose();f5=J.u.uSunNear.value=J.u.uSunFar.value=null,J.u.uSunOn.value&&(_5(),Y.fresh=!0)}}function y5(e){ay(e),function(){nb.value=J.glow;for(let e of eb.values())rb(e)}(),cx.light();for(let t of Object.values(ux))t.apply(e);Z.home?.apply(e),Y.name.uniforms.gain.value=e===`morning`?2.4:1.7,J.u.uSunOn.value&&(_5(),Z.home?.state===`ready`&&Z.home.shadow(C8,T8)),cx.bean.uniforms.uOn.value=0,wy.uSSR.value=0,Y.fresh=!0,s9()}document.querySelectorAll(`#hours button`).forEach(e=>e.onclick=()=>h5(e.dataset.hour));var b5;function x5(e,t=5200){let n=_8(`#hint`);n.textContent=e,n.classList.add(`on`),clearTimeout(b5),b5=setTimeout(S5,t)}function S5(){_8(`#hint`).classList.remove(`on`)}var C5=()=>_8(`#hint`).textContent.endsWith(`Try again.`)&&S5(),w5=new Set;function T5(e){if(w5.has(e))return!1;w5.add(e);try{if(sessionStorage[e])return!1;sessionStorage[e]=1}catch{}return!0}function E5(e){Z.hover=e,fx?.hover(e?.id)}function e7(){let e=document.createElement(`canvas`),t=innerWidth<innerHeight*.85;e.width=2048,e.height=t?1100:420;let n=e.getContext(`2d`);n.textAlign=`center`,n.textBaseline=`alphabetic`,n.fillStyle=`#fff`,n.fontStretch=`expanded`;let r=(e,t,r)=>{let i=600;do i-=6,n.font=`800 ${i}px "Archivo Variable"`;while(n.measureText(e).width>r);n.fillText(e,1024,t)};t?(n.font=`800 640px "Archivo Variable"`,n.textAlign=`left`,n.fillText(`5`,10,500),n.textAlign=`right`,n.fillText(`6`,2038,500),n.textAlign=`center`,r(`LEONARD`,990,2010)):r(`56 LEONARD`,370,2020);let i=new vc(e);i.generateMipmaps=!0,i.minFilter=c,i.anisotropy=4,Y.name.uniforms.t.value=i,Y.nameAspect=e.width/e.height,Y.two=t}var t7=()=>({yaw:Q.yaw,pitch:Q.pitch}),n7=()=>[Q.x,Q.y,Q.z],r7=(e,t)=>{let n=t[0]-e[0],r=t[1]-e[1],i=t[2]-e[2];return{yaw:Math.atan2(r,n),pitch:Math.atan2(i,Math.hypot(n,r))}},i7=e=>[e.target.x+Math.cos(e.az)*Math.cos(e.el)*e.r,-e.target.z+Math.sin(e.az)*Math.cos(e.el)*e.r,e.target.y+Math.sin(e.el)*e.r];function a7(e,t){if(Object.assign($,e,{vaz:0,vel:0}),$.rTo=e.r,t){let e=i7($);[Q.x,Q.y,Q.z]=e,Object.assign(Q,r7(e,[$.target.x,-$.target.z,$.target.y]))}}function o7(e,t,n,r){let i=Z.drop;Z.drop=r,i?.(),rx.to=1,nx.yaw=nx.pitch=0,Z.hurry=1;let a=Z.latest={};y8||t.cut?function(e){s7={t:0,mid:e}}(()=>{if(Z.latest!==a)return;let r=e.at(-1),i=typeof t.aim==`function`?t.aim(r,1):t.aim;Object.assign(Q,{x:r[0],y:r[1],z:r[2]},i),Z.trip=null,n?.()}):(Z.trip=new Cb(e,{from:t7(),...t}),Z.after=n)}var s7=null;function c7(e=16){if(!Z.walk||!Z.ph)return[n7()];let t=Z.ph,n=t.z+yb,r=null;for(let e of t.terraces){let[t,n,i]=Z.walk.door(e),a=Z.walk.path(Q.x,Q.y,t[0],t[1]);if(!a)continue;let o=a.reduce((e,t,n)=>e+(n?Math.hypot(t[0]-a[n-1][0],t[1]-a[n-1][1]):0),0);(!r||o<r.l)&&(r={l:o,p:a,o:t,a:i,t:e})}if(!r)return[n7()];let[i,a]=[Math.cos(r.a),Math.sin(r.a)],o=r.o;return[n7(),...r.p.slice(1).map(e=>[e[0],e[1],n]),[o[0]+i*3.4,o[1]+a*3.4,n+1.2],[o[0]+i*e,o[1]+a*e,n+4]]}function l7(e,t){let n=[],r=Math.atan2(e[1],e[0]),i=xb(r,Math.atan2(t[1],t[0])),a=Math.ceil(Math.abs(i)/.6),o=Math.max(34,(Math.hypot(e[0],e[1])+Math.hypot(t[0],t[1]))/2);for(let s=1;s<a;s++){let c=s/a,l=r+i*c;n.push([Math.cos(l)*o,Math.sin(l)*o,e[2]+(t[2]-e[2])*c])}return n}function u7(e,t){let n=Math.hypot(e[0],e[1]),r=[];if(n<=240)return r;let i=(t,i)=>r.push([e[0]/n*t,e[1]/n*t,i]),a=Math.max(565,e[2]*.6);return e[2]<565&&n>250&&i(n,565),n>550&&i(500,a),n>310&&i(250,a),i(110,t[2]+50),r}var d7=(e,t)=>{let n=e=>e[0]>t.plate[0]-4&&e[0]<t.plate[2]+4&&e[1]>t.plate[1]-4&&e[1]<t.plate[3]+4&&Math.abs(e[2]-t.z-3)<5;return e=>t=>n(e.point(t))?4.2:90};async function f7(e){r5(e),Z.view===`inside`||Z.view===`balcony`?S7(e):(E5(e),Z.view!==`tower`&&x5(`Choose Step inside, or a room on the plan`))}async function p7(e,t){if(Z.ph!==Z.sel||!y7())return S7(Z.sel,e);Z.space===e&&t&&Z.walk.clear(...t)>.3?h7(t[0],t[1]):m7(e)}function m7(e){let t=Z.walk.spot(e);s9(e),h7(t.x,t.y,{yaw:t.yaw,pitch:t.pitch},e)}function h7(e,t,n,r){let i=Z.walk.path(Q.x,Q.y,e,t),a=i??(r?[[Q.x,Q.y],[e,t]]:null);if(!a)return;Z.fly=!1;let o=v7(r)??Z.walk.space(e,t);Z.view=o?.type===`terrace`?`balcony`:`inside`,Z.space=o?.id,l5(o),u5();let s=Z.ph.z+yb,c=a.reduce((e,t,n)=>e+(n?Math.hypot(t[0]-a[n-1][0],t[1]-a[n-1][1]):0),0),l=n??(c>.6?{yaw:Math.atan2(t-a.at(-2)[1],e-a.at(-2)[0]),pitch:-.05}:t7());o7(a.map(e=>[e[0],e[1],s]),{aim:l,cut:!i,vmax:Math.min(8,3.2+c*.17),slow:1,accel:1.15,free:(e,t)=>Z.walk.open(e,t)},()=>s9())}var g7=(e,t)=>e>21&&e<43.4&&t>-150&&t<160||t>19&&t<35&&e>-60&&e<150||e>21&&e<46&&t>33&&t<43,_7=(e,t)=>{for(let n=0;n<=40;n++)if(!g7(e[0]+(t[0]-e[0])*n/40,e[1]+(t[1]-e[1])*n/40))return!1;return!0},v7=e=>Z.ph&&[...Z.ph.rooms,...Z.ph.terraces].find(t=>t.id===e),y7=()=>!!(Z.ph&&Z.walk&&(Z.view===`inside`||Z.view===`balcony`)&&Math.abs(Q.z-Z.ph.z-1.58)<.5&&Z.walk.at(Q.x,Q.y)&1),b7=0,x7=null;async function S7(e,t){if(!hx)return r5(e),Ex(()=>S7(e,t));if(C5(),x7?.ph===e&&x7.turnNo===b7&&!x7.lost){t&&(x7.id=t);return}let n=++b7,r=x7={ph:e,id:t,turnNo:n},i=Z.fly;if(i5(null),r5(e),Z.ph===e&&y7()){x7=null,(t||i)&&m7(t??`great`);return}let a=y7(),o=a?c7():[n7()],s=Z.home,c=e.terraces.reduce((e,t)=>t.door.room===`great`||!e?t:e,null),l=c.door.side,u={S:-Math.PI/2,N:Math.PI/2,E:0,W:Math.PI}[l],d=e.plate,f=c.door.at,p={S:[f,d[1]],N:[f,d[3]],W:[d[0],f],E:[d[2],f]}[l],m=[Math.cos(u),Math.sin(u)],h=e.z+yb,g=[p[0]+m[0]*26,p[1]+m[1]*26,h+5],_=o.at(-1),v=Math.hypot(_[0],_[1]),y=u7(_,g),b=[...o,...y,...l7(y.at(-1)??_,g),g];Z.view=`inside`,Z.space=null,Z.fly=!0,c5(`Penthouse ${e.id.slice(2)}`,e.line),u5(),E5(null);let x=s?.ph===e?s:new mb(e),S=!1,C;x.state!==`ready`&&i5(0);let w=x.load(e=>n===b7&&i5(e),()=>{C=T7(x,r)}),T=y.length>0,E=Z.ph,D,O=new Cb(b,{from:t7(),aim:e=>r7(e,[p[0]-m[0]*4,p[1]-m[1]*4,h])});a&&(D=d7(b,E)(O));let k=new Promise(e=>o7(b,{aim:e=>r7(e,[p[0]-m[0]*4,p[1]-m[1]*4,h]),look:6,v0:3,hold:T,...y.length?{vmax:Math.max(90,v*.6),accel:2.6,slow:2.6}:{vmax:D??90,accel:1.4,slow:1.3}},()=>{S=!0,e()},()=>{r.lost=!S,e()}));try{await w}catch(t){console.error(t),n===b7&&(o9(`tower`),x5(`Penthouse ${e.id.slice(2)} did not load. Try again.`));return}if(n!==b7){x!==Z.home&&x.dispose();return}S||await k,await C;try{for(;n===b7&&x.time!==J.now;){let e=J.now;await x.fetchLight(e),e===J.now&&x.apply(e)}}catch(t){console.error(t),S=!1,n===b7&&(o9(`tower`),x5(`Penthouse ${e.id.slice(2)} did not load. Try again.`))}if(n!==b7||!S){x!==Z.home&&x.dispose(),n===b7&&(x7=null,Z.ph&&r5(Z.ph));return}s&&s!==x&&(a9(s.ph,!0),s.dispose()),Z.ph=e,Z.home=x,Z.walk=x.walk??=new Sb(e,x.grid,sx.labels),x.group.parent||tx.add(x.group),x.group.updateMatrixWorld(!0),a9(e,!1),J.u.uSunOn.value&&!x.shaded&&x.shadow(C8,T8),t=r.id,x7===r&&(x7=null);let A=t&&v7(t)?t:`great`,j=Z.walk.spot(A);s9(A),s9(c.id);do if(await w7(),n!==b7)return;while(Z.want.size);i5(null);let[M,N]=Z.walk.door(c),P=Z.walk.path(N[0],N[1],j.x,j.y)??[[j.x,j.y]],ee=v7(A);Z.space=A,Z.view=ee.type===`terrace`?`balcony`:`inside`,o7([n7(),[p[0]+m[0]*8,p[1]+m[1]*8,h+1.6],[M[0],M[1],h],...P.map(e=>[e[0],e[1],h])],{aim:{yaw:j.yaw,pitch:j.pitch},vmax:12,accel:1.4,slow:.62,v0:2.4},()=>{Z.fly=!1,s9(),T5(`hint`)&&x5(b8()?`Drag to look around. Tap the floor to walk.`:`Drag to look around. Click the floor or use the arrow keys to walk.`)}),l5(ee),u5()}var C7=null,w7=()=>new Promise(requestAnimationFrame),T7=(e,t)=>new Promise(n=>{C7?.done(),C7={trip:t,done:n,steps:E7(e,t)}});function*E7(e,t){let{ph:n}=e,r=e.walk??=new Sb(n,e.grid,sx.labels);yield 0,yield*r.look([...n.rooms,...n.terraces].some(e=>e.id===t.id)?t.id:`great`),yield*e.prepare(X);let{ph:{terraces:i}}=e,a=()=>[[...n.rooms,...i].some(e=>e.id===t.id)?t.id:`great`,i.reduce((e,t)=>t.door.room===`great`||!e?t:e,null).id],o=t=>{if(e.group.parent)return t();tx.add(e.group),e.group.updateMatrixWorld(!0),a9(n,!1);try{return t()}finally{tx.remove(e.group),a9(n,!0)}};J.u.uSunOn.value&&(o(()=>wS(()=>e.shadow(C8,T8))),yield 6),xS=null;for(let t of[0,1]){let n=e.capture(T8,a()[t]),r;for(;!(r=o(()=>wS(()=>n.next()))).done;)yield r.value}}var e9=null,t9=0;function*n9(){yield*ub(X);let e=pb(T8,S8(0,0,236)),t;for(;!(t=wS(()=>e.next())).done;)yield t.value;t.value.dispose()}function r9(e){let t=performance.now(),n=C8.getRenderTarget();X.layers.enable(0),X.layers.enable(1),Y.open();try{do{let t=e9.next();if(t.done)e9=null;else if(t.value===1/0)return;else t9=performance.now();e&&w8.getError()}while(e&&e9&&performance.now()-t<e)}catch(e){console.error(e),e9=null}finally{C8.setRenderTarget(n)}}function i9(){if(w8.isContextLost())return;let e=C7,t=performance.now(),n=Z.trip?6:10,r={done:!0},i=0;X.layers.enable(0),X.layers.enable(1);let a=()=>e.trip.turnNo===b7;try{for(;a()&&!(r=e.steps.next()).done&&(i+=r.value)+performance.now()-t<n;);}catch(e){console.error(e),r={done:!0}}(r.done||!a())&&(C7=null,e.done())}function a9(e,t){ux[e.id]&&(ux[e.id].group.visible=t),cx.skins[e.id].visible=t}function o9(e){if(!hx)return Ex(()=>o9(e));C5();let t=y7(),n=t&&Z.sel===Z.ph;if(e===`inside`)return n?Z.view===`balcony`?m7(`great`):null:S7(Z.sel,Z.sel.terraces.some(e=>e.id===x7?.id)?`great`:void 0);if(e===`balcony`){let e=n?Z.ph:Z.sel,t=e.terraces,r=t.findIndex(e=>e.id===Z.space&&n),i=r>=0?t[(r+1)%t.length]:t[0];return n?m7(i.id):S7(e,i.id)}if(Z.view===e&&!Z.trip)return;b7++,i5(null),Z.fly=!1;let r=t?c7(e===`street`?14:22):[n7()],i=r.at(-1),a=Z.ph;Z.view=e,Z.space=null,E5(null);let o={look:14,accel:1.6,slow:1.35,v0:t?1.4:3,vmax:420};if(e===`street`){let e=[33,12,Math.max(i[2],120)],t=[ix.x,ix.y,ix.z];o7([...r,...l7(i,e),[35,15,Math.min(i[2]+5,180)],[36,22,60],[39,34,14],t],{...o,look:26,aim:e=>e[2]>30?r7(e,[2,0,e[2]*.72]):{yaw:ix.yaw,pitch:ix.pitch}},()=>{c9(),T5(`road`)&&x5(b8()?`Drag to look up. Tap the road to walk.`:`Drag to look up. Click the road or use the arrow keys to walk.`)}),c5(`Street`,`Church Street at Leonard Street, Tribeca`)}else{let t=ax[e](),n=i7(t),a=l7(i,n),s=[...r,...Math.hypot(i[0],i[1])>140&&e===`area`?[]:a,n];i[2]<60&&s.splice(1,0,[38,30,60],[44,40,150]),o7(s,{...o,aim:e=>r7(e,[t.target.x,-t.target.z,t.target.y])},()=>a7(t)),c5(e===`area`?`Lower Manhattan`:``,e===`area`?`21,198 buildings from the city’s own records`:``)}if(t){let e=Z.trip;if(e){let t=d7(null,a)(e);Z.trip=new Cb(e.raw??e.p,{from:t7(),aim:e.aim,...o,vmax:e=>Math.min(o.vmax,t(e))})}}u5()}function s9(e){Z.home&&Z.want.add(e??Z.space)}function c9(){let e=cx.bean.uniforms;if(e.uOn.value)return;e.uEnv.value=null;let t=c9.rt??=new wp(384,{type:g,generateMipmaps:!0,minFilter:c}),n=new ep(.5,4e3,t);n.position.set(20,3,-20);let r=wy.uSSR.value;wy.uSSR.value=0,C8.setRenderTarget(null),nS(0,1),u2(ox,!1);{let{things:e,tree:t}=cx,{crown:r}=sx,i=[e,t,r].map(e=>e.visible);e.visible=r.visible=!1,t.visible=!0,n.update(C8,T8),[e,t,r].forEach((e,t)=>e.visible=i[t])}u2(ox,!0),wy.uSSR.value=r,e.uEnv.value=t.texture,e.uOn.value=1}var l9=new Map,u9=null,d9=0,f9=new pp,p9=new la,m9=new U,h9=()=>(Z.view===`tower`||Z.view===`area`)&&!Z.trip,g9=e=>{let t=v8.getBoundingClientRect();f9.setFromCamera({x:(e.clientX-t.left)/t.width*2-1,y:-((e.clientY-t.top)/t.height)*2+1},X)},_9=()=>{let e=null;for(let t of uv){let[n,r,i,a]=t.plate;p9.min.set(n,t.z,-a),p9.max.set(i,t.z+t.f2f,-r);let o=f9.ray.intersectBox(p9,m9);if(o){let n=o.distanceTo(f9.ray.origin);(!e||n<e.d)&&(e={d:n,ph:t})}}return e?.ph??null},v9=()=>{let e=f9.ray.origin,t=f9.ray.direction;if(Z.view!==`street`||t.y>-.02)return null;let n=-e.y/t.y,r=e.x+t.x*n,i=-(e.z+t.z*n);return n<60&&g7(r,i)?[r,i]:null},y9=()=>{if(!Z.walk||Z.view!==`inside`&&Z.view!==`balcony`)return null;let e=f9.ray.origin,t=f9.ray.direction;if(t.y>-.04)return null;let n=(Z.ph.z-e.y)/t.y,r=e.x+t.x*n,i=-(e.z+t.z*n);if(n>16)return null;let a=Math.ceil(n/.12);for(let r=4;r<a-3;r++){let i=r/a*n,o=Z.walk.at(e.x+t.x*i,-(e.z+t.z*i)),s=e.y+t.y*i-Z.ph.z;if(o&4||o&2&&s<.5)return null}return Z.walk.clear(r,i)>.2?[r,i]:null};v8.addEventListener(`pointerdown`,e=>{if(hx){try{v8.setPointerCapture(e.pointerId)}catch{}if(l9.set(e.pointerId,[e.clientX,e.clientY]),u9={x:e.clientX,y:e.clientY,t:performance.now(),moved:0,slip:e.pointerType===`mouse`?5:11},v8.classList.add(`drag`),nx.yaw=nx.pitch=$.vaz=$.vel=0,yx=performance.now(),l9.size===2){let[e,t]=[...l9.values()];d9=Math.hypot(e[0]-t[0],e[1]-t[1]),u9.moved=99}}}),v8.addEventListener(`pointermove`,e=>{if(!hx)return;let t=l9.get(e.pointerId);if(!t){if(e.pointerType===`mouse`&&!Z.trip){if(g9(e),Z.view===`tower`){let e=_9();e!==Z.hover&&E5(e),v8.classList.toggle(`go`,!!e)}else v8.classList.toggle(`go`,!!(y9()||v9()))}return}let n=e.clientX-t[0],r=e.clientY-t[1];if(l9.set(e.pointerId,[e.clientX,e.clientY]),yx=performance.now(),l9.size===2){let[e,t]=[...l9.values()],n=Math.hypot(e[0]-t[0],e[1]-t[1]);d9&&x9(d9/n),d9=n;return}if(u9&&(u9.moved=Math.max(u9.moved,Math.hypot(e.clientX-u9.x,e.clientY-u9.y))),!u9||u9.moved<u9.slip||Z.trip)return;let i=X.fov*Math.PI/180/vx;h9()?($.az-=n*.0042,$.el+=r*.0036,$.vaz=-n*.0042,$.vel=r*.0036):(Q.yaw+=n*i,Q.pitch+=r*i,nx.yaw=n*i,nx.pitch=r*i)});var b9=e=>{if(!l9.delete(e.pointerId))return;l9.size||v8.classList.remove(`drag`),d9=0;let t=e.type===`pointerup`&&u9&&u9.moved<u9.slip;if(t&&Z.trip)Z.hurry=3.5;else if(t&&performance.now()-u9.t<600){if(g9(e),Z.view===`tower`){let e=_9();e&&S7(e)}else{let e=y9(),t=!e&&v9();e?h7(e[0],e[1]):t&&o7([n7(),..._7(n7(),t)?[]:[[32,27,ix.z]],[t[0],t[1],ix.z]],{aim:{...t7()},vmax:5,slow:.8,accel:1,hold:!0},null)}}l9.size||(u9=null)};v8.addEventListener(`pointerup`,b9),v8.addEventListener(`pointercancel`,b9),v8.addEventListener(`pointerleave`,()=>Z.view===`tower`&&E5(null));function x9(e){h9()?$.rTo=Math.max($.rMin,Math.min($.rMax,$.rTo*e)):rx.to=Math.max(.42,Math.min(1.12,rx.to*e)),yx=performance.now()}v8.addEventListener(`wheel`,e=>{e.preventDefault(),hx&&!Z.trip&&x9(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0016))},{passive:!1});var S9=new Set,C9={},w9={ArrowUp:`f`,KeyW:`f`,ArrowDown:`b`,KeyS:`b`,ArrowLeft:`l`,ArrowRight:`r`,KeyA:`sl`,KeyD:`sr`,KeyQ:`l`,KeyE:`r`};addEventListener(`keydown`,e=>{if(!hx||_8(`#about`).open)return;let t=w9[e.code];t&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.repeat||(C9[t]=performance.now()),S9.add(t),yx=performance.now(),e.preventDefault()),e.key!==`+`&&e.key!==`=`||e.ctrlKey||x9(.85),e.key===`-`&&!e.ctrlKey&&x9(1.18)}),addEventListener(`keyup`,e=>{let t=w9[e.code],n=C9[t];t&&setTimeout(()=>C9[t]===n&&S9.delete(t),Math.max(0,140-performance.now()+n))}),addEventListener(`blur`,()=>S9.clear()),v8.addEventListener(`webglcontextlost`,()=>{e9=null,x5(`One moment, the picture is coming back`,6e5)}),v8.addEventListener(`webglcontextrestored`,()=>{S5(),E9.reset(),d6(),f5=null,e9=n9(),hx&&y5(J.now)});var T9=()=>Math.min(devicePixelRatio||1,1.5),E9=new g8(w8);function eS(){let e=_8(`#stage`).getBoundingClientRect();_x=Math.max(2,Math.round(e.width)),vx=Math.max(2,Math.round(e.height)),tS(),Y.name.uniforms.t.value&&Y.two!==innerWidth<innerHeight*.85&&e7()}function tS(){let e=T9(),t=e*E9.scale,n=Math.round(_x*e),r=Math.round(vx*e);(v8.width!==n||v8.height!==r)&&C8.setSize(n,r,!1),Y.size(Math.round(_x*t),Math.round(vx*t)),X.aspect=_x/vx}var nS=(e,t)=>w8.depthRange(e,t);function rS(e,t){X.near=e,X.far=t,X.updateProjectionMatrix();let[n,r]=Y.jitter,i=X.projectionMatrix.elements;i[8]+=2*n/Y.w,i[9]+=2*r/Y.h,X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function iS(){let e=_x/vx,t=Z.view===`tower`?33:Z.view===`area`?40:Z.view===`street`?62:56,n=Z.view===`tower`?30:Z.view===`area`?40:58,r=e<1.15?Math.min(88,Math.max(t,2*Math.atan(Math.tan(n*Math.PI/360)/e)*180/Math.PI)):t;rS.fov=(rS.fov??r)+(r-(rS.fov??r))*rS.k,Math.abs(r-rS.fov)<.05&&(rS.fov=r),X.fov=rS.fov*rx.v}var aS=new U,oS=new U,sS=0,cS=0,lS=.016,uS=0,dS=0;function fS(e){if(requestAnimationFrame(fS),E9.skip(e,yx>sS))return;let t=Math.min(.25,(e-sS)/1e3);if(sS=e,document.hidden)return;let n=Math.min(.05,t);cS+=n,gx+=n,(pS(n,e)||C7)&&(bx=e),e-bx>12e4&&uS++%2||(E9.step(t*1e3,C7||gx<1||e-Math.max(t9,SS)<250,e-dS>500)&&tS(),lS=n,E9.start(),mS(e),E9.stop())}function pS(e,t){let n=gx<5||l9.size>0||t-yx<1500,r=!1;rx.v+=(rx.to-rx.v)*(1-Math.exp(-e*9)),Math.abs(rx.to-rx.v)<2e-4&&(rx.v=rx.to),rS.k=1-Math.exp(-e*2.8),s7&&(s7.t+=e/.22,s7.t>=1&&s7.mid&&(s7.mid(),Z.view!==`tower`&&(TS.a=0),s7.mid=null),Y.out.uniforms.fade.value=s7.t<1?s7.t:Math.max(0,2-s7.t),s7.t>=2&&(s7=null),n=!0);let i=Y.out.uniforms.old;if(i.value>0&&(i.value=Math.max(0,i.value-e/(y8?.3:1.3)),n=!0),Z.trip){let t=Z.trip,r=t.advance(e*(Z.hurry??1));n=!0,[Q.x,Q.y,Q.z]=r.pos;let i=1-Math.exp(-e*7.5);if(r.done?(Q.yaw=r.yaw,Q.pitch=r.pitch):(Q.yaw+=xb(Q.yaw,r.yaw)*i,Q.pitch+=(r.pitch-Q.pitch)*i),r.done&&Z.trip===t){Z.trip=null;let e=Z.after;Z.after=null,e?.()}}else if(h9()){if(S9.size&&($.az+=((S9.has(`l`)?-1:0)+ +!!S9.has(`r`))*e*.7,$.el+=(+!!S9.has(`f`)-!!S9.has(`b`))*e*.4,n=!0,yx=t),!l9.size){$.az+=$.vaz,$.el+=$.vel;let t=Math.exp(-e*4.2);$.vaz*=t,$.vel*=t}$.el=Math.max($.elMin,Math.min($.elMax,$.el)),$.r+=($.rTo-$.r)*(1-Math.exp(-e*6)),Z.view===`area`&&!y8&&t-yx>3500&&($.az+=e*.022,r=!0);let i=Z.view===`tower`&&!y8?1-wb(gx/4.2):0,a=i7(i?{...$,target:$.target,r:$.r*(1+i*.35),az:$.az-i*.45,el:$.el-i*.1}:$);[Q.x,Q.y,Q.z]=a,Object.assign(Q,r7(a,[$.target.x,-$.target.z,$.target.y])),Math.abs($.rTo-$.r)>.1&&(n=!0)}else{if(!l9.size&&(Math.abs(nx.yaw)>1e-5||Math.abs(nx.pitch)>1e-5)){Q.yaw+=nx.yaw,Q.pitch+=nx.pitch;let t=Math.exp(-e*7);nx.yaw*=t,nx.pitch*=t,n=!0}if(Q.pitch=Math.max(-1.35,Math.min(1.4,Q.pitch)),S9.size){n=!0,Q.yaw+=(+!!S9.has(`l`)-!!S9.has(`r`))*e*1.5;let t=+!!S9.has(`f`)-!!S9.has(`b`),r=+!!S9.has(`sr`)-!!S9.has(`sl`);if((t||r)&&Z.view===`street`){let n=4*e,i=Math.cos(Q.yaw),a=Math.sin(Q.yaw),o=Q.x+(i*t+a*r)*n,s=Q.y+(a*t-i*r)*n;g7(o,s)?(Q.x=o,Q.y=s):g7(o,Q.y)?Q.x=o:g7(Q.x,s)&&(Q.y=s)}if((t||r)&&Z.walk&&Z.view!==`street`&&!Z.fly&&Math.abs(Q.z-Z.ph.z-1.58)<.5){let n=2.5*e,i=Math.cos(Q.yaw),a=Math.sin(Q.yaw),[o,s]=Z.walk.step(Q.x,Q.y,(i*t+a*r)*n,(a*t-i*r)*n);Q.x=o,Q.y=s;let c=Z.walk.space(o,s);c&&c.id!==Z.space&&(Z.space=c.id,Z.view=c.type===`terrace`?`balcony`:`inside`,l5(c),u5(),s9())}}}if(Z.view===`street`&&!Z.trip&&!s7&&c9(),hx)for(let[t,n]of uv.entries()){let r=ux[n.id];if(!r)continue;let i=Z.view===`tower`&&Z.hover?Z.hover===n?1.85:.5:1,a=y8?1:wb((gx-.5-t*.2)/.55);r.lift.value+=(i*a-r.lift.value)*(1-Math.exp(-e*9))}return n&&(dS=t),n||r}function mS(e){X.position.set(Q.x,Q.z,-Q.y),aS.set(Math.cos(Q.yaw)*Math.cos(Q.pitch),Math.sin(Q.pitch),-Math.sin(Q.yaw)*Math.cos(Q.pitch)),X.lookAt(oS.copy(X.position).add(aS)),X.updateMatrixWorld(),l6.value=cS,cx.tick(y8?17:cS,X.position.y),gb.value=2*Math.tan(X.fov*Math.PI/360)/Y.h,sx.tick(cS,Y.h/900,X.position.y,1/gb.value),(lx.group.visible=X.position.y>14)&&lx.tick(cS),iS(),sx.look(X.position,gb.value),E8.material.uniforms.uTime.value=cS,C7||CS(e);let t=Q.z>105&&Math.hypot(Q.x,Q.y)<175;gS.at&&e-gS.at>2e4&&(gS.at=0,f3?.dispose(),f3=null,e3.uMir.value=null,e3.uMirOn.value=0);let n=Math.tan(X.fov*Math.PI/360),r=Z.home?.sight&&Z.home.group.visible?Z.home:null;Y.begin(),T8.matrixWorldAutoUpdate=!0;let i=t?gS(e):null;if(r?.look(Q,n*X.aspect,n),r?.detail(X.position,3.2*n/v8.height),Y.open(),nS(0,1),C7?i9():e9&&!xS&&hx&&e-bx>600&&performance.now()-t9>130&&r9(),C8.clear(),t?(i&&(i.live=!0),sx.only(X.position,r&&Z.home.sight.open),hS((e,t)=>(rS(e,t),X),TS),sx.only(),i&&(i.live=!1)):(rS(Q.z<90?.3:3,6e4),ex.visible=tx.visible=!0,X.layers.enable(0),X.layers.enable(1),C8.render(T8,X)),bS(Z.view,1-Math.exp(-lS*1.4)),Y.settle(Q.x+Q.y*3.1+Q.z*7.7+Q.yaw*91+Q.pitch*173+X.fov*13+_x*.01+(uv.indexOf(Z.hover)+1)*.37,Z.view===`street`),Y.finish(cS,X,t?.06:Q.z<90?.3:3,t?900:6e4,t),X.updateProjectionMatrix(),nC(e),Z.ph&&Z.walk&&(Z.view===`inside`||Z.view===`balcony`)&&!Z.fly){dx.at(Q.x,Q.y,Q.yaw,Math.min(.9,Math.atan(Math.tan(X.fov*Math.PI/360)*X.aspect)));let e=Z.trip&&Z.walk.space(Q.x,Q.y);e?dx.mark(e.id):dx.mark(Z.space)}}function hS(e,t){let n=e(.06,900);ex.visible=!1,tx.visible=!0,nS(0,.5),Z.home?.group.visible&&(n.layers.set(2),T8.overrideMaterial=sb,C8.render(T8,n),T8.overrideMaterial=null,T8.matrixWorldAutoUpdate=!1),n.layers.set(0),C8.render(T8,n),T8.matrixWorldAutoUpdate=!1,n=e(3,6e4),ex.visible=!0,tx.visible=!1,nS(.5,1),C8.render(T8,n),t?.(),n=e(.06,900),ex.visible=!1,tx.visible=!0,n.layers.set(1),nS(0,.5),C8.render(T8,n),ex.visible=!0,nS(0,1)}function gS(e){let t=Z.home?.state===`ready`?Z.home.mirror:null;if(e3.uMirOn.value=0,t&&tx.visible&&(rS(.06,900),t.wanted(X,Y.w,Y.h))){let n=wy.uSSR.value;gS.at=e,wy.uSSR.value=0;{let{x:e,z:n}=t.eye(X).position,[r,,,i]=t.corners;Z.home.show(Z.home.sight.through(t.room,[r.x,-r.z,i.x,-i.z],e,-n)),sx.only({x:e,z:n},Z.home.sight.open)}t.begin(C8),nS(0,1),C8.clear(),hS((e,n)=>(rS(e,n),t.eye(X))),t.end(),sx.only(),wy.uSSR.value=n}return t}var _S={sunset:{inside:[1.42,.94,1,1.1],balcony:[1.4,.98,1,1.05],tower:[1.35,1,1,1.03],street:[1.55,1,1,1.02],area:[1.7,1,1,1]},morning:{inside:[1.9,1,1,1,1.05],balcony:[1,1,1,1,1.1],tower:[1,1,1,1,1.12],street:[2.3,1.05,1,.93,.98],area:[1.05,1,1,1,1.12]},night:{inside:[1.48,.93,1,1.12],balcony:[1.9,.98,1,1.05],tower:[1.75,1,1,1.03],street:[1.75,1,1,1.02],area:[2.2,1,1,1]}},vS={sunset:{inside:-2.85,balcony:-3},morning:{inside:-2.85,balcony:-2.3},night:{inside:-3,balcony:-4.1}},yS=.5;function bS(e,t){let n=_S[J.now][e],r=Y.out.uniforms.wb.value,i=Y.out.uniforms,a=vS[J.now][e];t===1&&(Y.quick=!0),i.ease.value+=((a===void 0?0:yS)-i.ease.value)*t,a!==void 0&&(i.aim.value+=(a-i.aim.value)*t),Y.exposure.value+=(n[0]-Y.exposure.value)*t,r.x+=(n[1]-r.x)*t,r.y+=(n[2]-r.y)*t,r.z+=(n[3]-r.z)*t;let o=Y.out.uniforms.sat;o.value+=((n[4]??1)-o.value)*t}var xS=null,SS=0;function CS(e){let t=Z.home;if(t?.state!==`ready`||!t.probes.length){Z.want.clear(),xS=null;return}for(let e of Z.want)t.probes.includes(e)||Z.want.delete(e);(xS?.home!==t||xS.turn!==t.turn)&&(xS=null);let n=e-bx>500&&!Z.fly,r=Z.want.values().next().value??(n?t.probes[0]:null);r&&(xS??={home:t,turn:t.turn,shots:t.capture(T8,r)},SS=e,wS(()=>xS.shots.next()).done&&(xS=null))}function wS(e){let t=wy.uSSR.value,n=J.u.uDisc.value,r=C8.getRenderTarget(),i=ex.visible,a=tx.visible,o=T8.matrixWorldAutoUpdate;J.u.uDisc.value=0,e3.uMirOn.value=0,wy.uSSR.value=0,ex.visible=tx.visible=T8.matrixWorldAutoUpdate=!0,nS(0,1),u2(ox,!1);try{return e()}finally{u2(ox,!0),wy.uSSR.value=t,J.u.uDisc.value=n,ex.visible=i,tx.visible=a,T8.matrixWorldAutoUpdate=o,C8.setRenderTarget(r)}}function TS(){let e=Y.name.uniforms,t=Z.view===`tower`?wb((gx-.2)/1.6):0;if(TS.a=(TS.a??0)+((Z.trip&&Z.view!==`tower`?0:t)-(TS.a??0))*(1-Math.exp(-lS*3.5)),TS.a<.01)return void Y.nameAt.set(0,0,0,0);let n=_x/vx,r=n<.85?.94:Math.min(.93,.62*Y.nameAspect/n),i=r*n/Y.nameAspect;oS.set(0,233,0).project(X),e.box.value.set(($.az+1.92)*.12-2*Y.jitter[0]/Y.w,oS.y+i*(Y.two?b8()?-.5:.02:.42),r,i),e.a.value=TS.a,Y.nameAt.set(e.box.value.x+2*Y.jitter[0]/Y.w,e.box.value.y+2*Y.jitter[1]/Y.h,r*1.01,i*1.02),C8.render(Y.nameScene,Y.cam)}function ES(e){if(e-nC.at<300&&nC.w===_x&&nC.h===vx)return nC.keep;nC.at=e,nC.w=_x,nC.h=vx;let t=_8(`#stage`).getBoundingClientRect(),n=e=>{let n=_8(e),r=n.getBoundingClientRect();return r.width&&!n.classList.contains(`off`)?[r.left-t.left-6,r.top-t.top-2,r.right-t.left+6,r.bottom-t.top+2]:null},r=n(`#hours`);return nC.keep={top:Math.max(54,(n(`#head`)?.[3]??0)+2,r&&vx>250&&r[1]<vx*.35?r[3]+2:0),boxes:[n(`#head`),n(`#about-open`),r,n(`#views`),n(`#title`)].filter(Boolean)}}function eC(e){let t=Z.ph;if(Z.view!==`balcony`||!t)return!0;let n=X.position.x,r=-X.position.z,i=e.x-n||1e-9,a=-e.z-r||1e-9,o=([e,t,o,s])=>{let c=[(e-n)/i,(o-n)/i].sort((e,t)=>e-t),l=[(t-r)/a,(s-r)/a].sort((e,t)=>e-t),u=[Math.max(0,c[0],l[0]),Math.min(1,c[1],l[1])];return u[0]<u[1]?u:null};if(uv.some(e=>e!==t&&e.floor===t.floor&&o(e.plate)))return!1;let s=o(t.plate);return!s||X.position.y+(e.y-X.position.y)*s[1]<t.z+t.ceiling&&t.rooms.some(e=>{let t=o(e.r);return t&&Math.abs(t[0]-s[0])+Math.abs(t[1]-s[1])<1e-6})}function tC(e){let{x:t,y:n,z:r}=X.position,i=e.x-t,a=e.z-r,o=Math.hypot(i,a);return mx.some(({p:s})=>{if(s.y<200)return!1;let c=((s.x-t)*i+(s.z-r)*a)/(o*o),l=Math.abs((s.x-t)*a-(s.z-r)*i)/o;return c>0&&c<.98&&l<45&&n+(e.y-n)*c<s.y*.75})}function nC(e){let t=(Z.view===`area`||Z.view===`balcony`)&&!Z.trip;if(!t&&!nC.on&&Z.view!==`tower`){nC.home&&(mx.home.style.opacity=nC.home=0);return}nC.on=t;let n=[],r=ES(e),i=(e,t,n,i)=>!r.boxes.some(r=>e+n>r[0]&&e<r[2]&&t+i>r[1]&&t<r[3]),a=(e,t,n)=>e.style.transform=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px)`,o=()=>(oS.x+1)/2*_x,s=()=>(1-oS.y)/2*vx,c=mx.home,l=Z.view===`tower`&&!Z.trip?Z.hover:null,u=l?`Penthouse ${l.id.slice(2)}`:Z.view===`area`&&t?`56 Leonard Street`:``;if(u){c.textContent!==u&&(c.textContent=u);let e=c.offsetWidth;if(l){oS.set((l.plate[0]+l.plate[2])/2,l.z+l.f2f/2,-(l.plate[1]+l.plate[3])/2).project(X);let t=Math.min(_x-e-20,o()+vx*.3),n=Math.max(12,o()-vx*.3-e),u=s()-14;a(c,...[[t,u],[n,u],[t,r.top]].find(t=>i(...t,e,28))??[t,u])}else{oS.set(0,262,0).project(X);let t=Math.max(r.top,s()-34);a(c,o()-e/2,t),n.push([o(),t+4,e])}}c.style.opacity=nC.home=+!!u;for(let e of mx){let c=e.w??=e.e.offsetWidth,l=t&&oS.copy(e.p).applyMatrix4(X.matrixWorldInverse).z<0;if(l&&=(oS.applyMatrix4(X.projectionMatrix),Math.abs(oS.x)<.94&&oS.y>-.9&&oS.y<1.4&&eC(e.p)&&!tC(e.p))){let t=o(),u=Math.max(r.top,s()-48);(l=t>c/2+6&&t<_x-c/2-6&&i(t-c/2,u,c,18)&&!n.some(e=>Math.abs(e[0]-t)<(e[2]+c)/2+14&&Math.abs(e[1]-u)<30))&&(n.push([t,u,c]),a(e.e,t-c/2,u))}e.e.style.opacity=+!!l}}(function(){dx=new i8(_8(`#plan`),(e,t)=>p7(e,t)),fx=a8(_8(`#homes`),uv,{pick:e=>f7(e),hover:e=>E5(e)});let e=document.createElement(`div`);e.className=`chips`;for(let t of uv){let n=document.createElement(`button`);n.type=`button`,n.textContent=t.id.slice(2),n.setAttribute(`aria-label`,`Penthouse ${t.id.slice(2)}`),n.onclick=()=>f7(t),e.append(n),px[t.id]=n}let t=()=>{let t=b8();_8(`#homes`).replaceChildren(t?e:_8(`#homes svg`)??n),n5()},n=_8(`#homes svg`);t(),addEventListener(`resize`,t),document.querySelectorAll(`#views button`).forEach(e=>e.onclick=()=>o9(e.dataset.view)),_8(`#enter`).onclick=()=>S7(Z.sel),_8(`#about-open`).onclick=()=>_8(`#about`).showModal(),_8(`#fold`).onclick=()=>{let e=document.body.classList.toggle(`folded`);_8(`#fold`).textContent=e?`Show plan`:`Hide plan`,_8(`#fold`).setAttribute(`aria-expanded`,!e)},new ResizeObserver(()=>dx.draw(!1)).observe(_8(`#plan`)),r5(uv[0])})(),eS(),new ResizeObserver(eS).observe(_8(`#stage`)),async function(){let e=[],t=0;requestAnimationFrame(function n(r){t&&e.push(r-t),t=r,!hx&&e.length<400&&requestAnimationFrame(n)});let n=(...e)=>{for(let t of e)C8.compile(t,X,T8)};ay(e5().t??`sunset`),m5(J.now);let r=u6(C8).then(()=>(Sx(),Promise.all(uv.map(async e=>{ux[e.id]=await vb(e),n(ux[e.id].group),Sx()})))),i,a=e5().h[0]===`street`,o=Promise.all([c2(n).then(e=>{sx=e,n(e.group),Sx(`Raising the tower`)}),fy(C8,Sx,a).then(e=>i=e),Y.load(),r]);a&&(xx.of+=5),cx=v4(uv),lx=E4(),n(E8,cx.shaft,cx.crown,cx.street,lx.group),await o,cx.plant(sx.trees),i(v5).then(()=>cx.bean.uniforms.uOn.value=0),tx.add(cx.shaft,cx.crown),ex.add(cx.street,sx.group,lx.group);for(let{id:e}of uv)ux[e].lift.value=+!!y8,cx.crown.add(ux[e].group);mx=sx.labels.map(([e,t,n,r])=>{let i=document.createElement(`span`);return i.textContent=e,_8(`#tags`).append(i),{e:i,n:e,p:S8(t,n,r)}});let s=document.createElement(`span`);s.className=`home`,_8(`#tags`).append(s),mx.home=s,await document.fonts.load(`800 100px "Archivo Variable"`).catch(()=>{}),e7(),Sx(`Turning on the lights`),a7(ax.tower(),!0),ex.traverse(e=>[`zebra`,`pave`,`roads`,`land`,`water`,`sky`].includes(e.name)&&ox.push(e)),u2(ox,!0);for(let e of[ex,tx])e.updateMatrixWorld(!0);(e9=n9()).next(),await C8.compileAsync(T8,X),y5(J.now),hx=!0,gx=0,pS(0,0),mS(0),await w7(),r9(500),Sx(),_8(`#load`).classList.add(`off`),document.body.classList.add(`ready`),wx?(S5(),c5(``,``),u5(),wx()):t5()||(c5(``,``),u5()),p5&&h5(p5),addEventListener(`hashchange`,t5),E9.know(e),requestAnimationFrame(fS)}().catch(e=>{console.error(e),Tx=!0,S5(),_8(`#load-text`).textContent=Cx});