(()=>{var Ws=Uint8Array.fromBase64||(()=>{for(var r=new Uint8Array(128),t=0;t<64;t++)r[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,i=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),s=0,a=0;s<n;){var o=r[e.charCodeAt(s++)],c=r[e.charCodeAt(s++)],l=r[e.charCodeAt(s++)],h=r[e.charCodeAt(s++)];i[a++]=o<<2|c>>4,i[a++]=c<<4|l>>2,i[a++]=l<<6|h}return i}})();var fs=0,ps=1,ms=2,gs=3,_s=4,xs=5,vs=6,ys=7;var Ms=300;var Zi=1e3,un=1001,Ki=1002;var lr=1006;var cr=1008;var hr=1009;var ur=1015;var dr=1023;var mn=2300,ii=2301,ei=2302,ji=2400,Qi=2401,ts=2402;var Ss="",Wt="srgb",es="srgb-linear",ns="linear",ni="srgb";var is=35044;var Xe=2e3,ss=2001;var Ye=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fi=Math.PI/180,rs=180/Math.PI;function wn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[r&255]+bt[r>>8&255]+bt[r>>16&255]+bt[r>>24&255]+"-"+bt[t&255]+bt[t>>8&255]+"-"+bt[t>>16&15|64]+bt[t>>24&255]+"-"+bt[e&63|128]+bt[e>>8&255]+"-"+bt[e>>16&255]+bt[e>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function nt(r,t,e){return Math.max(t,Math.min(e,r))}function $r(r,t){return(r%t+t)%t}function Oi(r,t,e){return(1-e)*r+e*t}function an(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function It(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var k=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=nt(this.x,t.x,e.x),this.y=nt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=nt(this.x,t,e),this.y=nt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[a+0],d=s[a+1],p=s[a+2],g=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(u!==g||c!==f||l!==d||h!==p){let y=1-o,A=c*f+l*d+h*p+u*g,b=A>=0?1:-1,T=1-A*A;if(T>Number.EPSILON){let F=Math.sqrt(T),G=Math.atan2(F,A*b);y=Math.sin(y*G)/F,o=Math.sin(o*G)/F}let E=o*b;if(c=c*y+f*E,l=l*y+d*E,h=h*y+p*E,u=u*y+g*E,y===1-o){let F=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=F,l*=F,h*=F,u*=F}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),f=c(n/2),d=c(i/2),p=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xs.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xs.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=nt(this.x,t.x,e.x),this.y=nt(this.y,t.y,e.y),this.z=nt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=nt(this.x,t,e),this.y=nt(this.y,t,e),this.z=nt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bi.copy(this).projectOnVector(t),this.sub(Bi)}reflect(t){return this.sub(Bi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bi=new S,Xs=new ue,$=class r{constructor(t,e,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=i[0],y=i[3],A=i[6],b=i[1],T=i[4],E=i[7],F=i[2],G=i[5],H=i[8];return s[0]=a*g+o*b+c*F,s[3]=a*y+o*T+c*G,s[6]=a*A+o*E+c*H,s[1]=l*g+h*b+u*F,s[4]=l*y+h*T+u*G,s[7]=l*A+h*E+u*H,s[2]=f*g+d*b+p*F,s[5]=f*y+d*T+p*G,s[8]=f*A+d*E+p*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*s,d=l*s-a*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(i*l-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=f*g,t[4]=(h*e-i*c)*g,t[5]=(i*s-o*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zi.makeScale(t,e)),this}rotate(t){return this.premultiply(zi.makeRotation(-t)),this}translate(t,e){return this.premultiply(zi.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zi=new $;function fr(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function as(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var qs={};function os(r){r in qs||(qs[r]=!0,console.warn(r))}var Ys=new $().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$s=new $().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jr(){let r={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ni&&(i.r=ce(i.r),i.g=ce(i.g),i.b=ce(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ni&&(i.r=qe(i.r),i.g=qe(i.g),i.b=qe(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ss?ns:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[es]:{primaries:t,whitePoint:n,transfer:ns,toXYZ:Ys,fromXYZ:$s,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:t,whitePoint:n,transfer:ni,toXYZ:Ys,fromXYZ:$s,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),r}var Gt=Jr();function ce(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qe(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Oe,si=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oe===void 0&&(Oe=as("canvas")),Oe.width=t.width,Oe.height=t.height;let i=Oe.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Oe}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=as("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ce(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ce(e[n]/255)*255):e[n]=ce(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zr=0,ri=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zr++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ki(i[a].image)):s.push(ki(i[a]))}else s=ki(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ki(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?si.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kr=0,Vi=new S,$e=class r extends Ye{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=un,i=un,s=lr,a=cr,o=dr,c=hr,l=r.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kr++}),this.uuid=wn(),this.name="",this.source=new ri(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new k(0,0),this.repeat=new k(1,1),this.center=new k(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vi).x}get height(){return this.source.getSize(Vi).y}get depth(){return this.source.getSize(Vi).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ms)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case Ki:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case Ki:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Ms;$e.DEFAULT_ANISOTROPY=1;var ve=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jt):Jt.fromBufferAttribute(s,a),Jt.applyMatrix4(t.matrixWorld),this.expandByPoint(Jt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wn.copy(n.boundingBox)),Wn.applyMatrix4(t.matrixWorld),this.union(Wn)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jt),Jt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(on),Xn.subVectors(this.max,on),Be.subVectors(t.a,on),ze.subVectors(t.b,on),ke.subVectors(t.c,on),pe.subVectors(ze,Be),me.subVectors(ke,ze),Te.subVectors(Be,ke);let e=[0,-pe.z,pe.y,0,-me.z,me.y,0,-Te.z,Te.y,pe.z,0,-pe.x,me.z,0,-me.x,Te.z,0,-Te.x,-pe.y,pe.x,0,-me.y,me.x,0,-Te.y,Te.x,0];return!Hi(e,Be,ze,ke,Xn)||(e=[1,0,0,0,1,0,0,0,1],!Hi(e,Be,ze,ke,Xn))?!1:(qn.crossVectors(pe,me),e=[qn.x,qn.y,qn.z],Hi(e,Be,ze,ke,Xn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oe=[new S,new S,new S,new S,new S,new S,new S,new S],Jt=new S,Wn=new ve,Be=new S,ze=new S,ke=new S,pe=new S,me=new S,Te=new S,on=new S,Xn=new S,qn=new S,we=new S;function Hi(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){we.fromArray(r,s);let o=i.x*Math.abs(we.x)+i.y*Math.abs(we.y)+i.z*Math.abs(we.z),c=t.dot(we),l=e.dot(we),h=n.dot(we);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jr=new ve,ln=new S,Gi=new S,ai=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jr.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ln.subVectors(t,this.center);let e=ln.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ln,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ln.copy(t.center).add(Gi)),this.expandByPoint(ln.copy(t.center).sub(Gi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}};var Pt=class r{constructor(t,e,n,i,s,a,o,c,l,h,u,f,d,p,g,y){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,u,f,d,p,g,y)}set(t,e,n,i,s,a,o,c,l,h,u,f,d,p,g,y){let A=this.elements;return A[0]=t,A[4]=e,A[8]=n,A[12]=i,A[1]=s,A[5]=a,A[9]=o,A[13]=c,A[2]=l,A[6]=h,A[10]=u,A[14]=f,A[3]=d,A[7]=p,A[11]=g,A[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ve.setFromMatrixColumn(t,0).length(),s=1/Ve.setFromMatrixColumn(t,1).length(),a=1/Ve.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-g*l,e[9]=-o*c,e[2]=g-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,g=l*u;e[0]=f+g*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=g+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,g=l*u;e[0]=f-g*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,g=o*l;e[0]=c*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qr,t,ta)}lookAt(t,e,n){let i=this.elements;return Nt.subVectors(t,e),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),ge.crossVectors(n,Nt),ge.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),ge.crossVectors(n,Nt)),ge.normalize(),Yn.crossVectors(Nt,ge),i[0]=ge.x,i[4]=Yn.x,i[8]=Nt.x,i[1]=ge.y,i[5]=Yn.y,i[9]=Nt.y,i[2]=ge.z,i[6]=Yn.z,i[10]=Nt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],y=n[10],A=n[14],b=n[3],T=n[7],E=n[11],F=n[15],G=i[0],H=i[4],V=i[8],J=i[12],q=i[1],Z=i[5],Rt=i[9],at=i[13],xt=i[2],_=i[6],v=i[10],m=i[14],M=i[3],x=i[7],L=i[11],R=i[15];return s[0]=a*G+o*q+c*xt+l*M,s[4]=a*H+o*Z+c*_+l*x,s[8]=a*V+o*Rt+c*v+l*L,s[12]=a*J+o*at+c*m+l*R,s[1]=h*G+u*q+f*xt+d*M,s[5]=h*H+u*Z+f*_+d*x,s[9]=h*V+u*Rt+f*v+d*L,s[13]=h*J+u*at+f*m+d*R,s[2]=p*G+g*q+y*xt+A*M,s[6]=p*H+g*Z+y*_+A*x,s[10]=p*V+g*Rt+y*v+A*L,s[14]=p*J+g*at+y*m+A*R,s[3]=b*G+T*q+E*xt+F*M,s[7]=b*H+T*Z+E*_+F*x,s[11]=b*V+T*Rt+E*v+F*L,s[15]=b*J+T*at+E*m+F*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],y=t[11],A=t[15];return p*(+s*c*u-i*l*u-s*o*f+n*l*f+i*o*d-n*c*d)+g*(+e*c*d-e*l*f+s*a*f-i*a*d+i*l*h-s*c*h)+y*(+e*l*u-e*o*d-s*a*u+n*a*d+s*o*h-n*l*h)+A*(-i*o*h-e*c*u+e*o*f+i*a*u-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],y=t[14],A=t[15],b=u*y*l-g*f*l+g*c*d-o*y*d-u*c*A+o*f*A,T=p*f*l-h*y*l-p*c*d+a*y*d+h*c*A-a*f*A,E=h*g*l-p*u*l+p*o*d-a*g*d-h*o*A+a*u*A,F=p*u*c-h*g*c-p*o*f+a*g*f+h*o*y-a*u*y,G=e*b+n*T+i*E+s*F;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return t[0]=b*H,t[1]=(g*f*s-u*y*s-g*i*d+n*y*d+u*i*A-n*f*A)*H,t[2]=(o*y*s-g*c*s+g*i*l-n*y*l-o*i*A+n*c*A)*H,t[3]=(u*c*s-o*f*s-u*i*l+n*f*l+o*i*d-n*c*d)*H,t[4]=T*H,t[5]=(h*y*s-p*f*s+p*i*d-e*y*d-h*i*A+e*f*A)*H,t[6]=(p*c*s-a*y*s-p*i*l+e*y*l+a*i*A-e*c*A)*H,t[7]=(a*f*s-h*c*s+h*i*l-e*f*l-a*i*d+e*c*d)*H,t[8]=E*H,t[9]=(p*u*s-h*g*s-p*n*d+e*g*d+h*n*A-e*u*A)*H,t[10]=(a*g*s-p*o*s+p*n*l-e*g*l-a*n*A+e*o*A)*H,t[11]=(h*o*s-a*u*s-h*n*l+e*u*l+a*n*d-e*o*d)*H,t[12]=F*H,t[13]=(h*g*i-p*u*i+p*n*f-e*g*f-h*n*y+e*u*y)*H,t[14]=(p*o*i-a*g*i-p*n*c+e*g*c+a*n*y-e*o*y)*H,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*f+e*o*f)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,f=s*l,d=s*h,p=s*u,g=a*h,y=a*u,A=o*u,b=c*l,T=c*h,E=c*u,F=n.x,G=n.y,H=n.z;return i[0]=(1-(g+A))*F,i[1]=(d+E)*F,i[2]=(p-T)*F,i[3]=0,i[4]=(d-E)*G,i[5]=(1-(f+A))*G,i[6]=(y+b)*G,i[7]=0,i[8]=(p+T)*H,i[9]=(y-b)*H,i[10]=(1-(f+g))*H,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ve.set(i[0],i[1],i[2]).length(),a=Ve.set(i[4],i[5],i[6]).length(),o=Ve.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Zt.copy(this);let l=1/s,h=1/a,u=1/o;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=h,Zt.elements[5]*=h,Zt.elements[6]*=h,Zt.elements[8]*=u,Zt.elements[9]*=u,Zt.elements[10]*=u,e.setFromRotationMatrix(Zt),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Xe,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,g;if(c)p=s/(a-s),g=a*s/(a-s);else if(o===Xe)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ss)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Xe,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,g;if(c)p=1/(a-s),g=a/(a-s);else if(o===Xe)p=-2/(a-s),g=-(a+s)/(a-s);else if(o===ss)p=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ve=new S,Zt=new Pt,Qr=new S(0,0,0),ta=new S(1,1,1),ge=new S,Yn=new S,Nt=new S,Js=new Pt,Zs=new ue,gn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Js.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Js,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zs.setFromEuler(this),this.setFromQuaternion(Zs,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var oi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ea=0,Ks=new S,He=new ue,le=new Pt,$n=new S,cn=new S,na=new S,ia=new ue,js=new S(1,0,0),Qs=new S(0,1,0),tr=new S(0,0,1),er={type:"added"},sa={type:"removed"},Ge={type:"childadded",child:null},Wi={type:"childremoved",child:null},de=class r extends Ye{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ea++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new S,e=new gn,n=new ue,i=new S(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new $}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return He.setFromAxisAngle(t,e),this.quaternion.multiply(He),this}rotateOnWorldAxis(t,e){return He.setFromAxisAngle(t,e),this.quaternion.premultiply(He),this}rotateX(t){return this.rotateOnAxis(js,t)}rotateY(t){return this.rotateOnAxis(Qs,t)}rotateZ(t){return this.rotateOnAxis(tr,t)}translateOnAxis(t,e){return Ks.copy(t).applyQuaternion(this.quaternion),this.position.add(Ks.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(js,t)}translateY(t){return this.translateOnAxis(Qs,t)}translateZ(t){return this.translateOnAxis(tr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(le.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$n.copy(t):$n.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),cn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?le.lookAt(cn,$n,this.up):le.lookAt($n,cn,this.up),this.quaternion.setFromRotationMatrix(le),i&&(le.extractRotation(i.matrixWorld),He.setFromRotationMatrix(le),this.quaternion.premultiply(He.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(er),Ge.child=t,this.dispatchEvent(Ge),Ge.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sa),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),le.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),le.multiply(t.parent.matrixWorld)),t.applyMatrix4(le),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(er),Ge.child=t,this.dispatchEvent(Ge),Ge.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cn,t,na),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cn,ia,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};de.DEFAULT_UP=new S(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_e={h:0,s:0,l:0},Jn={h:0,s:0,l:0};function Xi(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Gt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Gt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Gt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Gt.workingColorSpace){if(t=$r(t,1),e=nt(e,0,1),n=nt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Xi(a,s,t+1/3),this.g=Xi(a,s,t),this.b=Xi(a,s,t-1/3)}return Gt.colorSpaceToWorking(this,i),this}setStyle(t,e=Wt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wt){let n=pr[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ce(t.r),this.g=ce(t.g),this.b=ce(t.b),this}copyLinearToSRGB(t){return this.r=qe(t.r),this.g=qe(t.g),this.b=qe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wt){return Gt.workingToColorSpace(At.copy(this),t),Math.round(nt(At.r*255,0,255))*65536+Math.round(nt(At.g*255,0,255))*256+Math.round(nt(At.b*255,0,255))}getHexString(t=Wt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Gt.workingColorSpace){Gt.workingToColorSpace(At.copy(this),e);let n=At.r,i=At.g,s=At.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Gt.workingColorSpace){return Gt.workingToColorSpace(At.copy(this),e),t.r=At.r,t.g=At.g,t.b=At.b,t}getStyle(t=Wt){Gt.workingToColorSpace(At.copy(this),t);let e=At.r,n=At.g,i=At.b;return t!==Wt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(_e),this.setHSL(_e.h+t,_e.s+e,_e.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_e),t.getHSL(Jn);let n=Oi(_e.h,Jn.h,e),i=Oi(_e.s,Jn.s,e),s=Oi(_e.l,Jn.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new _t;_t.NAMES=pr;var ft=new S,Zn=new k,ra=0,he=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ra++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=is,this.updateRanges=[],this.gpuType=ur,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix3(t),this.setXY(e,Zn.x,Zn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ft.fromBufferAttribute(this,e),ft.applyMatrix3(t),this.setXYZ(e,ft.x,ft.y,ft.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ft.fromBufferAttribute(this,e),ft.applyMatrix4(t),this.setXYZ(e,ft.x,ft.y,ft.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ft.fromBufferAttribute(this,e),ft.applyNormalMatrix(t),this.setXYZ(e,ft.x,ft.y,ft.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ft.fromBufferAttribute(this,e),ft.transformDirection(t),this.setXYZ(e,ft.x,ft.y,ft.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=an(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=It(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=an(e,this.array)),e}setX(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=an(e,this.array)),e}setY(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=an(e,this.array)),e}setZ(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=an(e,this.array)),e}setW(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=It(e,this.array),n=It(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=It(e,this.array),n=It(n,this.array),i=It(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=It(e,this.array),n=It(n,this.array),i=It(i,this.array),s=It(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==is&&(t.usage=this.usage),t}};var li=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ci=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Je=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},aa=0,Ht=new Pt,qi=new de,We=new S,Ft=new ve,hn=new ve,gt=new S,hi=class r extends Ye{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aa++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fr(t)?ci:li)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ht.makeRotationFromQuaternion(t),this.applyMatrix4(Ht),this}rotateX(t){return Ht.makeRotationX(t),this.applyMatrix4(Ht),this}rotateY(t){return Ht.makeRotationY(t),this.applyMatrix4(Ht),this}rotateZ(t){return Ht.makeRotationZ(t),this.applyMatrix4(Ht),this}translate(t,e,n){return Ht.makeTranslation(t,e,n),this.applyMatrix4(Ht),this}scale(t,e,n){return Ht.makeScale(t,e,n),this.applyMatrix4(Ht),this}lookAt(t){return qi.lookAt(t),qi.updateMatrix(),this.applyMatrix4(qi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(We).negate(),this.translate(We.x,We.y,We.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Ft.setFromBufferAttribute(s),this.morphTargetsRelative?(gt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(gt),gt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(gt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){let n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];hn.setFromBufferAttribute(o),this.morphTargetsRelative?(gt.addVectors(Ft.min,hn.min),Ft.expandByPoint(gt),gt.addVectors(Ft.max,hn.max),Ft.expandByPoint(gt)):(Ft.expandByPoint(hn.min),Ft.expandByPoint(hn.max))}Ft.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)gt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(gt));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)gt.fromBufferAttribute(o,l),c&&(We.fromBufferAttribute(t,l),gt.add(We)),i=Math.max(i,n.distanceToSquared(gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let V=0;V<n.count;V++)o[V]=new S,c[V]=new S;let l=new S,h=new S,u=new S,f=new k,d=new k,p=new k,g=new S,y=new S;function A(V,J,q){l.fromBufferAttribute(n,V),h.fromBufferAttribute(n,J),u.fromBufferAttribute(n,q),f.fromBufferAttribute(s,V),d.fromBufferAttribute(s,J),p.fromBufferAttribute(s,q),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let Z=1/(d.x*p.y-p.x*d.y);isFinite(Z)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(Z),y.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(Z),o[V].add(g),o[J].add(g),o[q].add(g),c[V].add(y),c[J].add(y),c[q].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let V=0,J=b.length;V<J;++V){let q=b[V],Z=q.start,Rt=q.count;for(let at=Z,xt=Z+Rt;at<xt;at+=3)A(t.getX(at+0),t.getX(at+1),t.getX(at+2))}let T=new S,E=new S,F=new S,G=new S;function H(V){F.fromBufferAttribute(i,V),G.copy(F);let J=o[V];T.copy(J),T.sub(F.multiplyScalar(F.dot(J))).normalize(),E.crossVectors(G,J);let Z=E.dot(c[V])<0?-1:1;a.setXYZW(V,T.x,T.y,T.z,Z)}for(let V=0,J=b.length;V<J;++V){let q=b[V],Z=q.start,Rt=q.count;for(let at=Z,xt=Z+Rt;at<xt;at+=3)H(t.getX(at+0)),H(t.getX(at+1)),H(t.getX(at+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new S,s=new S,a=new S,o=new S,c=new S,l=new S,h=new S,u=new S;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),g=t.getX(f+1),y=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,y),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gt.fromBufferAttribute(t,e),gt.normalize(),t.setXYZ(e,gt.x,gt.y,gt.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let g=0,y=c.length;g<y;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*h;for(let A=0;A<h;A++)f[p++]=l[d++]}return new he(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};function mr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Et(r){let t={};for(let e=0;e<r.length;e++){let n=mr(r[e]);for(let i in n)t[i]=n[i]}return t}var ui=class extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xe=new S,nr=new k,ir=new k,_n=class extends ui{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Fi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xe.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xe.x,xe.y).multiplyScalar(-t/xe.z),xe.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xe.x,xe.y).multiplyScalar(-t/xe.z)}getViewSize(t,e){return this.getViewBounds(t,nr,ir),e.subVectors(ir,nr)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fi*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ze=class extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ot=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=e||(a.isVector2?new k:new S);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new S,i=[],s=[],a=[],o=new S,c=new Pt;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new S)}s[0]=new S,a[0]=new S;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(nt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(nt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ke=class extends Ot{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new k){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},di=class extends Ke{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bs(){let r=0,t=0,e=0,n=0;function i(s,a,o,c){r=s,t=o,e=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let f=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+n*o}}}var Kn=new S,Yi=new bs,$i=new bs,Ji=new bs,fi=class extends Ot{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new S){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%s]:(Kn.subVectors(i[0],i[1]).add(i[0]),l=Kn);let u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Kn.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Kn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),y<1e-4&&(y=g),Yi.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,g,y),$i.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,g,y),Ji.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,g,y)}else this.curveType==="catmullrom"&&(Yi.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),$i.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ji.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Yi.calc(c),$i.calc(c),Ji.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new S().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sr(r,t,e,n,i){let s=(n-t)*.5,a=(i-e)*.5,o=r*r,c=r*o;return(2*e-2*n+s+a)*c+(-3*e+3*n-2*s-a)*o+s*r+e}function oa(r,t){let e=1-r;return e*e*t}function la(r,t){return 2*(1-r)*r*t}function ca(r,t){return r*r*t}function fn(r,t,e,n){return oa(r,t)+la(r,e)+ca(r,n)}function ha(r,t){let e=1-r;return e*e*e*t}function ua(r,t){let e=1-r;return 3*e*e*r*t}function da(r,t){return 3*(1-r)*r*r*t}function fa(r,t){return r*r*r*t}function pn(r,t,e,n,i){return ha(r,t)+ua(r,e)+da(r,n)+fa(r,i)}var xn=class extends Ot{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(pn(t,i.x,s.x,a.x,o.x),pn(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pi=class extends Ot{constructor(t=new S,e=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new S){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(pn(t,i.x,s.x,a.x,o.x),pn(t,i.y,s.y,a.y,o.y),pn(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vn=class extends Ot{constructor(t=new k,e=new k){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mi=class extends Ot{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yn=class extends Ot{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(fn(t,i.x,s.x,a.x),fn(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gi=class extends Ot{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(fn(t,i.x,s.x,a.x),fn(t,i.y,s.y,a.y),fn(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mn=class extends Ot{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new k){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(sr(o,c.x,l.x,h.x,u.x),sr(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this}},ls=Object.freeze({__proto__:null,ArcCurve:di,CatmullRomCurve3:fi,CubicBezierCurve:xn,CubicBezierCurve3:pi,EllipseCurve:Ke,LineCurve:vn,LineCurve3:mi,QuadraticBezierCurve:yn,QuadraticBezierCurve3:gi,SplineCurve:Mn}),_i=class extends Ot{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ls[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ls[i.type]().fromJSON(i))}return this}},Re=class extends _i{constructor(t){super(),this.type="Path",this.currentPoint=new k,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vn(this.currentPoint.clone(),new k(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new yn(this.currentPoint.clone(),new k(t,e),new k(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new xn(this.currentPoint.clone(),new k(t,e),new k(n,i),new k(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mn(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,a,o,c),this}absellipse(t,e,n,i,s,a,o,c){let l=new Ke(t,e,n,i,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},je=class extends Re{constructor(t){super(t),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Re().fromJSON(i))}return this}};function pa(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=gr(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=va(r,t,s,e)),r.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=r[f],p=r[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Sn(s,a,e,o,c,l,0),a}function gr(r,t,e,n,i){let s;if(i===Ia(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=rr(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=rr(a/n|0,r[a],r[a+1],s);return s&&Qe(s,s.next)&&(An(s),s=s.next),s}function Ie(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Qe(e,e.next)||ht(e.prev,e,e.next)===0)){if(An(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sn(r,t,e,n,i,s,a){if(!r)return;!a&&s&&Aa(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?ga(r,n,i,s):ma(r)){t.push(c.i,r.i,l.i),An(r),r=l.next,o=l.next;continue}if(r=l,r===o){a?a===1?(r=_a(Ie(r),t),Sn(r,t,e,n,i,s,2)):a===2&&xa(r,t,e,n,i,s):Sn(Ie(r),t,e,n,i,s,1);break}}}function ma(r){let t=r.prev,e=r,n=r.next;if(ht(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(i,s,a),u=Math.min(o,c,l),f=Math.max(i,s,a),d=Math.max(o,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&dn(i,o,s,c,a,l,p.x,p.y)&&ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ga(r,t,e,n){let i=r.prev,s=r,a=r.next;if(ht(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,u=s.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),g=Math.max(o,c,l),y=Math.max(h,u,f),A=cs(d,p,t,e,n),b=cs(g,y,t,e,n),T=r.prevZ,E=r.nextZ;for(;T&&T.z>=A&&E&&E.z<=b;){if(T.x>=d&&T.x<=g&&T.y>=p&&T.y<=y&&T!==i&&T!==a&&dn(o,h,c,u,l,f,T.x,T.y)&&ht(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=d&&E.x<=g&&E.y>=p&&E.y<=y&&E!==i&&E!==a&&dn(o,h,c,u,l,f,E.x,E.y)&&ht(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=A;){if(T.x>=d&&T.x<=g&&T.y>=p&&T.y<=y&&T!==i&&T!==a&&dn(o,h,c,u,l,f,T.x,T.y)&&ht(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=b;){if(E.x>=d&&E.x<=g&&E.y>=p&&E.y<=y&&E!==i&&E!==a&&dn(o,h,c,u,l,f,E.x,E.y)&&ht(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function _a(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Qe(n,i)&&xr(n,e,e.next,i)&&bn(n,i)&&bn(i,n)&&(t.push(n.i,e.i,i.i),An(e),An(e.next),e=r=i),e=e.next}while(e!==r);return Ie(e)}function xa(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wa(a,o)){let c=vr(a,o);a=Ie(a,a.next),c=Ie(c,c.next),Sn(a,t,e,n,i,s,0),Sn(c,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function va(r,t,e,n){let i=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,c=s<a-1?t[s+1]*n:r.length,l=gr(r,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Ta(l))}i.sort(ya);for(let s=0;s<i.length;s++)e=Ma(i[s],e);return e}function ya(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ma(r,t){let e=Sa(r,t);if(!e)return t;let n=vr(e,r);return Ie(n,n.next),Ie(e,e.next)}function Sa(r,t){let e=t,n=r.x,i=r.y,s=-1/0,a;if(Qe(r,e))return e;do{if(Qe(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&_r(i<l?n:s,i,c,l,i<l?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);bn(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ba(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ba(r,t){return ht(r.prev,r,t.prev)<0&&ht(t.next,r,r.next)<0}function Aa(r,t,e,n){let i=r;do i.z===0&&(i.z=cs(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Ea(i)}function Ea(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function cs(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Ta(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function _r(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function dn(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&_r(r,t,e,n,i,s,a,o)}function wa(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Ca(r,t)&&(bn(r,t)&&bn(t,r)&&Ra(r,t)&&(ht(r.prev,r,t.prev)||ht(r,t.prev,t))||Qe(r,t)&&ht(r.prev,r,r.next)>0&&ht(t.prev,t,t.next)>0)}function ht(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Qe(r,t){return r.x===t.x&&r.y===t.y}function xr(r,t,e,n){let i=Qn(ht(r,t,e)),s=Qn(ht(r,t,n)),a=Qn(ht(e,n,r)),o=Qn(ht(e,n,t));return!!(i!==s&&a!==o||i===0&&jn(r,e,t)||s===0&&jn(r,n,t)||a===0&&jn(e,r,n)||o===0&&jn(e,t,n))}function jn(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Qn(r){return r>0?1:r<0?-1:0}function Ca(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&xr(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function bn(r,t){return ht(r.prev,r,r.next)<0?ht(r,t,r.next)>=0&&ht(r,r.prev,t)>=0:ht(r,t,r.prev)<0||ht(r,r.next,t)<0}function Ra(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function vr(r,t){let e=hs(r.i,r.x,r.y),n=hs(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function rr(r,t,e,n){let i=hs(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function An(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function hs(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ia(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var us=class{static triangulate(t,e,n=2){return pa(t,e,n)}},Ce=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];ar(t),or(n,t);let a=t.length;e.forEach(ar);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,or(n,e[c]);let o=us.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function ar(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function or(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var En=class r extends hi{constructor(t=new je([new k(.5,.5),new k(-.5,.5),new k(-.5,-.5),new k(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Je(i,3)),this.setAttribute("uv",new Je(s,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,A=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Pa,T,E=!1,F,G,H,V;A&&(T=A.getSpacedPoints(h),E=!0,f=!1,F=A.computeFrenetFrames(h,!1),G=new S,H=new S,V=new S),f||(y=0,d=0,p=0,g=0);let J=o.extractPoints(l),q=J.shape,Z=J.holes;if(!Ce.isClockWise(q)){q=q.reverse();for(let P=0,D=Z.length;P<D;P++){let B=Z[P];Ce.isClockWise(B)&&(Z[P]=B.reverse())}}function at(P){let B=10000000000000001e-36,U=P[0];for(let z=1;z<=P.length;z++){let Y=z%P.length,X=P[Y],Q=X.x-U.x,st=X.y-U.y,ct=Q*Q+st*st,St=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(U.x),Math.abs(U.y)),ee=B*St*St;if(ct<=ee){P.splice(Y,1),z--;continue}U=X}}at(q),Z.forEach(at);let xt=Z.length,_=q;for(let P=0;P<xt;P++){let D=Z[P];q=q.concat(D)}function v(P,D,B){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(D,B)}let m=q.length;function M(P,D,B){let U,z,Y,X=P.x-D.x,Q=P.y-D.y,st=B.x-P.x,ct=B.y-P.y,St=X*X+Q*Q,ee=X*ct-Q*st;if(Math.abs(ee)>Number.EPSILON){let Ut=Math.sqrt(St),zs=Math.sqrt(st*st+ct*ct),ks=D.x-Q/Ut,Vs=D.y+X/Ut,qr=B.x-ct/zs,Yr=B.y+st/zs,Hs=((qr-ks)*ct-(Yr-Vs)*st)/(X*ct-Q*st);U=ks+X*Hs-P.x,z=Vs+Q*Hs-P.y;let Gs=U*U+z*z;if(Gs<=2)return new k(U,z);Y=Math.sqrt(Gs/2)}else{let Ut=!1;X>Number.EPSILON?st>Number.EPSILON&&(Ut=!0):X<-Number.EPSILON?st<-Number.EPSILON&&(Ut=!0):Math.sign(Q)===Math.sign(ct)&&(Ut=!0),Ut?(U=-Q,z=X,Y=Math.sqrt(St)):(U=X,z=Q,Y=Math.sqrt(St/2))}return new k(U/Y,z/Y)}let x=[];for(let P=0,D=_.length,B=D-1,U=P+1;P<D;P++,B++,U++)B===D&&(B=0),U===D&&(U=0),x[P]=M(_[P],_[B],_[U]);let L=[],R,C=x.concat();for(let P=0,D=xt;P<D;P++){let B=Z[P];R=[];for(let U=0,z=B.length,Y=z-1,X=U+1;U<z;U++,Y++,X++)Y===z&&(Y=0),X===z&&(X=0),R[U]=M(B[U],B[Y],B[X]);L.push(R),C=C.concat(R)}let w;if(y===0)w=Ce.triangulateShape(_,Z);else{let P=[],D=[];for(let B=0;B<y;B++){let U=B/y,z=d*Math.cos(U*Math.PI/2),Y=p*Math.sin(U*Math.PI/2)+g;for(let X=0,Q=_.length;X<Q;X++){let st=v(_[X],x[X],Y);Mt(st.x,st.y,-z),U===0&&P.push(st)}for(let X=0,Q=xt;X<Q;X++){let st=Z[X];R=L[X];let ct=[];for(let St=0,ee=st.length;St<ee;St++){let Ut=v(st[St],R[St],Y);Mt(Ut.x,Ut.y,-z),U===0&&ct.push(Ut)}U===0&&D.push(ct)}}w=Ce.triangulateShape(P,D)}let O=w.length,I=p+g;for(let P=0;P<m;P++){let D=f?v(q[P],C[P],I):q[P];E?(H.copy(F.normals[0]).multiplyScalar(D.x),G.copy(F.binormals[0]).multiplyScalar(D.y),V.copy(T[0]).add(H).add(G),Mt(V.x,V.y,V.z)):Mt(D.x,D.y,0)}for(let P=1;P<=h;P++)for(let D=0;D<m;D++){let B=f?v(q[D],C[D],I):q[D];E?(H.copy(F.normals[P]).multiplyScalar(B.x),G.copy(F.binormals[P]).multiplyScalar(B.y),V.copy(T[P]).add(H).add(G),Mt(V.x,V.y,V.z)):Mt(B.x,B.y,u/h*P)}for(let P=y-1;P>=0;P--){let D=P/y,B=d*Math.cos(D*Math.PI/2),U=p*Math.sin(D*Math.PI/2)+g;for(let z=0,Y=_.length;z<Y;z++){let X=v(_[z],x[z],U);Mt(X.x,X.y,u+B)}for(let z=0,Y=Z.length;z<Y;z++){let X=Z[z];R=L[z];for(let Q=0,st=X.length;Q<st;Q++){let ct=v(X[Q],R[Q],U);E?Mt(ct.x,ct.y+T[h-1].y,T[h-1].x+B):Mt(ct.x,ct.y,u+B)}}}W(),lt();function W(){let P=i.length/3;if(f){let D=0,B=m*D;for(let U=0;U<O;U++){let z=w[U];Fe(z[2]+B,z[1]+B,z[0]+B)}D=h+y*2,B=m*D;for(let U=0;U<O;U++){let z=w[U];Fe(z[0]+B,z[1]+B,z[2]+B)}}else{for(let D=0;D<O;D++){let B=w[D];Fe(B[2],B[1],B[0])}for(let D=0;D<O;D++){let B=w[D];Fe(B[0]+m*h,B[1]+m*h,B[2]+m*h)}}n.addGroup(P,i.length/3-P,0)}function lt(){let P=i.length/3,D=0;mt(_,D),D+=_.length;for(let B=0,U=Z.length;B<U;B++){let z=Z[B];mt(z,D),D+=z.length}n.addGroup(P,i.length/3-P,1)}function mt(P,D){let B=P.length;for(;--B>=0;){let U=B,z=B-1;z<0&&(z=P.length-1);for(let Y=0,X=h+y*2;Y<X;Y++){let Q=m*Y,st=m*(Y+1),ct=D+U+Q,St=D+z+Q,ee=D+z+st,Ut=D+U+st;ut(ct,St,ee,Ut)}}}function Mt(P,D,B){c.push(P),c.push(D),c.push(B)}function Fe(P,D,B){et(P),et(D),et(B);let U=i.length/3,z=b.generateTopUV(n,i,U-3,U-2,U-1);vt(z[0]),vt(z[1]),vt(z[2])}function ut(P,D,B,U){et(P),et(D),et(U),et(D),et(B),et(U);let z=i.length/3,Y=b.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);vt(Y[0]),vt(Y[1]),vt(Y[3]),vt(Y[1]),vt(Y[2]),vt(Y[3])}function et(P){i.push(c[P*3+0]),i.push(c[P*3+1]),i.push(c[P*3+2])}function vt(P){s.push(P.x),s.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return La(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ls[i.type]().fromJSON(i)),new r(n,t.options)}},Pa={generateTopUV:function(r,t,e,n,i){let s=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new k(s,a),new k(o,c),new k(l,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],g=t[s*3],y=t[s*3+1],A=t[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new k(a,1-c),new k(l,1-u),new k(f,1-p),new k(g,1-A)]:[new k(o,1-c),new k(h,1-u),new k(d,1-p),new k(y,1-A)]}};function La(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function ti(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Da(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Pe=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xi=class extends Pe{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ji,endingEnd:ji}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qi:s=t,o=2*e-n;break;case ts:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qi:a=t,c=2*n-e;break;case ts:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),g=p*p,y=g*p,A=-f*y+2*f*g-f*p,b=(1+f)*y+(-1.5-2*f)*g+(-.5+f)*p+1,T=(-1-d)*y+(1.5+d)*g+.5*p,E=d*y-d*g;for(let F=0;F!==o;++F)s[F]=A*a[h+F]+b*a[l+F]+T*a[c+F]+E*a[u+F];return s}},vi=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[c+f]*h;return s}},yi=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Bt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ti(e,this.TimeBufferType),this.values=ti(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ti(t.times,Array),values:ti(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mn:e=this.InterpolantFactoryMethodDiscrete;break;case ii:e=this.InterpolantFactoryMethodLinear;break;case ei:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mn;case this.InterpolantFactoryMethodLinear:return ii;case this.InterpolantFactoryMethodSmooth:return ei}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Da(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ei,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[f+p]||g!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Bt.prototype.ValueTypeName="";Bt.prototype.TimeBufferType=Float32Array;Bt.prototype.ValueBufferType=Float32Array;Bt.prototype.DefaultInterpolation=ii;var ye=class extends Bt{constructor(t,e,n){super(t,e,n)}};ye.prototype.ValueTypeName="bool";ye.prototype.ValueBufferType=Array;ye.prototype.DefaultInterpolation=mn;ye.prototype.InterpolantFactoryMethodLinear=void 0;ye.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Bt{constructor(t,e,n,i){super(t,e,n,i)}};Mi.prototype.ValueTypeName="color";var Si=class extends Bt{constructor(t,e,n,i){super(t,e,n,i)}};Si.prototype.ValueTypeName="number";var bi=class extends Pe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let h=l+o;l!==h;l+=4)ue.slerpFlat(s,0,a,l-o,a,l,c);return s}},Tn=class extends Bt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new bi(this.times,this.values,this.getValueSize(),t)}};Tn.prototype.ValueTypeName="quaternion";Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Me=class extends Bt{constructor(t,e,n){super(t,e,n)}};Me.prototype.ValueTypeName="string";Me.prototype.ValueBufferType=Array;Me.prototype.DefaultInterpolation=mn;Me.prototype.InterpolantFactoryMethodLinear=void 0;Me.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends Bt{constructor(t,e,n,i){super(t,e,n,i)}};Ai.prototype.ValueTypeName="vector";var Ei=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yr=new Ei,Ti=class{constructor(t){this.manager=t!==void 0?t:yr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var As="\\[\\]\\.:\\/",Ua=new RegExp("["+As+"]","g"),Es="[^"+As+"]",Na="[^"+As.replace("\\.","")+"]",Fa=/((?:WC+[\/:])*)/.source.replace("WC",Es),Oa=/(WCOD+)?/.source.replace("WCOD",Na),Ba=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Es),za=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Es),ka=new RegExp("^"+Fa+Oa+Ba+za+"$"),Va=["material","materials","bones","map"],ds=class{constructor(t,e,n){let i=n||ot.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ot=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ua,"")}static parseTrackName(t){let e=ka.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Va.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=ds;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $c=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Ha=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ga=`#ifdef USE_ALPHAHASH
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
#endif`,Wa=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xa=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ya=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$a=`#ifdef USE_AOMAP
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
#endif`,Ja=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Za=`#ifdef USE_BATCHING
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
#endif`,Ka=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ja=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qa=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,to=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eo=`#ifdef USE_IRIDESCENCE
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
#endif`,no=`#ifdef USE_BUMPMAP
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
#endif`,io=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,so=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ro=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ao=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,co=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ho=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uo=`#define PI 3.141592653589793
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
} // validated`,fo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,po=`vec3 transformedNormal = objectNormal;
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
#endif`,mo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,go=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_o=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vo="gl_FragColor = linearToOutputTexel( gl_FragColor );",yo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mo=`#ifdef USE_ENVMAP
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
#endif`,So=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bo=`#ifdef USE_ENVMAP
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
#endif`,Ao=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eo=`#ifdef USE_ENVMAP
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
#endif`,To=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wo=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Co=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ro=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Io=`#ifdef USE_GRADIENTMAP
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
}`,Po=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lo=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Do=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uo=`uniform bool receiveShadow;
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
#endif`,No=`#ifdef USE_ENVMAP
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
#endif`,Fo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Oo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bo=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ko=`PhysicalMaterial material;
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
#endif`,Vo=`struct PhysicalMaterial {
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
}`,Ho=`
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
#endif`,Go=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wo=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xo=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qo=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yo=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$o=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jo=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zo=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ko=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jo=`#if defined( USE_POINTS_UV )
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
#endif`,Qo=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,el=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,il=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sl=`#ifdef USE_MORPHTARGETS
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
#endif`,rl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,al=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ol=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ll=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ul=`#ifdef USE_NORMALMAP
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
#endif`,dl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ml=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_l=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ml=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Al=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,El=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wl=`float getShadowMask() {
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
}`,Cl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rl=`#ifdef USE_SKINNING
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
#endif`,Il=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pl=`#ifdef USE_SKINNING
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
#endif`,Ll=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ul=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fl=`#ifdef USE_TRANSMISSION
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
#endif`,Ol=`#ifdef USE_TRANSMISSION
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
#endif`,Bl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gl=`uniform sampler2D t2D;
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
}`,Wl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ql=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$l=`#include <common>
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
}`,Jl=`#if DEPTH_PACKING == 3200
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
}`,Zl=`#define DISTANCE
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
}`,Kl=`#define DISTANCE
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
}`,jl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ql=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tc=`uniform float scale;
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
}`,ec=`uniform vec3 diffuse;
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
}`,nc=`#include <common>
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
}`,ic=`uniform vec3 diffuse;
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
}`,sc=`#define LAMBERT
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
}`,rc=`#define LAMBERT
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
}`,ac=`#define MATCAP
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
}`,oc=`#define MATCAP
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
}`,lc=`#define NORMAL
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
}`,cc=`#define NORMAL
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
}`,hc=`#define PHONG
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
}`,uc=`#define PHONG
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
}`,dc=`#define STANDARD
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
}`,fc=`#define STANDARD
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
}`,pc=`#define TOON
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
}`,mc=`#define TOON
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
}`,gc=`uniform float size;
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
}`,_c=`uniform vec3 diffuse;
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
}`,xc=`#include <common>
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
}`,vc=`uniform vec3 color;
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
}`,yc=`uniform float rotation;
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
}`,Mc=`uniform vec3 diffuse;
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
}`,j={alphahash_fragment:Ha,alphahash_pars_fragment:Ga,alphamap_fragment:Wa,alphamap_pars_fragment:Xa,alphatest_fragment:qa,alphatest_pars_fragment:Ya,aomap_fragment:$a,aomap_pars_fragment:Ja,batching_pars_vertex:Za,batching_vertex:Ka,begin_vertex:ja,beginnormal_vertex:Qa,bsdfs:to,iridescence_fragment:eo,bumpmap_pars_fragment:no,clipping_planes_fragment:io,clipping_planes_pars_fragment:so,clipping_planes_pars_vertex:ro,clipping_planes_vertex:ao,color_fragment:oo,color_pars_fragment:lo,color_pars_vertex:co,color_vertex:ho,common:uo,cube_uv_reflection_fragment:fo,defaultnormal_vertex:po,displacementmap_pars_vertex:mo,displacementmap_vertex:go,emissivemap_fragment:_o,emissivemap_pars_fragment:xo,colorspace_fragment:vo,colorspace_pars_fragment:yo,envmap_fragment:Mo,envmap_common_pars_fragment:So,envmap_pars_fragment:bo,envmap_pars_vertex:Ao,envmap_physical_pars_fragment:No,envmap_vertex:Eo,fog_vertex:To,fog_pars_vertex:wo,fog_fragment:Co,fog_pars_fragment:Ro,gradientmap_pars_fragment:Io,lightmap_pars_fragment:Po,lights_lambert_fragment:Lo,lights_lambert_pars_fragment:Do,lights_pars_begin:Uo,lights_toon_fragment:Fo,lights_toon_pars_fragment:Oo,lights_phong_fragment:Bo,lights_phong_pars_fragment:zo,lights_physical_fragment:ko,lights_physical_pars_fragment:Vo,lights_fragment_begin:Ho,lights_fragment_maps:Go,lights_fragment_end:Wo,logdepthbuf_fragment:Xo,logdepthbuf_pars_fragment:qo,logdepthbuf_pars_vertex:Yo,logdepthbuf_vertex:$o,map_fragment:Jo,map_pars_fragment:Zo,map_particle_fragment:Ko,map_particle_pars_fragment:jo,metalnessmap_fragment:Qo,metalnessmap_pars_fragment:tl,morphinstance_vertex:el,morphcolor_vertex:nl,morphnormal_vertex:il,morphtarget_pars_vertex:sl,morphtarget_vertex:rl,normal_fragment_begin:al,normal_fragment_maps:ol,normal_pars_fragment:ll,normal_pars_vertex:cl,normal_vertex:hl,normalmap_pars_fragment:ul,clearcoat_normal_fragment_begin:dl,clearcoat_normal_fragment_maps:fl,clearcoat_pars_fragment:pl,iridescence_pars_fragment:ml,opaque_fragment:gl,packing:_l,premultiplied_alpha_fragment:xl,project_vertex:vl,dithering_fragment:yl,dithering_pars_fragment:Ml,roughnessmap_fragment:Sl,roughnessmap_pars_fragment:bl,shadowmap_pars_fragment:Al,shadowmap_pars_vertex:El,shadowmap_vertex:Tl,shadowmask_pars_fragment:wl,skinbase_vertex:Cl,skinning_pars_vertex:Rl,skinning_vertex:Il,skinnormal_vertex:Pl,specularmap_fragment:Ll,specularmap_pars_fragment:Dl,tonemapping_fragment:Ul,tonemapping_pars_fragment:Nl,transmission_fragment:Fl,transmission_pars_fragment:Ol,uv_pars_fragment:Bl,uv_pars_vertex:zl,uv_vertex:kl,worldpos_vertex:Vl,background_vert:Hl,background_frag:Gl,backgroundCube_vert:Wl,backgroundCube_frag:Xl,cube_vert:ql,cube_frag:Yl,depth_vert:$l,depth_frag:Jl,distanceRGBA_vert:Zl,distanceRGBA_frag:Kl,equirect_vert:jl,equirect_frag:Ql,linedashed_vert:tc,linedashed_frag:ec,meshbasic_vert:nc,meshbasic_frag:ic,meshlambert_vert:sc,meshlambert_frag:rc,meshmatcap_vert:ac,meshmatcap_frag:oc,meshnormal_vert:lc,meshnormal_frag:cc,meshphong_vert:hc,meshphong_frag:uc,meshphysical_vert:dc,meshphysical_frag:fc,meshtoon_vert:pc,meshtoon_frag:mc,points_vert:gc,points_frag:_c,shadow_vert:xc,shadow_frag:vc,sprite_vert:yc,sprite_frag:Mc},N={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $}},envmap:{envMap:{value:null},envMapRotation:{value:new $},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $},normalScale:{value:new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0},uvTransform:{value:new $}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}}},Mr={basic:{uniforms:Et([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.fog]),vertexShader:j.meshbasic_vert,fragmentShader:j.meshbasic_frag},lambert:{uniforms:Et([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new _t(0)}}]),vertexShader:j.meshlambert_vert,fragmentShader:j.meshlambert_frag},phong:{uniforms:Et([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:j.meshphong_vert,fragmentShader:j.meshphong_frag},standard:{uniforms:Et([N.common,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.roughnessmap,N.metalnessmap,N.fog,N.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:j.meshphysical_vert,fragmentShader:j.meshphysical_frag},toon:{uniforms:Et([N.common,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.gradientmap,N.fog,N.lights,{emissive:{value:new _t(0)}}]),vertexShader:j.meshtoon_vert,fragmentShader:j.meshtoon_frag},matcap:{uniforms:Et([N.common,N.bumpmap,N.normalmap,N.displacementmap,N.fog,{matcap:{value:null}}]),vertexShader:j.meshmatcap_vert,fragmentShader:j.meshmatcap_frag},points:{uniforms:Et([N.points,N.fog]),vertexShader:j.points_vert,fragmentShader:j.points_frag},dashed:{uniforms:Et([N.common,N.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:j.linedashed_vert,fragmentShader:j.linedashed_frag},depth:{uniforms:Et([N.common,N.displacementmap]),vertexShader:j.depth_vert,fragmentShader:j.depth_frag},normal:{uniforms:Et([N.common,N.bumpmap,N.normalmap,N.displacementmap,{opacity:{value:1}}]),vertexShader:j.meshnormal_vert,fragmentShader:j.meshnormal_frag},sprite:{uniforms:Et([N.sprite,N.fog]),vertexShader:j.sprite_vert,fragmentShader:j.sprite_frag},background:{uniforms:{uvTransform:{value:new $},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:j.background_vert,fragmentShader:j.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $}},vertexShader:j.backgroundCube_vert,fragmentShader:j.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:j.cube_vert,fragmentShader:j.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:j.equirect_vert,fragmentShader:j.equirect_frag},distanceRGBA:{uniforms:Et([N.common,N.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:j.distanceRGBA_vert,fragmentShader:j.distanceRGBA_frag},shadow:{uniforms:Et([N.lights,N.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:j.shadow_vert,fragmentShader:j.shadow_frag}};Mr.physical={uniforms:Et([Mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $},clearcoatNormalScale:{value:new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $},transmissionSamplerSize:{value:new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $},anisotropyVector:{value:new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $}}]),vertexShader:j.meshphysical_vert,fragmentShader:j.meshphysical_frag};var Le=(1+Math.sqrt(5))/2,tn=1/Le,ag=[new S(-Le,tn,0),new S(Le,tn,0),new S(-tn,0,Le),new S(tn,0,Le),new S(0,Le,-tn),new S(0,Le,tn),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];var og=new Float32Array(16),lg=new Float32Array(9),cg=new Float32Array(4);var hg={[fs]:ps,[ms]:vs,[_s]:ys,[gs]:xs,[ps]:fs,[vs]:ms,[ys]:_s,[xs]:gs};var nn=r=>Math.max(0,Math.min(1,r)),tt=(r,t,e)=>r+(t-r)*e;function K(r,t,e){let n=nn((e-r)/(t-r));return n*n*(3-2*n)}var{sin:Tt,cos:Xt,PI:ie}=Math,Se=2*ie,Sc=[16774363,16180932,16641491,16775660,16374700,15524043],dt=16774365,ne=15253124,pt=13734977,wi=3754336,rt=1,en=2,bc=3,Ac=4,Ec=5;function Tc(r){let t=new Ze,e=[],n=new Float32Array(r.memory.buffer,r.mesh(),68e3*12),i=new Float32Array(r.memory.buffer,r.mats(),768*16),s=9816,a=0,o=0,c=()=>(s=Math.imul(48271,s)>>>0)/4294967296,l=_=>_[Math.floor(c()*_.length)];function h(_,v,m,M=0,x=0,L="stand",R=0){let C=new Ze;return C.position.set(_,v,m),t.add(C),o=e.push({node:C,at:M,duration:x,mode:L,rot:R,x:_,y:v,z:m})-1,o}function u(_,v,m,M,x=0){if(a>=68e3)throw Error("Limite da maquete");n.set([..._,...v,...m,M,x,o],a++*12)}function f(_,v,m,M,x,L=0){u(_,v,m,x,L),u(_,m,M,x,L)}function d(_,v,m,M,x,L,R=0){f([_-M/2,v,m],[_+M/2,v,m],[_+M/2,v+x,m],[_-M/2,v+x,m],L,R)}function p(_,v,m,M,x,L,R=0){f([_,v,m-M/2],[_,v,m+M/2],[_,v+x,m+M/2],[_,v+x,m-M/2],L,R)}function g(_,v,m,M,x,L,R=0){f([_-M/2,v,m-x/2],[_+M/2,v,m-x/2],[_+M/2,v,m+x/2],[_-M/2,v,m+x/2],L,R)}function y(_,v,m,M,x,L,R,C=0){d(_,v,m+L/2,M,x,R,C),d(_,v,m-L/2,M,x,R,C),p(_+M/2,v,m,L,x,R,C),p(_-M/2,v,m,L,x,R,C),g(_,v+x,m,M,L,R,C),g(_,v,m,M,L,R,C)}function A(_,v,m=0){for(let M=1;M<_.length-1;M++)u(_[0],_[M],_[M+1],v,m)}function b(_,v,m,M,x,L=0,R=24){let C=w=>[_+Xt(w)*M,v+Tt(w)*M,m];for(let w=0;w<R;w++)u([_,v,m],C(w*Se/R),C((w+1)*Se/R),x,L)}function T(_,v,m,M,x,L,R=0,C=40,w=0,O=Se){let I=(W,lt)=>[_+Xt(W)*lt,v+Tt(W)*lt,m];for(let W=0;W<C;W++){let lt=tt(w,O,W/C),mt=tt(w,O,(W+1)/C);f(I(lt,M),I(mt,M),I(mt,M-x),I(lt,M-x),L,R)}}function E(_,v,m,M,x=0){let L=new S(...v).sub(new S(..._)),R=new S(-L.y,L.x,0);R.lengthSq()<1e-6&&R.set(1,0,0),R.setLength(m/2);let C=(w,O)=>[w[0]+R.x*O,w[1]+R.y*O,w[2]+R.z*O];f(C(_,-1),C(v,-1),C(v,1),C(_,1),M,x)}function F(_,v,m,M,x,L,R,C=0,w=8){let O=(I,W,lt)=>[_+Xt(I)*W,v+lt,m+Tt(I)*W];for(let I=0;I<w;I++){let W=(I+.5)*Se/w,lt=(I+1.5)*Se/w;f(O(W,M,0),O(lt,M,0),O(lt,x,L),O(W,x,L),R,C)}}function G(_,v,m,M,x,L,R=0,C=!1){let w=(I,W)=>C?[_,v+W,m+I]:[_+I,v+W,m],O=[w(-M/2,0),w(M/2,0)];for(let I=0;I<=6;I++){let W=I*ie/6;O.push(w(M/2*Xt(W),x-M/2+M/2*Tt(W)))}A(O,L,R)}function H(_,v,m,M,x,L,R=0){let C=5.59+(v+3.15)*.335+(Math.abs(_)-1)*.165+c()*.37,w=l(Sc),O=l([16773067,15188617,15655625,16772551,10594735,7898772]);h(_,.018,v,C,1.86,"stand",R),y(0,0,0,m,M,x,w),y(0,.016,0,m+.047,.063,x+.043,ne),y(0,M-.057,0,m+.045,.07,x+.045,dt),y(0,M+.014,0,m+.065,.024,x+.065,pt,rt);let I=m/2,W=x/2,lt=Math.max(2,Math.round(M/.33)),mt=m<.72?2:3,Mt=(M-.13)/lt,Fe=Math.min(m/mt*.54,.136);for(let ut=0;ut<lt;ut++){let et=.102+ut*Mt;ut>0&&ut%2===0&&y(0,et-.069,0,m+.025,.022,x+.028,dt);for(let vt=0;vt<mt;vt++){let P=(vt+.5)/mt-.5,D=P*m,B=P*x;for(let U of[!1,!0]){let z=U?-Math.sign(_)*(I+.004):D,Y=U?B:W+.004,X=Mt*.65,Q=Math.min(Fe,U?x/mt*.55:1);if(!ut&&vt===Math.floor(mt/2)){X=et+Mt*.77,Q*=1.26,G(z,.038,Y,Q+.048,X+.028,ne,0,U),G(z*(U?1.02:1),.038,Y+(U?0:.006),Q,X,wi,0,U),G(z*(U?1.04:1),.102,Y+(U?0:.012),Q*.67,X*.65,133,en,U);continue}let st=U?z-Math.sign(_)*.005:z,ct=U?Y:Y+.005,St=17+Math.floor(c()*340);if(!ut||L===2&&ut===lt-1)G(z,et,Y,Q+.026,X+.023,11440753,0,U),G(st,et+.01,ct,Q,X,St,en,U);else{let ee=U?p:d;ee(z,et,Y,Q+.024,X+.022,11440753),ee(st,et+.01,ct,Q,X,St,en)}U?Math.abs(_)<2&&p(st-Math.sign(_)*.006,et+.08,ct,Q,.014,dt):(y(D,et-.014,W+.012,Q+.052,.024,.052,dt),M<1.75&&d(D,et+.013,W+.014,.009,X-.014,w))}}}if(L===1){y(0,M+.028,0,m*.86,.11,x*.9,w),y(0,M+.136,0,m*.89,.018,x*.94,dt);for(let ut=0;ut<mt;ut++)d((ut-(mt-1)/2)*m*.25,M+.05,W*.91,m*.13,.052,pt,rt)}else{let ut=m*(L===2?.6:.37),et=M+.041;for(let vt of[-1,1]){let P=vt*W;u([-I,et,P],[I,et,P],[0,et+ut,P],w);let D=(B,U)=>[vt*B*(I+.048),et+ut*(1-B),U*(W+.042)];f(D(1,1),D(1,-1),D(0,-1),D(0,1),O),E(D(1,1),D(0,1),.032,dt),E(D(1,1),D(1,-1),.017,pt,rt)}b(0,et+ut*.34,W+.01,.071,ne),b(0,et+ut*.34,W+.018,.049,121,en),c()>.23&&(y(m*.27,et+ut*.31,-x*.23,.09,ut*.56+.09,.102,w),y(m*.27,et+ut*.87+.09,-x*.23,.119,.028,.125,dt))}}function V(_,v,m,M){h(_,.012,v,5.79+Math.abs(v)*.24,2.66,"stand",-.052);let x=M?.67:.53;y(0,0,0,x,m,x,dt);for(let C of[-1,1])y(C*(x/2-.04),0,x/2,.056,m,.036,ne);for(let C=0;C<5;C++){let w=.16+C*(m-.84)/5;for(let O=-1;O<=1;O++)G(.143*O,w,x/2+.008,.076,.197,72+C*3+O,en)}for(let C of[m,m-.68,.1])y(0,C,0,x+.08,.06,x+.08,dt),y(0,C+.06,0,x+.096,.026,x+.096,pt,rt);if(M){let C=m-.302,w=x/2+.014;b(0,C,w,.248,pt,rt),b(0,C,w+.005,.211,16768925,Ac);for(let O=0;O<12;O++){let I=O*Se/12;E([.15*Xt(I),C+.15*Tt(I),w+.01],[.187*Xt(I),C+.187*Tt(I),w+.01],.014,wi)}E([0,C,w+.014],[-.016,C+.171,w+.014],.019,wi),E([0,C,w+.014],[-.038,C+.106,w+.014],.019,wi)}else for(let C=-1;C<=1;C++)G(C*.125,m-.554,x/2+.007,.082,.43,171,en);let L=m+.086;F(0,L,0,x*.62,x*.41,.181,9729112,rt),F(0,L+.181,0,x*.41,x*.41,.29,dt);for(let C=0;C<8;C++){let w=(C+.5)*ie/4;y(x*.403*Tt(w),L+.18,x*.403*Xt(w),.027,.29,.027,pt,rt)}F(0,L+.47,0,x*.48,x*.33,.17,pt,rt),F(0,L+.64,0,x*.33,0,M?.56:.38,14331750,rt);let R=L+(M?1.2:1.02);F(0,R-.06,0,.02,.009,.21,pt,rt,5),b(0,R+.15,0,.036,15978114,rt,10)}function J(_,v,m,M,x){h(_,.023,v,x??5.59+c()*.72+.365*(v+3),1.4,"tree",c()*.85-.42);let L=m*.22,R=m*(M===2?.215:.294);y(0,0,0,m*.041,m*.83,.038,pt,rt);let C=l(M===1?[12286254,13404214,13800513]:M===0?[16181965,16774103,15718051]:[5663602,7636874,10264981]),w=(O,I)=>[R*Tt(O*ie)**.72*Xt(I),L+(m-L)*O,.76*R*Tt(O*ie)**.72*Tt(I)];for(let O=0;O<6;O++){let I=ie*O/3;for(let W=0;W<7;W++){let lt=W/7,mt=(W+1)/7;f([0,L+(m-L)*lt,0],w(lt,I),w(mt,I),[0,L+(m-L)*mt,0],C,M===1?rt:0)}}for(let O of[-1,1])for(let I=0;I<3;I++){let W=(.37+I*.138)*m;E([0,W,0],[O*R*.67,W+m*.115,.006],.012,pt,rt)}}function q(_,v,m=.51,M=0){h(_,M,v,6.49+(v+3)*.33,1.16,"tree");let x=m-.125;F(0,0,0,.045,.035,.085,pt,rt,5),F(0,.04,0,.021,.013,x-.04,5588281,rt,5),F(0,x,0,.055,.072,.108,16761720,bc,6),F(0,x+.108,0,.086,.014,.061,pt,rt,6),F(0,x+.169,0,.014,0,.041,pt,rt,6)}function Z(){h(0,0,0,5.16,2.12,"lift");let _=v=>.083+.246*(1-Math.pow(v/1.52,2));for(let v of[-1,1]){let m=v*.688;for(let M=0;M<24;M++){let x=M*.125-1.5,L=x+.125,R=(w,O,I=0)=>[w,_(O)+I,O],C=w=>[m,.205*Math.sqrt(Math.max(0,1-w*w/1.47))-.038,w];v===1&&(f(R(-.688,x),R(.688,x),R(.688,L),R(-.688,L),M%2?16773071:16377278),f(R(-.671,x,.002),R(.671,x,.002),R(.671,x+.009,.002),R(-.671,x+.009,.002),ne)),f(C(x),C(L),R(m,L),R(m,x),dt);for(let w of[.006,.217])f(R(m-.047,x,w),R(m-.047,L,w),R(m+.047,L,w),R(m+.047,x,w),w>.1?pt:ne,rt),f(R(m,x,w),R(m,L,w),R(m,L,w-.026),R(m,x,w-.026),pt,rt);y(m,_(x),x,.043,.21,.04,dt),M%6===0&&y(m,_(x)-.011,x,.091,.267,.08,dt)}for(let M of[-1.5,1.5])y(m,.012,M,.14,.332,.14,dt)}for(let v of[-1,1])for(let m of[-1,1])q(.688*v,1.5*m,.43,.34)}function Rt(_,v,m,M,x,L,R){h(_,v,m,R,2.39,"stand");let C=[-M/2,0,0],w=[M/2,0,0],O=[M*(c()-.5)*.23,x,-.024],I=[0,0,.39];u(C,I,O,L),u(O,I,w,L);let W=at(O,C,.26),lt=at(O,w,.225),mt=at(O,I,.35);for(let Mt of[W,lt])Mt[2]+=.009,mt[2]+=.006,u([O[0],O[1],O[2]+.009],Mt,mt,dt)}let at=(_,v,m)=>_.map((M,x)=>tt(M,v[x],m));function xt(){function _(v){let m=new je;if(v===0){m.absellipse(.383,.5,.361,.514,0,Se,!1,0);let M=new Re;M.absellipse(.383,.5,.202,.462,0,Se,!0,-.073),m.holes.push(M)}else v===2?(m.moveTo(.025,.004),m.lineTo(.025,.052),m.bezierCurveTo(.172,.211,.478,.501,.478,.745),m.bezierCurveTo(.478,1.005,.165,1.012,.066,.777),m.lineTo(.024,.791),m.bezierCurveTo(.114,1.117,.644,1.095,.644,.774),m.bezierCurveTo(.644,.575,.417,.417,.151,.142),m.lineTo(.48,.142),m.quadraticCurveTo(.605,.142,.645,.278),m.lineTo(.687,.27),m.lineTo(.633,.004),m.closePath()):(m.moveTo(.027,.754),m.lineTo(.076,1),m.lineTo(.709,1),m.lineTo(.709,.962),m.bezierCurveTo(.545,.676,.374,.225,.312,-.018),m.lineTo(.176,-.018),m.bezierCurveTo(.236,.224,.47,.63,.585,.862),m.lineTo(.221,.862),m.quadraticCurveTo(.106,.862,.067,.744),m.closePath());return m}[2,0,2,7].forEach((v,m)=>{h((-.395*4+m*.79)*1.68,1.665,-3.22,18.5+.396*m,2.76,"number");for(let x=0;x<2;x++){let L=new En(_(v),{depth:x?.021:.117,bevelEnabled:!0,bevelSize:x?.006:.015,bevelThickness:.008,bevelSegments:1,curveSegments:24}),R=L.getAttribute("position"),C=w=>[R.getX(w)*1.68,R.getY(w)*1.68,(R.getZ(w)+(x?.12:0))*1.68];for(let w=0;w<R.count;w+=3){let O=C(w),I=C(w+1),W=C(w+2),lt=Math.min(O[2],I[2],W[2])>(x?.245:.2);u(O,I,W,x?lt?16433240:16770979:11496744,lt&&x?Ec:rt)}L.dispose()}for(let x of v===7?[.388]:v===0?[.541,.686]:[.38,.77])f([x,0,0],[x+.061,0,0],[x+.061,-.75,-.125],[x,-.75,-.125],pt,rt),f([x,-.75,-.125],[x+.061,-.75,-.125],[x+.061,-1.666,0],[x,-1.666,0],ne)})}h(0,0,0,0,0,"base"),y(0,-.266,0,10.5,.092,7.82,dt),y(0,-.176,0,10.46,.029,7.78,pt,rt),y(0,-.147,0,10.43,.092,7.75,dt);for(let _ of[-1,1]){y(0,-.055,_*2.39,10.334,.067,2.815,dt),y(0,.011,_*1.008,10.334,.03,.06,ne,rt),g(0,.016,_*2.58,1.336,2.43,14072196);for(let v=0;v<12;v++){g(0,.024,_*(1.51+v*.195),1.286,.186,v%2?16772299:16310967);for(let m of[-1,1])g(.572*m,.025,_*(1.51+v*.195),.02,.195,pt,rt)}for(let v of[1.79,2.82])g(2.9*_,.016,v,4.3,.18,ne)}for(let _=0;_<26;_++){let v=_*.394-5.115;for(let m=0;m<4;m++){let M=m*.487-.97,x=(_+m)%2,L=[v,x*.028-.05,M],R=[v+.395,(1-x)*.028-.05,M],C=[v+.395,x*.028-.05,M+.49],w=[v,(1-x)*.028-.05,M+.49];u(L,R,C,l([8363177,10006450,7901340,9742767])),u(L,C,w,l([11123648,10137775,10200745]))}}for(let _=0;_<89;_++)g((c()-.5)*9.85,-.011,c()*1.9-.95,.07+c()*.37,.014,l([pt,dt,ne]),rt);for(let _ of[-1,1])h(_*2.26,0,_*.25,7.15,1.61,"tree",-.28*_),f([-.17,.015,0],[.16,.015,0],[.28,.129,0],[-.28,.129,0],dt),u([-.08,.14,.03],[.054,.43,0],[.054,.14,0],dt),u([.068,.14,0],[.068,.36,0],[.174,.14,.02],pt,rt);Z();for(let _=0;_<10;_++){let v=(_-4.5)*.974;Rt(v,.014,-3.69,1.25+c()*.51,(.83+c()*.7)*(Math.abs(v)<1?.63:1),l([10069150,15583633,11710114]),5.36+c()*.604)}for(let _ of[-1,1]){for(let v=0;v<4;v++){let m=(1.19+v*1.045)*_;H(m,-2.85,.78+c()*.158,v===0?.64:.77+c()*1.02,.724,v%3,(c()-.5)*.19),v!==2&&H(m+.26*_,-1.68,.75+c()*.192,.723+c()*.52,.77,(v+1)%3,-_*.27),v!==1&&H(m+.15*_,2.2,.72+c()*.158,.753+c()*.66,.716,(v+2)%3,-_*.28),v!==0&&H(m+.02*_,3.282,.669+c()*.24,.586+c()*.44,.648,v%3,-_*.11),J(m+.47*_,-2.26,.59+c()*.57,Math.floor(c()*3)),J(m-.207*_,-1.15,.52+c()*.4,v%3),J(m+.119*_,1.33,.65+c()*.48,(v+1)%3),J(m+.538*_,2.884,.708+c()*.486,v%2),v!==0&&J(m-.49*_,3.429,.59+c()*.602,2)}V(3.314*_,-1.942,_<0?2.384:1.866,_<0),J(.878*_,3.129,1.307,0),J(2.319*_,1.81,1.53,2),J(2.062*_,2.406,.993,1),J(.914*_,-2.075,_===1?1.284:.988,0),J(4.77*_,1.616,1.31,0);for(let v of[3.53,2.51,-2.68])q(_*.67,v,.575,.025);q(_*2.845,1.166,.482,.031),q(_*2.725,-1.152,.475,.031)}return xt(),{faces:a,groups:e,update(_){e.forEach(({node:v,at:m,duration:M,mode:x,rot:L,x:R,y:C,z:w},O)=>{let I=M?K(m,m+M,_):1;if(!I&&x==="number"){i[O*16+15]=0;return}if(v.rotation.set(0,L,0),x==="number")v.position.y=tt(.032,C,I),v.rotation.x=-1.55*(1-I),v.scale.set(1,.42+.58*I,1);else if(x==="stand"){let W=(1-I)*1.392;v.rotation.x=-W,v.scale.set(1,.097+.903*I,.014+.986*I*I),v.position.y=C+(.006+.16*I*I)*Tt(W)}else x==="tree"?(v.rotation.z=(R>0?1:-1)*(1-I)*1.18,v.scale.set(.04+.96*I,.1+.9*I,.07+.93*I)):x==="lift"&&v.scale.set(1,.063+.937*I,1);v.updateMatrix(),v.matrix.toArray(i,O*16)})}}}var De=[[4.26,0,24,0,Math.PI/2,0,12,.48],[5.78,0,12.84,6.77,1.113,0,10.78,.475],[7.15,2.38,8.18,9.04,.695,.253,10.12,.496],[8.8,4.68,5.01,9.66,.33,.437,9.15,.505],[10.8,2.12,3.96,8.56,.304,.248,7.42,.493],[12.88,.134,1.19,5.09,.111,.043,3.72,.503],[14.75,-.119,.721,2.81,.029,-.041,3.26,.521],[16.95,.073,.784,.729,.018,.014,2.761,.546],[18.37,.12,.883,-.286,-.064,.044,2.86,.558],[20.2,-.033,1.897,1.785,-.071,-.008,5.684,.512],[22.95,-.346,2.981,5.37,.075,-.043,7.395,.478],[24.84,-.261,3.49,6.651,.122,-.027,8.11,.469],[26.95,0,6.66,13.64,.453,0,10.6,.48],[29.87,0,8.7,17.7,Math.atan2(8.7,17.7-3.91),0,10.5,.49]];function wc(r){let t=0;for(;t<De.length-2&&r>De[t+1][0];)t++;let e=De[Math.max(0,t-1)],n=De[t],i=De[t+1],s=De[Math.min(t+2,De.length-1)],a=i[0]-n[0],o=nn((r-n[0])/a);return n.map((c,l)=>{let h=i[l],u=Math.abs(h-c)*2;function f(g,y){if((g[l]-c)*(y[l]-c)>0)return 0;let A=a*(y[l]-g[l])/(y[0]-g[0]);return Math.sign(A)*Math.min(Math.abs(A),u)}let d=(c-e[l])*(h-c)>0?f(e,i):0,p=(h-c)*(s[l]-h)>0?f(n,s):0;return tt(c,h,o*o*(3-2*o))+o*(1-o)*((1-o)*d-o*p)})}function Sr(r){let t=Tc(r),e=new _n,n=new Float32Array(r.memory.buffer,r.view(),24);return{count:t.faces,draw(i,s,a,o=.49,c=.845,l={}){let[h,u,f,d,p,g,y,A]=wc(i),b=l.close??0,T=K(24.84,29.87,i);u=tt(u,0,b),f=tt(f,24,b),d=tt(d,0,b),p=tt(p,ie/2,b);let E=K(.68,1.71,s/a),F=K(4.26,6.82,i),G=tt(Math.hypot(u,f-.68,d),4.02,K(10.8,13.45,i));G=tt(G,Math.hypot(u,f-2.18,d+3.12),K(18.39,21.14,i));let H=tt(1,.495+.178*E,K(11,14,i)*(1-K(18.45,20.57,i))),V=Math.min(s,a*1.25)*G/y*H;V=tt((l.span??.84)*s*Math.hypot(u,f,d)/10.5,V,F),V=tt(V,Math.hypot(8.7,17.7-3.91)*c*s/10.5,T);let J=tt(.5,l.center??.5,T)*s,q=tt(tt(l.pos??.46,A,F),o,T)*a;if(b>0){let C=tt(c,l.span,b)*s,w=Xt(p)*(d-3.91)+Tt(p)*f;V=C*w/10.5,J=tt(J,s*.5,b),q=tt(o*a,l.pos*a+C*3.91/10.5,b)-(Xt(p)*f-Tt(p)*(d-3.91))*C/10.5}e.position.set(u,f,d),e.rotation.set(-p,g,0,"YXZ"),e.updateMatrixWorld(),e.matrixWorldInverse.toArray(n,0),e.position.toArray(n,16);function Z(C,w,O){let I=new S(C,w,O).applyMatrix4(e.matrixWorldInverse);return[J-I.x*V/I.z,q+I.y*V/I.z,-I.z]}let Rt=K(14.69,22.74,i),at=i<10?q:Z(0,0,-1500)[1],xt=J+Math.min(s,a)*.094*(1-T),_=tt(tt(at+.166*a,q-Math.min(s,a)*.264,K(16.81,23.1,i)),q-c*s*(.309-.355*b),T),v=tt(Math.min(s*.201,a*.202),s*c*.27*(1-.39*b),T),m=K(11.1,14.9,i)*(1-K(25,28.86,i));t.update(b>0?tt(23,3.9,K(.001,.94,b)):i);function M(C,w,O){let I=new S(C,w,O).applyMatrix4(e.matrixWorldInverse),W=-I.z;return[(J*W+I.x*V)/s,(q*W-I.y*V)/a,W]}let x=C=>{let w=C*(1.5*ie+Math.atan2(d-3.91,f)),O=3.91-7.82*Xt(w),I=7.82*Tt(w);return[M(-5.25,I,O),M(5.25,I,O),M(-5.25,0,3.91)]};function L(C,w){let O=10.5*w,I=tt(ie-Math.atan2(f,d-3.91),ie/2-p,C);return[M(-5.25,0,3.91),M(5.25,0,3.91),M(-5.25,-O*Tt(I),3.91+O*Xt(I))]}let R=r.paint(t.faces,s,a,V,J,q,Rt*(1-b),K(6.05,10.91,i)*(1-b),m,xt,_);if(!R)throw Error("Resolu\xE7\xE3o");return{pixels:new Uint8ClampedArray(r.memory.buffer,R,s*a*4),dawn:Rt,horizon:at,sunX:xt,sunY:_,sunR:v,arrive:T,glow:m,collapse:b,paper:L,sheet:x,spine:[Z(-5.25,0,3.91),Z(5.25,0,3.91)],back:[Z(-5.25,0,-3.91),Z(5.25,0,-3.91)],focal:V}}}}var Rn=Math.PI*2,{min:Ts,max:Cn,sin:Kt,cos:Ae}=Math;function Ci(r,t){for(let[e,n]of t)r.addColorStop(e,n);return r}function In(r,t,e,n,i){r.fillStyle=Ci(r.createRadialGradient(t,e,0,t,e,n),i),r.fillRect(t-n,e-n,n*2,n*2)}var be=(r,t,e)=>"rgb("+r.map((n,i)=>tt(n,t[i],e)|0)+")",br=(r,t,e,n,i)=>{r.fillStyle=i,r.beginPath(),r.arc(t,e,n,0,Rn),r.fill()};function Cc(r,t,e,n,i){r.beginPath(),r.moveTo(t,e-n*1.41);for(let s=0;s<4;s++){let a=(s-1)*Rn/4,o=a+Rn/4;r.quadraticCurveTo(t+n*.128*(Ae(a)+Ae(o)),e+n*.128*(Kt(a)+Kt(o)),t+n*Ae(o),e+1.41*n*Kt(o))}r.fillStyle=i,r.fill()}function Rc(r,t,e,n,i){let{dawn:s,horizon:a,sunX:o,sunY:c,sunR:l,arrive:h,glow:u}=t,f=K(11.8,21.81,i),d=Cn(a,n*.51),p=Ts(e,n),g=Ci(r.createLinearGradient(0,0,0,d),[[0,be([5,16,31],[22,42,64],f)],[.28,be([12,28,53],[121,84,84],f)],[.61,be([24,48,75],[230,133,77],f)],[.877,be([47,69,96],[255,194,110],f)],[1,be([89,91,113],[255,229,171],f)]]);r.save(),r.globalAlpha*=K(4.1,8.35,i)*(1-K(24.93,29.46,i)),r.fillStyle=g,r.fillRect(0,0,e,n),r.save(),r.globalAlpha*=1-K(10.5,14.5,i),g=Ci(r.createLinearGradient(0,0,0,n),[[0,"#08172a"],[.19,"#112847"],[.54,"#304763"],[.81,"#112440"],[1,"#051324"]]),r.fillStyle=g,r.fillRect(0,0,e,n),r.restore();let y=791,A=()=>(y=Math.imul(y,16807)>>>0)/4294967296;r.save(),r.globalAlpha*=.92*(1-.77*f);for(let b=0;b<Ts(280,96*e/n+53);b++){let T=(e*(1+A())-p*.0022*i)%e,E=(n*A()+i*p*.0011)%n,F=A()*.45+.18+.099*Kt(b*133+i*1.5),G=p*(5e-4+A()*.0016);b%14===0?Cc(r,T,E,p*.0064,"rgba(255,215,145,"+F+")"):br(r,T,E,Cn(.57,G),"rgba(255,233,188,"+F+")")}if(r.restore(),r.restore(),i>11.3){r.save(),r.globalAlpha*=K(11.3,16.7,i),r.save(),r.globalAlpha*=1-h,In(r,o,c,l*4.5,[[0,"#fff8c6"],[.227,"#ffdf9499"],[.48,"#ffab5c43"],[1,"#ffa35700"]]),r.restore(),y=72131,r.save(),r.globalAlpha*=K(16.5,21.23,i),r.save(),r.globalAlpha*=1-h,In(r,o,c,l*2.2,[[0,"#ffefd2"],[.43,"#ffe499c2"],[1,"#f8ac4500"]]),r.beginPath();for(let b=0;b<91;b++){let T=b*Rn/91,E=1.29+.12*A()+(b%4===0?.21:0);r.moveTo(o+1.078*l*Ae(T),c+1.078*l*Kt(T)),r.lineTo(o+E*l*Ae(T),c+E*l*Kt(T))}r.lineWidth=p*.00125,r.strokeStyle="#ffedba9e",r.stroke();for(let b of[1.031,1.652,1.69,2.089])r.beginPath(),r.arc(o,c,l*b,0,Rn),r.strokeStyle=b>1.2?"#ffeac45c":"#fff0ccbf",r.stroke();r.restore(),r.globalAlpha*=1-K(.04,.66,t.collapse??0),Ar(r,o,c,l,h),r.restore(),y=33678,r.globalAlpha*=1-K(24.71,28.58,i);for(let b=0;b<3;b++){let T=Cn(a+n*.026,c+l*.67);r.beginPath(),r.moveTo(-10,n);for(let E=-1;E<39;E++){let F=E*e/35+Kt(.34*i+b)*e*.024;r.lineTo(F,T-p*(.075+.039*A()+.014*Ae(E*1.8+b)+.067*Math.abs((E-17)/17))*(1-b*.26))}r.lineTo(e+10,n),r.closePath(),r.fillStyle="rgba("+(88+b*24)+","+(72+b*13)+","+(76+b*9)+","+(.18+b*.038)+")",r.fill()}r.restore()}if(i>15.15&&i<25.89){r.save(),r.globalAlpha*=K(15.15,17.21,i)*(1-K(23.68,25.89,i));for(let b=0;b<3;b++){let T=(i-15.18)/10.76,E=e*(.106+.767*T)-b*p*.071,F=n*.296-p*(.089*T+.033*Kt(T*6+b))+(b===0?0:b*.024*p),G=p*(b===0?.029:.021),H=Kt(i*2.7+b*2);for(let V of[1,-1])r.beginPath(),r.moveTo(E,F),r.lineTo(E+G*V,F-G*(.45+.48*H)),r.lineTo(E+.34*G*V,F-.32*G),r.closePath(),r.fillStyle=V<0?"#f7d79d":"#ffefc2",r.fill()}r.restore()}}function Ar(r,t,e,n,i){if(r.save(),r.globalAlpha*=i,i>0){In(r,t,e,n*1.32,[[0,"#fbb75ec9"],[.63,"#d38f4e43"],[1,"#f9a73900"]]),r.lineWidth=Cn(.76,n*.004);for(let s of[1.022,1.242,1.279])r.beginPath(),r.arc(t,e,n*s,Math.PI*.936,Math.PI*2.064),r.strokeStyle="#f8d599b8",r.stroke();r.beginPath();for(let s=0;s<64;s++){let a=(s/63+1)*Math.PI,o=s%3?1.136:1.205;r.moveTo(t+Ae(a)*n*1.061,e+Kt(a)*n*1.061),r.lineTo(t+Ae(a)*n*o,e+Kt(a)*n*o)}r.stroke()}r.restore(),br(r,t,e,n,Ci(r.createLinearGradient(t,e-n,t,e+n),[[0,be([255,249,223],[255,243,199],i)],[.57,be([255,228,164],[255,203,115],i)],[1,be([255,187,99],[214,136,54],i)]]))}function Er(r,t,e,n){let i=Sr(r),s=t.getContext("2d"),a=e(2,2),o=a.getContext("2d"),c=e(2,2),l=c.getContext("2d");function h(u,f,d,p,g,y=!1,A={}){(c.width!==f||c.height!==d)&&(c.width=a.width=f,c.height=a.height=d);let b=i.draw(u,f,d,p,g,A),{sunX:T,sunY:E,sunR:F,arrive:G,glow:H}=b;if(l.clearRect(0,0,f,d),y?Ar(l,T,E,F,1):u>4.1&&Rc(l,b,f,d,u),o.putImageData(n(b.pixels,f,d),0,0),u<10||G>.32?(l.save(),l.shadowOffsetY=f*.016,l.shadowBlur=Ts(f,d)*.045,l.shadowColor="rgba(0,6,16,"+Cn(.45*(1-K(6.45,9.95,u)),.37*K(.32,1,G))+")",l.drawImage(a,0,0),l.restore()):l.drawImage(a,0,0),!y){H>0&&(l.save(),l.globalCompositeOperation="screen",l.globalAlpha=.48*H,In(l,T,E,F*2.32,[[0,"#ffbd51bd"],[.48,"#fa904424"],[1,"#e87a3200"]]),l.restore()),l.save(),l.globalAlpha=(1-G)*K(4.1,8.35,u);let V=Math.hypot(f,d)*.54;In(l,f*.5,d*.45,V,[[0,"#04102300"],[.389,"#04102300"],[.76,"#07162b2f"],[1,"#020918b8"]]),l.restore()}return t.width!==f&&(t.width=f),t.height!==d&&(t.height=d),s.globalCompositeOperation="copy",s.drawImage(c,0,0),{spine:b.spine,back:b.back,focal:b.focal,sheet:b.sheet,paper:b.paper}}return h}var Tr=new TextEncoder,Ic=Tr.encode("carta-2027/v2");function Pc(r){if(typeof r!="string"||r.length>500)return"";let t=r.normalize("NFC").replace(/[^\p{L}\p{M} \u2019.'-]/gu,"").replace(/\s+/g," ").trim();return new RegExp("\\p{L}","u").test(t)&&Array.from(t).length<=120?t:""}var Lc=r=>Uint8Array.from(atob(r.replace(/-/g,"+").replace(/_/g,"/")+"="),t=>t.charCodeAt(0));async function Dc(r){let t=await crypto.subtle.digest("SHA-256",r);return Array.from(new Uint8Array(t),e=>e.toString(16).padStart(2,"0")).join("")}var Uc=r=>btoa(String.fromCharCode(...r)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");async function wr(r,t){let e=/^#([a-zA-Z0-9_-]{42}[AEIMQUYcgkosw048])$/.exec(r);if(!e||!globalThis.crypto?.subtle)return"";try{let n=Lc(e[1]),i=await Dc(n),s=await t(i);if(!s||s.length!==540)return"";let a=await crypto.subtle.importKey("raw",n,"AES-GCM",!1,["decrypt"]),o=await crypto.subtle.decrypt({name:"AES-GCM",iv:s.subarray(0,12),additionalData:Ic},a,s.subarray(12)),c=new TextDecoder("utf-8",{fatal:!0}).decode(o).replace(/\0+$/,"");return Pc(c)===c?c:""}catch{return""}}function Cr(r){if(typeof r!="string"||r.length>600)return"";let t;try{t=decodeURIComponent(r).normalize("NFC")}catch{return""}let e=/^#([\p{L}\p{M}]+(?:-[\p{L}\p{M}]+)*)-([0-9]{2})$/u.exec(t);if(!e||Array.from(e[1]).length>120)return"";let n=e[1].split("-")[0].toLocaleLowerCase("pt-BR");return n[0].toLocaleUpperCase("pt-BR")+n.slice(1)}async function Nc(r){let t=decodeURIComponent(r).normalize("NFC").toLocaleLowerCase("pt-BR");return new Uint8Array(await crypto.subtle.digest("SHA-256",Tr.encode("carta-2027/alias/v1:"+t)))}async function Fc(r,t){if(!Cr(r)||!globalThis.crypto?.subtle)return"";try{let e=await Nc(r);return await wr("#"+Uc(e),async n=>{let i=t[n];return typeof i=="string"?Uint8Array.from(atob(i),s=>s.charCodeAt(0)):null})}catch{return""}}async function Rr(r){let t=Cr(r);if(t){if(location.protocol==="file:")return t;let e=new AbortController,n=setTimeout(()=>e.abort(),1600);try{let i=await fetch("aliases.json",{referrerPolicy:"no-referrer",cache:"no-store",signal:e.signal,redirect:"error"});if(i.ok){let s=await Fc(r,await i.json());if(s)return s}}catch{}finally{clearTimeout(n)}return t}return wr(r,async e=>{let n=document.getElementById("demo");if(n&&n.dataset.record===e)return Uint8Array.from(atob(n.textContent.trim()),a=>a.charCodeAt(0));if(location.protocol==="file:")return;let i=new AbortController,s=setTimeout(()=>i.abort(),4100);try{let a=await fetch("cartas/"+e+".bin",{referrerPolicy:"no-referrer",cache:"no-store",signal:i.signal,redirect:"error"});return a.ok?new Uint8Array(await a.arrayBuffer()):void 0}finally{clearTimeout(s)}})}var Ir=Ws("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AZ+TBBYNAAAZDQAACACTBO0CAZ+TBC0NAAAwDQAABgDtAgGfkwQAAAAAAAAAAP////8eAAAAXgkAAHUJAAAJABCAgPybBJ+TBAAAAAAAAAAA/////x4AAABeCQAAdQkAABsAEICAsJQEn5MEEICAyJQEn5MEEICAmJUEn5MEAAAAAAAAAAD/////HgAAAF4JAAB1CQAAGwAQgICwlASfkwQQgIDIlASfkwQQgICYlQSfkwQAAAAAAAAAAP////8eAAAAXgkAAHUJAAAJABCAgPybBJ+TBAAAAAAAAAAA/////x4AAAA3CwAAQQsAAAgAkwjtADefkwRBCwAATAsAAA4AkwTtADmfkwTtADefkwRMCwAAqAsAABIA7QA7n5ME7QA5n5ME7QA3n5MEAAAAAAAAAAD/////HgAAADcLAABBCwAACACTCO0AN5+TBEELAABMCwAADgCTBO0AOZ+TBO0AN5+TBEwLAACoCwAAEgDtADufkwTtADmfkwTtADefkwQAAAAAAAAAAP////8eAAAANwsAAEELAAAIAJMI7QA3n5MEQQsAAEwLAAAOAJME7QA5n5ME7QA3n5METAsAAKgLAAASAO0AO5+TBO0AOZ+TBO0AN5+TBAAAAAAAAAAA/////x4AAABfCwAAZQsAAAQA7QIDnwAAAAAAAAAA/////x4AAABnCwAAaAsAAAQA7QICnwAAAAAAAAAA/////x4AAABoCwAAbgsAAAQA7QICnwAAAAAAAAAA/////x4AAAB0CwAAegsAAAQA7QICnwAAAAAAAAAA/////x4AAAB6CwAAgAsAAAQA7QICnwAAAAAAAAAA/////x4AAAAcCwAAIgsAAAQA7QIBnwAAAAAAAAAA/////x4AAAAiCwAAKAsAAAQA7QIBnwAAAAAAAAAA/////x4AAACJCwAAigsAAAgAkwjtAgGfkwSjCwAApAsAAAYA7QIBn5MEAAAAAAAAAAD/////HgAAAJkLAACoCwAAGwAQgICAlQSfkwQQgICglASfkwQQgICAkQSfkwQAAAAAAAAAAP////8eAAAAmQsAAKgLAAAOAJME7QAZn5ME7QAVn5MEAAAAAAAAAAD/////HgAAAOcLAADoCwAABADtAgKfAAAAAAAAAAD/////HgAAAO4LAAD0CwAABADtAgGfAAAAAAAAAAD/////HgAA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AAAAghkAAIgZAAAGAO0CAJ+TBAAAAAAAAAAA/////x4AAACaGQAAuRkAAAQA7QAUn3QbAACAGwAABADtABSfAAAAAAAAAAD/////HgAAALAZAACAGwAABADtACyfAAAAAAAAAAD/////HgAAALcZAAC5GQAABADtAA6feRsAAHsbAAAEAO0CAJ97GwAAgBsAAAQA7QAOnwAAAAAAAAAA/////x4AAAABGgAAAxoAAAQA7QIBnwMaAAAOGgAABADtAEifAAAAAAAAAAD/////HgAAAAYaAAAVGgAABgDtAECfkwQVGgAAZxoAAAwA7QBAn5ME7QA+n5MEZxoAAG0aAAASAO0AQJ+TBO0APp+TBO0CA5+TBG0aAADHGgAADADtAECfkwTtAD6fkwQAAAAAAAAAAP////8eAAAAbRoAAG8aAAAEAO0CA59vGgAAxxoAAAQA7QAunwAAAAAAAAAA/////x4AAABKGgAAThoAAAQA7QICnwAAAAAAAAAA/////x4AAABSGgAAUxoAAAQA7QIDnwAAAAAAAAAA/////x4AAABTGgAAVhoAAAQA7QICnwAAAAAAAAAA/////x4AAAA8GgAAPhoAAAQA7QIBnz4aAADHGgAABADtAAafAAAAAAAAAAD/////HgAAAMEaAADCGgAABADtAgGfAAAAAAAAAAD/////HgAAANYaAADYGgAABADtAgGf2BoAAFAbAAAEAO0AQJ8AAAAAAAAAAP////8eAAAANRsAAFAbAAAEAO0CAp8AAAAAAAAAAP////8eAAAANRsAADsbAAAEAO0CAp8AAAAAAAAAAP////8eAAAAOxsAAEEbAAAEAO0CAp8AAAAAAAAAAP////8eAAAA8BoAAPYaAAAEAO0CAZ8AAAAAAAAAAP////8eAAAACRsAAFAbAAAEAO0CAp8AAAAAAAAAAP////8eAAAA6hoAAPAaAAAEAO0CAZ8AAAAAAAAAAP////8eAAAACRsAAA8bAAAEAO0CAp8AAAAAAAAAAP////8eAAAADxsAABUbAAAEAO0CAp8AAAAAAAAAAP////8eAAAAZhsAAIAbAAAOAJME7QAZn5ME7QAyn5MEAAAAAAAAAAD/////HgAAANQbAADaGwAABADtAgGfAAAAAAAAAAD/////HgAAANwbAADeGwAABADtAgGf3hsAAKkfAAAEAO0ATJ8AAAAAAAAAAP////8eAAAA4RsAAC0cAAADABEAn6IfAACkHwAABADtAgCfpB8AAKkfAAAEAO0ATp8AAAAAAAAAAP////8eAAAAhR8AAIcfAAAEAO0CAZ+HHwAAqR8AAAQA7QAOnwAAAAAAAAAA/////x4AAABkHAAAZhwAAAQA7QIAn2YcAABsHwAABADtAA2fAAAAAAAAAAD/////HgAAAKQcAACmHAAABADtAgKfphwAAJ0eAAAEAO0AFJ8AAAAAAAAAAP////8eAAAAcBwAAIscAAAGAJ4EAAAAAAAAAAAAAAAA/////x4AAADyHAAA9BwAAAQA7QICn/QcAACdHgAABADtABmfAAAAAAAAAAD/////HgAAAA8dAAAVHQAABADtAgKfAAAAAAAAAAD/////HgAAABUdAAAbHQAABADtAgKfAAAAAAAAAAD/////HgAAAPscAAABHQAABADtAgGfAAAAAAAAAAD/////HgAAAAEdAAAHHQAABADtAgGfAAAAAAAAAAD/////HgAAAKQcAACmHAAABADtAgKfphwAAJ0eAAAEAO0AFJ8AAAAAAAAAAP////8eAAAAtRwAALccAAAEAO0CAZ+3HAAAnR4AAAQA7QAZnwAAAAAAAAAA/////x4AAADSHAAA2BwAAAQA7QIBnwAAAAAAAAAA/////x4AAADYHAAA3hwAAAQA7QIBnwAAAAAAAAAA/////x4AAAC+HAAAxBwAAAQA7QIAnwAAAAAAAAAA/////x4AAADEHAAAyhwAAAQA7QIAnwAAAAAAAAAA/////x4AAAAwHQAAMh0AAAQA7QICnzIdAACdHgAABADtABmfAAAAAAAAAAD/////HgAAAE0dAABTHQAABADtAgKfAAAAAAAAAAD/////HgAAAFMdAABZHQAABADtAgKfAAAAAAAAAAD/////HgAAADkdAAA/HQAABADtAgGfAAAAAAAAAAD/////HgAAAD8dAABFHQAABADtAgGfAAAAAAAAAAD/////HgAAAG4dAABwHQAABADtAgKfcB0AAJ0eAAAEAO0AGZ8AAAAAAAAAAP////8eAAAAix0AAJEdAAAEAO0CAp8AAAAAAAAAAP////8eAAAAkR0AAJcdAAAEAO0CAp8AAAAAAAAAAP////8eAAAAdx0AAH0dAAAEAO0CAZ8AAAAAAAAAAP////8eAAAAfR0AAIMdAAAEAO0CAZ8AAAAAAAAAAP////8eAAAAsR0AALMdAAAEAO0CAp+zHQAAnR4AAAQA7QAZnwAAAAAAAAAA/////x4AAADOHQAA1B0AAAQA7QICnwAAAAAAAAAA/////x4AAADUHQAA2h0AAAQA7QICnwAAAAAAAAAA/////x4AAAC6HQAAwB0AAAQA7QIBnwAAAAAAAAAA/////x4AAADAHQAAxh0AAAQA7QIBnwAAAAAAAAAA/////x4AAAD0HQAA9h0AAAQA7QICn/YdAACdHgAABADtABmfAAAAAAAAAAD/////HgAAABEeAAAXHgAABADtAgKfAAAAAAAAAAD/////HgAAABceAAAdHgAABADtAgKfAAAAAAAAAAD/////HgAAAP0dAAADHgAABADtAgGfAAAAAAAAAAD/////HgAAAAMeAAAJHgAABADtAgGfAAAAAAAAAAD/////HgAAADIeAAA0HgAABADtAgKfNB4AAJ0eAAAEAO0AGZ8AAAAAAAAAAP////8eAAAATx4AAFUeAAAEAO0CAp8AAAAAAAAAAP////8eAAAAVR4AAFseAAAEAO0CAp8AAAAAAAAAAP////8eAAAAOx4AAEEeAAAEAO0CAZ8AAAAAAAAAAP////8eAAAAQR4AAEceAAAEAO0CAZ8AAAAAAAAAAP////8eAAAAcB4AAHIeAAAEAO0CAp9yHgAAnR4AAAQA7QAUnwAAAAAAAAAA/////x4AAACNHgAAkx4AAAQA7QICnwAAAAAAAAAA/////x4AAACTHgAAmR4AAAQA7QICnwAAAAAAAAAA/////x4AAAB5HgAAfx4AAAQA7QIBnwAAAAAAAAAA/////x4AAAB/HgAAhR4AAAQA7QIBnwAAAAAAAAAA/////x4AAADSHgAA0x4AAAYA7QIDPx6fAAAAAAAAAAD/////HgAAAPQeAAD2HgAABADtAgKf9h4AAGwfAAAEAO0AGZ8AAAAAAAAAAP////8eAAAA4x4AAOUeAAAEAO0CAp/lHgAAbB8AAAQA7QAVnwAAAAAAAAAA/////x4AAACrHgAArR4AAAQA7QICn60eAABsHwAABADtABSfAAAAAAAAAAD/////HgAAAMAeAADCHgAABADtAgGfwh4AAGwfAAAEAO0AFJ8AAAAAAAAAAP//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WAUSA8MAIAMJIAULA3ZmBRQGggUXPAOqfzwFGgYD1wB0BRgGIAOpfyAFMAYDFVgGA2sgBgMUWAYDbCAFDgYD1wB0BgOpfyAFMAYDFVgGA2sgBgMUWAUSA8MAIAUeAwkgBQsDdmYFFAaCBRc8A6p/PAUaBgPXAHQFGAYgA6l/IAUwBgMVWAYDayAGAxRYBgNsIAUOBgPXAHQGA6l/IAUwBgMVWAYDayAGAxRYBRIDwwAgBSoDCSAFCwN2ZgUUBsgFFzwDqn88BRoGA9cAdAUYBiADqX8gBTAGAxVYBgNrIAYDFFgGA2wgBQ4GA9cAdAYDqX8gBTAGAxVYBgNrIAYDFFgFEgPDACAoBQsDd2YFFAbIBRc8A6p/PAUaBgPXAHQFGAYgA6l/IAUwBgMVWAYDayAGAxRYBgNsIAUOBgPXAHQGA6l/IAUwBgMVWAYDayAGAxRYBRIDwwAgBR8oBQsDd54FFAZKBRc8A6p/PAUaBgPXAHQFGAYgA6l/IAUwBgMVWAYDayAGAxRYBgNsIAUOBgPXAHQGA6l/IAUwBgMVWAYDayAGAxRYBRIDwwAgBS4oBQsDd54FFAZKBRc8A6p/PAUaBgPXAHQFGAYgA6l/IAUwBgMVWAYDayAGAxRYBgNsIAUOBgPXAHQGA6l/IAUwBgMVWAYDayAGAxRYBRIDwwAgBQUDCSAGA6B/PAUNBgPlACAFDgZ0BRM8BRgGPQUbBlgFIoIFFGYFESADmn8gBUoGA+cAdAUkbwUhBiAFKjwDnn8gBRYGA+MALgUPBiAFGmYFH2YFQQYkBRKbBRAGZgOcfyAFMgYD5wBmBTYGSgUuIAU7IAVHIAOZfyAFMAYDFVgGA2sgBgMUWAVJAxAgBVsGSgUoBgPDAIIFHwYgBRSeBREgBRkgBSUgA5l/IAUwBgMVWAYDayAGAxRYBTUDECAFeAYuBW0GA8MAggVkBiAFVJAFWUoFUCAFXiAFaiADmX8gBTAGAxVYBgNrIAYDFFgFYQMQIAVzBkoFeCAFDAYDwwB0BgOZfzwFIwYD2wBYBScGCC4FIyAFFjwFAjwFEwhYBQ8gA6V/dAUBBgOhAZ4CDwABAQBCBG5hbWUACwpwYXBlbC53YXNtARoEAARtZXNoAQRtYXRzAgR2aWV3AwVwYWludAcSAQAPX19zdGFja19wb2ludGVyAIkBCXByb2R1Y2VycwIIbGFuZ3VhZ2UBA0MxMQAMcHJvY2Vzc2VkLWJ5AQVjbGFuZ1oxOS4xLjcgKGh0dHBzOi8vZ2l0aHViLmNvbS96aWdsYW5nL3ppZy1ib290c3RyYXAgZGUxYjAxYThjMWRkZGY3NWE1NjAxMjNhYzFjMmFiMTgyYjQ4MzBkYSkAag90YXJnZXRfZmVhdHVyZXMGKwtidWxrLW1lbW9yeSsOZXh0ZW5kZWQtY29uc3QrCm11bHRpdmFsdWUrD211dGFibGUtZ2xvYmFscysTbm9udHJhcHBpbmctZnB0b2ludCsIc2lnbi1leHQ=");var it=r=>document.getElementById(r),Hn=r=>document.querySelector(r),te=it("envelope"),Qt=it("invitation"),Un=it("heading"),Ue=it("openPanel"),Pn=it("open"),Pr=it("stage"),Dt=it("world"),yt=it("finale"),Bc=it("card"),zc=it("letter"),qt=it("leaf"),Pi=it("sound"),Nn=it("play"),zt=it("score"),Ur=Hn("#progress span"),Ri=Hn(".lid"),kc=Hn(".glow"),Nr=it("insert"),Yt=it("binding"),Vc=Hn(".seal"),fe=matchMedia("(prefers-reduced-motion: reduce)");for(let r of[Nr,Yt])r.firstElementChild.replaceWith(it("front").content.firstElementChild.cloneNode(!0));var Is=r=>document.body.dataset.mode=r,ws=it("wish").textContent,Hc=(r,t)=>{let e=document.createElement("canvas");return e.width=r,e.height=t,e},Gn=30.31,Fr=5.85,wt=0,sn=0,Fn=0,$t=!1,ae=!1,kt=!1,Ii=!1,jt="",Or=null,se=!1,Lt,Li,Ui,Ps=[],Ln=0,Vt=!1,Ct={},Di=465e3,Lr=0,Ne=!1,Us=!1,On=0,re=(r,t,e)=>{let n=nn((e-r)/(t-r));return n*n*n*(10+n*(-15+6*n))};function Br(r){jt=r,te.classList.toggle("many",jt.length>27),it("to").textContent=jt?"Para "+jt:"Para voc\xEA",te.setAttribute("aria-label",jt?"Abrir a carta para "+jt:"Abrir a carta"),it("address").textContent=jt?jt+", ":"",it("address").classList.toggle("extended",jt.length>64),it("wish").textContent=jt?ws[0].toLocaleLowerCase("pt-BR")+ws.slice(1):ws,rn()}async function zr(){let r=++Lr,t=await Rr(location.hash);r===Lr&&Br(t)}function rn(){let r=$t&&Qt.hidden;if(r&&(Qt.hidden=!1),te.offsetWidth){let d=it("to"),p=te.offsetWidth,g=d.textContent.length,y=jt.length>27,A=p*(g>30?.056:g>19?.068:.087),b=(y?.79:g>18?.527:.615)*p;for(d.style.margin="0 auto",d.style.width=b+"px",d.style.fontSize=A+"px";(d.scrollHeight>p*(y?.183:.128)||d.scrollWidth>b+2)&&A>5.8;)A-=.45,d.style.fontSize=A+"px";d.parentElement.style.paddingTop=y?"0":d.offsetHeight>p*.103?".24%":"2%"}let t=Pr.clientWidth,e=Pr.clientHeight,n=Math.min(1.65,Math.sqrt(Di/(t*e))),i=Bc.getBoundingClientRect(),s=Hn(".mini").getBoundingClientRect(),a=qt.offsetWidth,o=qt.offsetHeight,c=te.offsetWidth||Ct.cw,l=i.x+qt.offsetLeft,h=i.y+qt.offsetTop,u=Math.min(t*.872,e*.828),f=s.width>0&&qt.offsetLeft>a*.5;Ct={w:t,h:e,a:Math.max(1,Math.round(t*n)),b:Math.max(1,Math.round(e*n)),left:l,up:h,W:a,H:o,low:f,card:s.width/t,center:(s.x+s.width*.5)/t,top:(s.bottom-s.width*.01)/e,cw:c,initial:te.offsetTop||Ct.initial||.52*e,span:u/t,pos:.453,base:s.width},r&&(Qt.hidden=!0),Yt.style.width=u+"px",Yt.style.height=u*7.82/10.5+"px"}function Gc(){let r=11203,t=()=>(r=Math.imul(r,16807)>>>0)/4294967296;for(let e=0;e<114;e++){let n=document.createElement("i"),i=e%13===1,s=t()*100,a=t()*100;s>18&&s<82&&(a>9&&a<35||a>67&&a<90)||(i&&(n.className="big"),n.style.cssText="left:"+s+"%;top:"+a+"%;--s:"+(i?t()*7+6:t()*1.77+.45)+"px;--a:"+(t()*.51+.19)+";--delay:-"+t()*6+"s",it("stars").append(n))}}function Wc(){if(!(Lt||!(window.AudioContext||window.webkitAudioContext)))try{Lt=new(window.AudioContext||window.webkitAudioContext),Li=Lt.createGain(),Li.gain.value=.58,Li.connect(Lt.destination),Ui=Lt.createBuffer(1,Lt.sampleRate*1.35,Lt.sampleRate);let r=Ui.getChannelData(0);for(let t=0;t<r.length;t++)r[t]=(Math.random()-.5)*2}catch{}}function Xc(r,t,e,n){if(!Lt||!Ui)return;let i=Lt.createBufferSource(),s=Lt.createBiquadFilter(),a=Lt.createGain();i.buffer=Ui,s.type="bandpass",s.Q.value=.57,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(n*.48,r+t),i.connect(s),s.connect(a),a.connect(Li),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(e,r+t*.31),a.gain.linearRampToValueAtTime(e*.29,r+t*.53),a.gain.linearRampToValueAtTime(e*.72,r+t*.66),a.gain.exponentialRampToValueAtTime(1e-4,r+t),i.start(r,.04,t),Ps.push(i)}var Cs=[[.42,.28,.029,2400],[.78,1.17,.044,2120],[1.78,.68,.049,1800],[2.51,1.18,.044,2340],[3.11,.56,.022,3500],[4.38,1.06,.032,1740],[5.58,.9,.019,2230],[6.73,.93,.022,2040],[7.63,1.13,.017,2124],[8.71,.91,.014,3100],[18.96,1.22,.018,1710],[26.36,1.18,.029,1692]];function Ni(){Ps.forEach(r=>{try{r.stop()}catch{}}),Ps=[]}function Bn(r=!1){if(!(kt||Vt)){if(Wc(),Lt?.resume().catch(()=>{}),r||Math.abs(zt.currentTime-wt)>.6)try{zt.currentTime=wt}catch{}zt.muted=!1,zt.play().catch(t=>{t.name!=="AbortError"&&!kt&&(kt=!0,Ni(),Ls())})}}function Ls(){Pi.querySelector("use").setAttribute("href",kt?"#silent":"#volume"),Pi.querySelector("span").hidden=!kt,Pi.setAttribute("aria-label",kt?"Clique aqui para ativar o som":"Silenciar som")}Pi.addEventListener("click",()=>{kt=!kt,Ls(),zt.muted=kt,kt?(zt.pause(),Ni()):$t&&!ae?Bn():Ne&&((zt.ended||zt.currentTime>=30)&&(zt.currentTime=0),zt.play().catch(()=>{kt=!0,Ls()}))});function zn(r,t){Nn.setAttribute("aria-label",r),Nn.querySelector("use").setAttribute("href","#"+t)}function Ns(r){let{w:t,h:e,cw:n,span:i,pos:s,initial:a}=Ct,o=K(0,1.62,r),c=re(.15,1.99,r),l=re(1.85,4.14,r),h=K(1.91,3.86,r),u=re(2.76,4.21,r),f=tt(tt(1,Math.min(t*.988,e*.94)/n,o),i*t/(n*.77),u),d=.62*n*f,p=tt(a,e*.541,o),g=p+(e+d*1.139-p)*l,y=tt(p,e*s,h)-Math.sin(Math.PI*h)*Math.min(30,e*.043),A=-5*(1-c),b=10*(1-c),T=179.75*re(.39,2.22,r);te.style.transform="translate(-50%,-50%) translateY("+(g-a)+"px) perspective(1400px) rotateZ("+A+"deg) rotateX("+b+"deg) scale("+f+")",Ri.style.transform="perspective("+Math.max(720,3.1*n)+"px) rotateX("+T+"deg)",Ri.classList.toggle("turned",T>90),Ri.classList.toggle("lowered",T>90),Ri.style.filter="brightness("+(1-.27*Math.sin(T*Math.PI/180))+")",Vc.style.filter="drop-shadow(1px 2px 1px #612d10ad) drop-shadow(2px "+(3+7*K(.34,.77,r))+"px 4px #60361575) contrast(1.13)",kc.style.opacity=String(.83*K(.46,1.91,r)*(1-K(2.36,3.37,r))),Nr.style.transform="translate(-50%,-50%) translateY("+(y-g)/f+"px)";let E=Vt||document.body.hasAttribute("data-replay")?1:K(.04,.82,r);Un.style.opacity=Ue.style.opacity=String(1-E),Un.hidden=Ue.hidden=E===1,Qt.hidden=r>=4.24}function kr([r,t,e],n,i,s=0,a=0){let{w:o,h:c}=Ct,l=r[2],h=E=>(E[0]*o-s*E[2])/l,u=E=>(E[1]*c-a*E[2])/l,f=h(r),d=u(r),p=(t[2]/l-1)/n,g=(e[2]/l-1)/i,y=(h(t)-f)/n,A=(u(t)-d)/n,b=(h(e)-f)/i,T=(u(e)-d)/i;return{matrix:"matrix3d("+[y,A,0,p,b,T,0,g,0,0,1,0,f,d,0,1].join(",")+")",front:(y-f*p)*(T-d*g)-(A-d*p)*(b-f*g)>0}}function Vr(r,t){let e=r.sheet(t),n=Ct.span*Ct.w,i=kr(e,n,n*7.82/10.5);Yt.hidden=!1,Yt.style.transform=i.matrix,Yt.toggleAttribute("data-flipped",!i.front),Yt.style.setProperty("--shade",String(.57*Math.sin(Math.PI*t)))}function Hr(r,t){let{W:e,H:n,left:i,up:s,low:a}=Ct;if(t<=1e-5){yt.style.visibility="hidden";return}if(yt.style.visibility="visible",a){let o=re(0,1,t);qt.style.transform="perspective(1100px) rotateY("+-89.97*(1-o)+"deg)",qt.style.transformOrigin="0 50%"}else{let o=r.paper(t,n/e);qt.style.transformOrigin="0 0",qt.style.transform=kr(o,e,n,i,s).matrix}qt.style.setProperty("--shade",String((1-t)*.97)),it("words").style.opacity=String(K(.42,.98,t))}function Ee(r,t=0){let{a:e,b:n,top:i,card:s}=Ct;return Or(r,e,n,i,s,!1,{...Ct,close:t})}function Gr(r){if(r<4.24)Ns(r),Dt.hidden=Yt.hidden=!0;else{Qt.hidden=Un.hidden=Ue.hidden=!0;let t=Ee(r);Dt.hidden=!1,r<6.22?Vr(t,re(4.24,6.22,r)):Yt.hidden=!0,Hr(t,re(Ct.low?27.36:26.14,29.91,r))}for(Ur.style.transform="scaleX("+nn(r/Gn)+")";Ln<Cs.length&&r>=Cs[Ln][0];){let[t,e,n,i]=Cs[Ln++];if(Lt&&!kt&&r-t<.34)try{Xc(Lt.currentTime+.021,e,n,i)}catch{}}}function Wr(r){let t=re(.73,2.44,r),e=1-re(2.26,3.47,r);if(Ur.style.transform="scaleX(0)",r<=3.47){Dt.hidden=!1;let n=Ee(Gn,t);Hr(n,1-re(0,1.01,r)),r>2.26?Vr(n,e):Yt.hidden=!0}else Yt.hidden=Dt.hidden=!0,Ns(4.24*(1-K(3.47,Fr,r)))}function Fs(r){if(!$t||ae)return;let t=nn((r-On)/1e3);if(On=r,wt=Math.min(wt+Math.min(t,.18),Math.max(0,(r-sn)/1e3)),(r-sn)/1e3-wt>.22&&(sn=r-wt*1e3,!Vt&&!kt&&Bn()),Vt&&wt>=Fr&&(Vt=!1,wt=Ln=0,sn=r,Bn(!0)),!Vt&&wt>=Gn){kn();return}try{Vt?Wr(wt):Gr(wt)}catch{se=!1,kn();return}$t&&(Fn=requestAnimationFrame(Fs))}function kn(){cancelAnimationFrame(Fn),$t=ae=Vt=!1,Ne=!0;let r=se&&!fe.matches;if(rn(),Qt.hidden=Un.hidden=Ue.hidden=Yt.hidden=!0,yt.inert=!1,yt.removeAttribute("aria-hidden"),yt.style.visibility="",qt.style.transform="none",qt.style.removeProperty("--shade"),it("words").style.opacity="1",Is("final"),yt.scrollTop=0,Dt.style.transform="",Dt.hidden=!r,document.body.toggleAttribute("data-live",r),r)try{Ee(Gn)}catch{Vn()}zn("Rever a carta","repeat"),it("status").textContent="",zc.focus({preventScroll:!0})}function Vn(){se=!1,Dt.hidden=!0,document.body.removeAttribute("data-live")}function Os(){if(!Us||$t)return;let r=Ne;if(document.body.toggleAttribute("data-replay",r&&se&&!fe.matches),r&&(zt.pause(),Ni(),yt.scrollTop=0,Dt.style.transform="",fe.matches||!se)){Ne=!1,Is("waiting"),Pn.disabled=te.disabled=!1,yt.inert=!0,yt.setAttribute("aria-hidden","true"),Dt.hidden=!0,Qt.inert=Ue.inert=Qt.hidden=Ue.hidden=Un.hidden=!1,rn(),Ns(0),zn("Reproduzir carta","continue"),Pn.focus({preventScroll:!0});return}if($t=!0,ae=!1,wt=Ln=0,Ne=!1,Vt=r&&se&&!fe.matches,Vt||Bn(!0),fe.matches||!se){kn();return}Is("film"),Vt&&(Qt.hidden=!1),yt.inert=!0,yt.setAttribute("aria-hidden","true"),Ue.inert=!0,Qt.inert=!0,Pn.disabled=te.disabled=!0,document.body.setAttribute("data-live",""),rn(),Vt&&(Qt.hidden=!0,yt.style.visibility="visible"),it("status").textContent="A carta se abre. Uma cidade de papel desperta e o primeiro sol de 2027 nasce sobre a ponte.",zn("Pausar anima\xE7\xE3o","hold"),Nn.focus({preventScroll:!0}),sn=On=performance.now(),Fn=requestAnimationFrame(Fs)}function Ds(){if(!$t){Os();return}ae?(ae=!1,On=performance.now(),sn=On-wt*1e3,zn("Pausar anima\xE7\xE3o","hold"),Bn(),Fn=requestAnimationFrame(Fs)):(ae=!0,cancelAnimationFrame(Fn),zt.pause(),Ni(),zn("Continuar anima\xE7\xE3o","continue"))}Nn.addEventListener("click",Ds);Pn.addEventListener("click",Os);te.addEventListener("click",Os);document.addEventListener("visibilitychange",()=>{document.hidden?(Ii=$t&&!ae,Ii?Ds():$t||zt.pause()):Ii&&ae&&(Ii=!1,Ds())});yt.addEventListener("scroll",()=>{Ne&&!Dt.hidden&&(Dt.style.transform="translateY("+-yt.scrollTop+"px)")},{passive:!0});function Dn(){let r=window.visualViewport,t=r&&Math.abs(r.scale-1)<.01?r.height:innerHeight;if(t>0&&document.documentElement.style.setProperty("--vh",Math.ceil(t)+"px"),rn(),!(!Us||!se)){if(Ne&&!Dt.hidden){let e=yt.scrollTop;Ct.top+=e/Ct.h;try{Ee(Gn)}catch{Vn()}}else if($t&&ae)try{Vt?Wr(wt):Gr(wt)}catch{Vn(),kn()}}}var Dr=0;function Bs(){cancelAnimationFrame(Dr),Dr=requestAnimationFrame(Dn)}for(let r of["resize","orientationchange","pageshow"])addEventListener(r,Bs);window.visualViewport?.addEventListener("resize",Bs,{passive:!0});window.visualViewport?.addEventListener("scroll",Bs,{passive:!0});fe.addEventListener?.("change",()=>{fe.matches&&$t?kn():!fe.matches&&!se&&Xr().catch(Vn)});window.addEventListener("hashchange",()=>{Br(""),zr().then(Dn)});function Rs(){return new Promise(r=>requestAnimationFrame(r))}async function Xr(){if(fe.matches||!window.WebAssembly?.instantiate||!Dt.getContext("2d"))return;let{instance:r}=await WebAssembly.instantiate(Ir);Or=Er(r.exports,Dt,Hc,(i,s,a)=>new ImageData(i,s,a)),await Rs(),Ee(23.12),await Rs();let t=performance.now();Ee(12.9);let e=performance.now()-t;await Rs(),t=performance.now(),Ee(15.45);let n=Math.min(e,performance.now()-t);Di=n>68?216e3:n>44?299e3:n>27?415e3:n>16?532e3:683e3,Ct.w>Ct.h&&(Di=Math.min(94e4,Di*1.36)),rn(),Ee(4.24),se=!0}async function qc(){yt.inert=!0,yt.setAttribute("aria-hidden","true"),Gc(),Dn();let r=Promise.allSettled([...Array.from(document.images).map(t=>t.decode?.()),document.fonts?.ready]);await Promise.all([zr(),Xr().catch(Vn),Promise.race([r,new Promise(t=>setTimeout(t,3900))])]),Dn(),document.fonts?.ready.then(Dn),Us=!0,document.body.removeAttribute("data-preparing"),Nn.disabled=Pn.disabled=te.disabled=!1}qc();})();
