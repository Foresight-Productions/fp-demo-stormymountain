(()=>{var Wl=0,yo=1,Xl=2;var _s=1,ql=2,Ui=3,An=0,Ut=1,un=2,dn=0,ti=1,xs=2,Mo=3,So=4,Yl=5;var Bn=100,Zl=101,$l=102,Jl=103,Kl=104,jl=200,Ql=201,ec=202,tc=203,nr=204,ir=205,nc=206,ic=207,sc=208,rc=209,ac=210,oc=211,lc=212,cc=213,hc=214,sr=0,rr=1,ar=2,ni=3,or=4,lr=5,cr=6,hr=7,bo=0,uc=1,dc=2,jt=0,To=1,Ao=2,Eo=3,vs=4,wo=5,Co=6,Ro=7;var Io=300,Xn=301,ri=302,Gr=303,Hr=304,ys=306,ii=1e3,on=1001,Ai=1002,St=1003,fc=1004;var Ms=1005;var xt=1006,Wr=1007;var Qt=1008;var Gt=1009,Po=1010,Lo=1011,Di=1012,Xr=1013,en=1014,tn=1015,fn=1016,qr=1017,Yr=1018,Fi=1020,Uo=35902,Do=35899,Fo=1021,No=1022,Yt=1023,ln=1026,qn=1027,Oo=1028,Zr=1029,Yn=1030,$r=1031;var Jr=1033,Ss=33776,bs=33777,Ts=33778,As=33779,Kr=35840,jr=35841,Qr=35842,ea=35843,ta=36196,na=37492,ia=37496,sa=37488,ra=37489,Es=37490,aa=37491,oa=37808,la=37809,ca=37810,ha=37811,ua=37812,da=37813,fa=37814,pa=37815,ma=37816,ga=37817,_a=37818,xa=37819,va=37820,ya=37821,Ma=36492,Sa=36494,ba=36495,Ta=36283,Aa=36284,ws=36285,Ea=36286;var Yi=2300,ur=2301,tr=2302,uo=2303,fo=2400,po=2401,mo=2402;var pc=3200;var Bo=0,mc=1,wn="",Tt="srgb",Zi="srgb-linear",$i="linear",Je="srgb";var ei=7680;var go=519,gc=512,_c=513,xc=514,wa=515,vc=516,yc=517,Ca=518,Mc=519,_o=35044;var zo="300 es",Kt=2e3,Ji=2001;function vh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ki(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sc(){let i=Ki("canvas");return i.style.display="block",i}var bl={},Ei=null;function ko(...i){let e="THREE."+i.shift();Ei?Ei("log",e,...i):console.log(e,...i)}function bc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=bc(i);let e="THREE."+i.shift();if(Ei)Ei("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=bc(i);let e="THREE."+i.shift();if(Ei)Ei("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dr(...i){let e=i.join(" ");e in bl||(bl[e]=!0,Re(...i))}function Tc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ac={[sr]:rr,[ar]:cr,[or]:hr,[ni]:lr,[rr]:sr,[cr]:ar,[hr]:or,[lr]:ni},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var za=Math.PI/180,fr=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function ka(i,e,t){return(1-t)*i+t*e}function ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qo=class qo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qo.prototype.isVector2=!0;var Ee=qo,hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],x=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==f||u!==x){let m=l*h+c*f+u*x+d*y;m<0&&(h=-h,f=-f,x=-x,y=-y,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);p=Math.sin(p*M)/A,o=Math.sin(o*M)/A,l=l*p+h*o,c=c*p+f*o,u=u*p+x*o,d=d*p+y*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+x*o,d=d*p+y*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+u*d+l*f-c*h,e[t+1]=l*x+u*h+c*d-o*f,e[t+2]=c*x+u*f+o*h-l*d,e[t+3]=u*x-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d-h*f*x;break;case"YXZ":this._x=h*u*d+c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d+h*f*x;break;case"ZXY":this._x=h*u*d-c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d-h*f*x;break;case"ZYX":this._x=h*u*d-c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d+h*f*x;break;case"YZX":this._x=h*u*d+c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d-h*f*x;break;case"XZY":this._x=h*u*d-c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d+h*f*x;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yo=class Yo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Va.copy(this).projectOnVector(e),this.sub(Va)}reflect(e){return this.sub(Va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yo.prototype.isVector3=!0;var U=Yo,Va=new U,Tl=new hn,Zo=class Zo{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],x=n[8],y=s[0],m=s[3],p=s[6],M=s[1],A=s[4],b=s[7],C=s[2],T=s[5],R=s[8];return r[0]=a*y+o*M+l*C,r[3]=a*m+o*A+l*T,r[6]=a*p+o*b+l*R,r[1]=c*y+u*M+d*C,r[4]=c*m+u*A+d*T,r[7]=c*p+u*b+d*R,r[2]=h*y+f*M+x*C,r[5]=h*m+f*A+x*T,r[8]=h*p+f*b+x*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,x=t*d+n*h+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zo.prototype.isMatrix3=!0;var Fe=Zo,Ga=new Fe,Al=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sh(){let i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wn?$i:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return dr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return dr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:e,whitePoint:n,transfer:$i,toXYZ:Al,fromXYZ:El,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:Al,fromXYZ:El,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var He=Sh();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var di,pr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{di===void 0&&(di=Ki("canvas")),di.width=e.width,di.height=e.height;let s=di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ki("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tn(t[n]/255)*255):t[n]=Tn(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bh=0,wi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ha(s[a].image)):r.push(Ha(s[a]))}else r=Ha(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var Th=0,Wa=new U,At=class i extends cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=on,s=on,r=xt,a=Qt,o=Yt,l=Gt,c=i.DEFAULT_ANISOTROPY,u=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=Cs(),this.name="",this.source=new wi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Io)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case Ai:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case Ai:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=Io;At.DEFAULT_ANISOTROPY=1;var $o=class $o{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],x=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(f+1)/2,C=(p+1)/2,T=(u+h)/4,R=(d+y)/4,_=(x+m)/4;return A>b&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=R/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=_/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(d-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$o.prototype.isVector4=!0;var lt=$o,mr=class extends cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new At(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ji=class extends At{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends At{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class Vr{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,x,y,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,x,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=x,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/fi.setFromMatrixColumn(e,0).length(),r=1/fi.setFromMatrixColumn(e,1).length(),a=1/fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,x=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+x*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,x=c*u,y=c*d;t[0]=h+y*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-x,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,x=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,x=o*u,y=o*d;t[0]=l*u,t[4]=x*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,x=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=x*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+x,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,f=a*c,x=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-x,t[2]=x*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ah,e,Eh)}lookAt(e,t,n){let s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Pn.crossVectors(n,Ot),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Pn.crossVectors(n,Ot)),Pn.normalize(),Fs.crossVectors(Ot,Pn),s[0]=Pn.x,s[4]=Fs.x,s[8]=Ot.x,s[1]=Pn.y,s[5]=Fs.y,s[9]=Ot.y,s[2]=Pn.z,s[6]=Fs.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],x=n[2],y=n[6],m=n[10],p=n[14],M=n[3],A=n[7],b=n[11],C=n[15],T=s[0],R=s[4],_=s[8],E=s[12],F=s[1],w=s[5],I=s[9],O=s[13],z=s[2],P=s[6],B=s[10],V=s[14],J=s[3],Q=s[7],le=s[11],ge=s[15];return r[0]=a*T+o*F+l*z+c*J,r[4]=a*R+o*w+l*P+c*Q,r[8]=a*_+o*I+l*B+c*le,r[12]=a*E+o*O+l*V+c*ge,r[1]=u*T+d*F+h*z+f*J,r[5]=u*R+d*w+h*P+f*Q,r[9]=u*_+d*I+h*B+f*le,r[13]=u*E+d*O+h*V+f*ge,r[2]=x*T+y*F+m*z+p*J,r[6]=x*R+y*w+m*P+p*Q,r[10]=x*_+y*I+m*B+p*le,r[14]=x*E+y*O+m*V+p*ge,r[3]=M*T+A*F+b*z+C*J,r[7]=M*R+A*w+b*P+C*Q,r[11]=M*_+A*I+b*B+C*le,r[15]=M*E+A*O+b*V+C*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],x=e[3],y=e[7],m=e[11],p=e[15],M=l*f-c*h,A=o*f-c*d,b=o*h-l*d,C=a*f-c*u,T=a*h-l*u,R=a*d-o*u;return t*(y*M-m*A+p*b)-n*(x*M-m*C+p*T)+s*(x*A-y*C+p*R)-r*(x*b-y*T+m*R)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],x=e[12],y=e[13],m=e[14],p=e[15],M=t*o-n*a,A=t*l-s*a,b=t*c-r*a,C=n*l-s*o,T=n*c-r*o,R=s*c-r*l,_=u*y-d*x,E=u*m-h*x,F=u*p-f*x,w=d*m-h*y,I=d*p-f*y,O=h*p-f*m,z=M*O-A*I+b*w+C*F-T*E+R*_;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/z;return e[0]=(o*O-l*I+c*w)*P,e[1]=(s*I-n*O-r*w)*P,e[2]=(y*R-m*T+p*C)*P,e[3]=(h*T-d*R-f*C)*P,e[4]=(l*F-a*O-c*E)*P,e[5]=(t*O-s*F+r*E)*P,e[6]=(m*b-x*R-p*A)*P,e[7]=(u*R-h*b+f*A)*P,e[8]=(a*I-o*F+c*_)*P,e[9]=(n*F-t*I-r*_)*P,e[10]=(x*T-y*b+p*M)*P,e[11]=(d*b-u*T-f*M)*P,e[12]=(o*E-a*w-l*_)*P,e[13]=(t*w-n*E+s*_)*P,e[14]=(y*A-x*C-m*M)*P,e[15]=(u*C-d*A+h*M)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,x=r*d,y=a*u,m=a*d,p=o*d,M=l*c,A=l*u,b=l*d,C=n.x,T=n.y,R=n.z;return s[0]=(1-(y+p))*C,s[1]=(f+b)*C,s[2]=(x-A)*C,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(h+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(x+A)*R,s[9]=(m-M)*R,s[10]=(1-(h+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=fi.set(s[0],s[1],s[2]).length(),o=fi.set(s[4],s[5],s[6]).length(),l=fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zt.copy(this);let c=1/a,u=1/o,d=1/l;return Zt.elements[0]*=c,Zt.elements[1]*=c,Zt.elements[2]*=c,Zt.elements[4]*=u,Zt.elements[5]*=u,Zt.elements[6]*=u,Zt.elements[8]*=d,Zt.elements[9]*=d,Zt.elements[10]*=d,t.setFromRotationMatrix(Zt),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Kt,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===Kt)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ji)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kt,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===Kt)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ji)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vr.prototype.isMatrix4=!0;var at=Vr,fi=new U,Zt=new at,Ah=new U(0,0,0),Eh=new U(1,1,1),Pn=new U,Fs=new U,Ot=new U,wl=new at,Cl=new hn,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Qi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wh=0,Rl=new U,pi=new hn,xn=new at,Ns=new U,Vi=new U,Ch=new U,Rh=new hn,Il=new U(1,0,0),Pl=new U(0,1,0),Ll=new U(0,0,1),Ul={type:"added"},Ih={type:"removed"},mi={type:"childadded",child:null},Xa={type:"childremoved",child:null},Xt=class i extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new zn,n=new hn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Fe}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.multiply(pi),this}rotateOnWorldAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.premultiply(pi),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Pl,e)}rotateZ(e){return this.rotateOnAxis(Ll,e)}translateOnAxis(e,t){return Rl.copy(e).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Pl,e)}translateZ(e){return this.translateOnAxis(Ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ns.copy(e):Ns.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Vi,Ns,this.up):xn.lookAt(Ns,Vi,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),pi.setFromRotationMatrix(xn),this.quaternion.premultiply(pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ul),mi.child=e,this.dispatchEvent(mi),mi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ih),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ul),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,e,Ch),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,Rh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new U(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ph={type:"move"},Ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&h>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ph)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Os={h:0,s:0,l:0};function qa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=He.workingColorSpace){if(e=Mh(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qa(a,r,e+1/3),this.g=qa(a,r,e),this.b=qa(a,r,e-1/3)}return He.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Ec[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return He.workingToColorSpace(Rt.copy(this),e),Math.round(Ve(Rt.r*255,0,255))*65536+Math.round(Ve(Rt.g*255,0,255))*256+Math.round(Ve(Rt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(Rt.copy(this),t);let n=Rt.r,s=Rt.g,r=Rt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Tt){He.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,s=Rt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Os);let n=ka(Ln.h,Os.h,t),s=ka(Ln.s,Os.s,t),r=ka(Ln.l,Os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new Ze;Ze.NAMES=Ec;var es=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$t=new U,vn=new U,Ya=new U,yn=new U,gi=new U,_i=new U,Dl=new U,Za=new U,$a=new U,Ja=new U,Ka=new lt,ja=new lt,Qa=new lt,On=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$t.subVectors(e,t),s.cross($t);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$t.subVectors(s,t),vn.subVectors(n,t),Ya.subVectors(e,t);let a=$t.dot($t),o=$t.dot(vn),l=$t.dot(Ya),c=vn.dot(vn),u=vn.dot(Ya),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ka.setScalar(0),ja.setScalar(0),Qa.setScalar(0),Ka.fromBufferAttribute(e,t),ja.fromBufferAttribute(e,n),Qa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ka,r.x),a.addScaledVector(ja,r.y),a.addScaledVector(Qa,r.z),a}static isFrontFacing(e,t,n,s){return $t.subVectors(n,t),vn.subVectors(e,t),$t.cross(vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $t.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),$t.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;gi.subVectors(s,n),_i.subVectors(r,n),Za.subVectors(e,n);let l=gi.dot(Za),c=_i.dot(Za);if(l<=0&&c<=0)return t.copy(n);$a.subVectors(e,s);let u=gi.dot($a),d=_i.dot($a);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(gi,a);Ja.subVectors(e,r);let f=gi.dot(Ja),x=_i.dot(Ja);if(x>=0&&f<=x)return t.copy(r);let y=f*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(_i,o);let m=u*x-f*d;if(m<=0&&d-u>=0&&f-x>=0)return Dl.subVectors(r,s),o=(d-u)/(d-u+(f-x)),t.copy(s).addScaledVector(Dl,o);let p=1/(m+y+h);return a=y*p,o=h*p,t.copy(n).addScaledVector(gi,a).addScaledVector(_i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jt):Jt.fromBufferAttribute(r,a),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),zs.subVectors(this.max,Gi),xi.subVectors(e.a,Gi),vi.subVectors(e.b,Gi),yi.subVectors(e.c,Gi),Un.subVectors(vi,xi),Dn.subVectors(yi,vi),Jn.subVectors(xi,yi);let t=[0,-Un.z,Un.y,0,-Dn.z,Dn.y,0,-Jn.z,Jn.y,Un.z,0,-Un.x,Dn.z,0,-Dn.x,Jn.z,0,-Jn.x,-Un.y,Un.x,0,-Dn.y,Dn.x,0,-Jn.y,Jn.x,0];return!eo(t,xi,vi,yi,zs)||(t=[1,0,0,0,1,0,0,0,1],!eo(t,xi,vi,yi,zs))?!1:(ks.crossVectors(Un,Dn),t=[ks.x,ks.y,ks.z],eo(t,xi,vi,yi,zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new U,new U,new U,new U,new U,new U,new U,new U],Jt=new U,Bs=new kn,xi=new U,vi=new U,yi=new U,Un=new U,Dn=new U,Jn=new U,Gi=new U,zs=new U,ks=new U,Kn=new U;function eo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Kn.fromArray(i,r);let o=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),l=e.dot(Kn),c=t.dot(Kn),u=n.dot(Kn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var gt=new U,Vs=new Ee,Lh=0,zt=class extends cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_o,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vs.fromBufferAttribute(this,t),Vs.applyMatrix3(e),this.setXY(t,Vs.x,Vs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_o&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var ts=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ns=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Uh=new kn,Hi=new U,to=new U,Ri=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Uh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hi.subVectors(e,this.center);let t=Hi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hi.copy(e.center).add(to)),this.expandByPoint(Hi.copy(e.center).sub(to))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dh=0,Wt=new at,no=new Xt,Mi=new U,Bt=new kn,Wi=new kn,Mt=new U,Ft=class i extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vh(e)?ns:ts)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,n){return Wt.makeTranslation(e,t,n),this.applyMatrix4(Wt),this}scale(e,t,n){return Wt.makeScale(e,t,n),this.applyMatrix4(Wt),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Bt.min,Wi.min),Bt.expandByPoint(Mt),Mt.addVectors(Bt.max,Wi.max),Bt.expandByPoint(Mt)):(Bt.expandByPoint(Wi.min),Bt.expandByPoint(Wi.max))}Bt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Mt.fromBufferAttribute(o,c),l&&(Mi.fromBufferAttribute(e,c),Mt.add(Mi)),s=Math.max(s,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new U,l[_]=new U;let c=new U,u=new U,d=new U,h=new Ee,f=new Ee,x=new Ee,y=new U,m=new U;function p(_,E,F){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,F),h.fromBufferAttribute(r,_),f.fromBufferAttribute(r,E),x.fromBufferAttribute(r,F),u.sub(c),d.sub(c),f.sub(h),x.sub(h);let w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(w),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(w),o[_].add(y),o[E].add(y),o[F].add(y),l[_].add(m),l[E].add(m),l[F].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,E=M.length;_<E;++_){let F=M[_],w=F.start,I=F.count;for(let O=w,z=w+I;O<z;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new U,b=new U,C=new U,T=new U;function R(_){C.fromBufferAttribute(s,_),T.copy(C);let E=o[_];A.copy(E),A.sub(C.multiplyScalar(C.dot(E))).normalize(),b.crossVectors(T,E);let w=b.dot(l[_])<0?-1:1;a.setXYZW(_,A.x,A.y,A.z,w)}for(let _=0,E=M.length;_<E;++_){let F=M[_],w=F.start,I=F.count;for(let O=w,z=w+I;O<z;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let h=0,f=e.count;h<f;h+=3){let x=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,x=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let p=0;p<u;p++)h[x++]=c[f++]}return new zt(h,u,d)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fh=0,si=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=ti,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nr,this.blendDst=ir,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=go,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ei,this.stencilZFail=ei,this.stencilZPass=ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ti&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nr&&(n.blendSrc=this.blendSrc),this.blendDst!==ir&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==go&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Sn=new U,io=new U,Gs=new U,Fn=new U,so=new U,Hs=new U,ro=new U,_r=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){io.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),Fn.copy(this.origin).sub(io);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Gs),o=Fn.dot(this.direction),l=-Fn.dot(Gs),c=Fn.lengthSq(),u=Math.abs(1-a*a),d,h,f,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(io).addScaledVector(Gs,h),f}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);let n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,s,r){so.subVectors(t,e),Hs.subVectors(n,e),ro.crossVectors(so,Hs);let a=this.direction.dot(ro),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,e);let l=o*this.direction.dot(Hs.crossVectors(Fn,Hs));if(l<0)return null;let c=o*this.direction.dot(so.cross(Fn));if(c<0||l+c>a)return null;let u=-o*Fn.dot(ro);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fl=new at,jn=new _r,Ws=new Ri,Nl=new U,Xs=new U,qs=new U,Ys=new U,ao=new U,Zs=new U,Ol=new U,$s=new U,Et=class extends Xt{constructor(e=new Ft,t=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Zs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(ao.fromBufferAttribute(d,e),a?Zs.addScaledVector(ao,u):Zs.addScaledVector(ao.sub(t),u))}t.add(Zs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),jn.copy(e.ray).recast(e.near),!(Ws.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Ws,Nl)===null||jn.origin.distanceToSquared(Nl)>(e.far-e.near)**2))&&(Fl.copy(r).invert(),jn.copy(e.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let m=h[x],p=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,C=A;b<C;b+=3){let T=o.getX(b),R=o.getX(b+1),_=o.getX(b+2);s=Js(this,p,e,n,c,u,d,T,R,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let M=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);s=Js(this,a,e,n,c,u,d,M,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let m=h[x],p=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,C=A;b<C;b+=3){let T=b,R=b+1,_=b+2;s=Js(this,p,e,n,c,u,d,T,R,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let M=m,A=m+1,b=m+2;s=Js(this,a,e,n,c,u,d,M,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nh(i,e,t,n,s,r,a,o){let l;if(e.side===Ut?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===An,o),l===null)return null;$s.copy(o),$s.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($s);return c<t.near||c>t.far?null:{distance:c,point:$s.clone(),object:i}}function Js(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xs),i.getVertexPosition(l,qs),i.getVertexPosition(c,Ys);let u=Nh(i,e,t,n,Xs,qs,Ys,Ol);if(u){let d=new U;On.getBarycoord(Ol,Xs,qs,Ys,d),s&&(u.uv=On.getInterpolatedAttribute(s,o,l,c,d,new Ee)),r&&(u.uv1=On.getInterpolatedAttribute(r,o,l,c,d,new Ee)),a&&(u.normal=On.getInterpolatedAttribute(a,o,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};On.getNormal(Xs,qs,Ys,h.normal),u.face=h,u.barycoord=d}return u}var Ii=class extends At{constructor(e=null,t=1,n=1,s,r,a,o,l,c=St,u=St,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oo=new U,Oh=new U,Bh=new Fe,an=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oo.subVectors(n,t).cross(Oh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bh.getNormalMatrix(e),s=this.coplanarPoint(oo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qn=new Ri,zh=new Ee(.5,.5),Ks=new U,ss=class{constructor(e=new an,t=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],x=r[8],y=r[9],m=r[10],p=r[11],M=r[12],A=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,f-u,p-x,C-M).normalize(),s[1].setComponents(c+a,f+u,p+x,C+M).normalize(),s[2].setComponents(c+o,f+d,p+y,C+A).normalize(),s[3].setComponents(c-o,f-d,p-y,C-A).normalize(),n)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,f-h,p-m,C-b).normalize();else if(s[4].setComponents(c-l,f-h,p-m,C-b).normalize(),t===Kt)s[5].setComponents(c+l,f+h,p+m,C+b).normalize();else if(t===Ji)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);let t=zh.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ks.x=s.normal.x>0?e.max.x:e.min.x,Ks.y=s.normal.y>0?e.max.y:e.min.y,Ks.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rs=class extends At{constructor(e=[],t=Xn,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},as=class extends At{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var En=class extends At{constructor(e,t,n=en,s,r,a,o=St,l=St,c,u=ln,d=1){if(u!==ln&&u!==qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xr=class extends En{constructor(e,t=en,n=Xn,s,r,a=St,o=St,l,c=ln){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},os=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pi=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function x(y,m,p,M,A,b,C,T,R,_,E){let F=b/R,w=C/_,I=b/2,O=C/2,z=T/2,P=R+1,B=_+1,V=0,J=0,Q=new U;for(let le=0;le<B;le++){let ge=le*w-O;for(let Se=0;Se<P;Se++){let We=Se*F-I;Q[y]=We*M,Q[m]=ge*A,Q[p]=z,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[p]=T>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(Se/R),d.push(1-le/_),V+=1}}for(let le=0;le<_;le++)for(let ge=0;ge<R;ge++){let Se=h+ge+P*le,We=h+ge+P*(le+1),$e=h+(ge+1)+P*(le+1),Ie=h+(ge+1)+P*le;l.push(Se,We,Ie),l.push(We,$e,Ie),J+=6}o.addGroup(f,J,E),f+=J,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ls=class i extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,u=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cs=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],x=0,y=[],m=n/2,p=0;M(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2));function M(){let b=new U,C=new U,T=0,R=(t-e)/n;for(let _=0;_<=r;_++){let E=[],F=_/r,w=F*(t-e)+e;for(let I=0;I<=s;I++){let O=I/s,z=O*l+o,P=Math.sin(z),B=Math.cos(z);C.x=w*P,C.y=-F*n+m,C.z=w*B,d.push(C.x,C.y,C.z),b.set(P,R,B).normalize(),h.push(b.x,b.y,b.z),f.push(O,1-F),E.push(x++)}y.push(E)}for(let _=0;_<s;_++)for(let E=0;E<r;E++){let F=y[E][_],w=y[E+1][_],I=y[E+1][_+1],O=y[E][_+1];(e>0||E!==0)&&(u.push(F,w,O),T+=3),(t>0||E!==r-1)&&(u.push(w,I,O),T+=3)}c.addGroup(p,T,0),p+=T}function A(b){let C=x,T=new Ee,R=new U,_=0,E=b===!0?e:t,F=b===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*F,0),h.push(0,F,0),f.push(.5,.5),x++;let w=x;for(let I=0;I<=s;I++){let z=I/s*l+o,P=Math.cos(z),B=Math.sin(z);R.x=E*B,R.y=m*F,R.z=E*P,d.push(R.x,R.y,R.z),h.push(0,F,0),T.x=P*.5+.5,T.y=B*.5*F+.5,f.push(T.x,T.y),x++}for(let I=0;I<s;I++){let O=C+I,z=w+I;b===!0?u.push(z,z+1,O):u.push(z+1,z,O),_+=3}c.addGroup(p,_,b===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new at;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ve(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hs=class extends qt{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vr=class extends hs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Bl=new U,zl=new U,lo=new Vo,co=new Vo,ho=new Vo,Li=class extends qt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(zl.subVectors(s[0],s[1]).add(s[0]),c=zl);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Bl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),lo.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,x,y,m),co.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,x,y,m),ho.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(lo.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),co.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),ho.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(lo.calc(l),co.calc(l),ho.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kl(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function kh(i,e){let t=1-i;return t*t*e}function Vh(i,e){return 2*(1-i)*i*e}function Gh(i,e){return i*i*e}function Xi(i,e,t,n){return kh(i,e)+Vh(i,t)+Gh(i,n)}function Hh(i,e){let t=1-i;return t*t*t*e}function Wh(i,e){let t=1-i;return 3*t*t*i*e}function Xh(i,e){return 3*(1-i)*i*i*e}function qh(i,e){return i*i*i*e}function qi(i,e,t,n,s){return Hh(i,e)+Wh(i,t)+Xh(i,n)+qh(i,s)}var yr=class extends qt{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qi(e,s.x,r.x,a.x,o.x),qi(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mr=class extends qt{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qi(e,s.x,r.x,a.x,o.x),qi(e,s.y,r.y,a.y,o.y),qi(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sr=class extends qt{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends qt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends qt{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xi(e,s.x,r.x,a.x),Xi(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},us=class extends qt{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xi(e,s.x,r.x,a.x),Xi(e,s.y,r.y,a.y),Xi(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(kl(o,l.x,c.x,u.x,d.x),kl(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:vr,CatmullRomCurve3:Li,CubicBezierCurve:yr,CubicBezierCurve3:Mr,EllipseCurve:hs,LineCurve:Sr,LineCurve3:br,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:us,SplineCurve:Ar});var ds=class i extends Ft{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ve(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new U,h=new Ee,f=new U,x=new U,y=new U,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(x)}for(let M=0;M<=t;M++){let A=n+M*u*s,b=Math.sin(A),C=Math.cos(A);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*b,d.y=e[T].y,d.z=e[T].x*C,a.push(d.x,d.y,d.z),h.x=M/t,h.y=T/(e.length-1),o.push(h.x,h.y);let R=l[3*T+0]*b,_=l[3*T+1],E=l[3*T+0]*C;c.push(R,_,E)}}for(let M=0;M<t;M++)for(let A=0;A<e.length-1;A++){let b=A+M*e.length,C=b,T=b+e.length,R=b+e.length+1,_=b+1;r.push(C,T,_),r.push(R,_,T)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Vn=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],x=[],y=[],m=[];for(let p=0;p<u;p++){let M=p*h-a;for(let A=0;A<c;A++){let b=A*d-r;x.push(b,-M,0),y.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let A=M+c*p,b=M+c*(p+1),C=M+1+c*(p+1),T=M+1+c*p;f.push(A,b,T),f.push(b,C,T)}this.setIndex(f),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var fs=class i extends Ft{constructor(e=new us(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Ee,u=new U,d=[],h=[],f=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2));function y(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),M(),p()}function m(A){u=e.getPointAt(A/t,u);let b=a.normals[A],C=a.binormals[A];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,_=Math.sin(R),E=-Math.cos(R);l.x=E*b.x+_*C.x,l.y=E*b.y+_*C.y,l.z=E*b.z+_*C.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let A=1;A<=t;A++)for(let b=1;b<=s;b++){let C=(s+1)*(A-1)+(b-1),T=(s+1)*A+(b-1),R=(s+1)*A+b,_=(s+1)*(A-1)+b;x.push(C,T,_),x.push(T,R,_)}}function M(){for(let A=0;A<=t;A++)for(let b=0;b<=s;b++)c.x=A/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ai(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vl(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pt(i){let e={};for(let t=0;t<i.length;t++){let n=ai(i[t]);for(let s in n)e[s]=n[s]}return e}function Vl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Go(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var wc={clone:ai,merge:Pt},$h=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$h,this.fragmentShader=Jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ai(e.uniforms),this.uniformsGroups=Zh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Er=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wr=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cr=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var Gn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rr=class extends Gn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fo,endingEnd:fo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case po:r=e,o=2*t-n;break;case mo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case po:a=e,l=2*n-t;break;case mo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),y=x*x,m=y*x,p=-h*m+2*h*y-h*x,M=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*x+1,A=(-1-f)*m+(1.5+f)*y+.5*x,b=f*m-f*y;for(let C=0;C!==o;++C)r[C]=p*a[u+C]+M*a[c+C]+A*a[l+C]+b*a[d+C];return r}},Ir=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Pr=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Lr=class extends Gn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let y=(n-t)/(s-t),m=1-y;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*y;return r}let f=o*2,x=e-1;for(let y=0;y!==o;++y){let m=a[c+y],p=a[l+y],M=x*f+y*2,A=h[M],b=h[M+1],C=e*f+y*2,T=d[C],R=d[C+1],_=(n-t)/(s-t),E,F,w,I,O;for(let z=0;z<8;z++){E=_*_,F=E*_,w=1-_,I=w*w,O=I*w;let B=O*t+3*I*_*A+3*w*E*T+F*s-n;if(Math.abs(B)<1e-10)break;let V=3*I*(A-t)+6*w*_*(T-A)+3*E*(s-T);if(Math.abs(V)<1e-10)break;_=_-B/V,_=Math.max(0,Math.min(1,_))}r[y]=O*m+3*I*_*b+3*w*E*R+F*p}return r}},Vt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ir(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Yi:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case tr:t=this.InterpolantFactoryMethodSmooth;break;case uo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yi;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return tr;case this.InterpolantFactoryMethodBezier:return uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Pe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&yh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Pe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let x=0;x!==n;++x){let y=t[d+x];if(y!==t[h+x]||y!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vt.prototype.ValueTypeName="";Vt.prototype.TimeBufferType=Float32Array;Vt.prototype.ValueBufferType=Float32Array;Vt.prototype.DefaultInterpolation=ur;var Hn=class extends Vt{constructor(e,t,n){super(e,t,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Yi;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}};Ur.prototype.ValueTypeName="color";var Dr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}};Dr.prototype.ValueTypeName="number";var Fr=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ps=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fr(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Vt{constructor(e,t,n){super(e,t,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Yi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}};Nr.prototype.ValueTypeName="vector";var Or=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cc=new Or,Br=class{constructor(e){this.manager=e!==void 0?e:Cc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=new U,er=new hn,rn=new U,ms=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Kt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qs,er,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,er,rn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Qs,er,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,er,rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Nn=new U,Gl=new Ee,Hl=new Ee,It=class extends ms{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,Gl,Hl),t.subVectors(Hl,Gl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gs=class extends ms{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Si=-90,bi=1,zr=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It(Si,bi,e,t);s.layers=this.layers,this.add(s);let r=new It(Si,bi,e,t);r.layers=this.layers,this.add(r);let a=new It(Si,bi,e,t);a.layers=this.layers,this.add(a);let o=new It(Si,bi,e,t);o.layers=this.layers,this.add(o);let l=new It(Si,bi,e,t);l.layers=this.layers,this.add(l);let c=new It(Si,bi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},kr=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ho="\\[\\]\\.:\\/",Kh=new RegExp("["+Ho+"]","g"),Wo="[^"+Ho+"]",jh="[^"+Ho.replace("\\.","")+"]",Qh=/((?:WC+[\/:])*)/.source.replace("WC",Wo),eu=/(WCOD+)?/.source.replace("WCOD",jh),tu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wo),nu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wo),iu=new RegExp("^"+Qh+eu+tu+nu+"$"),su=["material","materials","bones","map"],xo=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kh,"")}static parseTrackName(e){let t=iu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);su.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=xo;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rg=new Float32Array(1);var Jo=class Jo{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Jo.prototype.isMatrix2=!0;var vo=Jo;function Xo(i,e,t,n){let s=ru(n);switch(t){case Fo:return i*e;case Oo:return i*e/s.components*s.byteLength;case Zr:return i*e/s.components*s.byteLength;case Yn:return i*e*2/s.components*s.byteLength;case $r:return i*e*2/s.components*s.byteLength;case No:return i*e*3/s.components*s.byteLength;case Yt:return i*e*4/s.components*s.byteLength;case Jr:return i*e*4/s.components*s.byteLength;case Ss:case bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ts:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jr:case ea:return Math.max(i,16)*Math.max(e,8)/4;case Kr:case Qr:return Math.max(i,8)*Math.max(e,8)/2;case ta:case na:case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case Es:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ma:case Sa:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ta:case Aa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ws:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ru(i){switch(i){case Gt:case Po:return{byteLength:1,components:1};case Di:case Lo:case fn:return{byteLength:2,components:1};case qr:case Yr:return{byteLength:2,components:4};case en:case Xr:case tn:return{byteLength:4,components:1};case Uo:case Do:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Kc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ou(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,x)=>f.start-x.start);let h=0;for(let f=1;f<d.length;f++){let x=d[h],y=d[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,x=d.length;f<x;f++){let y=d[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var lu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cu=`#ifdef USE_ALPHAHASH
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
#endif`,hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pu=`#ifdef USE_AOMAP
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
#endif`,mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gu=`#ifdef USE_BATCHING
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
#endif`,_u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mu=`#ifdef USE_IRIDESCENCE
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
#endif`,Su=`#ifdef USE_BUMPMAP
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
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pu=`#define PI 3.141592653589793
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
} // validated`,Lu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uu=`vec3 transformedNormal = objectNormal;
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
#endif`,Du=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ou=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bu="gl_FragColor = linearToOutputTexel( gl_FragColor );",zu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ku=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wu=`#ifdef USE_ENVMAP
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
#endif`,Xu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$u=`#ifdef USE_GRADIENTMAP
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
}`,Ju=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ku=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qu=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,ed=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,ad=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,od=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ld=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,cd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hd=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,ud=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,md=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xd=`#if defined( USE_POINTS_UV )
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
#endif`,vd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Md=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Td=`#ifdef USE_MORPHTARGETS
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
#endif`,Ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pd=`#ifdef USE_NORMALMAP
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
#endif`,Ld=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ud=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Od=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Yd=`float getShadowMask() {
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
}`,Zd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$d=`#ifdef USE_SKINNING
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
#endif`,Jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kd=`#ifdef USE_SKINNING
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
#endif`,jd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ef=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nf=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sf=`#ifdef USE_TRANSMISSION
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
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hf=`uniform sampler2D t2D;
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
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,df=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mf=`#include <common>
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
}`,gf=`#if DEPTH_PACKING == 3200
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
}`,_f=`#define DISTANCE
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
}`,xf=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mf=`uniform float scale;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,bf=`#include <common>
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
}`,Tf=`uniform vec3 diffuse;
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
}`,Af=`#define LAMBERT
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
}`,Ef=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,wf=`#define MATCAP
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
}`,Cf=`#define MATCAP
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
}`,Rf=`#define NORMAL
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
}`,If=`#define NORMAL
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
}`,Pf=`#define PHONG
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
}`,Lf=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Uf=`#define STANDARD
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
}`,Df=`#define STANDARD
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
}`,Ff=`#define TOON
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
}`,Nf=`#define TOON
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
}`,Of=`uniform float size;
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
}`,Bf=`uniform vec3 diffuse;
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
}`,zf=`#include <common>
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
}`,kf=`uniform vec3 color;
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
}`,Vf=`uniform float rotation;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:lu,alphahash_pars_fragment:cu,alphamap_fragment:hu,alphamap_pars_fragment:uu,alphatest_fragment:du,alphatest_pars_fragment:fu,aomap_fragment:pu,aomap_pars_fragment:mu,batching_pars_vertex:gu,batching_vertex:_u,begin_vertex:xu,beginnormal_vertex:vu,bsdfs:yu,iridescence_fragment:Mu,bumpmap_pars_fragment:Su,clipping_planes_fragment:bu,clipping_planes_pars_fragment:Tu,clipping_planes_pars_vertex:Au,clipping_planes_vertex:Eu,color_fragment:wu,color_pars_fragment:Cu,color_pars_vertex:Ru,color_vertex:Iu,common:Pu,cube_uv_reflection_fragment:Lu,defaultnormal_vertex:Uu,displacementmap_pars_vertex:Du,displacementmap_vertex:Fu,emissivemap_fragment:Nu,emissivemap_pars_fragment:Ou,colorspace_fragment:Bu,colorspace_pars_fragment:zu,envmap_fragment:ku,envmap_common_pars_fragment:Vu,envmap_pars_fragment:Gu,envmap_pars_vertex:Hu,envmap_physical_pars_fragment:ed,envmap_vertex:Wu,fog_vertex:Xu,fog_pars_vertex:qu,fog_fragment:Yu,fog_pars_fragment:Zu,gradientmap_pars_fragment:$u,lightmap_pars_fragment:Ju,lights_lambert_fragment:Ku,lights_lambert_pars_fragment:ju,lights_pars_begin:Qu,lights_toon_fragment:td,lights_toon_pars_fragment:nd,lights_phong_fragment:id,lights_phong_pars_fragment:sd,lights_physical_fragment:rd,lights_physical_pars_fragment:ad,lights_fragment_begin:od,lights_fragment_maps:ld,lights_fragment_end:cd,lightprobes_pars_fragment:hd,logdepthbuf_fragment:ud,logdepthbuf_pars_fragment:dd,logdepthbuf_pars_vertex:fd,logdepthbuf_vertex:pd,map_fragment:md,map_pars_fragment:gd,map_particle_fragment:_d,map_particle_pars_fragment:xd,metalnessmap_fragment:vd,metalnessmap_pars_fragment:yd,morphinstance_vertex:Md,morphcolor_vertex:Sd,morphnormal_vertex:bd,morphtarget_pars_vertex:Td,morphtarget_vertex:Ad,normal_fragment_begin:Ed,normal_fragment_maps:wd,normal_pars_fragment:Cd,normal_pars_vertex:Rd,normal_vertex:Id,normalmap_pars_fragment:Pd,clearcoat_normal_fragment_begin:Ld,clearcoat_normal_fragment_maps:Ud,clearcoat_pars_fragment:Dd,iridescence_pars_fragment:Fd,opaque_fragment:Nd,packing:Od,premultiplied_alpha_fragment:Bd,project_vertex:zd,dithering_fragment:kd,dithering_pars_fragment:Vd,roughnessmap_fragment:Gd,roughnessmap_pars_fragment:Hd,shadowmap_pars_fragment:Wd,shadowmap_pars_vertex:Xd,shadowmap_vertex:qd,shadowmask_pars_fragment:Yd,skinbase_vertex:Zd,skinning_pars_vertex:$d,skinning_vertex:Jd,skinnormal_vertex:Kd,specularmap_fragment:jd,specularmap_pars_fragment:Qd,tonemapping_fragment:ef,tonemapping_pars_fragment:tf,transmission_fragment:nf,transmission_pars_fragment:sf,uv_pars_fragment:rf,uv_pars_vertex:af,uv_vertex:of,worldpos_vertex:lf,background_vert:cf,background_frag:hf,backgroundCube_vert:uf,backgroundCube_frag:df,cube_vert:ff,cube_frag:pf,depth_vert:mf,depth_frag:gf,distance_vert:_f,distance_frag:xf,equirect_vert:vf,equirect_frag:yf,linedashed_vert:Mf,linedashed_frag:Sf,meshbasic_vert:bf,meshbasic_frag:Tf,meshlambert_vert:Af,meshlambert_frag:Ef,meshmatcap_vert:wf,meshmatcap_frag:Cf,meshnormal_vert:Rf,meshnormal_frag:If,meshphong_vert:Pf,meshphong_frag:Lf,meshphysical_vert:Uf,meshphysical_frag:Df,meshtoon_vert:Ff,meshtoon_frag:Nf,points_vert:Of,points_frag:Bf,shadow_vert:zf,shadow_frag:kf,sprite_vert:Vf,sprite_frag:Gf},ue={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},mn={basic:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Pt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Pt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Pt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Pt([ue.points,ue.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Pt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Pt([ue.common,ue.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Pt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Pt([ue.sprite,ue.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Pt([ue.common,ue.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Pt([ue.lights,ue.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};mn.physical={uniforms:Pt([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Ra={r:0,b:0,g:0},Hf=new at,jc=new Fe;jc.set(-1,0,0,0,1,0,0,0,1);function Wf(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let b=M.backgroundBlurriness>0;A=e.get(A,b)}return A}function x(M){let A=!1,b=f(M);b===null?m(a,o):b&&b.isColor&&(m(b,1),A=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,A){let b=f(A);b&&(b.isCubeTexture||b.mapping===ys)?(c===void 0&&(c=new Et(new Pi(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:ai(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jc),c.material.toneMapped=He.getTransfer(b.colorSpace)!==Je,(u!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Et(new Vn(2,2),new bt({name:"BackgroundMaterial",uniforms:ai(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=He.getTransfer(b.colorSpace)!==Je,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,A){M.getRGB(Ra,Go(i)),t.buffers.color.setClear(Ra.r,Ra.g,Ra.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:x,addToRenderList:y,dispose:p}}function Xf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(w,I,O,z,P){let B=!1,V=d(w,z,O,I);r!==V&&(r=V,c(r.object)),B=f(w,z,O,P),B&&x(w,z,O,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(w,I,O,z),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function d(w,I,O,z){let P=z.wireframe===!0,B=n[I.id];B===void 0&&(B={},n[I.id]=B);let V=w.isInstancedMesh===!0?w.id:0,J=B[V];J===void 0&&(J={},B[V]=J);let Q=J[O.id];Q===void 0&&(Q={},J[O.id]=Q);let le=Q[P];return le===void 0&&(le=h(l()),Q[P]=le),le}function h(w){let I=[],O=[],z=[];for(let P=0;P<t;P++)I[P]=0,O[P]=0,z[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:z,object:w,attributes:{},index:null}}function f(w,I,O,z){let P=r.attributes,B=I.attributes,V=0,J=O.getAttributes();for(let Q in J)if(J[Q].location>=0){let ge=P[Q],Se=B[Q];if(Se===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Se=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Se=w.instanceColor)),ge===void 0||ge.attribute!==Se||Se&&ge.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function x(w,I,O,z){let P={},B=I.attributes,V=0,J=O.getAttributes();for(let Q in J)if(J[Q].location>=0){let ge=B[Q];ge===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor));let Se={};Se.attribute=ge,ge&&ge.data&&(Se.data=ge.data),P[Q]=Se,V++}r.attributes=P,r.attributesNum=V,r.index=z}function y(){let w=r.newAttributes;for(let I=0,O=w.length;I<O;I++)w[I]=0}function m(w){p(w,0)}function p(w,I){let O=r.newAttributes,z=r.enabledAttributes,P=r.attributeDivisors;O[w]=1,z[w]===0&&(i.enableVertexAttribArray(w),z[w]=1),P[w]!==I&&(i.vertexAttribDivisor(w,I),P[w]=I)}function M(){let w=r.newAttributes,I=r.enabledAttributes;for(let O=0,z=I.length;O<z;O++)I[O]!==w[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function A(w,I,O,z,P,B,V){V===!0?i.vertexAttribIPointer(w,I,O,P,B):i.vertexAttribPointer(w,I,O,z,P,B)}function b(w,I,O,z){y();let P=z.attributes,B=O.getAttributes(),V=I.defaultAttributeValues;for(let J in B){let Q=B[J];if(Q.location>=0){let le=P[J];if(le===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(le=w.instanceColor)),le!==void 0){let ge=le.normalized,Se=le.itemSize,We=e.get(le);if(We===void 0)continue;let $e=We.buffer,Ie=We.type,Y=We.bytesPerElement,ce=Ie===i.INT||Ie===i.UNSIGNED_INT||le.gpuType===Xr;if(le.isInterleavedBufferAttribute){let ie=le.data,we=ie.stride,Le=le.offset;if(ie.isInstancedInterleavedBuffer){for(let Ce=0;Ce<Q.locationSize;Ce++)p(Q.location+Ce,ie.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<Q.locationSize;Ce++)m(Q.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Ce=0;Ce<Q.locationSize;Ce++)A(Q.location+Ce,Se/Q.locationSize,Ie,ge,we*Y,(Le+Se/Q.locationSize*Ce)*Y,ce)}else{if(le.isInstancedBufferAttribute){for(let ie=0;ie<Q.locationSize;ie++)p(Q.location+ie,le.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ie=0;ie<Q.locationSize;ie++)m(Q.location+ie);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let ie=0;ie<Q.locationSize;ie++)A(Q.location+ie,Se/Q.locationSize,Ie,ge,Se*Y,Se/Q.locationSize*ie*Y,ce)}}else if(V!==void 0){let ge=V[J];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Q.location,ge);break;case 3:i.vertexAttrib3fv(Q.location,ge);break;case 4:i.vertexAttrib4fv(Q.location,ge);break;default:i.vertexAttrib1fv(Q.location,ge)}}}}M()}function C(){E();for(let w in n){let I=n[w];for(let O in I){let z=I[O];for(let P in z){let B=z[P];for(let V in B)u(B[V].object),delete B[V];delete z[P]}}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let O in I){let z=I[O];for(let P in z){let B=z[P];for(let V in B)u(B[V].object),delete B[V];delete z[P]}}delete n[w.id]}function R(w){for(let I in n){let O=n[I];for(let z in O){let P=O[z];if(P[w.id]===void 0)continue;let B=P[w.id];for(let V in B)u(B[V].object),delete B[V];delete P[w.id]}}}function _(w){for(let I in n){let O=n[I],z=w.isInstancedMesh===!0?w.id:0,P=O[z];if(P!==void 0){for(let B in P){let V=P[B];for(let J in V)u(V[J].object),delete V[J];delete P[B]}delete O[z],Object.keys(O).length===0&&delete n[I]}}}function E(){F(),a=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:F,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function qf(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Yt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let _=R===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Gt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==tn&&!_)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Re("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,maxSamples:C,samples:T}}function Zf(i){let e=this,t=null,n=0,s=!1,r=!1,a=new an,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let x=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,A=M*4,b=p.clippingState||null;l.value=b,b=u(x,h,A,f);for(let C=0;C!==A;++C)b[C]=t[C];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,x){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let p=f+y*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,b=f;A!==y;++A,b+=4)a.copy(d[A]).applyMatrix4(M,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Zn=4,Rc=[.125,.215,.35,.446,.526,.582],oi=20,$f=256,Rs=new gs,Ic=new Ze,Ko=null,jo=0,Qo=0,el=!1,Jf=new U,Pa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jf}=r;Ko=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ko,jo,Qo),this._renderer.xr.enabled=el,e.scissorTest=!1,Ni(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xn||e.mapping===ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ko=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:fn,format:Yt,colorSpace:Zi,depthBuffer:!1},s=Pc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Kf(r)),this._blurMaterial=Qf(r,e,t),this._ggxMaterial=jf(r,e,t)}return s}_compileMaterial(e){let t=new Et(new Ft,e);this._renderer.compile(t,Rs)}_sceneToCubeUV(e,t,n,s,r){let l=new It(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Ic),d.toneMapping=jt,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Et(new Pi,new is({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(Ic),p=!0);for(let A=0;A<6;A++){let b=A%3;b===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[A],r.y,r.z)):b===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[A]));let C=this._cubeSize;Ni(s,b*C,A>2?C:0,C,C),d.setRenderTarget(s),p&&d.render(y,l),d.render(e,l)}d.toneMapping=f,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xn||e.mapping===ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ni(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Rs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,f=d*h,{_lodMax:x}=this,y=this._sizeLods[n],m=3*y*(n>x-Zn?n-x+Zn:0),p=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=x-t,Ni(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(o,Rs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,Ni(e,m,p,3*y,2*y),s.setRenderTarget(e),s.render(o,Rs)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Pe("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*oi-1),y=r/x,m=isFinite(r)?1+Math.floor(u*y):oi;m>oi&&Re(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);let p=[],M=0;for(let R=0;R<oi;++R){let _=R/y,E=Math.exp(-_*_/2);p.push(E),R===0?M+=E:R<m&&(M+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:A}=this;h.dTheta.value=x,h.mipInt.value=A-n;let b=this._sizeLods[s],C=3*b*(s>A-Zn?s-A+Zn:0),T=4*(this._cubeSize-b);Ni(t,C,T,3*b,2*b),l.setRenderTarget(t),l.render(d,Rs)}};function Kf(i){let e=[],t=[],n=[],s=i,r=i-Zn+1+Rc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Zn?l=Rc[a-i+Zn-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,x=6,y=3,m=2,p=1,M=new Float32Array(y*x*f),A=new Float32Array(m*x*f),b=new Float32Array(p*x*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,_=T>2?0:-1,E=[R,_,0,R+2/3,_,0,R+2/3,_+1,0,R,_,0,R+2/3,_+1,0,R,_+1,0];M.set(E,y*x*T),A.set(h,m*x*T);let F=[T,T,T,T,T,T];b.set(F,p*x*T)}let C=new Ft;C.setAttribute("position",new zt(M,y)),C.setAttribute("uv",new zt(A,m)),C.setAttribute("faceIndex",new zt(b,p)),n.push(new Et(C,null)),s>Zn&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Pc(i,e,t){let n=new kt(i,e,t);return n.texture.mapping=ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ni(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function jf(i,e,t){return new bt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$f,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Da(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Qf(i,e,t){let n=new Float32Array(oi),s=new U(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Da(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Lc(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Uc(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}var La=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:dn});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===Qt&&(t.minFilter=xt),new zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function ep(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Gr||f===Hr)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new La(x.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,x=f===Gr||f===Hr,y=f===Xn||f===ri;if(x||y){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Pa(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return x&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Pa(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Gr?h.mapping=Xn:f===Hr&&(h.mapping=ri),h}function l(h){let f=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&f++;return f===x}function c(h){let f=h.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function tp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function np(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,x=d.attributes.position,y=0;if(x===void 0)return;if(f!==null){let M=f.array;y=f.version;for(let A=0,b=M.length;A<b;A+=3){let C=M[A+0],T=M[A+1],R=M[A+2];h.push(C,T,T,R,R,C)}}else{let M=x.array;y=x.version;for(let A=0,b=M.length/3-1;A<b;A+=3){let C=A+0,T=A+1,R=A+2;h.push(C,T,T,R,R,C)}}let m=new(x.count>=65535?ns:ts)(h,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function ip(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function sp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rp(i,e,t){let n=new WeakMap,s=new lt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;f===!0&&(A=1),x===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*C*4*d),R=new ji(T,b,C,d);R.type=tn,R.needsUpdate=!0;let _=A*4;for(let F=0;F<d;F++){let w=m[F],I=p[F],O=M[F],z=b*C*4*F;for(let P=0;P<w.count;P++){let B=P*_;f===!0&&(s.fromBufferAttribute(w,P),T[z+B+0]=s.x,T[z+B+1]=s.y,T[z+B+2]=s.z,T[z+B+3]=0),x===!0&&(s.fromBufferAttribute(I,P),T[z+B+4]=s.x,T[z+B+5]=s.y,T[z+B+6]=s.z,T[z+B+7]=0),y===!0&&(s.fromBufferAttribute(O,P),T[z+B+8]=s.x,T[z+B+9]=s.y,T[z+B+10]=s.z,T[z+B+11]=O.itemSize===4?s.w:1)}}h={count:d,texture:R,size:new Ee(b,C)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ap(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var op={[To]:"LINEAR_TONE_MAPPING",[Ao]:"REINHARD_TONE_MAPPING",[Eo]:"CINEON_TONE_MAPPING",[vs]:"ACES_FILMIC_TONE_MAPPING",[Co]:"AGX_TONE_MAPPING",[Ro]:"NEUTRAL_TONE_MAPPING",[wo]:"CUSTOM_TONE_MAPPING"};function lp(i,e,t,n,s){let r=new kt(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new En(e,t):void 0}),a=new kt(e,t,{type:fn,depthBuffer:!1,stencilBuffer:!1}),o=new Ft;o.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ot([0,2,0,0,2,0],2));let l=new Er({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Et(o,l),u=new gs(-1,1,1,-1,0,1),d=null,h=null,f=!1,x,y=null,m=[],p=!1;this.setSize=function(M,A){r.setSize(M,A),a.setSize(M,A);for(let b=0;b<m.length;b++){let C=m[b];C.setSize&&C.setSize(M,A)}},this.setEffects=function(M){m=M,p=m.length>0&&m[0].isRenderPass===!0;let A=r.width,b=r.height;for(let C=0;C<m.length;C++){let T=m[C];T.setSize&&T.setSize(A,b)}},this.begin=function(M,A){if(f||M.toneMapping===jt&&m.length===0)return!1;if(y=A,A!==null){let b=A.width,C=A.height;(r.width!==b||r.height!==C)&&this.setSize(b,C)}return p===!1&&M.setRenderTarget(r),x=M.toneMapping,M.toneMapping=jt,!0},this.hasRenderPass=function(){return p},this.end=function(M,A){M.toneMapping=x,f=!0;let b=r,C=a;for(let T=0;T<m.length;T++){let R=m[T];if(R.enabled!==!1&&(R.render(M,C,b,A),R.needsSwap!==!1)){let _=b;b=C,C=_}}if(d!==M.outputColorSpace||h!==M.toneMapping){d=M.outputColorSpace,h=M.toneMapping,l.defines={},He.getTransfer(d)===Je&&(l.defines.SRGB_TRANSFER="");let T=op[h];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(y),M.render(c,u),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Qc=new At,il=new En(1,1),eh=new ji,th=new gr,nh=new rs,Dc=[],Fc=[],Nc=new Float32Array(16),Oc=new Float32Array(9),Bc=new Float32Array(4);function Bi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fa(i,e){let t=Fc[e];t===void 0&&(t=new Int32Array(e),Fc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function fp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),yt(t,n)}}function pp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;Oc.set(n),i.uniformMatrix3fv(this.addr,!1,Oc),yt(t,n)}}function mp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;Nc.set(n),i.uniformMatrix4fv(this.addr,!1,Nc),yt(t,n)}}function gp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _p(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function xp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function yp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function Sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function bp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function Tp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(il.compareFunction=t.isReversedDepthBuffer()?Ca:wa,r=il):r=Qc,t.setTexture2D(e||r,s)}function Ap(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||th,s)}function Ep(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||nh,s)}function wp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||eh,s)}function Cp(i){switch(i){case 5126:return cp;case 35664:return hp;case 35665:return up;case 35666:return dp;case 35674:return fp;case 35675:return pp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return _p;case 35668:case 35672:return xp;case 35669:case 35673:return vp;case 5125:return yp;case 36294:return Mp;case 36295:return Sp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Ep;case 36289:case 36303:case 36311:case 36292:return wp}}function Rp(i,e){i.uniform1fv(this.addr,e)}function Ip(i,e){let t=Bi(e,this.size,2);i.uniform2fv(this.addr,t)}function Pp(i,e){let t=Bi(e,this.size,3);i.uniform3fv(this.addr,t)}function Lp(i,e){let t=Bi(e,this.size,4);i.uniform4fv(this.addr,t)}function Up(i,e){let t=Bi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dp(i,e){let t=Bi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fp(i,e){let t=Bi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Np(i,e){i.uniform1iv(this.addr,e)}function Op(i,e){i.uniform2iv(this.addr,e)}function Bp(i,e){i.uniform3iv(this.addr,e)}function zp(i,e){i.uniform4iv(this.addr,e)}function kp(i,e){i.uniform1uiv(this.addr,e)}function Vp(i,e){i.uniform2uiv(this.addr,e)}function Gp(i,e){i.uniform3uiv(this.addr,e)}function Hp(i,e){i.uniform4uiv(this.addr,e)}function Wp(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=il:a=Qc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Xp(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||th,r[a])}function qp(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nh,r[a])}function Yp(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||eh,r[a])}function Zp(i){switch(i){case 5126:return Rp;case 35664:return Ip;case 35665:return Pp;case 35666:return Lp;case 35674:return Up;case 35675:return Dp;case 35676:return Fp;case 5124:case 35670:return Np;case 35667:case 35671:return Op;case 35668:case 35672:return Bp;case 35669:case 35673:return zp;case 5125:return kp;case 36294:return Vp;case 36295:return Gp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return qp;case 36289:case 36303:case 36311:case 36292:return Yp}}var sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cp(t.type)}},rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zp(t.type)}},al=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function zc(i,e){i.seq.push(e),i.map[e.id]=e}function $p(i,e,t){let n=i.name,s=n.length;for(tl.lastIndex=0;;){let r=tl.exec(n),a=tl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zc(t,c===void 0?new sl(o,i,e):new rl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new al(o),zc(t,d)),t=d}}}var Oi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$p(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jp=37297,Kp=0;function jp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Vc=new Fe;function Qp(i){He._getMatrix(Vc,He.workingColorSpace,i);let e=`mat3( ${Vc.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case $i:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jp(i.getShaderSource(e),o)}else return r}function em(i,e){let t=Qp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var tm={[To]:"Linear",[Ao]:"Reinhard",[Eo]:"Cineon",[vs]:"ACESFilmic",[Co]:"AgX",[Ro]:"Neutral",[wo]:"Custom"};function nm(i,e){let t=tm[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ia=new U;function im(){He.getLuminanceCoefficients(Ia);let i=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function rm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function am(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ps(i){return i!==""}function Hc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var om=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(om,cm)}var lm=new Map;function cm(i,e){let t=ze[e];if(t===void 0){let n=lm.get(e);if(n!==void 0)t=ze[n],Re('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ol(t)}var hm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xc(i){return i.replace(hm,um)}function um(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qc(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var dm={[_s]:"SHADOWMAP_TYPE_PCF",[Ui]:"SHADOWMAP_TYPE_VSM"};function fm(i){return dm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pm={[Xn]:"ENVMAP_TYPE_CUBE",[ri]:"ENVMAP_TYPE_CUBE",[ys]:"ENVMAP_TYPE_CUBE_UV"};function mm(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":pm[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var gm={[ri]:"ENVMAP_MODE_REFRACTION"};function _m(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xm={[bo]:"ENVMAP_BLENDING_MULTIPLY",[uc]:"ENVMAP_BLENDING_MIX",[dc]:"ENVMAP_BLENDING_ADD"};function vm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xm[i.combine]||"ENVMAP_BLENDING_NONE"}function ym(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Mm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=fm(t),c=mm(t),u=_m(t),d=vm(t),h=ym(t),f=sm(t),x=rm(r),y=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ps).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ps).join(`
`),p.length>0&&(p+=`
`)):(m=[qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),p=[qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jt?"#define TONE_MAPPING":"",t.toneMapping!==jt?ze.tonemapping_pars_fragment:"",t.toneMapping!==jt?nm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,em("linearToOutputTexel",t.outputColorSpace),im(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),a=ol(a),a=Hc(a,t),a=Wc(a,t),o=ol(o),o=Hc(o,t),o=Wc(o,t),a=Xc(a),o=Xc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=M+m+a,b=M+p+o,C=kc(s,s.VERTEX_SHADER,A),T=kc(s,s.FRAGMENT_SHADER,b);s.attachShader(y,C),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(y)||"",O=s.getShaderInfoLog(C)||"",z=s.getShaderInfoLog(T)||"",P=I.trim(),B=O.trim(),V=z.trim(),J=!0,Q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,T);else{let le=Gc(s,C,"vertex"),ge=Gc(s,T,"fragment");Pe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+le+`
`+ge)}else P!==""?Re("WebGLProgram: Program Info Log:",P):(B===""||V==="")&&(Q=!1);Q&&(w.diagnostics={runnable:J,programLog:P,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(C),s.deleteShader(T),_=new Oi(s,y),E=am(s,y)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(y,Jp)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kp++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=T,this}var Sm=0,ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cl(e),t.set(e,n)),n}},cl=class{constructor(e){this.id=Sm++,this.code=e,this.usedTimes=0}};function bm(i){return i===Yn||i===Es||i===ws}function Tm(i,e,t,n,s,r){let a=new Qi,o=new ll,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function y(_,E,F,w,I,O){let z=w.fog,P=I.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,J=e.get(_.envMap||B,V),Q=J&&J.mapping===ys?J.image.height:null,le=f[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Re("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let ge=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Se=ge!==void 0?ge.length:0,We=0;P.morphAttributes.position!==void 0&&(We=1),P.morphAttributes.normal!==void 0&&(We=2),P.morphAttributes.color!==void 0&&(We=3);let $e,Ie,Y,ce;if(le){let Ne=mn[le];$e=Ne.vertexShader,Ie=Ne.fragmentShader}else $e=_.vertexShader,Ie=_.fragmentShader,o.update(_),Y=o.getVertexShaderID(_),ce=o.getFragmentShaderID(_);let ie=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,Ce=I.isBatchedMesh===!0,se=!!_.map,ye=!!_.matcap,Xe=!!J,Qe=!!_.aoMap,Ue=!!_.lightMap,ct=!!_.bumpMap,nt=!!_.normalMap,Lt=!!_.displacementMap,D=!!_.emissiveMap,_t=!!_.metalnessMap,Ge=!!_.roughnessMap,it=_.anisotropy>0,he=_.clearcoat>0,ht=_.dispersion>0,S=_.iridescence>0,g=_.sheen>0,k=_.transmission>0,Z=it&&!!_.anisotropyMap,j=he&&!!_.clearcoatMap,ee=he&&!!_.clearcoatNormalMap,oe=he&&!!_.clearcoatRoughnessMap,X=S&&!!_.iridescenceMap,$=S&&!!_.iridescenceThicknessMap,pe=g&&!!_.sheenColorMap,xe=g&&!!_.sheenRoughnessMap,re=!!_.specularMap,te=!!_.specularColorMap,De=!!_.specularIntensityMap,Be=k&&!!_.transmissionMap,Ye=k&&!!_.thicknessMap,L=!!_.gradientMap,ne=!!_.alphaMap,q=_.alphaTest>0,me=!!_.alphaHash,ae=!!_.extensions,K=jt;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(K=i.toneMapping);let be={shaderID:le,shaderType:_.type,shaderName:_.name,vertexShader:$e,fragmentShader:Ie,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Ce,batchingColor:Ce&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:se,matcap:ye,envMap:Xe,envMapMode:Xe&&J.mapping,envMapCubeUVHeight:Q,aoMap:Qe,lightMap:Ue,bumpMap:ct,normalMap:nt,displacementMap:Lt,emissiveMap:D,normalMapObjectSpace:nt&&_.normalMapType===mc,normalMapTangentSpace:nt&&_.normalMapType===Bo,packedNormalMap:nt&&_.normalMapType===Bo&&bm(_.normalMap.format),metalnessMap:_t,roughnessMap:Ge,anisotropy:it,anisotropyMap:Z,clearcoat:he,clearcoatMap:j,clearcoatNormalMap:ee,clearcoatRoughnessMap:oe,dispersion:ht,iridescence:S,iridescenceMap:X,iridescenceThicknessMap:$,sheen:g,sheenColorMap:pe,sheenRoughnessMap:xe,specularMap:re,specularColorMap:te,specularIntensityMap:De,transmission:k,transmissionMap:Be,thicknessMap:Ye,gradientMap:L,opaque:_.transparent===!1&&_.blending===ti&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:q,alphaHash:me,combine:_.combine,mapUv:se&&x(_.map.channel),aoMapUv:Qe&&x(_.aoMap.channel),lightMapUv:Ue&&x(_.lightMap.channel),bumpMapUv:ct&&x(_.bumpMap.channel),normalMapUv:nt&&x(_.normalMap.channel),displacementMapUv:Lt&&x(_.displacementMap.channel),emissiveMapUv:D&&x(_.emissiveMap.channel),metalnessMapUv:_t&&x(_.metalnessMap.channel),roughnessMapUv:Ge&&x(_.roughnessMap.channel),anisotropyMapUv:Z&&x(_.anisotropyMap.channel),clearcoatMapUv:j&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:$&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(_.sheenRoughnessMap.channel),specularMapUv:re&&x(_.specularMap.channel),specularColorMapUv:te&&x(_.specularColorMap.channel),specularIntensityMapUv:De&&x(_.specularIntensityMap.channel),transmissionMapUv:Be&&x(_.transmissionMap.channel),thicknessMapUv:Ye&&x(_.thicknessMap.channel),alphaMapUv:ne&&x(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(nt||it),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(se||ne),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:I.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:We,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&He.getTransfer(_.map.colorSpace)===Je,decodeVideoTextureEmissive:D&&_.emissiveMap.isVideoTexture===!0&&He.getTransfer(_.emissiveMap.colorSpace)===Je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===un,flipSided:_.side===Ut,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function m(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)E.push(F),E.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(p(E,_),M(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function M(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}function A(_){let E=f[_.type],F;if(E){let w=mn[E];F=wc.clone(w.uniforms)}else F=_.uniforms;return F}function b(_,E){let F=u.get(E);return F!==void 0?++F.usedTimes:(F=new Mm(i,E,_,s),c.push(F),u.set(E,F)),F}function C(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function R(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:A,acquireProgram:b,releaseProgram:C,releaseShaderCache:T,programs:c,dispose:R}}function Am(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Em(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,x,y,m,p){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:x,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=x,M.materialVariant=a(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function l(h,f,x,y,m,p){let M=o(h,f,x,y,m,p);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):t.push(M)}function c(h,f,x,y,m,p){let M=o(h,f,x,y,m,p);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||Em),n.length>1&&n.sort(f||Yc),s.length>1&&s.sort(f||Yc)}function d(){for(let h=e,f=i.length;h<f;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function wm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zc,i.set(n,[a])):s>=r.length?(a=new Zc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ze};break;case"SpotLight":t={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Rm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Im=0;function Pm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lm(i){let e=new Cm,t=Rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new at,a=new at;function o(c){let u=0,d=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,x=0,y=0,m=0,p=0,M=0,A=0,b=0,C=0,T=0,R=0;c.sort(Pm);for(let E=0,F=c.length;E<F;E++){let w=c[E],I=w.color,O=w.intensity,z=w.distance,P=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Yn?P=w.shadow.map.texture:P=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=I.r*O,d+=I.g*O,h+=I.b*O;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],O);R++}else if(w.isDirectionalLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,J=t.get(w);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=w.shadow.matrix,M++}n.directional[f]=B,f++}else if(w.isSpotLight){let B=e.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(I).multiplyScalar(O),B.distance=z,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[y]=B;let V=w.shadow;if(w.map&&(n.spotLightMap[C]=w.map,C++,V.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[y]=V.matrix,w.castShadow){let J=t.get(w);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=P,b++}y++}else if(w.isRectAreaLight){let B=e.get(w);B.color.copy(I).multiplyScalar(O),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=B,m++}else if(w.isPointLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let V=w.shadow,J=t.get(w);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=P,n.pointShadowMatrix[x]=w.shadow.matrix,A++}n.point[x]=B,x++}else if(w.isHemisphereLight){let B=e.get(w);B.skyColor.copy(w.color).multiplyScalar(O),B.groundColor.copy(w.groundColor).multiplyScalar(O),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let _=n.hash;(_.directionalLength!==f||_.pointLength!==x||_.spotLength!==y||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==M||_.numPointShadows!==A||_.numSpotShadows!==b||_.numSpotMaps!==C||_.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=b+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,_.directionalLength=f,_.pointLength=x,_.spotLength=y,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=M,_.numPointShadows=A,_.numSpotShadows=b,_.numSpotMaps=C,_.numLightProbes=R,n.version=Im++)}function l(c,u){let d=0,h=0,f=0,x=0,y=0,m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let A=c[p];if(A.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(A.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(A.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),h++}else if(A.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function $c(i){let e=new Lm(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Um(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $c(i),e.set(s,[o])):r>=a.length?(o=new $c(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fm=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Nm=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Om=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Jc=new at,Is=new U,nl=new U;function Bm(i,e,t){let n=new ss,s=new Ee,r=new Ee,a=new lt,o=new wr,l=new Cr,c={},u=t.maxTextureSize,d={[An]:Ut,[Ut]:An,[un]:un},h=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Dm,fragmentShader:Fm}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ft;x.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Et(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let p=this.type;this.render=function(T,R,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===ql&&(Re("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=_s);let E=i.getRenderTarget(),F=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),I=i.state;I.setBlending(dn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let O=p!==this.type;O&&R.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(P=>P.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,P=T.length;z<P;z++){let B=T[z],V=B.shadow;if(V===void 0){Re("WebGLShadowMap:",B,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||O===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ui){if(B.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new kt(s.x,s.y,{format:Yn,type:fn,minFilter:xt,magFilter:xt,generateMipmaps:!1}),V.map.texture.name=B.name+".shadowMap",V.map.depthTexture=new En(s.x,s.y,tn),V.map.depthTexture.name=B.name+".shadowMapDepth",V.map.depthTexture.format=ln,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St}else B.isPointLight?(V.map=new La(s.x),V.map.depthTexture=new xr(s.x,en)):(V.map=new kt(s.x,s.y),V.map.depthTexture=new En(s.x,s.y,en)),V.map.depthTexture.name=B.name+".shadowMap",V.map.depthTexture.format=ln,this.type===_s?(V.map.depthTexture.compareFunction=Q?Ca:wa,V.map.depthTexture.minFilter=xt,V.map.depthTexture.magFilter=xt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St);V.camera.updateProjectionMatrix()}let le=V.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<le;ge++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(V.map),i.clear());let Se=V.getViewport(ge);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),I.viewport(a)}if(B.isPointLight){let Se=V.camera,We=V.matrix,$e=B.distance||Se.far;$e!==Se.far&&(Se.far=$e,Se.updateProjectionMatrix()),Is.setFromMatrixPosition(B.matrixWorld),Se.position.copy(Is),nl.copy(Se.position),nl.add(Nm[ge]),Se.up.copy(Om[ge]),Se.lookAt(nl),Se.updateMatrixWorld(),We.makeTranslation(-Is.x,-Is.y,-Is.z),Jc.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Jc,Se.coordinateSystem,Se.reversedDepth)}else V.updateMatrices(B);n=V.getFrustum(),b(R,_,V.camera,B,this.type)}V.isPointLightShadow!==!0&&this.type===Ui&&M(V,_),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,F,w)};function M(T,R){let _=e.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new kt(s.x,s.y,{format:Yn,type:fn})),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,_,h,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,_,f,y,null)}function A(T,R,_,E){let F=null,w=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)F=w;else if(F=_.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let I=F.uuid,O=R.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let P=z[O];P===void 0&&(P=F.clone(),z[O]=P,R.addEventListener("dispose",C)),F=P}if(F.visible=R.visible,F.wireframe=R.wireframe,E===Ui?F.side=R.shadowSide!==null?R.shadowSide:R.side:F.side=R.shadowSide!==null?R.shadowSide:d[R.side],F.alphaMap=R.alphaMap,F.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,F.map=R.map,F.clipShadows=R.clipShadows,F.clippingPlanes=R.clippingPlanes,F.clipIntersection=R.clipIntersection,F.displacementMap=R.displacementMap,F.displacementScale=R.displacementScale,F.displacementBias=R.displacementBias,F.wireframeLinewidth=R.wireframeLinewidth,F.linewidth=R.linewidth,_.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let I=i.properties.get(F);I.light=_}return F}function b(T,R,_,E,F){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Ui)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let O=e.update(T),z=T.material;if(Array.isArray(z)){let P=O.groups;for(let B=0,V=P.length;B<V;B++){let J=P[B],Q=z[J.materialIndex];if(Q&&Q.visible){let le=A(T,Q,E,F);T.onBeforeShadow(i,T,R,_,O,le,J),i.renderBufferDirect(_,null,O,le,T,J),T.onAfterShadow(i,T,R,_,O,le,J)}}}else if(z.visible){let P=A(T,z,E,F);T.onBeforeShadow(i,T,R,_,O,P,null),i.renderBufferDirect(_,null,O,P,T,null),T.onAfterShadow(i,T,R,_,O,P,null)}}let I=T.children;for(let O=0,z=I.length;O<z;O++)b(I[O],R,_,E,F)}function C(T){T.target.removeEventListener("dispose",C);for(let _ in c){let E=c[_],F=T.target.uuid;F in E&&(E[F].dispose(),delete E[F])}}}function zm(i,e){function t(){let L=!1,ne=new lt,q=null,me=new lt(0,0,0,0);return{setMask:function(ae){q!==ae&&!L&&(i.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){L=ae},setClear:function(ae,K,be,Ne,ft){ft===!0&&(ae*=Ne,K*=Ne,be*=Ne),ne.set(ae,K,be,Ne),me.equals(ne)===!1&&(i.clearColor(ae,K,be,Ne),me.copy(ne))},reset:function(){L=!1,q=null,me.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,q=null,me=null,ae=null;return{setReversed:function(K){if(ne!==K){let be=e.get("EXT_clip_control");K?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ne=K;let Ne=ae;ae=null,this.setClear(Ne)}},getReversed:function(){return ne},setTest:function(K){K?ie(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(K){q!==K&&!L&&(i.depthMask(K),q=K)},setFunc:function(K){if(ne&&(K=Ac[K]),me!==K){switch(K){case sr:i.depthFunc(i.NEVER);break;case rr:i.depthFunc(i.ALWAYS);break;case ar:i.depthFunc(i.LESS);break;case ni:i.depthFunc(i.LEQUAL);break;case or:i.depthFunc(i.EQUAL);break;case lr:i.depthFunc(i.GEQUAL);break;case cr:i.depthFunc(i.GREATER);break;case hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=K}},setLocked:function(K){L=K},setClear:function(K){ae!==K&&(ae=K,ne&&(K=1-K),i.clearDepth(K))},reset:function(){L=!1,q=null,me=null,ae=null,ne=!1}}}function s(){let L=!1,ne=null,q=null,me=null,ae=null,K=null,be=null,Ne=null,ft=null;return{setTest:function(Ke){L||(Ke?ie(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Ke){ne!==Ke&&!L&&(i.stencilMask(Ke),ne=Ke)},setFunc:function(Ke,_n,nn){(q!==Ke||me!==_n||ae!==nn)&&(i.stencilFunc(Ke,_n,nn),q=Ke,me=_n,ae=nn)},setOp:function(Ke,_n,nn){(K!==Ke||be!==_n||Ne!==nn)&&(i.stencilOp(Ke,_n,nn),K=Ke,be=_n,Ne=nn)},setLocked:function(Ke){L=Ke},setClear:function(Ke){ft!==Ke&&(i.clearStencil(Ke),ft=Ke)},reset:function(){L=!1,ne=null,q=null,me=null,ae=null,K=null,be=null,Ne=null,ft=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h={},f=new WeakMap,x=[],y=null,m=!1,p=null,M=null,A=null,b=null,C=null,T=null,R=null,_=new Ze(0,0,0),E=0,F=!1,w=null,I=null,O=null,z=null,P=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=J>=1):Q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=J>=2);let le=null,ge={},Se=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),$e=new lt().fromArray(Se),Ie=new lt().fromArray(We);function Y(L,ne,q,me){let ae=new Uint8Array(4),K=i.createTexture();i.bindTexture(L,K),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<q;be++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(ne+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return K}let ce={};ce[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ni),ct(!1),nt(yo),ie(i.CULL_FACE),Qe(dn);function ie(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function we(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Le(L,ne){return h[L]!==ne?(i.bindFramebuffer(L,ne),h[L]=ne,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ne),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ce(L,ne){let q=x,me=!1;if(L){q=f.get(ne),q===void 0&&(q=[],f.set(ne,q));let ae=L.textures;if(q.length!==ae.length||q[0]!==i.COLOR_ATTACHMENT0){for(let K=0,be=ae.length;K<be;K++)q[K]=i.COLOR_ATTACHMENT0+K;q.length=ae.length,me=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,me=!0);me&&i.drawBuffers(q)}function se(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let ye={[Bn]:i.FUNC_ADD,[Zl]:i.FUNC_SUBTRACT,[$l]:i.FUNC_REVERSE_SUBTRACT};ye[Jl]=i.MIN,ye[Kl]=i.MAX;let Xe={[jl]:i.ZERO,[Ql]:i.ONE,[ec]:i.SRC_COLOR,[nr]:i.SRC_ALPHA,[ac]:i.SRC_ALPHA_SATURATE,[sc]:i.DST_COLOR,[nc]:i.DST_ALPHA,[tc]:i.ONE_MINUS_SRC_COLOR,[ir]:i.ONE_MINUS_SRC_ALPHA,[rc]:i.ONE_MINUS_DST_COLOR,[ic]:i.ONE_MINUS_DST_ALPHA,[oc]:i.CONSTANT_COLOR,[lc]:i.ONE_MINUS_CONSTANT_COLOR,[cc]:i.CONSTANT_ALPHA,[hc]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(L,ne,q,me,ae,K,be,Ne,ft,Ke){if(L===dn){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),L!==Yl){if(L!==p||Ke!==F){if((M!==Bn||C!==Bn)&&(i.blendEquation(i.FUNC_ADD),M=Bn,C=Bn),Ke)switch(L){case ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case Mo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case So:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",L);break}else switch(L){case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mo:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",L);break}A=null,b=null,T=null,R=null,_.set(0,0,0),E=0,p=L,F=Ke}return}ae=ae||ne,K=K||q,be=be||me,(ne!==M||ae!==C)&&(i.blendEquationSeparate(ye[ne],ye[ae]),M=ne,C=ae),(q!==A||me!==b||K!==T||be!==R)&&(i.blendFuncSeparate(Xe[q],Xe[me],Xe[K],Xe[be]),A=q,b=me,T=K,R=be),(Ne.equals(_)===!1||ft!==E)&&(i.blendColor(Ne.r,Ne.g,Ne.b,ft),_.copy(Ne),E=ft),p=L,F=!1}function Ue(L,ne){L.side===un?we(i.CULL_FACE):ie(i.CULL_FACE);let q=L.side===Ut;ne&&(q=!q),ct(q),L.blending===ti&&L.transparent===!1?Qe(dn):Qe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let me=L.stencilWrite;o.setTest(me),me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),D(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(L){w!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),w=L)}function nt(L){L!==Wl?(ie(i.CULL_FACE),L!==I&&(L===yo?i.cullFace(i.BACK):L===Xl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),I=L}function Lt(L){L!==O&&(V&&i.lineWidth(L),O=L)}function D(L,ne,q){L?(ie(i.POLYGON_OFFSET_FILL),(z!==ne||P!==q)&&(z=ne,P=q,a.getReversed()&&(ne=-ne),i.polygonOffset(ne,q))):we(i.POLYGON_OFFSET_FILL)}function _t(L){L?ie(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Ge(L){L===void 0&&(L=i.TEXTURE0+B-1),le!==L&&(i.activeTexture(L),le=L)}function it(L,ne,q){q===void 0&&(le===null?q=i.TEXTURE0+B-1:q=le);let me=ge[q];me===void 0&&(me={type:void 0,texture:void 0},ge[q]=me),(me.type!==L||me.texture!==ne)&&(le!==q&&(i.activeTexture(q),le=q),i.bindTexture(L,ne||ce[L]),me.type=L,me.texture=ne)}function he(){let L=ge[le];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function S(){try{i.compressedTexImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function g(){try{i.texSubImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function k(){try{i.texSubImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function ee(){try{i.texStorage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function oe(){try{i.texStorage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function X(){try{i.texImage2D(...arguments)}catch(L){Pe("WebGLState:",L)}}function $(){try{i.texImage3D(...arguments)}catch(L){Pe("WebGLState:",L)}}function pe(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function xe(L,ne){d[L]!==ne&&(i.pixelStorei(L,ne),d[L]=ne)}function re(L){$e.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$e.copy(L))}function te(L){Ie.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ie.copy(L))}function De(L,ne){let q=c.get(ne);q===void 0&&(q=new WeakMap,c.set(ne,q));let me=q.get(L);me===void 0&&(me=i.getUniformBlockIndex(ne,L.name),q.set(L,me))}function Be(L,ne){let me=c.get(ne).get(L);l.get(ne)!==me&&(i.uniformBlockBinding(ne,me,L.__bindingPointIndex),l.set(ne,me))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},le=null,ge={},h={},f=new WeakMap,x=[],y=null,m=!1,p=null,M=null,A=null,b=null,C=null,T=null,R=null,_=new Ze(0,0,0),E=0,F=!1,w=null,I=null,O=null,z=null,P=null,$e.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:we,bindFramebuffer:Le,drawBuffers:Ce,useProgram:se,setBlending:Qe,setMaterial:Ue,setFlipSided:ct,setCullFace:nt,setLineWidth:Lt,setPolygonOffset:D,setScissorTest:_t,activeTexture:Ge,bindTexture:it,unbindTexture:he,compressedTexImage2D:ht,compressedTexImage3D:S,texImage2D:X,texImage3D:$,pixelStorei:xe,getParameter:pe,updateUBOMapping:De,uniformBlockBinding:Be,texStorage2D:ee,texStorage3D:oe,texSubImage2D:g,texSubImage3D:k,compressedTexSubImage2D:Z,compressedTexSubImage3D:j,scissor:re,viewport:te,reset:Ye}}function km(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap,d=new Set,h,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(S,g){return x?new OffscreenCanvas(S,g):Ki("canvas")}function m(S,g,k){let Z=1,j=ht(S);if((j.width>k||j.height>k)&&(Z=k/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ee=Math.floor(Z*j.width),oe=Math.floor(Z*j.height);h===void 0&&(h=y(ee,oe));let X=g?y(ee,oe):h;return X.width=ee,X.height=oe,X.getContext("2d").drawImage(S,0,0,ee,oe),Re("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ee+"x"+oe+")."),X}else return"data"in S&&Re("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),S;return S}function p(S){return S.generateMipmaps}function M(S){i.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(S,g,k,Z,j,ee=!1){if(S!==null){if(i[S]!==void 0)return i[S];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let oe;Z&&(oe=e.get("EXT_texture_norm16"),oe||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=g;if(g===i.RED&&(k===i.FLOAT&&(X=i.R32F),k===i.HALF_FLOAT&&(X=i.R16F),k===i.UNSIGNED_BYTE&&(X=i.R8),k===i.UNSIGNED_SHORT&&oe&&(X=oe.R16_EXT),k===i.SHORT&&oe&&(X=oe.R16_SNORM_EXT)),g===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.R8UI),k===i.UNSIGNED_SHORT&&(X=i.R16UI),k===i.UNSIGNED_INT&&(X=i.R32UI),k===i.BYTE&&(X=i.R8I),k===i.SHORT&&(X=i.R16I),k===i.INT&&(X=i.R32I)),g===i.RG&&(k===i.FLOAT&&(X=i.RG32F),k===i.HALF_FLOAT&&(X=i.RG16F),k===i.UNSIGNED_BYTE&&(X=i.RG8),k===i.UNSIGNED_SHORT&&oe&&(X=oe.RG16_EXT),k===i.SHORT&&oe&&(X=oe.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RG8UI),k===i.UNSIGNED_SHORT&&(X=i.RG16UI),k===i.UNSIGNED_INT&&(X=i.RG32UI),k===i.BYTE&&(X=i.RG8I),k===i.SHORT&&(X=i.RG16I),k===i.INT&&(X=i.RG32I)),g===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGB8UI),k===i.UNSIGNED_SHORT&&(X=i.RGB16UI),k===i.UNSIGNED_INT&&(X=i.RGB32UI),k===i.BYTE&&(X=i.RGB8I),k===i.SHORT&&(X=i.RGB16I),k===i.INT&&(X=i.RGB32I)),g===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),k===i.UNSIGNED_INT&&(X=i.RGBA32UI),k===i.BYTE&&(X=i.RGBA8I),k===i.SHORT&&(X=i.RGBA16I),k===i.INT&&(X=i.RGBA32I)),g===i.RGB&&(k===i.UNSIGNED_SHORT&&oe&&(X=oe.RGB16_EXT),k===i.SHORT&&oe&&(X=oe.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),g===i.RGBA){let $=ee?$i:He.getTransfer(j);k===i.FLOAT&&(X=i.RGBA32F),k===i.HALF_FLOAT&&(X=i.RGBA16F),k===i.UNSIGNED_BYTE&&(X=$===Je?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&oe&&(X=oe.RGBA16_EXT),k===i.SHORT&&oe&&(X=oe.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function C(S,g){let k;return S?g===null||g===en||g===Fi?k=i.DEPTH24_STENCIL8:g===tn?k=i.DEPTH32F_STENCIL8:g===Di&&(k=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===en||g===Fi?k=i.DEPTH_COMPONENT24:g===tn?k=i.DEPTH_COMPONENT32F:g===Di&&(k=i.DEPTH_COMPONENT16),k}function T(S,g){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==St&&S.minFilter!==xt?Math.log2(Math.max(g.width,g.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?g.mipmaps.length:1}function R(S){let g=S.target;g.removeEventListener("dispose",R),E(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&d.delete(g)}function _(S){let g=S.target;g.removeEventListener("dispose",_),w(g)}function E(S){let g=n.get(S);if(g.__webglInit===void 0)return;let k=S.source,Z=f.get(k);if(Z){let j=Z[g.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(S),Object.keys(Z).length===0&&f.delete(k)}n.remove(S)}function F(S){let g=n.get(S);i.deleteTexture(g.__webglTexture);let k=S.source,Z=f.get(k);delete Z[g.__cacheKey],a.memory.textures--}function w(S){let g=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let j=0;j<g.__webglFramebuffer[Z].length;j++)i.deleteFramebuffer(g.__webglFramebuffer[Z][j]);else i.deleteFramebuffer(g.__webglFramebuffer[Z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[Z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)g.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let k=S.textures;for(let Z=0,j=k.length;Z<j;Z++){let ee=n.get(k[Z]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(S)}let I=0;function O(){I=0}function z(){return I}function P(S){I=S}function B(){let S=I;return S>=s.maxTextures&&Re("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),I+=1,S}function V(S){let g=[];return g.push(S.wrapS),g.push(S.wrapT),g.push(S.wrapR||0),g.push(S.magFilter),g.push(S.minFilter),g.push(S.anisotropy),g.push(S.internalFormat),g.push(S.format),g.push(S.type),g.push(S.generateMipmaps),g.push(S.premultiplyAlpha),g.push(S.flipY),g.push(S.unpackAlignment),g.push(S.colorSpace),g.join()}function J(S,g){let k=n.get(S);if(S.isVideoTexture&&it(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&k.__version!==S.version){let Z=S.image;if(Z===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{we(k,S,g);return}}else S.isExternalTexture&&(k.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+g)}function Q(S,g){let k=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&k.__version!==S.version){we(k,S,g);return}else S.isExternalTexture&&(k.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+g)}function le(S,g){let k=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&k.__version!==S.version){we(k,S,g);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+g)}function ge(S,g){let k=n.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&k.__version!==S.version){Le(k,S,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+g)}let Se={[ii]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[Ai]:i.MIRRORED_REPEAT},We={[St]:i.NEAREST,[fc]:i.NEAREST_MIPMAP_NEAREST,[Ms]:i.NEAREST_MIPMAP_LINEAR,[xt]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[Qt]:i.LINEAR_MIPMAP_LINEAR},$e={[gc]:i.NEVER,[Mc]:i.ALWAYS,[_c]:i.LESS,[wa]:i.LEQUAL,[xc]:i.EQUAL,[Ca]:i.GEQUAL,[vc]:i.GREATER,[yc]:i.NOTEQUAL};function Ie(S,g){if(g.type===tn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===xt||g.magFilter===Wr||g.magFilter===Ms||g.magFilter===Qt||g.minFilter===xt||g.minFilter===Wr||g.minFilter===Ms||g.minFilter===Qt)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,Se[g.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Se[g.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Se[g.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,We[g.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,We[g.minFilter]),g.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,$e[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===St||g.minFilter!==Ms&&g.minFilter!==Qt||g.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Y(S,g){let k=!1;S.__webglInit===void 0&&(S.__webglInit=!0,g.addEventListener("dispose",R));let Z=g.source,j=f.get(Z);j===void 0&&(j={},f.set(Z,j));let ee=V(g);if(ee!==S.__cacheKey){j[ee]===void 0&&(j[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[ee].usedTimes++;let oe=j[S.__cacheKey];oe!==void 0&&(j[S.__cacheKey].usedTimes--,oe.usedTimes===0&&F(g)),S.__cacheKey=ee,S.__webglTexture=j[ee].texture}return k}function ce(S,g,k){return Math.floor(Math.floor(S/k)/g)}function ie(S,g,k,Z){let ee=S.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,k,Z,g.data);else{ee.sort((xe,re)=>xe.start-re.start);let oe=0;for(let xe=1;xe<ee.length;xe++){let re=ee[oe],te=ee[xe],De=re.start+re.count,Be=ce(te.start,g.width,4),Ye=ce(re.start,g.width,4);te.start<=De+1&&Be===Ye&&ce(te.start+te.count-1,g.width,4)===Be?re.count=Math.max(re.count,te.start+te.count-re.start):(++oe,ee[oe]=te)}ee.length=oe+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let xe=0,re=ee.length;xe<re;xe++){let te=ee[xe],De=Math.floor(te.start/4),Be=Math.ceil(te.count/4),Ye=De%g.width,L=Math.floor(De/g.width),ne=Be,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ye,L,ne,q,k,Z,g.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function we(S,g,k){let Z=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Z=i.TEXTURE_3D);let j=Y(S,g),ee=g.source;t.bindTexture(Z,S.__webglTexture,i.TEXTURE0+k);let oe=n.get(ee);if(ee.version!==oe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let q=He.getPrimaries(He.workingColorSpace),me=g.colorSpace===wn?null:He.getPrimaries(g.colorSpace),ae=g.colorSpace===wn||q===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let $=m(g.image,!1,s.maxTextureSize);$=he(g,$);let pe=r.convert(g.format,g.colorSpace),xe=r.convert(g.type),re=b(g.internalFormat,pe,xe,g.normalized,g.colorSpace,g.isVideoTexture);Ie(Z,g);let te,De=g.mipmaps,Be=g.isVideoTexture!==!0,Ye=oe.__version===void 0||j===!0,L=ee.dataReady,ne=T(g,$);if(g.isDepthTexture)re=C(g.format===qn,g.type),Ye&&(Be?t.texStorage2D(i.TEXTURE_2D,1,re,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,re,$.width,$.height,0,pe,xe,null));else if(g.isDataTexture)if(De.length>0){Be&&Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],Be?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,xe,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,xe,te.data);g.generateMipmaps=!1}else Be?(Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,$.width,$.height),L&&ie(g,$,pe,xe)):t.texImage2D(i.TEXTURE_2D,0,re,$.width,$.height,0,pe,xe,$.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Be&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,De[0].width,De[0].height,$.depth);for(let q=0,me=De.length;q<me;q++)if(te=De[q],g.format!==Yt)if(pe!==null)if(Be){if(L)if(g.layerUpdates.size>0){let ae=Xo(te.width,te.height,g.format,g.type);for(let K of g.layerUpdates){let be=te.data.subarray(K*ae/te.data.BYTES_PER_ELEMENT,(K+1)*ae/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,K,te.width,te.height,1,pe,be)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,$.depth,pe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,$.depth,0,te.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,$.depth,pe,xe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,$.depth,0,pe,xe,te.data)}else{Be&&Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],g.format!==Yt?pe!==null?Be?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,te.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,xe,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,xe,te.data)}else if(g.isDataArrayTexture)if(Be){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,$.width,$.height,$.depth),L)if(g.layerUpdates.size>0){let q=Xo($.width,$.height,g.format,g.type);for(let me of g.layerUpdates){let ae=$.data.subarray(me*q/$.data.BYTES_PER_ELEMENT,(me+1)*q/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,$.width,$.height,1,pe,xe,ae)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pe,xe,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,$.width,$.height,$.depth,0,pe,xe,$.data);else if(g.isData3DTexture)Be?(Ye&&t.texStorage3D(i.TEXTURE_3D,ne,re,$.width,$.height,$.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pe,xe,$.data)):t.texImage3D(i.TEXTURE_3D,0,re,$.width,$.height,$.depth,0,pe,xe,$.data);else if(g.isFramebufferTexture){if(Ye)if(Be)t.texStorage2D(i.TEXTURE_2D,ne,re,$.width,$.height);else{let q=$.width,me=$.height;for(let ae=0;ae<ne;ae++)t.texImage2D(i.TEXTURE_2D,ae,re,q,me,0,pe,xe,null),q>>=1,me>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),$.parentNode!==q){q.appendChild($),d.add(g),q.onpaint=Ne=>{let ft=Ne.changedElements;for(let Ke of d)ft.includes(Ke.image)&&(Ke.needsUpdate=!0)},q.requestPaint();return}let me=0,ae=i.RGBA,K=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,me,ae,K,be,$),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Be&&Ye){let q=ht(De[0]);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}for(let q=0,me=De.length;q<me;q++)te=De[q],Be?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe,xe,te):t.texImage2D(i.TEXTURE_2D,q,re,pe,xe,te);g.generateMipmaps=!1}else if(Be){if(Ye){let q=ht($);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,xe,$)}else t.texImage2D(i.TEXTURE_2D,0,re,pe,xe,$);p(g)&&M(Z),oe.__version=ee.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function Le(S,g,k){if(g.image.length!==6)return;let Z=Y(S,g),j=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+k);let ee=n.get(j);if(j.version!==ee.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);let oe=He.getPrimaries(He.workingColorSpace),X=g.colorSpace===wn?null:He.getPrimaries(g.colorSpace),$=g.colorSpace===wn||oe===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pe=g.isCompressedTexture||g.image[0].isCompressedTexture,xe=g.image[0]&&g.image[0].isDataTexture,re=[];for(let K=0;K<6;K++)!pe&&!xe?re[K]=m(g.image[K],!0,s.maxCubemapSize):re[K]=xe?g.image[K].image:g.image[K],re[K]=he(g,re[K]);let te=re[0],De=r.convert(g.format,g.colorSpace),Be=r.convert(g.type),Ye=b(g.internalFormat,De,Be,g.normalized,g.colorSpace),L=g.isVideoTexture!==!0,ne=ee.__version===void 0||Z===!0,q=j.dataReady,me=T(g,te);Ie(i.TEXTURE_CUBE_MAP,g);let ae;if(pe){L&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,te.width,te.height);for(let K=0;K<6;K++){ae=re[K].mipmaps;for(let be=0;be<ae.length;be++){let Ne=ae[be];g.format!==Yt?De!==null?L?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Ne.width,Ne.height,De,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,Ye,Ne.width,Ne.height,0,Ne.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Ne.width,Ne.height,De,Be,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,Ye,Ne.width,Ne.height,0,De,Be,Ne.data)}}}else{if(ae=g.mipmaps,L&&ne){ae.length>0&&me++;let K=ht(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,K.width,K.height)}for(let K=0;K<6;K++)if(xe){L?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,re[K].width,re[K].height,De,Be,re[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,re[K].width,re[K].height,0,De,Be,re[K].data);for(let be=0;be<ae.length;be++){let ft=ae[be].image[K].image;L?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,ft.width,ft.height,De,Be,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,Ye,ft.width,ft.height,0,De,Be,ft.data)}}else{L?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,De,Be,re[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,De,Be,re[K]);for(let be=0;be<ae.length;be++){let Ne=ae[be];L?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,De,Be,Ne.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,Ye,De,Be,Ne.image[K])}}}p(g)&&M(i.TEXTURE_CUBE_MAP),ee.__version=j.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function Ce(S,g,k,Z,j,ee){let oe=r.convert(k.format,k.colorSpace),X=r.convert(k.type),$=b(k.internalFormat,oe,X,k.normalized,k.colorSpace),pe=n.get(g),xe=n.get(k);if(xe.__renderTarget=g,!pe.__hasExternalTextures){let re=Math.max(1,g.width>>ee),te=Math.max(1,g.height>>ee);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ee,$,re,te,g.depth,0,oe,X,null):t.texImage2D(j,ee,$,re,te,0,oe,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),Ge(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,j,xe.__webglTexture,0,_t(g)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,j,xe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(S,g,k){if(i.bindRenderbuffer(i.RENDERBUFFER,S),g.depthBuffer){let Z=g.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,ee=C(g.stencilBuffer,j),oe=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ge(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(g),ee,g.width,g.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(g),ee,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ee,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,S)}else{let Z=g.textures;for(let j=0;j<Z.length;j++){let ee=Z[j],oe=r.convert(ee.format,ee.colorSpace),X=r.convert(ee.type),$=b(ee.internalFormat,oe,X,ee.normalized,ee.colorSpace);Ge(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(g),$,g.width,g.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(g),$,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,$,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(S,g,k){let Z=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(g.depthTexture);if(j.__renderTarget=g,(!j.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z){if(j.__webglInit===void 0&&(j.__webglInit=!0,g.depthTexture.addEventListener("dispose",R)),j.__webglTexture===void 0){j.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,g.depthTexture);let pe=r.convert(g.depthTexture.format),xe=r.convert(g.depthTexture.type),re;g.depthTexture.format===ln?re=i.DEPTH_COMPONENT24:g.depthTexture.format===qn&&(re=i.DEPTH24_STENCIL8);for(let te=0;te<6;te++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,re,g.width,g.height,0,pe,xe,null)}}else J(g.depthTexture,0);let ee=j.__webglTexture,oe=_t(g),X=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,$=g.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===ln)Ge(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,X,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,$,X,ee,0);else if(g.depthTexture.format===qn)Ge(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,X,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,$,X,ee,0);else throw new Error("Unknown depthTexture format")}function Xe(S){let g=n.get(S),k=S.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==S.depthTexture){let Z=S.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Z){let j=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),g.__depthDisposeCallback=j}g.__boundDepthTexture=Z}if(S.depthTexture&&!g.__autoAllocateDepthBuffer)if(k)for(let Z=0;Z<6;Z++)ye(g.__webglFramebuffer[Z],S,Z);else{let Z=S.texture.mipmaps;Z&&Z.length>0?ye(g.__webglFramebuffer[0],S,0):ye(g.__webglFramebuffer,S,0)}else if(k){g.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Z]),g.__webglDepthbuffer[Z]===void 0)g.__webglDepthbuffer[Z]=i.createRenderbuffer(),se(g.__webglDepthbuffer[Z],S,!1);else{let j=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ee)}}else{let Z=S.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),se(g.__webglDepthbuffer,S,!1);else{let j=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(S,g,k){let Z=n.get(S);g!==void 0&&Ce(Z.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Xe(S)}function Ue(S){let g=S.texture,k=n.get(S),Z=n.get(g);S.addEventListener("dispose",_);let j=S.textures,ee=S.isWebGLCubeRenderTarget===!0,oe=j.length>1;if(oe||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=g.version,a.memory.textures++),ee){k.__webglFramebuffer=[];for(let X=0;X<6;X++)if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer[X]=[];for(let $=0;$<g.mipmaps.length;$++)k.__webglFramebuffer[X][$]=i.createFramebuffer()}else k.__webglFramebuffer[X]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer=[];for(let X=0;X<g.mipmaps.length;X++)k.__webglFramebuffer[X]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(oe)for(let X=0,$=j.length;X<$;X++){let pe=n.get(j[X]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&Ge(S)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let X=0;X<j.length;X++){let $=j[X];k.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[X]);let pe=r.convert($.format,$.colorSpace),xe=r.convert($.type),re=b($.internalFormat,pe,xe,$.normalized,$.colorSpace,S.isXRRenderTarget===!0),te=_t(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,k.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),se(k.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,g);for(let X=0;X<6;X++)if(g.mipmaps&&g.mipmaps.length>0)for(let $=0;$<g.mipmaps.length;$++)Ce(k.__webglFramebuffer[X][$],S,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else Ce(k.__webglFramebuffer[X],S,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);p(g)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let X=0,$=j.length;X<$;X++){let pe=j[X],xe=n.get(pe),re=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(re=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,xe.__webglTexture),Ie(re,pe),Ce(k.__webglFramebuffer,S,pe,i.COLOR_ATTACHMENT0+X,re,0),p(pe)&&M(re)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(X=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Z.__webglTexture),Ie(X,g),g.mipmaps&&g.mipmaps.length>0)for(let $=0;$<g.mipmaps.length;$++)Ce(k.__webglFramebuffer[$],S,g,i.COLOR_ATTACHMENT0,X,$);else Ce(k.__webglFramebuffer,S,g,i.COLOR_ATTACHMENT0,X,0);p(g)&&M(X),t.unbindTexture()}S.depthBuffer&&Xe(S)}function ct(S){let g=S.textures;for(let k=0,Z=g.length;k<Z;k++){let j=g[k];if(p(j)){let ee=A(S),oe=n.get(j).__webglTexture;t.bindTexture(ee,oe),M(ee),t.unbindTexture()}}}let nt=[],Lt=[];function D(S){if(S.samples>0){if(Ge(S)===!1){let g=S.textures,k=S.width,Z=S.height,j=i.COLOR_BUFFER_BIT,ee=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(S),X=g.length>1;if(X)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let $=S.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let xe=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,j,i.NEAREST),l===!0&&(nt.length=0,Lt.length=0,nt.push(i.COLOR_ATTACHMENT0+pe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(nt.push(ee),Lt.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let xe=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let g=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function _t(S){return Math.min(s.maxSamples,S.samples)}function Ge(S){let g=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function it(S){let g=a.render.frame;u.get(S)!==g&&(u.set(S,g),S.update())}function he(S,g){let k=S.colorSpace,Z=S.format,j=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||k!==Zi&&k!==wn&&(He.getTransfer(k)===Je?(Z!==Yt||j!==Gt)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",k)),g}function ht(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.getTextureUnits=z,this.setTextureUnits=P,this.setTexture2D=J,this.setTexture2DArray=Q,this.setTexture3D=le,this.setTextureCube=ge,this.rebindTextures=Qe,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ge,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Vm(i,e){function t(n,s=wn){let r,a=He.getTransfer(s);if(n===Gt)return i.UNSIGNED_BYTE;if(n===qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Do)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Po)return i.BYTE;if(n===Lo)return i.SHORT;if(n===Di)return i.UNSIGNED_SHORT;if(n===Xr)return i.INT;if(n===en)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===Fo)return i.ALPHA;if(n===No)return i.RGB;if(n===Yt)return i.RGBA;if(n===ln)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===Zr)return i.RED_INTEGER;if(n===Yn)return i.RG;if(n===$r)return i.RG_INTEGER;if(n===Jr)return i.RGBA_INTEGER;if(n===Ss||n===bs||n===Ts||n===As)if(a===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ss)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ss)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===jr||n===Qr||n===ea)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===na||n===ia||n===sa||n===ra||n===Es||n===aa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ta||n===na)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sa)return r.COMPRESSED_R11_EAC;if(n===ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Es)return r.COMPRESSED_RG11_EAC;if(n===aa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===Sa||n===ba)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ma)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ta||n===Aa||n===ws||n===Ea)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ws)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hm=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:Gm,fragmentShader:Hm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ul=class extends cn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,x=null,y=typeof XRWebGLBinding<"u",m=new hl,p={},M=t.getContextAttributes(),A=null,b=null,C=[],T=[],R=new Ee,_=null,E=new It;E.viewport=new lt;let F=new It;F.viewport=new lt;let w=[E,F],I=new kr,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=C[Y];return ce===void 0&&(ce=new Ci,C[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=C[Y];return ce===void 0&&(ce=new Ci,C[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=C[Y];return ce===void 0&&(ce=new Ci,C[Y]=ce),ce.getHandSpace()};function P(Y){let ce=T.indexOf(Y.inputSource);if(ce===-1)return;let ie=C[ce];ie!==void 0&&(ie.update(Y.inputSource,Y.frame,c||a),ie.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<C.length;Y++){let ce=T[Y];ce!==null&&(T[Y]=null,C[Y].disconnect(ce))}O=null,z=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(A),f=null,h=null,d=null,s=null,b=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",B),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,we=null,Le=null;M.depth&&(Le=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=M.stencil?qn:ln,we=M.stencil?Fi:en);let Ce={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ce),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new kt(h.textureWidth,h.textureHeight,{format:Yt,type:Gt,depthTexture:new En(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new kt(f.framebufferWidth,f.framebufferHeight,{format:Yt,type:Gt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let ce=0;ce<Y.removed.length;ce++){let ie=Y.removed[ce],we=T.indexOf(ie);we>=0&&(T[we]=null,C[we].disconnect(ie))}for(let ce=0;ce<Y.added.length;ce++){let ie=Y.added[ce],we=T.indexOf(ie);if(we===-1){for(let Ce=0;Ce<C.length;Ce++)if(Ce>=T.length){T.push(ie),we=Ce;break}else if(T[Ce]===null){T[Ce]=ie,we=Ce;break}if(we===-1)break}let Le=C[we];Le&&Le.connect(ie)}}let J=new U,Q=new U;function le(Y,ce,ie){J.setFromMatrixPosition(ce.matrixWorld),Q.setFromMatrixPosition(ie.matrixWorld);let we=J.distanceTo(Q),Le=ce.projectionMatrix.elements,Ce=ie.projectionMatrix.elements,se=Le[14]/(Le[10]-1),ye=Le[14]/(Le[10]+1),Xe=(Le[9]+1)/Le[5],Qe=(Le[9]-1)/Le[5],Ue=(Le[8]-1)/Le[0],ct=(Ce[8]+1)/Ce[0],nt=se*Ue,Lt=se*ct,D=we/(-Ue+ct),_t=D*-Ue;if(ce.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_t),Y.translateZ(D),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Le[10]===-1)Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Ge=se+D,it=ye+D,he=nt-_t,ht=Lt+(we-_t),S=Xe*ye/it*Ge,g=Qe*ye/it*Ge;Y.projectionMatrix.makePerspective(he,ht,S,g,Ge,it),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ge(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ce=Y.near,ie=Y.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),I.near=F.near=E.near=ce,I.far=F.far=E.far=ie,(O!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,z=I.far),I.layers.mask=Y.layers.mask|6,E.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let we=Y.parent,Le=I.cameras;ge(I,we);for(let Ce=0;Ce<Le.length;Ce++)ge(Le[Ce],we);Le.length===2?le(I,E,F):I.projectionMatrix.copy(E.projectionMatrix),Se(Y,I,we)};function Se(Y,ce,ie){ie===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(ie.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return p[Y]};let We=null;function $e(Y,ce){if(u=ce.getViewerPose(c||a),x=ce,u!==null){let ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let we=!1;ie.length!==I.cameras.length&&(I.cameras.length=0,we=!0);for(let ye=0;ye<ie.length;ye++){let Xe=ie[ye],Qe=null;if(f!==null)Qe=f.getViewport(Xe);else{let ct=d.getViewSubImage(h,Xe);Qe=ct.viewport,ye===0&&(e.setRenderTargetTextures(b,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(b))}let Ue=w[ye];Ue===void 0&&(Ue=new It,Ue.layers.enable(ye),Ue.viewport=new lt,w[ye]=Ue),Ue.matrix.fromArray(Xe.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Xe.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ye===0&&(I.matrix.copy(Ue.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),we===!0&&I.cameras.push(Ue)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ye=d.getDepthInformation(ie[0]);ye&&ye.isValid&&ye.texture&&m.init(ye,s.renderState)}if(Le&&Le.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<ie.length;ye++){let Xe=ie[ye].camera;if(Xe){let Qe=p[Xe];Qe||(Qe=new os,p[Xe]=Qe);let Ue=d.getCameraImage(Xe);Qe.sourceTexture=Ue}}}}for(let ie=0;ie<C.length;ie++){let we=T[ie],Le=C[ie];we!==null&&Le!==void 0&&Le.update(we,ce,c||a)}We&&We(Y,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),x=null}let Ie=new Kc;Ie.setAnimationLoop($e),this.setAnimationLoop=function(Y){We=Y},this.dispose=function(){}}},Wm=new at,ih=new Fe;ih.set(-1,0,0,0,1,0,0,0,1);function Xm(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Go(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,A,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ut&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ut&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),A=M.envMap,b=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ih),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qm(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){let b=A.program;n.uniformBlockBinding(M,b)}function c(M,A){let b=s[M.id];b===void 0&&(x(M),b=u(M),s[M.id]=b,M.addEventListener("dispose",m));let C=A.program;n.updateUBOMapping(M,C);let T=e.render.frame;r[M.id]!==T&&(h(M),r[M.id]=T)}function u(M){let A=d();M.__bindingPointIndex=A;let b=i.createBuffer(),C=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,b),b}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Pe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let A=s[M.id],b=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,R=b.length;T<R;T++){let _=Array.isArray(b[T])?b[T]:[b[T]];for(let E=0,F=_.length;E<F;E++){let w=_[E];if(f(w,T,E,C)===!0){let I=w.__offset,O=Array.isArray(w.value)?w.value:[w.value],z=0;for(let P=0;P<O.length;P++){let B=O[P],V=y(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+z,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):ArrayBuffer.isView(B)?w.__data.set(new B.constructor(B.buffer,B.byteOffset,w.__data.length)):(B.toArray(w.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,A,b,C){let T=M.value,R=A+"_"+b;if(C[R]===void 0)return typeof T=="number"||typeof T=="boolean"?C[R]=T:ArrayBuffer.isView(T)?C[R]=T.slice():C[R]=T.clone(),!0;{let _=C[R];if(typeof T=="number"||typeof T=="boolean"){if(_!==T)return C[R]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(_.equals(T)===!1)return _.copy(T),!0}}return!1}function x(M){let A=M.uniforms,b=0,C=16;for(let R=0,_=A.length;R<_;R++){let E=Array.isArray(A[R])?A[R]:[A[R]];for(let F=0,w=E.length;F<w;F++){let I=E[F],O=Array.isArray(I.value)?I.value:[I.value];for(let z=0,P=O.length;z<P;z++){let B=O[z],V=y(B),J=b%C,Q=J%V.boundary,le=J+Q;b+=Q,le!==0&&C-le<V.storage&&(b+=C-le),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=V.storage}}}let T=b%C;return T>0&&(b+=C-T),M.__size=b,M.__cache={},this}function y(M){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",M),A}function m(M){let A=M.target;A.removeEventListener("dispose",m);let b=a.indexOf(A.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ym=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pn=null;function Zm(){return pn===null&&(pn=new Ii(Ym,16,16,Yn,fn),pn.name="DFG_LUT",pn.minFilter=xt,pn.magFilter=xt,pn.wrapS=on,pn.wrapT=on,pn.generateMipmaps=!1,pn.needsUpdate=!0),pn}var Ua=class{constructor(e={}){let{canvas:t=Sc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Gt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=f,m=new Set([Jr,$r,Zr]),p=new Set([Gt,en,Di,Fi,qr,Yr]),M=new Uint32Array(4),A=new Int32Array(4),b=new U,C=null,T=null,R=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,w=!1,I=null;this._outputColorSpace=Tt;let O=0,z=0,P=null,B=-1,V=null,J=new lt,Q=new lt,le=null,ge=new Ze(0),Se=0,We=t.width,$e=t.height,Ie=1,Y=null,ce=null,ie=new lt(0,0,We,$e),we=new lt(0,0,We,$e),Le=!1,Ce=new ss,se=!1,ye=!1,Xe=new at,Qe=new U,Ue=new lt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Lt(){return P===null?Ie:1}let D=n;function _t(v,N){return t.getContext(v,N)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),D===null){let N="webgl2";if(D=_t(N,v),D===null)throw _t(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw Pe("WebGLRenderer: "+v.message),v}let Ge,it,he,ht,S,g,k,Z,j,ee,oe,X,$,pe,xe,re,te,De,Be,Ye,L,ne,q;function me(){Ge=new tp(D),Ge.init(),L=new Vm(D,Ge),it=new Yf(D,Ge,e,L),he=new zm(D,Ge),it.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),ht=new sp(D),S=new Am,g=new km(D,Ge,he,S,it,L,ht),k=new ep(F),Z=new ou(D),ne=new Xf(D,Z),j=new np(D,Z,ht,ne),ee=new ap(D,j,Z,ne,ht),De=new rp(D,it,g),xe=new Zf(S),oe=new Tm(F,k,Ge,it,ne,xe),X=new Xm(F,S),$=new wm,pe=new Um(Ge),te=new Wf(F,k,he,ee,x,l),re=new Bm(F,ee,it),q=new qm(D,ht,it,he),Be=new qf(D,Ge,ht),Ye=new ip(D,Ge,ht),ht.programs=oe.programs,F.capabilities=it,F.extensions=Ge,F.properties=S,F.renderLists=$,F.shadowMap=re,F.state=he,F.info=ht}me(),y!==Gt&&(E=new lp(y,t.width,t.height,s,r));let ae=new ul(F,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=Ge.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ge.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(v){v!==void 0&&(Ie=v,this.setSize(We,$e,!1))},this.getSize=function(v){return v.set(We,$e)},this.setSize=function(v,N,W=!0){if(ae.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}We=v,$e=N,t.width=Math.floor(v*Ie),t.height=Math.floor(N*Ie),W===!0&&(t.style.width=v+"px",t.style.height=N+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(We*Ie,$e*Ie).floor()},this.setDrawingBufferSize=function(v,N,W){We=v,$e=N,Ie=W,t.width=Math.floor(v*W),t.height=Math.floor(N*W),this.setViewport(0,0,v,N)},this.setEffects=function(v){if(y===Gt){Pe("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){Re("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(J)},this.getViewport=function(v){return v.copy(ie)},this.setViewport=function(v,N,W,G){v.isVector4?ie.set(v.x,v.y,v.z,v.w):ie.set(v,N,W,G),he.viewport(J.copy(ie).multiplyScalar(Ie).round())},this.getScissor=function(v){return v.copy(we)},this.setScissor=function(v,N,W,G){v.isVector4?we.set(v.x,v.y,v.z,v.w):we.set(v,N,W,G),he.scissor(Q.copy(we).multiplyScalar(Ie).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(v){he.setScissorTest(Le=v)},this.setOpaqueSort=function(v){Y=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,W=!0){let G=0;if(v){let H=!1;if(P!==null){let fe=P.texture.format;H=m.has(fe)}if(H){let fe=P.texture.type,ve=p.has(fe),de=te.getClearColor(),Me=te.getClearAlpha(),Te=de.r,Oe=de.g,ke=de.b;ve?(M[0]=Te,M[1]=Oe,M[2]=ke,M[3]=Me,D.clearBufferuiv(D.COLOR,0,M)):(A[0]=Te,A[1]=Oe,A[2]=ke,A[3]=Me,D.clearBufferiv(D.COLOR,0,A))}else G|=D.COLOR_BUFFER_BIT}N&&(G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),te.dispose(),$.dispose(),pe.dispose(),S.dispose(),k.dispose(),ee.dispose(),ne.dispose(),q.dispose(),oe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ml),ae.removeEventListener("sessionend",gl),$n.stop()};function K(v){v.preventDefault(),ko("WebGLRenderer: Context Lost."),w=!0}function be(){ko("WebGLRenderer: Context Restored."),w=!1;let v=ht.autoReset,N=re.enabled,W=re.autoUpdate,G=re.needsUpdate,H=re.type;me(),ht.autoReset=v,re.enabled=N,re.autoUpdate=W,re.needsUpdate=G,re.type=H}function Ne(v){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ft(v){let N=v.target;N.removeEventListener("dispose",ft),Ke(N)}function Ke(v){_n(v),S.remove(v)}function _n(v){let N=S.get(v).programs;N!==void 0&&(N.forEach(function(W){oe.releaseProgram(W)}),v.isShaderMaterial&&oe.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,W,G,H,fe){N===null&&(N=ct);let ve=H.isMesh&&H.matrixWorld.determinant()<0,de=fh(v,N,W,G,H);he.setMaterial(G,ve);let Me=W.index,Te=1;if(G.wireframe===!0){if(Me=j.getWireframeAttribute(W),Me===void 0)return;Te=2}let Oe=W.drawRange,ke=W.attributes.position,Ae=Oe.start*Te,je=(Oe.start+Oe.count)*Te;fe!==null&&(Ae=Math.max(Ae,fe.start*Te),je=Math.min(je,(fe.start+fe.count)*Te)),Me!==null?(Ae=Math.max(Ae,0),je=Math.min(je,Me.count)):ke!=null&&(Ae=Math.max(Ae,0),je=Math.min(je,ke.count));let pt=je-Ae;if(pt<0||pt===1/0)return;ne.setup(H,G,de,W,Me);let ut,et=Be;if(Me!==null&&(ut=Z.get(Me),et=Ye,et.setIndex(ut)),H.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*Lt()),et.setMode(D.LINES)):et.setMode(D.TRIANGLES);else if(H.isLine){let wt=G.linewidth;wt===void 0&&(wt=1),he.setLineWidth(wt*Lt()),H.isLineSegments?et.setMode(D.LINES):H.isLineLoop?et.setMode(D.LINE_LOOP):et.setMode(D.LINE_STRIP)}else H.isPoints?et.setMode(D.POINTS):H.isSprite&&et.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let wt=H._multiDrawStarts,_e=H._multiDrawCounts,Nt=H._multiDrawCount,qe=Me?Z.get(Me).bytesPerElement:1,Ht=S.get(G).currentProgram.getUniforms();for(let sn=0;sn<Nt;sn++)Ht.setValue(D,"_gl_DrawID",sn),et.render(wt[sn]/qe,_e[sn])}else if(H.isInstancedMesh)et.renderInstances(Ae,pt,H.count);else if(W.isInstancedBufferGeometry){let wt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,_e=Math.min(W.instanceCount,wt);et.renderInstances(Ae,pt,_e)}else et.render(Ae,pt)};function nn(v,N,W){v.transparent===!0&&v.side===un&&v.forceSinglePass===!1?(v.side=Ut,v.needsUpdate=!0,Ds(v,N,W),v.side=An,v.needsUpdate=!0,Ds(v,N,W),v.side=un):Ds(v,N,W)}this.compile=function(v,N,W=null){W===null&&(W=v),T=pe.get(W),T.init(N),_.push(T),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),v!==W&&v.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights();let G=new Set;return v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let ve=0;ve<fe.length;ve++){let de=fe[ve];nn(de,W,H),G.add(de)}else nn(fe,W,H),G.add(fe)}),T=_.pop(),G},this.compileAsync=function(v,N,W=null){let G=this.compile(v,N,W);return new Promise(H=>{function fe(){if(G.forEach(function(ve){S.get(ve).currentProgram.isReady()&&G.delete(ve)}),G.size===0){H(v);return}setTimeout(fe,10)}Ge.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Oa=null;function uh(v){Oa&&Oa(v)}function ml(){$n.stop()}function gl(){$n.start()}let $n=new Kc;$n.setAnimationLoop(uh),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(v){Oa=v,ae.setAnimationLoop(v),v===null?$n.stop():$n.start()},ae.addEventListener("sessionstart",ml),ae.addEventListener("sessionend",gl),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;I!==null&&I.renderStart(v,N);let W=ae.enabled===!0&&ae.isPresenting===!0,G=E!==null&&(P===null||W)&&E.begin(F,P);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),v.isScene===!0&&v.onBeforeRender(F,v,N,P),T=pe.get(v,_.length),T.init(N),T.state.textureUnits=g.getTextureUnits(),_.push(T),Xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ce.setFromProjectionMatrix(Xe,Kt,N.reversedDepth),ye=this.localClippingEnabled,se=xe.init(this.clippingPlanes,ye),C=$.get(v,R.length),C.init(),R.push(C),ae.enabled===!0&&ae.isPresenting===!0){let ve=F.xr.getDepthSensingMesh();ve!==null&&Ba(ve,N,-1/0,F.sortObjects)}Ba(v,N,0,F.sortObjects),C.finish(),F.sortObjects===!0&&C.sort(Y,ce),nt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,nt&&te.addToRenderList(C,v),this.info.render.frame++,se===!0&&xe.beginShadows();let H=T.state.shadowsArray;if(re.render(H,v,N),se===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&E.hasRenderPass())===!1){let ve=C.opaque,de=C.transmissive;if(T.setupLights(),N.isArrayCamera){let Me=N.cameras;if(de.length>0)for(let Te=0,Oe=Me.length;Te<Oe;Te++){let ke=Me[Te];xl(ve,de,v,ke)}nt&&te.render(v);for(let Te=0,Oe=Me.length;Te<Oe;Te++){let ke=Me[Te];_l(C,v,ke,ke.viewport)}}else de.length>0&&xl(ve,de,v,N),nt&&te.render(v),_l(C,v,N)}P!==null&&z===0&&(g.updateMultisampleRenderTarget(P),g.updateRenderTargetMipmap(P)),G&&E.end(F),v.isScene===!0&&v.onAfterRender(F,v,N),ne.resetDefaultState(),B=-1,V=null,_.pop(),_.length>0?(T=_[_.length-1],g.setTextureUnits(T.state.textureUnits),se===!0&&xe.setGlobalState(F.clippingPlanes,T.state.camera)):T=null,R.pop(),R.length>0?C=R[R.length-1]:C=null,I!==null&&I.renderEnd()};function Ba(v,N,W,G){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLightProbeGrid)T.pushLightProbeGrid(v);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Ce.intersectsSprite(v)){G&&Ue.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Xe);let ve=ee.update(v),de=v.material;de.visible&&C.push(v,ve,de,W,Ue.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Ce.intersectsObject(v))){let ve=ee.update(v),de=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ue.copy(v.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ue.copy(ve.boundingSphere.center)),Ue.applyMatrix4(v.matrixWorld).applyMatrix4(Xe)),Array.isArray(de)){let Me=ve.groups;for(let Te=0,Oe=Me.length;Te<Oe;Te++){let ke=Me[Te],Ae=de[ke.materialIndex];Ae&&Ae.visible&&C.push(v,ve,Ae,W,Ue.z,ke)}}else de.visible&&C.push(v,ve,de,W,Ue.z,null)}}let fe=v.children;for(let ve=0,de=fe.length;ve<de;ve++)Ba(fe[ve],N,W,G)}function _l(v,N,W,G){let{opaque:H,transmissive:fe,transparent:ve}=v;T.setupLightsView(W),se===!0&&xe.setGlobalState(F.clippingPlanes,W),G&&he.viewport(J.copy(G)),H.length>0&&Us(H,N,W),fe.length>0&&Us(fe,N,W),ve.length>0&&Us(ve,N,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function xl(v,N,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ae=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new kt(1,1,{generateMipmaps:!0,type:Ae?fn:Gt,minFilter:Qt,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace})}let fe=T.state.transmissionRenderTarget[G.id],ve=G.viewport||J;fe.setSize(ve.z*F.transmissionResolutionScale,ve.w*F.transmissionResolutionScale);let de=F.getRenderTarget(),Me=F.getActiveCubeFace(),Te=F.getActiveMipmapLevel();F.setRenderTarget(fe),F.getClearColor(ge),Se=F.getClearAlpha(),Se<1&&F.setClearColor(16777215,.5),F.clear(),nt&&te.render(W);let Oe=F.toneMapping;F.toneMapping=jt;let ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),se===!0&&xe.setGlobalState(F.clippingPlanes,G),Us(v,W,G),g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let je=0,pt=N.length;je<pt;je++){let ut=N[je],{object:et,geometry:wt,material:_e,group:Nt}=ut;if(_e.side===un&&et.layers.test(G.layers)){let qe=_e.side;_e.side=Ut,_e.needsUpdate=!0,vl(et,W,G,wt,_e,Nt),_e.side=qe,_e.needsUpdate=!0,Ae=!0}}Ae===!0&&(g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe))}F.setRenderTarget(de,Me,Te),F.setClearColor(ge,Se),ke!==void 0&&(G.viewport=ke),F.toneMapping=Oe}function Us(v,N,W){let G=N.isScene===!0?N.overrideMaterial:null;for(let H=0,fe=v.length;H<fe;H++){let ve=v[H],{object:de,geometry:Me,group:Te}=ve,Oe=ve.material;Oe.allowOverride===!0&&G!==null&&(Oe=G),de.layers.test(W.layers)&&vl(de,N,W,Me,Oe,Te)}}function vl(v,N,W,G,H,fe){v.onBeforeRender(F,N,W,G,H,fe),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(F,N,W,G,v,fe),H.transparent===!0&&H.side===un&&H.forceSinglePass===!1?(H.side=Ut,H.needsUpdate=!0,F.renderBufferDirect(W,N,G,H,v,fe),H.side=An,H.needsUpdate=!0,F.renderBufferDirect(W,N,G,H,v,fe),H.side=un):F.renderBufferDirect(W,N,G,H,v,fe),v.onAfterRender(F,N,W,G,H,fe)}function Ds(v,N,W){N.isScene!==!0&&(N=ct);let G=S.get(v),H=T.state.lights,fe=T.state.shadowsArray,ve=H.state.version,de=oe.getParameters(v,H.state,fe,N,W,T.state.lightProbeGridArray),Me=oe.getProgramCacheKey(de),Te=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Oe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;G.envMap=k.get(v.envMap||G.environment,Oe),G.envMapRotation=G.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Te===void 0&&(v.addEventListener("dispose",ft),Te=new Map,G.programs=Te);let ke=Te.get(Me);if(ke!==void 0){if(G.currentProgram===ke&&G.lightsStateVersion===ve)return Ml(v,de),ke}else de.uniforms=oe.getUniforms(v),I!==null&&v.isNodeMaterial&&I.build(v,W,de),v.onBeforeCompile(de,F),ke=oe.acquireProgram(de,Me),Te.set(Me,ke),G.uniforms=de.uniforms;let Ae=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ae.clippingPlanes=xe.uniform),Ml(v,de),G.needsLights=mh(v),G.lightsStateVersion=ve,G.needsLights&&(Ae.ambientLightColor.value=H.state.ambient,Ae.lightProbe.value=H.state.probe,Ae.directionalLights.value=H.state.directional,Ae.directionalLightShadows.value=H.state.directionalShadow,Ae.spotLights.value=H.state.spot,Ae.spotLightShadows.value=H.state.spotShadow,Ae.rectAreaLights.value=H.state.rectArea,Ae.ltc_1.value=H.state.rectAreaLTC1,Ae.ltc_2.value=H.state.rectAreaLTC2,Ae.pointLights.value=H.state.point,Ae.pointLightShadows.value=H.state.pointShadow,Ae.hemisphereLights.value=H.state.hemi,Ae.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ae.spotLightMatrix.value=H.state.spotLightMatrix,Ae.spotLightMap.value=H.state.spotLightMap,Ae.pointShadowMatrix.value=H.state.pointShadowMatrix),G.lightProbeGrid=T.state.lightProbeGridArray.length>0,G.currentProgram=ke,G.uniformsList=null,ke}function yl(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Oi.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function Ml(v,N){let W=S.get(v);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function dh(v,N){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;b.setFromMatrixPosition(N.matrixWorld);for(let W=0,G=v.length;W<G;W++){let H=v[W];if(H.texture!==null&&H.boundingBox.containsPoint(b))return H}return null}function fh(v,N,W,G,H){N.isScene!==!0&&(N=ct),g.resetTextureUnits();let fe=N.fog,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,de=P===null?F.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:He.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Te=k.get(G.envMap||ve,Me),Oe=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!W.morphAttributes.position,je=!!W.morphAttributes.normal,pt=!!W.morphAttributes.color,ut=jt;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ut=F.toneMapping);let et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,wt=et!==void 0?et.length:0,_e=S.get(G),Nt=T.state.lights;if(se===!0&&(ye===!0||v!==V)){let st=v===V&&G.id===B;xe.setState(G,v,st)}let qe=!1;G.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==Nt.state.version||_e.outputColorSpace!==de||H.isBatchedMesh&&_e.batching===!1||!H.isBatchedMesh&&_e.batching===!0||H.isBatchedMesh&&_e.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&_e.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&_e.instancing===!1||!H.isInstancedMesh&&_e.instancing===!0||H.isSkinnedMesh&&_e.skinning===!1||!H.isSkinnedMesh&&_e.skinning===!0||H.isInstancedMesh&&_e.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&_e.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&_e.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&_e.instancingMorph===!1&&H.morphTexture!==null||_e.envMap!==Te||G.fog===!0&&_e.fog!==fe||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==xe.numPlanes||_e.numIntersection!==xe.numIntersection)||_e.vertexAlphas!==Oe||_e.vertexTangents!==ke||_e.morphTargets!==Ae||_e.morphNormals!==je||_e.morphColors!==pt||_e.toneMapping!==ut||_e.morphTargetsCount!==wt||!!_e.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(qe=!0):(qe=!0,_e.__version=G.version);let Ht=_e.currentProgram;qe===!0&&(Ht=Ds(G,N,H),I&&G.isNodeMaterial&&I.onUpdateProgram(G,Ht,_e));let sn=!1,Cn=!1,hi=!1,tt=Ht.getUniforms(),mt=_e.uniforms;if(he.useProgram(Ht.program)&&(sn=!0,Cn=!0,hi=!0),G.id!==B&&(B=G.id,Cn=!0),_e.needsLights){let st=dh(T.state.lightProbeGridArray,H);_e.lightProbeGrid!==st&&(_e.lightProbeGrid=st,Cn=!0)}if(sn||V!==v){he.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),tt.setValue(D,"projectionMatrix",v.projectionMatrix),tt.setValue(D,"viewMatrix",v.matrixWorldInverse);let In=tt.map.cameraPosition;In!==void 0&&In.setValue(D,Qe.setFromMatrixPosition(v.matrixWorld)),it.logarithmicDepthBuffer&&tt.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&tt.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),V!==v&&(V=v,Cn=!0,hi=!0)}if(_e.needsLights&&(Nt.state.directionalShadowMap.length>0&&tt.setValue(D,"directionalShadowMap",Nt.state.directionalShadowMap,g),Nt.state.spotShadowMap.length>0&&tt.setValue(D,"spotShadowMap",Nt.state.spotShadowMap,g),Nt.state.pointShadowMap.length>0&&tt.setValue(D,"pointShadowMap",Nt.state.pointShadowMap,g)),H.isSkinnedMesh){tt.setOptional(D,H,"bindMatrix"),tt.setOptional(D,H,"bindMatrixInverse");let st=H.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),tt.setValue(D,"boneTexture",st.boneTexture,g))}H.isBatchedMesh&&(tt.setOptional(D,H,"batchingTexture"),tt.setValue(D,"batchingTexture",H._matricesTexture,g),tt.setOptional(D,H,"batchingIdTexture"),tt.setValue(D,"batchingIdTexture",H._indirectTexture,g),tt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&tt.setValue(D,"batchingColorTexture",H._colorsTexture,g));let Rn=W.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&De.update(H,W,Ht),(Cn||_e.receiveShadow!==H.receiveShadow)&&(_e.receiveShadow=H.receiveShadow,tt.setValue(D,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(mt.envMapIntensity.value=N.environmentIntensity),mt.dfgLUT!==void 0&&(mt.dfgLUT.value=Zm()),Cn){if(tt.setValue(D,"toneMappingExposure",F.toneMappingExposure),_e.needsLights&&ph(mt,hi),fe&&G.fog===!0&&X.refreshFogUniforms(mt,fe),X.refreshMaterialUniforms(mt,G,Ie,$e,T.state.transmissionRenderTarget[v.id]),_e.needsLights&&_e.lightProbeGrid){let st=_e.lightProbeGrid;mt.probesSH.value=st.texture,mt.probesMin.value.copy(st.boundingBox.min),mt.probesMax.value.copy(st.boundingBox.max),mt.probesResolution.value.copy(st.resolution)}Oi.upload(D,yl(_e),mt,g)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Oi.upload(D,yl(_e),mt,g),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&tt.setValue(D,"center",H.center),tt.setValue(D,"modelViewMatrix",H.modelViewMatrix),tt.setValue(D,"normalMatrix",H.normalMatrix),tt.setValue(D,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let st=G.uniformsGroups;for(let In=0,ui=st.length;In<ui;In++){let Sl=st[In];q.update(Sl,Ht),q.bind(Sl,Ht)}}return Ht}function ph(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function mh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(v,N,W){let G=S.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),S.get(v.texture).__webglTexture=N,S.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let W=S.get(v);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let gh=D.createFramebuffer();this.setRenderTarget=function(v,N=0,W=0){P=v,O=N,z=W;let G=null,H=!1,fe=!1;if(v){let de=S.get(v);if(de.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),J.copy(v.viewport),Q.copy(v.scissor),le=v.scissorTest,he.viewport(J),he.scissor(Q),he.setScissorTest(le),B=-1;return}else if(de.__webglFramebuffer===void 0)g.setupRenderTarget(v);else if(de.__hasExternalTextures)g.rebindTextures(v,S.get(v.texture).__webglTexture,S.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Oe=v.depthTexture;if(de.__boundDepthTexture!==Oe){if(Oe!==null&&S.has(Oe)&&(v.width!==Oe.image.width||v.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(v)}}let Me=v.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);let Te=S.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Te[N])?G=Te[N][W]:G=Te[N],H=!0):v.samples>0&&g.useMultisampledRTT(v)===!1?G=S.get(v).__webglMultisampledFramebuffer:Array.isArray(Te)?G=Te[W]:G=Te,J.copy(v.viewport),Q.copy(v.scissor),le=v.scissorTest}else J.copy(ie).multiplyScalar(Ie).floor(),Q.copy(we).multiplyScalar(Ie).floor(),le=Le;if(W!==0&&(G=gh),he.bindFramebuffer(D.FRAMEBUFFER,G)&&he.drawBuffers(v,G),he.viewport(J),he.scissor(Q),he.setScissorTest(le),H){let de=S.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,W)}else if(fe){let de=N;for(let Me=0;Me<v.textures.length;Me++){let Te=S.get(v.textures[Me]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Me,Te.__webglTexture,W,de)}}else if(v!==null&&W!==0){let de=S.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,W)}B=-1},this.readRenderTargetPixels=function(v,N,W,G,H,fe,ve,de=0){if(!(v&&v.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=S.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Me){he.bindFramebuffer(D.FRAMEBUFFER,Me);try{let Te=v.textures[de],Oe=Te.format,ke=Te.type;if(v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de),!it.textureFormatReadable(Oe)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ke)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-G&&W>=0&&W<=v.height-H&&D.readPixels(N,W,G,H,L.convert(Oe),L.convert(ke),fe)}finally{let Te=P!==null?S.get(P).__webglFramebuffer:null;he.bindFramebuffer(D.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(v,N,W,G,H,fe,ve,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=S.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Me)if(N>=0&&N<=v.width-G&&W>=0&&W<=v.height-H){he.bindFramebuffer(D.FRAMEBUFFER,Me);let Te=v.textures[de],Oe=Te.format,ke=Te.type;if(v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de),!it.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.bufferData(D.PIXEL_PACK_BUFFER,fe.byteLength,D.STREAM_READ),D.readPixels(N,W,G,H,L.convert(Oe),L.convert(ke),0);let je=P!==null?S.get(P).__webglFramebuffer:null;he.bindFramebuffer(D.FRAMEBUFFER,je);let pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Tc(D,pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,fe),D.deleteBuffer(Ae),D.deleteSync(pt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,W=0){let G=Math.pow(2,-W),H=Math.floor(v.image.width*G),fe=Math.floor(v.image.height*G),ve=N!==null?N.x:0,de=N!==null?N.y:0;g.setTexture2D(v,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,ve,de,H,fe),he.unbindTexture()};let _h=D.createFramebuffer(),xh=D.createFramebuffer();this.copyTextureToTexture=function(v,N,W=null,G=null,H=0,fe=0){let ve,de,Me,Te,Oe,ke,Ae,je,pt,ut=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(W!==null)ve=W.max.x-W.min.x,de=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Te=W.min.x,Oe=W.min.y,ke=W.isBox3?W.min.z:0;else{let mt=Math.pow(2,-H);ve=Math.floor(ut.width*mt),de=Math.floor(ut.height*mt),v.isDataArrayTexture?Me=ut.depth:v.isData3DTexture?Me=Math.floor(ut.depth*mt):Me=1,Te=0,Oe=0,ke=0}G!==null?(Ae=G.x,je=G.y,pt=G.z):(Ae=0,je=0,pt=0);let et=L.convert(N.format),wt=L.convert(N.type),_e;N.isData3DTexture?(g.setTexture3D(N,0),_e=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(g.setTexture2DArray(N,0),_e=D.TEXTURE_2D_ARRAY):(g.setTexture2D(N,0),_e=D.TEXTURE_2D),he.activeTexture(D.TEXTURE0),he.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),he.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),he.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Nt=he.getParameter(D.UNPACK_ROW_LENGTH),qe=he.getParameter(D.UNPACK_IMAGE_HEIGHT),Ht=he.getParameter(D.UNPACK_SKIP_PIXELS),sn=he.getParameter(D.UNPACK_SKIP_ROWS),Cn=he.getParameter(D.UNPACK_SKIP_IMAGES);he.pixelStorei(D.UNPACK_ROW_LENGTH,ut.width),he.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ut.height),he.pixelStorei(D.UNPACK_SKIP_PIXELS,Te),he.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),he.pixelStorei(D.UNPACK_SKIP_IMAGES,ke);let hi=v.isDataArrayTexture||v.isData3DTexture,tt=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let mt=S.get(v),Rn=S.get(N),st=S.get(mt.__renderTarget),In=S.get(Rn.__renderTarget);he.bindFramebuffer(D.READ_FRAMEBUFFER,st.__webglFramebuffer),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let ui=0;ui<Me;ui++)hi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,S.get(v).__webglTexture,H,ke+ui),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,S.get(N).__webglTexture,fe,pt+ui)),D.blitFramebuffer(Te,Oe,ve,de,Ae,je,ve,de,D.DEPTH_BUFFER_BIT,D.NEAREST);he.bindFramebuffer(D.READ_FRAMEBUFFER,null),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||S.has(v)){let mt=S.get(v),Rn=S.get(N);he.bindFramebuffer(D.READ_FRAMEBUFFER,_h),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,xh);for(let st=0;st<Me;st++)hi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.__webglTexture,H,ke+st):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,H),tt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rn.__webglTexture,fe,pt+st):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rn.__webglTexture,fe),H!==0?D.blitFramebuffer(Te,Oe,ve,de,Ae,je,ve,de,D.COLOR_BUFFER_BIT,D.NEAREST):tt?D.copyTexSubImage3D(_e,fe,Ae,je,pt+st,Te,Oe,ve,de):D.copyTexSubImage2D(_e,fe,Ae,je,Te,Oe,ve,de);he.bindFramebuffer(D.READ_FRAMEBUFFER,null),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else tt?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(_e,fe,Ae,je,pt,ve,de,Me,et,wt,ut.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(_e,fe,Ae,je,pt,ve,de,Me,et,ut.data):D.texSubImage3D(_e,fe,Ae,je,pt,ve,de,Me,et,wt,ut):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,fe,Ae,je,ve,de,et,wt,ut.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,fe,Ae,je,ut.width,ut.height,et,ut.data):D.texSubImage2D(D.TEXTURE_2D,fe,Ae,je,ve,de,et,wt,ut);he.pixelStorei(D.UNPACK_ROW_LENGTH,Nt),he.pixelStorei(D.UNPACK_IMAGE_HEIGHT,qe),he.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),he.pixelStorei(D.UNPACK_SKIP_ROWS,sn),he.pixelStorei(D.UNPACK_SKIP_IMAGES,Cn),fe===0&&N.generateMipmaps&&D.generateMipmap(_e),he.unbindTexture()},this.initRenderTarget=function(v){S.get(v).__webglFramebuffer===void 0&&g.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?g.setTextureCube(v,0):v.isData3DTexture?g.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?g.setTexture2DArray(v,0):g.setTexture2D(v,0),he.unbindTexture()},this.resetState=function(){O=0,z=0,P=null,he.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var Lx=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});var dl=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),li=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ci=(i,e,t)=>(t=li((t-i)/(e-i)),t*t*(3-2*t));function sh(i,e,t={}){let n=t.box||i.parentElement,s=t.track||n,r=matchMedia("(prefers-reduced-motion: reduce)"),a={t:t.still??0,dt:0,px:0,py:0,drag:0,p:0,w:1,h:1},o={frames:0,ms:0,ok:!1,running:!1,state:a};(window.__stage??(window.__stage=[])).push(o);let l,c,u,d,h=0,f=0,x=!1,y=!0,m,p=0,M=0,A=0,b=0,C=0,T=0,R=1,_=0,E=!1,F=!1,w=!1,I=!1,O=()=>innerWidth<769,z=!!navigator.connection?.saveData||(navigator.deviceMemory??8)<=2,P=t.idle??(z?2500:7e3),B=(se,ye)=>Math.min(se,Math.sqrt(ye/Math.max(1,a.w*a.h))),V=(se=900)=>{let ye=performance.now();C=Math.max(C,ye+se),T=Math.max(T,ye+se+P),Ie()},J=()=>{T=Math.max(T,performance.now()+P),Ie()};function Q(se){o.error=String(se&&se.message||se),Y(),i.style.opacity=0,i.style.pointerEvents="none",n.classList.add("no-webgl")}function le(){let se=n.clientWidth,ye=n.clientHeight;!se||!ye||(a.w=se,a.h=ye,ge(B(m,O()?9e5:22e5)),u.aspect=se/ye,u.updateProjectionMatrix(),d?.resize?.(se,ye),y=!0,Ie())}function ge(se){l.setPixelRatio(se),l.setSize(a.w,a.h,!1),o.px=l.domElement.width*l.domElement.height}function Se(){let se=s.getBoundingClientRect(),ye=se.height-innerHeight;a.p=ye>40?li(-se.top/ye):li((innerHeight-se.top)/(innerHeight+se.height))}function We(){let se=performance.now();d.update(a),l.render(c,u),o.ms=o.ms*.9+(performance.now()-se)*.1,o.frames++,o.calls=l.info.render.calls,o.tris=l.info.render.triangles,I||(I=!0,i.style.opacity=1,n.classList.add("scene-on"),V(600))}function $e(se){if(h=0,!x||w)return;let ye=_?se-_:16;if(_=se,!(se<C||y||r.matches)&&f&&se-f<30)return Ie();E&&(E=!1,ge(B(m,O()?9e5:22e5)));let Qe=f?se-f:16;f=se;let Ue=Math.min(Qe/1e3,.05);R=se<T?Math.min(1,R+Ue*3):Math.max(0,R-Ue/1.2),a.dt=r.matches?Ue:Ue*Math.max(R,.001);let ct=r.matches?1e3:5;a.px=dl(a.px,p,ct,Ue),a.py=dl(a.py,M,ct,Ue),a.drag=dl(a.drag,A,ct,Ue),Se(),r.matches||(a.t+=a.dt,ye>26&&ye<200?++b>45&&m>.75&&(m=Math.max(.75,m-.25),b=0,le()):b=Math.max(0,b-1));let nt=!r.matches&&R<=0;try{nt&&(E=!0,ge(z?B(m,9e5):B(Math.min(devicePixelRatio||1,2),O()?16e5:52e5))),We()}catch(Lt){return Q(Lt)}y=!1,nt?Y():r.matches||Ie()}function Ie(){!h&&x&&!w&&F&&(h=requestAnimationFrame($e)),o.running=!!h}function Y(){cancelAnimationFrame(h),h=0,f=0,_=0,o.running=!1}let ce=()=>{y=!0,V(2500)};async function ie(){if(!(d||o.error))try{l=new Ua({canvas:i,antialias:t.antialias??!0,alpha:t.alpha??!0,powerPreference:"low-power"}),l.outputColorSpace=Tt,t.tone!==!1&&(l.toneMapping=vs,l.toneMappingExposure=t.exposure??1),m=Math.min(devicePixelRatio||1,t.maxDpr??1.5),c=new es,u=new It(t.fov??35,1,.1,200),d=await e({renderer:l,scene:c,camera:u,canvas:i,state:a,invalidate:ce,reduced:r.matches,small:O()}),o.ok=!0,o.renderer=l,o.snap=()=>(d.update(a),l.render(c,u),i.toDataURL("image/webp",.9)),o.set=(ye,Xe)=>{a[ye]=Xe,ye==="px"&&(p=Xe),ye==="py"&&(M=Xe),ye==="drag"&&(A=Xe)},le(),Se(),d.update(a),l.compileAsync&&await Promise.race([l.compileAsync(c,u),new Promise(ye=>setTimeout(ye,4e3))]),F=!0,V(600)}catch(se){Q(se)}}addEventListener("pointermove",se=>{if(se.pointerType==="touch"&&!we||(p=se.clientX/innerWidth*2-1,M=se.clientY/innerHeight*2-1,r.matches||!x||!d))return;let ye=n.getBoundingClientRect();se.clientY>ye.top&&se.clientY<ye.bottom&&J()},{passive:!0});let we=0,Le=0,Ce=0;if(t.drag){i.style.touchAction="pan-y",i.style.cursor="grab",i.addEventListener("pointerdown",se=>{we=1,Le=se.clientX,Ce=A,i.setPointerCapture(se.pointerId),i.style.cursor="grabbing"}),i.addEventListener("pointermove",se=>{we&&(A=Ce+(se.clientX-Le)*.008,ce())});for(let se of["pointerup","pointercancel"])i.addEventListener(se,()=>{we=0,i.style.cursor="grab"})}i.addEventListener("webglcontextlost",se=>{se.preventDefault(),w=!0,Y(),i.style.opacity=0,n.classList.remove("scene-on")}),i.addEventListener("webglcontextrestored",()=>{w=!1,I=!1,y=!0,V()}),r.addEventListener("change",()=>{f=0,ce()}),addEventListener("scroll",()=>{!x||!d||(r.matches?t.scrollWhenReduced&&ce():V())},{passive:!0});for(let se of["input","change","click","pointerdown","keydown"])addEventListener(se,()=>{x&&d&&!r.matches&&V(2500)},{passive:!0,capture:!0});return new ResizeObserver(()=>d&&le()).observe(n),new IntersectionObserver(se=>{x=se[se.length-1].isIntersecting&&!document.hidden,x?(ie(),d&&(r.matches?Ie():V(300))):Y()},{rootMargin:"80px"}).observe(n),document.addEventListener("visibilitychange",()=>{let se=n.getBoundingClientRect();x=!document.hidden&&se.bottom>-80&&se.top<innerHeight+80,x?d&&!r.matches?V(300):Ie():Y()}),{state:a,invalidate:ce,get stats(){return o},setDrag:se=>{A=se,ce()}}}var rh="data:image/webp;base64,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pQLOJCgZq14pDpwc74bXNxKDLqksOkkab8aPzDBfRnwZvKpXtMkTIKiuic8sU1Oseh6cLOhoCthsoYf5xWLsUqYtWVSHiyhnjhBBiG2vvQsnXnqzuKmQXhS7tqcuQxvDaLznIWMW+FtC927pbssaHnTxA0U3AUialau60o83ucN1L2lTXQ3d71WhmFML25jIk3dV/riPXedh8vF0sq5x+AoG0PH3sA5glDbiiMRB46v4QqooH4voP4rL/EE147Ytk43eSWlm/xqug3dKsnAgEZkzvqz6SXeQshcVoVbBj8x1owN7O8Vy+H42nwq+xUXd/F0cFZ1v3w22m6sawuapMGfXErOvIjaDcodq178okdsYiPrpcx+iyGYgORgL2t2MTCsOaQ0SeN28swTQaIPHih1ohiUcx25IZXrsAukZ7TVSrMKqaPRvmeqA/dE6E3Io6OToRGatpUeMZEofDzDY4xu427lJjpe1nLZpHpYvoOULSohMkAgcERYshB59B6OcdLEXiYoYp4bPRCR+yJ03nAxpBfRFNXOkh00kycox8Y494MigdP2KRScXbKKt82FWLEK4UCW0kOt6UrjSsYcUV/AA";var ah="data:image/webp;base64,UklGRkQwAQBXRUJQVlA4WAoAAAAQAAAAtAIAzwIAQUxQSBcnAQAB/yckSPD/eGtEpO7hD/s/RXLq/3u+qqo37gpJcA8uwd0P7u4E5+Du7u7uB3e34BJcQyCBuLvt7nRVvZ5/TE9PzyTZw+Er74j+TwD+z///5///8///T2wBxMg/qMQYY1DRWGOtEfmnkzgLAOKMXXSFfgmyrXMif9+J/M0h1gLovUT/S974+qO3f584/J1L9l1t822W7QoAYq38Tff3plgLoMMBD/04cgLzTpnLyYMfu3T7tg6AWCN/uwmW6A/zN4U4B6D7nncPYXkIMQbVGEIgA0k2/fj1cwctCgDOyd9tW2/7N4VYA/RcZe9flAw+xMi8UTWGNGX51Kf2XaEzINb8nfZ3pRgLJNtd/l0TGUNQFqsaQogkZ3xy544JACt/oxnz94O1ADof/XkTqUFZaw2BZOnLi1c0gJO/zf5+NA7otfppf5L0QVmXMaRKzh10ZDuI+SeOGAtgg9t+bCQ1KOtYQyT53n5tYOWfNuIEsGs8OoPUEFn/wZOvbQSb/KNGHOA2uOSLRjINyvnTe845DHDyjxlrgbaHvTiXZFDOx4F8ZBvA/jNGDND71C9IhqicvzWy8f5WcP+AEWewyVVDyOiV87968r5ecP9wEWuAhlMjGYNywaieP64Ca/7BYhMBOu72DoNXLkA9R24KOPlnilgLmG1uGk5G5YI1cN4jK8LJP0yMtdYKgHXOeo6kBuWCNir/3Baw/yQxCTIX3ea6qWQMygWyZ+O93dFg/hki1jqg57ar7nn9i2OVTFPlgjoqv1kHsP/4EGMEAHrt/Q3nsjwq61lDeYxRtT6onmPOXxzG/JPDJgkAdDrowjuGkimjD8p61uCZM/o0xDogIzlyIOD+fpIWhBgjxjrrnHXOWZEFiVhnAbTZ+NbnPiDJGKjK+g6RnPbVoA+ffH3YqHFTIkn6ELVmjCWG63vA/u3UMhRrrUWBYq0Vme9ErEX5pqde+nYjyRhCVNa1aoikfnHsgHYA0GuJFdbc49Q7P55BkhpibZSMkd/uDGf/XurQZ+EnzgkAuL6rLN1jlSuuv/ysgw989OWzt++UoFycszL/mCSxAGyvvc9+YzZJhhBY5xp9JNn02HpdADHGGmR3WvGElwaPJhl8rEGmZ9NAwMrfSa27LtTEOucEaLvs5lucOnhe87wZJVbWcd8/etxWG/ZoAGCMzB/WAUCXzW76fCJJeu+VdR2UGiIZJ35y3LIAEisiEGOsTRILQOwie940kqTX2tCT9wyA2L9tXCupauEtxlqD8g7bXvHOJFYO5dGHwOzvXr1/76UBiDN1JsYK0GHH4+/73JOMISjrXWOMJCe8sccqDhArqFKsRfkSR1/wCxm0JozKpkscjPxN06EbqpeFkrGJAECnzY969oMfG0mG4KOWM6fG4H0kGUe/uXk7AaytI5MIgC2f+6VEkj4q50MNkZx43Y5LtwJgDYoVsQ7AYteNoYaakF757OoQ8/eMSAELYbEOQOtlNj3ojhGRJDX1kYVr8Gkk03FPH7IU4EydWAsky+/9aCOpPg3K+VFDJH88bRkAklhBLY1LgMWfmkevNaEGli5tC/O3zEJfrLUCoNuah78xluUxhKCstcZAkuNuXwWwUjOxBsBS+748ndQQlPOnBpIv7NsVMNYIam8ssPUHZKgJGch3F4c1/1sRmyQCAD0Pfe73ySSD95H1q8GTE+9cFdbVxjgAyWZvjCLpA+fXkJJz3t27AXCCehWLjqfNYIg1oQb++S/Ayf9IRIx1BkCHpQYc//xkkgw+su5jSs44yMBJccYB7fZ65NeUDD5yPtXoyWn3Lm8gzqCOxQlWe48MNSE95z2wGKz5X4eIsdagXFbf87oPx5BkDEGV86V68rnNAVuMsQB6HPw+SYaonE81kvzqggEAjKDOxSI5ZixDrAkj+fuhgJX/WYixibMo79BlzX+/NHiSkowhKOdnDZxzZTskBZgEMP0v/oX0PnL+DWTzOwd2A6zB/GgEK71E+ppQPfWhVWDM/yJEjBWUd1pq0z0eGz+9mSRD6qNyvvfkJ/2RmHzGWmDRwwfNI4Pn/KvBs3TvCgZILOZTcZBDJjLVWpAhcPqZDu5/CSLWWisA4JZY48TrHvhkFDNDCKpcMGrg6O0Bm8MYAIudM4RkiMr5NXol+fkOBmIF87E1WOMjMsRaUAP5aDcY+78AsdZYa1Buu3RZ4/yvRk5iefBBVblADWy6vi8SKTOJBVba+4YRZAjK+TakJMe/cnJnGIP5PUGH88eQXmtAasqf9xE4+VtPrLVOUG67b3zkaZe+Om1aM0n6NPWRC+JIDtkQxopxAJa+fA5JHzjfxhDIkf/Zo6sATjD/W6D3ZeOosRZkIF9dCZC/cVyH+UmstQblrdZZd5mN7n/xG1aMISoX3Jpy0mEJACx11MMTSI2R86mGQJLfXLA4AFjBAlEssMKzkTHWglE55XID9zdOm/nHOgGAbvve+e6lH0+dNnomyeCDD6rKBX0k395ssa1eG0UyKOfTmAaSOvyRXbsDiRUsOMWhYdePyFALMpB3tkZi/pYxgvlVxDog2eKmex4dx8reB+XCMkb6uYH0PnL+jMGTnPLxHdt3AOAMFrAWaD1wOL3WgtHz/f6A/RumVZv5RIwFgOWOfoXlMYQQVKNyoaqBZIicH1VjIMkRNx2xDgCIFSx4xQiW+ZKMtSA9J1zaB1b+dnECtGsF17q+JDFA6777PzeGDN4H5UJbOT9q8IFk+tvj/14SgHFWsKB26Hb6LDZrLRjJXzeDkb9bytt3hXX1JFaAFc/8dQ5J75ULXlWtn/pXDZ4k57575ZZtASTOChbkBthvCjXUgjHlnDOstX/D1LkxQLt9n5pOUkPkAlVjKCfJEEJUXdBo8EqSc74+e5+tHACxBgt847DmU83UUAMykjcA5m8t64BFL/yRpI/KBaiGGH1gZjprTjPLQ+rjAkN96iMZZo59dNeVuwGAM4KFowHWeTwyxBowpnxoEyR/V4lxFljymolk8JELTlUNkeUjPnx/0K1Hr9e73xoDT3/g1+kk6eOCIQSS+tsj23fvAADOOcHC0xpgv1/JUAMyMh6CRP52MtZaCwBrXT6GDEG5gFQNIbD8lzGTnj5gSeTuuO4R5z41jWSIOn9piCTffeLhfbsCgFgrWMiKteh2+lhqrAFTnbwbYP9OMi5xKE/WPenlKaRXLhhj8D6SZPOY4Vdt3HvJZQBYa50zIsY5BwCy/K5vKhn8fBRSkun7O7cFAGdFsHC2wFJ3kakWR2XpUsD9XSTWAcASm2+6/YXfB5I+csEYPUmWZnz8we1rdmiLcuMMchubNBhA/vXiX2TQ+UNDIEuvDexvAGudwULcJMC+wxhDcYzky6vD/B1krADotN25D/zFzBCU872qhqAk53z9xtE7boBMY40xggLFWAB9D32fDPUXQyT51S07AoAVESzkrcVij5MxFkb1nHIA3N89YhNAOu397JBGkiF4Hznfx+BLkSTVDz1nle6tAVjnjAhqaizQ/jilr7PoSc59a79ugHEGLUMLbPMG6QsjA0vbI/lbJHEFiVgBlj7klckkNU0jlfO1avTee5LUKTOHXb/HGm0BSOKsoB6NE+w+mb6eYkqO+Pb2FQ2QOEGL0Ri4w0YwxsIYOGErOPkbpG2rIsRaAMkap4wjqSEq519VjSEEZfaMr1+4ep+1NuwFANaIoH7FYfXvGbROYiA57KwlDQAraFGKFaz+JBmCFsTAeYcD5m8PgwJNIkDrPud9O5lMg3L+1ZCmgZk6d+aQ++4fuNnK3R3KnTWCenfo9zE11IH6lPSfntgPMNagBergLppIxlAQo/qr2yL5uyOnrSAWaLX+Nb/MIekj50dVjcGHECJJzpr67ZMvnLXLkl1aI9MkzjqD+dKh1RVN9LWKgeRvV2zQACRG0DK1wBIn/UCGgqiBb/SCk783rKuQCACxBuhx/OspyRiUda2qMZQz5y+PnH/Yxmu3QbYtF8F8bIHtvqHG4jQEknNePm8RANag5SoGaHfwUPqCqJ7fbgKYvzWSSgBMAqDzIb+R0UdlPcfgfWTFxmmjh79+w46bbbl+b2Q666wRwQJQHHrc5ZnGYjREMvx2bv8EcAYtXLGCvoOYhmLIwFkPdYb9OyOnWAe02ejhqaT3ynqOwbN8+vSRn9x39GXnLd+5Q1tBpk0SawULUgds8g3pY1UaQqQfcsmmrQFJDFrA0oBuT5FpLIaBfL83zN8fxgDo9u+3ldTAetZAkiO/ePq4/dZfbxlUFltuBAteY9D54hFkDFErxaAk+fYuPQFYI2ghW9ijfiJjMVTPd3si+XvD2ATosee1v5MxKOs4pp7UIU9csEwXQbl1zlkjIliQW2Dx04aRpC8PPpCc+ug+G7QHnBG0oEXQ++CPmBZDBn66KJK/MYwDsMjZ45T0XlnH0ZOc+vKO7QDAJIm1BgtHSYBFTnzhr1msOOaN/foBgDNoYUsC9PuMqRZDz6+Wh5O/J8QaoO/6h/xKxhBZvxqCkiMeOW4dAMYaESxUjQHQd7Mz73/p6UEfvHzcMgDEWkELXBy6vUiGYhg4ci/Amr8fbAOAZa79azrplXWsXkn96qTFARgrWBiLtQDg0L5DAlgraLEbtPn3TPpiGNh0c1vAOflbwTqgy3aPTicZAutWg/eRzd8+s6sDbGIFC21jEysGEGcELXkDrPMZfTGM5OAzlwDEmb8LjAWw0dVfkIxRlbVX1RBCUJKMb+9gAViDhb6Uo6UvDl3fZQyFUCM54qrtOgLG/A1gnAXc9o/NJH1Q1qGGNDJ7/It3HbxWG4i1+PvYotPZZKpFkDElm366f3XA2f/yxAJY8ZiPlSwFZR0GH0lOnvbza2cctWc3AQAn+FvZAPsNo8ZCyOhJTjutD2DNf2/GGqDrPg/PIumVNVfVoCR/vHuftQa0Q7lYawV/NxuHxR9vYiiG1BDIoRevBFjz35lJACx+zVCSPrLm0QeSbPrPiRv2AgBx1lnB39QWstkXTLUYkhrI8c+tBTjz35dxQN/t7hxNRh9Zaw2e5MzJEz7eFQBsYq3gb21j0ep2Bi2KDIEcc+JSgJX/rowBFrvoD5IxKGusMZCc8uqRG6/Z30CsFfwNLha4M9BrUaR6ctwFiwBG/nuyDljtlhFk8Moaa0iVnPPhCcu1AgBj8be5ODlyHkMsjNSU/Om+lQHn5L8i64Blrmwm08AaawyRbP7pqiUNIIm1VvA3ulis8QoZiyOjJ3/bsQ8g5r8esQKsettEMkTWVmMkyR/u3L4NAGsEf7uLgTlkPL0WR8ZADrlkm1Yw8l+NSQDzr8cnkoE1Dl7JOb9dulFPQJzB3/TGYJ2fyVADUiPZ+P7agGvpSQ2MBTrv+3Yk08iaqvfk7BFX9mkDwDnB3/fSgG6XTqevBTUGZemaRWClZSY2UyC23IhUIVaAvid/RmqIrKFqDCR/PGPzxQFYK/ib3wIbfEINNSCpkfx1O8C2vIxLBJnSWlAxcTaHA8xad/1FhsAaBu+jkuOu2rkXACuC/wFKgk43kKWgNSAZOPea1nAtK7EOQLLWRhvvfcc9z//xxl333H/KRot2bQ3AWhEBjEPrg95uIn1gDUMgqfOGXb00gMQZ/K/QAbuNJzVErQGD8p3esC0lMdYKgF67Xfhyyvy/DX7z1C2XRrmxwBZvkgyRhccQSP727ml7bdMbsNbgf4nGYOX7vktJhqiFUSN/2ABWWkDGOgMAfU95/7dAagze+xCD994Hkpw74uOberTrAKxw/1z6wMLVe5KNr+3apx0AWMH/HA3QY+0bf5tD0oeiyMDp+8CYlo5xAGTpk+59fh7JmHpVZU4NwXslOXnE2OvOm056Fq3BKznmpVNWEkCSxBn8L9JYAG2Xu3T0XDKNWhADS9e3g23JiBWgx1p7PDuBJGOIykI1hsjMoCxWQyA59+MzlwUAawT/uxRrAKy41dm/kIwhahGMgS8vDttSEZcAWO6OPyZH0vugrKmqeq8sNnqS/sEdV+kEOGfwP08xFkDfU15vIhl9LICa8te1kLRExDgBeu737ByS0UfOt9F7cuJnD68NAM7if6TWJUDr9Y95aAJJH6sjU47dFk5aGGINgNYH3/A9yRBVOZ9qCCT5+3lrADDWCv6XaiwArLb3eaNIDbEqBs7YH8a2JEwCoM3aZ31O0gdl9TGEEGIdxFTJ8ONd+/QFrDX4H6yxFsASB3xCMo3VMGrzOYBrMVgHtF73jjFNZCgF5tcYvA+emcEH77UG0ZPNb586oBWAxAr+V2tdArj9XpxIeq2CkXx5bVhpCYgFsMS/32wkGYKyssYQAivO/HzwV1+PYWYMUYuIkeSIR3YAAGsN/rdrLIBVLviDjJqPqpx0AMQu7MQ5INnpxZGkBmXl6FPP8sbRn710z4GbbtW/S7du3ZbaZJ9/n/LoKJIhDVWE1JPh6wMXB6wzgv8FWwcsc+VYxpCP9Gw+A3CyMBNrgF77fK2k98pMjT54kpz118tnHta/rRNU2+2gx0eRDD5Wip7kr+dtlADWCf5nbBNgqacDveZjIB9bFlYWGFJvYi3QeqvbfyQ1RJJUDSGyfParl5+0cV9k23IREWOttQbAUvvc/hNJhsxI/nrjkd0BWIP/LRsH7PkVGTQXNXLcoYBdUNS3OAeg1zk/zCNDJKnBe5bP+e7y7bZcrRUAOOeMoHqxFkDv7a8bGpmpw49aBIAz+B+0seh27gzGmIsM1GsSJLJAaNcRUj9WgF5b3DKVpA9k9J4kp077/a5DlkgAQJLEGRRvnAPQZqujz3jq01uP2qsTkCQG/5uWBFjrLTLmY/R8ujeMzH+CNVeHqRNrgXb73fwjyRhiDIEk537z7KHrrNsdAKy1VlBzYw1yWoP/YYsFDhzFVHNRA38+DrDzHdDaoT6NA+y235GM3ntPkn7kbbv07y4A4JwR1K1Y55y1zgr+x20s1vuLjLnIQD7RHm7+q1NxwIqHfKIMpdRHklN/fPbszdsAgEmsNfhnoiRY9OJGljQXg+eTXWEXAmINsNTNM8hYiiT5y+tHDugAAMZaEfyT0QAH/knGmIcMHLwanFnA2QTA4ueMYtqsJGcPu+Vfi7QG4JwV/PPRWCx27hgy5KLn6N0BuwATa4EuuzwwguXThw06s2c7AJJYwT8lLbDk/WPpQx56lq7vCrfAMgBWOOZzlg+965j1FwUAY0XwT0pjgeXfIBm0EgM5eBUYs2ASdDngnomkn/Xd7Tv2AQDnRPDPS7HocNJ7njFWoqacuBfgFkQGm/5J+iF37NqrDQCXWIN/alrAHPiLZ9AKpCefWBRuwSPS5pWRX96xVTcAsNbgH51iBW32/pMMlRgjf94IsLKAAZJ+fboBcFbwT1BrsPI1Y5lqBTJw5tUdIFYWMOXWGfxT1Dhgna8YvVZgID86IIExCxhjRPBPUmPR+s5ARs1iDORTGwBiZUHyD1Qj2OWN6WSqGWQInPHyLg6SmH8wQQzMco9OpUbNoHqSj66ZAM4a+acSxAqwzgvNZAzKco3knJeO6wcARv6hBMA4uAHvziMZy0hGkn/ccsRmHQAn/1QCrKBt/6Neb6QPQUlSfSBZeneXBCL/WIJYANhpGkmGEKNSY1By3oNbtoaTfyoBMNZhnRsuemIGSWqIwXtfCpzz9pL4Z7M4AFj+4h9GTQiMzFZ+f1APkX8wAdZaATossfJuh+1xyBW33v7xV4ObRvw+8Qz8s6ncOOTs1r3b6kv26tUL/4QWY13iEmcN/pEtRsQaY+SfVf/n///z///5///8/3/+/z///98wxUiW/JPKGRgnYsUaUw9G/rFjBYA4ASDWQpYCrMDAAoA4a6U4MTD2nzo5jQWwxX/GPr4PzLqy9wsrwBhkWmuNFCBAZ2SKVCPGWoEYU5CUG2ut2HIpRMqNNZL9DwS3VTfjsNdzizqg845vzCHJz35o/nIOPzUNWOzxT89Y1AKA2KpEet4/9OurnVgnkDymwQGAGAs4J8ZalyRJ4mx5kiQJqnaJs0nirDNinTHWukSQLUYgYlxSbipJhpH/3VlsxdNg5Amegn4XT1TSKydz/A9kiduh02ckm9699aobjgFcPmtbyfkk0zWNoHVH5BQAnZbdZL0E6NsbMCiwQ7fOXbsustm/73nsoRM23XrTDshpUTHp1KVrj6XWWLyDJJ2cQ0XnrHXWWmMNYFF/xlW21loR+d+NwQbfjb+ms3sp3n/IcFJD1HmnL/nJxufFNOjgDZ5iGiIzH1geRnIYAHhSm/hUB/TZ/823lhabZdHtuJs/mUBeusx9v/901eZYYv21tzzgzMuO32rdAQMGrHvcpRde/8HgzwZ/+SsrD7r+zC3X3fvwfw3YoA9W2qBvl/XW2umylz75/MvvxpVGfPDsK5++9OLTd11y8cUXH9QLeY1F71aQOhJjUaQ1xkjdibWmKrHyNxsMVp09uguOYyPplfS8HIdO/amZSnIGlaQG733kuJMgicmy2GvQu180Rh3bOTnmT5KHIskQ9PqYJH1Mx5DknC9HTJ8ylyTnTps6beo05gzBB+9DiCTnTiObp80Y/sX4GX8NmT6lxGxllcNeOOawA+//5L33vnhhNdjDhj/TSqRexAkgKx1+1MDjjz7yuGMHHrTrXjsu06VbAgAidSVJAgBOssRYY4wDxIoplywRiAAQa6w1/82IkYWUOLz9XvfdhsQYI8nAH5e9hRUjI3Om5AUdAFtm5CjPzOYXfiZDKfy6MgSAkS6fsJT6SCV9CCkzo089M32apj6Us6KG1JMxKMuVJDX1PoQQNXrvg/c+LQ/MO+mBZ8m4NVxdiDhBsuwJb81jTqXOmzbry+OWW6xfGwDGWlMfYoD2ux6xKoyzzllnkdluc1QU56y1zhgrxlknKLfWOmtdprXOOeucM0bmPxHrnFn4iEiWsRaAtc7KwsdizR/Sb0lSSVL50+dUjVpGZe4Y+d6O/QADiP2JzSEoy2NUep4MC8Dae1lipkaS1BBVVUlqJgtWVapqDFFjUFUWqyHEGEMmyehLeyKpnVgASI54eTLJGCpGVWZOHT7srSXgAMDUg0HDPpd9QM48LkH24it27N13h7d55TLdOnfvs9iibVG5Fcr7L738yj1RvBVrZD4RsYJsscaWmwWLFCTGWoPcrZdqj3KRhYzBGhMYGeJPP1FJps1kYOGRpb8uBwys/JuRmSGSVPUblVnskKZcKKpPNYZ9aicOkE6LH/kRSR+U+VU1BpJ8t40su+OBSyKxUisjK3xBMqbkxyccedph5z3/yV/jhgz7s0TlmKG//f7XiD9/fO7hdz54960vPx/0w6D/vPHG5+NHj50wbNCg9557b9CLlxx71/Vn7LHLBXc+d+VhZ5620cp9BACsM3VmjE0SJwAS2+fQx69aCpVlPjLWiOQQYxOxBYh1BgBM27YWgKD/bpd8POr1G26659QGg4WroO/v9Ex1wu4fMJKMIQbWMETykQ5ixOCm6DMyozauAgOIvMqwcCCpnLg6bG2ME3RY//kZc8jgI4uNIaT84Mm5ypkHAs7UyGJHllKvjJH51Wtg/Sqz47wZL97yzK6LCWBNXYi1zhljkdm2+7rXf/7lOJJjn9hsxXOvOOnUM3rBzDcCwBhnrTHGOmsAJABgjAAi1llrnTUAFllpl8tf/eGPA2HgcCMrf/jGSU4WJg6nMCXJUonKetTo+VJr45zt9BtjDnruIxYQ8z7jQiIMm8eRi8DUQKwBWu/7IUnGoKxlJMnAedeuDVgjtdklpizXEGKIMYQYQ4xKMoYQY4yh6hijxpBbGbKZ/eeTO/QBYG3tKndbaq9rTjn+rW8aSTKGQDaOZfnrnYyZL8RadF2zJ3L3Wvf0l08TQdXL7HTvr9NYfh4sHM6nDzHEEEhO7AWzEDFY8d8TqSQ1sl5TXg/A4CWGPIF3wgAWu/qoC4f0+bF8EA7FWwMsd9mPZAyqrHUISio5ddC/ACM1uYQ+Y8GoGnyIZPOfNy1jASe1MdL16fvOPmqjrR77fWTKzBCjktRAhqi+mQ9ZK/MDgPV/mjzkw7ceOW+7tZZbc5/Db/pi2DRyZC+YLdZuZUzS8+CHDtrkgDtueHt0iWQMMdVTYWFxHSOzYwgHL1TgcKh6lrF+A19ab9lOeDJf5OjeEBisOFfjwoEh6C5iC7MOdqObZpLRK+tWU7LpomVbQWpxBcMCJFNjGslZH126BGpscTJJxkiSJR98UFbWyHlzqSlPgKs/g/433DmG2epnpcwshanrode3TT+++8HgcSQjy9WHqKTnbbCQ5COGCoy8G3Yh4rDHPNWyug6cO/ntRyPzRx4DC4NlJsaFhTJdBqYgI8DGz5IMUVnX6skJry0DW4M76Bc0JDUGkqNPamWkBoLFJ0QfIhliVFYd+fZjjBpnHQxbb5LgHpJRQwg+kqSGEKJqjMdj8d+ZqUGpIYSozAx8AsZi9amMlQIfEpGFhsXa0xlZ/0FJar6of/WFAM7czHQhQfrlCzIJ8K8bZjEG5XwYIge1hynuCYYFEEmNnjwLDVKcw7WMLF45eRSVgX92F1NvaPtubFJWVmW254vo9h3TEKKy6sDzYR1O1sDKke+7hYeRTl/Qc37UGFLm9zwbFoCVpYZQFxalxYsRYOlnI5kq589Y4tNtRAp7iH7BRDLEGZsBpigx9lMNNaioId0brs4MFh/HyCI9PzDLTGJkkRq5K5yR/zDN9VbDQgTX0HPB6HmUlMFi/bkLDb9aIQ4dTx/LGJTzr+cLHYwpBq2+YVhgUTn7mjawBTn8a07QmqiSpOfdYuvMYhsGFho5bpEdqFqMxvXg0Pk7hhyB18BiIWlkmUbVBUTgg5AyGLzDsHCIPAGuugYsMogMnL89n4ArxGCdyAV5VD7XHqYQceZ+pqzDyJGLwdSX4EnGokb22I6xmMhJy6IBh8fAysqZ68EsLCzuZeAC426YDIuj6RcOgZcUkGC1b1iKnN9TngZbhMMxjAsyxhJfbTC2CIOefzDUg8awHmxdCZaYRS3G8xOzNwMLDfysM4x9j/kmLbfQsFh7VtQFhecRsBnScRDDwuKKqsRg83H0nP+jjl9UTCEnMizQqCnvNlYK2bE5anWaL4YYSc8z68xiR1UWm/J52a8w/ak3xA5izBE5pC8WkmLxID1JaizOxzq6AqbMYE3WVEMI3qdeFwTK7WHyicXFcxi4IAzhGCSFnL6gowZeCVuAuI8YWbUybwzMjPzYop7F4AmGMtWqPM/GjoxahDbrF50hJl/gTTALCYP+42Msq1pjpUj6EINqHUR+41BusYfXYlRj8CEyO2qttA4iP20lkkssriYDF4iebyXOmQIeXuCRnifCFGDe16oiP7ljLrUCOeH1cw9/iJHpGjB1ZLHKNMYyVhd4Ii5gYPUaAvlgYtH5jyougF1IWOxLz/J0LDWHcspUahY/mczsEILW6ussh6MZi9DI7J+++PKtN59/M1JrEQLJEEIM2bEYrwNhkdcYuZYhcgEZuTcAI1VYvL4QCHH6arBVGVzFkE/p+RwGM2TEOPSQFQGczxB4GlwdOZxKz2KV09bGs5pqVZHkW4f2hkW7v3J5Xg5ZaOyhZWm4+G76HGSpxMzA6zr1P+utL98aPcuTZJqmsQ4M1ossMJJzpn3+n4fOHLBIl65tWrvWhzRRiwtkaI6sdUy5ST4H3MGgJBmDLgB05A7bLo9qLd7VCiFNdQFFz2eMler6T9GYJ6aqnHj4GyQDyWYeD7PpRtfNixr4GozUjUj7DwsL/MjgWFJTzacce/Ta7QEIOo2lVoo6Z33YhcbxDKRqvHYiNVfFwJsBwFhp33PA1R98MpckvdZM0GU4tTpOvXTRLg7ZIg5LzmTM0CL465WbrrDVwIFHHXLEzY/dcvlDH/xFrU5T3iJGKhjr0PY+pqreB8/aax2QjHHy0R1F8ojBHUw1+hACq9Wg1Wjw3sf5I8a5G8BWIxbX0eeIzNRmnf7KBGrg81htUPQkGflHd5i6sdgsjVrYC7D2rN/nMn/kXYsDSAwsdkuZ0/MmGFlYyCP0JJv+DCw06vjesMYKKm5x9T0vjiRjYV/ZDMB+ylhN4CfrAIBYa6XcymqNqhnUfKoa9dZOqHbPmGpVkXe3sQZ5V36Xnsry8V9NpxanwStjCEG1RpGBc/rB5IGYdl8ye/DVdzdSc1SrgfN14HuJVAOHrZtVK0QOu/BLBiV5571zGPkwDhhHMijJ2LQTXB2dS88iVWMzH4UT9Njy1mbVSup5EFpbAWDxb2qlwFc7G4OFpJFXGBj42g5NqkV43mgdAAhEjHMWgFv8+NGMRf3QqkLyZXUpr0JrEeS0WF9jVom5A8nAE6S1MdaVW+dcg12b1Qfe7lDZunX2P3gMPSNHXHXgjjsv1uU9+qLUR1LnsDx6rQlVZ+8Cg/wGS9466tP9Bt68Q1fgXoYKyon3/MWYgwwTX7n5lgOeZZwvyHRlmOq2nccKnq8vjheYcuoN/5nQxMjfdnk6MDDb8w7YuhHzCkMRPpDkAbCwAG5iDqa8TiwypeuTjFkap64Fi4XHCwxUjvuFymJOQFJWUVxiDbDuWGohyrG9IBnui+o8j7cJcltcQU8y8LrVRzFWUHLWpGn0+oQY5DWyyHujmqoI/KUPVlsXUmYMXqLSM4a5AwCg8+U+sGBV8q3bd1504B1vfDeVDFqTyFFtRKqAAB0cytuY43ME3oMt5jAGLdPYdN1WvQHgCob5ZUB1Cf5Nz8zI7xfHEU2ez3Zt+zSDKr8YT42sGHXiijB1Ilh6DrW6GMjpf3xwvACASWz3H6iVPN9qI5JhsXKTakbgObBYiLzIwCpTzXd8FeViGrCX+kIiv3HItp9Vl/JeuHxw3zKS9Nx90d9jqUJIb1h/6UdIHoV8ELRb5mfGXGm8B0v/8WsrAcSh4eQZGiOj8g5g5xNu+JWFRzY+uQ+y26yz92tkrAXJzeGqgTGAtdaKk6syNCgDX+94SpNndjNvBrDO8ac920jN0hgqqqrGoLVRTlwEUo3DXSzFGGMIOqs/DplLz6OW/IRRSTaFqMwZeChsnVjZTFm9km8cuv6iqOxwLH2e99ohS0znVxnLAl/rbM3C5IUMjRWUY5syNGYMLAAQ02kSU19V1MivsgRdhlGr8TyzKvs9Q1AqR4xhZGgmqSk/RadrpvGHbURQ/ZAqyGnvDWe6Fow1GPAxqWTk3FM7bftmM8lQlOeQTQDrrFjnALTa7lf6WgQ+DWOqAUQAQAzeLIvMnPdZY+TYy76iaspJS2Kd5yeSTL1PM5XVRq+1GdWliId9YPawHV+kKjl5LCOLjPqGkXrBHQxVRf65f2sAzlawcpTmiBy9JGwW2g9iIBl11ppwWIjaQRm5o2Zkeh5VCIzs9wuLjPwuyTDSv4nVagy7IKmizW8aWVFf3upHRio/br/mr2TYCAbVGlljtmqlwOe3/phk0L3RAHNIE0tKKr/ecINHSqT3gQUH/rEUEifIFOsMVhnPWAONvKu9kaqyBR2GMNJz7seTqIwkH+vS9WMq+dPqixwylVXq4Lfe/HLoN4PeHzJ16tTJf3wVqFqT6UsWcTWnDBv25+/3HH7E1j2P+bGMDMzUajisLaQuLPpP1liNxnRXJIk1qGxxDEOeuStVMDKQUUkGPm+sLDwE3cZTc2hZZowT/6LS89hiYND/hKe8aq7422zllzbDYfOo1UT9rbuYXBYDmtn04TQqPX/cf+O7oyr9OxudNIvN+ld7I1VZ7MDKMaRhcM/2DzEl1xWs8hyHnjidqhoeeFDJoCxcQ/ovJMgtCbaYSV8c6flqYgsyWGQ4o3L8TriXXqmvXnzEuT9Qde6tssdQcvxt1zx70TWnHn39XZdeePGlexlAOjug64AB66zey+32fCO1ODJsBFuNQb9zNuzVq283ZHYbysgYWXRpHbH1IQ/SsypOX9845DZYeoLGCgzcoQJkMANJatwEFgvT9j8w5qCvEMlrL2aqMe4LV4TBcj/dfnaJSnpPxkiy9M4U1XNgARis+xuric28BA65jWzC8ZvtOJWqfK/zDY1UMl55wygyBl4NgwLbfdnkGX3wnuUfdJNn6X9rh6VH8ecepwZPMpIxsJaeF8CiWosdJlFrwJTnIilGpPXPDPriKjh8Rgh8dwccRVKVY254KTD8ujJgkNc4KxBrkWlg1/5CQ3FRd64up3HWiuk+nMriAy+EqweD41Ov1cXG7VGFGHmCPs9lkiHSZzKVZOT3rbFQNXiAvoLO2/8WhrLIGc+3OpFp5JhlYIuwsvxMRpLKH35kJJWkRu/XKjPYagqV2TEE70NQ/tHVSD6Hq97selEzGfgETqGmJMMEMo2Rv/WVQuA2Ge9ZPvTF53+fzrc7NXzJU7Hkt7yu4+mMLI+pspaejzRYqQoOq4xRrUH00zaGKcbgC/Ih4GpSA4/ATjNjcyCpJEt8Da0S41ySOJeUCyBGAGOttUaSBtzItDgN2xZhEmuMMQBgsEpzEZrn49ZG6gDt/2JkdZy8gth8SHBKvidhyhwOpjLjLJiFisXODFnKUQf9ppGqbD7z47P+9bP6yGG9YYqAxXEkGUOcMy/lpMnUEEm+2dEIAPcZm0J2ZPbU1zeEQW6RTkN/epNURj57L2NkdiRTPgIrBYht/xI56bPv3jy+K9B9o0v5jPvXa71xCTfH7oyaUePAl1oZgwIT7MFQA3r+2MlIQR+T7217O2Nk5Hd3zmNkpgYNfNFYEdQyMRfRF0c/AKa63Fb6TM6lmhErMZZ2haudlXWaWb3q1MNgUKXFxjOpFZSjukIAMa0GMZAM/GvxhYygx/caMshIKmNUvrBKE0ukBr6EBIWKSQ4e7gMz46H9f1eyNOO2njAA0OpL5vz5hcfvOWmjLVdsBUE17b8hA7Mjs5UsuxsOhbY+5bnTl+ncszXgHIBbnrBoZdB/v5O22ClG1qGGyYvBoEiRrj9pqAF92EJsERbLjaGyiaokmZLKnIEPwqG2CY6rzSq1EaD3xDyqrDrlzUjqAEczVhf4CAyqW2q0xgpU7gYLWDkpRiXp9QYxWLgmuJpppTRSGWfzmz+YaiSj/tQLrpDyNutveNS9F1zzyp3bAe12OeeoNbsCBgAE/Y87/PRzjxx4zMAjD+8uyBSDai22m5cyM6TMn/Ixa4sBBAAkMYBxFg5GYLETL944sh5TngGHYhP8m74mfASFOGw2l6qMzA7KfI/UzOEmpoUFvpcIatq181lU5tRpoZqoP/WD1MrYhkEMRbxjUL2RG5gj8H4xMFhsIiPJyIlLwy5kHDYJMWZEUmMcdcBHJJVKkpFf9IEpRizyGmQaQZFibLmgasEiU6kZVUedtCxMMcZYIyLIKzCy9v59v2OsA8+nOjgpSEzPjxmpsSjGdAfYQvZLA6ksNvAS2NqItH6DoQa7wtZAsOjdl83UHJoO3GkCYz56Hii2VhZnaWD1ylnrwlSHZSZTc/zUCWKxPwMzbofFQlaMO4VaFvjFq6GJp2EWo7Ji4E8bwRQCiDHOOeusBcQ6ZwSVjcspKNxiW1UWxLmrwhZTtaDixrOptfN8ubUYFJ3gGAbWMPKnrsZUl+B8ehauun2tjOn5W3Eam1eCqckKp1zNlBUDP8I6c6jV6AUwNTLYcLbGAki/dgEQPM9QQWPjv+AEb2QowwCYhQ0g5mtGMvKLJT8h+fmtzO85Zx/jipnvHa5mKIgh7lMnFZM2j6lnzSOH9oBF4UbWKym//4ShIKY8E0kRVzAtTDm+KwSQ8gwRY0SMc0ZEANOAExlZdMpnGozUAJDOD2vI82L32xlZZeTg1qixlV3pWWDg2yjSyG30FZjycrTCznNUSUZ9rTUWwg770lN13lF38pffWX2JHxo4WSA9Sl+U5zF1ZbHaXNWaaRg/ABY1FLxN3r56KWpBgUO6GFONODxYg8g/WxtrkG0BQfVbzo1alIamHZCglgYdP6GvRP7ylFethpGHi62NwbEatADP22EKsNi+KWqFwBdaOfMyA0kG7ge7EBLpNoQpWZpOfXYwQ6iGcd5FPWBlgSNG3mYoSEPz5jB1ZHAuPWue8no41NLibnLImXNZFCPPhK1KWr9NX5iycQUA0qpt5y6tBSJwbZbbYNneqx8ycOlOXdo7s/hVM6gsOvBJY1G8CAyWm8yYZ7ZngYEvoTaCvpMZScZYReDzggLFuLfpc/y4CLaYqUoy6vgVYRZCsDhoJpVkoJJUrYbkT5sDsqAx6DmMsTpf5vkwrNQRuozVWLPA3/taW6Mb6FlL1QldIdWg53cMhZF64KLbPfTaL8MnTxv6yj2vvf78NyMmNDXObCbnTZ0y8vNBk0ll8aUNUAsABqvMy0dqAapTNoWthcXGykIDb4IpAAmO8CHHH8viYnqS9LwEFgtlwUZjNVJZHllZtYJnvKuTsWaB80cBcS7JqJNWg0X9WmyhylprKO0DhxptEmPUGjDyDjFV9RlaC+X0oSw0BmZHZeGq0xaFFGaxzZGwZokR+ZojiyzxbrgaiCQ3ayz7aSJjLs8TYIswWG4cY5Zquhbez4j8sZuYhRMcdg+psjwwnVohbwzcGgBEFihLjCyAWsavIVJHDpcy1CzwCljUVqTjF/Sspeq8DWHzWaw6T7VMCymPIcSoGoMPIUTNJFVVY1DWMPB2a1C4YPHVAOAapjmaJ2ohgR92FinOYrEJLItrHa9Rc0Sdu2YxYhq+Zshi4IUHBCVJ5XGwWEhLAx5hcySpnLDqBfQklX9+Sc2iD0+2PfY458TKAsNi9UnU6sojxy4PUz9iGr7I0CYtLoan24rUCA04l2lNGHgikmqWGstIMrJgDcr5M+rUlWCLy5Q19/yAMUcMLDRyxgowxTlsPE2VkUOw4Vzm4sjFYIqAxbU5SAaWK4f3EbOwgjGLfUJGjfr1Cuv+qZox/pccZPoO3wAaAFu+QJCewxiL0cCDxdWPxepTqCTjtFhY5PDOsKix2A6v0tcm5Q1wkstgyTEZ9FrM/FviTXCopUmw8mRSWf3cUhWMvLYWCY6hLztTdvOab1i/wnZTzUMtC7wZBgtvQdcrRpOl0jMvzWPROumdT747uz3KzQLAYJHhRUUdvzJM/ST4d/SscdBPYaVWFicxsraerySSz+JfDGTQ846hLkgCRy8mtiZIcJj6yCIaq9KJi8AUJRb3MmXQ4f2wv8Y8gd/3gBS0LfOqkmSMUwbALsRggEWvmU0qw4sjGcs05tKgLP/yknU23HxZyIKg++9FBX6M1lI/DrcyrRkvFIdai3lDQ40ixy8LU8X5DNTYfP0gxgWIxqnbw6CmBiv8HgPr0us1cEUZWXWORnrem+AoBub0fK2VFGPQbyS1Unbgm21FFmYQA2x2y1sM43YYTh+UBWoIMZKRnHgkEpnfLPpPKEo56pnTYepFpOF1+hpFHdkTUjt5LtZKIwfAVnEHPRe4GrgPLGprsXmMWh+BPyYiReFaBqrOWhdyJ32elM/BFAPBY/RVRJ2+ESwW8uKANnezebamJH2oLjP6GD1nrQJJrMxXCQ7SwNyqFRg5Zk1I3aDtB7VSz91hUXOLB9lUM123CoP/0HPadzHEBUmJ59kG1NhgsdGMZVoz5cSVYYsRWXy8KoO+ap28UM2tcCjWyh3V8S5YLPxtA5JHtJn866tpLF6VgX/u0gGwZn5y2MVHzZVTOWUNWNSrwbqzNNbG85nESj0cMYNaK25Q1ZP0nPy9cgGqKV9ogKndMlNjRtA8sVELoOcJcMVYDGQkAy9CK9zONE/Qg5AUhYu0GuUB0hIArGn7NUfdsGQy4LxfU4agRZRH8oMT1wBkvjqYPt/sadSMwC/gpG4SnEfPamPMpTqtPxzqULDpt6zZgCosnmRgtdocK8X5QAP5UlcxqLWYDo8xKKmRObX51qnUIl5pLYWIdHyTUZUz10QDrqLPoZy7BWxhmzHkUzauBtMigMHiWy4FGKDfW5GkL4gayMmD1oDMPwkOoWfOyD9+r6A6418w9WKBG6uLJDVWCnwLFnXpsMQ8ai3oeVBVj5fFCmmsQqn1pl6Z3tIGgtoLWt+lzB1Tz4fbvUNfXeTYJWGKcDiNXhn0TYi0ermKmRvDFWSw1GTGXIFPG0EL0QBwRhK75FWbHvTMVGpB1ODJ3/rCzEfH5yOjMjumcdZ6sPVh0fUu9TGPUlN+feGM5rnUrMijxNWJ3SNE1lJjukUVaPMtI3M2BebVGMewzpVMH10RMKjHHh3W8lT98cWmLJJfLIOHmFbHwINhCxD0+IaeDDxAHDp8nE91LyQFiXHPMc2nO8K2FGCsQbkDgLVfZSyIZGzmIUjmF7F4iJ5KUoOWVQ4km7eoE0Hv9zmSVU/tt97coKyoujdsfVjsprWJnLsiTB5BnxJzxqjMqdHz9mX/YKynyOkv7wyIQR1a7Pb5z4ycu8UhTapk5G8P/7galv9DYwGej0MKsPhXjGTkxKXhsOoExjycuRFcQXA4iT5P4FfdxbQYclrjEiw9WmNh9HovrMwncHiUKVVZpVfl93vtujrqU6TPz3yo13HfM1aKnHzrariJkZUDz4arl22UNdXIdWHzLdaUJ78y8qt2eCn6Okp1ymYJrEFdWuzO8uavppOM6jkQX75251AWqhzXC1Kd4CEG0vM+axxOYWDOyN+6whRlsORYxkqq07eCQUvU4sTmRtYw6qyNYOcTsfgPUzaTOuvqUzQrBnLup2ugbi2OHnt0t77rvFdBtXTwUt3atNtrij/pc8asyD1h6+UOhhrFKiz2Ui1LU0b96uCjJ1OzOGPauC3R9nfWsZI3wyWCetl4XqrMjlSOPf5VkowFNS4LU5WgxyQqNYY94Awe01yBb8FIUWLwioZKgZ+JkRbKerPoa8DAu2DmF2Oep597xGfkPbiTMYN8ePirK2543zbG1AfQev8nPxvHTA0a+Dy2feyDryPTR4ZViBzZAVIfDk/VKnDDfA7nMpDKL79hyu2xyeSYEThsg3U3bFj8NH4ymlonys8GdjQG9SroMpieMUYlOSFw+E/UECILCuuJrcpiHyoZOW5xGLT5g5on8vsGKQwOlzFH5HlwaJkKNh/DWANy9oow85GO6PsVeep6jBn+85N6fD9t3BzeA1cfYnceRTKNZSQjTznAk4zKnJFD29SLxZs1CvykCyTf+WXkjJkaX+qy3yxGUn2JYUcc//2PIwJ/mFgvgZ/0QD0LOgyiV5KMvGep6+jTwOID74apyuFhhrIHYAxWmcfcgW9bU5xgqZGqWcqmTWBaKLDYYAq1BsqdxM4veJpx+qcawsv7zaCSUSevhTVS0vvr6sRiuWGcNSeSpLLxyj8YZyp9CEr6WEGZLlcvxnxaG43pjnDIa/F0FhmmbXwLGUkl2XgSBswhGVm3Grgf2kg9mTbvssTnHmfQsDgeY2Atlek5HYzkc1hjsirJeeuVbRa0iv/AonjBHeorjVwE0lKBw06lqMUF3oZkPpHWb9GT/Otrzmwq08DX2lxNr5EHwNYF0Hqdo7b8t0ZSgz8R3zNSI6uOPAiuLgTtfq4Rx/eHzSMWgyrRj1VGUtn0/BVro+F9piEqtV5iqtfAor4vZ5jUeyA18sK7GLUm1MgLYau5iCkZ+KIRGGxV1fOwUpzFYYyaEfkOWjBIcDN9cZG/9RIzf6DLFwwaOHd6ZHkglV/Noyon9obUCQDzaAbnDTwvKpUFBp5WL9LwXa2mrVuNfF4W+M56L5CqJLV0oCx/0nInU1nPSobpq8LWj2DtjuvOip+9PDtODiQjax3CD8bkEtP2A3rS8xRYWOwSY67IG2BRQ9fqKgZSlZ5XwWDhLTWzWGYStTB6XgM3v3xOz/KgpCqbSCXJwDdEUJ8i/c4dx8gaRx5TJwbLTWCszaRVq8FgBion9AHeCYFk0DdgX+c8Vdazct6odPYJ9WTw75UXH09Pxjleo+fcedSaUJv3gc1jsd5sVSpnrJyxMyulw+cx8Cy4mmCdWVQlNZY2gF1oCerQmlcZitM4tT/M/GCw7CRGkpHlkXddysCgpHJMb0h9GKzLz5+lZsWiVHeCrQdxuIietQwc1gsml3T8NWPk+Vce+TG1jIeZLRoj61vjzAOX3GOjDqjzw31gVFKDjxz/F2ON4vTdYCuJdP2UkfT8sgsEIivMoZIalKURTYy8sDZWDmzWyBk/zmXYfCEG6Si1wy7U4uh50/zSf64qGfj67tOi52izHz2zdRWY+gCwZodu06gZGgo7AK4upOOnWquvnZE8FmtOobLiqHlUz7cbcB19nUX+kqDeJWl4ninLlYxkUJLU4hg5d3WxFSxuZWDZW60hMNhknpJUZgc+UBMxuIkp399yUDprxJowCykxyf0T14etkUiH36nFaZyxDGS+WGk2IwOfb3dUJDnz7h8YK6Sr1Y8ADb8xlgXmVs0ReFqdoOvnDDX6EDZXgqM0lGmp9MrmW88iA99c7pw5qnWmcfomaGOlvtD+fYaySH/eNk8yhqAaoxbHlA/BZDkcR68kYzwUDka6/cBAjfridwwklUfD1kKSt5mWllstppdc0m+hZdBhAjeAKxMpDBZn0BfHwEvh5o+5jIyjbnma/G46MzUj6qGw9QJrzMsaSAbO/JnUCrnrqPdvNTsPDvlOpifJwHcbVvuKpUYqZ3M+DPxqFRjUtcHyQxlJapw2ELha542fF5VkLI5aWhkmw8jrTElq9MfDweFyeqryLLxM//EIZbpxTQwOTAM/3P5Dpj88uShkIQWLq0csBgPjHJBIcfvX6OvWxtSfxa4aSE4lU/44g+ojKwa+Aiv1Aos96EnyyWU20UhGkpHvvcqY42nYerDYj4G1VA0bwVZxVpZy+OczyeZppDJo/VE5YXXYunI4mJFlPApLXa+cO6oUedlWIxkZY0GR18KVWew1N7A85e1wIu0+VM/AR3HgPP7W7XPyl/aQmlzPEEfMID1fTcxCS9CwpHHWAujZHuKcFPSvEGsQQ7o/3PxwFD1Jqmd2UP1rblnk11bqR6Td6/Rxzplo814I0x+bSI3Kv/6k5vgSRuriPvracEYfSBXXxVJZZmBm8LEqDT5qjej5QyfYerI4NnqSyrGrnj6T34zUSM5YFhtMpKoWFPRVWACCPuMYy1TTXZCIcc8yjfy51/ZzyTGvh8DHIailvZlKMjKNd8BiYd9t19u/H7R/WwC2mGUmMRamVH7UTmQ+ODpDSVLJQDJ+NplaNqSzmLqBw6qzvf6y+pGDSQ75kNUH3g2Hemz4lbFGo1pX4XAhqRkalOUhskpVBpaHWBumfLmbNXW1F2PG9GGce3nnF9g0nhOWMThalUUrR/WDARwGMjCDf/aFgcO5DMrJr/9FVSUDb4StibzESFUyhiPgFl5i0HaTSz7+1ZPkF3de3gPWVCfo8hlDUco3RtBvBDsfnJZRMXDGuT8wO/K3LpD6gcXtpJ9NxvfGkqp8fjqj5rqzLgwWa6LWJIZvE+QWJN33GM9YVlHJMVfellLLNARPppxz+40flchQGwa+gHoWdPmCgZl/bo3jmr9Z+1T+2Q+yesriYzjIJICVpyt4PgULMcmj9CxXkpFBr6iReYeBJJXTB8AutAT2lLGBpKbBR5Lj9wMSUw0c7mJa3PCpyjOk/gwuz6X8eWfcz1KFHxKpJ5GegyYHlpr3XHGyliL9tROpzBk5fFGY2jk5QwNJaizK81zYXGj3xeDH5lLzKB8/fDFsPUuVysyJKb/dALCbPzGM3vugxTHl1YmTuoHD1iUqqfpwX2w/N6yNXeN7bYF2nzEWlvIqJBCLjyoEvQkOgl6/MpDqlaQqPU+ANTUQvFpp1qYLLyOdHiYZQlSSGoMnr+4BmGoSHEdfVLnn4XDzwc15Ar9u2+GUMdQMz0dh6wkibU9Mm3iJe58pC1ROXRu2dhYfMqPwyC97ickjaP8Xq4wcDnQ4eQRDxrxffnxw1Svf6w1nACx+B2usnsfA1Y1YnBMCNfIm9L59HK8S0zk8C2NxI31hMQ5bEcaizyjGDOWOsDBYeiwjc6o2rS0OUphBz7+oZZFjVlxoibT9D9PI3FH53YkroqEKh70YtDBl5GN9ROoN9jPGSp437j2MTElVMvBSONSVk/vIT9qswcDP/6LGqiavUQcGS4xkrEXUSavBIrfFHppqLuXEAy75lbNGkmTgN317Aa3awQIwDskhVx330DxqYQw6dBFxpk4MzmiOSh941eIPkY8b4Fy+3locjq0BI79olySrf0hleeCrCQCDZSbn83yrnZjtOkEKW2dOVuAgiCykDJYcHyKrVE+O2QKumj00Fkcy8JtOkLr7PA/ZHBgPv5GeGVfXmcWa88JHfbBtjJfYcxhYZeTY5erAyeazVWvCUcuZamQLhnwkIzl05QPovQZ+6OAsYJBpUH4lQ3H03BVVirHOOWsKsNiDVCpL5Nz0kUv/1W2VZ8iP2sGh/2TGwpjyAuAxBpZ7/aADBHA4TD3zprwG7pFbRFCwxYGqzHrNmYWVxXKTWRUZPSdsB3FG8hxHz1pG/tkbps4EzzDkUHLibssOCWxi2RV1ZpLXOKkV9hzGnw0O0VhN4LeJSM0SXMCUtVSdsxFcFdiZnlVG8vsVcDNJRj1ZEkAEFcU6tH6sRjfJvuvAVBJUtlKFmA6D6TXqazu+p3wFeOL7aSzxNmtEGl6hL0CVZEw1zjlz4FTVLJ6FBIDI48zn+Xqv+99tZU1BYnEPQ4byQFgspAV9/mCojoxsOlMAm0iGWPt0zYZ0qTdBmyGMlZR8qt+yw8khK1/GoLPXgKkni20ZS2fcHannGBytobpPYWtmZInhDDWh8s+1xVRxLEM1fPu0rvbIeXz4vEhuZxLkF5w+JGUtI3/GK0fBZolBrw0PPPWoI/ZcxgCSz+HwGFjiIw7389vNcHozGQMvgBOHuzQtgGUamyNzqs5cFxYA5FPGXJG/DB7fGRZFifkox94LMWl4nb4IBuUb5/cHrEDEtMKqs1RrNKE/bL31nUKtEDnlXzhwNnXM2ug9hvxSIPUkWHYcScYSdzb2Y1YV+XtXmFo57EHP2kadtByqubmaWLoMOHEs9RTg1NL7nVGtxQnUWAvltJ492yJbLC6e61k+9/3zu0CqOJ0+8t32HR/i6JVwZGRpdvR8DFYSnEVfRHak+qhZQT9zRgBB17FV/frsbkhQtMGif1Yg91t4GSzyC2MhVCUnProrIADQ6nkG1lR11iZw9dZ7QiVVfr/ptWSYszFw2PTAD6ygvjqNpcZA/r4E9poXtBqGcASSWgle1VAjz887Qqq4lz5PLPETJPeT/AbA/jPWxLLLQXLBYM85MdaAkTehssjRgdQQo5J8ub1IngR7M+XH7Rb7mtcvgxunR536I1PeiAQWa87QWJRGksrsyGNgARisVqLmCvywO2rosG+IrLjzwqzvMIZiyODJ8FA306XT8md/TmWNOG5F2PoCGoYwZgSmUUuM85oOsFs97Rk5cymYOhKDJxlJPzZ+0nb7SYys2vP99iK1sWbtoKxxynPgUMU9uQLJaVe/xHd/4Ne2513KA3HO66hSHA6oTdARPcVkWOyaamSmlsJPVVhsOS/y04FDSweh4QkysmkmPY9DAlg8wVBU/sifO6LcYssQWR41w/M4YOU9CktwLn1G5IhekIXX0mOKI2MaOey9SdPmkJG1CnFvuDozuIa+LOXg7SYyZbrzEseM86SSoX9dOWwxN8TATxvu4kclKqvXwI1ha+NwHUONIkf0FZvPyGsMFTTwq7NHk5y6mtwy97VRbOajaNVFqgASnMygxUX+0Q1ZDjfTs2LgWzBVLDWKkRy9OnAzU40kNXKPrK2phanmCHEv2DKHM5lVUXnjU/f89YKYgixuy3EDDBbWFrsysJYaWR4Ca+55GJI6sziZKankb2suMSVw2A72apJBSab1leAEllT9D9f/QlJZZOA9MDUxWH9y1FrNPQIOVZoP8vCT3ng1BD7sVv4PyRjSw1GkOHMbY3GMermpdKeGPG9WYdB5CKPnOcCWs0Okkgwc1NkIAGn9NWNReQPfaWOlzOIQ1YxfxlDJyDHr7/XOH9ujIJE2b1UIvBJ2IbaP+pqQGlSVdRh4SJ0YgTFSBvMJI5XpuZ2x8QR+t8hSXzDEQJKq+7qGOjLoM4whNs0h6aenhZCzFoepgZhW79GztkHPh0UBMUNVH+iIhhc55ohkz0lk0JQvwohUBysdhjPWIDSvAgtAjLzLXDfBIV/H3xhTno0TpzIyM/KjTlJmcDdDzTTwCDhkbRKVjBx9zJ+MZb+0giyCZVwxBsuMZ8zwfBJmIXYka1Wn6lPuVxdiIA6w1trELDuDysCPsOZrjeee2mPHGUyVEwLJwAcgzjpnjUgdwOK10ExqGjj2mhnUIiJPh6uBxXrTYqxRyquqEnSfSM1IeTs6XvbFZS+uilNSpqSGsBcSFOrwEkMNqBtmWKwylbFS5OGwucS0GsygzZt3mMXISqOXhCmTK+hrFvhzb2MyjD2ZkdT4zVuMJFXn7exaYZuHxUoxKzVRSSo9H4RdaBncv2AglYfXgwCLOnTsi8wNg5KR39zezHfa4yLSs6Lq1IH9UFGs1MzJHeRvM6OSPrDYoK8XJyZB7yGMrG0Mc7YpoF+pgud1u37LB1qhx8tkJBk5ehlblNxRgxgn7GsEABKcRM+cpfVgcsHgX6XI0qPvMrKicszysAAszmNas8hjkKDcYtO0jDPGUVme8i64xf86CRZFWuzIUEYG3gcDWVjJKwzzn3L2naN0K7iaCdrc/efgd37+65P3P3jrnAOf08hMvaodrqOPzKnkXx/dd/yhuy3TqauBMbUSLHbRjoscQ09Si+IXsFKMBSBPMbC2GngkHKpaZG4F5bzAk4FFv2CqJBn4U4KCHS6tBQ+BAQCxydt5lI3LVyNo9ScjSWXlyPErwWRsSa81Uk5dRCRDpMfNqiTnzo0sV52+FWTJtRMUa3E9PcmmOfS8QFo7LJwF9hPG+S/yj/arHZ1AapbgIBapPizT8Q4GZW4NzJw7dcZLW1hIjbJ7/8pQXNRJa4gtQhw6DzjmbQ2srQY+BSf5jAiWaKpARr6Ovv96mSVl1ru9/70DTDEXFhf5k3VSZrEno1YK/K4tJJ+RvhOoDIE5lVPWggUgRm5irFHQM2CQbbCeVyWpmhF4N1oL1npkF9hizswYM4GBxwNoKwupjn8sCIL+3Al1abHGhOhDiCEzVuC0Re9kyqpjCCEoSYYXVoDUyljbgF2bA4tPeS1cdWKBXT7zpLK24U8/qosYVJvgWCoren3CfkhGZge+stW8W2CLOa84z5vgAMBh/clRmWc/WOS3uJGRVUaOX9kkAsCYbl8x1iRwcBupIIk5g4GVlcpdgfb/nsfrkBRh5BIGUpWqvH61Pe95yEEWSn2buAAMvAQNth4M2v7MyKojf5B7YwHZqhoC/+grpkYAxLb+nqG4qJOWFVuNBbpdNZvRB9ZYZ8fRXSC5xKy/iLWvMlSKPAfPhRJzXGiWaoMixeLJ4iJ/bI0Gaxuw5K+MrBw5cXGYfBZrz9CqAn/vCsACSHCGhpp4ngWHcnEWuDJLldSyK9c58/t5/G0lmCIS3EafwagTf4/8SCwWwhY7RJ3/VKf2QX2KtPuFoTqy9PjvjEWVaxNvgqsdHA6OsTgGPgmTQ8S6BN2OGU56ZR2mPBouh20wS/DfWHYCYyXykv5vM1aKvBQQW4jYn4pj5PXtAWDJb+mZM/CHRSD5EnMIA6t7qvdG6yUQwMpO1FpE/tLbGIh1ToDFT5jAWJapJOnJU94/Hw4FCnBFWblvJoO/BG5h5HADQxFaZ57HmtVb14eRj4upfYw/GJHaweBDhuIY43pwZcZai/JNviSjsg4j+cNyIlliBEC7UxbpcJ2PzD0vMmfQIyCAFGCxygRqYar8YI91V9vhWwbm9fy8UzUOp9NXRY77meGV3UVgsNQMai30LDgYAGizwwMjmHtuo5JUvrT4yOukCIdln56hmkVq0JnrwCyExMjnxdDXVdSJXfv91h+mDgzafFdQ0FrxB1cXFnvSa3GBr0Mc4ACgYZFtjnp6Fn1kPXrOO7sXKooBdjpyow79b/+O1FzK3FHParXkTptDqjPo9xdjYWRgmDaxRGUV58Mht9iTp2gsgIyR6dawEPsxQw2Um8AA3U489Zofm0mvWaqc+cwUKsnJuz/Op2CrMc6h55dUZitJ5dCVFlL4oargA+cEhnryvBE9l22FejToOYyxkJpH/pDUyRqMNWDgTZ3gHHqe+8A9X81Rkp51GfjLBoDJEri1H40MM0hGVqm5yDhuVpy3OWxVIuY7rQWDkhqYWzlzvQrGiBURi68YWaAG1Wa+7hwMbqyF8rWOYnHQaJJUH1lZw8wRTSTjuN9mUm+oDsAyn7IUK5Qrv+wKWTh9WxXJMOHMt6j1Ezmk740vtoLUg0jbHxnmj9/aoh4EfYYwaHGM/HRVYJcfmBmCsi4DP1gMVpAp6Pn8TMZAMgTWPPADKwU0fMdQC6qqMn/QL9oYASAGFRf/U7WIcvVNOyGxOIm+sMDfesFhtRn0IQRl3ubZzSWSbB5fYsrzqzHY6M6H/6AyW8O8jP84LIzF4Lt8ytJhu3xFvrfGhYx19OtL/LKtqQuDTkMY54fA58SiHox9QUvU4ug58b6bS0y9j8p6DfHTrnDIFml4gTGQVNZeNfJLi+oFq32lsRYFRh4FByABlhqw2OaLtup70V9UFh74XS9JsEWMWpTnjXAWlzBltX58E0kGKhlZ2hcmlxh5mGRkzr/mkoF3w7QMxrVC9+fJcatdoJFkrIfykYvDoD4W/Wt+OR2uHpDgZHIuaxlIMrCeNeoqcKhosd4cH1i3ntfDVgeDq+nrKejHiQBi0eOaWX52nDFsGqmsYcrD4KTN2/QFadC9JBH8R0NVDKTyr++zfugOyYfWX6bNkRXDyMkxlD0FWdiplo1pb2EOe48jHoys28Af1oJBXVps26Q6PygPhq0LkW43vbvlxRqLYwxBWc9B+SAsKjtsOUe1ni4tQtDmF8Z68twdFiLY7XtWjJG19HoPTIIzmBYU+HYbI4JHWF3gjGnK195mLBvVpQpYeZ6R5UoyDhlNlp0Nu5D6hkFDZLbnPTBi0P4B0gdVftFUB1EnrQaL+kxwMAPnx8BL4eoCDne/ietDqEGdq6de18ZKrq3mzndAq8F15fWd1kZEcJFnqlRqVBYcYkbg/WUHayhGGTeABfB8dcrRd08kJ4+LLA9Lw+RzeI4hI2/Uuf0XTnC4SX0kfUhnTIrqeTospAE4r4nUNL45tx7C4WhA3RzEoPMD46awdSKv/H4JF5gxctCWEOR12LZp/rPYilHrJgZuDwcn59AHZjf92lhMmuV5PYzD3hq1CI2lY2EgaPMRYzWNgwecQSVVM6YsWt39+WIkGfhdT8hCaiDJb6eQvGZ3piVeCgvACHZ/5/NAMoZYSQvycWiDYIFXWgxSH4JeG9z5zbcl1QWApuQlCUy+BMcwsH4DdyxCpNODMbJ+eEuDEYN+o2PKTOW8T2dTi6gYeBOMSL9R9EV4vmKNwGDpSdR8yjm9lxz11YcMLI/80kLyWdyUT8s8X20lCydBzx9H79F9pS033W7RNh9TuSUMyi3adtn81q8jSV/yUaN6Fhh9KZDXwSzwNG4FUx+ZndabG8J8F1Jy3F4wDvkTXM+0fgJ/7Q4pAP1KDFovGmf1goGY9m8xr7KmnqfAwmD7qdQi4tFIAIMV5lZD8vMh/OlHaoZyVNdqHP6TKyozXkkWUhC0ao9sWeyj0SdCkO0EQLLzkx+OJkml55Q5IUbvo5ZH730gydFP9ZF6OlDnj8DXYOvFONvxfUbOz6qMgZzyTH84QX4x5nn6+vF8vY0UACPrvkVqnZT4H2MAGCx60WRqhRp7HggHJNhmRtQcqmVRZ6woFhD0nVwAGUmGWBY5tF0VIm1/KORWWCykBTBirLVi0GlpCCqLWAsAyx1y60d/hrF8e3/Pqse/dukhSwOCOjqCKefHyCFtReoEBmvN/H6/cxh1PomRDOSvV6wFWFQr0vrt+nqrGAgwcFrUeoiRI1ZFGQR4gqEuVP0AWEAcnqTPkR15HQzKlpqZocoYK8RIRmYHviYGuS0WH0nNkanR74VkYQURVBTAolrrLICOi6+5zCbtV/3PQz/8eNt9H0+b3hymfvjEvTftvFQbAFZQvxarTaZPQ9D60RijMnLGBrD1ArhlFsUGDJw/Izl9Lv86bhHACapD588Y6un9gmAczmKpDgL5yYoQZFr7SJ14ftoRAohpeLm6En9sLwLAYL3I7Mhqn/yesexlkWrWm15BK5FT14FdaOUWiyJt4pDpgFZtANelW/81+hlkJs6gri0GTookY9CqNPiomaSqKkkNwUeSGnzqD0JSPwDW+Ebj/KEcfXaP5U9dHkgsCjRYajRjPT0AWwws8CHTWqnnmL0MDLIN7lJfFykvhUOZeSqm1czhAbAAYLG7Zil/+YlaQXXagXiUvuw5Mfkc9oyaVTnMaZ6yVsugeDHWWIExgLXIFmutEcyHq+19xye/kGQMIYSoqiGEEJk3kmQMkeUjpk4tkZx5Glz9GHPAJA2cLwPHLYtyKyjUYiOq1o827QCHIkVwyL4rDaevTYh8f3nAoqLFPgx1oKpN22QgwfksVRG1tGqlQxjLIocsvi99lkZ/S4fzqCR9fNVUkeAEepaHP+ZQqUx/+3DamKVaNjlFAIgYI5hvBUCnRTa4cnJkZozMnP3cYz+NmzJ15qxZylmzppdIjv3PBVuvt/jyy625xWZbrNQedexwCUkfY9D6Ul/ivB3QIOIMCrbYlp51GzlmMZhijPzCNfv+SK2BBvKyTnDIKdL+A4aaKZUzNoAts1jxac2laRPvabDI2i4qSdV56+HRjKgk4/gRM2eoMqS8EVU43FCmnDJu3LzgffBjJ8/lyO4wLaIFonUOAFbefOCl151zy3Dq1N+++OCGw5cCWnXs0rl3n57bHNpv0a5rHH3sAd0wv4pgv4+aWK4+aEEa86n33is56Tg0oJYWO1RSUkPUmgQ+BYtiBcvM/gyLPB+9FqXK7w8CLHInuIZpzTgzBh6DpKz89hizNAaSb3eBqbBxRuDHq9xYikpqJEnlzxt/w6jkK/0kn6Dn97E5RG36eg4rN5fugsV/0WKsQfYi++y1TheUi0H1xlprjM2Uesrc7uWZo76aR5IhanUaSEZqDErGEFne/OKJq8KgRtvG5lCuZCDJWJxGHw8tDII3eJfrMJyqQUnGmE9TNp7bAVaQ26DzDww1Crz9lBDDXnBZznT+mqVQTrLxyYu7wyDTYJUSlSS/+4EkI0mNQSO3W3d0CPx5f0CQ26DvSJaP+mQeZ/z6zjUDH37i6u13aI3/uo21zlqHcrHOGUCyrRMR45wVzMfWwa24VNd7Sg89M4uk9z71IcQQQlTGlPS/zmUpkDH1JEfdd+xh26/uAINa7cvsOEs5542fGxl86kPQKkKaepL8rL1IQUZ2nsl3uqz3viepJOmVIXgfgkYfOWt/GIsqjb2JgbUNpcblria/aGskywCXBWY2fX/NGgAElVaYQ6VGjYwaQwghDSR53TqjfCmM7g8nqNLi5E9vePfXOVestur6Ky7SFv/tG5dYI1gAixMAq24MLHXfn9OZWwM586OtGrYfQY4aQvL3QecugnKTWNTYYIVXPnrhyVdfuHDnRbc+ZR1ps+QtzNSgZeq9DyGQ5MxxYz890AiKNljtxr++WVTW3/vyWdTw2RT6wEwl0+dWQ2JQpcWJs+cxqFYTY4waNXofPHlb8m3Qc+BQcaXW2Oiye6+4+cLTVnGAcYKKgt7T6H0kNQ2R2X98NoOP/sKUPBJtBQVamK4DWqNcnLPWWif/tS3IxRgDGAP0Wf/KN9+88/mvvv3r569+Gq0cef0GALDcpfsv2eWUR47qBcBYa62g9oKq5cIXH3n1s18iGWMIzP7hkWvO3GjF5VFTATpt3ROwnbaawYfbb/cGOeyLQS99OzxOeHInwKBqQf+N9msiGT01lEeNQZn7zztXw2XkzZJkWBw2/ZU1UNlYQV4xT5Hk6LkkOeLPsT9/9fC+/fAiy0df284ICrUAYKw1RgAR/H1tDGAsgNatYbt1X6x3t15LDNhsSbh710GCytYK6lacdc46Z8U6AxiBRUPnRQac+QdJzn7kgftfGnRMT2SKrQWMA+DkpDdxwfSVgdYbbda3S3vXo986ywHWoOAdv541i6Qy57Avvv125G+TP798/+02Xxwwbc/+ZT/YMjHyBjnp/LbOOesMqnU4hD9fv90Sq6y/2e2XLL7Ykr27AbDXNQ6bNuzWFQBB0WIEf58b60ScQU7XeuX2gEkSY6xNDOpbkF+cMQIAi51+wQXP7wpADGBdYq0V1Ng4MVh9N9t9fxiHTAEA4wSFGmeQ9Oxz7MP7/+u4C88/8eyB+x1z2m6dbINt17qHQ7kTAK2RLRb3sZncEhZFGix5XB/kN85Iw3IdF+kIWMH/CkUgIsaIGGsNcgvmdxERYy0yjTGAEcyHYq0RETHWCIo3KN5aaw0AMZAsWFlu5OS/5i4HU0imscZaK6ZcBBCUG4P/XYpUWmCKs9YZ1L8YiEUdi1hnrbPOOWets1IROQV5l1xm8bVQuFhBgUZE8E9fCwBS2D+YrTUW/+f/v0WN+ceUZIh1zjnAyj+kYKy1gswlugMwsPKPp4auAOCW3veYw69//8+hx/VycPink8Xh0x++69473khZce57T3xxLKz8o0ncZ8zWEEKIIbL8Atj/rXQ0/10ZrO7Ve++DsqKGEErcGa5ujHVJkjjrTA75+61B/rtyOIuBBQYd0h9SJwY5nXPWOuectdbUhYiINUb+DlqIiyyk7iqGnl8n9YJuy+94yTkn/GvdzTohv9RMjEVlZ8v/B2OswUJZTPJNQdRSf5h6ELns9zElks3TZv/y2AkDD9r39NOOf/bTdz89B6Y2xhkg6dqp2+brL91RkGnM/zZMdcYB6NRVFkIOm89TLUI16C2wdWCwdInU1HtltY1bw9bAOMAtefzg6ROnxDBv0kt33HXl9pusBTjrbK1E8snfaMbC5BBrnXPAUifeMeGdjpCFjkivnxirC0pGju4HUweyjo9RSapqDCHEGDKb+VUbI8UYawXovN+LY1ht0/WLAYBIYWKtsYDNawAYa4y11kimsfL3k1hrLYD2qHrpa8aRHNobZqEDhwsZMlRZmqplSv7yG0O6J5LaOVymkcUGfxBcIRaAWeOh30j6qKpU1eB9iEE5/OzLPtkbSExBmR3bIK9tZwV5xQKAKcqWmzIxxuQSY52UGSnOOOcSJ/91GSPWuQTldoW7ft4VJkNsh/1vu+SGh4eR3semzRZGIouMp5JUJTUlSeU7x+99PZt5o7iaiWn/E0NBKZ+AleqMxYqbHPiOJ4OPzK9Uz/K7ewO2CJFeF/3nqivHfLf1httvudm2F5216V5XPT/qk1ce3HvpJTY87YwVunbp2AYdFlu3E6QqEbHOItM55wSAtRWMMwAgEAsjZSJirXXOOSNinLXW4r9qa40YASCAAYDO6+55wbkfNZJvwZYZLPWzsjyNVC1tt1BCmyGMpFIbmamcuuq9JKNOWg6mVg4H+8CCPZ8xpioxwKFTSDIEZZExhKD8+cQuEKnO4lQWPX4UyZmDP//orYc+GM6P+opUYZC5zDrL9R/QDQAaOnVaCoAtNwA6r7F5AwzQS2CMRaFLHnbfFYfs0BZSiNhykTxSbq2xRoy11kjdiIhUIWKslJtyKRMBRBYoIsZmGgHEOIOKgn5dsdyBA4/8jNm3rChSJvZeeh9CiCQDRy0JuzDqMy2qej/l1J8Y58wjyVl/0kfS8xTYGolNnmdaA6lKDFa63dOHwJoGcuiRsFKVwfqz09RrDNGHEHwI3geNwXsyeM+KKR+Eyyfo1HXJnQc+OGby2AlTh75z5pkvfTfk19HP/ytB5pZvfTZk4px3+0q7W4bf1RlA0q1zn9322OOIgQMHbtyr44AL3hn0/qARJFVPhi1AElRMnLWAiE0MqjWSyxhAcoiUiXWJcw6AJEniXOKcTRKXWANAUNlZ6yycM5DCjIFYmyTOGJckLjF1gZxJYgFz5uBD+qy9iBX0+OK3j8aSZPTBp7wTEAAwWGe2Kit6vd8aLHwNliWjko2fhhjvGkElSU+SQT+1qLHFxmnUolI+AVuFcThxNjWy5iGl3myNVCNo9xE9SVVWG6OSMQTvUx9CGNoFksfisAnT5yqr18HHb7LlFute2kySnntjyxL5x5OP3vPNrKmzmR1nTk2ZGUhO31FMEWjVf/Mttl63ZzsAsNZYwHbq3K37MssvsUKfzn033XL9xQVSwToHWAvrMq0TOGudILNtz24NqHaFbXu7zj179l6qZ98lOqK8C9DQGlIU4Azq3JhFlt/1sJ322XTNZTsBWPqkF8gwKfy1CrB3IBlDCEoy8GhpjXIrx0RlRY3cH8lCCNLl1TH0P7z4VqRqIzMjM6PfBrZGcjM9i7scDrmt4FLSK+sxeN5kTFWm9esZtQ4c2wsmh8UBgSRDiBqjxpAdAyv7EDSNJ+A2lgIrqmoIIZBkyOTYB19aB4KqReyBb04nqd+/e/F2A5YBgOXOfvHjzwZ/M3H6qBm/fzqM5MjL25oMEQBL9wTao3KrDgDQsN6ex+12wj1vfz/4tWvPOf+Omy697ah1Dz9px6Mff2oiv3/psx9++GXc98NGfnTsKivs+eTn12z/2h1tChLpthiw0gZHX3N0554bH3bsAecvCamVxSW/TGV5OvmTSy59cgKpnlQeCve0NoeozE75IGwWTmbMwRGrwC6MgNZLrrtOz1atDm1SpWZUDHwerjbiPmEoSjl3yyosWt9OH1mnmvJo2KrcS3UReRwscl3JEpVFxhBCiEFJ0vMweY+eGoKPqsqKqsxMeRZaw6D6BIeRDMFHkk1Tx7z37hcfj2H+EAL9irAARLDV8++N/mb3s3996uijjrziwYfeee/bIfdd9fqLX06PDKxyGlkiSc/cE8cqySbOXgGmCDHywog3vxg/g+Rvf8wiyeuQ1Mhii5QMIfigzPSBZNBJa8E+Sc+ckRNXgQVgpNfXeSLfbwVZKAnKHfqOYFTm1zhrC7iaIPmsGA3ehzBn63wWPd5jUNZtjBNXEDM/RP4oInlEWr1Dz+KV5Rq5ScNgBhaf8gG0cqhejHmGjZGkBp+yYupDCCHGGIOPSvX62iIQiGl9ZWTh0UdfCiH4NLMU6H303kcGH0IIMcToAxl98N6PWKwYh109y0MpkAzep2fC1UbQ+XMtRZJUjSFN08jyyJ8aTOu389HzzAyHIxi1UuCrYhZOEGOtGOBbBlab8onE1sJg0RnUAiIz526SQ8Rhha/oWc8lXoYGyWWwyK8MtQu8HhZ5jVn5G401yFYtLb/YVI010Dh3N5giZPE/GVlRNYYQQmT1gSfDwbj7GX2IUTXkjKE8qlJZpZLK6jUqyZQ3i0WR1rzAUggaSYagSqbLw9TGYKU5IWWBkT+1xoYzoubTS2EAWFyjnnnuhcXCW9D1srmqZRpyaJy9PExxYuUORlbvOeXxu+/79IOdIKgsWGYEfQihjmKc1B/O5Ft6PGPtPE+owuI4BtY8cGjXoxhYS+X0deGqc/gXA+sw6k4wFscyVS4INcbdkRRhscWcoGQsy4y6N2xtLNZPYywi8A3BpfTMHfmigZSdxZAj8uaFmsW5VBboeVMtHA5k1OqUnywJwFkYVLStu23zC0ssWlULYeTbfZBbpNWr9PVwZFXbxqB18H2nm9XXhJ4/AqYaQbevGOsg6jUQOBwaIxcMnNAftgAxbQczMgSvlQI/tVZqtDsDi7kUuFyrUE7qazLO1pgnXrtQc2b5P2MkqZz5ZYlaQTlzUZjCTNs36Vl14BfdYK0BDLJNggsHz6Fn+OLdz2N1yvIYCqBy6FPriMnTblB97F7VhfSseco7Ov9OrQ2jPtLDSj4x7Z9jZO09B7cSA4PlSlwwRv7cFqYAixsYVaNStYLGxl2R1MThaPpClAfAPs0qqDwQBjBY5HeNFaLyaJiFGIAbmWaMfaKZOSOPgC3KYpnpjFWp10PQCoCgohMc2MwYOGyjASc/olpNoJ82bXYgvVbHSB4EW8li01LUmqkP21Rh8BBD7YLfegdG1jryJth8DvvSa+00hIPgAIPFS1EXEL92KsJiUx9Um1WDjzGLnu+1FamFxTUFMayPDkMZq4mT/wUHWLxBX4F8vR9koSVYdXHzWEbVUUctDlOQkVsZWHXkn4uKQV6L9tdTvUb+fveMwKojZ27doUvf9Y7+hQzVhfhnL2PynEFPaggFafDe+1KIq1aBdr9pYBproKrez17twhhqpn7CopKYPAkO8aEeOGllsQCMe4VhATFuhQLEtB5ETyqjV2oFDTwathawgxmLKS2FVZuoVdDzFCSAlX/HqGWq3+zvIFhoJ7jhajxUSXPR8yy4Ygy2orKIIR2Ry2CtQVRltmo1nuO2QGaXC2YxVsWY7oekksFNoTlE1vzWjkbyCLrMI/30Zi1IAzPHd3mZtWPky8hvpM8ExnqYti4ysNywGBcEgT/3kOosjmdggZ7XwtSk4Y+impfC1s3Bh5gr8q9FxQAwODuqkgy8Glaw8BZ06rXGaI1ZVXp+0FakECu7x2JGLJbLyPJjWWKmBmW1gcPWgxUR44AB3zJWpZyxJWyO20ly9ovPN1OrU056+J67H3zy5PUBQW6Rm76dSZJaiJJh7sxRT5294iJ/MJJUjVoDBn3giN0hlWBx7LxmX7PIsctlwOFqpguCGAbCompxX2ksQEPcQGxN7M8FabqqvSWyWuWUtcSWWfM2fcb5xmHhbgcxslANfnPYQhwGaiSpWs1fffPhUX46hVpWYOAvyyNBpmlAz2/oq2HgqOVgKy36zC1HHNhXcDFDdZ6HQlBuBFW7lY8+/KIZ1AIip5y78VI92gPYdh41+hCVUWtQ/paxUgkGy61yrYaajV4mK8EtBWjwIQQfvBahwXvvg/c+VMEtpDqLLbyyyMCzYGrSfngBGqLXxsV7/cHfX777lRhzMOXtcADg5OoMljaGWagZWU6VBQe+AVOEmA6DGFh95G9dqjjBNwYWrKG0IRJUbsA2c4JWQ8/ve1iTUTnB1UXEsDFaWWOsFRS828yoBTTug3JpY85ho5LU5imsbRp2hkNeAW5jCCEWpxp11NJZpt2b9Pk0cH70vL+HQbViWr3GUIhq4zqwxRms3kytKvNS4LE3Fgc2K6nm8HyzQQQQgyeYksqfG7BwN1iiiYVHDoQtwGHHEJWqM6ZS8yinrAmbQwxuv3sItRjPy6xD3gSv0ldFz9NhK4izzlpp81UBIU5aGgZFi3GJ7fANQ1WBX9jEiggcdilRBx+5xbprLLvrbGoNAq+pAk72mBZYuKY+hiZ+1mAAwGCZyYy5AplOee+KzQZecsh2B/zIWJXOHXTnXZffdun+J935bHPQCoG/L4LqHA6MgcV63oSkFsvNCD5orsjhDwy+YgMn6NEWrc2J9Mypcd4msGXmBXoy8FnIwg2SDGIoKuiIRWCqS2SfGJSeR+xHX8VauQCL5acVFHg2LHJb2XgutSqNE5cyJivTYtPZqlVFPmGtFAZA0OfXQn4UIygX7H/+7u2Q+RVjDVSb9oHNBUHPDe995ntqIRXPg8tabEQVnP3Qhh0SZB9Nny9GLW1oULHDpwyV0tNhUa2YVu/RFxTjQWJrsVgjq1TPp9AKEACw0uatfAw8Icu9lHU17ELOYscQtJLmo+eZcNU53EBP1bnL7JEv8rfOMLkc7mVgkZHftjWSDwaH+lgVA2+By5XgOHpWq/O+HQCLWhrpMpi+gMdhs7KttYlZfRZrGjiqF2wuCABs06RaxJyrztj70Iv3NYKslablivxuUwDirLUuaf98FUp67oYGm9mA9b9UzVCd1n/pblUZbNEYtSDqFqgBxB79w9dfz6NWIvmFGGcFMGKw5BjGfHolDCDo8R1D2TWQhZ3sHDQHo+ZK9fVWItVYs8QERnp9255bze898hlZcRy1iBjnrgeLamTZJtWqNMzdES7fiUxV80V++PVxtcLSfzFWRb86DCpaZwHA4TiGmjDwymogppXbaDYLCHwOmYJMiy0YNY/ujlZGUG4wIKjme/Z1nbIBDLIN1iyx8icj/wMruUQW/ZORBUe+21NMcQB69u52CX2Wcvif8WAYZFus4lVzeV4uFjBYqVGVyrmbwC7cBIvOojJb+fEdJdUcqjNXFVMVzqEnU16Alxiq6J4vwan0LDLlfUikGpGunzFURc8fu4nkcPhXGln1PD4AV6Mb6VmtcnRHSKWKDkdpjeh5tbh8AKy9kbG6yH+51i5JXI4NNZfGHa1FtsUu9CSpGaoX93oxPQYJKjp7NQOpIdW3fiLfqsbJQAYWrUy3gquFhcG/vGoG+du0p2GQYyOGfJHftQZgsRlD2eyVFnrS7ivGSvrit4zMG3gRqrHYdnZUxjihP86hr4UxTzItIsbp/Y1FVRbP0lfHlEfC5hDT9mPOHK1VBF6CpEYPFTKhczGslQa/J1xVOLyAwJ97iiCvlS3yxbgJ8uzF3H7SUz9xYi8xlSy2nBk8yy9ecjjPhUNesXhXaxD9nrWBNJh9Iiso52wIW8nhGHpW2bQSDCz+TU8qZ24As3CDxb/VV6CyWuXEZWFyicWHDGTUK4EDamLQ5w/GQngJHKp3OLOQqL+1hVSCw7M6exLza9R94GpicSxDVZGfO1Rv8UDN6DliETH5xOI9hqo8326HfA4707OilvhdK1Q2uHLS71TGWb4sNpPhDGOR0+AsMo5647FpI9oe8Gs/SB4x5obmwBro7jVCgn9zXpoV+GN3SCWLU6uKvBQOBjeVRf610sJP9qMnleOnkYyhCgZeKS6XxYDpUUnV9QU7M2iuP3rkstjERy1A9Y/ORgpIcHAhVN0WNteNVFajjdvUyOBm+gK+bVXIx7Wj5x3G5TPo8gdjVYHfds8n0vCcBs0MPnDmpjCVBMed/wYjJwwLZaQPU3tAcsld42/Yoq1B99M2RRvkt9iOUYuj57+R1OrQOMVneb7TXnIYubmqwMfgALzOQAZ+3hmykDNYaZxGKmc3ssigzyDJ5XA4PRn5ZXuLA+mZM/CTBpFc59KzQM9TYFHIIcUEvgkrlcS0/4mhzgxWmEetSjmlC6SA9+uAgcfC5bJYelQBKZ92Jo8Yey9zv78JLCoKur07gSTTwGxlaU2YPJBNVwQAA0Ag+QRvq2dOVcZYxVttjNRGdg2e2SXeiwQ5zXeMVUReW9b2O0bS8yknCzu0W/YtehaunDIALodYPFDmeQoS3MOQ71WYPGIeZSggcsYKYgoQKzdrWkTk9yI5YLAPg9aXxcGMrDrwZREUMKgeYpg+ADbfWlOpBZyFBDkdzuH4qdNnTZ86evq0t09dvx0sckq7H+iZWzllKUguANYKIFYgyG1k2TmsUpnf8522qIk43MMK6uOheQS9JlGreq2jWPQdQ6UGHg+Hhby41f5kJBlDIYwcvjZsJYtVpmqkxrmrwrnPGfNE/twJJofDc8XMO1IsCnFvsqDfe4ipIFji1HWatKqmbWvk3tRQxNMwVRn0+qMe6PlWg5UcDts2alWqc7eCy2Ow5bYdunZbtGuX9l27GAAWeQ3+oyFf5FcGVVqLgh1uY8ihnDkmXvk4Y46Ud8KhlgZrztVYIfpd4CoZLDu9KuXgZeCw5PQyTl8PdmFncSQDaxk5rA1MBYer6EnPZxuM2A8Y8g3rmUewyHDG6gJ/gpEiYLHlZI0FqJZ2hKvgsGP6VjOrVM7etCYGi45krM7zbtjqpOdQxjqg56GwuS6jZ7WRf/aCyVOttYK8gna/MOZTnb0aTL7CLdaerTFH1Gvvehzres3h+VobUxO0/oCRldLd8q3aXFXkuJXRgIOoysg/ukEWfnvEQAZ+/iqVpNdqGPnFGmKzkAzVWHYiErEfMub7c9EcRvYZRmURD1iHYg22maNaQKxiP6VWE/lrO5GaLFGERu5TBDr8yFAPUX/vYKRSgluYVhX4XmIkn7FSGdUKFpnDKqOOXrw+RLoMYmDloL8s8ePm0u5bxkoaS2vD1sDiIEZWjPyzL0wliz00skpVPRatcCojGfisGCz8lp3KyKCnX87IYj2/bCemzLhzGEnV2ZvBifs4n3Lq2rBZBktPYGDFwPNPoC+LPBdFweInxgJ03la5tmsMBfzWGbUQtPuZoTrOWK4Ah41nUeuBkaciqWTN/fQF3A+LerU4grGKwMNgUY8We7PEnJ57r/dXF8Hl9JUYeAlMDRzu1FAp8FMYqeRwO0M1DHxMHE6nlt0B1wJYroyRjDFy1hXjqdUw5b9RlmDrEJSMHNoFIuYNhjJVzp5J1XQHuEp9hsdKPvKpJxnLAm8qDm1+K6ZxW9gcO6dawJ+LwtTAYtXJjFV5vtdepIBt52md6IjesFmCnj8yFHAFXB29QJ8vcMQikLow8gRDjsAn8OPlaIUTclHnbgRTnMXDzPU8XK7HCoj8cwngCYayq1sAYhueo2fkL+c2kRzb8Wz6qlRHtoNApO3r9CQ9/2Ms0O5HRpKRZFoiPQ9FUmn7JsYsHRtZWXkobEEGy82lVhc5oX+OBEczZbWB34mRGjTgBAYW8ChsdRYbzGR9UPnpotZU6P1zAapbw9RNgrsZ8nk+ZU1dWBzsIysH/aLNOcM7SoKB+SJPhyvO4U56albkqXCoKAavFqBRN4X9KOtC2BaAfYqe6j/5jcOG8B27ZpNqNdSwu1gYrDUvasaz1locRSWpbFSWe55cCeaZ0XNYMZLeZ0WeVJjFDqos4q8+MDn+7WMB39fqTPoiHirCYa801AlTngWXYbDUyOqUPyWoW9tmsd8Z86V8EBZ1aKTP78wVt9maxyKxOCFf0P/U5nbGuVOpZUz7w+QQ91UBkZOWwY7zVEnGnVoAFgcyUtk0l9MWGcg3TK+hjFUFPoEGGHMfPUlGjlgUrXAvAxn54IUxZh2Vp+thU6Nm5Q68CUlBDlczFPK9FclxN6dVFfl7V9TmlCJSXo0E1YqTB5iyTqMO6SlSZnE6A6v1vBS2frDU6Go0jt8Rpg4sLmfKyoGfJd9909WKxf5V8FlxUpjFXsoRs7I0XNBWpBK6DSlAY/PZuI0pqWxaE2ZhJ9JhCCOpkdNHHvUNh/axjzGtSjm5PxpMuxHUDB3eAwlOYKTqyL2/Z4x/Bca4J1yWSLfPGVnIzXAFWRzNWMiPSQ6LbXc/h7EK5cyN4GrgcBXTqjT6feCqQ7sP6OuFkU8aJwCM/EerCxxYRwbtf62GkefVg8U6c33MEXnqkVwDVhzWDVFzeF6LBDXYxOssZWbg7+1yWKwzjZoRclD5aZt36MnAD9oKFnro+BtD896v8YNvSfLnvthyTtRqGPh0X2BLryz3fADWYvuoJJtSknGeRo5aAkYygIZtH4xayF1ICjuqoG9tJYvj3z51BrWqeVvXQrDoMA3VcfoA2Oqk1et1pCHdAknGs6zOc686sthwpmo+zydgUQf2fgZWDryt4+gn0GBh7HKTGSulM3XS9jCFGazcyMqRR8GiosOuXrPyqg55cKlPsx7Dwg8Gz1JnXDT4mkua1af8sKNJBjNUxchh/VYbFWOZxpFLQBLcxMDyyPLIoV3hkLP7nGJugyvI4WH6AgLfgK0gZr3fWb1qaSckxVnszMCqIyesUgQ6fcJQN/R8qrUTCNzHjNUouXcdOeweQxVBP+1qpGYWBzEw16H7+HUBtO2IZSdpDmXk1P4wxa3tY8yKvGORxSEVEhxPnzH9i1KlEKdP/3gcteyJloDFafTKnQ9qjMrAb7oLTmOsjoF/jqWy3PN0WDhcXSE78s9eFq1bVXDuSQbGuVrNdTV4qKBr4FDRYLEvolbDlFfX5hr11SmnrFVIly+q01gcA8+HhSR4iUGD5lFOm3txXe0ZYhUkD4GtlXFLDtegOai/Tf2+e8PG137//f3fML967gxb3GpetdJHX+yOpIKTa5mSjPx+2T8ZlWSksnLQO2BbAjuzia8fSyoZ+GMvSPdx1OoYycDyqNOWEQMrj1YR+GZrrPDVANgMi9VDysn/KVXzujMFGfM2QwGRR+VBA+6gr8rzww6QwuB+ZCxi4qoFGCw1lrEaUotTnbWKGIP9h2tkefAZkb+t/PyOdXULU5IhS5Wzh48ZIKZWDTicKWMOjZGlX/7wLNd8DHpccRZHUUkto/KRzjBZIq3fpCcZ+C0+0DSSVJKqMYsntQRMw80MnEcqSc9XEnG4nr4AxsjMlLcbC4O2v1X1KDb7matVgG24kzFG5o/8vTNMIRZrTaMWwLAzTCUR9yJDVcrZK8AWZbBWygIDv7OCqi02ZmB+ZeOf1MIY+DgS7NPIwHnfzqAyO/LzB+csX1f3ZuT9819LQVBjwUqfaWCVSpIhxBBZDW+HKe4dBmrMINeDRQW0fS/D8z25iGkzq1Sd1b8FIOh39YcMjCyPHNZXEqzfHLWAiuq5HxKItP+ZMVfk54fN5f1tLbKNdPiRnqTXXEM6FpTgUAYWsmIeiOk7kbEaBv67OIsdVAu5B66ILbWawEcXe5uhMA3NOxu5nyWOWr/rf6iXHKyqzJy7Cky9iMXj9MpZx/7ISNXZw1l6oauplTH9RlNJVdUcZIwsNPLbBhRs0O5HRqqWaXxvfTEVDFaYqUoy8FxsNG5eqMZzUHuRFkD3gQ/QKzNVuSacdP2Cobig33cWgUG7X6ogA3kbIBWQ4HzyrcuVeSN/aVeQwzVMCwj8soNIDoM+U6lVhBj0ZWOKu5KhgMhjitmI1T2H5WaoFkXPj4xsPCuGw5e7uzHy9uMbmeH9H/3qSBpeK5u23w8Mnqe788lZa8DWyOEKpqxfjdvBFCPo9CMDMz2fazCCHBszlJGbo+GmL6sK/LwLFn4w6P4TI7MjJy5vXILrWCou8jBYAAZvM+RS1Re2adi6g5gKFtfwj11f5+MjqTn+6CmFCHr9ylCdxrAjLPJKq+GMVZCBz0pR4uyXhbC0MkwR+xfwkcFV9IUx8DzgNTb9lDK/5zdd6wg9f2AgqcpY4qv7TiEHN4jUxkq/sRqpnDVu+mytA8+74Yox6PcXI8ng6XkbuqGyxX7qSSqn94IcNLJU3RctAsEiwxhyjOoJJLLq+BiLCvy6tQAQk3zFWMWMEzf/YO5RqGDQeQhHj+Cfi7zKUEGj3wVJERZrB9XqUr5kLfIKFptOzaOcs/eD5DcNkGJg8FwRkb8lkCLuoK/qepjevzIUxsjnjhtKUgPJ6CukvF4s6tVi+amMZawYOAimRg6X0ZPKb757/90wr3aBg62RQiw2mKFKUksx5aNoJZUMbmVZ5GfO4jim1Xg+bcxCTpyzDW6PuaoVVMNRK/aAw1UsTveEBZDgdHrNRR36zTfkPm3bVOr0K8nwdpvBjBXoeVJRl9Cz+sDB3SF5bOsHGZlv+jXfkX6FggQdN/mWsbrADxMp5O5qlLOXQAMOTH1xVJZHZW7VORvD1dF6QbUs8ovbfQwa+JxY1FSMe5EpSaZx5gxGUjO0Cs0ROaoPbCEO+zJkKEu8FA457WeMJAOfkQS7aahCIw9DgoW6QeZ7DMypnPn1/jB9x1GLSflleysAHE4MgbkjX2jX5tgDV/r4LLgyi+XGM5T47GZTqZVSXl0M3I8MBWiMm8LmSLA3qbmyI480rQoxOIdFatB9YVG9wUPVjW4NYxo+Y6hBCMqqA79sI1JHuzOwLHDXDb0qA19HjSxWmKaRSoaRJBlUGad4DVpBldRIrcAQj0dDIQlOpKcqSWrjzpLLDa5wDhqwbYyaj4EnL+yw+P63/+fw06Yzf1BOWB54RUMhGpt2gQPEuQZ3H2Mu+ngMsPjkMSvAljlcS0+yNJd5Az/uJFKdkWVmsUgN3CqXyCLn/saYoSFDfWTgY4CR6gStJjFodSlfthZFmkGM+QLfNAKDVcdqLKzYwC8a6uow+jKSY2ZRycifO8HUxMjDDBqp9NOUqiRZmhVJatQyMqbKvClfbi1SiJzARmYqJ/dHvqEZnrsiQffv6POpNh0GsxATSU6awUK1xLetOZrFBD4KZ5xD+YZBc0UdtnrS8Nx7W1/QBpJxTWyKJKl5NHAX2OoszmcoIoamtXKV78OQkY6jMjvwt5VP/GAAbDWAXPna7rczVKE6cVUxBQjM19V4XgsLWBxAX1eRP3SCqRuDmxgqZEcO71kbi3U1KlkiyegZXjhsPP/6xGcwWyOzYzPJyBGLwRRhcV+ckxU4ZImd2lcSdBxHJRm4HZzFHnOo+VjaGW4h5rBRSh9iCFoNGZr2w+IjGIrQuDEcgI6bbbLeVu8zVlAlPe8GzP13f87DYQEkOJCZytyBzxipypiuwxiLCLzOGORO5GAGLasybeSvfYxUV/5IVYFXw6GQHlOp1exeJq7Vk0zr6yxY1NEjBXzTqibGtHuTQdPrthpDJTlrV3Qaw3ljvCqpUUlVH7SCn6UkQ9wKtgCDrWeWShkhcvQLF0EqWKzvyzRyU1iL1SbGmE9nb7aQ23FuVBYbOKSP3MG0gKCD2xis9fD7P86eNXUuq1ROfv3dwTNIPSTDYpN3HvuVgVVG/uYgVdg2OC0EFhg5tItUYXFTTJkZQh6G8DpaFdEaB6WR+ZVjlhIpwmC5pipU42plsFhucox1FHiNcXUkz1SKPwyjkp5Pw6KGFpcz9fwIy4zTMO+1a45ZbYP7w3QyMKRpGhlKkSRLmpHt+YSRAsR9y8hsX+IzbW2eXTWSVDavA2tk0e+1OVfkiMVgFmobp1qURl0H+4ao1aU8DdhmBkklGXLMnklldil83UUMMhtwJn011Hiw2FzigA2naCwi6O9OJB/sYMaMwPwx+kOQSD4xsgT+NYtaTZx6fDtIAYIl5lQTuEUGLI5nqE3qc0X+1V5M3Yi8laXcyzzBUPYwXA2M7MhAcuYTIxmVZ2BXljjyx0hOI8k4leS08d+OY37V0gow1Rk5ZE5QUqOO8Jy5MRLkuITNjUw9/1oCBhZ3sznNE/iMGFmIiWn1CGNBkeOWxTLjtboYZ60kuJPNIaiqsmLkB48xkBpC0JQPwkqGGFl0BGM1gXcjySEGWOKisYwsMvJsMVWIuezPQFLJz95RzcGoE46EywegzfGTGJhfS7y3V+tCDDaNrNLziCwYPM+0Jqq5tHkgDOq3w+/UMuozt79T0qhRT4atgcVljKPeV5JMJ7+8qH2FgSRfPGLAkRdfdO4e6xxzzX4DVrIr3zJbNQfZvEwhWGoCIzXyjw9HjxzaVUwlh2dYalL1HNwRBg5HaIhlqmXKE+GwMDdYZBa1GOXMFYEHmFajUU+QVjhPA6vUOHsKK0f+3gcmA7A4pbrIb7s6UybGJUC/a0aSyiIjH4MIqnA4XiNV9Yqe5zHkoZJ7IHHWWGutMc5177v47SUqq4x8rhuKdbInYxWB21cyfX9SX4v8kT8bQd0arFBitnLuf5pJqm5VC4O+v5N/vMNYKvG9pRY556NAfvvI90dY5DfAIIYcYfzDEFTvcCADqaVXL4+HnvNDIlJBLN5mJBl19gGtAEH7PzVGVlQ2rQazUIORpxgK0rg6TJd3GKsIfAnGYpWUVTF3ZPMqOWDlWYYqNPAQNADGWgC9rplOppGF+rCHWFRr3b30VM59cmScwxBzMOic/ZF7qY/GkpH5NZZONTAF4RKGfBq4eQU4bNzEWCeMfLcVpH6WTSuURs5s5jOHfs/RfSCFibHvMJBkJHmzfEly3kmt0QBJbJIkibNJklgrDfY8+kqRL+6wAgoUuYuequmXP5ceHHOjaWWtlQxjBzGQVDL+uS2swYVs8kqqZkzpDVm4WdmXvii/GhIsNjLGfDGsCyNYvrka5ehhqpUChywCyYGB6qtgjEO3hjMAFjv60h/IEFls9NwHVYlpuI+pksrmbZ9mlZH+ivVWWmrAgAFr9e2z6WWfkkFZZeTpMAaFivT6lTEfPfcwDVbKYLH7hBjrQzljR5i6sdguKsno9dmD5/GzVniAf3atgZGlxjOSgZ8eP4uPPExfmrEv4MQKqjRYvVljBTItjV8Ttgqxzr3AwPJxkbwVFY1xttvQMiU18CgkRnoNj4FUZjcuvrBz2L0oz297wBj3UvS5Ap+BgcVWsYqgHy3/CWOllP+ByXUAq6Jy3pbAMjd89BfJoCxYqdd3EKkGgnZvMzDG7zbafgxf+4Cag6qcPm701KnTpvz152wyKquNOrKXMSjWYbO5qlUdCEASAQCHA+i1Lhjn7Q2L+jmYSnqSI0cGvWy12+fyj64whSU4OwSWPbX1bM6mRp6OxKBAg5XnqeZQTl/XtklckljJMA4ALmXK+Nnw5z9Tr3PO3OzuL8/rAAMArX5iYBrIyE/bGQOHIxlUOeJXksqx3Rd20n5wCIWo50vOGJM8wjRP1OkrioXFUYz5In95nnk932ojOQyWncVQDT1n7nHSTJKhFFi0cto+KNBgl9s/+LGZMRx4J3kNNo0xD9UzZxpYfcq3O4pUZZyz1iSyu68qcsyB66yUIFMacCfTmoRYwfN9uLoRdP6FGjn16JH87aF0bjOVXzoUbrDeNEaWz5xLpSp/72Ub0OfIdtVJn18ZcwT9yiFbBIAFOm13yGZvMuWdi2268R+MJCPJs2EXWXbxzW8PSqZKBp4DB4hNPqPXr876mcrAnzov5AQ9ppGhPKqqVtBIz1cSIxZLfseYI+VtcIDDyZVCLKsctMI7bZADxp45O2g1jCTpQ2TxGvzucFKdxaGc22v/OQyNLJUGbvkO85Eao6pqjMoCQ/DbwaFaQcWdNVZDJTnz5RO6QgAY2+ELplqDOc0VAo+GrZ1UbviCgR+ujdPePuw3JUPgTzDWGmuliORzBlZUqsawNgStX+PyMFWgASfSaw6+t+Q6J5y6z6XHLZ9AAPTY6xOWp+HjHuY+KqmRoVkvQasvx/1FkjHGqFTdVxwAhwtU09e/Ybm/vs1CDiLL3hSYqYHR+7ScOrpRX20QgWCRb9kcyBCCb47cWRxgcSA1q3IMZRUDhywCk8Nha89YFTVGZS21ia8bZ1Cgxck/9X240ZNx7NzGeaznQJ4Ig2oFyx111KH7brjUGndrZNXqVZmuAAsAFquPYIjFqTIEkpHvWUHNjUGmxUEadOYRm3ZvcDcykKQ27ohsV0GMsdZYm2DTqMwdQ/xP/w7/GlQ6rZUgvzEGmzVpDrJp9BSWj325O6yc8YdnDMH74Pn061RlZuAF2FBJH8jY3KxKxg1hAVgczKghpmScPH5bWCz8N7jzjcE/vDV8Dmcos+c9dKzGe2EFcNhiHOkDMy90RgCDlT3LNZx+NmNZZvNHE6gkI2etlEuk58VTtDoqa6qBny8uBoU6HDmWZFBGJWMdKUcfAYtqHbaZSpJhbspiY2j+lzhkWizxPBkLqxh14mowNRNI967denfr3lFeY2Dw4/u0PSxElkdOfvT8vS+/75TOkKycfX6JMZeSZOOUEs+ARdXdV3goRlbpfUw9eS5wGBmDkrEp0JOBFQMvw3kxRJZHT5JxOxgAgkUnUBlJ+tETt24BWAGAtui3xf4b7n3K4/dfcPFFF2ydLPkbD4CDSOurb7zyzp/IYZ9//cKV+yJT0OUPRlK1tOf1jJoV+c3iTzOQVC2tA5sDAqz5LrWqmkbP8GAPGBRrsccNt749geWqrF/Pl5aGoOoGXMmmECNJLYjXwKCihTlmEkOeGEKIlQLffylq4Pc9RGplZMWnvv1y8M9fffPes80kA4/uO6hEzcj5+d6QDNun26qrLrXW2iu8z8CcMXD6FA1kLO0uST7B4o8Nnk5l/qikks3xHuBQnyrLVUmNLFeSGrbBQCrzBl4EBwAG19OzXDljhRYAYJwz4pBfsNiGrQVw2ISccNGim2/et0v3BLAZMHiFgUplicqcc2amLA/pvFVh8sDYth81z66fkJKT9gIMatlu6ZMbQ1TWccqfOsOiarHmEfUkqcqC4ybOVoIxWP4jliop8we+/AA1cvKyMLVyuJH5A085j6myovrgvfeM/4YFHLb/87cJE0dPmTKOkTmVHLfWaeSU0Zy7JVwV9i2SkcUGHgvX83efZuRVJZVDWuN4xrIYy1QbN4Ups3KApkrGEHXemi0CACIwLrGuwbokSRInBplGug8iuTXKJXHIttgvpD6G4H2zxhCiRu+j8rsHvZKBHNJbJBfQasPuTzPUg/rgybGXLA5jULxrcAK8wqhe68Zz+sZIUKDDPUzLCg+8AEkOSIJ+3zFU4E+vPn/H45WonD2MkeOXqoe9mlMfQgg+VZanqVdW3cxn4MruYsXInMrfTunp7pzbPHdK4DFI8sF949PIYlVnbwzbfSgDqZqrPPI9afVUlmpZ4OMQZGCDNERy6uhSHNMPpmWQU1DRWAEAwaJnf/bBcjYxIoLKYlu/yQLjvAufoYbIEc+uB4Oqj5/pYx0oSf5+xfKAFdRWnFn247kkQ6iPwL/WhUWBIm3eoa9J1L9WEpMDcFh2JGNZ5Kvtga53UbNi/L3/AE05rE89bN2oypoHXgkHsXgkNqtG1cicXn9ZClt+xv8MIz3/DVeF+YKRBUeOXALYYq5qhlYR+Do6D2EooypJz9NhMwyWmaAhhjmN5FkwaOkK0LkjqrdY657rN990893ve2HsL48/MqQ07J6LPqcP9CnjXUsKDKq0WHYmSa+10VDSsQdvslU/wAnqseOqA04aR/pYB5GfLA2LIi1WmMpYE3q+3kYkDyzWn6KRpOqG3R/7cTQre77zr29Y4mPGSO3211CFahFsXB8GcLifKauN5O+d9k1nXPJGs9fAfasQLDKemkerEhzAoCwy6MWm/Z1UUkklyaAHVBBp/w4DqZx8boORFg9MAkh1EFTu0Apos2RPyBljp5DkkP0Ba1GtiNvtlW9nkD54zRO91wrR+0hOXhkAEoO6NACw5EO/kbFmQR9rC4eCNmTQGvkLxSJ/K5zLtIy/jiAZKlHJnz714Wo41O5UetY88o82AJDgwuoCB93vH/vt6GSLmYwadV8kuQy2jMqiA3/u4LC3xiwNmifqvBXQ+T8ayFiKVFI13SBHw4s+fP5u/GJVtJBFUKTYTCOAMQCkwwrLrbPnNe+f1RnGCIpts8El00kyZKsqSYZMln//xs5IrDWoVzHWAF2vH85Yg6gaSvy2nTgUdRo9axr4RSsjVYhrN4iemSFEVlY237H2s+QzcFKrBCcy1MOfHSGAxabzqPkCxy/ZaTovwcmz5nlGjlhMTC6HixiqUq30iWnAeUxZIVbwgYx8steak+bNJOl9pGoI3LKSxUmM68uhW8BJy6jWIoCIILsdYFGwdQLsdM+eV05nzg9vOfYHZsZvbzp+/V6tYVDvkgD97mKT10KiDyxv3AkOhV1UK40HwqFag1VnMZKMkTk1aOMnL/zFx68cCItaW9zJtHbKib3LHA5KA3OrlvZHrxMOwVHKZ19l5F/9kEuMvFZACJUeQys8Vimv+tSHRo74njGNwXtfSsnAh9tZZItJzrimhwCC/y6Ntc7BGRQvzgHASjd998M7Hwz6ffrkqQcCSz/9xFmfvn78Zg0AIA7zoUnQ9zcyaoXovQ8+9SEEkqMnTfv25jVgUdxVNVI29xdTFSwOTmNkfiXZPJ3Us+AEdXBffYwvE+nwEX0VcQ8kAPaNmk6YmCpnbgybx6D9rwVUDjwXrXFnhahZGn0gqRz1xAifsuK06VOfWwyVssUK/hsV1NhYawDTFkD39ddZu7NzqGytFcH8abHkGe8qg6pqjMw7/q1jl1593QQwqMHttVsTBcDhqCavuZRz/4gkY+QlqAOTPEdfu8ihCQCD5aYw5ovhOJg+x97fxEgyRI5YDCZf16E10LgjWsnV9GXqfQiRUUnyi8ffnvf+8niGnD7xp7evPOOy0wdsMAAQ5BRr8F+8cQbWWmQbZ60xzgrmZwHa7jSOkSGQv95zz32PPHTJTicfv9XSbQBAnEHxBo/7Zp+m3qdpmnqfpmnqfQghRI2RGuOotpACJMEj9Hkif1ziSIb3/mA6jyfD1cqg35+MdaCTl4CBwfLT1FfBKWvjMpJKKhn5S8d8FhvNolanGepLm8Hifpa8956Zkdo0fuodXdC2fzvY1c84bIVlerVBthX8jSgCwFhrBZkimN9NIlj76znTyeHHtBNBZeOMtYJaWlzMwgPpQ4k/JoXAyNKTVDM0BFU95ODmp/rt9WtKzjyxdhb9Z4ZQnapmqWr0PoTAq+FgsVWMrKxK0vNs+S6UlJlR/6jCYfcQMzQXqSFEJTdEh1OnhEiSM7965bvXj93slJ2W6tRVYAFYZItLksRai7+7xaL9Fuvte0BvoCExxmYLam7Q+63Pnrzo4pfev/Lii6766N2Hrrzhxqc+HPzl4C9GctwwkiO2gKBQi+eZBlVVkgx+Ni+z5wVyxFMbQ1Brg8XGkQwhKDU7hkiSIahGVmya8AgcHI7j9AnRh0xSQ2iK1+BPTWPI9LwCFnkTnEVPUjVqmarGEIKSZNMrA9tiNZLpW2eeddKGbZCgsohYAYy1xorgb3ODTIu6b9MZgGsHAB3borxDt67duiy50dKLb7XplkuiaCPbjyAZA5uefTMw6F/7vk3/6QVLABa1F7PLa1NLJOmVMSrLQ2NTZHmcOu6zC3fbaos1ll4cAsGyt26yNyvOncvy9Hvmfa+NSC6HG7Q5TT0ZYgypZwgsn/vKux9vmgBovcWORw9oAwBixFnrrBHB3/birEsM6l4EkiQGLkkcxCaJM4LctigIOp/y0wyGxm+sbHTcdpfwi002W8MB1qE+pdtaJ7332TQ2zY46b8708c8evu4yK2078Ihd9j1k/a4dE1Tb7u6fPh70xumXn7L40gcOPP6Fe1795KETrxk97NehX951+wHtIKjiairJ2ZOYOZMc+97Z5+7ZTxIH4wSZkiSJFRH8r1ZEABEAEBEAkmmsMdZag+IFaLfBAbtvvYUBgANnPNoOgDWC+jSC8gEnbrfpHnttvfn6K6FaW25MhhgLNKDApXt06GIBQFDNiemft59x1marXTp58m+3H7vRwfuvgEyBFQCw1lrB/+rFoqJxptMK7cQa1LMYaw1yWmuMsc5Z64wIqrdirHXOibGuogUAsc4KqhS0XWNxZC677KLItM5ZwT8FxSaJs5iPxSaJK7cWNRdB9daIERTtGhJnDQCXuMRZ/FNRrMwPC2yxBpnWGPz/pzfO/BMLgBVA/lElZpPnNwUSC+dcIv+QstiNHLZhN6AHAFhnnTPGiED+2bT+rBJ18HW3fXvtjtvugdzGWWutsUYg5dYakX8ICXoPpY8sLzWGL5666cbDl19uk65dGjoIKjuDys7WTOw/YQz6DWPQkKbBR1WWN86N06YNHv3yJTvfeO+By6/dtzPQqVvXbhtvt0rXLoBz1jnrbEFiAWtyiPxjpe8fDMxU1VDO/NNKQz+75elPvxr8tXLmF5/f0h8VxVpTANBuVcDYioC1IiIARCAi/yAZVqmykqpRgw/eeyorxpQkJzz3+GfPHrX5MVsLAFuNoNtWz018chVUdu1RLtYm1iYW4pJMa8TIPznEyhP01VQZNYTUhxCCMoaQMjPSv3jbKSvC5BNp+EBJzn7yvqN3venE0x+87fNhO67Us0vvNsju1haVDYy1zjlrnbMi8g8LNOA6pjWpPoYQQmRQkhM3g8tl0OkPeo3MP+frL35+4757L338kQvv++qdGy8857gLL955pT7ogmqt+V+E2IpGWhgibV6nr6ucwaf8awWYfB1+ZSTVZwbvo0YWmo4fPvi3j94f9M6Zd3z8ztXH7Na2c3sBEutkwSPWSQWT2L9dDHLaJLEtCvT+lWH+IOk5pJ+YfEPK8quGELxPU5+mPvg09T5NI6v9YfKoF69ZAwASZ+Y3qcIYVLQOf2eKNYVYJANv2+mCB2674bQVAMAAEOucbRH0/X0+Yom3I1+7X6srWDWGGCp7ZfmE6x88rg0AU5zYciPlxuZ0RkSMzXQCiLGVDWStLXpBrAXQ95z1IX83iIgYawXFGvR4lBUnPnLpVevACFqKBov9yTj/qM5YQqSSxRIj66T6qBo8Sf5w+3790SDFSIJsa1BLaeOQe/sPp8y7paEBaNj8nKH8QpwxNtNYqYkIxEhLT2ziEleEcc5ABIB1Ftl2101Fqkqw/W/0FUly8hbWJr12v/vVHWFaAEuOmZ8YeA1sJYet51Hni8yYpoHUadsAphCg5x5X7bbppouJdO/SY41jrrj95t0222KdvS88fNUO7bouusZ6G+924m7/fmX4l889cd+91xyyz3Hbbb7JjUoO6g4sf+q3kRy3n1iDyuKsc85KLuuctc45a4wVwDpnjYgAkDIpb/mIWCPWOSco1jgAsIC1FkCXbj37bHbd45/zy26QfGKx4Wx6klSS0afzeC+6vjvXk2fCLvQsVp3NqKTOJxonrCW2QoJ9GOej8hA8J5zZEa4AaTPwe5aPePbZb7743jPvvA/e+/K3EovVNP540Ul3TCVZivcDrUznNQess866yy25mkONG3q3Q0WxAIw1KDfWygLA2GLE1okYa20+Y42IGGOtgUXO5Y685KjtG6oRoPPuG/VE2w4ABlz40Odf/zCU5UN7VOGAnYfRk6SWkYxx1PKXkl5fd1j4W+zGNDL1wc8f9DwFSY695zuSkXyrB0xVFpuTPvgQmKnBe+9DiCF4JUnV4L33IcYQfGYIIbCijyRnfvjJ918PmTxt6tRpY0dN+va5S08+8ugDO0CyROTUN667/qobn3nq3S8+H/Td8B8/vPPIfZbp1LUD4FoJgIYundo1oKZirUuSxFlrnU2SJHHW5JIMsc4BzlljDWDEOWuTxDnrDKq0ziWJs85aa00lY50BAGutSxJTJsgraNVn19UX2emYR9/8fAzJxmVhchlseM8PceZvH/w45M2jH5nGzOB9DP442DwO5sa5k5q1LPfP82JU3Re2JbAffZhNklpd8D5G1aBlWpi+2MpIpT1jhur8xFjikH/BSVU7pCnLo09DCMpsJaneh6CqLDimqY8sPPJSmCyLjeaxwMapM8Y8/cCg319+5IGHfp46YcTge+67ohckj3XOOWutsc4JinSSIdZZa51zDgD6LI9MayHIu27HPNYiv3PWWuccANdvw61WQ06RfQ5ZsnOn7n2W2+L0J16/f8hcNs9SZk77z+GJIK/FxrPJyMppGlIflKTnY2JyGCz3CtUzt5KMJFXDRtIi2KCx6ZjNLrj00OepVeUMwStDDFqEck5/2EoHM/U+cr4P5CkwUs2GgVo2P2sIIUQtj1FjCCGk/KsDJMPhYJZ8CDFkxxBCUBZ6EWwlI8gty6y22RkXHL7F2gM22HjA/uccd+gW6y8FSFnetmtvcu3Qyffssly/ZRYFOrXa7+hlN9z/gAO3X3Pne2ZvBlsJ6L/7Lsdfe9A6m6y//vrr9kLFrv13fvFPcu6F66+47cUXLgWxWLOZf3366Te/j2e2kgwh+Pj2pqhWzNNsDqrBhxBiiEpGJUnV0uawlSz2mMCgzKm+1ESSUalaGoAWACBrrobyhh8YcymbDtnjtp9/HDP30mdJchZJahHq16xksdynSnLe1KZCgvep1gljSPeFySdYbPb8V/Cc7hWM9BrCyKpVVYMPMQQfomqMvincnsMA+z727HH7bXPQjgMOvOrlwWMmzSY5Z8q0GTOnkuTc6aMe7AMBTKctjr71sw/OO+amN76fMosk/ZgRY4Z9OGjIjynHzCTZNDklz64gYq/6dEz0JKfOmj59+rRhl9z+0aB3zz/11qETUjJ6cvq4JvJtKxZXs4mZPvjgo1KVJD0PRoOt6jtGksqcPpZ5PmeNVDDYfh4DSapWKPlYRkbP8UvBtAQAGJe4VuYlhlyebwNok3TogZ0HvTPo4D6XDBlWohYQw/qVIOiw3603HLxC66MZqgusa428ObGSB3BfMC6AlLMXqwCHtxiqKzLwukqCTk+zXKmB2T4NzIypDyT5doM4nNfUxLw+xFRZOZAxBqU262CHTIvtSUb1pcDq1UelBpJN6dNiBM/TxxBCiKwy8vt2TvJZbDRblarMm5ZpiHvCIduY5CemzGD16vlhR0iLwFoAEPtWFSkvkVYWAAyyu/Y8pjFqVZGNq+WAQfZe9NRYBX/84K2bRlLrhBp4KGwui8voF0ilVWGyrLxXH5HfCDLFdHiGPoQQGckYQoiqJDWbVNU0/tJWrGw+lD5kR1WS1BhjDCEE1ajZkT/ZLCNPabOqkpodQ2VVZmrUwJ3QgHXHRWWxkRfD5hLT6m0G5tCoJEMZZ64LWwmnlALzalBSy6KSni8a0zLINualKjwPRwIREVhnrRUHg4foq1KdvSJMJYh11jmsNZeR5eqzQriiX99TH5ugPoQQYvAhKKk1oOqEnpB85y2gZnWHVMDH9UGNm8FmSNsP6JmtLDjwHjgIer9Ez5orxy4JA0DQaRgjax74e184bKZaWCxtDpvH4cLgmVtJMpIMfLPBINu5Zacyh4ZAUpmpJIOeigQtiperukGcCMQKssWZ1T0LaF4lV6bB0pOVo++fQyW1TDnu1l8aSQbmjD7E4H2IWgyVu8PmO38BNbFLnlvqJMYdsmCw+mhqVuEx7gALY7p8p6F2VL8ZLACD5ZqYqbEWKZ82xmGbGIqi57uJkUoGS09lzFHyzBl4N1yZa4DgcKbMPeWDqfSzPDMjJ64I27J5t7UAAsCWGwOLY2KsKvCPvtVZrJ/qjBOvTqPOOuNTRmZP+2wC+dMXX3354/SvPh78K2sd9Fy4fBctoCbkcDi4PpTTekAy4PA0Q20ix3aEwLjbGZipWgPl3BVhMjaOWTHUwvOTDnA4g4FFa/B7wOVZZV5QraTMdw1smVj03PZbjRWCTjnx6LWxbWnm4BnUrPH9Wzaq01eQru2x1J6dkN0gfUczVOX5nBipbhfGxrFk5E8nTqJmpHpep+XW27h3l25dey3frVPXRdfZc88Nt9zh2Jc+baQWwyuqOXEBNbtHnmMZ62Nsm0pW/lO7vxwg6D1XmRlZ06h7wAJwuJgho7Ypr7MObb5kLIyR37dKXAUx7T6mZ7EaD6yA1i80snIkDwbQgPO1MZBUUjlp1ZYNIz95edpfzw7h0GP+feyma622NMwOjVGrCqUjkKC6w+jJQDKycuD1KNaYU2Is6E0xkuvUOlAffNTsMs3Q6L3XoiK/aEBFh3MZ6mNi+wpi8UZtQox81Qhgkg8YSCpnnjiMsQY8DS7jzHpQTl4TDVg5ZS2V+wNSweLKqdMnFOF9ysPhMjrf4DVUUM68B0lije06hIHUMm3eBa4lAXmvGiozleWleX/tjVuYstrAUZ1gCjiKnsryqDmelsRaKTciYmxFtB/MUETkT4nkMbgjNmuNIvOrKjWEoKxp4BMwOe6uh8jI75IKcLi7BjFE0vMCWMDiWHqW+7uHV6Ux14mwACwOpNYu8NtWSHAKY0108jWHVACQrPPx5DRoVST/6gUBYOVwRmV24E8bdTQCwGGf2VFZriUeg6QFIej4J7UKxqAxREYfQgiR/o1p1KpSXti2PQo4hp5VB94OB0BQrcgyI4oJ/Bgm39UkQyxAfalUUpKeIx8857wvZ0ydFeZNmRmVjCyfM/i+Sy9tohbj+Qhsjv/UAxn4CAyyLY5iLCqSfGWw6tlZuzBkZKuSVC3zpOY5rsJeWgeRE1dCA95nIBl8LIZUXgBbyeAgVh0565ybz1wamQ57+sjsyBHLIlss3qR6DdE3c9giMC0IgyVLrHFUFpjyLgzcFqa6I4uIzbvYBmutdc5Z55yzYq1zxtnlUtVi7odDrp5PfHvIdmOoZZpDI7M93+8BIOnaZdH1l+rQe6Nd99x9w72OOfKYfRZJAFzJtKhrK4lp932tYjx++/c15Z05DNYKLHzURw+6w8ids1abSc3wkXk1RM75kZUDb4MD4HARY+0YeRxc9z/ofQgsPk0PhKskDtud9eRc1TyBNwOAlFmsN0SVVCVjmL0zGiQDRu5mVJaP2xUGLYplfC2U745iDFpV4B+94CyqNriAoSrlXw5FHxJiQWfngwDABWlgedAKkXz+7KsuGEXP3xeHsxaF2ta4mL6YwIMrWaw/PcQYQgixII3+OBxYKsXbc1jsHLWYqL+vCOBM/r4IBDDoN5whIzNtzCL56uZLTmCsdDUsAIsnNNQkZDbxemCTGZEkf331D2oxgW8aUwkQAC/Q51BOW01aWQMAYrp8Qs/swLPQgGyR5CM2x8Zv/3r3nBVg0JIU9JlBrcWIWVRWHfnd0kYERdxfAFn68pUPnj/3xY+ePfOg/U86auAxm/XYZau9j1qi7yVzqCxU14HJBbEuuYjUsuizlI17Jkvvf9Bo1RGrwgIQETEiYqy1xjrnrAik9VtFeW5XyWCZcYzMjMVQY/rtpFIjz4Ot4HAyQzGBj6NVK1yfvtshq++wPIFXv8pIRk4855S2OHGOaob6sF2Gw1ksxahaWMXhawNbNHPEKWfuuGjDQAYthOrXh80B28o8wDRH4CfOCDItVo4hklRl0B/aWlMBRq4h+Vz3pdoCBi0M+xVjceXKqlXnrgJYK9VZXExfQPXpLI3knDksOOolMKhWgDWHUVneVKYcv/WqrwaSPpyMtihc0P0bhiI0+tJ6lWCwxw8zxn3+9mXnDqEWU3H0imIqWOyoStUCIn/phgZcxxGLwpQt9icjNYtxxFwyxpSP9Xzys9EkYwjeh8CmpWAAGCw9jyQ1FqAhct5P3w96+ZKTr1wCRtp9cF83AIIDCgt83VrJAYuTGMo06244ZBucwcAyMvJyOFQWdDn2th+PAOAsWhpdRtdGSca0isiJm6y3DCCmKoMbiwk5NYQQSFIDGbUQz49aGSmg8ynjVKn68zU/UknV759UMsTAP7qghhbr04eqI8nIj9saUwGC1husCADLTIqxkPDjF19+9M5dq0BQUdCvmUpqdapzN0WCxS7f1QBlvf9giYxlqsxWThxGUqnM/vVECMoNjvt5xNg5LFCV5LB+rZApEPQGrLUNcgJTFhziGTB5EhzCoKSGrIcqCbpOp1KVpHJcP5EcEABtYYygpWmwVIm1nTuFGqsgOWfqmDcObwNTjZiXGYqoXklSlcWmvBgJqhVjbieVVD5907zIbA0kA9/Dfic6KcpgxbEsUINvfGVZGOQ0AIy1rXAWiwh8u2ePbp3aAgY5jdzOOHU2C/Q8EQlyWnMaqU3MbvaMvONMRjJGpedDm22105WXrL8IKgrQe4ml+g94mjFrXshQ5ZO/RT5pnXXOCsqNALC4m76oqHNXEJvD4R6mrBx4cyWDqzQyO+UxMMgt1oqgBWqwVFqj0aOoLPijdWCqgPuSsR5qqjpngNiqILLKXVFJUllRU2VWu1ncCK4gCHoffPTAY868/P53B73/wXMnDjzylFP3/9dG6y4OCHKLswKIbfOdxiJeQwKIs8graH3Cnp16vsJYVcqTJYFJXJagYZ/jd172bkbVprMPSTXwsEM0xkgy5XOo6CoABuV9/mSMgdSx86ikep7Z9VO+uo0RVDYCQND5M4ai6Hk2cojBE/Q5lHvCZhhZbjwreH7Z2Uo+AIKWVwzKnKo5VGMI/L2PNVXYT+e7lFfBokCLHTRmxAoVA7/DMfu3hxRVS4NCLfZiWp1yVD8kIihQcEghN8MhtwDAQPrAm3u9wUiGEjMDf+ojiS03yCvGJGaJPxmZV3lx3694R1sYVGuw5NgaRB3ZTqSCQedP8yjn9IFkJNg5jcyMceoAWLSIa0dqpepLvAdOEit5PitE60hLfKfBShFGtg5aVn3k8J6orbhsa6112dYYQcFiGl5nWhWjPrIEChRrHA6hVhU5fimYfLbBdfiVUTlsHElqGrQs8u1eMChW0OcPxicOGUbN8Hx8ubH8PIFFAavMYSyMkdfC5lhpnmolz7uMQbmRnh+xEs+BReFGWlCZIZYp/xhKzdOUMjQfCYPcOTTm0Kh1EyNf7AWDYtuOpBaiIR6CNlKLejfo9SK1KpKNZzpTFWBM92GMVWngerC5IFbuZGS5Z05l0wpwKNrJHZx84JVemakcOY7hdDhUb7FxjFqcxqbt4CptpDHX0bBZ5ilGZipnLWqkKDFoWdZBZHbkR9/k85GquoU98YGtYavLGZX1qtEzvaQtLApO/mAshFH/Wh6AtdaINSJirDEi8w0Muo+kVuc5a2XY6iwuYmB1UVerxpiLGEhSI6mcfM75c1QZeRocCk+wmwZWWdITxNYdU77SxmRZnMaUeU6qAPszQ6XhnVCEWGsBLNMa0rIo1SSWqKc/y8iCAz86jNwOrhrlmNepGeSYrV9nrIMQyOE7QwyKtr8XxcBPF23XgGolSex8AoeL6auLHNzGmqosDm0MWgS3qMJiG/VaVu75ONacTI0c1UNMYWK6PsUYQh5Vz5NQzHpBa6GhtCZshsjT9JVUGzeAKRN0/m5uU1bgp1ZQrVgHALbjcWMOhWtBOBzHWAvyr3PvmcHMGKtj5OhXB8KgYvJtRuTXFzBSI/W78NWKr9VDYBz1yvJoEBTebVxhDBw74t0jNt1i0V4rLNqlW+dlVll00e5tAMh8YmTl6apVaZyyNWw1xiwxg8oCPU+HyyfvM7Cy6qQpJDV6Ho5afM7IKpVTVy1oG421oOftMBlw3zBWivyrb5bFYWyKlV6RKsQ5C3TdZoN935iQ8lGxLYorGIqLHHL6Tq+TmlFt1LI4a1FUFnQcnpH3rdNKbGJd/rDXkoBF4Va2icrCIzN/+3Hmb1989em4eUN+++btKy/dCDJ/wLinWKqKgSP7iKnC4l56Fhn4EiSPw46MzMPw8CG/kORrmxgpyuIgRlab8iUjUoDBTfSsqTauAZPR9tc8gW+3ESlzuJiRlZ6AySHWAMBKx3xBT7LEl42RlsR5RQSfpbNOvWo4vbLIyMzI91/aFjbDYMlp1DLVwMgJv/K7sYyqtYt8vBdgBTXAbhqLo2oIIbCiMnNob2PmD4f1J8dYFQO3d0m+BDuUohainLOkMZWs2WScao6gf62JIyZw7OQzEwgKNrLahEJug0OR9iPG2gS+DCeAxTqNysopH4atcAVDJb0pF4Aee535zngyaAiR0/aERcvRYN3Aqj0ZGLwPMZ1LehYa+dibDCQjuRuSCmt7litJpjzxXJYra+55F5AY1FBMr0GsRXYIMYTgo4YQfKk0bzfY+QMOV9NXpSGugvwWS45kYLGRZ8BVMNL5J3rmibsu8SN5w6YHARZFW9zPlFV7XlqQ+7ZWGuduAlc2kDHX3XDIkKvy8BMHyRJ02Pf6sSSZpqrKNH4OIy0IQZ+mqgIHv8PKqY8hMoQQc2ngd5t9G2PGMw1GKqVlylIzI//o+j69sh7T8MUSTlBLh6uYss4Dh3QTM39Y2TTVqhj49N79IJUErtcQLUzHrg2TZXEmU+YMfAWn/Bl11669xKDwBLdpIccjKaTT8Fox5TOtDeBwN0OOyKOQZDTgwUoaZ51jBJliWj9KMsYwJ5TmhsgZE79qJS0JoO03jLkCP9u2V7tX09fuuPe5N8fMY7myyhD5y4o/M5KMHNMTBhVWL4scc+NkRg57WJV1GrkfbE0MBozXWGf0PAR2/gAavgghn0YyMv4LroKRFd8Z+BmLoufrrY2UGaw4VzWHarq+bdXzZf7eBxa1OJqhKg3czxRhsHYza63Bbwgr0u7TMm1WkpGvd4Ips+g9lDHL80JUslhrbkiVodn7OTMaybT0HCxakgbPM+RKeQsAt4IA1rZf7Li/vvvjqh33PvjhnxhjBc6ed+NxDCSpHLeYSJbFrlFJ5cThqqxb5Yzzj92jPaQmYvA2Q1Ux1CjoifONxelMcwUlGf1ZiUPFBhxIVRbu41vtnTOAuA7PMTCvhs2B9p/79KxWrgZGlhlKrSbylx4whawbasbAO2AN+v3FSMYmkspZuxpBuWt9LT1JzThBOiDb4UAfSYaUTEuRjHy4pWHeqMJzoGklgFgrANC3ba/WWO+sVfaPzA58b9X7mqhaRtWtYbMcbmVgTu/zhaAFxThhC9RcrLxfQM09t55vjOn2EmMeht88Y9wXpoKx7d+MKWvAd5DpcB5T5g580y7xFsmPOkOKg8P1DNUE3uaWQ4EOh2usmfKPLmKx5Gh6Zmvjx7f1hgFgcUzwSmoIyka+0aqNZFn7GD3LNZIMDDwTrmWBC6sIHIgEYgBARCwA677ljJn84DMqycgPHhrLwGz1G8NkGOn6PWOZallO9alPSU29FkHl3GMhtjaweKcq1a8uKVFrcwHMfAJBq7c1ZCkb71n50FRjnH4GTJbFOQysoXLeoMfv2xHW9hoWQz4qv/qT/OKUfhDU0MiOUauJ+tBTd1pTxMUMNWPkHmiFC4InNYMTZg3rlWGw2UiW+cbIRl5vBJmCHt8zZFFJDTpicZgWhcXu9Hk0Nv0LDnmNWDHfNHP084svO4vKbNVKYaNK6PhLVrmWLrvAx4xIkr/9WCIZi2AkL+0AqYlB799zqJKMnLDPSao1CXwCdn6Bw5qqWZ6vL3fTHCU9/2ONlIlZbK5qLbKvhsPF9KxWSX27GyCoCZYvsVolv18aBVgcx5grxkIC/2OwPyNvvIWc7kkGftMgAgCCZb5gJGMMqv5g47IMFvuTkappU9RSpAaeCYuWheyRL/D37mIkD+Cw4TzeuyiwQgUNysqB58NlwOFqhgrKmae8QKqqUt+98qNHe7bb8e4Pm6haAKPywxVharPESMYKFeeWWOPAp2DmG1h5jiFDOX4qy1M9GQ0oT3AFI2ur6ZN7GoON5qpWxVIc1guJoEYbxmpUm07HvpvAVOVwA0MuUovQUNpPjmPpePcO07mxTO+AQ6bDdlFJUun5TiKSJV2+oFcypD4GjfRXOIsWo02SxLXG1dU8aJ21ibVWIBkWAx48DWiLJxhYfeDDlSyOYKxAek7dZUgg1R/fFh0BATps91kIRZApP20wzhRnscokaoZyzEQqy31GSH0sRjmxJ2T+wVrzopaVhzLPR8QKAIet5mqNlHP7whr5hIHVB/4bDjV2uI6hGjYOfISDYKUKMcmnuSK/fouFpnwLy83yt31IVZZHHlVBpM15qmSYrarfbAGDTJGG15gGVWUIjBxzlIi0GASZrf9izMOm5dAGmcYaKyKAADCtcGSzaiH3VnK4gqGS8qMNT5vDWbOUW6E1jBHngGSVFxmKYIkXG+SXKhoeomdm4JUX05cpyyNJ+uB9CKqqpJZTgw/cGna+EdP6JfosjSwP/KmbtYDBKiMYWavGlVyDrDhZY3WRl8KhxmLcZ1WVTx53KxyqNOj2B2MOz4PlE4YCNMS95ROSkZnK4T0gGQn+zUDllGFUbgSLCug6ODY2kaSmkU0nQQQtRcEKp19xwRVXvkBlTmXp7qvfvO/xo9ZZf01kWwtIIriaqizkvjz3V4qerx/yOfnxGmfy+x4QEQCQBKuPSmMhMU5beuO1YLKsAWCttZJhsRmDZpGN06llFd+5ctAo5tTInH/2gsw3SLBzc8yqHLk7IHANzzFlrSNvQiucRc+qvX7VRkzNpM3PjNVETlhsiUUh1VisMTmPBh6InULU6qicec/v9IHZgS9BUOECpiSjkjcdNxBWMgy6f0tyzuyJk6hx7rFwgpaikVV+Z6ay0KnTp3w66LPDWrVtABraJ2h3G72ymPsriMW7FSKpP09jk99n199m9t9gZxhkiqz6J1MtgpEfT3/RGSkzgGvnUO6yNmmOOaJXVg68pB3aL7XZbnfc+8S7f85pbIxsnjZ92rR02pv3n7EU5mvb6kOGKlQnv7uxtIb8obFmgb+2tosMZyiARyFB7Vr/mMd7kqojd9/8XzCo1uFIDczpeRzavUlfQNWB7xhkO1xGz/Lmr0+Z+XM7VFp0yFtH3fL+zjvcm0aOXRsWLUaHa9iYpmnqWW2a+tR7Zv819Ks77/1h1PdPfU+vLOjePO9nRX75WCAf/YCzyeYtTrwSNgsGy37CWAgDH15bBAAEGzz42cjPbt1n5QHdIQDgcJDGCoF5NXALtEa2adN3uaV3OXRAp26dlufwngBkvnLYS2MV5W84LHHBNGrNoo5aAfczsOrIJxuM1EHbX/JkBh6Pg7/rBanuKqY5NPqdgBMYCtE05rsfptI1Ffw0z/G3bgFTBrRZKoE97so7Pmqi570w0mJIcJmmrKGqhhCUOSMLjjyvksGHGTFO6HU4m87+99jIWOJA5DboeB9VC9EbkQCA4KgmZjb6b/eCABDT5n2GDOX4c35mzKLnbmLFWGutQV5zx0WtrTWYv8V+qaGaECavtfcoUln7yO8eiMqqlRO7QVAH7Sup8s3HA9XzaDmrtChMNQmuoM8R+EkbaxYbxVhElYEPV7JYeiq1jKSSW8JmAQ6dLx8+a64PfvaWcGgxOlzImlSMMXofNYbIwvQE2DJJGuRxepLKqYPnHLTV9U1UBv7a27k8MEYepy9COWY5GABIhrIUNXrPyLl9YQAkuCcr6sNLNPyQI/BSsagoYoy1RkSwQLS4mL4aUkeV6JVVR69VUUll9YHHwqIeWv2UI27VbkLZwdh+UwiqFOOeyRV5NpzFmXXgeRZsFgxu0jRDycZ3WkEqOKz4zrw5kUzjyL4wLYk76qIOlVtllb/AwOxd+39KRjLl5ai2FQ4qhiF+3AsCoOFnVZarhtA/w+K5CnzhlubxTfSxwgswlXIbs0BYqynEqkhGVq8sNKQFeH2hwUodWCw7pgJVX/s1qmrzWgAEVaHDx7k4fUURmA4/MtTuqBwiyz36EyMzJ00+ETbLos9w0lNJftpWpOWQ4NYFQuCb7Qxgnelw6AoyNCvwkdWm0SvJyLfOWAaSy8kBDIUouR8sDJaawYrKyf3KDDr8yFhGJa8+eK4yO/KrtlKIIKexNkuyrbW2PmDNLUyri8oqlYyccu0IxqoKDdwdCerQyTaN1KzsyHkro0iDpcdprBQ5WABY7BlqFnSnHBYH/zxVNUM5bRsYAGIdGp5mqiT1j9k3w+G/jBimrgoDAdB+zF/PB2W58s/RDMz+au4+YvNhtxC1AOX7O3YWkcQ9zlgh8A0jKOv9JwNJpX905yN+J5/5nJHlcRWYIvI6ANbAOoe8tj4c+k9SrarIwGEb4m36Ogi8o61FPVqsNz1PiKRq82rYbwBMdSvMYq6PrAAGyzRprJHnQbmeorJcU77/3PLWWWMFWOJ1Rpbr27/sC/vfRsq74SDY8pb77hjN/MrMwIsMqnTYm0UoJ/YCRFphpxC0gucJMBmLDGekxqDpEQ+SM4/EzgxKUvVw2FqIYNGt1wAcgI6L9O7arWuvzQ/bZRnYuoDDmww1ijp5Dl9qC3NKCLULfFcg9WCw/hdRmTMGBn7b6mBuAVuNxYBG1Tw/tgIgxt1FX5uok9aSChYDZsSQEeMPX77WGeVmk+vGM7JcOe3ZfjD/ZYQ4sb+xFnsEkowhh0ZWOnvfk9vC5ElwAEMBkSN7oXyj7zWyYuDusBl9RlBZHsihLx246WPjqCQZ9BK4muCw39h4ZW+sut8NH/3605eDv/yR5PgV4erCYgfGYjRoRqB/cNyI3miFDWZSa6Vx1iZwqAu5u8S8Smrg7xv/fAUMqhtIzzzfNUAAY7p8y1gTz6cgkiWy2AVsDlGpHHHZt6v23qjfssus+yTJyApzbm4NaVHcMv+p50mwkLY/s+S9suAZ5NMdRHJYbDVHCyA5/OGturXbeyYjK0ZO7Q8DIDHH+KCxdNbq08j7tnzih5QVI/eHBYxLnIVNEgtIHou9lany948nsnLwKcfuCVMPMPIEQxExMrPET++Zyl1hLVaZyFgrz1edlbqA7fKvqYxZmvL5W9SnfGNNK1LASbkCn4ABAIvNGoMWpGUxTl4RJgsWuOPuZjIqX/jPjuu9O/evMaOnM3hlxchvGloYt+v8Fj1vtRaCtr9oZA19ibvD5lpxHAtRMk6fGhlY2fOttsY651rjMqZRL1r5jObPTzx3Mqk+ZkS+0SFx1qHcAoB1YqQSzMcsUT3JkPqQqWRgaTOYerBYcWaIGRoqqPfkgz9S6fnTKk/ybjiBxUMMtQrxs06oE4N+oytFPo4rqNSTYFG9wfW5PM+ALYPD+fQFZUaO7VNJgOWwr3/8rZKO/Hjbrf+Y8CdJpsqcQR8Qgxakw9UMIUSdf1LyMhgB0OZX1kLp9ZhcRtp/z1AEgyepypxBj4dFee/rGRiHKPdf8TYyRmWmxtIKKO+4xdl3b4oBV5y8KpAAsNYKAIP7NJCMQZW5S3wfVuoAFjcyzcg/9VjcRq/8YNF7+F5XawCL7VVrlfKeVqY+BN1eo7I8ani09528Yq9vS8ubIiDvMeS6SBJjABjT8WuGCppDOX2kkmyecQQMMo2scN/4W5cdft0z6avv/jhw0GvHfRlDVOYOvBG2JWHQ92tPUn2ahhCUSg2xjmLkzIGwBjBYeia1BqTnWblgsF2qWgRJVeaN+lc3dFj/iBOe/eiPEknlrB0PnsCozBt+ePjcM15+/+c55ITzhpIzBr3z4yXOApAkSVrbq+hZZChDPRpZ5I8YychfzmuiRo0ce/jRG2DtcUz5cuvrOHU5GACCReZQaxP5TEcY1KXBCjMZSaonP9zvBw4G7pzYF6Y6Qa/R1ByBLwKAALBYe6qPWfnnTCQZwmewkmVxVFMcc/RoctibcxpLcza7iJHVBt7esoCg47o3/zjcMzOG6CPpvWr0yhAylKQWElLl3avACMrWCqyt59EweURaD2UsqMrIa+XS8SVWjvGTy8kSC05Tks3zzryZ5E9vnrN9f4fykxkKOg+uLmDxLyoZ/JSPA0kGXr7Ezd8NncjAHztcyBk7waJc7AsMNYkc2hmC2hvnnDP9RpepclJpdvN7bzy655/6UkPirCuXHBY7qTKnsnTBiosuhvIED7BURGbgc1JJ0GPAvxc9lNR5zSzpIz0OeJWxumthWhQwAJI+u7xw35O///oty7+bzmwlGZSR5aFi1KhUJSPJ2dcDTpCxhq+NalgLNg/QeUioB9VZfVu/TYYQQlSWKxlZbfA+hBCVjCFw9nVfxTSy/KPrL71iv81+YCxC2bQCTH3AuO8YWXH6dPKv2SSpkV/dxbgvHDIdDqSvhcZ528ChxsZag8xtGqNS6W9afQg/xFa/NpND+yC/lCdyOUOe8hlDvmwPA4hZ9AN6zaEhZiibNPBeOORvf+IwJZW8sh1Opdeqrm9pQIwTwEL6LtJ9/W032WLDHiv++8mhIz++fSxfHpSSSh+1NJd51St9ifGlg1eEGGQarFmjyDkr5zNYR6laO88r4dpuPYPKyhpZtaaBBZY44d6L7vuZ5GwWq2xcom4sdmGJr/9rUoyB2+zLQIYYleWlI+Aky2LNeao1SPmYONTYAkD/Y44+aM0DRzFSddaB6Hz0dd3PKDFo5Gf3f/r8RU+dcv5FrSAwAAQJbqsqBH6UGAEg6Ho/K6uPrKhk4EO5RKwRbBW9zr7xxtLDuIspM4OPGZEHwbYwAIhxxlrkbtsuwYZ7JOZf7x3xr8MHbPmvzZa76+OrDj7phXMfGjFx+Dw2ziC/2doARlBp1bQ2ysZV80HsER+QWqvA73pY2/GyoHkKntGcK41kyr9WAbDW+NQzFEPG9erGoN9fUb87fyI18on3GGNkdqr/gUFFg+7fMNTA81AktRFgse32uX0OyUAq6fniYq+ch44XUCPJyMq3iAE6dO3Wtn1n90JVjLM3hkG5ERzXHDSD5LfDqCSVHz8aeRtsjnJnt2Mz38aJ1H9dzxBUlcpy5Tg/fdmWCACBGCO2XKw1ACwgKHKxVRfZ+qxtNzzu/N6w1gpybOw1M6gWNH2FKsr3nR21Jupj4yZojVcYWUvl3Af3WeMHhhwklT8u0eP4yy7/hUplscrGJSF1AuseY4lFBp3SX2wlONzBUnGR3/QwUhORhtOHk2QIkRpJKudMeDnZdjBVWR6yU/3UGKz1wedfvfPBhy+lrDbwEwiyjcG/GUgq5zyxdcdHGUjVuPuh5AVwVYhZ+sugZx8wfm6YMor0wfvIdx/8jXFK+lfzBUbQEhYBjAWstdYZa61x1mUip0Fuh7OYMjv6Ijw/6gTJJ7bLNs+yJiGQ58MKdnpeYy0878GaT8+NmkfZdFvP7UewtsoxHeoIa09jCEoyNjXFShobd4NBrp0aVYvSOHsdGNTGJO+yyQclqcwO3KzfbHpW6XklnPkPiw58HKYCpAGPMZCeZ3Q65fsmZk8Z7/0usFXAYR/y28lzx0eS9CT5YjvcXGpuJA900jKqpbHGJc4miUF+g/5/snHS1Jljf5xEBu9DzKGqWtJr4ZDfSLc/hnzYrFpU9OSvB8ICpv3LzKPBxyoih37AaiO/3OUx8qU9ul3BWINZPeoHFkfMCKw+8kQkyCsiXzIU5XklLGpssPIfGpk/xttfZsoqNaZbwprPQxq896lWFTm8H0wFWOk7SiOVgyeyYgzvnjqNS8FUI6b9txPJUqCG4Dn1tU9eWgpdvif50zEw+G9VsPi+260+YKOV2qyx90ss1xBDCDFEklR+0E4kHywO5ctDNYRYgAYlPz+wPQzgcCMDax40X1Ozkp8dvsfJp31bk7861REcjmcgGYffesw3jBlRP4JBfoerCwv8oauVWsHhToYqypXVRo5eHNLldyoLDnwCViogwZkMpJIhaFnk0MfHjTylNQq0G6x60RwyRpJvrgcB5A7OmHJ5Awz+exXkdAPvffj5L1h59rTpM6d9dECDQbXW3MVSZKamadCoGeoD+eU+XQALGFl/GrVS5Geb7/0qYxUamB1Dhn95LBsv2vM91jbwVQjq15ilJ6sq5+3ZZf8hDJGkNnJn2KqOZCxG44ztYFFrMebTAjSy6sChfYD1Agv3fBIWlUU6/cRIRmW2ctosjugOU0D5Xc9/QY55bb/WcMZYWW/L/stBLP6bNYmz1lmxTgCgzW6f//nJl2///N3hi3buvkhXgwIFra6dFF48/JHUp0pSqT5470l+s68DEgPAYIeLf2KsEPhc6/5vVFW9qn9vxUvJmZNe/IaxMNVxG8HUj5g2LzEldQonvzqPVNLzzY5GqjBYuonFBn0WCWonbX4poEjP99sJVmkuTPl7F5EccNgl9cyrgfR80EoR1nbpjfV/f2xxASxEkGkE/yWLsUaA9n0BdO6EbFsABFh5ty7YkGS48o5fwp/K8rkfHdke4gSZAtytzTEGJala+o7ZGlRJzaMc/12Zcui/d3mUX26x+io4g2lhDHwWrn6Q4FyWSPLL3ps1h7Gk8pY+sKhS0HYIo8YCIo+ErZ3BEiMZ6+K1VharlqjFqI7fBAZ5xbb5hGmOee/N++avwJ8bIAVktlo+Aawg01hjBf9dW8CIA6yUo1hxgDHr/HzOEScBi6y72ICtNzrontP6dwQscpqGt5mZhpQMDD6QDCwPDDEqtSz1xx/GSLL5zQ/n8cNuZpWtbpqpWhz9nrB1I+0MNp7LGOMlnY4ez2uWeJK8ChBU120clYxVBX7WWlB7h83mUOsg5cNohxMZWWzgZx1EcsFhiwkay0Lw4eun71nvKQ5dE4JiBYAY/FcvRgTGoLbWCZAAMBZ5nSCvoPMZ7/w57sspJKdPICMZo2fT89vcHDmL2RoCOXU2SY2e9H7ks2NZHrwPUYPPDCFUUs+94OpEpM3HHxkcOyNy7O7PkI8B5/Ot1s6iOunwg+q4MawuHABXFxvPqouow1aBvYmhsB97owo4XJGhJDl94CHTZ7y2PAwKFyP4u1SsAcQam2kEBS66Ata+66tL1l/l8t/njfmF5M/bYpEP+dAmR48YVeLMRpLTTn2fpUCyRFJJ0gdlgSFTyV+6i9SLxWEvtgIeY/Rkc/juxFfI65CgQIsTyFu7PMOYL/DT9kbqYsdmrU0MIYTIqL/vjIer0vIQ6PWPvjDVyNlMQ4jxy6HDh/GX0bds1gCLv4EFtRbrAAt0A4A+qyzV++Tvz+sDs9Jnh1u03nmJB9jImVe9stPK35PUyd/NCu88RpKBDI2X3nDfkz/PHHTnvffcc/chG5z8QhMzdfKN/VDHAsD+eyqVJWbPOwm2CEHvX3Tm9deFNISgldJ4DBLUg92uiYWoqlJVU2aGSP550YSYBh98mqY+9SFNA0MkGchXWxmpQqTzWyT5Y/c+/VYa9dMKgDFoyYuzzlkRWejVpbFiLZy1DuWtAAcAYru0Rp/DT7h2beBScvwLt/+rY5sDNjE45o+f/735BfPIrgBadzWoKOud8dQrdzx08i7dAKkjJNjyT9J7zxFH3zM31ZsXMYJCHe5kyuyQ6UOJo3oZUxfYrTmSVA3e++C9D977EDQy+hiVf3306fs/jySf2L3ToVRWO5Vx6jdDOP6mJWFQraD1We+9NvR5Abq/tT5aOUFLXlDZZhoRablkCgAYa4yBFUBgBYBFeSs8zkGrIFssenQAsMOgOzsZKwBsRUFlY1DPxpw9luUvL4Xkr0mHo3CHfwWSv377zefDWHnScbCoQ4PNfvNpCMqqPeeS6ku39gPQfvEzHrZAm0Gzvv7yg89ev+O8O9+94d9H3XHlYQMO2mNAQ/dDVkKhAgDd+ok17ReHEbToDVZ+9cMnjzp00XatUdkmLrHOtFjyCioLIM5ZA3TZpD2ctSLWABaw1qI9MgU5jcu0gjqXVovteus995/cBq2wyzowpigIDnrgjp0W6dG9S99NNt9888232m2LLZeHoA5FFp/K8tKkKW/dfe9dTz5w7r6bHHPncdttvvaGK2+81bprrwU4awE0wBkstlL3rh06twLQFjkFgJMiIM46ZAta+Ba7sXz6yF/vvuyWHQds0q9LN2Q766w1ItJyKdwipzEArBgpW6AaCOBQQ0GRBnUpDTtf+/R9xxy7W+cuBsVaA4EYKwIIMsU1OHFJ4pLEJs6KSSyKN6bMYH6VFsSunFcqpaw87IuvHr7w7hPX3WYxVBaBtdYaYwUiLR2xgupFsMAUY8sFgDGoqbHWGhExtrJB/VtrxVaPigIAxko5AMFC0Fi0HA1Wm8hM39jU2FxKmT29ccTjr9671w4btGrVCXDIFgebJM4aIy2W/wKtK7ciaFGKcQ6wraSlAMHKV75853ujxzE7DaWmpsbmEFiuYdgPk5596osLtj16j2WWXqMtOhlkWmtduRgjkL+VWqLGWANg5Qs+GNQTpoVQcakV9j7rqDs+eWcEZzI7+lJzGiJzThw99+3rP3nutJP2XKnPUsgtgM02IvI/JrEW5Ysdcdd48s9uLQjjrLXI7NR2ifVX3Ors42559uGhVGbHkDY3NTY1R1YM4/8c+cmjLz9y2HnXH9m/f/820qEBFS2QlFtny+V/O8YlDkDr1Te65NM/Wf6osWhZGpskiYOgcqfddr/spQcG/fX7yLlzPDNjWmpsbmoqRead19w06rnxH1593F2377bBxn2ldWfkFmetdc45K0bkfyrWWgcAPTff8Y20xPKZH525DEwLI1vEWGOttWKQ3bfnUltuscvNr1zx3lefzWBOjaFUSkulUlTm/uOZNz+74YJLLj1i7Y3XHbDOhgPaIb8xYnMaESsikP8xiLHWWkF5x91uuPcHZXlp0o+nbubQAhZrrbMW2Qnadeu80tYb7H3fRdd+PHPa1DRtYk71zU2NTU3NIbDy1FnTpk2dOe3nl25//4Uzjjn68K17rLWINRBUbRLrksQmiTUQa+RvPBHrEucsMt1Ou+37xM+emZN/G7X/cr0B46TlU9EY41ziJEHOhi5dO6253trXPHXyY59++t7P0/6ayOyYMjQ1NzY1NjYHZZVhRpj89auPvXLdYZuf/9Dhm66+/sZLdeuyXO9uyOsAGFvuMo2ItSIA5G8uEeOcM8g0vbbZcdubHhusQcmy0Xfcsk7H7gASJ2hxC0TE2ExU2WlA31UPPueoCx958w3PPyewWvWlUqmUBmWVzeTYwV9M/vnrJy954OqLDlvvtJM37IbWq3ZFoU5gbGUjxlprRSDlf+eIiM00yG639I57HHT3sz8wU1n+xdmn9Ee5MQYtfhExxjjnnLUOlVu3WmfLxZfd5sz9T733/tvuHtI4cfIMP2uGMm/a1Ngcmpuam5p8WorMO52c+ds7308c+vkHr7376s23nX74eSccsmKX9jvs0b2LgemAvIJM6wDAJolzSeKstdaItdbI3x0ixlnrksQhZ6cOK9529VFv/jKq5EmyKZJK/XHUoL037wHAOSOCFqiICCD1lFcExhqbJEliRZC73WLdO/VYY9GuO55/5VEvjp8yZdq0aRNJcjrz+lKpqampsbE5pqln9Y3TpgbOmPbGra+NfvT2Uw7b8uTLttp87X6dlt54xY1X7gx06Na1EwoUa51zNtM556y1zlnrnDMilUT+yxIjxhrrrLNiUHGRXl1XWmPtK+869KYRU+YwMyUDyVnjvzvx+H+59gmAJLFo0RoYa63UXW4RsdbYTGMs8q+09toDBgxYdd8LLz9i/aNe+vbGGz/99uv3vvyDBaovVU4j6QOrjcM/HcNZnPPZYzcM+urLj++/8MLttr3osr3WXnv19Zdsv86A1XokqKnNFsDYAiUTgIhIS00EYkRErFhrjS0XY5DXmR4brLvMbjdcftsvP34xrbmR2WkGh48ad/5Zp23avysyrRW0YFt179TRwaHczkdVS7kRsc45i/yuB9CpR7d2XftuuOmGW2109K1X3/3ZzPGPvT1tWmneTBYYfdpcCmljU3NzU7MnGWLJM2dTI6lTp06eMeqXqdMmDfv2/UHPP3frLR+///777z588pHH7LHHbvsfc+hBA48auESbVsiW1g7F2ySxIsYlSZI4Z61LksRZ65LEZhpjrWSIWViJEcBYwFgRa611SeKSJHFJAkkAWFTdfqlOq2233maXPnbCNV9//duMaaMDMwMZIklVTpk04vQdd+639DLIdM6KoEVrGh5vHjvx3ce/v3OrzTdsA1lgVGmzkyRJbGLgHKp13TrCdum86vK99j3y6LOPGXjc0be8cPy9H7z384Svf58+neSUlJU1kIyNTc3NqZYaG1Pf2FgKqpE1nz38p/vuvu/WC6+//dVhXz1x17333H3/NcccunnmluuusXy3rl27du0OAK4BNTbWWusAa611FW1Fl9uKGOvKrYhY55yzIiLGWiNinbXOiIixzlljnXPWGLHOinXOOWtErDXWOWtdtnXOWQNjHWAtAIMq21l07NsdnXsuvcgGWy+32L+uO/C0+5566OHRsyeV1KekkqSP9GkGJ/w+feJnw17ebfd9OnftgMwkSaw1aPFaLD+NOd/aGlKclM8vVYoAUm5sZQAGhbZfOVl0/XUPuPKwtXY58/HBX7/w+keDv57CyZ9/OZblIyML1ZiWSqW0lOlT70shLZVKytqmU74ePHjwl988cNElj7z06tNXXnjJWfvtu+v66x926YWnbr3Outscd8SG6wwYMGCdxbotvzQyW3fGwnopAD37A93WbY/V1lx/xc1OuvhfR1585XknXfneczd8POzrJz//Yfyv5MQ/WVmpIcbAnPO+/HbwjccOXLXn+quhJ7KttcYYFC7WWtOiWKtRo4YQfQgpf+shpiDjABGTWJn/ChURQMQYsa6itc46QJCza3fbqmPXbstvsmyXrstsucVe+268+NoHH33OwOMfuOOeV1//Yfr0aXNHv/vDjGlNkUVrIENaam4uNTc2+lKp1Oybm0vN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HHflfYPevue61a4alzJE5lXG4NNQamxsam5sLjWXPJlG5m2cOrUxTpk2adQnk35456PHBp7+4YPHDhx41OGHHbPnIp27JWjo2kZQvBgLADax1iaJc85Z65Jym22khWYMjDMwztrEusQYVGk7Jx3232bbi54++/1xg34b/1cTy4PPoHL0x2/fce8eKyzhAIh1VvDfvogYY5IkSYxY5HcGANqtM3CbLQY++OLh5w+a+MO7H42cPWnaFOWUyLwhMjQ3Nzc3NTY1NzelMcagykJnTZ318V2DZ//y+tN33Xv1ZXc9cc89t19+8tFbbbbVUbttsfkWi3Xp1qUt0LVr1w6opc12zjrnnLWuohURI8ZaZ41UrkoWWFImgIhAMo0RZ61Y56xz1jnAAXDI2a5bz77rb7Ps2tses/0lD133wZQf/mKMrOybGUimv/350TXv3rzvrosbi3KTOCP4e1GybWXAWmOQd9UOwFKbrbbuWvsMXGuPiy479aCr35s46vNvfgv8cR6LVMZYKqWlUnOpVCqlaeqVtR3+xVdfvPvII19+OfiD+y++57GHrzx708133mL9tXa56MKLzt1prXUHrLP2uv07or7FWmNsZQFszY2IGGutEbH1KRBrDWANYASAQcGdeqHXRp2xyE7rrTnwyasueOSJ977+YRg5wTNnGugjNYP8adwvrz2yZ5dFBBWtscYI/i4V46x1zjlrAWdRZbvlluzSfdG1N+y12jb/vn3guQ/c9cSPDzzw+ocT5gz5Y8ZsP1s9i1QlqSFtamxsCmljc1NjU3MmC5w918+dMcWTZDpl+rSpU6eN/+Wj999//6NXTrjhnfdfvuSIgde8+9JFRxx1xMCBA7fu3bn3MoutvO0B+207oGOXTp27du3auZNDlYlD/Qrq1QiADgLY9mK7du2Idt37tmvTZYn1Ft93x6177HTT/QcfccVLlzz7y+/vD5v563t/pNMnsbKWmmJoao4+zSAj/fR5o+66/caD99+i19K9WwGAscZZK/j7VqwBjLPWusS6JEmcQ/XSGhDTqXubtp37rtNvq7VPPPnYo6+966hrXnrtvZ9GffjBe1989fPUmePe/2HStEaSnNbI/EqmTc3NzSl9c3NTU5P3qfcxNJeaSyGEqKqsoc6eNqtxTqqkplOnTZg8fdq0yVPeu/3eex+995577r390oEn3/Hs94Nv2GnbLTcv3/rwgYesv8LGB1x02JZbbHnkXhtvvsFGm2+1+QbL9uzedcWtBqyxdKeeA7bYao/1V1xr8z1OuGLPnTfbbOeb9llrs032vm2/5dfa5N+3bLn5NodffPheDz764au33/XgiFfuvP/d8U++OXPG6AeGzJ4z5I+Zc5rnUuPMyNyBZCkybUy1VFaektNmp0O/H/3KOY+dsOme63Tv1wmVxTpjBIK/ncUaEWOt2IoGxqDodksDgHRYZ8OV0Ga1Adscd9Flp66zzTWfvHPbze8N/vr1l77+8qexv/1SIkk/eCIjCw+RVKWq+lJaykxLpVIkVTWq9yGwXnUGqx/3/ddfTmVMR3/yvZKMs0rMG1k+vZk1VpLUyOADtVRKvdesbE/O/YM/fPTL7y/d9vo5u57373U326l3h6WR09hyMSKCv80FAEQgIkassS7TOusAa50xAOCQt1NboF23bq1c9669llx0kTW22HzzrQZ0W3bDdbbYbNfr7/7P43c88/0fY4ZP+euRu176Zcj4adOm+XTq9FLT7DlN81inoUIMpVJzY6m5KU1LqQ9NjY2lNA3NzaXm5qamUnPa3Fxqag4kWWoqBTL6psZm1ebGcu+bGpt99M3NKWNaam72MU1DCKGUeqWWaYX8yvJ5476ZOev9R96/54gj7zlgjQ23Xr3v+j07LtLHoRVyOuucsUZE8L9FMQBExDoLsdYlSZJYl0CcAyCC4pM2Hdp2aQtIQ6uOXbt02nRAh679l++z2PJL7X/UcUcNPOqoowaecOt1xxx++YevvTbow5HfvffBW8+9/f7Xk6dNmzry99HDx08bP3bUH3+MGT15GrNVycaZLC/NYJFzWD5n6mySjbOYWZpFMkyeRcbJXkk2TW7WqdOmziJnTpowbcywz0fPGP/Zu0N/GP7Zx98Oefa6+485cPeTjzpg20OOOnq/vZdun/Tt7mCQWwBxkrgksdYZsfgfqwggFY0xNlOMzRZjBZnGCupyiVbIdGsOGLDO4t2W7rXSuistt0T3bssss/qAw88669xDjj53772OOGC7jU8997yLLthxg6OPPvTcz54/7ZDjDj7rhP2vuPbiC6+6ausDr7/kkuO2XXfzSy++ePvNTr3s4ksuunTnTS648sI919rk2CP2WGf3vQ444Njt19x+jwED1t74qAM3XK3/usv0wNLrrwT0bNMbaOiAYg2MzTbGihgjEPwPWzIBSKYxIkZExFiX0zrnbDnEWeusE9RzZ4MFoAFgLABjBdY656xz1jrnnDUiIvgnoxhBplhrrTHWWGutMcZaa12S6ZIkcS4pdzZJEgeTlLuk3CXOJUmSOOuSJHEuyXQucUlinUsSm7gkSRLrEmutTRJnrbVGrLUCI0ZEBP+IFcH/+f9/rCL/tBLnnBXjrLMCkX9CibEW5YJMA8g/niQRAIsfftJLg7748u5XT958UXTqbJz8z80kLSoxaNjhntt+YuU4/I4Rk8+GOPkfmljr0JI2FvaA1+aRjCE7snzkju0AW43Y3MaKiPyPyFgAWGZ3aTFZoPO5pHofmTN6Vc755fLWcOJsYitVb2BskvwvCGi9/0svDk+XhmkZCZa9bTqjV1avJN9aEQIAiXXOCsRucuJWW91w+2l3XrLrwPWWWK+77dIAwNrq5H8ikkOw5g2DSTJsB9siMlh3HKnKQjUGTt6k7R7rH7w2Mh1OYt50FL968fOX77llH0DyWCvWwljJNAKIiPzPQcQIcjrcStUQQtwFriUk1v3KkrJ4z4mD43SOf+vuQw7duTXsR9ocvPfBe++VkZn68iGoLBbl7ZDTWUBs4qyV/w0YZ2ySGADtKom0vaExVTLw7pZRguMYWNNIRgaSVP2ik7yngZU1avDBp6VIniA2QwTrbtZ76T1+uWDVbl17de/abaneQLfurZEp9WOcLTPO/O1kHDJtt37nvtgAybDoPysqy75rLdLySbDSzBBzxEgNIeZjDKqqIcTgeTneY56c2szH4coE9tzAn8eT9IMH//jt4K/G/nzzPYO/fvORaw9eZ51WEABWxOY31lpjKxtrrTUoN/j7WCAAxAqAPhsvtfp+Vz7/5R/8plsFk9xOHzI+a4OWj0X/PxlZOZCRJJXUHHlTfb7HBGoRjBy6thhApOfrVE969cqqJ099uR8MBBDUfqmrLnMJ0P/M7U1irYj5G8e4JHHWwkAAkaWv/3PW6MksDx90yDJYL5KqZR/AtHgEnb5nYGXl8KfnNT+y0wHTUjIWwoeX9BqiFsCUL1gjMFhDgzJEkhoyY0jTEHxailQ+LUawzvMv3HrXA6dvcc299x122L17b7TiZhuvtNyR91+480ann7fxekuuv+UWm18zif8B+j3sw7UAIAJrnXM2h4hY56xYZ6115WKMiMh/fyIiOUSsQ3ZnQLr86+k3p7E8pmlo5rMiGRaXMZJUjZzQH7aFI7btf+hZUUv8sO/1PA7b38GmyXNYzH3d5rJADSHlpI1gAUjrLxhYsKqPXzpBl59Y7TRy5lRWHstMffjAe4eTo3v32XCdddqgE6o0KF6stfa/KhExtrIxFjmtNQDQabMzjr/2ifs/3Rerfx1IRh+CKsnATzujTEzDYAaWK2dtDNfCcdidnnl/WgQnbwNz2ZC3dNp6T9NX53kq9hry9KdpNeVTNoVBmfuasSgy8CUx0vH9WPLe++C9D977wBDI4L0P3gdl9CEEZXlg+P6PGVOnfv/lbx/ef+Jhh+8gkiFo6NrjgKOO3rzvDkdttcfuh/371nP27Lz8qr27dG1Auf0vSgQG+dt0bd0qQwC0XWz3V36dzcwzsehvnBVUVZnp+V67jAR7p5FZsbRzS0ek4+exksZZ9ywJBwgAs+HuWGs6tarAw4HW0nr55xhzKOd9/MHjayBBuZFLGGpixOIxpsytkRojK2pUZsaQRla/OywAwT6/TJ9B0s+JjMzUaY2lmdOmff/UNYectBJkvhNjjYh1zkpm3Uh1Isa6xNWJGDMfCBo6tFpk6w2Ou3f/0+48eZMr/3PbzxN/+aozBIJdL7pmyLxI0vvU++aVgSeb5pDKip7PGyOAGPs8fRZTXoakZWNxMD0rlngmYGEsss3KYxmr8jwarWAsLmfI4XkzAFhkWiwxXSOp1cUQQxpPgzN4tprileUhqmrIjCkvgAMMFhlDMoZAMlA1hBAi887ZB3Y+E1Rv6sNAbGVjrbUoWozNNiLGlgMWAKTuRDrc++Erv7Lan9sLLI6KLA9RSUaO7YFuQ6bOZnmMXssehCtDz98ZKng+CiMtGjGva6jg+VXbBovKphX2ZNTq9BAkAifX5lGdt6VpbQ2yDfoO803Bs+pAkp7HwiY4nb4+igy8GEnZsqM0Kkkqc2pmDN6X+KMzMn+hdf8dl+3aefujj9myS9euXbt0sajTtqhWOnZfcd89L7ylTRUiqGyQLRa29drrwNSbwXIzScbgy0PwwUevL6LsLTb7qMyO/KEVlvtujCo1qmqqZKq3wwGwcqRG5njetGwEvaZSsyJ/WQYGeQ1Wez9UFTlyCRjA4YY8kX/0EIPKYuUGkpw2j5pHyT8H/zV05p/riyTYj0Hnm4uylhrFyBpG/dHKfGVMly98bJw2PZBx+vRp06ZN/2BN2NoZLDPi3s0222WHzTfb/6Z7Hrr3rv2ve23szCaSpW1gc6FhhfPvu+vsdXc+bWXXdYWjrzr9pmtf++SBT/5Kp64PV3fLTgyloMq8yvE9YAxe1xJzen7osORnqZLBe09VhpIehwTlrzKQ1LKU98OhJWtk6ZTZGsevDIv8AnyuaYwhhKhaYVifrDvyDeuNPDDocf3lR52832TGXE1X9bF9u23cF4IEhzBwvrkKFrBYvEaBz8Nifm7AcVQlyRCYqTwTDTUT655hofGPgzfqirwiPV+awewpLw6ewZyBb3WyUm9dvqBnlcohnQCHO+lzaOT9gpW+HU9lpCpjUHLKSrCAoO9LjKRSSXo+CistGUHv5gopL0MDqrXuNeZM09SnaRjVK+vqfMMXyVdxfwbmjBzSAAsABkhwUGEhaK0i34MRiCSfMdTmarj5yWLZcQxUVZLU8lRvgaudJL9oyQfvQ/DeB++9D6qBF6BKK4dQvfc+hkCSvjxEH1VjY3+Y+hK0ebu6wHdF4HA7Qw428VBgo7HDmR2nlvj+4xtCAFicNTslSWXGkzAtGTFtb6JmqDZtIa4qkY3OffL7nz/+5P2Rc+Yw+ykYKeC3rlKFuKRNcgh9vj96GGuMMyg7ODTHQiIZQwgxeh9i8N6HIn5yIoDFSzWKD81XBov/wMgqA3/sbG2tDJYeycjqI9/r0Mrkcng0pCSpZPQhMqfnK22M1FuXzxkKcGUP0FdQf/bmU3cGNkqDlimZ8lkLCACDXkPoqfx6+xcYmfKRlo3FunMrBH7WSqSqzLZdACyz+RZ33HH7O0/9cFdnEZRdm29UL1QBwOGIaj5rI4LsBEew2hhUSeVv37FarSrwB1PmcLcGxqBFaAgh8KT5SWy3wQysOvJKQGqUYFevWgADrxGbx2K5qdSy6jVO2QAO9W3Q9w/G6k6HgcM1DFmBP5ol5qwFrE0qqaqM/LELjAEAhwNjoGrT7tibaQz8qjtaMmLafc9Y4Sk4FGicA6xxyGwrPQFBxpV5qPppHzHVWByXL/B2OFQUdN/39qGMOZSMZOCFi/YecPSLr/409J4HXvrm1VseeuhFanV3wQEwWIvBk4zVBZa/1NbI/JPgNKYsMMQ7FoOp1TVMWaT6dCvYSsb0/pCRxXo+DYe6W2pMVXPn6qFwcLg1z089Ou7THVhljCdVSdXGTWFRLtLuNTaPa9RflzZ7xeC9Nq4C24KBw7UMFV4oBoAYERhXLgZWUG7NM7miTloaBewYQ75b82SezLSS8qudz5+lfArlIq1aA2IFgHmCsQr6dWEAQJL/kH9+MpFVB4596ulzdmkNwXxrsNgfMRShKY9AUhNB18EMhTDyl3bGVrDYls1FBd4l88P4KiI/+kUPhIXFc1ohctYqKE9anezTEEjPd9sYybBYuVHjnBIfbYfDGWKM6WYtHDmKscIlsAXlFhFBuUjb3xhzpDwNDtUtO4MxS8tuySfOtH2XIUu1+ZBjB83lrFVMItYKAGsBWJNguUbGKpqWroA2xwxcCis/x1AF3+uPcsH8a+1T9CzE68AaWSw3lVoMI+9BZTEdP6NqMZHHw9abxUbNIQTNofTkurAi8jlVNWviMpIIYLHxvKikpvo4LDINrmUgOX534N9MIz1vgmnJGKyYssIJ9ZBTpN3PeVT9NlKdwXJTK6iSkWfC5oGxh44JmkX6SWTkIEBQLgJAABhs1dSchhC8D9lpXCELAgBtcA59rqD/aYfEOYv52OJABhbr+Vp7kVo47MoQfRq8VqeBL2/aOgsGK144ks2hgFjyA+eHfajMH2Z8sWsigMEefzazwrilYQCx5jY2UZXNvKOCyJIzGWPUC1q3tgMZVD3vgG3ZLFaq9Gk7I/XU+qc8QR+0ViACMc6aqpQTP6dGHpFPpN3bjMybBh8fWHPxrJwW/2bVkxeRLEiDW/+Lo59jyIqRVC1ti1aYv60s9leMBWnkmrA1EHT7JZaYqVWRkRO7QjIgwM4pqw+B5AVw9bf9lCm3nDaNmhXj+d07o2LDZpOpJFXTdWEBI52HajPZOJHDlxWT4XA8o5Y4aQsApzEoAx+HadksmePL7lJHRjr8mkfDmsgv1lpjZcXpFeaOIYMeDZcHBquOYsyhVA17P3IBTBWCZS+98oUvB3/9yjtffjZ48ODBHz28IQQVxX7Dn+axYgZnbChuPmvAbUxZlKYbwNSk50xy6uMXHXHxNNXqNDRtDZsFI3ane79XrYIc++Fz68PUG4C11gQeZ8hQ9dvB2qwEK0xmLIvcNAMXaSDZPO2XjWBRLqbDZ4zKOT+u2W6NCyZQSc8/O0NaNEtUiLovLOoIff/KE3l3smgn65xtu+xRe6/RFuUJlsvKVM8nTDUdfstF0vOCjt1QqO3arVvStmvnbl27dusICHImv3hWGfhDg5H5K8HWc70WRY3fdYUUB4NLfzllOQDmF8bqGPl9BzFZmWtMZcyhnHvqRst0MJgfBWht96Zm0PMMJMgUSe5jYLnnQXAQLNNMKsf/xnNhkelwis7zqvNGvjB4MqkaS4FTl4ZpCSlnLimmjixWnZiHLP06a8yn338/6M8mMvz8/E2HbrKotN54XgXVyDj3z64wecTa1xiqeQnGmapM4gwAEWQ7i7x27feZVvMV5jODdUYzsvjAU8TWADCtANPGbTdPtQB6Xi5JJUmShkfoc0T+2goQY+YHWCtoP5yaEXXCGjAZFmvHqBWOh4U1x2mk54H7N59vsgSdPufclFSS9I2+yTcr406wLZvmjMi/GlDPDts0UvPkDcrMIf95ayiVWZEzv33qJDHI7XAsYz6Nk7YGIFaMzRZkSn7kNlh66PBYzQ9m/rJmkTEMrIW+DlcTwBhx2Hg2C9FQ2gquApBgW69aKfAZNBgRzK8GV9NnMOV5sBkG9zCwwtkwcHiBgYHbYsKlyLKy3NQQWR6Dlpo1ahpT3g7XolkqZCjHdoIUZQSAlWp2iyFfVI0xhqikxuBDYJXffTJxwkqowprjq2HkhIP3Wk9Qx4Kea/efS833FBzmZ4erNGV+TWMu1Zkbia2JAEiwf4iFUPnb4jB5DouBee6Fw3xssZlGzQj6nJUyQb/p1KzANxqMxZazVKn89avfl4HJwpGcqlQllQzzUjLGEp+BbcEIek2gZpQGwBQjFjDWoMoEp9CzphpSH7I0pDee4qkDqnG4l6EKKsnml2595rF77vz3HdfvsEVPSI0yP2HIdxKS+clIn1Ex5FFVVpvyLDTUpDzBLUxZrOcbbZ3kuIpprmvnL0HnzxkyIn9oDQHgcBiV2cqx3WBaveObSCq5ExzKBd1+54hf5s4jQ4yqTTOnqjKNn8JKywUGLzOQpMZtxBYDLN4BwHqd4Yw1FRweZFqbcs2Keu7AZg2ldaqwsuafGqthjMrcr9SBuIaXMmKs8DiszEcOV9IzZyTjmCuGM+bS26yrg5sLo+dZcBWMPJJLuTPs/ASHs5lmKH9vWybWvcKYEVU5eqkE/wqNSjLo3XDItDiBjfHb32LzLK/KGOb8lQaG+A1Mi0buywq8FA7GVteq8zEj99r6wfOnP9YGAEyl+/MFLaayft3MSK5ehcPdTFlo8CH4zFS3gqmVwZqeuQN/gpmPHHZKI3MqZ9836lFsNks1R+Dg9lZqd0NxQUcsYkyGoNt3DJWUc5aFzGfbNamWMeUdMAInB/moGUoqx+6GWxlYnq5rbIYYeVfn8q9hjSOn+KY0JTl7Lhn4GKwxLReH3ejLIv/qZRpQtcNFTZFD55LUT7ZY/l93bQybdXc+kqrBe+9jCKplSp0eskhGTrrICnIbWe1PxhwhVsrr+QBcHTRTqfzlXdWMz+cng7XGM0/giNUfG7xcA/7DmCPq5A1ga+XsA8Ux8Fa4DIvVZ2qsFPicCOZri+XGMWZ4/gcWgnafMrBy5AeLdv2NkaTqz60hGRarTqWy9Pk7Yyf7lJw5ftrckfMY+c5KVtBytbg2i543Ah1WlVzGouMX9IEMqspZE/l5dyNlpvWL9BVUw0djWWWIgWx8ZgY1I6rOemAHVCHGfs6Qo9jI7xKRGgnMcEYGHu3GM5bdCYf51djOvzBlzlT3P5urokFW89RKjPxrI5jaGCwyhKEwRt0KNmsvelb2PBN2/hLT6iOGjMCnjIXFxjNVc6jujo3msTzwTBhUOJ1ROf6oK0cr+fHjG/Vf7/rSVE05akl06wdpqSD5ijFDY/MVFw6b0CrLOcAAHZYdysioJBnJpmG7GwvAoN8Ixjxnv82ps9++/d577v7w5WdGTfMkZ5OzAnM2zYyrwOQyWOQvxgqRz33CWMSPDTUz2GkOlco37mpULbt1PrI4nJ45Uz66Np+GFfScnYue7xlXG8Eiv9WEo9cWm3EsQ47Ag+Y3WBydEWem/L0jjG31OecwZ+TJ7iZGkoFD+0AyRDp8wibloBPHcNKd+3QEgPWm0s9r/uP6u4a82RnSQjE4K2RlzrnIZgGw6HbrjP4rvMPIbI2e58IBsNisSbUCGckTOva2AGAEHTps89nwy3qd+EEz88+oruuQXHd+WMyvHWtlzdmkMm/Uo+cfI8tMiJojcuiS345f2lhjekzPF+PwxYypicUaMzQWR8+3xZmym+grqaZrzneCdsMYSU0Dh3RCgsOY+jyBt+F3BpKeN8Ah08imjbOnkBNG8bUtABib2LUGM8TS9Mh0xNIwLRSLRUcxZmmqQ1ZAKycQ7H64YNEv+CTsmwwVSMbft4MFHI6gZ2Xl1NMBiLXWwgiArr0BtJlKzRH0Q1RpsdT4HNkaglJz6ZxN4Goixp4wPLA8hgyWFoXMJ2LwPAMrx/jXRndOWgUWAB5kyKOcsRlsjfaiZy29ngADiLzIkIONK8PMZzC4loEkI39p68xywzUyr/LO3WdqJJUT+sNmCV5kU2RKfwRgjAjEtH+dnrFpyugRD7YVtFAFi/6qIat8yl6AtHa9J3+FbcY2ffXFsZ9QmTOdxx2zDskTdfzGMCKoKGIBZ7o9yMicyrH9YPKItfcxMGeMzAzRRw0hBB/Ikj+9RoDgEGpZ5XRJmPlDLG6Knnn4ywf8rF9iunZda82dGDUHGUfvDlOb3WqknLO6GMEiU5gzcs4K85/FJhqVpHLq2g7H0rPKyXNZHuJX1kiGxR4+RGo65yA0WJQb595jYIyNc2bsBttSgcOhDFopsvmY1doCWKVhj6apa15ApTKnzi691FYEsPgXQyXPt8QZ5DcmwbH0zB82yGewzDSNGbGMVJ378NNTSDIyU5W8r2bOPsKQS+PmsPOHxYn0rNZr41dvTJvR5GezyshpXSA1cNi1RvR8FdbIcp5Bs5SNl3UQmd8MlhjDSJKB7xvcr2mGxgqklkXeDYcseZOh2Uf+kiQGFfdjUDbPJeNAcS0WEbmboRIjGV47Y9O9zrmike9cMkNDZN7g560HB8BhX/o8d8OiamOW+pYxh5Y0XSsfTLsX6TMqBt4ErHnE3s/O4q9fDv7mo2/Ikc+vJqZWeLqKwNPh5guDvlNUq9DI4kPcU2wNjFzHkENDqE7DjHXRCgMjK2toPhEO87tIw0v0ZYw86/40allkuVJVlSQjf1hUJMNi0b8YfXPkpcgWaXv2NNVQmjydKa9EywUGXWcwZKjGqDGSswNJZYHRH44EgMUh+W5s26o6GLzEkIOeYUPYXBarTdBIct4rM6kkI4+2rQDYFTdatGvX7h37+DcWtxDUVoy8W4XGrWHnB3F4loEFagyqVK2Or6NBavFyLpKxKno+35As9SvTqz9nVJJM+RKszG9wuJNpBpXUSFVGThnlqcwZ+CIEmQl2T6OSUV8440wjACzWSRlZmj6vKXqehaTlAouDg0ZSOX4GSapPNZZSpaZaVcqr4QAY9J/MWIHKCYuLVCPGPJ+PQe+Ay2Wky1BGKn/b5numSnpeDWcTJ6i4U38kBjV22MNHzcVSP5j5weEQBi2icI2lfWFr8UwO5cxz3mesSj33xWZz/CnrDmbanHU+HOb7BMdryGL0SpKBP695OTVLsx41JkPEvUTP7FfEAHDYj17VT5yjJR3XH7YFA4NjJzFS2RS+/ZNKUpXFqs7cGBbWOvQckUN1xt6AsZIPFttEzccbq0GvPxhJJcexPPBBOABirRERMYBBppSJlIlUkeACpqxKChFrARExRgox0ntsDMwZtFaMcfz6sDV4Mdfo3h2/Y6iGUUcuh5+bPyKVWuY5EMn8Z7HyRGqWapnq5I1xOD1JVaqSjNwKFoBIgt1CVGr001O9DWUJ9p7SxMhZc7WRQxKRloxYrD6Gkcr0mq8yCo/KHeEEQNvTfWSOeTce1gdVW2yZq3E2J/SAVNF7GCMjf9nzVv/VZGrkrx3FIK81KHeJdWKcSEOSJKjG4bZqVPeHKwRAQ2IAQGwhuJWBGip41mHge0YKg7ydI3LY4th4rsZqqBx670wyKDM16MELAhH7MUNW9ux5d0AOZmBOz9daGwEMAHzHSHLaZ+OU/4YFYLHXSK8xkp4zjjAGLdsG7NrsVameNVQfWLqjrRhsec99I1j19b1Wbw2p4t+MFTROn807Iaii02+MVP3i0fS9njfTqzZtD5crWwDAAq0SAGjXYHOJtHufPh/92jAFCBoG9Aeka/e+izg4qcpg5ebIyiFy1DxqiLXR2LyqsYW1/iJH4KtojQN9qIqRJIMyO3LkEjDzHyxOUS3TDOWUIVsCh9Hn0Ni8PRwAtOnZ+3KS1KZ330sjty0TabhuTFBSPWfvDUELVxxupydD1EI0BGUkOW30ekiw7HSS1HxBww+zB8JVEjFODtFK0yfR82ixOcTYBrPFNNXoSXL6F9Op6nmgaRBrjbFGbCVsd+UT26DXvm+8eN4lF1/43pWweSw2CKpVpH0hBSQYyAkXX/zMl98O++XlDQBThXFtPmRQjv0gMkSSd3ba02tTGkOIMWrU7CoYeSKKEnSbQs1xDpzFKwxVUQPzBv7acYFgsK4vVVLlmPHDOiQ4nCFLyajDuomBxeFvDf6ZkVTOHjNutvKQMoOlvnlnJjWQQzeFafHAYeXxGiIZ06BVqPckGTjr+qOGT98drbB/KKWRFbWkrPhxB5EsawBg5ZQV05J67o1EKogBgLuYsnHKzzeMY6bGuTsgr5Uyix2byMZP/2DFsA9srmPoWWXjEgXt18jKM15aBiaXOFxDz8ih/4kkmx89+uCLBzWmKav2IR/DxL1gizFYrpmVI3eGtbKpL6DKyN97LBAEPUeXArNV45+NJ6AB605VLfMkAx+BBRzOIhnJyB+GfvK4D7p91iqzh84KyvEXLQODlq/FxmHu1tu9/gPJGHysFEMkZ3z+XuSfA3AeD4azuF1TVlROuHQelaQ263OtK6Gh56p9Op7GWIGMnL6ig5gMgV1x682O+Utj1DG73BRUg5KBj3Xpt3jnTbZbvM8Oy/VeCiZxBhaXcZ4nGbxP0zQtcfxKMHlO1Soih3UoxGKFcVpK0xBC8OT3fSB5LLZhUJYrh43w345Qlpc+ef/DUSOHTRw7edrUqdOmziZjPs/3WxspxGJvagXlzBVhYPAMfa3GLVaAiDjnnJU6gsFFrEQGPg1j0OYXlmkglaX1yyzO8yUfooa/Bqy37EVs9gPKLDYMJBvvXx1waBGt/fXhANode9I7KcmoIQRSyfTD89Y3OHbEFsD2p7aCWDzIXE2/xgwGHokE5QbbvPrD3F8+mknNNa0v+jRAABhZ9JGprFgKzDnpk99HflbiiKEc/cO401DucJwGaojK7JSHwuY5i1UNaVNJJNcqE6jM1pSnwOUQ6fIHI8tj4JqHk4yc/dytD+wIYKnFe62y3BoDyje98zfmj2HuGmILcTggR+RwC8DI0qMYahL4cisjecRag/nSYqMQK2kcsxQMrLzEZmYrTzUGEGNepmcMDOcArd5m2ljhdH5+1Sk7ANagZWy6wlgLoMOqe905mOUx6I9P7tcBMBaLQ5DpcKPmyO15WIUE97FADXc98uegTSCAwYqzWQpey6ghR6YG0pPkB089tYF12JRBmdfzgCyx1hi75Fcac3k+Yls5l5RDXJJYa61zrewq43NE3tnDSA6HG+lZ+ZexDJH393cArLXIv+ijDHmCftcRphArNzLkSQDAYpvZUWtzKyxyCgC06tKw6MmPHf/kpR0h9SNY5A8GspSSTHk2HOBwN2dmRV9aARYQtH2bXjlzbDwTR36UNvGHbhBAsP9BXQA4g5azBSBJAwCc8+Hulww8ZrPNd28NILECCwFsImX7Ra95Yo5DKjjc4EsavObLHr0kDGCw+Wwqs5U5QxqjV8bAGGIkw5jnXrn9JUbmDmG7DDEALORKhir2Q+WOrZG3/7QcntfCorLDJnODVlJSA08HDGAFYoyxFV0DVp1GzcN3t+osUoBYfJJDObUbBEADTqWvReT5+dBx400v+nbKbzNZfhtc/cDhNk3JGEnVCUuLLbuFIatp2vilYcq6fc2gnDuKw06cQk8eAIuKSWLRghZki3XotygqGiMoN6hosZFnGrJjDCEoqSGm8cAKCW5iYIEhxBKPQpIxR1msMqfy5f49HiSpzB05dvEyAQas1QErPkBlbuVPD150xwMXX3zxeRd//Ob1lx6+zoABAzbYf4t1bo2ROR4UA2MznTWPM2XOoMrzIGi/xTYWgvzi7AcMOajkTcaJGCnPYzr8miPyxy7OGQAWdzGthZ4JV0mk0/PMjj6U9PsGMfWT4BB6ZgY+CYeyUxizUj7qLACL1ebEGINX8okJ5Cv7QpApVtCSt845a62gQHHbDWN+jYGk8ogct2shpAYeUebkOYasGHIorz5+FjVLtfnS1U66Z1gMkdX8uRgMBJ0emzbl54/GM7LGU6dNmzqDs6eSWinwaFjkPKgUmFej8r5VOizywPQXjEGVtrXbzWsepuEZtLLIFFPJYrPZqhUCn0kACGCk8zdMa8AL8zjZohR8iBqVZOBP7UTqx2C5MRrLNM5eDQaAxXYhaJkGHoIEgMGa84In2dT00f1nb7pFAoP/Bo1BLQXrP37pOy++9uq/Bx576AXXP6BkOmzyhJf6wWQ4nM9UM7QanbMZHOBwl1aoctJEZcXIH04ZP/SB76msasTiMLDYhkqSXquKPq3ofVoKLA/KyJye2yPBijcfsPEWm2943H+aqXkiy+dNms4rE0GVAgDPMOQJHNwLaL9Uz65du7cCALHW2tZ2s7msRI1f7vmvJQHAyppjGYqK/HAJMZUSXBpLrBz4EmwdweIlBgYy8B4YZGwSmRk5YjExACx2Zsoh916+2opJawBI8F+wQZVHjfxyx17rrAIIMgWLjCcZQohkKI9lGnz8oxsMjPT4nrFMOexXao6qS9ce9wdjdWOWzDg8eI0hstZamfl2gjUfsrIy95wflJFUPRO2CsE6e5922RDGPCR/vveh98f+8OWXX7+2Iowg+/BSzJH5TWsYwGHDv+i1gsaQx/MAWFQU0/Yd+hyeD8Khjh3OZyRJ/b2PZBhs2jw9qMZY4v2wAGCw+HG7H7wMMsVawX/F4py1zjrnrHMWi3cBACOoKNj0o4ksn63MTH3qSfJTawQGS33sg5KMvG2TOaqVVPPFwCIj/+oHA4e7GTifqs5bE04eC80hU1nZh/DiirdpINXzwmqMLPU7C1Tm/MgZ9Hn6gw+eOPaWaVTmjSV/rzMCwGLZz6maoZGVY0rPi8VUctjZB+YMfLS+BH2nsHlsOkbPQYKsjad+PjuSZNxAMipaZ4zgv3RxQGKsFeQ0SNoc+NbxAw9dYqcLz3nz7YeGkeTEr0b+/i8YAAZbktGH6H3TtEgyBlJZ/cwv3gpFjF8OBhbnMM4vkaMWR4I96ZX5leSoXV+gzoyk5+3VOGw0O6RprIYhTX0MIXg/vavgXyw0cmgrCMoT9LhoripJJb9/ZTY1o0k970YOg5vp891TX4AdzKbS1+fN2lxchaUbUzbOHjXk3f0gyJbEOYP/7o1B1QZV9jvtxGsvWtUt3h0CAIK+741nxRhCJDUyBqUGLVNVZfh05+OpqmWqmqXatBYsHPaZfwJ/WQQO/WdoFcrm96YHPvkYA8segsmX4MjglcUrx7QD9ovNIYSgVSgnL1EBBjjEB2XUKQd03Hg0YxnHz448CS7PlQz57qozi7M0cE7Th22NZEBw8Y+PbrvZUh0Awd+cYqxzzljrrHXINIBBxQ5L7X7nYx89dMenniQ/vM6zRDJVkhrSGJRpmDeV5T4teY3Bpz5ExmZuBQuDdZqo8833PWDR/QeGfIFPdx/G4/ACY8Y9sLnE4T6mrKHnf2DlYQYWGXk7XBZMK9zHZkb+ccLnnhVDSm4CW8lhH/o8UU+ErSeRXq+qn8ofl4dBJfREubH4+1OQ0ySJS6wYg4qCcgPYdY8/953zWuGkY9f+6PMJDH8MHRLJwKbpJKk6d9pskixFZqbKdxYTA6BhOGMxqjWLOmNVJNgqRs2j2rRL4jZbp/0jVGbcXY1JXqKvzWVI8HxBgY/CVoAxi37FQCqpGcrfxmrTVQ5SyWDlmdQcyvVh6snhRfKo3s9sDIecBtY5I4K/e8VYY2AtsgVAV7Pmxfv1vGIWv7t916N3Wv/cSZ/cN41vr7fpqZdcccKOexx45gMffjWHM8/qAAMA7ueQhsoxhqCMIQSSGiqqKklVjSEzqsYQ6bkDLN6hZ+4YjwZWPfJTRpZH/toK+dD9W4baXIcETxSk89aHqQSDJcYykjFkkR/+yD+7waKyxcZzYwiaFfliJ5E6EsExH1xkAAhyi+DvZeOccwJrDQwALHPrfj2QuXwXrPvRecjbodvK2/QHBOXtJ7PqSJJh+kzmDWnqWbUvxc2Azaj0ITtNfYgx3HzONDIwU0PzsjB5DJYcy1ib62HafstYhOd1xiCvxSZTGFlR55AMTUeIy+FwOJtIjRUed4I67wAYJ/ib3IhNnAEA55y1CeBgjHNJkiTOJYlFuRNktnrmi/cuO+S8J64aOPD0d0b8+uAxu2+6781vn7ZV1567HDPwiDvevO/NIdOmkuScaVN+eP/jz74a9N4fU2eOeP83ktvCLPLG9BnMrTGSsanZZ6ec0zefxXoatRapXgNp/SejqkZVLVNVpaqPD1WBBuzSFJVk9IGzrx088ufAId0geQaSQweXmKmc1hNSXxYGf7sbawWZVmCQW0SstSh2sQ4ossu66xxw6SVnbLHuWm0BGGCRtTdcAj1O/HnkGnBos/5Gt/3w5eDBX3716b2PfDw0stqf9oEg347qqSGEEEkqSS2PITMq/wX0b2RljSGw8ncOVTp8TB9VWf7DjaPn8ON9GvIYrPvHo4s0bP0jI8nAa2BQ54L/YRpjXUUDOGeNddZZEeucc9Y55LXGGusAwAK9FwcgANCza9euXbt1Ajr1WWfdjTc/9oY7rz56tzvuvfueOw/tDUFugxPZGJiZpj76NA3Mq/O+7wscPWemnzlt8l8Tps9Tkn7a2Kl+5pR57y4LqcLKLmPJqM9f9k0jR7z266DDO6Havs6i26tlGvy69fc/TRFUFiMo0ljrkiRx1gpEBDDWGZgEEABirUW2NSjSIb/FJnPI6d+88ezr41lx6tSpM0Z8+vT5b3z01OF92gBo1bPPmr27dG7XqdNKux9+zdnrde3Qa4NeXXo3QFCtoP3xv87hQHTqfUVc2TnAVQNgmz9VSaZ8qY3I/5DmY2NQUbIhYmyVxhpULZtdcMT6CYCV7nr8zAPPufjC/dcZsM4GS6IuDao3QPttD1heBJ33bwexgiqNWeKcGYwkQ2jeCg7/3BQAEGcdqrTZkiFiJNNYZ50RESMiKFQsMgWAoGqxybtkJGMzeYex+CenTRIrAKw1Sbmz1jqD+dc4ZwCIE1Sf4Dg2xeg9Oe1oEfxDVLCAF5u8qClJjr1hAwj+IS3S+jWm/uM7D1sKcPjHtMGiB++wYgMAZ/GPa2sN/lktzhr8n///z///5///8///+f///P9//v8///+f//9/lQMAVlA4IAYJAABQ3wCdASq1AtACPm0uk0akIqGhLF9YAIANiWlu4XU+CP4B+AH6AfwD9F3dKboMP4B/AP4B+AH6AfwD9/e/wbZeIQVEIAS1/srqWv9ldS1/srqWv9ldS1/srqVIxEfeGgqIQAlr/ZTG3ksiRJcvIKo8oYLLqupa/2V1LVYqdgpR+iog97byZoBzMwcVVC0qOvBSFtAs4nTyWv9ldS1/srqVUYJ1JAHdfTBvg/QP91z/JnyMbHZite26HFVSlxkpYtUkxNsHhme1/srqWv9iNnvEvsxh/5eVC257FSjnLtQtKjrwTrCddexWK3YrkBFLLqupa/2VxaFUdIfKLuS8iPpoPE9T61H4BmQklf2V0/cR2aFJg0nsycIHpJVTM9r/YPofiQvOP+q63KTmw4CACWvvci4hBUQf+pPRVy41iRaNN8Qy0G40NAAZCUQVc1QcUsMGUsuq6lr/ZXUtf7K6hCZ+tR/FHdFoepEqrpOkLs4NMQgqIQAlr/ZXUtf7K6lr/MZSITdJD8cVc8intf7K6lr/ZXUtf7K6lr/ZXUtf7E71YcwAlr/ZXUtf7K6lr/ZXUtf7K6lr/ZXUtfQoiAdmWqqhv7MtD2NqeKqlP32Cggl5v9v9ldS1/jC8fZZUQNkKccuq6lr/E+wr4HznKPluxXH89IhFMG62efU99insTqEXhWCNtljY7FvjEH0qVW3h2W/tifV0loV8xCCmrABFnaQwWWfE0wWLcXr1l0fs6lbFRozgkoIH2fvd8TIP+WfzuNMOXig/6qEy8ON3Cq1ZawGgUMFLp88mP/2uK8qIGYKoVGhn9N/Ib7P5wH+lZo/jZGC/DUZGL8oz4oP+1HxOk9qZZ2OkOD7hgH/ob19dO01mDonK0TVuaVfrzYWxxxMbquVJmvfNtUzPWdcmmXiDyxlqb7vjRMujVD9uOS+GNzqVZOxrxlORZ6y6qLVYDl1XEROCe/Vbf4wy9JZZaJJEfM6b7iVWndxmNqoa49hW1VwDO+xJInLKupWdcmmXiDqTlHoc82YRRBmKRPlWqd5zr6ldzTclOVW7yVzaqulLHijuNzs+SJeorFtmFccUZ+Gl4g8sFStGp+GOVvJb1nP9c0N/Zlqqm8v4kDLj9Vu1UhU3cxfUf/sLBTgW2CBxv3IEFQ0wvAaHKpGiOzoQam28Oy3itkqg9e9jEIAS1/sTxYc1FeUfkpYiNEIAQaXsiY2rpEF0Y8Cyf6F/+1eC7X+9aBtr+TOP3+GZTQqTPAsn+iD4qBp6BdV08NdzbS9Tk3t+7aRvFjqiVooXww/HAT1nxZlwHoSJXqDS9lRA8gyqYf4URgB7AaUQ4wr80pmZgMPmeA8E3UUt9sHlt4dImraohACWvmYW9+AQVEDZCqVDQoSEMy4Uxku/OF/CsfTdPAyt1BX3r/P5vSxydDTPMp89/VbtVUySPOP+q63lRB/6HpyJ6X9u+EWpcAkBzo+KWFenye7iliA50dwBtFBopZVtZdBLR5qj/AAJa+9ltS/zb0NiGCR3VEtf7K6lr/ZXUtf7Eml4hA7A76QwWXVLPyT8//xbpg6SBmqUhlutLUuRMtRiD/0PT2v8vFCAEtf7K6hCItKiu9EMX37EFMFsBpDZy8AE+3Qtf7CyORb1l1XTxpEv/wAhREA7JZhysYUKWv9lRcI6FLkFNt4Uzl1XHDaSQJsfzaNTy51LX+W3x6770jU3/L7MOYZDHMlGi3Rx2Q7+W5ow3vhkkRwTFBQV8S2MWapNwWI2kbDhSnIabdIlr/YSzdvPPaW530hd4ATqS5aCBsoeP5GWVEIAPYKB7kOmXJ0Naf7R7KiCaZeIQUytIDTEHbsDy6yF8r16QLZeIQVDFgcF9KEk/+Wf6IP/Q9Pa/2JMEpXV3zeIQVDPH2aVR92h/kGJFL1PG6wHMsn+XKXIMiBS1/srlSZr4WdnR8MXvvm9TvMjiZIy51aT9tG+175ljLVTWyw0+4jlqmDDPAXVdS1N94FgMvWhbg6EQtwjmS+9EBzo+IERwg6jnR8UsP+LP1nR8QGWsyhWDzy51LX+w/Z1CJwUsQHOjuoQhOsRSTaWOS8j8/P62AxmKppbf2WmSdIlr/ZUVw6kKOqJa/2CLOXf0GISjMxlEMZUEDvouBT2q7ytPwxCCogddu3oMTPa/2U3c0NqgoxchaA38XkfOh9YU1it34ZpdC0EQAP2mcc0vBWgBLX+xOC5wgu1LX+AAS1/srqVskAuh9PxB0asbIVQtKjrwUhme1/srqVsePiliA50fFJzWhQeb+wTQ2e+oBY7dPipCAQCVYbKiEAJa/2V1LX+yupa/2V1LX+yupa/2V1LX+yupa/2V1LX+yupa/2V1LX+yupa/2V1LX+yupa/2V1LX+yupa/2V1LX+yupa+YAAP4WoA6vDp4/EEElcSvw7I/Dtv8QG+HSXPw7S/D/Pw7VX+vvEOkL8O3/xF4+JOfEOlX8QTg238SPfESB8Spya4c/iBPw7v+JTJNcWHw9R8QTyYP+I60muCk//yxIAAABN/DqO/D0b4dVPw8A+HWJ8OnS8O4WSCnfiM98RzfET98RM/w8nwCmfiSX4jdScG5JS34lpD8x8P8/EVr4ibvh9z4irZMA/EdLxGn8O53xEaaZpT4dVHw6RKfEPv/ER+krjT8RCP4lT8RDv4h/f4gn8O33w80qjv//t/ZWfD1ymhT4doPh3cpfyeHX34hF8PufEIvh1CPiMN8RiviWnxDoGX4jd+Ijv4iB/xGG+HSID4eYfDvAaAvvEuPiNR4lT8RKPxLT4i5/EQYeIpDw7rfDqKOGeO7c+IdwMkE8vDxn4eHJLHfxDoiPh1cb9Mjtc1eIdBg+JcfEgHw7KPESt8PdfEZf4iAHxHb8Smf/3jfvEVD4iSfiMN8RnfiQv4i/fEWX4i3fEbLw6hPxHY8R/t6PC//9v9u+IhN8R2/EfXxD7N/eKX4h6f4iNHiJu+Ioj4jPfEf2APKD4kL+Ixpoq/iT/xEb/DuR8Omg+Isnw/F8O8VLxkeHgfw80+HVJ8RHPxHp8SNUvvfEOiA+HjPw7RfDpAQXxFr+JOfEOkv8Q6AAAAAAAAA=";var jm=[{a:[.16,.8,3],b:[.8,.34,.05],h:.09,f:[.96,.9,.78],k:0},{a:[.07,.42,2],b:[.95,.58,.1],h:.12,f:[.98,.94,.84],k:0},{a:[.1,.58,2.5],b:[.93,.48,.06],h:.13,f:[.97,.92,.81],k:0},{a:[.1,.5,2],b:[.98,.6,.11],h:1.5,f:[.99,.95,.85],k:0},{a:[.06,.36,1.5],b:[.97,.68,.2],h:1.1,f:[.99,.96,.88],k:0},{a:[.03,.2,1.1],b:[.96,.72,.22],h:.1,f:[.99,.96,.9],k:0},{a:[.32,1.45,4.5],b:[.55,.17,.025],h:.12,f:[.94,.85,.7],k:1},{a:[1.7,4.2,8],b:[.085,.03,.012],h:.8,f:[.85,.71,.53],k:1},{a:[2.2,5,9],b:[.06,.022,.01],h:.9,f:[.86,.74,.57],k:1},{a:[3.2,6.5,9],b:[.035,.014,.008],h:1.2,f:[.78,.62,.44],k:1}],zi={beer:0},Qm=matchMedia("(prefers-reduced-motion: reduce)"),oh=5,dt=()=>(oh=oh*16807%2147483647)/2147483647,lh=(i,e)=>new Promise((t,n)=>{let s=new Image;s.onload=()=>{let r=new At(s);e&&(r.colorSpace=Tt),r.generateMipmaps=!0,r.minFilter=Qt,r.anisotropy=8,r.needsUpdate=!0,t(r)},s.onerror=n,s.src=i}),gn=2.42,pl=.895,Na=.27,Ls=1.74;function eg(i,e){let t=new Uint8ClampedArray(i*e*4);for(let a=0;a<t.length;a+=4)t[a]=t[a+1]=128,t[a+3]=255;let n=(a,o,l,c)=>{for(let u=-Math.ceil(l*c);u<=l*c;u++)for(let d=-Math.ceil(l);d<=l;d++){let h=d/l,f=u/(l*c),x=h*h+f*f;if(x>1)continue;let y=(a+d+i)%i|0,m=o+u|0;if(m<0||m>=e)continue;let p=(m*i+y)*4,M=Math.min(1,(1-x)*3);t[p]=128+h*118*M,t[p+1]=128+f*118*M,t[p+2]=255*M}},s=i/1024;for(let a=0;a<900;a++)n(dt()*i|0,dt()*e|0,(1.8+dt()*1.4)*s,1);for(let a=0;a<620;a++)n(dt()*i|0,dt()*e|0,(2.2+dt()*3.4)*s,1.05);for(let a=0;a<120;a++)n(dt()*i|0,dt()*e|0,(4.5+dt()*4.5)*s,1.15+dt()*.3);for(let a=0;a<13;a++){let o=dt()*i|0,l=dt()*e*.5,c=(50+dt()*190)*s;for(let u=0;u<c;u++){let d=(2.6+Math.sin(u*.09+a)*.8)*s;for(let h=-d;h<=d;h++){let f=(o+h+Math.sin(u*.035+a)*4*s+i)%i|0,x=l+u|0;if(x>=e)continue;let y=(x*i+f)*4;t[y]=128+h/d*46,t[y+1]=128,t[y+2]=70}}n(o+Math.sin(c*.035+a)*4*s|0,l+c|0,6.5*s,1.5)}let r=new Ii(t,i,e);return r.wrapS=ii,r.magFilter=xt,r.minFilter=Qt,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}function tg(i){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d");t.fillStyle="#d2d2d2",t.fillRect(0,0,i,i);let n=(r,a,o,l)=>{for(let c of[-i,0,i])for(let u of[-i,0,i]){if(r+c<-o||r+c>i+o||a+u<-o||a+u>i+o)continue;let d=t.createRadialGradient(r+c-o*.3,a+u-o*.35,o*.1,r+c,a+u,o);d.addColorStop(0,`rgba(255,255,255,${l})`),d.addColorStop(.7,`rgba(214,214,214,${l})`),d.addColorStop(.93,`rgba(120,120,120,${l})`),d.addColorStop(1,"rgba(150,150,150,0)"),t.fillStyle=d,t.beginPath(),t.arc(r+c,a+u,o,0,7),t.fill()}};for(let r=0;r<5200;r++)n(dt()*i,dt()*i,1.2+dt()*2.4,.5);for(let r=0;r<620;r++)n(dt()*i,dt()*i,2.6+dt()*3.6,.6);for(let r=0;r<46;r++)n(dt()*i,dt()*i,5+dt()*7,.62);let s=new as(e);return s.wrapS=s.wrapT=ii,s.anisotropy=8,s}var hh=`precision highp float;
uniform sampler2D bg,logo,bead,foamT;uniform vec4 cov;uniform mat4 pv,mM;uniform float lvl,head,t,haze,ink,pour,storm;uniform vec3 abso,body,foamC;
varying vec3 vP,vN,vR;
float box(float x,float c,float w,float s){return smoothstep(-w-s,-w+s,x-c)*(1.-smoothstep(w-s,w+s,x-c));}
vec3 back(vec3 p,vec3 d,float f,float l){vec4 c=pv*mM*vec4(p+d*f,1.);vec2 s=c.xy/max(c.w,.5)*.5+.5;s=clamp(s,-.4,1.4);return texture2D(bg,cov.xy+s*cov.zw,l).rgb*storm;}
// the room in front of the glass: a tall window on the left, a narrow one on the right, warm lamps above
vec3 env(vec3 d){float az=atan(d.x,d.z),el=asin(clamp(d.y,-1.,1.));vec3 c=mix(vec3(.10,.045,.02),vec3(.035,.045,.065),smoothstep(-.25,.15,d.y));
  float w=box(az,-1.02,.26,.025)*box(el,.33,.46,.03);w*=1.-.85*box(az,-1.0,.012,.012);w*=1.-.85*box(el,.36,.014,.014);c+=vec3(1.9,2.1,2.5)*w;
  c+=vec3(1.5,1.35,1.1)*box(az,1.12,.05,.05)*box(el,.25,.5,.08);c+=vec3(1.6,1.05,.5)*smoothstep(.985,.995,dot(d,normalize(vec3(.35,.85,.5))));return c;}
float fres(float c){return .04+.96*pow(clamp(1.-c,0.,1.),5.);}
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
vec2 cyl(vec3 o,vec3 d,float r){float a=dot(d.xz,d.xz),b=dot(o.xz,d.xz),c=dot(o.xz,o.xz)-r*r,q=b*b-a*c;if(q<0.)return vec2(-1.);q=sqrt(q);return vec2((-b-q)/a,(-b+q)/a);}
`,fl=hh+`uniform float alpha,flipY;
const float R=1.,RI=${pl},BASE=${Na},H=${gn};
float bub(vec2 u,float cols,float sp,float s){float c=floor(u.x*cols),r=h1(c+s);if(r<.45)return 0.;float n=5.+floor(r*7.),y=u.y*n-t*sp*(.7+r*.8)+r*9.,k=floor(y),q=h1(k*3.1+c*7.7+s);if(q<.42)return 0.;vec2 f=vec2(fract(u.x*cols)-.5-(q-.7)*.5,fract(y)-.5);f.y*=cols*6.2832/n*.35;float d=length(f*vec2(1.,1.)),rr=.10+.13*q;return smoothstep(rr,rr*.72,d)*(.35+.65*smoothstep(rr*.25,rr*.9,d))+smoothstep(rr*.4,.0,length(f-vec2(-rr*.35,rr*.4)))*.9;}
vec3 foam(vec2 u,vec3 n,float dep){float a=texture2D(foamT,u).r,b=texture2D(foamT,u*.47+.31).r,g=texture2D(foamT,u+vec2(.006,-.006)).r;float l=.50+.50*max(dot(n,normalize(vec3(-.62,.55,.56))),0.)+(a-g)*.7;return foamC*l*(.70+.34*a*.6+.34*b*.4);}
vec3 stream(vec3 o,vec3 d,vec3 c){vec2 q=o.xz-vec2(.12,-.18);float a=dot(d.xz,d.xz),b=dot(q,d.xz)/a;vec2 m=q-d.xz*b;float r=.052+.008*sin(o.y*9.-t*24.),e=length(m)/r;if(e>1.||pour<.01)return c;vec3 s=mix(body*1.25+vec3(.05),foamC*.8,.18)*(.55+.6*sqrt(1.-e*e));return mix(c,s+vec3(.8)*smoothstep(.2,.0,abs(e-.45)),pour*.92);}
vec3 inAir(vec3 o,vec3 d){float top=lvl+head;vec2 h=cyl(o,d,RI);vec3 w=o+d*max(h.y,0.);
  if(d.y<0.){float k=(top-o.y)/d.y;vec3 p=o+d*k;if(k>0.&&length(p.xz)<RI){float e=length(p.xz)/RI;vec3 n=normalize(vec3(p.x*.5,1.,p.z*.5));vec3 c=foam(p.xz*.62+vec2(.0,t*.0),n,0.)*(.80+.2*smoothstep(1.,.7,e));return stream(o,d,c);}}
  vec3 c=back(w,d,3.,1.2)*.90;vec3 n=-normalize(vec3(w.x,0.,w.z));c+=env(reflect(d,n))*(.10+fres(abs(dot(d,n))));c*=mix(1.,.55,smoothstep(.78,1.,abs(w.x)));
  float lace=texture2D(foamT,vec2(atan(w.x,w.z)*.55,w.y*.6)).r*texture2D(foamT,vec2(atan(w.x,w.z)*.12+.4,w.y*.22)).r;c=mix(c,foamC*.55,smoothstep(.56,.72,lace)*.22*smoothstep(top+.34,top,w.y));return stream(o,d,c);}
vec3 beer(vec3 o,vec3 d){vec2 h=cyl(o,d,RI);float far=max(h.y,0.),k=far;if(d.y<0.)k=min(k,(BASE-o.y)/d.y);if(d.y>0.)k=min(k,(lvl-o.y)/d.y);k=max(k,0.);vec3 e=o+d*k;bool side=k>=far-1e-4;
  vec3 n=side?-normalize(vec3(e.x,0.,e.z)):vec3(0.,1.,0.);vec3 r=refract(d,n,1.34);if(dot(r,r)<.01)r=reflect(d,n);
  vec3 L=back(e,r,3.2,2.4)*1.25;float az=atan(e.x,-e.z);
  // daylight from behind and to the left, which is what makes beer glow
  L+=vec3(1.25,1.12,.92)*(.62*exp(-pow((az+.30)*1.15,2.))+.14)*(.65+.5*smoothstep(BASE,lvl,e.y));
  if(!side)L=vec3(.62,.50,.36);
  vec3 c=L*exp(-abso*k);float hz=1.-exp(-haze*k);float lit=.52+.40*smoothstep(-.9,.5,-o.x)+.16*smoothstep(BASE,lvl,o.y);c=mix(c,body*lit,hz);
  c+=body*.22*exp(-abso*.55)*smoothstep(lvl-.42,lvl,o.y);
  float A=atan(o.x,o.z)/6.2832;vec3 bc=(c*1.1+body*.55+vec3(.10,.08,.05))*mix(1.,.55,ink);float vis=1.-.55*min(1.,haze);
  c=mix(c,bc,clamp(bub(vec2(A,o.y),64.,.8,1.),0.,1.)*.62*vis);vec3 m=o+d*k*.5;c=mix(c,bc,clamp(bub(vec2(atan(m.x,m.z)/6.2832+.13,m.y),34.,.55,9.),0.,1.)*.40*vis);
  return c;}
void main(){vec3 p=vP,rd=normalize(vP-vR),n=normalize(vN),col;float r=length(p.xz);
  if(r<RI+.002&&p.y>1.){col=inAir(p,rd);}
  else{float A=atan(p.x,p.z);vec2 bu=vec2(A/6.2832*2.,p.y/H);vec4 bd=texture2D(bead,bu);float zone=smoothstep(BASE*.7,BASE+.15,p.y)*smoothstep(lvl+head+.06,lvl-.1,p.y)*step(.985,r);vec2 g=(bd.rg-.502)*2.*zone;
    vec3 tg=normalize(vec3(p.z,0.,-p.x));vec3 nn=normalize(n+tg*g.x*.9+vec3(0.,1.,0.)*g.y*.9);
    if(p.y<BASE+.06)nn=normalize(nn+tg*sin(A*16.)*.30*smoothstep(BASE+.06,BASE-.08,p.y)*smoothstep(.0,.05,p.y));
    float cs=max(dot(-rd,nn),0.),f=fres(cs);vec3 rg=refract(rd,nn,1./1.5);vec2 q=cyl(p,rg,RI);vec3 i=p+rg*q.x;
    float wob=.012*sin(A*9.)+.008*sin(A*23.+1.);
    if(q.x>0.&&i.y>BASE&&i.y<H-.03){vec3 ni=normalize(vec3(i.x,0.,i.z));
      if(i.y>lvl+head+wob*.6){vec3 a=refract(rg,ni,1.5);if(dot(a,a)<.01)a=reflect(rg,ni);col=inAir(i,a)*.96;}
      else if(i.y>lvl+wob){float u=smoothstep(lvl+wob,lvl+wob+.07,i.y);vec3 fo=foam(vec2(atan(i.x,i.z)*.56,i.y*.62),ni,0.);col=mix(mix(beer(i,refract(rg,ni,1.5/1.34)),fo*mix(vec3(1.),body*1.2,.5),.6),fo,u);col*=1.-.35*smoothstep(.72,1.,abs(p.x));}
      else col=beer(i,refract(rg,ni,1.5/1.34));
    }else{float k=cyl(p,rg,R).y;if(rg.y<0.)k=min(k,-p.y/rg.y);vec3 e=p+rg*max(k,0.);vec3 ne=e.y<.01?vec3(0.,1.,0.):-normalize(vec3(e.x,0.,e.z)),o=refract(rg,ne,1.5);bool tir=dot(o,o)<.01;if(tir)o=reflect(rg,ne);col=back(e,o,2.,1.5)*(tir?1.2:.9)*exp(-k*vec3(.16,.10,.13));
      float gl=smoothstep(BASE*1.5,.05,p.y);col+=body*(.30+.34*sin(A*16.+rg.x*7.)*sin(A*5.+2.))*gl*exp(-abso*.35);col+=env(reflect(rg,ne))*.28;col*=mix(1.,.45,smoothstep(.86,1.,abs(p.x)));}
    // edge of the glass wall reads as a dark line with a bright one inside it
    float ed=abs(p.x);col*=1.-.55*smoothstep(.955,.995,ed);
    // their logo, printed on the outside
    vec2 lu=vec2((A+.02)/1.72+.5,(p.y-.50)/1.30);float lm=texture2D(logo,clamp(lu,.004,.996)).a;if(lu.x>.006&&lu.x<.994&&lu.y>.006&&lu.y<.994&&p.z>0.){float m=smoothstep(.06,.9,lm);vec3 kc=mix(vec3(.018,.014,.012),vec3(.80,.77,.70)*(.55+.45*max(dot(n,normalize(vec3(-.6,.4,.7))),0.)),ink);col=mix(col,kc,m*.95);}
    col+=vec3(.30,.33,.38)*bd.b*zone*pow(max(dot(nn,normalize(vec3(-.45,.75,.5))),0.),14.)*1.5;
    vec3 rf=env(reflect(rd,nn));col=mix(col,rf,f)+rf*.10*(1.-f);
  }
  float al=alpha;if(alpha<.99)al*=exp(-p.y*1.35)*smoothstep(0.,.02,p.y);
  gl_FragColor=vec4(col,al);
  #include <colorspace_fragment>
}`,ch=hh+`uniform float alpha;void main(){vec3 rd=normalize(vP-vR),n=normalize(vN);float c=max(dot(-rd,n),0.);vec3 g=refract(rd,n,1./1.5);vec3 o=refract(g,normalize(mix(-n,g,.35)),1.18);if(dot(o,o)<.01)o=g;
  vec3 col=back(vP,normalize(mix(g,o,.6)+vec3(-n.x,-n.y,0.)*.55),2.6,1.6)*(.55+.55*c);col+=env(reflect(g,-normalize(n+vec3(0.,.12,0.))))*.42;col+=body*.16*exp(-abso*.4)*smoothstep(1.5,.95,vP.x);col*=1.-.62*pow(1.-c,2.2);
  vec3 rf=env(reflect(rd,n));col=mix(col,rf,fres(c))+rf*.14;gl_FragColor=vec4(col,alpha*(alpha<.99?exp(-vP.y*1.35):1.));
  #include <colorspace_fragment>
}`,ng="varying vec3 vP,vN,vR;void main(){vP=position;vN=normal;vR=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";async function ig({renderer:i,scene:e,camera:t,small:n}){let[s,r]=await Promise.all([lh(rh,1),lh(ah)]);s.wrapS=s.wrapT=Ai;let a={bg:{value:s},logo:{value:r},bead:{value:eg(n?1024:2048,n?512:1024)},foamT:{value:tg(512)},cov:{value:new lt},pv:{value:new at},lvl:{value:Ls},head:{value:.36},t:{value:0},haze:{value:.2},ink:{value:0},pour:{value:0},storm:{value:1},abso:{value:new U},body:{value:new U},foamC:{value:new U}},o=w=>w.map(I=>new Ee(...I)),l=new ds(o([[0,0],[.88,0],[.945,.012],[.985,.05],[1,.11],[1,.6],[1,1.2],[1,1.8],[1,gn-.075],[.992,gn-.03],[.972,gn-.006],[.95,gn],[.925,gn-.008],[.905,gn-.03],[pl,gn-.05]]),n?96:160),c=new ls(pl,n?64:96);c.rotateX(-Math.PI/2),c.translate(0,gn-.05,0);let u=new Li([[.95,2.02,0],[1.12,2.05,0],[1.36,2.04,0],[1.58,1.93,0],[1.68,1.68,0],[1.68,1.32,0],[1.64,.98,0],[1.5,.72,0],[1.28,.58,0],[1.1,.54,0],[.95,.55,0]].map(w=>new U(...w)),!1,"centripetal"),d=new fs(u,n?70:110,.128,n?18:28);{let w=d.attributes.position,I=d.attributes.normal;for(let O=0;O<w.count;O++){w.setZ(O,w.getZ(O)*1.35);let z=new U(I.getX(O),I.getY(O),I.getZ(O)/1.35).normalize();I.setXYZ(O,z.x,z.y,z.z)}for(let O=0;O<w.count;O++){let z=w.getX(O),P=1+.55*(1-ci(.96,1.2,z)),B=w.getY(O)>1.3?2.03:.55;z<1.25&&w.setXYZ(O,z,B+(w.getY(O)-B)*P,w.getZ(O)*P)}}let h=new bn;e.add(h);let f=(w,I,O)=>{let z=new bt({uniforms:{...a,mM:{value:new at},alpha:{value:O?.24:1},flipY:{value:O?1:0}},vertexShader:ng,fragmentShader:I,transparent:O,depthWrite:!O}),P=new Et(w,z);return P.frustumCulled=!1,O?(P.scale.y=-1,P.renderOrder=2):P.renderOrder=5,h.add(P),P.onBeforeRender=()=>{z.uniforms.mM.value.copy(P.matrixWorld),z.uniformsNeedUpdate=!0},P};f(d,ch,1).renderOrder=1,f(l,fl,1);let x=f(d,ch,0);x.renderOrder=4,f(l,fl,0),f(c,fl,0);let y=new bt({depthWrite:!1,depthTest:!1,uniforms:{bg:a.bg,cov:a.cov,t:a.t,storm:a.storm,mob:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy*2.,1.,1.);}",fragmentShader:`uniform sampler2D bg;uniform vec4 cov;uniform float t,storm,mob;varying vec2 u;void main(){vec3 c=texture2D(bg,cov.xy+u*cov.zw,.6).rgb*storm;
    // slow weather: patches of light drift over the painted boards
    float w=sin(u.x*3.1+t*.10+sin(u.y*4.+t*.07)*1.2)*sin(u.y*3.7-t*.06+u.x*1.3);c*=1.+.20*w*smoothstep(.35,.6,u.y);c*=mix(mix(.46,1.,smoothstep(.22,.62,u.x)),mix(1.,.42,smoothstep(.50,.72,u.y)),mob);gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`}),m=new Et(new Vn(1,1),y);m.frustumCulled=!1,m.renderOrder=-10,e.add(m);let p=(w,I)=>{let O=new bt({uniforms:{...a},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 abso,body;uniform float lvl,t;varying vec2 u;void main(){"+w+"}",...I}),z=new Et(new Vn(6.4,6.4),O);z.rotation.x=-Math.PI/2,z.position.y=.003,z.renderOrder=3,h.add(z)};p("vec2 p=u*3.2;float r=length(p);vec2 s=p-vec2(.75,-.28);float a=.80*smoothstep(1.16,.93,r)+.0;float b=.46*exp(-dot(s,s)*.62);gl_FragColor=vec4(.02,.008,.004,clamp(max(a,b)*smoothstep(3.2,2.2,r),0.,.86));",{}),p("vec2 p=u*3.2-vec2(1.15,.30);p=mat2(.96,-.27,.27,.96)*p;float d=length(p*vec2(.72,1.7));float ring=exp(-pow((d-.62)*3.2,2.))*.35+exp(-d*d*1.5)*.8;ring*=.8+.2*sin(p.x*9.+sin(p.y*13.)*1.4);float k=smoothstep(.3,1.6,lvl);vec3 g=body*exp(-abso*vec3(.5,.35,.2));gl_FragColor=vec4(pow(max(g,vec3(0.)),vec3(.55))*vec3(.9,.8,.7)*ring*.42*k*smoothstep(3.,1.4,length(u*3.2)),1.);",{blending:xs});let M=new cs(.05,.062,4,14,40,!0);M.translate(.12,gn+1.95,-.18);let A=new bt({uniforms:{...a},transparent:!0,vertexShader:"uniform float t;varying vec3 n;varying float y;void main(){y=position.y;vec3 p=position;p.x+=.008*sin(p.y*7.-t*22.);n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`uniform vec3 body,foamC;uniform float pour,t;varying vec3 n;varying float y;void main(){float c=clamp(normalize(n).z,0.,1.);vec3 k=body*(.55+.8*c)+foamC*.12+vec3(.9)*smoothstep(.90,.98,dot(normalize(n),normalize(vec3(-.45,.1,.88))));k*=.92+.08*sin(y*14.-t*30.);gl_FragColor=vec4(k,pour*.96);
    #include <colorspace_fragment>
    }`}),b=new Et(M,A);b.renderOrder=6,b.frustumCulled=!1,h.add(b);let C=zi.beer,T=zi.beer,R=9,_={},E=(w,I,O,z)=>w.value.set(I[0]+(O[0]-I[0])*z,I[1]+(O[1]-I[1])*z,I[2]+(O[2]-I[2])*z),F=w=>{let I=jm[w];E(a.abso,I.a,I.a,0),E(a.body,I.b,I.b,0),E(a.foamC,I.f,I.f,0),a.haze.value=I.h,a.ink.value=I.k};return F(C),{resize(w,I){let O=w/I,z=O<.8;_=z?{x:.34,y:1.62,z:13.7,ty:1,fov:24,sx:0,sy:-.25}:O<1.2?{x:.3,y:1.72,z:14,ty:1,fov:22,sx:0,sy:-.19}:{x:.3,y:1.72,z:11.2,ty:1,fov:20,sx:-.205,sy:-.035},y.uniforms.mob.value=O<1.2?1:0,t.fov=_.fov,t.setViewOffset(w,I,_.sx*w,_.sy*I,w,I),t.updateProjectionMatrix();let P=1600,B=1e3,V=Math.max(w/P,I/B)*1,J=w/(P*V),Q=I/(B*V),le=z||O<1.2?.42:.5,ge=z||O<1.2?.3:.4;a.cov.value.set(li(le-J/2,0,1-J),Q>.98?.44-ge*Q:li(.44-ge*Q,0,1-Q),J,Q)},update(w){let I=Qm.matches,O=w.dt;if(a.t.value=w.t,zi.beer!==C&&(C=zi.beer,R=I?9:0),R<9&&(R+=O),R<.55){let P=ci(0,.55,R);a.lvl.value=Ls+(Na+.02-Ls)*P,a.head.value=.36*(1-P)+.02,a.pour.value=0}else{T!==C&&(T=C,F(C));let P=li((R-.75)/2.3);a.pour.value=ci(.55,.72,R)*(1-ci(2.85,3.1,R));let B=1-(1-P)**1.5;a.lvl.value=Na+.02+(Ls-Na-.02)*B,a.head.value=R<4?.03+.44*ci(.05,.8,P)-.11*ci(2.9,4,R):.36,R>5&&(a.lvl.value=Ls,a.head.value=.36,a.pour.value=0,R=9)}b.visible=a.pour.value>.01;let z=Math.sin(w.t*.19)*.16;t.position.set(_.x+w.px*.9+z,_.y-w.py*.35,_.z-w.p*1.1),t.lookAt(_.x*.99,_.ty,0),t.updateMatrixWorld(),a.pv.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}}}var sg=sh(document.querySelector("canvas[data-scene]"),ig,{box:document.querySelector(".stage"),tone:!1,still:4,alpha:!1});window.__mug={set(i){Object.assign(zi,i),sg.invalidate()},ui:zi};document.dispatchEvent(new Event("scene-ready"));})();
