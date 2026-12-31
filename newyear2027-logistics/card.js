var c0=0,Lh=1,l0=2;var gd=1,Sf=2,ts=3,As=0,Jn=1,de=2;var Ts=0,Vr=1,Ih=2,Dh=3,Hh=4,f0=5,Qs=100,h0=101,u0=102,Uh=103,Nh=104,d0=200,p0=201,m0=202,g0=203,Nl=204,zl=205,y0=206,_0=207,x0=208,E0=209,v0=210,M0=211,b0=212,T0=213,w0=214,S0=0,R0=1,A0=2,Ba=3,C0=4,P0=5,L0=6,I0=7,vc=0,D0=1,H0=2,ws=0,U0=1,N0=2,z0=3,F0=4,O0=5,B0=6;var yd=300,Yr=301,Zr=302,Fl=303,Ol=304,Mc=306,Co=1e3,Di=1001,Bl=1002,ti=1003,zh=1004;var tl=1005;var wi=1006,G0=1007;var Po=1008;var Ss=1009,k0=1010,V0=1011,Rf=1012,_d=1013,vs=1014,Ms=1015,Lo=1016,xd=1017,Ed=1018,tr=1020,W0=1021,Hi=1023,X0=1024,q0=1025,er=1026,Jr=1027,Y0=1028,vd=1029,Z0=1030,Md=1031,bd=1033,el=33776,nl=33777,il=33778,sl=33779,Fh=35840,Oh=35841,Bh=35842,Gh=35843,Td=36196,kh=37492,Vh=37496,Wh=37808,Xh=37809,qh=37810,Yh=37811,Zh=37812,Jh=37813,$h=37814,Kh=37815,Qh=37816,jh=37817,tu=37818,eu=37819,nu=37820,iu=37821,rl=36492,su=36494,ru=36495,J0=36283,ou=36284,au=36285,cu=36286;var Ga=2300,ka=2301,ol=2302,lu=2400,fu=2401,hu=2402;var wd=3e3,nr=3001,$0=3200,K0=3201,Af=0,Q0=1,Si="",rn="srgb",is="srgb-linear",Cf="display-p3",bc="display-p3-linear",Va="linear",tn="srgb",Wa="rec709",Xa="p3";var xr=7680;var uu=519,j0=512,tm=513,em=514,Sd=515,nm=516,im=517,sm=518,rm=519,Gl=35044;var du="300 es",kl=1035,ns=2e3,qa=2001,Cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pu=1234567,Wr=Math.PI/180,Io=180/Math.PI;function Wi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function Ln(n,t,e){return Math.max(t,Math.min(e,n))}function Pf(n,t){return(n%t+t)%t}function om(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function am(n,t,e){return n!==t?(e-n)/(t-n):0}function To(n,t,e){return(1-e)*n+e*t}function cm(n,t,e,i){return To(n,t,1-Math.exp(-e*i))}function lm(n,t=1){return t-Math.abs(Pf(n,t*2)-t)}function fm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function hm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function um(n,t){return n+Math.floor(Math.random()*(t-n+1))}function dm(n,t){return n+Math.random()*(t-n)}function pm(n){return n*(.5-Math.random())}function mm(n){n!==void 0&&(pu=n);let t=pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gm(n){return n*Wr}function ym(n){return n*Io}function Vl(n){return(n&n-1)===0&&n!==0}function _m(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ya(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),f=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*f,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*f,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*f,a*l);break;case"XZX":n.set(a*f,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*f,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rd={DEG2RAD:Wr,RAD2DEG:Io,generateUUID:Wi,clamp:Ln,euclideanModulo:Pf,mapLinear:om,inverseLerp:am,lerp:To,damp:cm,pingpong:lm,smoothstep:fm,smootherstep:hm,randInt:um,randFloat:dm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:ym,isPowerOfTwo:Vl,ceilPowerOfTwo:_m,floorPowerOfTwo:Ya,setQuaternionFromProperEuler:xm,normalize:Xe,denormalize:Vi},mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],d=i[2],u=i[5],g=i[8],y=s[0],p=s[3],m=s[6],x=s[1],_=s[4],E=s[7],w=s[2],M=s[5],A=s[8];return r[0]=o*y+a*x+c*w,r[3]=o*p+a*_+c*M,r[6]=o*m+a*E+c*A,r[1]=l*y+f*x+h*w,r[4]=l*p+f*_+h*M,r[7]=l*m+f*E+h*A,r[2]=d*y+u*x+g*w,r[5]=d*p+u*_+g*M,r[8]=d*m+u*E+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,d=a*c-f*r,u=l*r-o*c,g=e*h+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=h*y,t[1]=(s*l-f*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(f*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*c-l*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(al.makeScale(t,e)),this}rotate(t){return this.premultiply(al.makeRotation(-t)),this}translate(t,e){return this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},al=new Re;function Ad(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Em(){let n=Do("canvas");return n.style.display="block",n}var mu={};function wo(n){n in mu||(mu[n]=!0,console.warn(n))}var gu=new Re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),yu=new Re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),oa={[is]:{transfer:Va,primaries:Wa,toReference:n=>n,fromReference:n=>n},[rn]:{transfer:tn,primaries:Wa,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[bc]:{transfer:Va,primaries:Xa,toReference:n=>n.applyMatrix3(yu),fromReference:n=>n.applyMatrix3(gu)},[Cf]:{transfer:tn,primaries:Xa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(yu),fromReference:n=>n.applyMatrix3(gu).convertLinearToSRGB()}},vm=new Set([is,bc]),qe={enabled:!0,_workingColorSpace:is,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!vm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=oa[t].toReference,s=oa[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return oa[n].primaries},getTransfer:function(n){return n===Si?Va:oa[n].transfer}};function Xr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Er,Za=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Er===void 0&&(Er=Do("canvas")),Er.width=t.width,Er.height=t.height;let i=Er.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xr(e[i]/255)*255):e[i]=Xr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mm=0,Ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Wi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ll(s[o].image)):r.push(ll(s[o]))}else r=ll(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bm=0,_i=class n extends Cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Di,s=Di,r=wi,o=Po,a=Hi,c=Ss,l=n.DEFAULT_ANISOTROPY,f=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Wi(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===nr?rn:Si),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Co:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Co:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rn?nr:wd}set encoding(t){wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===nr?rn:Si}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=yd;_i.DEFAULT_ANISOTROPY=1;var In=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],d=c[1],u=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,E=(u+1)/2,w=(m+1)/2,M=(f+d)/4,A=(h+y)/4,I=(g+p)/4;return _>E&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=A/i):E>w?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=M/s,r=I/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=A/r,s=I/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(h-y)*(h-y)+(d-f)*(d-f));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-y)/x,this.z=(d-f)/x,this.w=Math.acos((l+u+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Cs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new In(0,0,t,e),this.scissorTest=!1,this.viewport=new In(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(wo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===nr?rn:Si),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new _i(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ss=class extends Wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$a=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xl=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=y;return}if(h!==y||c!==d||l!==u||f!==g){let p=1-a,m=c*d+l*u+f*g+h*y,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),M=Math.atan2(w,m*x);p=Math.sin(p*M)/w,a=Math.sin(a*M)/w}let E=a*x;if(c=c*p+d*E,l=l*p+u*E,f=f*p+g*E,h=h*p+y*E,p===1-a){let w=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=w,l*=w,f*=w,h*=w}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+f*h+c*u-l*d,t[e+1]=c*g+f*d+l*h-a*u,t[e+2]=l*g+f*u+a*d-c*h,t[e+3]=f*g-a*h-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),d=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*f*h+l*u*g,this._y=l*u*h-d*f*g,this._z=l*f*g+d*u*h,this._w=l*f*h-d*u*g;break;case"YXZ":this._x=d*f*h+l*u*g,this._y=l*u*h-d*f*g,this._z=l*f*g-d*u*h,this._w=l*f*h+d*u*g;break;case"ZXY":this._x=d*f*h-l*u*g,this._y=l*u*h+d*f*g,this._z=l*f*g+d*u*h,this._w=l*f*h-d*u*g;break;case"ZYX":this._x=d*f*h-l*u*g,this._y=l*u*h+d*f*g,this._z=l*f*g-d*u*h,this._w=l*f*h+d*u*g;break;case"YZX":this._x=d*f*h+l*u*g,this._y=l*u*h+d*f*g,this._z=l*f*g-d*u*h,this._w=l*f*h-d*u*g;break;case"XZY":this._x=d*f*h-l*u*g,this._y=l*u*h-d*f*g,this._z=l*f*g+d*u*h,this._w=l*f*h+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],d=i+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>h){let u=2*Math.sqrt(1+i-a-h);this._w=(f-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-i-h);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+h-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ln(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,d=Math.sin(e*f)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new S,_u=new Dn,Ui=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),ca.subVectors(this.max,mo),vr.subVectors(t.a,mo),Mr.subVectors(t.b,mo),br.subVectors(t.c,mo),gs.subVectors(Mr,vr),ys.subVectors(br,Mr),Ys.subVectors(vr,br);let e=[0,-gs.z,gs.y,0,-ys.z,ys.y,0,-Ys.z,Ys.y,gs.z,0,-gs.x,ys.z,0,-ys.x,Ys.z,0,-Ys.x,-gs.y,gs.x,0,-ys.y,ys.x,0,-Ys.y,Ys.x,0];return!hl(e,vr,Mr,br,ca)||(e=[1,0,0,0,1,0,0,0,1],!hl(e,vr,Mr,br,ca))?!1:(la.crossVectors(gs,ys),e=[la.x,la.y,la.z],hl(e,vr,Mr,br,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ji=[new S,new S,new S,new S,new S,new S,new S,new S],Pi=new S,aa=new Ui,vr=new S,Mr=new S,br=new S,gs=new S,ys=new S,Ys=new S,mo=new S,ca=new S,la=new S,Zs=new S;function hl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zs.fromArray(n,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),c=t.dot(Zs),l=e.dot(Zs),f=i.dot(Zs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Tm=new Ui,go=new S,ul=new S,Ps=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(ul)),this.expandByPoint(go.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new S,dl=new S,fa=new S,_s=new S,pl=new S,ha=new S,ml=new S,Ho=class{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dl.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),_s.copy(this.origin).sub(dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fa),a=_s.dot(this.direction),c=-_s.dot(fa),l=_s.lengthSq(),f=Math.abs(1-o*o),h,d,u,g;if(f>0)if(h=o*c-a,d=o*a-c,g=r*f,h>=0)if(d>=-g)if(d<=g){let y=1/f;h*=y,d*=y,u=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dl).addScaledVector(fa,d),u}intersectSphere(t,e){$i.subVectors(t.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,s,r){pl.subVectors(e,t),ha.subVectors(i,t),ml.crossVectors(pl,ha);let o=this.direction.dot(ml),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,t);let c=a*this.direction.dot(ha.crossVectors(_s,ha));if(c<0)return null;let l=a*this.direction.dot(pl.cross(_s));if(l<0||c+l>o)return null;let f=-a*_s.dot(ml);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class n{constructor(t,e,i,s,r,o,a,c,l,f,h,d,u,g,y,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,d,u,g,y,p)}set(t,e,i,s,r,o,a,c,l,f,h,d,u,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=h,m[14]=d,m[3]=u,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*h,g=a*f,y=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=u+g*l,e[5]=d-y*l,e[9]=-a*c,e[2]=y-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*f,u=c*h,g=l*f,y=l*h;e[0]=d+y*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=u*a-g,e[6]=y+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*f,u=c*h,g=l*f,y=l*h;e[0]=d-y*a,e[4]=-o*h,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*f,e[9]=y-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*f,u=o*h,g=a*f,y=a*h;e[0]=c*f,e[4]=g*l-u,e[8]=d*l+y,e[1]=c*h,e[5]=y*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,g=a*c,y=a*l;e[0]=c*f,e[4]=y-d*h,e[8]=g*h+u,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=u*h+g,e[10]=d-y*h}else if(t.order==="XZY"){let d=o*c,u=o*l,g=a*c,y=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=d*h+y,e[5]=o*f,e[9]=u*h-g,e[2]=g*h-u,e[6]=a*f,e[10]=y*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wm,t,Sm)}lookAt(t,e,i){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),xs.crossVectors(i,gi),xs.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),xs.crossVectors(i,gi)),xs.normalize(),ua.crossVectors(gi,xs),s[0]=xs.x,s[4]=ua.x,s[8]=gi.x,s[1]=xs.y,s[5]=ua.y,s[9]=gi.y,s[2]=xs.z,s[6]=ua.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],d=i[9],u=i[13],g=i[2],y=i[6],p=i[10],m=i[14],x=i[3],_=i[7],E=i[11],w=i[15],M=s[0],A=s[4],I=s[8],v=s[12],b=s[1],U=s[5],V=s[9],q=s[13],R=s[2],D=s[6],B=s[10],k=s[14],$=s[3],F=s[7],G=s[11],j=s[15];return r[0]=o*M+a*b+c*R+l*$,r[4]=o*A+a*U+c*D+l*F,r[8]=o*I+a*V+c*B+l*G,r[12]=o*v+a*q+c*k+l*j,r[1]=f*M+h*b+d*R+u*$,r[5]=f*A+h*U+d*D+u*F,r[9]=f*I+h*V+d*B+u*G,r[13]=f*v+h*q+d*k+u*j,r[2]=g*M+y*b+p*R+m*$,r[6]=g*A+y*U+p*D+m*F,r[10]=g*I+y*V+p*B+m*G,r[14]=g*v+y*q+p*k+m*j,r[3]=x*M+_*b+E*R+w*$,r[7]=x*A+_*U+E*D+w*F,r[11]=x*I+_*V+E*B+w*G,r[15]=x*v+_*q+E*k+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],d=t[10],u=t[14],g=t[3],y=t[7],p=t[11],m=t[15];return g*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*u-i*c*u)+y*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*f-r*c*f)+p*(+e*l*h-e*a*u-r*o*h+i*o*u+r*a*f-i*l*f)+m*(-s*a*f-e*c*h+e*a*d+s*o*h-i*o*d+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],d=t[10],u=t[11],g=t[12],y=t[13],p=t[14],m=t[15],x=h*p*l-y*d*l+y*c*u-a*p*u-h*c*m+a*d*m,_=g*d*l-f*p*l-g*c*u+o*p*u+f*c*m-o*d*m,E=f*y*l-g*h*l+g*a*u-o*y*u-f*a*m+o*h*m,w=g*h*c-f*y*c-g*a*d+o*y*d+f*a*p-o*h*p,M=e*x+i*_+s*E+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=x*A,t[1]=(y*d*r-h*p*r-y*s*u+i*p*u+h*s*m-i*d*m)*A,t[2]=(a*p*r-y*c*r+y*s*l-i*p*l-a*s*m+i*c*m)*A,t[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*u-i*c*u)*A,t[4]=_*A,t[5]=(f*p*r-g*d*r+g*s*u-e*p*u-f*s*m+e*d*m)*A,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*A,t[7]=(o*d*r-f*c*r+f*s*l-e*d*l-o*s*u+e*c*u)*A,t[8]=E*A,t[9]=(g*h*r-f*y*r-g*i*u+e*y*u+f*i*m-e*h*m)*A,t[10]=(o*y*r-g*a*r+g*i*l-e*y*l-o*i*m+e*a*m)*A,t[11]=(f*a*r-o*h*r-f*i*l+e*h*l+o*i*u-e*a*u)*A,t[12]=w*A,t[13]=(f*y*s-g*h*s+g*i*d-e*y*d-f*i*p+e*h*p)*A,t[14]=(g*a*s-o*y*s-g*i*c+e*y*c+o*i*p-e*a*p)*A,t[15]=(o*h*s-f*a*s+f*i*c-e*h*c-o*i*d+e*a*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,d=r*l,u=r*f,g=r*h,y=o*f,p=o*h,m=a*h,x=c*l,_=c*f,E=c*h,w=i.x,M=i.y,A=i.z;return s[0]=(1-(y+m))*w,s[1]=(u+E)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(u-E)*M,s[5]=(1-(d+m))*M,s[6]=(p+x)*M,s[7]=0,s[8]=(g+_)*A,s[9]=(p-x)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Li.copy(this);let l=1/r,f=1/o,h=1/a;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=f,Li.elements[5]*=f,Li.elements[6]*=f,Li.elements[8]*=h,Li.elements[9]*=h,Li.elements[10]*=h,e.setFromRotationMatrix(Li),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ns){let c=this.elements,l=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),u,g;if(a===ns)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===qa)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ns){let c=this.elements,l=1/(e-t),f=1/(i-s),h=1/(o-r),d=(e+t)*l,u=(i+s)*f,g,y;if(a===ns)g=(o+r)*h,y=-2*h;else if(a===qa)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Tr=new S,Li=new Ge,wm=new S(0,0,0),Sm=new S(1,1,1),xs=new S,ua=new S,gi=new S,xu=new Ge,Eu=new Dn,Ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rm=0,vu=new S,wr=new Dn,Ki=new Ge,da=new S,yo=new S,Am=new S,Cm=new Dn,Mu=new S(1,0,0),bu=new S(0,1,0),Tu=new S(0,0,1),Pm={type:"added"},Lm={type:"removed"},Sn=class n extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new S,e=new Ni,i=new Dn,s=new S(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Re}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Mu,t)}rotateY(t){return this.rotateOnAxis(bu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mu,t)}translateY(t){return this.translateOnAxis(bu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(yo,da,this.up):Ki.lookAt(da,yo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Ki),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Pm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lm)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,Am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,Cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new S(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new S,Qi=new S,gl=new S,ji=new S,Sr=new S,Rr=new S,wu=new S,yl=new S,_l=new S,xl=new S,pa=!1,bs=class n{constructor(t=new S,e=new S,i=new S){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),Qi.subVectors(i,e),gl.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(Qi),c=Ii.dot(gl),l=Qi.dot(Qi),f=Qi.dot(gl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(l*c-a*f)*d,g=(o*f-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getUV(t,e,i,s,r,o,a,c){return pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pa=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ji.x),c.addScaledVector(o,ji.y),c.addScaledVector(a,ji.z),c)}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),Qi.subVectors(t,e),Ii.cross(Qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ii.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pa=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,i),Rr.subVectors(r,i),yl.subVectors(t,i);let c=Sr.dot(yl),l=Rr.dot(yl);if(c<=0&&l<=0)return e.copy(i);_l.subVectors(t,s);let f=Sr.dot(_l),h=Rr.dot(_l);if(f>=0&&h<=f)return e.copy(s);let d=c*h-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Sr,o);xl.subVectors(t,r);let u=Sr.dot(xl),g=Rr.dot(xl);if(g>=0&&u<=g)return e.copy(r);let y=u*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Rr,a);let p=f*g-u*h;if(p<=0&&h-f>=0&&u-g>=0)return wu.subVectors(r,s),a=(h-f)/(h-f+(u-g)),e.copy(s).addScaledVector(wu,a);let m=1/(p+y+d);return o=y*m,a=d*m,e.copy(i).addScaledVector(Sr,o).addScaledVector(Rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},ma={h:0,s:0,l:0};function El(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=qe.workingColorSpace){return this.r=t,this.g=e,this.b=i,qe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=qe.workingColorSpace){if(t=Pf(t,1),e=Ln(e,0,1),i=Ln(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=El(o,r,t+1/3),this.g=El(o,r,t),this.b=El(o,r,t-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=Cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}copyLinearToSRGB(t){return this.r=cl(t.r),this.g=cl(t.g),this.b=cl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return qe.fromWorkingColorSpace(Zn.copy(this),t),Math.round(Ln(Zn.r*255,0,255))*65536+Math.round(Ln(Zn.g*255,0,255))*256+Math.round(Ln(Zn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.fromWorkingColorSpace(Zn.copy(this),e);let i=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=qe.workingColorSpace){return qe.fromWorkingColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=rn){qe.fromWorkingColorSpace(Zn.copy(this),t);let e=Zn.r,i=Zn.g,s=Zn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL(ma);let i=To(Es.h,ma.h,e),s=To(Es.s,ma.s,e),r=To(Es.l,ma.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new $t;$t.NAMES=Cd;var Im=0,Xi=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Vr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=zl,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(i.blending=this.blending),this.side!==As&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nl&&(i.blendSrc=this.blendSrc),this.blendDst!==zl&&(i.blendDst=this.blendDst),this.blendEquation!==Qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ba&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ee=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Mn=new S,ga=new mt,_n=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ms,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gl&&(t.usage=this.usage),t}};var Ka=class extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qa=class extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Dm=0,Ti=new Ge,vl=new Sn,Ar=new S,yi=new Ui,_o=new Ui,Pn=new S,pe=class n extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?Qa:Ka)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new S,1/0);return}if(t){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(yi.min,_o.min),yi.expandByPoint(Pn),Pn.addVectors(yi.max,_o.max),yi.expandByPoint(Pn)):(yi.expandByPoint(_o.min),yi.expandByPoint(_o.max))}yi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Pn.fromBufferAttribute(a,l),c&&(Ar.fromBufferAttribute(t,l),Pn.add(Ar)),s=Math.max(s,i.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],f=[];for(let b=0;b<a;b++)l[b]=new S,f[b]=new S;let h=new S,d=new S,u=new S,g=new mt,y=new mt,p=new mt,m=new S,x=new S;function _(b,U,V){h.fromArray(s,b*3),d.fromArray(s,U*3),u.fromArray(s,V*3),g.fromArray(o,b*2),y.fromArray(o,U*2),p.fromArray(o,V*2),d.sub(h),u.sub(h),y.sub(g),p.sub(g);let q=1/(y.x*p.y-p.x*y.y);isFinite(q)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(u,-y.y).multiplyScalar(q),x.copy(u).multiplyScalar(y.x).addScaledVector(d,-p.x).multiplyScalar(q),l[b].add(m),l[U].add(m),l[V].add(m),f[b].add(x),f[U].add(x),f[V].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let b=0,U=E.length;b<U;++b){let V=E[b],q=V.start,R=V.count;for(let D=q,B=q+R;D<B;D+=3)_(i[D+0],i[D+1],i[D+2])}let w=new S,M=new S,A=new S,I=new S;function v(b){A.fromArray(r,b*3),I.copy(A);let U=l[b];w.copy(U),w.sub(A.multiplyScalar(A.dot(U))).normalize(),M.crossVectors(I,U);let q=M.dot(f[b])<0?-1:1;c[b*4]=w.x,c[b*4+1]=w.y,c[b*4+2]=w.z,c[b*4+3]=q}for(let b=0,U=E.length;b<U;++b){let V=E[b],q=V.start,R=V.count;for(let D=q,B=q+R;D<B;D+=3)v(i[D+0]),v(i[D+1]),v(i[D+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new S,r=new S,o=new S,a=new S,c=new S,l=new S,f=new S,h=new S;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,p),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,d=new l.constructor(c.length*f),u=0,g=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?u=c[y]*a.data.stride+a.offset:u=c[y]*f;for(let m=0;m<f;m++)d[g++]=l[u++]}return new _n(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let d=l[f],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];f.push(u.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Su=new Ge,Js=new Ho,ya=new Ps,Ru=new S,Cr=new S,Pr=new S,Lr=new S,Ml=new S,_a=new S,xa=new mt,Ea=new mt,va=new mt,Au=new S,Cu=new S,Pu=new S,Ma=new S,ba=new S,_t=class extends Sn{constructor(t=new pe,e=new ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(Ml.fromBufferAttribute(h,t),o?_a.addScaledVector(Ml,f):_a.addScaledVector(Ml.sub(e),f))}e.add(_a)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(ya.containsPoint(Js.origin)===!1&&(Js.intersectSphere(ya,Ru)===null||Js.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Su.copy(r).invert(),Js.copy(t.ray).applyMatrix4(Su),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),_=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let E=x,w=_;E<w;E+=3){let M=a.getX(E),A=a.getX(E+1),I=a.getX(E+2);s=Ta(this,m,t,i,l,f,h,M,A,I),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let x=a.getX(p),_=a.getX(p+1),E=a.getX(p+2);s=Ta(this,o,t,i,l,f,h,x,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),_=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let E=x,w=_;E<w;E+=3){let M=E,A=E+1,I=E+2;s=Ta(this,m,t,i,l,f,h,M,A,I),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(c.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let x=p,_=p+1,E=p+2;s=Ta(this,o,t,i,l,f,h,x,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Hm(n,t,e,i,s,r,o,a){let c;if(t.side===Jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===As,a),c===null)return null;ba.copy(a),ba.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ba);return l<e.near||l>e.far?null:{distance:l,point:ba.clone(),object:n}}function Ta(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Cr),n.getVertexPosition(c,Pr),n.getVertexPosition(l,Lr);let f=Hm(n,t,e,i,Cr,Pr,Lr,Ma);if(f){s&&(xa.fromBufferAttribute(s,a),Ea.fromBufferAttribute(s,c),va.fromBufferAttribute(s,l),f.uv=bs.getInterpolation(Ma,Cr,Pr,Lr,xa,Ea,va,new mt)),r&&(xa.fromBufferAttribute(r,a),Ea.fromBufferAttribute(r,c),va.fromBufferAttribute(r,l),f.uv1=bs.getInterpolation(Ma,Cr,Pr,Lr,xa,Ea,va,new mt),f.uv2=f.uv1),o&&(Au.fromBufferAttribute(o,a),Cu.fromBufferAttribute(o,c),Pu.fromBufferAttribute(o,l),f.normal=bs.getInterpolation(Ma,Cr,Pr,Lr,Au,Cu,Pu,new S),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new S,materialIndex:0};bs.getNormal(Cr,Pr,Lr,h.normal),f.face=h}return f}var ye=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(h,2));function g(y,p,m,x,_,E,w,M,A,I,v){let b=E/A,U=w/I,V=E/2,q=w/2,R=M/2,D=A+1,B=I+1,k=0,$=0,F=new S;for(let G=0;G<B;G++){let j=G*U-q;for(let ut=0;ut<D;ut++){let Z=ut*b-V;F[y]=Z*x,F[p]=j*_,F[m]=R,l.push(F.x,F.y,F.z),F[y]=0,F[p]=0,F[m]=M>0?1:-1,f.push(F.x,F.y,F.z),h.push(ut/A),h.push(1-G/I),k+=1}}for(let G=0;G<I;G++)for(let j=0;j<A;j++){let ut=d+j+D*G,Z=d+j+D*(G+1),nt=d+(j+1)+D*(G+1),yt=d+(j+1)+D*G;c.push(ut,Z,yt),c.push(Z,nt,yt),$+=6}a.addGroup(u,$,v),u+=$,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $r(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function jn(n){let t={};for(let e=0;e<n.length;e++){let i=$r(n[e]);for(let s in i)t[s]=i[s]}return t}function Um(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pd(n){return n.getRenderTarget()===null?n.outputColorSpace:qe.workingColorSpace}var Nm={clone:$r,merge:jn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$r(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ja=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ns}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=class extends ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ir=-90,Dr=1,ql=class extends Sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(Ir,Dr,t,e);s.layers=this.layers,this.add(s);let r=new ei(Ir,Dr,t,e);r.layers=this.layers,this.add(r);let o=new ei(Ir,Dr,t,e);o.layers=this.layers,this.add(o);let a=new ei(Ir,Dr,t,e);a.layers=this.layers,this.add(a);let c=new ei(Ir,Dr,t,e);c.layers=this.layers,this.add(c);let l=new ei(Ir,Dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},tc=class extends _i{constructor(t,e,i,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:Yr,super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yl=class extends ss{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(wo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===nr?rn:Si),this.texture=new tc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ye(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:$r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Ts});r.uniforms.tEquirect.value=e;let o=new _t(s,r),a=e.minFilter;return e.minFilter===Po&&(e.minFilter=wi),new ql(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},bl=new S,Om=new S,Bm=new Re,es=class{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=bl.subVectors(i,e).cross(Om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bm.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new Ps,wa=new S,No=class{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ns){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],h=s[6],d=s[7],u=s[8],g=s[9],y=s[10],p=s[11],m=s[12],x=s[13],_=s[14],E=s[15];if(i[0].setComponents(c-r,d-l,p-u,E-m).normalize(),i[1].setComponents(c+r,d+l,p+u,E+m).normalize(),i[2].setComponents(c+o,d+f,p+g,E+x).normalize(),i[3].setComponents(c-o,d-f,p-g,E-x).normalize(),i[4].setComponents(c-a,d-h,p-y,E-_).normalize(),e===ns)i[5].setComponents(c+a,d+h,p+y,E+_).normalize();else if(e===qa)i[5].setComponents(a,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){return $s.center.set(0,0,0),$s.radius=.7071067811865476,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ld(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Gm(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,f){let h=l.array,d=l.usage,u=h.byteLength,g=n.createBuffer();n.bindBuffer(f,g),n.bufferData(f,h,d),l.onUploadCallback();let y;if(h instanceof Float32Array)y=n.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=n.SHORT;else if(h instanceof Uint32Array)y=n.UNSIGNED_INT;else if(h instanceof Int32Array)y=n.INT;else if(h instanceof Int8Array)y=n.BYTE;else if(h instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,f,h){let d=f.array,u=f._updateRange,g=f.updateRanges;if(n.bindBuffer(h,l),u.count===-1&&g.length===0&&n.bufferSubData(h,0,d),g.length!==0){for(let y=0,p=g.length;y<p;y++){let m=g[y];e?n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}f.clearUpdateRanges()}u.count!==-1&&(e?n.bufferSubData(h,u.offset*d.BYTES_PER_ELEMENT,d,u.offset,u.count):n.bufferSubData(h,u.offset*d.BYTES_PER_ELEMENT,d.subarray(u.offset,u.offset+u.count)),u.count=-1),f.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=i.get(l);f&&(n.deleteBuffer(f.buffer),i.delete(l))}function c(l,f){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);if(h===void 0)i.set(l,s(l,f));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,l,f),h.version=l.version}}return{get:o,remove:a,update:c}}var _e=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,d=e/c,u=[],g=[],y=[],p=[];for(let m=0;m<f;m++){let x=m*d-o;for(let _=0;_<l;_++){let E=_*h-r;g.push(E,-x,0),y.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let _=x+l*m,E=x+l*(m+1),w=x+1+l*(m+1),M=x+1+l*m;u.push(_,E,M),u.push(E,w,M)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e1=`#ifdef USE_IRIDESCENCE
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
#endif`,n1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,h1=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,u1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d1=`vec3 transformedNormal = objectNormal;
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
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_1="gl_FragColor = linearToOutputTexel( gl_FragColor );",x1=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,E1=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C1=`#ifdef USE_GRADIENTMAP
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
}`,P1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,L1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H1=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,U1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B1=`PhysicalMaterial material;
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
#endif`,G1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,k1=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,V1=`#if defined( RE_IndirectDiffuse )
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Z1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q1=`#if defined( USE_POINTS_UV )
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
#endif`,j1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,ig=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Jg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,t2=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e2=`#include <common>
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
}`,n2=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,i2=`#define LAMBERT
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
}`,s2=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,r2=`#define MATCAP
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
}`,o2=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,a2=`#define NORMAL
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
}`,c2=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,l2=`#define PHONG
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
}`,f2=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,h2=`#define STANDARD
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
}`,u2=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,d2=`#define TOON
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
}`,p2=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,m2=`uniform float size;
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
}`,g2=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,y2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,_2=`uniform vec3 color;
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
}`,x2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,E2=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ee={alphahash_fragment:km,alphahash_pars_fragment:Vm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:$m,batching_vertex:Km,begin_vertex:Qm,beginnormal_vertex:jm,bsdfs:t1,iridescence_fragment:e1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:o1,color_fragment:a1,color_pars_fragment:c1,color_pars_vertex:l1,color_vertex:f1,common:h1,cube_uv_reflection_fragment:u1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:y1,colorspace_fragment:_1,colorspace_pars_fragment:x1,envmap_fragment:E1,envmap_common_pars_fragment:v1,envmap_pars_fragment:M1,envmap_pars_vertex:b1,envmap_physical_pars_fragment:U1,envmap_vertex:T1,fog_vertex:w1,fog_pars_vertex:S1,fog_fragment:R1,fog_pars_fragment:A1,gradientmap_pars_fragment:C1,lightmap_fragment:P1,lightmap_pars_fragment:L1,lights_lambert_fragment:I1,lights_lambert_pars_fragment:D1,lights_pars_begin:H1,lights_toon_fragment:N1,lights_toon_pars_fragment:z1,lights_phong_fragment:F1,lights_phong_pars_fragment:O1,lights_physical_fragment:B1,lights_physical_pars_fragment:G1,lights_fragment_begin:k1,lights_fragment_maps:V1,lights_fragment_end:W1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:K1,map_particle_pars_fragment:Q1,metalnessmap_fragment:j1,metalnessmap_pars_fragment:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:cg,normal_vertex:lg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:yg,project_vertex:_g,dithering_fragment:xg,dithering_pars_fragment:Eg,roughnessmap_fragment:vg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Tg,shadowmap_vertex:wg,shadowmask_pars_fragment:Sg,skinbase_vertex:Rg,skinning_pars_vertex:Ag,skinning_vertex:Cg,skinnormal_vertex:Pg,specularmap_fragment:Lg,specularmap_pars_fragment:Ig,tonemapping_fragment:Dg,tonemapping_pars_fragment:Hg,transmission_fragment:Ug,transmission_pars_fragment:Ng,uv_pars_fragment:zg,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:Gg,background_frag:kg,backgroundCube_vert:Vg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:Zg,distanceRGBA_vert:Jg,distanceRGBA_frag:$g,equirect_vert:Kg,equirect_frag:Qg,linedashed_vert:jg,linedashed_frag:t2,meshbasic_vert:e2,meshbasic_frag:n2,meshlambert_vert:i2,meshlambert_frag:s2,meshmatcap_vert:r2,meshmatcap_frag:o2,meshnormal_vert:a2,meshnormal_frag:c2,meshphong_vert:l2,meshphong_frag:f2,meshphysical_vert:h2,meshphysical_frag:u2,meshtoon_vert:d2,meshtoon_frag:p2,points_vert:m2,points_frag:g2,shadow_vert:y2,shadow_frag:_2,sprite_vert:x2,sprite_frag:E2},At={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},ki={basic:{uniforms:jn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:jn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:jn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:jn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:jn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:jn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:jn([At.points,At.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:jn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:jn([At.common,At.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:jn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:jn([At.sprite,At.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distanceRGBA:{uniforms:jn([At.common,At.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distanceRGBA_vert,fragmentShader:Ee.distanceRGBA_frag},shadow:{uniforms:jn([At.lights,At.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};ki.physical={uniforms:jn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Sa={r:0,b:0,g:0};function v2(n,t,e,i,s,r,o){let a=new $t(0),c=r===!0?0:1,l,f,h=null,d=0,u=null;function g(p,m){let x=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?y(a,c):_&&_.isColor&&(y(_,1),x=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Mc)?(f===void 0&&(f=new _t(new ye(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:$r(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,f.material.toneMapped=qe.getTransfer(_.colorSpace)!==tn,(h!==_||d!==_.version||u!==n.toneMapping)&&(f.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),f.layers.enableAll(),p.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new _t(new _e(2,2),new zi({name:"BackgroundMaterial",uniforms:$r(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=qe.getTransfer(_.colorSpace)!==tn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function y(p,m){p.getRGB(Sa,Pd(n)),i.buffers.color.setClear(Sa.r,Sa.g,Sa.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,y(a,c)},render:g}}function M2(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,f=!1;function h(R,D,B,k,$){let F=!1;if(o){let G=y(k,B,D);l!==G&&(l=G,u(l.object)),F=m(R,k,B,$),F&&x(R,k,B,$)}else{let G=D.wireframe===!0;(l.geometry!==k.id||l.program!==B.id||l.wireframe!==G)&&(l.geometry=k.id,l.program=B.id,l.wireframe=G,F=!0)}$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(F||f)&&(f=!1,I(R,D,B,k),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(R){return i.isWebGL2?n.bindVertexArray(R):r.bindVertexArrayOES(R)}function g(R){return i.isWebGL2?n.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function y(R,D,B){let k=B.wireframe===!0,$=a[R.id];$===void 0&&($={},a[R.id]=$);let F=$[D.id];F===void 0&&(F={},$[D.id]=F);let G=F[k];return G===void 0&&(G=p(d()),F[k]=G),G}function p(R){let D=[],B=[],k=[];for(let $=0;$<s;$++)D[$]=0,B[$]=0,k[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:k,object:R,attributes:{},index:null}}function m(R,D,B,k){let $=l.attributes,F=D.attributes,G=0,j=B.getAttributes();for(let ut in j)if(j[ut].location>=0){let nt=$[ut],yt=F[ut];if(yt===void 0&&(ut==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),ut==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),nt===void 0||nt.attribute!==yt||yt&&nt.data!==yt.data)return!0;G++}return l.attributesNum!==G||l.index!==k}function x(R,D,B,k){let $={},F=D.attributes,G=0,j=B.getAttributes();for(let ut in j)if(j[ut].location>=0){let nt=F[ut];nt===void 0&&(ut==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),ut==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor));let yt={};yt.attribute=nt,nt&&nt.data&&(yt.data=nt.data),$[ut]=yt,G++}l.attributes=$,l.attributesNum=G,l.index=k}function _(){let R=l.newAttributes;for(let D=0,B=R.length;D<B;D++)R[D]=0}function E(R){w(R,0)}function w(R,D){let B=l.newAttributes,k=l.enabledAttributes,$=l.attributeDivisors;B[R]=1,k[R]===0&&(n.enableVertexAttribArray(R),k[R]=1),$[R]!==D&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,D),$[R]=D)}function M(){let R=l.newAttributes,D=l.enabledAttributes;for(let B=0,k=D.length;B<k;B++)D[B]!==R[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function A(R,D,B,k,$,F,G){G===!0?n.vertexAttribIPointer(R,D,B,$,F):n.vertexAttribPointer(R,D,B,k,$,F)}function I(R,D,B,k){if(i.isWebGL2===!1&&(R.isInstancedMesh||k.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let $=k.attributes,F=B.getAttributes(),G=D.defaultAttributeValues;for(let j in F){let ut=F[j];if(ut.location>=0){let Z=$[j];if(Z===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),Z!==void 0){let nt=Z.normalized,yt=Z.itemSize,Rt=e.get(Z);if(Rt===void 0)continue;let Mt=Rt.buffer,zt=Rt.type,Jt=Rt.bytesPerElement,Ot=i.isWebGL2===!0&&(zt===n.INT||zt===n.UNSIGNED_INT||Z.gpuType===_d);if(Z.isInterleavedBufferAttribute){let jt=Z.data,H=jt.stride,xt=Z.offset;if(jt.isInstancedInterleavedBuffer){for(let tt=0;tt<ut.locationSize;tt++)w(ut.location+tt,jt.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=jt.meshPerAttribute*jt.count)}else for(let tt=0;tt<ut.locationSize;tt++)E(ut.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let tt=0;tt<ut.locationSize;tt++)A(ut.location+tt,yt/ut.locationSize,zt,nt,H*Jt,(xt+yt/ut.locationSize*tt)*Jt,Ot)}else{if(Z.isInstancedBufferAttribute){for(let jt=0;jt<ut.locationSize;jt++)w(ut.location+jt,Z.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let jt=0;jt<ut.locationSize;jt++)E(ut.location+jt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let jt=0;jt<ut.locationSize;jt++)A(ut.location+jt,yt/ut.locationSize,zt,nt,yt*Jt,yt/ut.locationSize*jt*Jt,Ot)}}else if(G!==void 0){let nt=G[j];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(ut.location,nt);break;case 3:n.vertexAttrib3fv(ut.location,nt);break;case 4:n.vertexAttrib4fv(ut.location,nt);break;default:n.vertexAttrib1fv(ut.location,nt)}}}}M()}function v(){V();for(let R in a){let D=a[R];for(let B in D){let k=D[B];for(let $ in k)g(k[$].object),delete k[$];delete D[B]}delete a[R]}}function b(R){if(a[R.id]===void 0)return;let D=a[R.id];for(let B in D){let k=D[B];for(let $ in k)g(k[$].object),delete k[$];delete D[B]}delete a[R.id]}function U(R){for(let D in a){let B=a[D];if(B[R.id]===void 0)continue;let k=B[R.id];for(let $ in k)g(k[$].object),delete k[$];delete B[R.id]}}function V(){q(),f=!0,l!==c&&(l=c,u(l.object))}function q(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:V,resetDefaultState:q,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:E,disableUnusedAttributes:M}}function b2(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}function a(f,h){n.drawArrays(r,f,h),e.update(h,r,1)}function c(f,h,d){if(d===0)return;let u,g;if(s)u=n,g="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,f,h,d),e.update(h,r,d)}function l(f,h,d){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<d;g++)this.render(f[g],h[g]);else{u.multiDrawArraysWEBGL(r,f,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function T2(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),f=e.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,E=o||t.has("OES_texture_float"),w=_&&E,M=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:E,floatVertexTextures:w,maxSamples:M}}function w2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new es,a=new Re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||s;return s=d,i=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,u){let g=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?f(null):l();else{let x=r?0:i,_=x*4,E=m.clippingState||null;c.value=E,E=f(g,d,_,u);for(let w=0;w!==_;++w)E[w]=e[w];m.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,d,u,g){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=u+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,E=u;_!==y;++_,E+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function S2(n){let t=new WeakMap;function e(o,a){return a===Fl?o.mapping=Yr:a===Ol&&(o.mapping=Zr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fl||a===Ol)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Yl(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ec=class extends ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Br=4,Lu=[.125,.215,.35,.446,.526,.582],js=20,Tl=new ec,Iu=new $t,wl=null,Sl=0,Rl=0,Ks=(1+Math.sqrt(5))/2,Hr=1/Ks,Du=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,Ks,Hr),new S(0,Ks,-Hr),new S(Hr,0,Ks),new S(-Hr,0,Ks),new S(Ks,Hr,0),new S(-Ks,Hr,0)],nc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){wl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,Sl,Rl),t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yr||t.mapping===Zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Lo,format:Hi,colorSpace:is,depthBuffer:!1},s=Hu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R2(r)),this._blurMaterial=A2(r,t,e)}return s}_compileMaterial(t){let e=new _t(this._lodPlanes[0],t);this._renderer.compile(e,Tl)}_sceneToCubeUV(t,e,i,s){let a=new ei(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Iu),f.toneMapping=ws,f.autoClear=!1;let u=new ee({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),g=new _t(new ye,u),y=!1,p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,y=!0):(u.color.copy(Iu),y=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;Ra(s,x*_,m>2?_:0,_,_),f.setRenderTarget(s),y&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Yr||t.mapping===Zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ra(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Tl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Du[(s-1)%Du.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new _t(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*js-1),y=r/g,p=isFinite(r)?1+Math.floor(f*y):js;p>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${js}`);let m=[],x=0;for(let A=0;A<js;++A){let I=A/y,v=Math.exp(-I*I/2);m.push(v),A===0?x+=v:A<p&&(x+=2*v)}for(let A=0;A<m.length;A++)m[A]=m[A]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let E=this._sizeLods[s],w=3*E*(s>_-Br?s-_+Br:0),M=4*(this._cubeSize-E);Ra(e,w,M,3*E,2*E),c.setRenderTarget(e),c.render(h,Tl)}};function R2(n){let t=[],e=[],i=[],s=n,r=n-Br+1+Lu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Br?c=Lu[o-n+Br-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,h=1+l,d=[f,f,h,f,h,h,f,f,h,h,f,h],u=6,g=6,y=3,p=2,m=1,x=new Float32Array(y*g*u),_=new Float32Array(p*g*u),E=new Float32Array(m*g*u);for(let M=0;M<u;M++){let A=M%3*2/3-1,I=M>2?0:-1,v=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];x.set(v,y*g*M),_.set(d,p*g*M);let b=[M,M,M,M,M,M];E.set(b,m*g*M)}let w=new pe;w.setAttribute("position",new _n(x,y)),w.setAttribute("uv",new _n(_,p)),w.setAttribute("faceIndex",new _n(E,m)),t.push(w),s>Br&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Hu(n,t,e){let i=new ss(n,t,e);return i.texture.mapping=Mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ra(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function A2(n,t,e){let i=new Float32Array(js),s=new S(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Uu(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Nu(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Lf(){return`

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
	`}function C2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fl||c===Ol,f=c===Yr||c===Zr;if(l||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=t.get(a);return e===null&&(e=new nc(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),t.set(a,h),h.texture}else{if(t.has(a))return t.get(a).texture;{let h=a.image;if(l&&h&&h.height>0||f&&h&&s(h)){e===null&&(e=new nc(n));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function P2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function L2(n,t,e,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)t.remove(y[p])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let u=h.morphAttributes;for(let g in u){let y=u[g];for(let p=0,m=y.length;p<m;p++)t.update(y[p],n.ARRAY_BUFFER)}}function l(h){let d=[],u=h.index,g=h.attributes.position,y=0;if(u!==null){let x=u.array;y=u.version;for(let _=0,E=x.length;_<E;_+=3){let w=x[_+0],M=x[_+1],A=x[_+2];d.push(w,M,M,A,A,w)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,E=x.length/3-1;_<E;_+=3){let w=_+0,M=_+1,A=_+2;d.push(w,M,M,A,A,w)}}else return;let p=new(Ad(d)?Qa:Ka)(d,1);p.version=y;let m=r.get(h);m&&t.remove(m),r.set(h,p)}function f(h){let d=r.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function I2(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function f(u,g){n.drawElements(r,g,a,u*c),e.update(g,r,1)}function h(u,g,y){if(y===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,u*c,y),e.update(g,r,y)}function d(u,g,y){if(y===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<y;m++)this.render(u[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,u,0,y);let m=0;for(let x=0;x<y;x++)m+=g[x];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d}function D2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function H2(n,t){return n[0]-t[0]}function U2(n,t){return Math.abs(t[1])-Math.abs(n[1])}function N2(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new In,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,f,h){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let u=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=u!==void 0?u.length:0,y=r.get(f);if(y===void 0||y.count!==g){let R=function(){V.dispose(),r.delete(f),f.removeEventListener("dispose",R)};y!==void 0&&y.texture.dispose();let x=f.morphAttributes.position!==void 0,_=f.morphAttributes.normal!==void 0,E=f.morphAttributes.color!==void 0,w=f.morphAttributes.position||[],M=f.morphAttributes.normal||[],A=f.morphAttributes.color||[],I=0;x===!0&&(I=1),_===!0&&(I=2),E===!0&&(I=3);let v=f.attributes.position.count*I,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let U=new Float32Array(v*b*4*g),V=new $a(U,v,b,g);V.type=Ms,V.needsUpdate=!0;let q=I*4;for(let D=0;D<g;D++){let B=w[D],k=M[D],$=A[D],F=v*b*4*D;for(let G=0;G<B.count;G++){let j=G*q;x===!0&&(o.fromBufferAttribute(B,G),U[F+j+0]=o.x,U[F+j+1]=o.y,U[F+j+2]=o.z,U[F+j+3]=0),_===!0&&(o.fromBufferAttribute(k,G),U[F+j+4]=o.x,U[F+j+5]=o.y,U[F+j+6]=o.z,U[F+j+7]=0),E===!0&&(o.fromBufferAttribute($,G),U[F+j+8]=o.x,U[F+j+9]=o.y,U[F+j+10]=o.z,U[F+j+11]=$.itemSize===4?o.w:1)}}y={count:g,texture:V,size:new mt(v,b)},r.set(f,y),f.addEventListener("dispose",R)}let p=0;for(let x=0;x<d.length;x++)p+=d[x];let m=f.morphTargetsRelative?1:1-p;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",d),h.getUniforms().setValue(n,"morphTargetsTexture",y.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let u=d===void 0?0:d.length,g=i[f.id];if(g===void 0||g.length!==u){g=[];for(let _=0;_<u;_++)g[_]=[_,0];i[f.id]=g}for(let _=0;_<u;_++){let E=g[_];E[0]=_,E[1]=d[_]}g.sort(U2);for(let _=0;_<8;_++)_<u&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(H2);let y=f.morphAttributes.position,p=f.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let E=a[_],w=E[0],M=E[1];w!==Number.MAX_SAFE_INTEGER&&M?(y&&f.getAttribute("morphTarget"+_)!==y[w]&&f.setAttribute("morphTarget"+_,y[w]),p&&f.getAttribute("morphNormal"+_)!==p[w]&&f.setAttribute("morphNormal"+_,p[w]),s[_]=M,m+=M):(y&&f.hasAttribute("morphTarget"+_)===!0&&f.deleteAttribute("morphTarget"+_),p&&f.hasAttribute("morphNormal"+_)===!0&&f.deleteAttribute("morphNormal"+_),s[_]=0)}let x=f.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",x),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function z2(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ic=class extends _i{constructor(t,e,i,s,r,o,a,c,l,f){if(f=f!==void 0?f:er,f!==er&&f!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===er&&(i=vs),i===void 0&&f===Jr&&(i=tr),super(null,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ti,this.minFilter=c!==void 0?c:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Id=new _i,Dd=new ic(1,1);Dd.compareFunction=Sd;var Hd=new $a,Ud=new Xl,Nd=new tc,zu=[],Fu=[],Ou=new Float32Array(16),Bu=new Float32Array(9),Gu=new Float32Array(4);function to(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function An(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Tc(n,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function F2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function O2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2fv(this.addr,t),An(e,t)}}function B2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;n.uniform3fv(this.addr,t),An(e,t)}}function G2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4fv(this.addr,t),An(e,t)}}function k2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Rn(e,i))return;Gu.set(i),n.uniformMatrix2fv(this.addr,!1,Gu),An(e,i)}}function V2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Rn(e,i))return;Bu.set(i),n.uniformMatrix3fv(this.addr,!1,Bu),An(e,i)}}function W2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Rn(e,i))return;Ou.set(i),n.uniformMatrix4fv(this.addr,!1,Ou),An(e,i)}}function X2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function q2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2iv(this.addr,t),An(e,t)}}function Y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3iv(this.addr,t),An(e,t)}}function Z2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4iv(this.addr,t),An(e,t)}}function J2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2uiv(this.addr,t),An(e,t)}}function K2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3uiv(this.addr,t),An(e,t)}}function Q2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4uiv(this.addr,t),An(e,t)}}function j2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Dd:Id;e.setTexture2D(t||r,s)}function ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ud,s)}function ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Nd,s)}function ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hd,s)}function iy(n){switch(n){case 5126:return F2;case 35664:return O2;case 35665:return B2;case 35666:return G2;case 35674:return k2;case 35675:return V2;case 35676:return W2;case 5124:case 35670:return X2;case 35667:case 35671:return q2;case 35668:case 35672:return Y2;case 35669:case 35673:return Z2;case 5125:return J2;case 36294:return $2;case 36295:return K2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ny}}function sy(n,t){n.uniform1fv(this.addr,t)}function ry(n,t){let e=to(t,this.size,2);n.uniform2fv(this.addr,e)}function oy(n,t){let e=to(t,this.size,3);n.uniform3fv(this.addr,e)}function ay(n,t){let e=to(t,this.size,4);n.uniform4fv(this.addr,e)}function cy(n,t){let e=to(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ly(n,t){let e=to(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fy(n,t){let e=to(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hy(n,t){n.uniform1iv(this.addr,t)}function uy(n,t){n.uniform2iv(this.addr,t)}function dy(n,t){n.uniform3iv(this.addr,t)}function py(n,t){n.uniform4iv(this.addr,t)}function my(n,t){n.uniform1uiv(this.addr,t)}function gy(n,t){n.uniform2uiv(this.addr,t)}function yy(n,t){n.uniform3uiv(this.addr,t)}function _y(n,t){n.uniform4uiv(this.addr,t)}function xy(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Id,r[o])}function Ey(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ud,r[o])}function vy(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nd,r[o])}function My(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hd,r[o])}function by(n){switch(n){case 5126:return sy;case 35664:return ry;case 35665:return oy;case 35666:return ay;case 35674:return cy;case 35675:return ly;case 35676:return fy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return yy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return My}}var Zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iy(e.type)}},Jl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=by(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Al=/(\w+)(\])?(\[|\.)?/g;function ku(n,t){n.seq.push(t),n.map[t.id]=t}function Ty(n,t,e){let i=n.name,s=i.length;for(Al.lastIndex=0;;){let r=Al.exec(i),o=Al.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ku(e,l===void 0?new Zl(a,n,t):new Jl(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new $l(a),ku(e,h)),e=h}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ty(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Vu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wy=37297,Sy=0;function Ry(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Ay(n){let t=qe.getPrimaries(qe.workingColorSpace),e=qe.getPrimaries(n),i;switch(t===e?i="":t===Xa&&e===Wa?i="LinearDisplayP3ToLinearSRGB":t===Wa&&e===Xa&&(i="LinearSRGBToLinearDisplayP3"),n){case is:case bc:return[i,"LinearTransferOETF"];case rn:case Cf:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Wu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ry(n.getShaderSource(t),o)}else return s}function Cy(n,t){let e=Ay(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Py(n,t){let e;switch(t){case U0:e="Linear";break;case N0:e="Reinhard";break;case z0:e="OptimizedCineon";break;case F0:e="ACESFilmic";break;case B0:e="AgX";break;case O0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ly(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Gr).join(`
`)}function Iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Gr).join(`
`)}function Dy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Gr(n){return n!==""}function Xu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(n){return n.replace(Uy,zy)}var Ny=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function zy(n,t){let e=Ee[t];if(e===void 0){let i=Ny.get(t);if(i!==void 0)e=Ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kl(e)}var Fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(n){return n.replace(Fy,Oy)}function Oy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function By(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ts&&(t="SHADOWMAP_TYPE_VSM"),t}function Gy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yr:case Zr:t="ENVMAP_TYPE_CUBE";break;case Mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ky(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zr&&(t="ENVMAP_MODE_REFRACTION"),t}function Vy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vc:t="ENVMAP_BLENDING_MULTIPLY";break;case D0:t="ENVMAP_BLENDING_MIX";break;case H0:t="ENVMAP_BLENDING_ADD";break}return t}function Wy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Xy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=By(e),l=Gy(e),f=ky(e),h=Vy(e),d=Wy(e),u=e.isWebGL2?"":Ly(e),g=Iy(e),y=Dy(r),p=s.createProgram(),m,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Gr).join(`
`),m.length>0&&(m+=`
`),x=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Gr).join(`
`),x.length>0&&(x+=`
`)):(m=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),x=[u,Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ws?"#define TONE_MAPPING":"",e.toneMapping!==ws?Ee.tonemapping_pars_fragment:"",e.toneMapping!==ws?Py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Cy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),o=Kl(o),o=Xu(o,e),o=qu(o,e),a=Kl(a),a=Xu(a,e),a=qu(a,e),o=Yu(o),a=Yu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let E=_+m+o,w=_+x+a,M=Vu(s,s.VERTEX_SHADER,E),A=Vu(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function I(V){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(p).trim(),R=s.getShaderInfoLog(M).trim(),D=s.getShaderInfoLog(A).trim(),B=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,A);else{let $=Wu(s,M,"vertex"),F=Wu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+q+`
`+$+`
`+F)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(R===""||D==="")&&(k=!1);k&&(V.diagnostics={runnable:B,programLog:q,vertexShader:{log:R,prefix:m},fragmentShader:{log:D,prefix:x}})}s.deleteShader(M),s.deleteShader(A),v=new qr(s,p),b=Hy(s,p)}let v;this.getUniforms=function(){return v===void 0&&I(this),v};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,wy)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var qy=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jl(t),e.set(t,i)),i}},jl=class{constructor(t){this.id=qy++,this.code=t,this.usedTimes=0}};function Yy(n,t,e,i,s,r,o){let a=new Uo,c=new Ql,l=[],f=s.isWebGL2,h=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return v===0?"uv":`uv${v}`}function p(v,b,U,V,q){let R=V.fog,D=q.geometry,B=v.isMeshStandardMaterial?V.environment:null,k=(v.isMeshStandardMaterial?e:t).get(v.envMap||B),$=k&&k.mapping===Mc?k.image.height:null,F=g[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=G!==void 0?G.length:0,ut=0;D.morphAttributes.position!==void 0&&(ut=1),D.morphAttributes.normal!==void 0&&(ut=2),D.morphAttributes.color!==void 0&&(ut=3);let Z,nt,yt,Rt;if(F){let Ce=ki[F];Z=Ce.vertexShader,nt=Ce.fragmentShader}else Z=v.vertexShader,nt=v.fragmentShader,c.update(v),yt=c.getVertexShaderID(v),Rt=c.getFragmentShaderID(v);let Mt=n.getRenderTarget(),zt=q.isInstancedMesh===!0,Jt=q.isBatchedMesh===!0,Ot=!!v.map,jt=!!v.matcap,H=!!k,xt=!!v.aoMap,tt=!!v.lightMap,Et=!!v.bumpMap,ot=!!v.normalMap,Dt=!!v.displacementMap,Lt=!!v.emissiveMap,C=!!v.metalnessMap,T=!!v.roughnessMap,W=v.anisotropy>0,pt=v.clearcoat>0,ht=v.iridescence>0,ft=v.sheen>0,K=v.transmission>0,dt=W&&!!v.anisotropyMap,Tt=pt&&!!v.clearcoatMap,Ut=pt&&!!v.clearcoatNormalMap,Vt=pt&&!!v.clearcoatRoughnessMap,lt=ht&&!!v.iridescenceMap,fe=ht&&!!v.iridescenceThicknessMap,Qt=ft&&!!v.sheenColorMap,Zt=ft&&!!v.sheenRoughnessMap,qt=!!v.specularMap,Ft=!!v.specularColorMap,ae=!!v.specularIntensityMap,De=K&&!!v.transmissionMap,X=K&&!!v.thicknessMap,J=!!v.gradientMap,O=!!v.alphaMap,L=v.alphaTest>0,rt=!!v.alphaHash,at=!!v.extensions,vt=!!D.attributes.uv1,St=!!D.attributes.uv2,Bt=!!D.attributes.uv3,Gt=ws;return v.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Gt=n.toneMapping),{isWebGL2:f,shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:nt,defines:v.defines,customVertexShaderID:yt,customFragmentShaderID:Rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Jt,instancing:zt,instancingColor:zt&&q.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:is,map:Ot,matcap:jt,envMap:H,envMapMode:H&&k.mapping,envMapCubeUVHeight:$,aoMap:xt,lightMap:tt,bumpMap:Et,normalMap:ot,displacementMap:d&&Dt,emissiveMap:Lt,normalMapObjectSpace:ot&&v.normalMapType===Q0,normalMapTangentSpace:ot&&v.normalMapType===Af,metalnessMap:C,roughnessMap:T,anisotropy:W,anisotropyMap:dt,clearcoat:pt,clearcoatMap:Tt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:Vt,iridescence:ht,iridescenceMap:lt,iridescenceThicknessMap:fe,sheen:ft,sheenColorMap:Qt,sheenRoughnessMap:Zt,specularMap:qt,specularColorMap:Ft,specularIntensityMap:ae,transmission:K,transmissionMap:De,thicknessMap:X,gradientMap:J,opaque:v.transparent===!1&&v.blending===Vr,alphaMap:O,alphaTest:L,alphaHash:rt,combine:v.combine,mapUv:Ot&&y(v.map.channel),aoMapUv:xt&&y(v.aoMap.channel),lightMapUv:tt&&y(v.lightMap.channel),bumpMapUv:Et&&y(v.bumpMap.channel),normalMapUv:ot&&y(v.normalMap.channel),displacementMapUv:Dt&&y(v.displacementMap.channel),emissiveMapUv:Lt&&y(v.emissiveMap.channel),metalnessMapUv:C&&y(v.metalnessMap.channel),roughnessMapUv:T&&y(v.roughnessMap.channel),anisotropyMapUv:dt&&y(v.anisotropyMap.channel),clearcoatMapUv:Tt&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&y(v.sheenRoughnessMap.channel),specularMapUv:qt&&y(v.specularMap.channel),specularColorMapUv:Ft&&y(v.specularColorMap.channel),specularIntensityMapUv:ae&&y(v.specularIntensityMap.channel),transmissionMapUv:De&&y(v.transmissionMap.channel),thicknessMapUv:X&&y(v.thicknessMap.channel),alphaMapUv:O&&y(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ot||W),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:vt,vertexUv2s:St,vertexUv3s:Bt,pointsUvs:q.isPoints===!0&&!!D.attributes.uv&&(Ot||O),fog:!!R,useFog:v.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:q.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ot&&v.map.isVideoTexture===!0&&qe.getTransfer(v.map.colorSpace)===tn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===de,flipSided:v.side===Jn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:at&&v.extensions.derivatives===!0,extensionFragDepth:at&&v.extensions.fragDepth===!0,extensionDrawBuffers:at&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:at&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:at&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)b.push(U),b.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(x(b,v),_(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function x(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function _(v,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function E(v){let b=g[v.type],U;if(b){let V=ki[b];U=Nm.clone(V.uniforms)}else U=v.uniforms;return U}function w(v,b){let U;for(let V=0,q=l.length;V<q;V++){let R=l[V];if(R.cacheKey===b){U=R,++U.usedTimes;break}}return U===void 0&&(U=new Xy(n,b,v,r),l.push(U)),U}function M(v){if(--v.usedTimes===0){let b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),v.destroy()}}function A(v){c.remove(v)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:E,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:I}}function Zy(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Jy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ju(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $u(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,d,u,g,y,p){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:u,groupOrder:g,renderOrder:h.renderOrder,z:y,group:p},n[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=u,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=y,m.group=p),t++,m}function a(h,d,u,g,y,p){let m=o(h,d,u,g,y,p);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(h,d,u,g,y,p){let m=o(h,d,u,g,y,p);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,d){e.length>1&&e.sort(h||Jy),i.length>1&&i.sort(d||Ju),s.length>1&&s.sort(d||Ju)}function f(){for(let h=t,d=n.length;h<d;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function $y(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new $u,n.set(i,[o])):s>=r.length?(o=new $u,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ky(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new $t};break;case"SpotLight":e={position:new S,direction:new S,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new S,halfWidth:new S,halfHeight:new S};break}return n[t.id]=e,e}}}function Qy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var jy=0;function t_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function e_(n,t){let e=new Ky,i=Qy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new S);let r=new S,o=new Ge,a=new Ge;function c(f,h){let d=0,u=0,g=0;for(let V=0;V<9;V++)s.probe[V].set(0,0,0);let y=0,p=0,m=0,x=0,_=0,E=0,w=0,M=0,A=0,I=0,v=0;f.sort(t_);let b=h===!0?Math.PI:1;for(let V=0,q=f.length;V<q;V++){let R=f[V],D=R.color,B=R.intensity,k=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=D.r*B*b,u+=D.g*B*b,g+=D.b*B*b;else if(R.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(R.sh.coefficients[F],B);v++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity*b),R.castShadow){let G=R.shadow,j=i.get(R);j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,s.directionalShadow[y]=j,s.directionalShadowMap[y]=$,s.directionalShadowMatrix[y]=R.shadow.matrix,E++}s.directional[y]=F,y++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(D).multiplyScalar(B*b),F.distance=k,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,s.spot[m]=F;let G=R.shadow;if(R.map&&(s.spotLightMap[A]=R.map,A++,G.updateMatrices(R),R.castShadow&&I++),s.spotLightMatrix[m]=G.matrix,R.castShadow){let j=i.get(R);j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,s.spotShadow[m]=j,s.spotShadowMap[m]=$,M++}m++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(D).multiplyScalar(B),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),s.rectArea[x]=F,x++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity*b),F.distance=R.distance,F.decay=R.decay,R.castShadow){let G=R.shadow,j=i.get(R);j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,s.pointShadow[p]=j,s.pointShadowMap[p]=$,s.pointShadowMatrix[p]=R.shadow.matrix,w++}s.point[p]=F,p++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(B*b),F.groundColor.copy(R.groundColor).multiplyScalar(B*b),s.hemi[_]=F,_++}}x>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=At.LTC_FLOAT_1,s.rectAreaLTC2=At.LTC_FLOAT_2):(s.rectAreaLTC1=At.LTC_HALF_1,s.rectAreaLTC2=At.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=At.LTC_FLOAT_1,s.rectAreaLTC2=At.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=At.LTC_HALF_1,s.rectAreaLTC2=At.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=u,s.ambient[2]=g;let U=s.hash;(U.directionalLength!==y||U.pointLength!==p||U.spotLength!==m||U.rectAreaLength!==x||U.hemiLength!==_||U.numDirectionalShadows!==E||U.numPointShadows!==w||U.numSpotShadows!==M||U.numSpotMaps!==A||U.numLightProbes!==v)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=x,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=M+A-I,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=v,U.directionalLength=y,U.pointLength=p,U.spotLength=m,U.rectAreaLength=x,U.hemiLength=_,U.numDirectionalShadows=E,U.numPointShadows=w,U.numSpotShadows=M,U.numSpotMaps=A,U.numLightProbes=v,s.version=jy++)}function l(f,h){let d=0,u=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let x=0,_=f.length;x<_;x++){let E=f[x];if(E.isDirectionalLight){let w=s.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),d++}else if(E.isSpotLight){let w=s.spot[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let w=s.rectArea[y];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),a.identity(),o.copy(E.matrixWorld),o.premultiply(m),a.extractRotation(o),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let w=s.point[u];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){let w=s.hemi[p];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function Ku(n,t){let e=new e_(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(h){i.push(h)}function a(h){s.push(h)}function c(h){e.setup(i,h)}function l(h){e.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function n_(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Ku(n,t),e.set(r,[c])):o>=a.length?(c=new Ku(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var tf=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ef=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`;function r_(n,t,e){let i=new No,s=new mt,r=new mt,o=new In,a=new tf({depthPacking:K0}),c=new ef,l={},f=e.maxTextureSize,h={[As]:Jn,[Jn]:As,[de]:de},d=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _t(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gd;let m=this.type;this.render=function(M,A,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let v=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Ts),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let q=m!==ts&&this.type===ts,R=m===ts&&this.type!==ts;for(let D=0,B=M.length;D<B;D++){let k=M[D],$=k.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let F=$.getFrameExtents();if(s.multiply(F),r.copy($.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/F.x),s.x=r.x*F.x,$.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/F.y),s.y=r.y*F.y,$.mapSize.y=r.y)),$.map===null||q===!0||R===!0){let j=this.type!==ts?{minFilter:ti,magFilter:ti}:{};$.map!==null&&$.map.dispose(),$.map=new ss(s.x,s.y,j),$.map.texture.name=k.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let G=$.getViewportCount();for(let j=0;j<G;j++){let ut=$.getViewport(j);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),V.viewport(o),$.updateMatrices(k,j),i=$.getFrustum(),E(A,I,$.camera,k,this.type)}$.isPointLightShadow!==!0&&this.type===ts&&x($,I),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(v,b,U)};function x(M,A){let I=t.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ss(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,I,d,y,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,I,u,y,null)}function _(M,A,I,v){let b=null,U=I.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)b=U;else if(b=I.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=b.uuid,q=A.uuid,R=l[V];R===void 0&&(R={},l[V]=R);let D=R[q];D===void 0&&(D=b.clone(),R[q]=D,A.addEventListener("dispose",w)),b=D}if(b.visible=A.visible,b.wireframe=A.wireframe,v===ts?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=n.properties.get(b);V.light=I}return b}function E(M,A,I,v,b){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===ts)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,M.matrixWorld);let q=t.update(M),R=M.material;if(Array.isArray(R)){let D=q.groups;for(let B=0,k=D.length;B<k;B++){let $=D[B],F=R[$.materialIndex];if(F&&F.visible){let G=_(M,F,v,b);M.onBeforeShadow(n,M,A,I,q,G,$),n.renderBufferDirect(I,null,q,G,M,$),M.onAfterShadow(n,M,A,I,q,G,$)}}}else if(R.visible){let D=_(M,R,v,b);M.onBeforeShadow(n,M,A,I,q,D,null),n.renderBufferDirect(I,null,q,D,M,null),M.onAfterShadow(n,M,A,I,q,D,null)}}let V=M.children;for(let q=0,R=V.length;q<R;q++)E(V[q],A,I,v,b)}function w(M){M.target.removeEventListener("dispose",w);for(let I in l){let v=l[I],b=M.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function o_(n,t,e){let i=e.isWebGL2;function s(){let L=!1,rt=new In,at=null,vt=new In(0,0,0,0);return{setMask:function(St){at!==St&&!L&&(n.colorMask(St,St,St,St),at=St)},setLocked:function(St){L=St},setClear:function(St,Bt,Gt,Me,Ce){Ce===!0&&(St*=Me,Bt*=Me,Gt*=Me),rt.set(St,Bt,Gt,Me),vt.equals(rt)===!1&&(n.clearColor(St,Bt,Gt,Me),vt.copy(rt))},reset:function(){L=!1,at=null,vt.set(-1,0,0,0)}}}function r(){let L=!1,rt=null,at=null,vt=null;return{setTest:function(St){St?Jt(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(St){rt!==St&&!L&&(n.depthMask(St),rt=St)},setFunc:function(St){if(at!==St){switch(St){case S0:n.depthFunc(n.NEVER);break;case R0:n.depthFunc(n.ALWAYS);break;case A0:n.depthFunc(n.LESS);break;case Ba:n.depthFunc(n.LEQUAL);break;case C0:n.depthFunc(n.EQUAL);break;case P0:n.depthFunc(n.GEQUAL);break;case L0:n.depthFunc(n.GREATER);break;case I0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=St}},setLocked:function(St){L=St},setClear:function(St){vt!==St&&(n.clearDepth(St),vt=St)},reset:function(){L=!1,rt=null,at=null,vt=null}}}function o(){let L=!1,rt=null,at=null,vt=null,St=null,Bt=null,Gt=null,Me=null,Ce=null;return{setTest:function(he){L||(he?Jt(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(he){rt!==he&&!L&&(n.stencilMask(he),rt=he)},setFunc:function(he,Qe,ai){(at!==he||vt!==Qe||St!==ai)&&(n.stencilFunc(he,Qe,ai),at=he,vt=Qe,St=ai)},setOp:function(he,Qe,ai){(Bt!==he||Gt!==Qe||Me!==ai)&&(n.stencilOp(he,Qe,ai),Bt=he,Gt=Qe,Me=ai)},setLocked:function(he){L=he},setClear:function(he){Ce!==he&&(n.clearStencil(he),Ce=he)},reset:function(){L=!1,rt=null,at=null,vt=null,St=null,Bt=null,Gt=null,Me=null,Ce=null}}}let a=new s,c=new r,l=new o,f=new WeakMap,h=new WeakMap,d={},u={},g=new WeakMap,y=[],p=null,m=!1,x=null,_=null,E=null,w=null,M=null,A=null,I=null,v=new $t(0,0,0),b=0,U=!1,V=null,q=null,R=null,D=null,B=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,F=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=F>=1):G.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=F>=2);let j=null,ut={},Z=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),yt=new In().fromArray(Z),Rt=new In().fromArray(nt);function Mt(L,rt,at,vt){let St=new Uint8Array(4),Bt=n.createTexture();n.bindTexture(L,Bt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<at;Gt++)i&&(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)?n.texImage3D(rt,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(rt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Bt}let zt={};zt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(zt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Jt(n.DEPTH_TEST),c.setFunc(Ba),Lt(!1),C(Lh),Jt(n.CULL_FACE),ot(Ts);function Jt(L){d[L]!==!0&&(n.enable(L),d[L]=!0)}function Ot(L){d[L]!==!1&&(n.disable(L),d[L]=!1)}function jt(L,rt){return u[L]!==rt?(n.bindFramebuffer(L,rt),u[L]=rt,i&&(L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=rt),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=rt)),!0):!1}function H(L,rt){let at=y,vt=!1;if(L)if(at=g.get(rt),at===void 0&&(at=[],g.set(rt,at)),L.isWebGLMultipleRenderTargets){let St=L.texture;if(at.length!==St.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,Gt=St.length;Bt<Gt;Bt++)at[Bt]=n.COLOR_ATTACHMENT0+Bt;at.length=St.length,vt=!0}}else at[0]!==n.COLOR_ATTACHMENT0&&(at[0]=n.COLOR_ATTACHMENT0,vt=!0);else at[0]!==n.BACK&&(at[0]=n.BACK,vt=!0);vt&&(e.isWebGL2?n.drawBuffers(at):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(at))}function xt(L){return p!==L?(n.useProgram(L),p=L,!0):!1}let tt={[Qs]:n.FUNC_ADD,[h0]:n.FUNC_SUBTRACT,[u0]:n.FUNC_REVERSE_SUBTRACT};if(i)tt[Uh]=n.MIN,tt[Nh]=n.MAX;else{let L=t.get("EXT_blend_minmax");L!==null&&(tt[Uh]=L.MIN_EXT,tt[Nh]=L.MAX_EXT)}let Et={[d0]:n.ZERO,[p0]:n.ONE,[m0]:n.SRC_COLOR,[Nl]:n.SRC_ALPHA,[v0]:n.SRC_ALPHA_SATURATE,[x0]:n.DST_COLOR,[y0]:n.DST_ALPHA,[g0]:n.ONE_MINUS_SRC_COLOR,[zl]:n.ONE_MINUS_SRC_ALPHA,[E0]:n.ONE_MINUS_DST_COLOR,[_0]:n.ONE_MINUS_DST_ALPHA,[M0]:n.CONSTANT_COLOR,[b0]:n.ONE_MINUS_CONSTANT_COLOR,[T0]:n.CONSTANT_ALPHA,[w0]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(L,rt,at,vt,St,Bt,Gt,Me,Ce,he){if(L===Ts){m===!0&&(Ot(n.BLEND),m=!1);return}if(m===!1&&(Jt(n.BLEND),m=!0),L!==f0){if(L!==x||he!==U){if((_!==Qs||M!==Qs)&&(n.blendEquation(n.FUNC_ADD),_=Qs,M=Qs),he)switch(L){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ih:n.blendFunc(n.ONE,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ih:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,w=null,A=null,I=null,v.set(0,0,0),b=0,x=L,U=he}return}St=St||rt,Bt=Bt||at,Gt=Gt||vt,(rt!==_||St!==M)&&(n.blendEquationSeparate(tt[rt],tt[St]),_=rt,M=St),(at!==E||vt!==w||Bt!==A||Gt!==I)&&(n.blendFuncSeparate(Et[at],Et[vt],Et[Bt],Et[Gt]),E=at,w=vt,A=Bt,I=Gt),(Me.equals(v)===!1||Ce!==b)&&(n.blendColor(Me.r,Me.g,Me.b,Ce),v.copy(Me),b=Ce),x=L,U=!1}function Dt(L,rt){L.side===de?Ot(n.CULL_FACE):Jt(n.CULL_FACE);let at=L.side===Jn;rt&&(at=!at),Lt(at),L.blending===Vr&&L.transparent===!1?ot(Ts):ot(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),c.setFunc(L.depthFunc),c.setTest(L.depthTest),c.setMask(L.depthWrite),a.setMask(L.colorWrite);let vt=L.stencilWrite;l.setTest(vt),vt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),W(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Jt(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(L){V!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),V=L)}function C(L){L!==c0?(Jt(n.CULL_FACE),L!==q&&(L===Lh?n.cullFace(n.BACK):L===l0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),q=L}function T(L){L!==R&&($&&n.lineWidth(L),R=L)}function W(L,rt,at){L?(Jt(n.POLYGON_OFFSET_FILL),(D!==rt||B!==at)&&(n.polygonOffset(rt,at),D=rt,B=at)):Ot(n.POLYGON_OFFSET_FILL)}function pt(L){L?Jt(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function ht(L){L===void 0&&(L=n.TEXTURE0+k-1),j!==L&&(n.activeTexture(L),j=L)}function ft(L,rt,at){at===void 0&&(j===null?at=n.TEXTURE0+k-1:at=j);let vt=ut[at];vt===void 0&&(vt={type:void 0,texture:void 0},ut[at]=vt),(vt.type!==L||vt.texture!==rt)&&(j!==at&&(n.activeTexture(at),j=at),n.bindTexture(L,rt||zt[L]),vt.type=L,vt.texture=rt)}function K(){let L=ut[j];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function dt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ut(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Vt(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Zt(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ft(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(L){yt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),yt.copy(L))}function De(L){Rt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Rt.copy(L))}function X(L,rt){let at=h.get(rt);at===void 0&&(at=new WeakMap,h.set(rt,at));let vt=at.get(L);vt===void 0&&(vt=n.getUniformBlockIndex(rt,L.name),at.set(L,vt))}function J(L,rt){let vt=h.get(rt).get(L);f.get(rt)!==vt&&(n.uniformBlockBinding(rt,vt,L.__bindingPointIndex),f.set(rt,vt))}function O(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},j=null,ut={},u={},g=new WeakMap,y=[],p=null,m=!1,x=null,_=null,E=null,w=null,M=null,A=null,I=null,v=new $t(0,0,0),b=0,U=!1,V=null,q=null,R=null,D=null,B=null,yt.set(0,0,n.canvas.width,n.canvas.height),Rt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Jt,disable:Ot,bindFramebuffer:jt,drawBuffers:H,useProgram:xt,setBlending:ot,setMaterial:Dt,setFlipSided:Lt,setCullFace:C,setLineWidth:T,setPolygonOffset:W,setScissorTest:pt,activeTexture:ht,bindTexture:ft,unbindTexture:K,compressedTexImage2D:dt,compressedTexImage3D:Tt,texImage2D:qt,texImage3D:Ft,updateUBOMapping:X,uniformBlockBinding:J,texStorage2D:Qt,texStorage3D:Zt,texSubImage2D:Ut,texSubImage3D:Vt,compressedTexSubImage2D:lt,compressedTexSubImage3D:fe,scissor:ae,viewport:De,reset:O}}function a_(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,h,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return u?new OffscreenCanvas(C,T):Do("canvas")}function y(C,T,W,pt){let ht=1;if((C.width>pt||C.height>pt)&&(ht=pt/Math.max(C.width,C.height)),ht<1||T===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let ft=T?Ya:Math.floor,K=ft(ht*C.width),dt=ft(ht*C.height);h===void 0&&(h=g(K,dt));let Tt=W?g(K,dt):h;return Tt.width=K,Tt.height=dt,Tt.getContext("2d").drawImage(C,0,0,K,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+K+"x"+dt+")."),Tt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function p(C){return Vl(C.width)&&Vl(C.height)}function m(C){return a?!1:C.wrapS!==Di||C.wrapT!==Di||C.minFilter!==ti&&C.minFilter!==wi}function x(C,T){return C.generateMipmaps&&T&&C.minFilter!==ti&&C.minFilter!==wi}function _(C){n.generateMipmap(C)}function E(C,T,W,pt,ht=!1){if(a===!1)return T;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ft=T;if(T===n.RED&&(W===n.FLOAT&&(ft=n.R32F),W===n.HALF_FLOAT&&(ft=n.R16F),W===n.UNSIGNED_BYTE&&(ft=n.R8)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ft=n.R8UI),W===n.UNSIGNED_SHORT&&(ft=n.R16UI),W===n.UNSIGNED_INT&&(ft=n.R32UI),W===n.BYTE&&(ft=n.R8I),W===n.SHORT&&(ft=n.R16I),W===n.INT&&(ft=n.R32I)),T===n.RG&&(W===n.FLOAT&&(ft=n.RG32F),W===n.HALF_FLOAT&&(ft=n.RG16F),W===n.UNSIGNED_BYTE&&(ft=n.RG8)),T===n.RGBA){let K=ht?Va:qe.getTransfer(pt);W===n.FLOAT&&(ft=n.RGBA32F),W===n.HALF_FLOAT&&(ft=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ft=K===tn?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function w(C,T,W){return x(C,W)===!0||C.isFramebufferTexture&&C.minFilter!==ti&&C.minFilter!==wi?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function M(C){return C===ti||C===zh||C===tl?n.NEAREST:n.LINEAR}function A(C){let T=C.target;T.removeEventListener("dispose",A),v(T),T.isVideoTexture&&f.delete(T)}function I(C){let T=C.target;T.removeEventListener("dispose",I),U(T)}function v(C){let T=i.get(C);if(T.__webglInit===void 0)return;let W=C.source,pt=d.get(W);if(pt){let ht=pt[T.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&b(C),Object.keys(pt).length===0&&d.delete(W)}i.remove(C)}function b(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let W=C.source,pt=d.get(W);delete pt[T.__cacheKey],o.memory.textures--}function U(C){let T=C.texture,W=i.get(C),pt=i.get(T);if(pt.__webglTexture!==void 0&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(W.__webglFramebuffer[ht]))for(let ft=0;ft<W.__webglFramebuffer[ht].length;ft++)n.deleteFramebuffer(W.__webglFramebuffer[ht][ft]);else n.deleteFramebuffer(W.__webglFramebuffer[ht]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[ht])}else{if(Array.isArray(W.__webglFramebuffer))for(let ht=0;ht<W.__webglFramebuffer.length;ht++)n.deleteFramebuffer(W.__webglFramebuffer[ht]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let ht=0;ht<W.__webglColorRenderbuffer.length;ht++)W.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[ht]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let ht=0,ft=T.length;ht<ft;ht++){let K=i.get(T[ht]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(T[ht])}i.remove(T),i.remove(C)}let V=0;function q(){V=0}function R(){let C=V;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function D(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function B(C,T){let W=i.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let pt=C.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(W,C,T);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function k(C,T){let W=i.get(C);if(C.version>0&&W.__version!==C.version){yt(W,C,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function $(C,T){let W=i.get(C);if(C.version>0&&W.__version!==C.version){yt(W,C,T);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function F(C,T){let W=i.get(C);if(C.version>0&&W.__version!==C.version){Rt(W,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let G={[Co]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},j={[ti]:n.NEAREST,[zh]:n.NEAREST_MIPMAP_NEAREST,[tl]:n.NEAREST_MIPMAP_LINEAR,[wi]:n.LINEAR,[G0]:n.LINEAR_MIPMAP_NEAREST,[Po]:n.LINEAR_MIPMAP_LINEAR},ut={[j0]:n.NEVER,[rm]:n.ALWAYS,[tm]:n.LESS,[Sd]:n.LEQUAL,[em]:n.EQUAL,[sm]:n.GEQUAL,[nm]:n.GREATER,[im]:n.NOTEQUAL};function Z(C,T,W){if(W?(n.texParameteri(C,n.TEXTURE_WRAP_S,G[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,G[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,G[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,j[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,j[T.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==Di||T.wrapT!==Di)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,M(T.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,M(T.minFilter)),T.minFilter!==ti&&T.minFilter!==wi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let pt=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===ti||T.minFilter!==tl&&T.minFilter!==Po||T.type===Ms&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===Lo&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(n.texParameterf(C,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function nt(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",A));let pt=T.source,ht=d.get(pt);ht===void 0&&(ht={},d.set(pt,ht));let ft=D(T);if(ft!==C.__cacheKey){ht[ft]===void 0&&(ht[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ht[ft].usedTimes++;let K=ht[C.__cacheKey];K!==void 0&&(ht[C.__cacheKey].usedTimes--,K.usedTimes===0&&b(T)),C.__cacheKey=ft,C.__webglTexture=ht[ft].texture}return W}function yt(C,T,W){let pt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=n.TEXTURE_3D);let ht=nt(C,T),ft=T.source;e.bindTexture(pt,C.__webglTexture,n.TEXTURE0+W);let K=i.get(ft);if(ft.version!==K.__version||ht===!0){e.activeTexture(n.TEXTURE0+W);let dt=qe.getPrimaries(qe.workingColorSpace),Tt=T.colorSpace===Si?null:qe.getPrimaries(T.colorSpace),Ut=T.colorSpace===Si||dt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Vt=m(T)&&p(T.image)===!1,lt=y(T.image,Vt,!1,s.maxTextureSize);lt=Lt(T,lt);let fe=p(lt)||a,Qt=r.convert(T.format,T.colorSpace),Zt=r.convert(T.type),qt=E(T.internalFormat,Qt,Zt,T.colorSpace,T.isVideoTexture);Z(pt,T,fe);let Ft,ae=T.mipmaps,De=a&&T.isVideoTexture!==!0&&qt!==Td,X=K.__version===void 0||ht===!0,J=w(T,lt,fe);if(T.isDepthTexture)qt=n.DEPTH_COMPONENT,a?T.type===Ms?qt=n.DEPTH_COMPONENT32F:T.type===vs?qt=n.DEPTH_COMPONENT24:T.type===tr?qt=n.DEPTH24_STENCIL8:qt=n.DEPTH_COMPONENT16:T.type===Ms&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===er&&qt===n.DEPTH_COMPONENT&&T.type!==Rf&&T.type!==vs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=vs,Zt=r.convert(T.type)),T.format===Jr&&qt===n.DEPTH_COMPONENT&&(qt=n.DEPTH_STENCIL,T.type!==tr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=tr,Zt=r.convert(T.type))),X&&(De?e.texStorage2D(n.TEXTURE_2D,1,qt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,qt,lt.width,lt.height,0,Qt,Zt,null));else if(T.isDataTexture)if(ae.length>0&&fe){De&&X&&e.texStorage2D(n.TEXTURE_2D,J,qt,ae[0].width,ae[0].height);for(let O=0,L=ae.length;O<L;O++)Ft=ae[O],De?e.texSubImage2D(n.TEXTURE_2D,O,0,0,Ft.width,Ft.height,Qt,Zt,Ft.data):e.texImage2D(n.TEXTURE_2D,O,qt,Ft.width,Ft.height,0,Qt,Zt,Ft.data);T.generateMipmaps=!1}else De?(X&&e.texStorage2D(n.TEXTURE_2D,J,qt,lt.width,lt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,Qt,Zt,lt.data)):e.texImage2D(n.TEXTURE_2D,0,qt,lt.width,lt.height,0,Qt,Zt,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){De&&X&&e.texStorage3D(n.TEXTURE_2D_ARRAY,J,qt,ae[0].width,ae[0].height,lt.depth);for(let O=0,L=ae.length;O<L;O++)Ft=ae[O],T.format!==Hi?Qt!==null?De?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,O,0,0,0,Ft.width,Ft.height,lt.depth,Qt,Ft.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,O,qt,Ft.width,Ft.height,lt.depth,0,Ft.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?e.texSubImage3D(n.TEXTURE_2D_ARRAY,O,0,0,0,Ft.width,Ft.height,lt.depth,Qt,Zt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,O,qt,Ft.width,Ft.height,lt.depth,0,Qt,Zt,Ft.data)}else{De&&X&&e.texStorage2D(n.TEXTURE_2D,J,qt,ae[0].width,ae[0].height);for(let O=0,L=ae.length;O<L;O++)Ft=ae[O],T.format!==Hi?Qt!==null?De?e.compressedTexSubImage2D(n.TEXTURE_2D,O,0,0,Ft.width,Ft.height,Qt,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,O,qt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?e.texSubImage2D(n.TEXTURE_2D,O,0,0,Ft.width,Ft.height,Qt,Zt,Ft.data):e.texImage2D(n.TEXTURE_2D,O,qt,Ft.width,Ft.height,0,Qt,Zt,Ft.data)}else if(T.isDataArrayTexture)De?(X&&e.texStorage3D(n.TEXTURE_2D_ARRAY,J,qt,lt.width,lt.height,lt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Qt,Zt,lt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,qt,lt.width,lt.height,lt.depth,0,Qt,Zt,lt.data);else if(T.isData3DTexture)De?(X&&e.texStorage3D(n.TEXTURE_3D,J,qt,lt.width,lt.height,lt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Qt,Zt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,qt,lt.width,lt.height,lt.depth,0,Qt,Zt,lt.data);else if(T.isFramebufferTexture){if(X)if(De)e.texStorage2D(n.TEXTURE_2D,J,qt,lt.width,lt.height);else{let O=lt.width,L=lt.height;for(let rt=0;rt<J;rt++)e.texImage2D(n.TEXTURE_2D,rt,qt,O,L,0,Qt,Zt,null),O>>=1,L>>=1}}else if(ae.length>0&&fe){De&&X&&e.texStorage2D(n.TEXTURE_2D,J,qt,ae[0].width,ae[0].height);for(let O=0,L=ae.length;O<L;O++)Ft=ae[O],De?e.texSubImage2D(n.TEXTURE_2D,O,0,0,Qt,Zt,Ft):e.texImage2D(n.TEXTURE_2D,O,qt,Qt,Zt,Ft);T.generateMipmaps=!1}else De?(X&&e.texStorage2D(n.TEXTURE_2D,J,qt,lt.width,lt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Qt,Zt,lt)):e.texImage2D(n.TEXTURE_2D,0,qt,Qt,Zt,lt);x(T,fe)&&_(pt),K.__version=ft.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Rt(C,T,W){if(T.image.length!==6)return;let pt=nt(C,T),ht=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);let ft=i.get(ht);if(ht.version!==ft.__version||pt===!0){e.activeTexture(n.TEXTURE0+W);let K=qe.getPrimaries(qe.workingColorSpace),dt=T.colorSpace===Si?null:qe.getPrimaries(T.colorSpace),Tt=T.colorSpace===Si||K===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,Vt=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let O=0;O<6;O++)!Ut&&!Vt?lt[O]=y(T.image[O],!1,!0,s.maxCubemapSize):lt[O]=Vt?T.image[O].image:T.image[O],lt[O]=Lt(T,lt[O]);let fe=lt[0],Qt=p(fe)||a,Zt=r.convert(T.format,T.colorSpace),qt=r.convert(T.type),Ft=E(T.internalFormat,Zt,qt,T.colorSpace),ae=a&&T.isVideoTexture!==!0,De=ft.__version===void 0||pt===!0,X=w(T,fe,Qt);Z(n.TEXTURE_CUBE_MAP,T,Qt);let J;if(Ut){ae&&De&&e.texStorage2D(n.TEXTURE_CUBE_MAP,X,Ft,fe.width,fe.height);for(let O=0;O<6;O++){J=lt[O].mipmaps;for(let L=0;L<J.length;L++){let rt=J[L];T.format!==Hi?Zt!==null?ae?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,L,0,0,rt.width,rt.height,Zt,rt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,L,Ft,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,L,0,0,rt.width,rt.height,Zt,qt,rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,L,Ft,rt.width,rt.height,0,Zt,qt,rt.data)}}}else{J=T.mipmaps,ae&&De&&(J.length>0&&X++,e.texStorage2D(n.TEXTURE_CUBE_MAP,X,Ft,lt[0].width,lt[0].height));for(let O=0;O<6;O++)if(Vt){ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,lt[O].width,lt[O].height,Zt,qt,lt[O].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Ft,lt[O].width,lt[O].height,0,Zt,qt,lt[O].data);for(let L=0;L<J.length;L++){let at=J[L].image[O].image;ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,L+1,0,0,at.width,at.height,Zt,qt,at.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,L+1,Ft,at.width,at.height,0,Zt,qt,at.data)}}else{ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Zt,qt,lt[O]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Ft,Zt,qt,lt[O]);for(let L=0;L<J.length;L++){let rt=J[L];ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,L+1,0,0,Zt,qt,rt.image[O]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,L+1,Ft,Zt,qt,rt.image[O])}}}x(T,Qt)&&_(n.TEXTURE_CUBE_MAP),ft.__version=ht.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Mt(C,T,W,pt,ht,ft){let K=r.convert(W.format,W.colorSpace),dt=r.convert(W.type),Tt=E(W.internalFormat,K,dt,W.colorSpace);if(!i.get(T).__hasExternalTextures){let Vt=Math.max(1,T.width>>ft),lt=Math.max(1,T.height>>ft);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,ft,Tt,Vt,lt,T.depth,0,K,dt,null):e.texImage2D(ht,ft,Tt,Vt,lt,0,K,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ot(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ht,i.get(W).__webglTexture,0,Et(T)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ht,i.get(W).__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(C,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer&&!T.stencilBuffer){let pt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(W||ot(T)){let ht=T.depthTexture;ht&&ht.isDepthTexture&&(ht.type===Ms?pt=n.DEPTH_COMPONENT32F:ht.type===vs&&(pt=n.DEPTH_COMPONENT24));let ft=Et(T);ot(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,pt,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,pt,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(T.depthBuffer&&T.stencilBuffer){let pt=Et(T);W&&ot(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,n.DEPTH24_STENCIL8,T.width,T.height):ot(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let pt=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ht=0;ht<pt.length;ht++){let ft=pt[ht],K=r.convert(ft.format,ft.colorSpace),dt=r.convert(ft.type),Tt=E(ft.internalFormat,K,dt,ft.colorSpace),Ut=Et(T);W&&ot(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,Tt,T.width,T.height):ot(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,Tt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let pt=i.get(T.depthTexture).__webglTexture,ht=Et(T);if(T.depthTexture.format===er)ot(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pt,0);else if(T.depthTexture.format===Jr)ot(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function Ot(C){let T=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Jt(T.__webglFramebuffer,C)}else if(W){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]=n.createRenderbuffer(),zt(T.__webglDepthbuffer[pt],C,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),zt(T.__webglDepthbuffer,C,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(C,T,W){let pt=i.get(C);T!==void 0&&Mt(pt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ot(C)}function H(C){let T=C.texture,W=i.get(C),pt=i.get(T);C.addEventListener("dispose",I),C.isWebGLMultipleRenderTargets!==!0&&(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=T.version,o.memory.textures++);let ht=C.isWebGLCubeRenderTarget===!0,ft=C.isWebGLMultipleRenderTargets===!0,K=p(C)||a;if(ht){W.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(a&&T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[dt]=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)W.__webglFramebuffer[dt][Tt]=n.createFramebuffer()}else W.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)W.__webglFramebuffer[dt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ft)if(s.drawBuffers){let dt=C.texture;for(let Tt=0,Ut=dt.length;Tt<Ut;Tt++){let Vt=i.get(dt[Tt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&ot(C)===!1){let dt=ft?T:[T];W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Tt=0;Tt<dt.length;Tt++){let Ut=dt[Tt];W.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Tt]);let Vt=r.convert(Ut.format,Ut.colorSpace),lt=r.convert(Ut.type),fe=E(Ut.internalFormat,Vt,lt,Ut.colorSpace,C.isXRRenderTarget===!0),Qt=Et(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,fe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,W.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Z(n.TEXTURE_CUBE_MAP,T,K);for(let dt=0;dt<6;dt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)Mt(W.__webglFramebuffer[dt][Tt],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt);else Mt(W.__webglFramebuffer[dt],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);x(T,K)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){let dt=C.texture;for(let Tt=0,Ut=dt.length;Tt<Ut;Tt++){let Vt=dt[Tt],lt=i.get(Vt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),Z(n.TEXTURE_2D,Vt,K),Mt(W.__webglFramebuffer,C,Vt,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,0),x(Vt,K)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?dt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(dt,pt.__webglTexture),Z(dt,T,K),a&&T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)Mt(W.__webglFramebuffer[Tt],C,T,n.COLOR_ATTACHMENT0,dt,Tt);else Mt(W.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,dt,0);x(T,K)&&_(dt),e.unbindTexture()}C.depthBuffer&&Ot(C)}function xt(C){let T=p(C)||a,W=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let pt=0,ht=W.length;pt<ht;pt++){let ft=W[pt];if(x(ft,T)){let K=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,dt=i.get(ft).__webglTexture;e.bindTexture(K,dt),_(K),e.unbindTexture()}}}function tt(C){if(a&&C.samples>0&&ot(C)===!1){let T=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],W=C.width,pt=C.height,ht=n.COLOR_BUFFER_BIT,ft=[],K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(C),Tt=C.isWebGLMultipleRenderTargets===!0;if(Tt)for(let Ut=0;Ut<T.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Ut=0;Ut<T.length;Ut++){ft.push(n.COLOR_ATTACHMENT0+Ut),C.depthBuffer&&ft.push(K);let Vt=dt.__ignoreDepthValues!==void 0?dt.__ignoreDepthValues:!1;if(Vt===!1&&(C.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),Tt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[Ut]),Vt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[K]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[K])),Tt){let lt=i.get(T[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,W,pt,0,0,W,pt,ht,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Ut=0;Ut<T.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,dt.__webglColorRenderbuffer[Ut]);let Vt=i.get(T[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}}function Et(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let T=i.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Dt(C){let T=o.render.frame;f.get(C)!==T&&(f.set(C,T),C.update())}function Lt(C,T){let W=C.colorSpace,pt=C.format,ht=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===kl||W!==is&&W!==Si&&(qe.getTransfer(W)===tn?a===!1?t.has("EXT_sRGB")===!0&&pt===Hi?(C.format=kl,C.minFilter=wi,C.generateMipmaps=!1):T=Za.sRGBToLinear(T):(pt!==Hi||ht!==Ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}this.allocateTextureUnit=R,this.resetTextureUnits=q,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=F,this.rebindTextures=jt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ot}function c_(n,t,e){let i=e.isWebGL2;function s(r,o=Si){let a,c=qe.getTransfer(o);if(r===Ss)return n.UNSIGNED_BYTE;if(r===xd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Ed)return n.UNSIGNED_SHORT_5_5_5_1;if(r===k0)return n.BYTE;if(r===V0)return n.SHORT;if(r===Rf)return n.UNSIGNED_SHORT;if(r===_d)return n.INT;if(r===vs)return n.UNSIGNED_INT;if(r===Ms)return n.FLOAT;if(r===Lo)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===W0)return n.ALPHA;if(r===Hi)return n.RGBA;if(r===X0)return n.LUMINANCE;if(r===q0)return n.LUMINANCE_ALPHA;if(r===er)return n.DEPTH_COMPONENT;if(r===Jr)return n.DEPTH_STENCIL;if(r===kl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Y0)return n.RED;if(r===vd)return n.RED_INTEGER;if(r===Z0)return n.RG;if(r===Md)return n.RG_INTEGER;if(r===bd)return n.RGBA_INTEGER;if(r===el||r===nl||r===il||r===sl)if(c===tn)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===el)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===nl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===il)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===el)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===nl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===il)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===sl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fh||r===Oh||r===Bh||r===Gh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Fh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Oh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Gh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Td)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===kh||r===Vh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===kh)return c===tn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Vh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Wh||r===Xh||r===qh||r===Yh||r===Zh||r===Jh||r===$h||r===Kh||r===Qh||r===jh||r===tu||r===eu||r===nu||r===iu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Wh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===$h)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Kh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===jh)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===tu)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===eu)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===nu)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===iu)return c===tn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===rl||r===su||r===ru)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===rl)return c===tn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===su)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ru)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===J0||r===ou||r===au||r===cu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===rl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ou)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===au)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===cu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===tr?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var nf=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},z=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},l_={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new z,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new z,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new z,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new z;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sf=class extends Cs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,d=null,u=null,g=null,y=e.getContextAttributes(),p=null,m=null,x=[],_=[],E=new mt,w=null,M=new ei;M.layers.enable(1),M.viewport=new In;let A=new ei;A.layers.enable(2),A.viewport=new In;let I=[M,A],v=new nf;v.layers.enable(1),v.layers.enable(2);let b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=x[Z];return nt===void 0&&(nt=new So,x[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=x[Z];return nt===void 0&&(nt=new So,x[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=x[Z];return nt===void 0&&(nt=new So,x[Z]=nt),nt.getHandSpace()};function V(Z){let nt=_.indexOf(Z.inputSource);if(nt===-1)return;let yt=x[nt];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,l||o),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",R);for(let Z=0;Z<x.length;Z++){let nt=_[Z];nt!==null&&(_[Z]=null,x[Z].disconnect(nt))}b=null,U=null,t.setRenderTarget(p),u=null,d=null,h=null,s=null,m=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",q),s.addEventListener("inputsourceschange",R),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let nt={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),m=new ss(u.framebufferWidth,u.framebufferHeight,{format:Hi,type:Ss,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let nt=null,yt=null,Rt=null;y.depth&&(Rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=y.stencil?Jr:er,yt=y.stencil?tr:vs);let Mt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new ss(d.textureWidth,d.textureHeight,{format:Hi,type:Ss,depthTexture:new ic(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let zt=t.properties.get(m);zt.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(Z){for(let nt=0;nt<Z.removed.length;nt++){let yt=Z.removed[nt],Rt=_.indexOf(yt);Rt>=0&&(_[Rt]=null,x[Rt].disconnect(yt))}for(let nt=0;nt<Z.added.length;nt++){let yt=Z.added[nt],Rt=_.indexOf(yt);if(Rt===-1){for(let zt=0;zt<x.length;zt++)if(zt>=_.length){_.push(yt),Rt=zt;break}else if(_[zt]===null){_[zt]=yt,Rt=zt;break}if(Rt===-1)break}let Mt=x[Rt];Mt&&Mt.connect(yt)}}let D=new S,B=new S;function k(Z,nt,yt){D.setFromMatrixPosition(nt.matrixWorld),B.setFromMatrixPosition(yt.matrixWorld);let Rt=D.distanceTo(B),Mt=nt.projectionMatrix.elements,zt=yt.projectionMatrix.elements,Jt=Mt[14]/(Mt[10]-1),Ot=Mt[14]/(Mt[10]+1),jt=(Mt[9]+1)/Mt[5],H=(Mt[9]-1)/Mt[5],xt=(Mt[8]-1)/Mt[0],tt=(zt[8]+1)/zt[0],Et=Jt*xt,ot=Jt*tt,Dt=Rt/(-xt+tt),Lt=Dt*-xt;nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Lt),Z.translateZ(Dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let C=Jt+Dt,T=Ot+Dt,W=Et-Lt,pt=ot+(Rt-Lt),ht=jt*Ot/T*C,ft=H*Ot/T*C;Z.projectionMatrix.makePerspective(W,pt,ht,ft,C,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function $(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;v.near=A.near=M.near=Z.near,v.far=A.far=M.far=Z.far,(b!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,U=v.far);let nt=Z.parent,yt=v.cameras;$(v,nt);for(let Rt=0;Rt<yt.length;Rt++)$(yt[Rt],nt);yt.length===2?k(v,M,A):v.projectionMatrix.copy(M.projectionMatrix),F(Z,v,nt)};function F(Z,nt,yt){yt===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Io*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)};let G=null;function j(Z,nt){if(f=nt.getViewerPose(l||o),g=nt,f!==null){let yt=f.views;u!==null&&(t.setRenderTargetFramebuffer(m,u.framebuffer),t.setRenderTarget(m));let Rt=!1;yt.length!==v.cameras.length&&(v.cameras.length=0,Rt=!0);for(let Mt=0;Mt<yt.length;Mt++){let zt=yt[Mt],Jt=null;if(u!==null)Jt=u.getViewport(zt);else{let jt=h.getViewSubImage(d,zt);Jt=jt.viewport,Mt===0&&(t.setRenderTargetTextures(m,jt.colorTexture,d.ignoreDepthValues?void 0:jt.depthStencilTexture),t.setRenderTarget(m))}let Ot=I[Mt];Ot===void 0&&(Ot=new ei,Ot.layers.enable(Mt),Ot.viewport=new In,I[Mt]=Ot),Ot.matrix.fromArray(zt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(zt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Mt===0&&(v.matrix.copy(Ot.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Rt===!0&&v.cameras.push(Ot)}}for(let yt=0;yt<x.length;yt++){let Rt=_[yt],Mt=x[yt];Rt!==null&&Mt!==void 0&&Mt.update(Rt,nt,l||o)}G&&G(Z,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let ut=new Ld;ut.setAnimationLoop(j),this.setAnimationLoop=function(Z){G=Z},this.dispose=function(){}}};function f_(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Pd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,_,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),f(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function h_(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,_){let E=_.program;i.uniformBlockBinding(x,E)}function l(x,_){let E=s[x.id];E===void 0&&(g(x),E=f(x),s[x.id]=E,x.addEventListener("dispose",p));let w=_.program;i.updateUBOMapping(x,w);let M=t.render.frame;r[x.id]!==M&&(d(x),r[x.id]=M)}function f(x){let _=h();x.__bindingPointIndex=_;let E=n.createBuffer(),w=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,E),E}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],E=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,A=E.length;M<A;M++){let I=Array.isArray(E[M])?E[M]:[E[M]];for(let v=0,b=I.length;v<b;v++){let U=I[v];if(u(U,M,v,w)===!0){let V=U.__offset,q=Array.isArray(U.value)?U.value:[U.value],R=0;for(let D=0;D<q.length;D++){let B=q[D],k=y(B);typeof B=="number"||typeof B=="boolean"?(U.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,V+R,U.__data)):B.isMatrix3?(U.__data[0]=B.elements[0],U.__data[1]=B.elements[1],U.__data[2]=B.elements[2],U.__data[3]=0,U.__data[4]=B.elements[3],U.__data[5]=B.elements[4],U.__data[6]=B.elements[5],U.__data[7]=0,U.__data[8]=B.elements[6],U.__data[9]=B.elements[7],U.__data[10]=B.elements[8],U.__data[11]=0):(B.toArray(U.__data,R),R+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,_,E,w){let M=x.value,A=_+"_"+E;if(w[A]===void 0)return typeof M=="number"||typeof M=="boolean"?w[A]=M:w[A]=M.clone(),!0;{let I=w[A];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return w[A]=M,!0}else if(I.equals(M)===!1)return I.copy(M),!0}return!1}function g(x){let _=x.uniforms,E=0,w=16;for(let A=0,I=_.length;A<I;A++){let v=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,U=v.length;b<U;b++){let V=v[b],q=Array.isArray(V.value)?V.value:[V.value];for(let R=0,D=q.length;R<D;R++){let B=q[R],k=y(B),$=E%w;$!==0&&w-$<k.boundary&&(E+=w-$),V.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=E,E+=k.storage}}}let M=E%w;return M>0&&(E+=w-M),x.__size=E,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let E=o.indexOf(_.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var zo=class{constructor(t={}){let{canvas:e=Em(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let u=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this._useLegacyLights=!1,this.toneMapping=ws,this.toneMappingExposure=1;let _=this,E=!1,w=0,M=0,A=null,I=-1,v=null,b=new In,U=new In,V=null,q=new $t(0),R=0,D=e.width,B=e.height,k=1,$=null,F=null,G=new In(0,0,D,B),j=new In(0,0,D,B),ut=!1,Z=new No,nt=!1,yt=!1,Rt=null,Mt=new Ge,zt=new mt,Jt=new S,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function jt(){return A===null?k:1}let H=i;function xt(P,Y){for(let it=0;it<P.length;it++){let st=P[it],et=e.getContext(st,Y);if(et!==null)return et}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",O,!1),e.addEventListener("webglcontextrestored",L,!1),e.addEventListener("webglcontextcreationerror",rt,!1),H===null){let Y=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&Y.shift(),H=xt(Y,P),H===null)throw xt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let tt,Et,ot,Dt,Lt,C,T,W,pt,ht,ft,K,dt,Tt,Ut,Vt,lt,fe,Qt,Zt,qt,Ft,ae,De;function X(){tt=new P2(H),Et=new T2(H,tt,t),tt.init(Et),Ft=new c_(H,tt,Et),ot=new o_(H,tt,Et),Dt=new D2(H),Lt=new Zy,C=new a_(H,tt,ot,Lt,Et,Ft,Dt),T=new S2(_),W=new C2(_),pt=new Gm(H,Et),ae=new M2(H,tt,pt,Et),ht=new L2(H,pt,Dt,ae),ft=new z2(H,ht,pt,Dt),Qt=new N2(H,Et,C),Vt=new w2(Lt),K=new Yy(_,T,W,tt,Et,ae,Vt),dt=new f_(_,Lt),Tt=new $y,Ut=new n_(tt,Et),fe=new v2(_,T,W,ot,ft,d,c),lt=new r_(_,ft,Et),De=new h_(H,Dt,Et,ot),Zt=new b2(H,tt,Dt,Et),qt=new I2(H,tt,Dt,Et),Dt.programs=K.programs,_.capabilities=Et,_.extensions=tt,_.properties=Lt,_.renderLists=Tt,_.shadowMap=lt,_.state=ot,_.info=Dt}X();let J=new sf(_,H);this.xr=J,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let P=tt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=tt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(D,B,!1))},this.getSize=function(P){return P.set(D,B)},this.setSize=function(P,Y,it=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=P,B=Y,e.width=Math.floor(P*k),e.height=Math.floor(Y*k),it===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(D*k,B*k).floor()},this.setDrawingBufferSize=function(P,Y,it){D=P,B=Y,k=it,e.width=Math.floor(P*it),e.height=Math.floor(Y*it),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(G)},this.setViewport=function(P,Y,it,st){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,Y,it,st),ot.viewport(b.copy(G).multiplyScalar(k).floor())},this.getScissor=function(P){return P.copy(j)},this.setScissor=function(P,Y,it,st){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,Y,it,st),ot.scissor(U.copy(j).multiplyScalar(k).floor())},this.getScissorTest=function(){return ut},this.setScissorTest=function(P){ot.setScissorTest(ut=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){F=P},this.getClearColor=function(P){return P.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(P=!0,Y=!0,it=!0){let st=0;if(P){let et=!1;if(A!==null){let Nt=A.texture.format;et=Nt===bd||Nt===Md||Nt===vd}if(et){let Nt=A.texture.type,Yt=Nt===Ss||Nt===vs||Nt===Rf||Nt===tr||Nt===xd||Nt===Ed,se=fe.getClearColor(),ce=fe.getClearAlpha(),be=se.r,ue=se.g,ge=se.b;Yt?(u[0]=be,u[1]=ue,u[2]=ge,u[3]=ce,H.clearBufferuiv(H.COLOR,0,u)):(g[0]=be,g[1]=ue,g[2]=ge,g[3]=ce,H.clearBufferiv(H.COLOR,0,g))}else st|=H.COLOR_BUFFER_BIT}Y&&(st|=H.DEPTH_BUFFER_BIT),it&&(st|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",L,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Tt.dispose(),Ut.dispose(),Lt.dispose(),T.dispose(),W.dispose(),ft.dispose(),ae.dispose(),De.dispose(),K.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ce),J.removeEventListener("sessionend",he),Rt&&(Rt.dispose(),Rt=null),Qe.stop()};function O(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let P=Dt.autoReset,Y=lt.enabled,it=lt.autoUpdate,st=lt.needsUpdate,et=lt.type;X(),Dt.autoReset=P,lt.enabled=Y,lt.autoUpdate=it,lt.needsUpdate=st,lt.type=et}function rt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function at(P){let Y=P.target;Y.removeEventListener("dispose",at),vt(Y)}function vt(P){St(P),Lt.remove(P)}function St(P){let Y=Lt.get(P).programs;Y!==void 0&&(Y.forEach(function(it){K.releaseProgram(it)}),P.isShaderMaterial&&K.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,it,st,et,Nt){Y===null&&(Y=Ot);let Yt=et.isMesh&&et.matrixWorld.determinant()<0,se=s0(P,Y,it,st,et);ot.setMaterial(st,Yt);let ce=it.index,be=1;if(st.wireframe===!0){if(ce=ht.getWireframeAttribute(it),ce===void 0)return;be=2}let ue=it.drawRange,ge=it.attributes.position,yn=ue.start*be,mi=(ue.start+ue.count)*be;Nt!==null&&(yn=Math.max(yn,Nt.start*be),mi=Math.min(mi,(Nt.start+Nt.count)*be)),ce!==null?(yn=Math.max(yn,0),mi=Math.min(mi,ce.count)):ge!=null&&(yn=Math.max(yn,0),mi=Math.min(mi,ge.count));let Cn=mi-yn;if(Cn<0||Cn===1/0)return;ae.setup(et,st,se,it,ce);let Zi,cn=Zt;if(ce!==null&&(Zi=pt.get(ce),cn=qt,cn.setIndex(Zi)),et.isMesh)st.wireframe===!0?(ot.setLineWidth(st.wireframeLinewidth*jt()),cn.setMode(H.LINES)):cn.setMode(H.TRIANGLES);else if(et.isLine){let Se=st.linewidth;Se===void 0&&(Se=1),ot.setLineWidth(Se*jt()),et.isLineSegments?cn.setMode(H.LINES):et.isLineLoop?cn.setMode(H.LINE_LOOP):cn.setMode(H.LINE_STRIP)}else et.isPoints?cn.setMode(H.POINTS):et.isSprite&&cn.setMode(H.TRIANGLES);if(et.isBatchedMesh)cn.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else if(et.isInstancedMesh)cn.renderInstances(yn,Cn,et.count);else if(it.isInstancedBufferGeometry){let Se=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,$c=Math.min(it.instanceCount,Se);cn.renderInstances(yn,Cn,$c)}else cn.render(yn,Cn)};function Bt(P,Y,it){P.transparent===!0&&P.side===de&&P.forceSinglePass===!1?(P.side=Jn,P.needsUpdate=!0,ra(P,Y,it),P.side=As,P.needsUpdate=!0,ra(P,Y,it),P.side=de):ra(P,Y,it)}this.compile=function(P,Y,it=null){it===null&&(it=P),p=Ut.get(it),p.init(),x.push(p),it.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),P!==it&&P.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),p.setupLights(_._useLegacyLights);let st=new Set;return P.traverse(function(et){let Nt=et.material;if(Nt)if(Array.isArray(Nt))for(let Yt=0;Yt<Nt.length;Yt++){let se=Nt[Yt];Bt(se,it,et),st.add(se)}else Bt(Nt,it,et),st.add(Nt)}),x.pop(),p=null,st},this.compileAsync=function(P,Y,it=null){let st=this.compile(P,Y,it);return new Promise(et=>{function Nt(){if(st.forEach(function(Yt){Lt.get(Yt).currentProgram.isReady()&&st.delete(Yt)}),st.size===0){et(P);return}setTimeout(Nt,10)}tt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Gt=null;function Me(P){Gt&&Gt(P)}function Ce(){Qe.stop()}function he(){Qe.start()}let Qe=new Ld;Qe.setAnimationLoop(Me),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(P){Gt=P,J.setAnimationLoop(P),P===null?Qe.stop():Qe.start()},J.addEventListener("sessionstart",Ce),J.addEventListener("sessionend",he),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(Y),Y=J.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,Y,A),p=Ut.get(P,x.length),p.init(),x.push(p),Mt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z.setFromProjectionMatrix(Mt),yt=this.localClippingEnabled,nt=Vt.init(this.clippingPlanes,yt),y=Tt.get(P,m.length),y.init(),m.push(y),ai(P,Y,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort($,F),this.info.render.frame++,nt===!0&&Vt.beginShadows();let it=p.state.shadowsArray;if(lt.render(it,P,Y),nt===!0&&Vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),fe.render(y,P),p.setupLights(_._useLegacyLights),Y.isArrayCamera){let st=Y.cameras;for(let et=0,Nt=st.length;et<Nt;et++){let Yt=st[et];Ws(y,P,Yt,Yt.viewport)}}else Ws(y,P,Y);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(_,P,Y),ae.resetDefaultState(),I=-1,v=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function ai(P,Y,it,st){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)it=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){st&&Jt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Mt);let Yt=ft.update(P),se=P.material;se.visible&&y.push(P,Yt,se,it,Jt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){let Yt=ft.update(P),se=P.material;if(st&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Jt.copy(P.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),Jt.copy(Yt.boundingSphere.center)),Jt.applyMatrix4(P.matrixWorld).applyMatrix4(Mt)),Array.isArray(se)){let ce=Yt.groups;for(let be=0,ue=ce.length;be<ue;be++){let ge=ce[be],yn=se[ge.materialIndex];yn&&yn.visible&&y.push(P,Yt,yn,it,Jt.z,ge)}}else se.visible&&y.push(P,Yt,se,it,Jt.z,null)}}let Nt=P.children;for(let Yt=0,se=Nt.length;Yt<se;Yt++)ai(Nt[Yt],Y,it,st)}function Ws(P,Y,it,st){let et=P.opaque,Nt=P.transmissive,Yt=P.transparent;p.setupLightsView(it),nt===!0&&Vt.setGlobalState(_.clippingPlanes,it),Nt.length>0&&i0(et,Nt,Y,it),st&&ot.viewport(b.copy(st)),et.length>0&&sa(et,Y,it),Nt.length>0&&sa(Nt,Y,it),Yt.length>0&&sa(Yt,Y,it),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function i0(P,Y,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;let Nt=Et.isWebGL2;Rt===null&&(Rt=new ss(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?Lo:Ss,minFilter:Po,samples:Nt?4:0})),_.getDrawingBufferSize(zt),Nt?Rt.setSize(zt.x,zt.y):Rt.setSize(Ya(zt.x),Ya(zt.y));let Yt=_.getRenderTarget();_.setRenderTarget(Rt),_.getClearColor(q),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear();let se=_.toneMapping;_.toneMapping=ws,sa(P,it,st),C.updateMultisampleRenderTarget(Rt),C.updateRenderTargetMipmap(Rt);let ce=!1;for(let be=0,ue=Y.length;be<ue;be++){let ge=Y[be],yn=ge.object,mi=ge.geometry,Cn=ge.material,Zi=ge.group;if(Cn.side===de&&yn.layers.test(st.layers)){let cn=Cn.side;Cn.side=Jn,Cn.needsUpdate=!0,Sh(yn,it,st,mi,Cn,Zi),Cn.side=cn,Cn.needsUpdate=!0,ce=!0}}ce===!0&&(C.updateMultisampleRenderTarget(Rt),C.updateRenderTargetMipmap(Rt)),_.setRenderTarget(Yt),_.setClearColor(q,R),_.toneMapping=se}function sa(P,Y,it){let st=Y.isScene===!0?Y.overrideMaterial:null;for(let et=0,Nt=P.length;et<Nt;et++){let Yt=P[et],se=Yt.object,ce=Yt.geometry,be=st===null?Yt.material:st,ue=Yt.group;se.layers.test(it.layers)&&Sh(se,Y,it,ce,be,ue)}}function Sh(P,Y,it,st,et,Nt){P.onBeforeRender(_,Y,it,st,et,Nt),P.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),et.onBeforeRender(_,Y,it,st,P,Nt),et.transparent===!0&&et.side===de&&et.forceSinglePass===!1?(et.side=Jn,et.needsUpdate=!0,_.renderBufferDirect(it,Y,st,et,P,Nt),et.side=As,et.needsUpdate=!0,_.renderBufferDirect(it,Y,st,et,P,Nt),et.side=de):_.renderBufferDirect(it,Y,st,et,P,Nt),P.onAfterRender(_,Y,it,st,et,Nt)}function ra(P,Y,it){Y.isScene!==!0&&(Y=Ot);let st=Lt.get(P),et=p.state.lights,Nt=p.state.shadowsArray,Yt=et.state.version,se=K.getParameters(P,et.state,Nt,Y,it),ce=K.getProgramCacheKey(se),be=st.programs;st.environment=P.isMeshStandardMaterial?Y.environment:null,st.fog=Y.fog,st.envMap=(P.isMeshStandardMaterial?W:T).get(P.envMap||st.environment),be===void 0&&(P.addEventListener("dispose",at),be=new Map,st.programs=be);let ue=be.get(ce);if(ue!==void 0){if(st.currentProgram===ue&&st.lightsStateVersion===Yt)return Ah(P,se),ue}else se.uniforms=K.getUniforms(P),P.onBuild(it,se,_),P.onBeforeCompile(se,_),ue=K.acquireProgram(se,ce),be.set(ce,ue),st.uniforms=se.uniforms;let ge=st.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ge.clippingPlanes=Vt.uniform),Ah(P,se),st.needsLights=o0(P),st.lightsStateVersion=Yt,st.needsLights&&(ge.ambientLightColor.value=et.state.ambient,ge.lightProbe.value=et.state.probe,ge.directionalLights.value=et.state.directional,ge.directionalLightShadows.value=et.state.directionalShadow,ge.spotLights.value=et.state.spot,ge.spotLightShadows.value=et.state.spotShadow,ge.rectAreaLights.value=et.state.rectArea,ge.ltc_1.value=et.state.rectAreaLTC1,ge.ltc_2.value=et.state.rectAreaLTC2,ge.pointLights.value=et.state.point,ge.pointLightShadows.value=et.state.pointShadow,ge.hemisphereLights.value=et.state.hemi,ge.directionalShadowMap.value=et.state.directionalShadowMap,ge.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ge.spotShadowMap.value=et.state.spotShadowMap,ge.spotLightMatrix.value=et.state.spotLightMatrix,ge.spotLightMap.value=et.state.spotLightMap,ge.pointShadowMap.value=et.state.pointShadowMap,ge.pointShadowMatrix.value=et.state.pointShadowMatrix),st.currentProgram=ue,st.uniformsList=null,ue}function Rh(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=qr.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Ah(P,Y){let it=Lt.get(P);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function s0(P,Y,it,st,et){Y.isScene!==!0&&(Y=Ot),C.resetTextureUnits();let Nt=Y.fog,Yt=st.isMeshStandardMaterial?Y.environment:null,se=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:is,ce=(st.isMeshStandardMaterial?W:T).get(st.envMap||Yt),be=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ue=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ge=!!it.morphAttributes.position,yn=!!it.morphAttributes.normal,mi=!!it.morphAttributes.color,Cn=ws;st.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Cn=_.toneMapping);let Zi=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,cn=Zi!==void 0?Zi.length:0,Se=Lt.get(st),$c=p.state.lights;if(nt===!0&&(yt===!0||P!==v)){let bi=P===v&&st.id===I;Vt.setState(st,P,bi)}let dn=!1;st.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==$c.state.version||Se.outputColorSpace!==se||et.isBatchedMesh&&Se.batching===!1||!et.isBatchedMesh&&Se.batching===!0||et.isInstancedMesh&&Se.instancing===!1||!et.isInstancedMesh&&Se.instancing===!0||et.isSkinnedMesh&&Se.skinning===!1||!et.isSkinnedMesh&&Se.skinning===!0||et.isInstancedMesh&&Se.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Se.instancingColor===!1&&et.instanceColor!==null||Se.envMap!==ce||st.fog===!0&&Se.fog!==Nt||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Vt.numPlanes||Se.numIntersection!==Vt.numIntersection)||Se.vertexAlphas!==be||Se.vertexTangents!==ue||Se.morphTargets!==ge||Se.morphNormals!==yn||Se.morphColors!==mi||Se.toneMapping!==Cn||Et.isWebGL2===!0&&Se.morphTargetsCount!==cn)&&(dn=!0):(dn=!0,Se.__version=st.version);let Xs=Se.currentProgram;dn===!0&&(Xs=ra(st,Y,et));let Ch=!1,po=!1,Kc=!1,qn=Xs.getUniforms(),qs=Se.uniforms;if(ot.useProgram(Xs.program)&&(Ch=!0,po=!0,Kc=!0),st.id!==I&&(I=st.id,po=!0),Ch||v!==P){qn.setValue(H,"projectionMatrix",P.projectionMatrix),qn.setValue(H,"viewMatrix",P.matrixWorldInverse);let bi=qn.map.cameraPosition;bi!==void 0&&bi.setValue(H,Jt.setFromMatrixPosition(P.matrixWorld)),Et.logarithmicDepthBuffer&&qn.setValue(H,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&qn.setValue(H,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,po=!0,Kc=!0)}if(et.isSkinnedMesh){qn.setOptional(H,et,"bindMatrix"),qn.setOptional(H,et,"bindMatrixInverse");let bi=et.skeleton;bi&&(Et.floatVertexTextures?(bi.boneTexture===null&&bi.computeBoneTexture(),qn.setValue(H,"boneTexture",bi.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}et.isBatchedMesh&&(qn.setOptional(H,et,"batchingTexture"),qn.setValue(H,"batchingTexture",et._matricesTexture,C));let Qc=it.morphAttributes;if((Qc.position!==void 0||Qc.normal!==void 0||Qc.color!==void 0&&Et.isWebGL2===!0)&&Qt.update(et,it,Xs),(po||Se.receiveShadow!==et.receiveShadow)&&(Se.receiveShadow=et.receiveShadow,qn.setValue(H,"receiveShadow",et.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(qs.envMap.value=ce,qs.flipEnvMap.value=ce.isCubeTexture&&ce.isRenderTargetTexture===!1?-1:1),po&&(qn.setValue(H,"toneMappingExposure",_.toneMappingExposure),Se.needsLights&&r0(qs,Kc),Nt&&st.fog===!0&&dt.refreshFogUniforms(qs,Nt),dt.refreshMaterialUniforms(qs,st,k,B,Rt),qr.upload(H,Rh(Se),qs,C)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(qr.upload(H,Rh(Se),qs,C),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&qn.setValue(H,"center",et.center),qn.setValue(H,"modelViewMatrix",et.modelViewMatrix),qn.setValue(H,"normalMatrix",et.normalMatrix),qn.setValue(H,"modelMatrix",et.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let bi=st.uniformsGroups;for(let jc=0,a0=bi.length;jc<a0;jc++)if(Et.isWebGL2){let Ph=bi[jc];De.update(Ph,Xs),De.bind(Ph,Xs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xs}function r0(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function o0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,Y,it){Lt.get(P.texture).__webglTexture=Y,Lt.get(P.depthTexture).__webglTexture=it;let st=Lt.get(P);st.__hasExternalTextures=!0,st.__hasExternalTextures&&(st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,Y){let it=Lt.get(P);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,it=0){A=P,w=Y,M=it;let st=!0,et=null,Nt=!1,Yt=!1;if(P){let ce=Lt.get(P);ce.__useDefaultFramebuffer!==void 0?(ot.bindFramebuffer(H.FRAMEBUFFER,null),st=!1):ce.__webglFramebuffer===void 0?C.setupRenderTarget(P):ce.__hasExternalTextures&&C.rebindTextures(P,Lt.get(P.texture).__webglTexture,Lt.get(P.depthTexture).__webglTexture);let be=P.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Yt=!0);let ue=Lt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ue[Y])?et=ue[Y][it]:et=ue[Y],Nt=!0):Et.isWebGL2&&P.samples>0&&C.useMultisampledRTT(P)===!1?et=Lt.get(P).__webglMultisampledFramebuffer:Array.isArray(ue)?et=ue[it]:et=ue,b.copy(P.viewport),U.copy(P.scissor),V=P.scissorTest}else b.copy(G).multiplyScalar(k).floor(),U.copy(j).multiplyScalar(k).floor(),V=ut;if(ot.bindFramebuffer(H.FRAMEBUFFER,et)&&Et.drawBuffers&&st&&ot.drawBuffers(P,et),ot.viewport(b),ot.scissor(U),ot.setScissorTest(V),Nt){let ce=Lt.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce.__webglTexture,it)}else if(Yt){let ce=Lt.get(P.texture),be=Y||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,ce.__webglTexture,it||0,be)}I=-1},this.readRenderTargetPixels=function(P,Y,it,st,et,Nt,Yt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Yt!==void 0&&(se=se[Yt]),se){ot.bindFramebuffer(H.FRAMEBUFFER,se);try{let ce=P.texture,be=ce.format,ue=ce.type;if(be!==Hi&&Ft.convert(be)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ge=ue===Lo&&(tt.has("EXT_color_buffer_half_float")||Et.isWebGL2&&tt.has("EXT_color_buffer_float"));if(ue!==Ss&&Ft.convert(ue)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ue===Ms&&(Et.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-st&&it>=0&&it<=P.height-et&&H.readPixels(Y,it,st,et,Ft.convert(be),Ft.convert(ue),Nt)}finally{let ce=A!==null?Lt.get(A).__webglFramebuffer:null;ot.bindFramebuffer(H.FRAMEBUFFER,ce)}}},this.copyFramebufferToTexture=function(P,Y,it=0){let st=Math.pow(2,-it),et=Math.floor(Y.image.width*st),Nt=Math.floor(Y.image.height*st);C.setTexture2D(Y,0),H.copyTexSubImage2D(H.TEXTURE_2D,it,0,0,P.x,P.y,et,Nt),ot.unbindTexture()},this.copyTextureToTexture=function(P,Y,it,st=0){let et=Y.image.width,Nt=Y.image.height,Yt=Ft.convert(it.format),se=Ft.convert(it.type);C.setTexture2D(it,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,it.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,it.unpackAlignment),Y.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,st,P.x,P.y,et,Nt,Yt,se,Y.image.data):Y.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,st,P.x,P.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Yt,Y.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,st,P.x,P.y,Yt,se,Y.image),st===0&&it.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),ot.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,it,st,et=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Nt=P.max.x-P.min.x+1,Yt=P.max.y-P.min.y+1,se=P.max.z-P.min.z+1,ce=Ft.convert(st.format),be=Ft.convert(st.type),ue;if(st.isData3DTexture)C.setTexture3D(st,0),ue=H.TEXTURE_3D;else if(st.isDataArrayTexture||st.isCompressedArrayTexture)C.setTexture2DArray(st,0),ue=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,st.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,st.unpackAlignment);let ge=H.getParameter(H.UNPACK_ROW_LENGTH),yn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),mi=H.getParameter(H.UNPACK_SKIP_PIXELS),Cn=H.getParameter(H.UNPACK_SKIP_ROWS),Zi=H.getParameter(H.UNPACK_SKIP_IMAGES),cn=it.isCompressedTexture?it.mipmaps[et]:it.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,cn.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,cn.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,P.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,P.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,P.min.z),it.isDataTexture||it.isData3DTexture?H.texSubImage3D(ue,et,Y.x,Y.y,Y.z,Nt,Yt,se,ce,be,cn.data):it.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(ue,et,Y.x,Y.y,Y.z,Nt,Yt,se,ce,cn.data)):H.texSubImage3D(ue,et,Y.x,Y.y,Y.z,Nt,Yt,se,ce,be,cn),H.pixelStorei(H.UNPACK_ROW_LENGTH,ge),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,yn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,mi),H.pixelStorei(H.UNPACK_SKIP_ROWS,Cn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Zi),et===0&&st.generateMipmaps&&H.generateMipmap(ue),ot.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),ot.unbindTexture()},this.resetState=function(){w=0,M=0,A=null,ot.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Cf?"display-p3":"srgb",e.unpackColorSpace=qe.workingColorSpace===bc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rn?nr:wd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===nr?rn:is}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},rf=class extends zo{};rf.prototype.isWebGL1Renderer=!0;var sc=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},of=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qn=new S,rc=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Vi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ir=class extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ur,xo=new S,Nr=new S,zr=new S,Fr=new mt,Eo=new mt,zd=new Ge,Aa=new S,vo=new S,Ca=new S,Qu=new mt,Cl=new mt,ju=new mt,Kr=class extends Sn{constructor(t=new ir){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new of(e,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new rc(i,3,0,!1)),Ur.setAttribute("uv",new rc(i,2,3,!1))}this.geometry=Ur,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),zd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-zr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Pa(Aa.set(-.5,-.5,0),zr,o,Nr,s,r),Pa(vo.set(.5,-.5,0),zr,o,Nr,s,r),Pa(Ca.set(.5,.5,0),zr,o,Nr,s,r),Qu.set(0,0),Cl.set(1,0),ju.set(1,1);let a=t.ray.intersectTriangle(Aa,vo,Ca,!1,xo);if(a===null&&(Pa(vo.set(-.5,.5,0),zr,o,Nr,s,r),Cl.set(0,1),a=t.ray.intersectTriangle(Aa,Ca,vo,!1,xo),a===null))return;let c=t.ray.origin.distanceTo(xo);c<t.near||c>t.far||e.push({distance:c,point:xo.clone(),uv:bs.getInterpolation(xo,Aa,vo,Ca,Qu,Cl,ju,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Pa(n,t,e,i,s,r){Fr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Eo.x=r*Fr.x-s*Fr.y,Eo.y=s*Fr.x+r*Fr.y):Eo.copy(Fr),n.copy(t),n.x+=Eo.x,n.y+=Eo.y,n.applyMatrix4(zd)}var oc=class extends _n{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new Ge,td=new Ge,La=[],ed=new Ui,u_=new Ge,Mo=new _t,bo=new Ps,Ls=class extends _t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oc(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,u_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),ed.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),bo.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),td.multiplyMatrices(i,Or),Mo.matrixWorld=td,Mo.raycast(t,La);for(let o=0,a=La.length;o<a;o++){let c=La[o];c.instanceId=r,c.object=this,e.push(c)}La.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oc(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Hn=class extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nd=new S,id=new S,sd=new Ge,Pl=new Ho,Ia=new Ps,ci=class extends Sn{constructor(t=new pe,e=new Hn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)nd.fromBufferAttribute(e,s-1),id.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=nd.distanceTo(id);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;sd.copy(s).invert(),Pl.copy(t.ray).applyMatrix4(sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new S,f=new S,h=new S,d=new S,u=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let _=m,E=x-1;_<E;_+=u){let w=g.getX(_),M=g.getX(_+1);if(l.fromBufferAttribute(p,w),f.fromBufferAttribute(p,M),Pl.distanceSqToSegment(l,f,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let I=t.ray.origin.distanceTo(d);I<t.near||I>t.far||e.push({distance:I,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let _=m,E=x-1;_<E;_+=u){if(l.fromBufferAttribute(p,_),f.fromBufferAttribute(p,_+1),Pl.distanceSqToSegment(l,f,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(d);M<t.near||M>t.far||e.push({distance:M,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},rd=new S,od=new S,rs=class extends ci{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)rd.fromBufferAttribute(e,s),od.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rd.distanceTo(od);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Is=class extends _i{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],d=i[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new mt:new S);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new S,s=[],r=[],o=[],a=new S,c=new Ge;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new S)}r[0]=new S,o[0]=new S;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ln(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ln(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fo=class extends Ri{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*f-u*h+this.aX,l=d*h+u*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},af=class extends Fo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let d=(o-r)/l-(a-r)/(l+f)+(a-o)/f,u=(a-o)/f-(c-o)/(f+h)+(c-a)/h;d*=f,u*=f,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Da=new S,Ll=new If,Il=new If,Dl=new If,ke=class extends Ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new S){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Da.subVectors(s[0],s[1]).add(s[0]),l=Da);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Da.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Da),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),u),y=Math.pow(h.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(f),u);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),Ll.initNonuniformCatmullRom(l.x,h.x,d.x,f.x,g,y,p),Il.initNonuniformCatmullRom(l.y,h.y,d.y,f.y,g,y,p),Dl.initNonuniformCatmullRom(l.z,h.z,d.z,f.z,g,y,p)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(l.x,h.x,d.x,f.x,this.tension),Il.initCatmullRom(l.y,h.y,d.y,f.y,this.tension),Dl.initCatmullRom(l.z,h.z,d.z,f.z,this.tension));return i.set(Ll.calc(c),Il.calc(c),Dl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new S().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ad(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function d_(n,t){let e=1-n;return e*e*t}function p_(n,t){return 2*(1-n)*n*t}function m_(n,t){return n*n*t}function Ro(n,t,e,i){return d_(n,t)+p_(n,e)+m_(n,i)}function g_(n,t){let e=1-n;return e*e*e*t}function y_(n,t){let e=1-n;return 3*e*e*n*t}function __(n,t){return 3*(1-n)*n*n*t}function x_(n,t){return n*n*n*t}function Ao(n,t,e,i,s){return g_(n,t)+y_(n,e)+__(n,i)+x_(n,s)}var ac=class extends Ri{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cf=class extends Ri{constructor(t=new S,e=new S,i=new S,s=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new S){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y),Ao(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cc=class extends Ri{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lf=class extends Ri{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends Ri{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends Ri{constructor(t=new S,e=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new S){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y),Ro(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(ad(a,c.x,l.x,f.x,h.x),ad(a,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:af,CatmullRomCurve3:ke,CubicBezierCurve:ac,CubicBezierCurve3:cf,EllipseCurve:Fo,LineCurve:cc,LineCurve3:lf,QuadraticBezierCurve:lc,QuadraticBezierCurve3:fc,SplineCurve:hc}),ff=class extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new uc[s.type]().fromJSON(s))}return this}},Oo=class extends ff{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new cc(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new lc(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ac(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new hc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Fo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},sr=class n extends pe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ln(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,h=new S,d=new mt,u=new S,g=new S,y=new S,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,y.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),c.push(u.x,u.y,u.z),y.copy(g)}for(let x=0;x<=e;x++){let _=i+x*f*s,E=Math.sin(_),w=Math.cos(_);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*E,h.y=t[M].y,h.z=t[M].x*w,o.push(h.x,h.y,h.z),d.x=x/e,d.y=M/(t.length-1),a.push(d.x,d.y);let A=c[3*M+0]*E,I=c[3*M+1],v=c[3*M+0]*w;l.push(A,I,v)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let E=_+x*t.length,w=E,M=E+t.length,A=E+t.length+1,I=E+1;r.push(w,M,I),r.push(A,I,M)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},li=class n extends sr{constructor(t=1,e=1,i=4,s=8){let r=new Oo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Fi=class n extends pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new S,f=new mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=i+h/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wt=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],u=[],g=0,y=[],p=i/2,m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(u,2));function x(){let E=new S,w=new S,M=0,A=(e-t)/i;for(let I=0;I<=r;I++){let v=[],b=I/r,U=b*(e-t)+t;for(let V=0;V<=s;V++){let q=V/s,R=q*c+a,D=Math.sin(R),B=Math.cos(R);w.x=U*D,w.y=-b*i+p,w.z=U*B,h.push(w.x,w.y,w.z),E.set(D,A,B).normalize(),d.push(E.x,E.y,E.z),u.push(q,1-b),v.push(g++)}y.push(v)}for(let I=0;I<s;I++)for(let v=0;v<r;v++){let b=y[v][I],U=y[v+1][I],V=y[v+1][I+1],q=y[v][I+1];f.push(b,U,q),f.push(U,V,q),M+=6}l.addGroup(m,M,0),m+=M}function _(E){let w=g,M=new mt,A=new S,I=0,v=E===!0?t:e,b=E===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,p*b,0),d.push(0,b,0),u.push(.5,.5),g++;let U=g;for(let V=0;V<=s;V++){let R=V/s*c+a,D=Math.cos(R),B=Math.sin(R);A.x=v*B,A.y=p*b,A.z=v*D,h.push(A.x,A.y,A.z),d.push(0,b,0),M.x=D*.5+.5,M.y=B*.5*b+.5,u.push(M.x,M.y),g++}for(let V=0;V<s;V++){let q=w+V,R=U+V;E===!0?f.push(R,R+1,q):f.push(R+1,R,q),I+=3}l.addGroup(m,I,E===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ue=class n extends wt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new S,E=new S,w=new S;for(let M=0;M<e.length;M+=3)u(e[M+0],_),u(e[M+1],E),u(e[M+2],w),c(_,E,w,x)}function c(x,_,E,w){let M=w+1,A=[];for(let I=0;I<=M;I++){A[I]=[];let v=x.clone().lerp(E,I/M),b=_.clone().lerp(E,I/M),U=M-I;for(let V=0;V<=U;V++)V===0&&I===M?A[I][V]=v:A[I][V]=v.clone().lerp(b,V/U)}for(let I=0;I<M;I++)for(let v=0;v<2*(M-I)-1;v++){let b=Math.floor(v/2);v%2===0?(d(A[I][b+1]),d(A[I+1][b]),d(A[I][b])):(d(A[I][b+1]),d(A[I+1][b+1]),d(A[I+1][b]))}}function l(x){let _=new S;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(x),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function f(){let x=new S;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let E=p(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(E,1-w)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){let _=o[x+0],E=o[x+2],w=o[x+4],M=Math.max(_,E,w),A=Math.min(_,E,w);M>.9&&A<.1&&(_<.2&&(o[x+0]+=1),E<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,_){let E=x*3;_.x=t[E+0],_.y=t[E+1],_.z=t[E+2]}function g(){let x=new S,_=new S,E=new S,w=new S,M=new mt,A=new mt,I=new mt;for(let v=0,b=0;v<r.length;v+=9,b+=6){x.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),E.set(r[v+6],r[v+7],r[v+8]),M.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),w.copy(x).add(_).add(E).divideScalar(3);let U=p(w);y(M,b+0,x,U),y(A,b+2,_,U),y(I,b+4,E,U)}}function y(x,_,E,w){w<0&&x.x===1&&(o[_]=x.x-1),E.x===0&&E.z===0&&(o[_]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},pc=class n extends dc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ha=new S,Ua=new S,Hl=new S,Na=new bs,Qr=class extends pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Wr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],f=["a","b","c"],h=new Array(3),d={},u=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:p,c:m}=Na;if(y.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Na.getNormal(Hl),h[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,h[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){let _=(x+1)%3,E=h[x],w=h[_],M=Na[f[x]],A=Na[f[_]],I=`${E}_${w}`,v=`${w}_${E}`;v in d&&d[v]?(Hl.dot(d[v].normal)<=r&&(u.push(M.x,M.y,M.z),u.push(A.x,A.y,A.z)),d[v]=null):I in d||(d[I]={index0:l[x],index1:l[_],normal:Hl.clone()})}}for(let g in d)if(d[g]){let{index0:y,index1:p}=d[g];Ha.fromBufferAttribute(a,y),Ua.fromBufferAttribute(a,p),u.push(Ha.x,Ha.y,Ha.z),u.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new te(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},me=class extends Oo{constructor(t){super(t),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Oo().fromJSON(s))}return this}},E_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Fd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,h,d,u;if(i&&(r=w_(n,t,r,e)),n.length>80*e){a=l=n[0],c=f=n[1];for(let g=e;g<s;g+=e)h=n[g],d=n[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>f&&(f=d);u=Math.max(l-a,f-c),u=u!==0?32767/u:0}return Bo(r,o,e,a,c,u,0),o}};function Fd(n,t,e,i,s){let r,o;if(s===N_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=cd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=cd(r,n[r],n[r+1],o);return o&&wc(o,o.next)&&(ko(o),o=o.next),o}function rr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wc(e,e.next)||ln(e.prev,e,e.next)===0)){if(ko(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Bo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&P_(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?M_(n,i,s,r):v_(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),ko(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=b_(rr(n),t,e),Bo(n,t,e,i,s,r,2)):o===2&&T_(n,t,e,i,s,r):Bo(rr(n),t,e,i,s,r,1);break}}}function v_(n){let t=n.prev,e=n,i=n.next;if(ln(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=d&&g.y>=h&&g.y<=u&&kr(s,a,r,c,o,l,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function M_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ln(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,g=f<h?f<d?f:d:h<d?h:d,y=a>c?a>l?a:l:c>l?c:l,p=f>h?f>d?f:d:h>d?h:d,m=hf(u,g,t,e,i),x=hf(y,p,t,e,i),_=n.prevZ,E=n.nextZ;for(;_&&_.z>=m&&E&&E.z<=x;){if(_.x>=u&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&kr(a,f,c,h,l,d,_.x,_.y)&&ln(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=u&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&kr(a,f,c,h,l,d,E.x,E.y)&&ln(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=m;){if(_.x>=u&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&kr(a,f,c,h,l,d,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=x;){if(E.x>=u&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&kr(a,f,c,h,l,d,E.x,E.y)&&ln(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function b_(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!wc(s,r)&&Od(s,i,i.next,r)&&Go(s,r)&&Go(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ko(i),ko(i.next),i=n=r),i=i.next}while(i!==n);return rr(i)}function T_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D_(o,a)){let c=Bd(o,a);o=rr(o,o.next),c=rr(c,c.next),Bo(o,t,e,i,s,r,0),Bo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function w_(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Fd(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(I_(l));for(s.sort(S_),r=0;r<s.length;r++)e=R_(s[r],e);return e}function S_(n,t){return n.x-t.x}function R_(n,t){let e=A_(n,t);if(!e)return t;let i=Bd(e,n);return rr(i,i.next),rr(e,e.next)}function A_(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&kr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Go(e,n)&&(h<f||h===f&&(e.x>s.x||e.x===s.x&&C_(s,e)))&&(s=e,f=h)),e=e.next;while(e!==a);return s}function C_(n,t){return ln(n.prev,n,t.prev)<0&&ln(t.next,n,n.next)<0}function P_(n,t,e,i){let s=n;do s.z===0&&(s.z=hf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,L_(s)}function L_(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function hf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function I_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function kr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function D_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!H_(n,t)&&(Go(n,t)&&Go(t,n)&&U_(n,t)&&(ln(n.prev,n,t.prev)||ln(n,t.prev,t))||wc(n,t)&&ln(n.prev,n,n.next)>0&&ln(t.prev,t,t.next)>0)}function ln(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wc(n,t){return n.x===t.x&&n.y===t.y}function Od(n,t,e,i){let s=Fa(ln(n,t,e)),r=Fa(ln(n,t,i)),o=Fa(ln(e,i,n)),a=Fa(ln(e,i,t));return!!(s!==r&&o!==a||s===0&&za(n,e,t)||r===0&&za(n,i,t)||o===0&&za(e,n,i)||a===0&&za(e,t,i))}function za(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fa(n){return n>0?1:n<0?-1:0}function H_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Go(n,t){return ln(n.prev,n,n.next)<0?ln(n,t,n.next)>=0&&ln(n,n.prev,t)>=0:ln(n,t,n.prev)<0||ln(n,n.next,t)<0}function U_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bd(n,t){let e=new uf(n.i,n.x,n.y),i=new uf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function cd(n,t,e,i){let s=new uf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ko(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function uf(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function N_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Rs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ld(t),fd(i,t);let o=t.length;e.forEach(ld);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,fd(i,e[c]);let a=E_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ld(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function fd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ye=class n extends pe{constructor(t=new me([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:z_,_,E=!1,w,M,A,I;m&&(_=m.getSpacedPoints(f),E=!0,d=!1,w=m.computeFrenetFrames(f,!1),M=new S,A=new S,I=new S),d||(p=0,u=0,g=0,y=0);let v=a.extractPoints(l),b=v.shape,U=v.holes;if(!Rs.isClockWise(b)){b=b.reverse();for(let H=0,xt=U.length;H<xt;H++){let tt=U[H];Rs.isClockWise(tt)&&(U[H]=tt.reverse())}}let q=Rs.triangulateShape(b,U),R=b;for(let H=0,xt=U.length;H<xt;H++){let tt=U[H];b=b.concat(tt)}function D(H,xt,tt){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(xt,tt)}let B=b.length,k=q.length;function $(H,xt,tt){let Et,ot,Dt,Lt=H.x-xt.x,C=H.y-xt.y,T=tt.x-H.x,W=tt.y-H.y,pt=Lt*Lt+C*C,ht=Lt*W-C*T;if(Math.abs(ht)>Number.EPSILON){let ft=Math.sqrt(pt),K=Math.sqrt(T*T+W*W),dt=xt.x-C/ft,Tt=xt.y+Lt/ft,Ut=tt.x-W/K,Vt=tt.y+T/K,lt=((Ut-dt)*W-(Vt-Tt)*T)/(Lt*W-C*T);Et=dt+Lt*lt-H.x,ot=Tt+C*lt-H.y;let fe=Et*Et+ot*ot;if(fe<=2)return new mt(Et,ot);Dt=Math.sqrt(fe/2)}else{let ft=!1;Lt>Number.EPSILON?T>Number.EPSILON&&(ft=!0):Lt<-Number.EPSILON?T<-Number.EPSILON&&(ft=!0):Math.sign(C)===Math.sign(W)&&(ft=!0),ft?(Et=-C,ot=Lt,Dt=Math.sqrt(pt)):(Et=Lt,ot=C,Dt=Math.sqrt(pt/2))}return new mt(Et/Dt,ot/Dt)}let F=[];for(let H=0,xt=R.length,tt=xt-1,Et=H+1;H<xt;H++,tt++,Et++)tt===xt&&(tt=0),Et===xt&&(Et=0),F[H]=$(R[H],R[tt],R[Et]);let G=[],j,ut=F.concat();for(let H=0,xt=U.length;H<xt;H++){let tt=U[H];j=[];for(let Et=0,ot=tt.length,Dt=ot-1,Lt=Et+1;Et<ot;Et++,Dt++,Lt++)Dt===ot&&(Dt=0),Lt===ot&&(Lt=0),j[Et]=$(tt[Et],tt[Dt],tt[Lt]);G.push(j),ut=ut.concat(j)}for(let H=0;H<p;H++){let xt=H/p,tt=u*Math.cos(xt*Math.PI/2),Et=g*Math.sin(xt*Math.PI/2)+y;for(let ot=0,Dt=R.length;ot<Dt;ot++){let Lt=D(R[ot],F[ot],Et);Mt(Lt.x,Lt.y,-tt)}for(let ot=0,Dt=U.length;ot<Dt;ot++){let Lt=U[ot];j=G[ot];for(let C=0,T=Lt.length;C<T;C++){let W=D(Lt[C],j[C],Et);Mt(W.x,W.y,-tt)}}}let Z=g+y;for(let H=0;H<B;H++){let xt=d?D(b[H],ut[H],Z):b[H];E?(A.copy(w.normals[0]).multiplyScalar(xt.x),M.copy(w.binormals[0]).multiplyScalar(xt.y),I.copy(_[0]).add(A).add(M),Mt(I.x,I.y,I.z)):Mt(xt.x,xt.y,0)}for(let H=1;H<=f;H++)for(let xt=0;xt<B;xt++){let tt=d?D(b[xt],ut[xt],Z):b[xt];E?(A.copy(w.normals[H]).multiplyScalar(tt.x),M.copy(w.binormals[H]).multiplyScalar(tt.y),I.copy(_[H]).add(A).add(M),Mt(I.x,I.y,I.z)):Mt(tt.x,tt.y,h/f*H)}for(let H=p-1;H>=0;H--){let xt=H/p,tt=u*Math.cos(xt*Math.PI/2),Et=g*Math.sin(xt*Math.PI/2)+y;for(let ot=0,Dt=R.length;ot<Dt;ot++){let Lt=D(R[ot],F[ot],Et);Mt(Lt.x,Lt.y,h+tt)}for(let ot=0,Dt=U.length;ot<Dt;ot++){let Lt=U[ot];j=G[ot];for(let C=0,T=Lt.length;C<T;C++){let W=D(Lt[C],j[C],Et);E?Mt(W.x,W.y+_[f-1].y,_[f-1].x+tt):Mt(W.x,W.y,h+tt)}}}nt(),yt();function nt(){let H=s.length/3;if(d){let xt=0,tt=B*xt;for(let Et=0;Et<k;Et++){let ot=q[Et];zt(ot[2]+tt,ot[1]+tt,ot[0]+tt)}xt=f+p*2,tt=B*xt;for(let Et=0;Et<k;Et++){let ot=q[Et];zt(ot[0]+tt,ot[1]+tt,ot[2]+tt)}}else{for(let xt=0;xt<k;xt++){let tt=q[xt];zt(tt[2],tt[1],tt[0])}for(let xt=0;xt<k;xt++){let tt=q[xt];zt(tt[0]+B*f,tt[1]+B*f,tt[2]+B*f)}}i.addGroup(H,s.length/3-H,0)}function yt(){let H=s.length/3,xt=0;Rt(R,xt),xt+=R.length;for(let tt=0,Et=U.length;tt<Et;tt++){let ot=U[tt];Rt(ot,xt),xt+=ot.length}i.addGroup(H,s.length/3-H,1)}function Rt(H,xt){let tt=H.length;for(;--tt>=0;){let Et=tt,ot=tt-1;ot<0&&(ot=H.length-1);for(let Dt=0,Lt=f+p*2;Dt<Lt;Dt++){let C=B*Dt,T=B*(Dt+1),W=xt+Et+C,pt=xt+ot+C,ht=xt+ot+T,ft=xt+Et+T;Jt(W,pt,ht,ft)}}}function Mt(H,xt,tt){c.push(H),c.push(xt),c.push(tt)}function zt(H,xt,tt){Ot(H),Ot(xt),Ot(tt);let Et=s.length/3,ot=x.generateTopUV(i,s,Et-3,Et-2,Et-1);jt(ot[0]),jt(ot[1]),jt(ot[2])}function Jt(H,xt,tt,Et){Ot(H),Ot(xt),Ot(Et),Ot(xt),Ot(tt),Ot(Et);let ot=s.length/3,Dt=x.generateSideWallUV(i,s,ot-6,ot-3,ot-2,ot-1);jt(Dt[0]),jt(Dt[1]),jt(Dt[3]),jt(Dt[1]),jt(Dt[2]),jt(Dt[3])}function Ot(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function jt(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return F_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new uc[s.type]().fromJSON(s)),new n(i,t.options)}},z_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new mt(r,o),new mt(a,c),new mt(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new mt(o,1-c),new mt(l,1-h),new mt(d,1-g),new mt(y,1-m)]:[new mt(a,1-c),new mt(f,1-h),new mt(u,1-g),new mt(p,1-m)]}};function F_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Oi=class n extends dc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var os=class n extends pe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],f=[],h=t,d=(e-t)/s,u=new S,g=new mt;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let m=r+p/i*o;u.x=h*Math.cos(m),u.y=h*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,f.push(g.x,g.y)}h+=d}for(let y=0;y<s;y++){let p=y*(i+1);for(let m=0;m<i;m++){let x=m+p,_=x,E=x+i+1,w=x+i+2,M=x+1;a.push(_,E,M),a.push(E,w,M)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ai=class n extends pe{constructor(t=new me([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function l(f){let h=s.length/3,d=f.extractPoints(e),u=d.shape,g=d.holes;Rs.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Rs.isClockWise(x)===!0&&(g[p]=x.reverse())}let y=Rs.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];u=u.concat(x)}for(let p=0,m=u.length;p<m;p++){let x=u[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=y.length;p<m;p++){let x=y[p],_=x[0]+h,E=x[1]+h,w=x[2]+h;i.push(_,E,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function O_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var on=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new S,d=new S,u=[],g=[],y=[],p=[];for(let m=0;m<=i;m++){let x=[],_=m/i,E=0;m===0&&o===0?E=.5/e:m===i&&c===Math.PI&&(E=-.5/e);for(let w=0;w<=e;w++){let M=w/e;h.x=-t*Math.cos(s+M*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+M*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),p.push(M+E,1-_),x.push(l++)}f.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let _=f[m][x+1],E=f[m][x],w=f[m+1][x],M=f[m+1][x+1];(m!==0||o>0)&&u.push(_,E,M),(m!==i-1||c<Math.PI)&&u.push(E,w,M)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Je=class n extends pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new S,h=new S,d=new S;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let y=g/s*r,p=u/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(y),h.y=(t+e*Math.cos(p))*Math.sin(y),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let y=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,m=(s+1)*(u-1)+g,x=(s+1)*u+g;o.push(y,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $e=class n extends pe{constructor(t=new fc(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new S,c=new S,l=new mt,f=new S,h=[],d=[],u=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(u,2));function y(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),x(),m()}function p(_){f=t.getPointAt(_/e,f);let E=o.normals[_],w=o.binormals[_];for(let M=0;M<=s;M++){let A=M/s*Math.PI*2,I=Math.sin(A),v=-Math.cos(A);c.x=v*E.x+I*w.x,c.y=v*E.y+I*w.y,c.z=v*E.z+I*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let E=1;E<=s;E++){let w=(s+1)*(_-1)+(E-1),M=(s+1)*_+(E-1),A=(s+1)*_+E,I=(s+1)*(_-1)+E;g.push(w,M,I),g.push(M,A,I)}}function x(){for(let _=0;_<=e;_++)for(let E=0;E<=s;E++)l.x=_/e,l.y=E/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new uc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var mc=class extends Xi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $t(16777215),this.specular=new $t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Af,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pe=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Af,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Oa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function B_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var jr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},df=class extends jr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=t,a=2*e-i;break;case hu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fu:o=t,c=2*i-e;break;case hu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,_=(-1-u)*p+(1.5+u)*y+.5*g,E=u*p-u*y;for(let w=0;w!==a;++w)r[w]=m*o[f+w]+x*o[l+w]+_*o[c+w]+E*o[h+w];return r}},pf=class extends jr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),h=1-f;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*f;return r}},mf=class extends jr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oa(e,this.TimeBufferType),this.values=Oa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Oa(t.times,Array),values:Oa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new df(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ga:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case ol:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&B_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ol,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,d=h-i,u=h+i;for(let g=0;g!==i;++g){let y=e[h+g];if(y!==e[d+g]||y!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=ka;var or=class extends Bi{};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Ga;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends Bi{};gf.prototype.ValueTypeName="color";var yf=class extends Bi{};yf.prototype.ValueTypeName="number";var _f=class extends jr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vo=class extends Bi{InterpolantFactoryMethodLinear(t){return new _f(this.times,this.values,this.getValueSize(),t)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.DefaultInterpolation=ka;Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Bi{};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Ga;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var xf=class extends Bi{};xf.prototype.ValueTypeName="vector";var hd={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ef=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],g=l[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return g}return null}}},G_=new Ef,Wo=class{constructor(t){this.manager=t!==void 0?t:G_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var vf=class extends Wo{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=hd.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Do("img");function c(){f(),hd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){f(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var gc=class extends Wo{constructor(t){super(t)}load(t,e,i,s){let r=new _i,o=new vf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},yc=class extends Sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},_c=class extends yc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ul=new Ge,ud=new S,dd=new S,Mf=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new In(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),Ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bf=class extends Mf{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends yc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=pd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function pd(){return(typeof performance>"u"?Date:performance).now()}var Df="\\[\\]\\.:\\/",k_=new RegExp("["+Df+"]","g"),Hf="[^"+Df+"]",V_="[^"+Df.replace("\\.","")+"]",W_=/((?:WC+[\/:])*)/.source.replace("WC",Hf),X_=/(WCOD+)?/.source.replace("WCOD",V_),q_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hf),Y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hf),Z_=new RegExp("^"+W_+X_+q_+Y_+"$"),J_=["material","materials","bones","map"],Tf=class{constructor(t,e,i){let s=i||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},sn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k_,"")}static parseTrackName(t){let e=Z_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Tf;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var Ec=class{constructor(t,e,i=0,s=1/0){this.ray=new Ho(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return wf(t,this,i,e),i.sort(md),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)wf(t[s],this,i,e);return i.sort(md),i}};function md(n,t){return n.distance-t.distance}function wf(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)wf(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ni=Math.PI,en=(n,t={})=>new Pe({color:n,...t}),xi=(n,t,e)=>new S(n,t,e);function Gd(){let n=new z,t=new z;n.add(t);let e=en("#f7d0b0",{emissive:"#f7d0b0",emissiveIntensity:.38}),i=en("#eebb98",{emissive:"#eebb98",emissiveIntensity:.12}),s=en("#f3e9d8",{emissive:"#f3e9d8",emissiveIntensity:.2}),r=en("#d9ccb6"),o=en("#fbf5ea",{side:de,emissive:"#fbf5ea",emissiveIntensity:.1}),a=en("#d9a514",{side:de,emissive:"#d9a514",emissiveIntensity:.12}),c=en("#2f3c5e"),l=en("#7a4a35"),f=en("#1d1716"),h=en("#ffffff",{emissive:"#ffffff",emissiveIntensity:.35}),d=en("#4b2c25",{side:de,emissive:"#4b2c25",emissiveIntensity:.18}),u=en("#643c30",{emissive:"#643c30",emissiveIntensity:.12}),g=new mc({color:"#cfd6de",shininess:90}),y=(X,J,O,L=0,rt=0,at=0,vt=1,St=1,Bt=1)=>{let Gt=new _t(J,O);return Gt.position.set(L,rt,at),Gt.scale.set(vt,St,Bt),X.add(Gt),Gt},p=(X,J=0,O=0,L=0)=>{let rt=new z;return rt.position.set(J,O,L),X.add(rt),rt},m=X=>{let J=new me;return X.forEach(([O,L],rt)=>rt?J.lineTo(O,L):J.moveTo(O,L)),J.closePath(),new Ai(J)},x=new on(1,24,16),_=(X,J,O,L=16)=>new wt(X,J,O,L),E=(X,J)=>{let O=0;for(;O<X.length-2&&J>X[O+1][0];)O++;let[L,rt]=[X[O],X[O+1]],at=Math.min(1,Math.max(0,(J-L[0])/(rt[0]-L[0]))),vt=X.length-1,St=Ce=>{let he=X[Math.max(0,Ce-1)],Qe=X[Math.min(vt,Ce+1)];return(Qe[1]-he[1])/(Qe[0]-he[0])},Bt=rt[0]-L[0],Gt=at*at,Me=Gt*at;return L[1]*(2*Me-3*Gt+1)+St(O)*Bt*(Me-2*Gt+at)+rt[1]*(3*Gt-2*Me)+St(O+1)*Bt*(Me-Gt)},w=[[-.3,.29],[-.1,.335],[.08,.315],[.3,.27],[.55,.305],[.74,.35],[.86,.345],[.95,.255],[1.02,.15]],M=[[-.3,.2],[-.1,.235],[.08,.215],[.3,.19],[.55,.235],[.74,.225],[.86,.185],[.95,.145],[1.02,.125]],A=(X,J,O=0)=>{let L=Math.cos(X),rt=Math.sin(X),at=vt=>Math.sign(vt)*Math.pow(Math.abs(vt),.9);return xi((E(w,J)+O)*at(rt),J,(E(M,J)+O)*at(L))},I=(X,J)=>Math.asin(Math.min(1,Math.pow(Math.min(1,Math.abs(X)/E(w,J)),1/.9)))*Math.sign(X),v=(X,J,O)=>{let L=[],rt=[];for(let vt=0;vt<=J;vt++)for(let St=0;St<=X;St++){let Bt=O(St/X,vt/J);L.push(Bt.x,Bt.y,Bt.z)}for(let vt=0;vt<J;vt++)for(let St=0;St<X;St++){let Bt=vt*(X+1)+St,Gt=Bt+X+1;rt.push(Bt,Bt+1,Gt,Gt,Bt+1,Gt+1)}let at=new pe;return at.setAttribute("position",new te(L,3)),at.setIndex(rt),at.computeVertexNormals(),at},b=(X,J,O)=>X+(J-X)*O;for(let X of[-1,1])y(t,_(.158,.105,.56,24),c,X*.15,.42,0),y(t,_(.07,.062,.12),e,X*.15,.12,0),y(t,x,l,X*.155,.06,.07,.095,.062,.19),y(t,_(.05,.045,.09),l,X*.152,.045,-.06);let U=p(t,0,.74,0);y(t,v(40,8,(X,J)=>{let O=b(-.2,.12,J);return A(X*ni*2,O,-.03)}),en("#2f3c5e",{side:de}),0,.74,0),y(t,x,c,0,.56,0,.27,.13,.175),y(U,v(48,30,(X,J)=>A(X*ni*2,b(-.02,1.02,J),-.022)),a),y(U,_(.105,.125,.34,24),e,0,1.12,0);{let X=y(U,new Je(.146,.032,12,36),a,0,.995,.004);X.rotation.x=ni/2-.1,X.scale.set(1.05,.95,1)}let V=-.13,q=.985,R=.27,D=[[V,.12],[-.07,.06],[.05,.022],[R,.012],[.45,.055],[.7,.115],[.86,.135],[q,.125]],B=en("#f3e9d8",{side:de,emissive:"#f3e9d8",emissiveIntensity:.2}),k=en("#e6d9c3",{side:de,emissive:"#e6d9c3",emissiveIntensity:.12}),$=X=>I(E(D,X),X);y(U,v(72,40,(X,J)=>{let O=b(V,q,J),L=$(O);return A(b(L,ni*2-L,X),O,.022+.018*Math.max(0,(.1-O)/.23))}),B);let F=(X,J,O,L=U)=>y(L,new $e(new ke(X),X.length*3,J,8),O);F(Array.from({length:41},(X,J)=>{let O=$(V);return A(b(O,ni*2-O,J/40),V,.034)}),.014,B);for(let X of[-1,1]){F(Array.from({length:21},(O,L)=>{let rt=b(V,.4,L/20);return A(X*$(rt),rt,.024+.016*Math.max(0,(.1-rt)/.23))}),.011,B);let J=(O,L,rt,at,vt=20)=>{let St=(Bt,Gt)=>{let Me=b(O,L,Gt),Ce=E(D,Me)-.006+rt(Gt)*Bt;return A(X*I(Ce,Me),Me+.03*Bt*Gt,at+.016*Math.sin(Bt*ni*.9))};y(U,v(8,vt,(Bt,Gt)=>St(X>0?Bt:1-Bt,Gt)),k),F(Array.from({length:vt+1},(Bt,Gt)=>St(1,Gt/vt)),.007,k)};J(R+.03,.76,O=>.015+.125*Math.pow(O,.8),.036),J(.775,.95,O=>b(.115,.07,O),.04,10),y(U,v(10,3,(O,L)=>{let rt=b(.13,.255,X>0?O:1-O),at=b(.045,.09,L)+.12*(rt-.13);return A(X*I(rt,at),at,.04)}),k)}F(Array.from({length:25},(X,J)=>{let O=b(1.45,ni*2-1.45,J/24);return A(O,.965,.03)}),.034,k);{let X=A(.03,R,.036);y(U,_(.024,.024,.018,20),en("#b08d57"),X.x,X.y,X.z).rotation.x=ni/2}let G=.42,j=.42,ut=[-1,1].map(X=>{let J=p(U,X*.345,.845,0),O=p(J,0,-G,0),L=p(O,0,-j,0);y(J,x,s,0,-.01,0,.122,.13,.122),y(J,_(.12,.098,G,24),s,0,-G/2,0),y(O,x,s,0,0,0,.098,.098,.098),y(O,_(.098,.082,j-.11,24),s,0,-(j-.11)/2,0);{let vt=y(O,new Je(.076,.014,8,24),s,0,-j+.115,0);vt.rotation.x=ni/2}y(O,_(.058,.055,.12),e,0,-j+.06,0),X<0&&(y(O,_(.066,.066,.045),g,0,-j+.075,0),y(O,_(.045,.045,.025),g,0,-j+.075,.068).rotation.x=ni/2);let rt=y(L,x,e,0,-.03,0,.1,.115,.075),at=y(L,new li(.033,.07,4,10),e,-X*.085,-.02,.035);return at.rotation.z=-X*.7,{s:X,sh:J,el:O,ha:L,palm:rt}}),Z=p(ut[0].ha,0,-.1,0);for(let X of[-1,1]){let J=p(Z,X*.035,0,0);J.rotation.z=X*.27,y(J,new li(.034,.17,4,10),e,0,-.1,0)}for(let X of[-1,1])y(Z,x,i,X*.035,.045,.062,.036,.042,.03);Z.visible=!1;let nt=xi(0,-1,0),yt=xi(),Rt=xi(),Mt=xi(),zt=xi(),Jt=new Dn,Ot=new Dn;function jt(X,J,O,L){let rt=ut[X];yt.copy(J).sub(rt.sh.position);let at=Math.min(yt.length(),G+j-.004);yt.setLength(at);let vt=at/2,St=Math.sqrt(Math.max(0,G*G-vt*vt));Rt.copy(yt).normalize(),Mt.copy(O).addScaledVector(Rt,-O.dot(Rt)).normalize(),zt.copy(yt).multiplyScalar(.5).addScaledVector(Mt,St),rt.sh.quaternion.setFromUnitVectors(nt,Mt.copy(zt).normalize()),Jt.copy(rt.sh.quaternion).invert(),Mt.copy(yt).sub(zt).normalize().applyQuaternion(Jt),rt.el.quaternion.setFromUnitVectors(nt,Mt),Ot.copy(rt.sh.quaternion).multiply(rt.el.quaternion).invert(),rt.ha.quaternion.copy(Ot).multiply(L)}let H=p(ut[0].ha,0,-.05,.02);{let X=en("#12a89d"),J=en("#ffffff"),O=en("#24324f"),L=y(H,new li(.05,.17,4,12),O,0,-.02,0);L.rotation.z=.12,y(H,new ye(.32,.13,.15),X,.05,.13,0),y(H,new ye(.05,.17,.19),J,.22,.13,0),y(H,new _e(.15,.1),en("#ff4b4b",{emissive:"#ff4b4b",emissiveIntensity:.9}),.247,.13,0).rotation.y=ni/2,y(H,new ye(.16,.02,.1),en("#ffd34d",{emissive:"#ffd34d",emissiveIntensity:.5}),0,.2,0)}let xt=p(U,0,1.22,.02),tt=.55,Et=X=>Math.sign(X)*Math.pow(Math.abs(X),.86),ot=new on(1,40,30),Dt=ot.attributes.position;for(let X=0;X<Dt.count;X++){let J=Et(Dt.getX(X)),O=Dt.getY(X),L=Et(Dt.getZ(X)),rt=O<0?1-.15*Math.pow(-O,2.3):1;Dt.setXYZ(X,J*.475*rt,O*.57,L*.45*(O<0?1-.05*-O:1))}ot.computeVertexNormals(),y(xt,ot,e,0,tt,0);let Lt=(X,J)=>{let O=(J-tt)/.57,L=O<0?1-.15*Math.pow(-O,2.3):1,rt=Math.sqrt(1-O*O),at=Math.pow(Math.abs(X)/(.475*L),1/.86);return Math.pow(Math.sqrt(Math.max(0,rt*rt-at*at)),.86)*.45*(O<0?1+.05*O:1)},C=(X,J,O,L=xt,rt=.004)=>{let at=new ke(X.map(([Bt,Gt])=>xi(Bt,Gt,Lt(Bt,Gt)+rt))),vt=new $e(at,24,J,8),St=vt.attributes.position;for(let Bt=0;Bt<=24;Bt++){let Gt=Math.pow(Math.sin(ni*(.08+.84*Bt/24)),.6),Me=at.getPoint(Bt/24);for(let Ce=0;Ce<=8;Ce++){let he=Bt*9+Ce;St.setXYZ(he,Me.x+(St.getX(he)-Me.x)*Gt,Me.y+(St.getY(he)-Me.y)*Gt,Me.z+(St.getZ(he)-Me.z)*Gt)}}return vt.computeVertexNormals(),y(L,vt,O)},T=(X,J,O,L,rt)=>{let at=new Ai(X,24),vt=at.attributes.position;for(let St=0;St<vt.count;St++){let Bt=vt.getX(St)+O,Gt=vt.getY(St)+L;vt.setXYZ(St,Bt,Gt,Lt(Bt,Gt)+rt)}return at.computeVertexNormals(),y(xt,at,J)};y(xt,x,i,0,tt-.125,.462,.052,.042,.05),y(xt,x,e,0,tt-.075,.438,.03,.07,.03);let W=tt+.03,pt=[];for(let X of[-1,1]){let J=p(xt,X*.185,W,Lt(X*.185,W)-.012);J.rotation.y=X*.3,y(J,x,h,0,0,0,.082,.053,.026),y(J,x,en("#3a211b"),0,.002,.012,.05,.051,.02),y(J,x,f,0,.002,.022,.03,.032,.013),y(J,x,h,.014,.018,.034,.012,.012,.005),pt.push(J);let O=new ke([xi(-.092,-.006,.012),xi(-.052,.045,.026),xi(0,.06,.03),xi(.052,.045,.026),xi(.092,-.006,.012)].map(rt=>rt));y(J,new $e(O,18,.0125,7),f),y(J,new Ue(.013,.05,6),f,X*.1,0,.01).rotation.z=-X*1,C([[X*.1,W+.13],[X*.19,W+.15],[X*.285,W+.122]],.018,u);let L=new me;L.absellipse(0,0,.07,.045,0,ni*2),T(L,new ee({color:"#ff8f86",transparent:!0,opacity:.36,depthWrite:!1}),X*.265,tt-.145,.006)}let ht=(X,J,O)=>{let L=new me;return L.moveTo(-X,J),L.quadraticCurveTo(0,J-.055,X,J),L.quadraticCurveTo(X*.62,O,0,O),L.quadraticCurveTo(-X*.62,O,-X,J),L};T(ht(.172,0,-.142),en("#d4525a",{emissive:"#d4525a",emissiveIntensity:.25}),0,tt-.205,.01),T(ht(.15,-.01,-.118),en("#7c2530"),0,tt-.205,.014);{let X=new me;X.moveTo(-.142,-.016),X.quadraticCurveTo(0,-.064,.142,-.016),X.quadraticCurveTo(.1,-.082,0,-.086),X.quadraticCurveTo(-.1,-.082,-.142,-.016),T(X,en("#ffffff",{emissive:"#ffffff",emissiveIntensity:.35,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),0,tt-.205,.026)}let ft=72,K=34,dt=tt+.655,Tt=-.2,Ut=.07,Vt=[],lt=[],fe=(X,J,O)=>X+(J-X)*O,Qt=(X,J,O)=>(O=Math.min(1,Math.max(0,(O-X)/(J-X))),O*O*(3-2*O)),Zt=X=>{let J=(X-tt)/.655;return J>0?.575*Math.sqrt(Math.max(0,1-Math.pow(J,2.35))):.575-.035*Qt(0,.45,tt-X)+.13*Qt(.55,.78,tt-X)},qt=X=>{let J=tt+.44-X;return J<=0?0:fe(0,1.12,Math.pow(Math.min(1,J/.36),.55))-.16*Qt(.3,.75,tt-X+.05)},Ft=(X,J)=>{let O=qt(J),L=fe(O,ni*2-O,X),rt=1+.017*Math.sin(L*19+J*5)+.01*Math.sin(L*31-J*9),at=Qt(.1,.6,tt-J),vt=Zt(J)*rt,St=Math.sin(L);return xi(vt*St*(1-.06*at)+(J>tt+.3?Ut*Qt(tt+.3,dt,J):0),J,vt*Math.cos(L)*(Math.cos(L)<0?.97-.2*at:fe(.96,.72,at))-.02)};for(let X=0;X<=K;X++){let J=X/K,O=J<.45?tt+.655*Math.cos(J/.45*ni/2):fe(tt,Tt,(J-.45)/.55);for(let L=0;L<=ft;L++){let rt=L/ft,at=X===K?.035*Math.sin(rt*60):0,vt=Ft(rt,O+at);Vt.push(vt.x,vt.y,vt.z)}}for(let X=0;X<K;X++)for(let J=0;J<ft;J++){let O=X*(ft+1)+J,L=O+ft+1;lt.push(O,L,O+1,L,L+1,O+1)}let ae=new pe;ae.setAttribute("position",new te(Vt,3)),ae.setIndex(lt),ae.computeVertexNormals(),y(xt,ae,d);let De=(X,J,O,L,rt,at=X,vt=0)=>{let St=[];for(let Ce=0;Ce<=8;Ce++){let he=fe(J,O,Ce/8),Qe=Ft(fe(X,at,Ce/8),he);Qe.x*=1+vt,Qe.z*=1+vt,St.push(Qe)}let Bt=new ke(St),Gt=new $e(Bt,36,L,9),Me=Gt.attributes.position;for(let Ce=0;Ce<=36;Ce++){let he=Bt.getPoint(Ce/36),Qe=Math.min(1,.35+Ce/36*4)*(Ce>25?Math.max(.05,(36-Ce)/11):1);for(let ai=0;ai<=9;ai++){let Ws=Ce*10+ai;Me.setXYZ(Ws,he.x+(Me.getX(Ws)-he.x)*Qe,he.y+(Me.getY(Ws)-he.y)*Qe,he.z+(Me.getZ(Ws)-he.z)*Qe)}}Gt.computeVertexNormals(),y(xt,Gt,rt)};for(let X of[0,1]){let J=O=>X?1-O:O;De(J(.004),tt+.43,Tt-.05,.062,d,J(.012),-.015),De(J(.035),tt+.5,Tt-.02,.05,u,J(.05),0),De(J(.09),tt+.52,Tt-.06,.055,d,J(.1),0),De(J(.15),tt+.5,Tt-.03,.045,u,J(.16),0),De(J(.2),tt+.4,Tt-.05,.05,d,J(.22),0)}return n.userData={up:U,head:xt,body:t,eyes:pt,arms:ut,reach:jt,scanner:H,v:Z},n}var Ie=Math.PI,ne={skin:"#f3c9a0",pants:"#3a4660",hairDark:"#2a2a33",hairBrown:"#5a3a2a",clothes:["#2f6fb8","#ef7a32","#2c3e8f","#1f8a99","#e2484d","#7fae3b","#ffffff"],orange:"#ef7a32",green:"#7fae3b",red:"#e2484d",blue:"#2f6fb8",yellow:"#f2c04b",teal:"#2f9e9a",navy:"#3b4f9a",ink:"#2b3550",leaf:["#5fae5a","#4f9e4c","#72bd62"],leafRound:["#4fb848","#7ccf52"],trunk:"#8a6a4a",trunkRound:"#8b5a3c",ground:"#a8d46f",sand:"#e3d5a3",seaA:"#7ea6d2",seaB:"#98b8de",sky:"#cfe6f6",chair:["#2c3e8f","#1f8a99","#ef7a32","#3fb4cf"],wood:"#e0a86c"},kd={};function Nn(n,t){let e=n+(t?JSON.stringify(t):"");return kd[e]||(kd[e]=new Pe({color:n,flatShading:!0,...t||{}}))}var Sc=(n,t=.5)=>Nn(n,{transparent:!0,opacity:t});function an(n,t,e,i,s,r,o=!0){let a=new _t(n,typeof t=="string"?Nn(t):t);return a.position.set(e,i,s),o&&(a.castShadow=!0,a.receiveShadow=!0),r.add(a),a}var gt=(n,t,e,i,s,r,o,a)=>an(new ye(n,t,e),i,s,r+t/2,o,a),fn=(n,t,e,i,s,r,o,a,c=10)=>an(new wt(n,t,e,c),i,s,r+e/2,o,a),En=(n,t,e,i,s,r,o=10,a=8)=>an(new on(n,o,a),t,e,i,s,r),Un=(n,t=0,e=0,i=0,s=0,r=1)=>{let o=new z;return o.position.set(t,e,i),o.rotation.y=s,o.scale.setScalar(r),n&&n.add(o),o},xn=(n,t,e=Math.random)=>n+e()*(t-n);function Hs(n=7){let t=n;return()=>(t=t*16807%2147483647,t/2147483647)}function eo(n,t=256,e=160){let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new Is(i);return s.colorSpace=rn,s.userData.canvas=i,s}var pn=(n,t)=>{let e=n.userData.tick;return n.userData.tick=e?(i,s)=>{e(i,s),t(i,s)}:t,n};function qo(n,t,e){n.traverse(i=>{i.userData.tick&&i.userData.tick(t,e)})}var Vd,Wd,$_=()=>Vd||(Vd=eo((n,t,e)=>{n.fillStyle="#14234a",n.fillRect(0,0,t,e),n.strokeStyle="#5fe0f5",n.lineWidth=5,n.beginPath(),n.moveTo(10,120),[50,90,130,70,170,95,210,40,250,60].forEach((i,s,r)=>{s%2===0&&n.lineTo(i,r[s+1])}),n.stroke(),n.fillStyle="#7fe08a",[40,70,55,95].forEach((i,s)=>n.fillRect(20+s*30,150-i,18,i))})),K_=()=>Wd||(Wd=eo((n,t,e)=>{n.fillStyle="#0f1c3a",n.fillRect(0,0,t,e),n.strokeStyle="#5fe0f5",n.lineWidth=5,n.beginPath();for(let i=0;i<=10;i++){let s=110-Math.sin(i*.8)*35-i*4;i?n.lineTo(20+i*21,s):n.moveTo(20,s)}n.stroke(),n.fillStyle="#7fe08a";for(let i=0;i<5;i++)n.fillRect(24+i*44,128,26,14)}));function zf(n,t,e,i,s,r,o=$_,a=0){let c=new _t(new _e(t,e),new ee({map:o()}));c.position.set(i,s,r),c.rotation.x=a,n.add(c);let l=new _t(new ye(t+.06,e+.06,.04),Nn("#2b3550"));return l.position.z=-.025,c.add(l),c}var Xd=1.7/1.48;function Ve(n={}){let t=new z,e=(n.height||1.7)/1.7,i=Un(t,0,0,0,0,Xd*e),s=n.color||ne.clothes[0],r=n.pose||"stand",o=n.swim===1?ne.skin:s,a=n.swim?ne.skin:n.pants||ne.pants,c=Un(i),l=[],f;if(r==="sit"){let d=(n.seat??.45)/(Xd*e);c.position.y=d,n.swim?(fn(.22,.24,.22,s,0,0,0,c,7),fn(.2,.22,.33,o,0,.22,0,c,7)):fn(.2,.24,.55,s,0,0,0,c,7),f=.75;for(let u of[-.08,.08])gt(.11,.13,.42,a,u,d-.12,.19,i),gt(.11,d-.12,.13,a,u,0,.37,i)}else{for(let d of[-.08,.08]){let u=Un(i,d,.52,0);gt(.11,.52,.13,a,0,-.52,0,u),l.push(u)}c.position.y=.52,n.swim?(fn(.22,.24,.24,s,0,0,0,c,7),fn(.2,.22,.38,o,0,.24,0,c,7)):fn(.2,.24,.62,s,0,0,0,c,7),f=.8}if(En(.18,ne.skin,0,f,0,c,7,5),n.arms!==!1){let d=n.swim===1?ne.skin:s,u=r==="sit"?.5:.56;t.userData.arms=[-1,1].map(g=>{let y=Un(c,g*.265,u,0);return gt(.09,.44,.1,d,0,-.44,0,y),En(.055,ne.skin,0,-.48,0,y,6,5),y}),n.tablet&&t.userData.arms.forEach(g=>{g.rotation.x=-.9,g.rotation.z=g.position.x>0?-.35:.35})}if(n.hair&&(En(.19,n.hair,0,f+.05,-.03,c,7,4).scale.y=.7),n.helmet&&(En(.2,n.helmet,0,f+.08,0,c,7,4).scale.y=.55),n.tablet){let d=gt(.34,.26,.03,"#2b3550",0,.36,.27,c);d.rotation.x=-.6}if(r==="sit"&&n.chair){let d=n.seat??.45,u=Un(t);if(n.chair==="벤치"){gt(1.3,.05,.4,"#c99a62",0,d-.05,.1,u);for(let g of[-.55,.55])gt(.07,d-.05,.34,"#6b5a45",g,0,.1,u)}else{let g=n.chairColor||ne.chair[0];gt(.48,.07,.46,g,0,d-.07,.1,u),gt(.46,.46,.07,g,0,d+.1,-.33,u),gt(.07,.2,.05,"#3a3f4a",0,d-.06,-.3,u),gt(.07,.05,.2,"#3a3f4a",0,d-.06,-.2,u),fn(.03,.03,d-.13,"#3a3f4a",0,.06,.1,u,8);for(let y=0;y<5;y++){let p=Un(u,0,.03,.1);p.rotation.y=y*Ie*2/5,gt(.05,.03,.3,"#3a3f4a",0,0,.15,p)}}}t.userData.legs=l,t.userData.up=c,t.userData.body=i;let h=Math.random()*6;if(r==="walk"||r==="run"){let d=r==="run",u=d?13:7,g=d?.8:.5,y=d?.06:.035;pn(t,(p,m)=>{h+=m*u*(n.speed||1);let x=Math.sin(h)*g;l[0].rotation.x=x,l[1].rotation.x=-x;let _=t.userData.arms;_&&!n.tablet&&(_[0].rotation.x=-x*.8,_[1].rotation.x=x*.8),i.position.y=Math.abs(Math.sin(h))*y})}else if(r==="bow")pn(t,d=>{let u=d%4-.5;c.rotation.x=u>0&&u<1.3?Math.sin(u/1.3*Ie)*.62:0});else if(r==="sit"){let d=t.rotation.y;pn(t,u=>{i.rotation.y=Math.sin(u*.6+h)*.12})}else n.look&&pn(t,d=>{i.rotation.y=Math.sin(d*.5+h)*.45});return t}function Q_(n={}){let t=new z,e=Ve({color:n.color||"#2b3550",swim:2});e.rotation.x=Ie/2.2,e.position.set(0,0,-.85),t.add(e);let i=[];for(let s=0;s<4;s++)i.push(En(.07,new ee({color:"#ffffff",transparent:!0,opacity:.7}),0,0,0,t,8,6));return pn(t,s=>i.forEach((r,o)=>{let a=(s*.8+o/4)%1;r.position.set(.15,.2+a*1.3,.6-a*.1),r.material.opacity=.8*(1-a)}))}function j_(n={}){let t=new z,e=Un(t);gt(.55,.08,2.1,n.board||ne.yellow,0,0,0,e);let i=Ve({color:n.color||ne.blue,swim:1});return i.rotation.y=Ie/2,i.position.y=.08,e.add(i),pn(t,s=>{e.rotation.z=Math.sin(s*1.6)*.12,e.position.y=Math.sin(s*1.3)*.05})}function tx(n={}){let t=new z,e=n.s||1;return fn(.22,.28,1,ne.trunk,0,0,0,t,6),an(new Ue(1.3,3.2,7),Nn(n.leaf||ne.leaf[0]),0,2.6,0,t),t.scale.setScalar(e),t}function ex(n={}){let t=new z;return fn(.18,.25,2.6,ne.trunkRound,0,0,0,t,6),an(new Oi(1.9,0),Nn(n.leaf||ne.leafRound[0]),0,3.9,0,t).scale.set(1,1.15,1),t.scale.setScalar(n.s||1),t}function nx(n={}){let t=n.w||30,e=n.d||30,i=new _e(t,e,Math.round(t),Math.round(e));i.rotateX(-Ie/2);let s=i.attributes.position.array.slice(),r=i.attributes.position.count,o=new Float32Array(r*3),a=new $t(ne.seaA),c=new $t(ne.seaB),l=new $t;for(let g=0;g<r;g++)l.copy(a).lerp(c,(s[g*3+2]+e/2)/e),o.set([l.r,l.g,l.b],g*3);i.setAttribute("color",new _n(o,3));let f=new _t(i,new Pe({vertexColors:!0,flatShading:!0}));f.receiveShadow=!0;let h=new z;h.add(f);let d=(g,y,p)=>.12*Math.sin(.32*g+.4*y+p*1.1)+.08*Math.cos(.27*y-p*.8+.2*g),u=-1;return pn(h,g=>{if(g-u<.04)return;u=g;let y=i.attributes.position.array;for(let p=0;p<y.length;p+=3)y[p+1]=d(s[p],s[p+2],g);i.attributes.position.needsUpdate=!0,i.computeVertexNormals()})}function ix(n={}){let t=n.r||10,e=n.seed||1,i=new me;for(let a=0;a<12;a++){let c=a/12*Ie*2,l=.8+.2*Math.sin(a*2.3+e),f=Math.cos(c)*t*l*1.3,h=Math.sin(c)*t*l*.82;a?i.lineTo(f,-h):i.moveTo(f,-h)}let s=new Ye(i,{depth:1.3,bevelEnabled:!1});s.rotateX(-Ie/2);let r=new _t(s,[Nn(n.top||ne.ground),Nn(ne.sand)]);r.position.y=-.5,r.castShadow=r.receiveShadow=!0;let o=new z;return o.add(r),o}function sx(n={}){let t=new z,e=n.r||28,i=n.h||36;return an(new Ue(e,i,7),"#b9cfe0",0,i/2,0,t),an(new Ue(e*.45,i*.45,7),"#ffffff",0,i*.775+.02,0,t),t}function rx(n={}){let t=n.r||2.5,e=Hs(n.seed||3),i=new me,s=6+Math.floor(e()*5);for(let c=0;c<s;c++){let l=(c+xn(-.25,.25,e))/s*Ie*2,f=xn(.6,1,e);c?i.lineTo(Math.cos(l)*f,Math.sin(l)*f):i.moveTo(Math.cos(l)*f,Math.sin(l)*f)}let r=new Ye(i,{depth:.28,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});r.rotateX(-Ie/2);let o=new z,a=an(r,"#f7fbff",0,0,0,o);return a.scale.set(t,1,t),pn(o,c=>{a.position.y=Math.sin(c*1.1+t)*.06-.04})}function ox(n={}){let t=new z,e=Hs(n.seed||5),i=new Oi(1,1),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=xn(.8,1.12,e);s.setXYZ(r,s.getX(r)*o,Math.max(s.getY(r)*o*1.3,-.3),s.getZ(r)*o)}return i.computeVertexNormals(),an(i,"#d9ecf7",0,0,0,t).scale.setScalar(n.s||5),t}function ax(){let n=new z,t=Un(n,0,0,0,-Ie/2,.9),e="#f4efe1";En(.62,e,0,.95,0,t).scale.set(1.45,.92,.92),En(.36,e,.95,1.18,0,t),En(.17,e,1.27,1.1,0,t),En(.06,"#2a2a33",1.43,1.13,0,t);for(let i of[-.15,.15])En(.045,"#2a2a33",1.18,1.3,i,t),En(.09,e,.86,1.48,i*1.6,t);for(let[i,s]of[[.55,.3],[.55,-.3],[-.55,.3],[-.55,-.3]])fn(.16,.18,.6,e,i,0,s,t,7);return n}function cx(n={}){let t=new z,e=Hs(n.seed||11),i=new Ue(.07,1.5,3);i.translate(0,.75,0);let s=new Ue(.13,.55,5);s.translate(0,.27,0);let r=[];for(let o=0;o<9;o++){let a={a:xn(0,6.3,e),lean:xn(.12,.45,e),h:xn(.7,1.15,e),ph:xn(0,6.3,e)},c=Un(t,Math.cos(a.a)*.08,0,Math.sin(a.a)*.08),l=new _t(i,Nn(o%3?"#a9b85e":"#c9bb7c"));if(l.scale.y=a.h,l.castShadow=!0,c.add(l),o<4){let f=new _t(s,Nn("#a5825a"));f.position.y=1.5*a.h,c.add(f)}a.piv=c,r.push(a)}return pn(t,o=>r.forEach(a=>{let c=Math.sin(o*1.2+a.ph)*.06;a.piv.rotation.set(Math.sin(a.a)*a.lean+c,0,Math.cos(a.a)*a.lean+c*.5)}))}function Zd(n,t,e=1.3,i=.85){let s=[];for(let r=0;r<10;r++){let o=r/10*Ie*2,a=n*xn(.75,1.1,t);s.push([Math.cos(o)*a*e,Math.sin(o)*a*i])}return s}function Uf(n,t,e,i,s){let r=new me;n.forEach(([c,l],f)=>f?r.lineTo(c,-l):r.moveTo(c,-l));let o=new Ye(r,{depth:i,bevelEnabled:!1});o.rotateX(-Ie/2);let a=new _t(o,Array.isArray(t)?t.map(c=>Nn(c)):Nn(t));return a.position.y=e,a.receiveShadow=!0,s.add(a),a}function lx(n={}){let t=new z;return Uf(Zd(n.r||3,Hs(n.seed||2)),"#8fae5a",0,.05,t),t}function fx(n={}){let t=new z,e=n.r||10,i=Hs(n.seed||4);Uf(Zd(e,i,1.3,.9),["#a89a74","#8f8466"],-.3,.3,t);let s=[],r=[];for(let o=0;o<=12;o++){let a=-e*.8+o/12*e*1.5,c=Math.sin(o*.6)*e*.25,l=.5+o*.05;s.push([c-l,a]),r.unshift([c+l,a])}return Uf(s.concat(r),"#86a9d0",0,.02,t),t}function hx(){let n=new z,t=Un(n,0,0,0,-Ie/2,.45);fn(.025,.025,.9,"#3a3a3a",.08,0,0,t,4),fn(.025,.025,.9,"#3a3a3a",-.08,0,0,t,4),En(.34,"#ffffff",0,1.08,0,t,9,7).scale.set(1.55,.82,.78),an(new Ue(.16,.5,5),"#ffffff",-.6,1.1,0,t).rotation.z=Ie/2+.3;let e=an(new wt(.07,.09,.55,6),"#ffffff",.48,1.32,0,t);e.rotation.z=-.7;let i=an(new wt(.06,.07,.55,6),"#ffffff",.62,1.72,0,t);return i.rotation.z=.35,En(.12,"#ffffff",.56,2,0,t,7,5),an(new Ue(.045,.5,4),"#f2c04b",.86,1.98,0,t).rotation.z=-Ie/2-.1,pn(n,s=>{t.rotation.y=-Ie/2+Math.sin(s*.35)*.35})}function ux(n={}){let t=new z,e=Un(t,0,.08,0,-Ie/2,.45),i=n.color||"#d9534a";En(.17,i,0,0,0,e,8,5).scale.set(1.25,.5,1);for(let s of[-1,1]){En(.07,i,.16,.04,s*.17,e,6,4).scale.set(1.2,.8,.8);for(let r=0;r<3;r++){let o=gt(.03,.03,.14,"#7a2a1e",-.05+r*.06,-.045,s*.2,e);o.rotation.x=s*.5}}return En(.03,"#1d2230",.12,.09,.06,e,5,4),En(.03,"#1d2230",.12,.09,-.06,e,5,4),pn(t,s=>{let r=Math.sin(s*.7);e.position.x=r*.25,e.position.y=.08+Math.abs(Math.sin(s*9))*.01})}function dx(){let n=new z,t=.8,e=new _t(new Fi(.16*t,12),new ee({color:"#3d2f22"}));e.rotation.x=-Ie/2,e.position.y=.005,n.add(e);let i=Un(n,0,0,0,0,t);En(.16,"#b0604a",0,0,0,i,8,6).scale.set(1,1.3,1);for(let s=0;s<6;s++){let r=s/6*Ie*2,o=gt(.04,.04,.42,"#c0705a",Math.cos(r)*.16,-.16,Math.sin(r)*.16,i);o.rotation.y=-r,o.rotation.x=.9}return pn(n,s=>{let r=s*.25%1,o=r<.6?Math.sin(r/.6*Ie):0;i.position.y=(-.25+o*.45)*t,i.visible=o>.05,i.rotation.y=s*.6})}var qd={회색:["#b9c9d8","#a9b9c8"],주황:["#f08a5a","#e07a4a"],노랑:["#f2c04b","#d9a93a"],하늘:["#9fb8d0","#8fa8c0"]};function Jd(n="회색"){let[t,e]=qd[n]||qd.회색,i=new z,s=En(.2,t,0,0,0,i,7,5);s.scale.set(1.9,.7,.55),an(new Ue(.14,.3,4),e,-.42,0,0,s,!1).rotation.z=Ie/2;let r=new z;return i.rotation.y=-Ie/2,r.add(i),r.scale.setScalar(.3),r}function $d(n={}){let t=new z,e=Jd(n.kind);return t.add(e),n.jump?pn(t,i=>{let s=i*.55%2.6,r=s<1?Math.sin(s*Ie):-1;e.visible=r>0,e.position.set(0,r*.6,-.5+s*.45),e.rotation.x=-(.5-Math.min(s,1))*1.5}):pn(t,i=>{e.position.y=Math.sin(i*2)*.03,e.rotation.y=Math.sin(i*3)*.12}),t}function Kd(){let n=new z,t=Un(n,0,0,0,-Ie/2,.7),e=new on(.5,14,10);an(e,"#24395f",0,0,0,t).scale.set(1.6,.5,.42),an(e,"#c9d3de",0,-.08,0,t).scale.set(1.45,.34,.38);let r=an(new Ue(.28,.5,4),"#24395f",-.92,0,0,t);r.rotation.z=Ie/2,r.scale.set(1,1,.25),an(new Ue(.12,.34,3),"#24395f",.1,.26,0,t);for(let o=0;o<3;o++)gt(.06,.06,.06,"#f2c230",-.35-o*.15,.11,0,t);return pn(n,o=>{r.rotation.x=Math.sin(o*6)*.3})}function px(n={}){let t=new z,e=n.n||(n.tuna?14:30),i=n.r||(n.tuna?4:2.5),s=n.h||2,r=[],o=Hs(9);for(let a=0;a<e;a++){let c=n.tuna?Kd():Jd(a%3?"회색":"주황");n.tuna&&c.scale.setScalar(xn(.85,1.25,o)),t.add(c),r.push({f:c,r:xn(i*.3,i,o),y:xn(.3,s,o),w:xn(.35,.6,o)*(a%5?1:-1),ph:xn(0,6.3,o)})}return pn(t,a=>r.forEach(c=>{let l=c.ph+a*c.w;c.f.position.set(Math.cos(l)*c.r,c.y+Math.sin(a+c.ph)*.1,Math.sin(l)*c.r),c.f.rotation.y=Math.atan2(-Math.sin(l)*Math.sign(c.w),Math.cos(l)*Math.sign(c.w))}))}function mx(n={}){let t=new z,e=n.r||10,i=Hs(n.seed||6),s=new _t(new Fi(e,24),Nn("#e2cb8e"));s.rotation.x=-Ie/2,s.receiveShadow=!0,t.add(s);for(let o=0;o<14;o++){let a=xn(0,6.3,i),c=xn(e*.45,e*.9,i);an(new pc(xn(.35,.8,i),0),"#8f8a80",Math.cos(a)*c,.1,Math.sin(a)*c,t).scale.y=.6}let r=[];for(let o=0;o<16;o++){let a=xn(0,6.3,i),c=xn(e*.45,e*.9,i),l=xn(1.6,3.2,i),f=Un(t,Math.cos(a)*c,0,Math.sin(a)*c);fn(.07,.12,l,o%2?"#4f9a5a":"#6fae4a",0,0,0,f,5),r.push({piv:f,ph:xn(0,6,i)})}return pn(t,o=>r.forEach(a=>{a.piv.rotation.z=Math.sin(o*.9+a.ph)*.08,a.piv.rotation.x=Math.cos(o*.7+a.ph)*.05}))}function gx(n={}){let t=new z,e=n.s||2,i=new Pe({color:"#f4f6fa",transparent:!0,opacity:.55,depthWrite:!1});return[[0,1,0,2.4],[2.4,.9,.8,2],[-2.4,.8,-.4,2.1],[1,1.2,-1.6,1.8],[-1,1,1.5,1.9],[3.8,.7,-.8,1.5],[-3.8,.6,.8,1.6]].forEach(([s,r,o,a])=>{let c=new _t(new on(a*e,10,8),i);c.position.set(s*e,r*e,o*e),c.scale.y=.55,t.add(c)}),pn(t,s=>{t.position.x=Math.sin(s*.15)*e*.6})}var qi="#ffffff";function Qd(){let n=new z;return gt(1.4,.72,.75,qi,0,0,0,n),n}function yx(n={}){let t=new z;return gt(.5,.5,.5,n.color||ne.chair[0],0,0,0,t),t}function jd(n={}){let t=Qd();if(gt(.5,.5,.5,n.chairColor||ne.chair[1],0,0,.75,t),n.monitor!==!1&&(zf(t,.8,.5,0,1.05,-.18),gt(.08,.2,.08,"#9aa3b0",0,.72,-.2,t)),n.worker!==!1){let e=Ve({pose:"sit",seat:.5,color:n.color||ne.clothes[0]});e.position.z=.78,e.rotation.y=Ie,t.add(e)}return t}function _x(n={}){let t=new z,e=n.L||3.6,i=1.2;gt(e,.74,i,ne.wood,0,0,0,t);for(let s=-e/2+.6;s<e/2-.3;s+=1)for(let r of[-i/2-.45,i/2+.45])gt(.48,.5,.48,"#2c3e8f",s,0,r,t);return t}function xx(){let n=new z;fn(.6,.6,.72,ne.wood,0,0,0,n,14);for(let t=0;t<3;t++)gt(.5,.45,.5,"#3fb4cf",Math.cos(t*2.1)*1.05,0,Math.sin(t*2.1)*1.05,n);return n}function tp(n={}){let t=new z,e=n.color||"#e9dfc6";return gt(.85,.42,.85,e,0,0,0,t),gt(.85,.78,.18,e,0,0,-.34,t),t}function Ex(){let n=new z;return["#9a9a9e","#f0b733","#e6dccb","#bdb8ae"].forEach((e,i)=>{let s=(i-1.5)*1.15;gt(1.1,.42,.9,e,s,0,0,n),gt(1.12,.8,.22,e==="#f0b733"?"#e6dccb":e,s,0,-.4,n)}),n}function vx(n={}){let t=new z,e=n.L||2.8,i="#c9955f",s="#c9cbcf";gt(e+1.4,1.1,.1,i,0,0,-.42,t);for(let r of[-(e/2+.35),e/2+.35])gt(.7,.55,.73,i,r,0,0,t);return gt(e,.4,.73,i,0,0,0,t),gt(e,.12,.7,s,0,.4,.015,t),gt(e,.38,.2,s,0,.62,-.27,t),n.table!==!1&&(gt(1.8,.42,.65,Sc("#d6eef5",.55),0,0,1.15,t),Yd(t,-.7,2.1),Yd(t,.7,2.1)),t}function Yd(n,t,e){let i=tp();i.position.set(t,0,e),i.rotation.y=Ie,n.add(i)}function Mx(n={}){let t=new z,e=n.L||4,i="#c9955f",s="#2b2f36";gt(e,.06,.7,i,0,1.02,0,t),gt(e,.3,.1,i,0,1.02,-.32,t);for(let r=-e/2+.1;r<e/2;r+=1.2)gt(.07,1.02,.07,s,r,0,-.3,t);gt(e,.05,.07,s,0,.3,-.3,t);for(let r=-e/2+.45;r<e/2-.2;r+=.85)fn(.2,.2,.72,"#f7f7f5",r,0,.6,t,16);return t}function bx(n={}){let t=new z,e=n.w||2.2,i=n.d||2.2,s=qi,r=1.6;gt(e,r,.14,s,0,0,-i/2,t),gt(.14,r,i,s,-e/2,0,0,t),gt(.14,r,i,s,e/2,0,0,t);let o=jd({worker:n.worker!==!1});return o.position.z=-i/2+.45,t.add(o),t}function Tx(){let n=new z;return gt(3,.95,.8,"#6f7681",0,0,-.2,n),gt(3,1.2,.4,"#5d6470",0,0,.4,n),gt(3.1,.05,1.3,"#f2f4f7",0,1.2,0,n),gt(.5,.32,.05,"#1d2430",0,1.29,-.2,n),n}function wx(){let n=new z,t="#efe6d6";fn(.34,.34,.06,qi,0,.7,0,n,16),fn(.04,.04,.7,"#c9d1dc",0,0,0,n,6);for(let e of[-.75,.75]){let i=Un(n,0,0,e,e>0?Ie:0);gt(.62,.55,.6,t,0,0,0,i),gt(.62,.42,.1,t,0,.41,-.28,i)}return n}function Sx(n={}){let t=new z,e=n.L||3;return gt(e,.88,.65,"#f6f7f8",0,0,0,t),gt(e,.04,.67,"#e4e1da",0,.88,0,t),gt(.8,.03,.4,Nn("#8d949c"),-e/2+1.4,.9,.05,t),gt(e,.05,.3,"#f6f7f8",0,1.9,-.17,t),t}function Rx(){let n=new z;return gt(.8,1.8,.75,"#5f646b",0,0,0,n),gt(.04,.7,.04,"#c9d1dc",.3,.9,.39,n),n}function Ax(){let n=new z;return gt(.4,1.25,.4,"#f6f7f8",0,0,0,n),gt(.2,.08,.05,"#2f6fb8",0,.95,.21,n),n}function Cx(){let n=new z;fn(.42,.42,.04,"#f6f7f8",0,.7,0,n,18),fn(.06,.06,.7,"#f6f7f8",0,0,0,n,8);for(let[t,e]of[[.75,0],[-.75,0],[0,.75],[0,-.75]])gt(.44,.06,.44,"#9aa0a8",t,.4,e,n),gt(.4,.4,.4,"#d8b88c",t,0,e,n),gt(e?.44:.06,.32,t?.44:.06,"#f6f7f8",t*1.27,.46,e*1.27,n);return n}function Px(){let n=new z;gt(4.4,3.4,.5,"#eef0e2",0,0,0,n);let t=new _t(new _e(3.4,2),new ee({color:"#c9b8f0"}));return t.position.set(0,2.1,.26),n.add(t),n}var Ds="#2f3540",ep="#4a5160",no="#aeb6bf";function Lx(){let n=new z;gt(.76,.22,1.9,Ds,0,0,0,n),gt(.56,.03,1.6,ep,0,.22,.05,n);for(let t of[-.34,.34])gt(.08,1.25,.1,no,t,0,-.9,n);return gt(.8,.1,.35,Ds,0,1.25,-.88,n),n}function Ix(){let n=new z;gt(.24,.12,1.1,Ds,0,0,0,n),gt(.12,.6,.12,no,0,.12,.3,n),gt(.36,.08,.45,Ds,0,.72,.27,n),gt(.12,.85,.12,no,0,.12,-.4,n),gt(.6,.05,.18,Ds,0,.97,-.45,n);let t=an(new wt(.25,.25,.08,14),"#c94b4b",0,.35,-.1,n);return t.rotation.z=Ie/2,n}function Dx(){let n=new z;gt(.45,.1,1.8,Ds,0,.4,0,n);for(let t of[-.7,.7])gt(.15,.4,.1,no,0,0,t,n);return n}function Hx(){let n=new z;for(let t of[-1.45,1.45])gt(.1,2.1,2.6,no,t,0,0,n);gt(2.9,.06,2.6,no,0,2.1,0,n),gt(2.3,1.1,.5,Ds,0,0,-1,n),gt(1.2,.12,1.2,ep,0,.35,.2,n);for(let t of[-1.05,1.05])gt(.1,.05,1.8,Ds,t,1.45,.1,n);return n}function Ux(){let n=new z;gt(2.4,.86,.75,qi,0,0,0,n),gt(2.5,.05,.82,"#2b3550",0,.86,0,n);let t=Un(n,-.5,.91,0);gt(.2,.06,.2,"#2b3550",0,0,0,t),fn(.03,.03,.28,"#d0d0d0",0,.06,0,t,6).rotation.z=.3,fn(.05,.035,.15,"#2b3550",.05,.31,0,t,6),[["#e2484d",.2],["#2f9e9a",.45],["#f2c04b",.7]].forEach(([i,s])=>fn(.05,.06,.18,Sc(i,.85),s,.91,0,n,8));let e=Ve({color:qi,hair:ne.hairDark});return e.position.z=.7,e.rotation.y=Ie,n.add(e),n}function Nx(){let n=new z;gt(1.6,.7,.8,"#5a6170",0,0,0,n),gt(1.5,.9,.7,Sc("#9fd8f2",.5),0,.7,0,n);for(let e=0;e<3;e++)an(new Ue(.06,.6,4),"#4f9a6a",-.45+e*.45,1,-.1,n);let t=$d({kind:"주황"});return t.position.y=1.2,n.add(t),pn(n,e=>{t.position.x=Math.sin(e*.8)*.5,t.rotation.y=Math.cos(e*.8)>0?Ie/2:-Ie/2})}function np(n={}){let t=new z,e=.9,i=2.4,s=1.25,r=eo((u,g,y)=>{},128,256),o=r.userData.canvas,a=o.getContext("2d"),c=()=>{a.fillStyle="#1d2740",a.fillRect(0,0,128,256);for(let u=0;u<14;u++){a.fillStyle="#2c3a5e",a.fillRect(10,8+u*17.5,108,12);for(let g=0;g<6;g++)a.fillStyle=Math.random()<.6?"#5fe0f5":"#7fe08a",a.fillRect(18+g*12,11+u*17.5,6,6)}r.needsUpdate=!0};c();let l=Nn("#1d2740"),f=Nn("#2b3550"),h=new ee({map:r});if(an(new ye(e,i,s),[l,l,f,l,h,l],0,i/2,0,t),gt(e+.04,.1,s+.06,"#2b3550",0,i,0,t),gt(e*.32,.1,s+.06,ne.yellow,0,i+.08,0,t),n.no){let u=eo((y,p,m)=>{y.fillStyle="#fff",y.fillRect(0,0,p,m),y.fillStyle="#1d2740",y.font='900 62px "Noto Sans KR",sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText(String(n.no).padStart(2,"0"),64,52)},128,96),g=new _t(new _e(.6,.45),new ee({map:u}));g.position.set(0,i-.35,s/2+.015),t.add(g)}let d=0;return pn(t,u=>{u-d>.6&&(d=u,c())})}function zx(n={}){let t=new z,e=n.n||6,i=.5,s=0;for(let[r,o]of[[-1.9,0],[1.9,Ie]])for(let a=0;a<e;a++){let c=np({no:++s});c.position.set((a-(e-1)/2)*(.9+i),0,r),c.rotation.y=o,t.add(c)}for(let r of[-.7,0,.7]){let o=new _t(new ye(e*1.4,.03,.14),new ee({color:"#53d6ff"}));o.position.set(0,.02,r),t.add(o)}return t}function Fx(){let n=new z;gt(4,.75,1,qi,0,0,0,n);for(let e of[-1,1])zf(n,1.5,.95,e,1.45,-.2,K_),gt(.1,.5,.1,"#9aa3b0",e,.75,-.25,n);let t=Ve({pose:"sit",seat:.5,color:qi});return t.position.z=1.2,t.rotation.y=Ie,n.add(t),n}function Ox(n={}){let t=new z,e=Nn("#dfe4ea"),i=n.image?new gc().load(n.image):eo((s,r,o)=>{s.fillStyle="#ffffff",s.fillRect(0,0,r,o),s.fillStyle="#2c3e8f",s.fillRect(0,0,r,220),s.fillStyle="#fff",s.font='900 58px "Noto Sans KR",sans-serif',s.fillText("기업 이름",34,130),s.fillStyle="#2c3e8f",s.font='700 36px "Noto Sans KR",sans-serif',["주요 기술","제품·서비스","실증 사례"].forEach((a,c)=>s.fillText(a,34,330+c*230)),s.fillStyle="#e6ebf2";for(let a=0;a<3;a++)s.fillRect(34,360+a*230,r-68,140);s.fillStyle="#ef7a32",s.fillRect(0,o-40,r,40)},410,1120);return i.colorSpace=rn,an(new ye(.82,2.24,.05),[e,e,e,e,new ee({map:i}),e],0,1.3,0,t),gt(.7,.06,.36,"#9aa3b0",0,0,0,t),t}var Nf={스타트업:"#e0702a",입주기업:"#2c3e8f",입주가능:"#6fa82e",앵커기업:"#ef7a32",KMI:"#2f6fb8"};function Bx(n={}){let t=new z,e=Nf[n.kind]||Nf.입주기업,i=Un(t,-.55,0,0);gt(1.1,2.15,.26,e,.55,0,0,i);for(let c of[.16,-.16])En(.06,"#e7e9ee",.98,1.05,c,i,8,6);let s=n.label||"000 기업명",r=document.createElement("canvas");r.width=512,r.height=128;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,128),o.fillStyle="#fff",o.font='900 56px "Noto Sans KR",sans-serif',o.textBaseline="middle",o.fillText(s,22,66);let a=new Is(r);a.colorSpace=rn;for(let[c,l]of[[.1,0],[-.1,Ie]]){let f=new _t(new _e(2,.5),new ee({map:a}));f.position.set(.25,2.55,c),f.rotation.y=l,t.add(f)}return t.userData.open=0,pn(t,(c,l)=>{let f=n.auto?c%6<3?1:0:t.userData.open;i.userData.a=(i.userData.a||0)+(f-(i.userData.a||0))*Math.min(1,l*4),i.rotation.y=-i.userData.a*1.45})}function Gx(){let n=new z,t=2.6,e=2.2;return gt(t,2.7,e,qi,0,0,0,n),gt(t-.9,2.1,.08,"#5d6b82",0,0,e/2,n),gt(t-1.1,2,.05,Nn("#c9d1dc"),0,.05,e/2+.05,n),gt(.02,2,.06,"#9aa3b0",0,.05,e/2+.06,n),n}function kx(n={}){let t=new z,e=n.L||5,i=2.7,s=7,r="#cfd6e0";gt(e,.3,i,r,0,0,0,t);for(let o=0;o<s;o++){let a=-e/2+e*(o+.5)/s;gt(e/s,.3+(o+1)*.18,i/2,r,a,0,-i/4,t),gt(e/s,.3+(s-o)*.18,i/2,r,a,0,i/4,t)}return t}function Vx(){let n=new z;gt(2.6,2.6,.14,"#7d8596",0,0,0,n);for(let t=1;t<4;t++)gt(2.6,.05,.18,"#c3cad6",0,t*.62,0,n);return n}function Wx(){let n=new z;return gt(1.2,1.1,.5,"#c8a46a",0,0,0,n),gt(.02,.9,.02,"#8a6a3a",0,.1,.26,n),n}function Xx(n={}){let t=new z;return gt(n.L||4,n.h||2.4,.14,qi,0,0,0,t),t}var kt=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),$n=ne.clothes;var XM=[kt("person.stand","사람","서 있는 사람","미래상 · 층별 안내","키 1.7m. 옷 색을 바꿔 씀",Ve,[{label:"파랑",o:{color:$n[0]}},{label:"주황",o:{color:$n[1]}},{label:"남색",o:{color:$n[2]}},{label:"청록",o:{color:$n[3]}},{label:"빨강",o:{color:$n[4]}},{label:"연두",o:{color:$n[5]}},{label:"흰색",o:{color:$n[6]}}]),kt("person.walk","사람","걷는 사람","층별 안내","다리를 번갈아 내딛음. 장면에서는 정해진 길을 따라 이동",n=>Ve({...n,pose:"walk"}),[{label:"파랑",o:{color:$n[0]}},{label:"주황",o:{color:$n[1]}},{label:"연두",o:{color:$n[5]}}]),kt("person.run","사람","달리는 사람","층별 안내(체력단련실)","제자리 달리기",n=>Ve({...n,pose:"run"}),[{label:"빨강",o:{color:$n[4]}}]),kt("person.sit","사람","앉은 사람","미래상 · 층별 안내","앉는 높이 0.45m 기준. 몸을 조금씩 돌림. o.chair로 의자(사무 의자) · 벤치를 함께 놓음",n=>Ve({...n,pose:"sit"}),[{label:"파랑",o:{color:$n[0]}},{label:"흰색",o:{color:$n[6]}},{label:"의자에 앉음",o:{color:$n[0],chair:!0}},{label:"벤치에 앉음",o:{color:$n[1],chair:"벤치"}}]),kt("person.bow","사람","인사하는 사람","층별 안내(입주기업 문 앞)","허리 숙여 인사를 되풀이",n=>Ve({...n,pose:"bow"}),[{label:"남색",o:{color:$n[2]}}]),kt("person.worker","사람","작업자(안전모)","미래상(부두·위판장)","안전모 색을 고름",n=>Ve({color:ne.orange,helmet:"#ffffff",...n}),[{label:"흰 안전모",o:{helmet:"#ffffff"}},{label:"노란 안전모",o:{helmet:ne.yellow,color:ne.yellow}}]),kt("person.inspector","사람","검수원(태블릿)","미래상(어획량 자원관리)","노란 안전모와 태블릿",n=>Ve({color:ne.navy,helmet:ne.yellow,tablet:!0,...n})),kt("person.researcher","사람","연구원","미래상(해양바이오 연구동)","흰 옷과 머리카락",n=>Ve({color:qi,...n}),[{label:"검은 머리",o:{hair:ne.hairDark}},{label:"갈색 머리",o:{hair:ne.hairBrown}}]),kt("person.swim","사람","수영객","미래상(해양관광)","수영복 두 가지",n=>Ve({color:ne.red,...n}),[{label:"하의만",o:{swim:1}},{label:"전신",o:{swim:2,color:ne.teal}}]),kt("person.surfer","사람","서퍼(보드 포함)","미래상(해양관광)","보드 길이 2.1m. 파도에 흔들림",j_),kt("person.diver","사람","다이버","미래상(해양관광)","물속 자세와 올라가는 물방울",Q_),kt("nature.coneTree","자연","나무(원뿔형)","미래상 · 층별 안내 배경","높이 약 4.2m. 잎 색 세 가지",tx,[{label:"초록",o:{leaf:ne.leaf[0]}},{label:"짙은 초록",o:{leaf:ne.leaf[1]}},{label:"연한 초록",o:{leaf:ne.leaf[2]}}]),kt("nature.roundTree","자연","나무(둥근 잎)","층별 안내 조경","높이 약 6m",ex,[{label:"초록",o:{leaf:ne.leafRound[0]}},{label:"연두",o:{leaf:ne.leafRound[1]}}]),kt("nature.sea","자연","바다(물결)","미래상 · 층별 안내","크기를 정해 깔고 물결이 움직임. 기본 30×30m",nx),kt("nature.island","자연","섬","미래상","수면 위 0.8m, 옆면 모래색. 기본 반지름 10m",ix,[{label:"작은 섬",o:{r:6,seed:1}},{label:"큰 섬",o:{r:12,seed:2}}]),kt("nature.tidalFlat","자연","갯벌과 갯골","미래상(습지·블루카본)","갯벌 바닥과 굽은 물길",fx),kt("nature.saltMarsh","자연","염생식물 군락","미래상(습지)","갯벌 위 풀밭",lx),kt("nature.reeds","자연","갈대 덤불","미래상(습지)","높이 1.5~2m. 바람에 흔들림",cx),kt("nature.egret","자연","백로","미래상(습지)","키 약 0.95m. 고개를 천천히 돌림",hx),kt("nature.crab","자연","게","미래상(갯벌)","폭 약 0.25m. 옆걸음",ux,[{label:"빨강",o:{color:"#d9534a"}},{label:"주황",o:{color:"#e07a3c"}}]),kt("nature.octopus","자연","낙지","미래상(갯벌)","구멍을 드나듦",dx),kt("nature.fish","자연","물고기","미래상(양식장·습지)","길이 약 0.4m",$d,[{label:"회색",o:{kind:"회색"}},{label:"주황",o:{kind:"주황"}},{label:"노랑",o:{kind:"노랑"}},{label:"뛰어오르기",o:{kind:"하늘",jump:!0}}]),kt("nature.school","자연","물고기 떼","미래상(양식장)","반지름 안에서 돎. 기본 30마리",px,[{label:"작은 물고기",o:{}},{label:"참다랑어",o:{tuna:!0}}]),kt("nature.tuna","자연","참다랑어","입주기업 장면(아가비타)","길이 약 1.4m",Kd),kt("nature.seabed","자연","해저면","미래상(양식장 물속)","모래 바닥 · 바위 · 흔들리는 해초",mx),kt("nature.fog","자연","해무","미래상(AI 해양감시)","천천히 흘러감",gx),kt("nature.snowMountain","자연","설산","미래상(북극항로)","배경용. 기본 높이 36m",sx),kt("nature.iceberg","자연","빙산","미래상(북극항로)","배경용. 기본 지름 약 10m",ox),kt("nature.iceFloe","자연","유빙","미래상(북극항로)","물에 뜬 얼음 조각. 기본 지름 약 4m",rx,[{label:"모양 1",o:{seed:3}},{label:"모양 2",o:{seed:8,r:1.6}}]),kt("nature.polarBear","자연","북극곰","미래상(북극항로)","몸길이 약 2.3m",ax),kt("office.desk","사무·실내","책상","층별 안내","1.4 × 0.75m, 높이 0.72m",Qd),kt("office.chair","사무·실내","간이 의자","층별 안내","0.5m 상자형. 색 네 가지",yx,ne.chair.map((n,t)=>({label:["남색","청록","주황","하늘"][t],o:{color:n}}))),kt("office.workDesk","사무·실내","근무 자리","미래상 · 층별 안내","책상 · 의자 · 화면 · 근무자 한 벌",jd,[{label:"근무자 있음",o:{}},{label:"빈자리",o:{worker:!1}}]),kt("office.cubicle","사무·실내","칸막이 자리","층별 안내(7층 KMI 셀)","높이 1.6m 칸막이, 앞쪽 트임",bx),kt("office.meeting","사무·실내","회의 탁자","층별 안내(회의실·704호)","나무 탁자와 양쪽 의자. 기본 길이 3.6m",_x,[{label:"3.6m",o:{L:3.6}},{label:"6m",o:{L:6}}]),kt("office.lounge","사무·실내","라운지 탁자","층별 안내(휴게실)","둥근 탁자와 소파 의자 셋",xx),kt("office.armChair","사무·실내","1인 소파 의자","층별 안내(코지라운지)","등받이가 뒤(-Z)",tp),kt("office.moduleSofa","사무·실내","모듈 소파","층별 안내(4층 코지라운지)","회색·노랑·베이지 네 칸",Ex),kt("office.builtinSofa","사무·실내","붙박이 소파","층별 안내(4층 코지라운지)","나무 상자 사이 소파, 앞에 유리 탁자와 1인 의자",vx,[{label:"탁자 포함",o:{}},{label:"소파만",o:{table:!1}}]),kt("office.standingDesk","사무·실내","스탠딩 데스크","층별 안내(4층 창가)","상판 높이 1.02m, 높은 의자",Mx),kt("office.infoDesk","사무·실내","안내데스크","층별 안내(1층 로비)","앞이 높은 2단 카운터",Tx),kt("office.cafe","사무·실내","카페 탁자","층별 안내(1층 카페)","둥근 탁자와 의자 둘",wx),kt("office.sink","사무·실내","탕비실 싱크대","층별 안내(탕비실)","긴 싱크대와 위 선반. 기본 3m",Sx),kt("office.fridge","사무·실내","냉장고","층별 안내(탕비실)","높이 1.8m",Rx),kt("office.purifier","사무·실내","정수기","층별 안내(탕비실)","높이 1.25m",Ax),kt("office.pantryTable","사무·실내","탕비실 탁자","층별 안내(탕비실)","둥근 탁자와 의자 넷",Cx),kt("office.led","사무·실내","대형 화면 벽","층별 안내(1층 로비)","화면 3.4 × 2.0m",Px),kt("office.treadmill","사무·실내","러닝머신","층별 안내(체력단련실)","길이 1.9m",Lx),kt("office.bike","사무·실내","실내 자전거","층별 안내(체력단련실)","",Ix),kt("office.bench","사무·실내","운동 벤치","층별 안내(체력단련실)","",Dx),kt("office.weight","사무·실내","웨이트 기구","층별 안내(체력단련실)","틀 높이 2.1m",Hx),kt("office.lab","사무·실내","실험대","미래상(해양바이오 연구동)","현미경 · 시약병 · 연구원",Ux),kt("office.tank","사무·실내","연구용 수조","미래상(해양바이오 연구동)","받침 위 수조, 물고기가 오감",Nx),kt("office.rack","사무·실내","서버 랙","미래상 · 층별 안내(전산실)","높이 2.4m. 표시등이 깜빡임",np,[{label:"번호 없음",o:{}},{label:"번호 01",o:{no:1}}]),kt("office.serverRoom","사무·실내","서버실(랙 12대)","층별 안내(1층 전산실)","두 줄 마주 보기, 가운데 냉복도",zx),kt("office.control","사무·실내","관제석","층별 안내(1층 전산실)","책상 · 화면 둘 · 근무자",Fx),kt("office.banner","사무·실내","전시 배너","층별 안내(입주기업 문 옆)","높이 약 2.4m. 기업 배너 그림을 넣어 씀",Ox),kt("office.door","사무·실내","방 문(문패)","층별 안내","문 색은 공간 종류에 따름",Bx,Object.keys(Nf).map(n=>({label:n,o:{kind:n,label:n==="KMI"?"701 KMI":n==="입주가능"?"406 입주 가능":"000 "+n,auto:!0}}))),kt("office.elevator","사무·실내","엘리베이터","층별 안내","승강로와 문",Gx),kt("office.stairs","사무·실내","계단(꺾인 계단)","층별 안내(코어)","한쪽은 오르고 반대쪽은 내려옴",kx),kt("office.shutter","사무·실내","고속 셔터 문","층별 안내(1층 연구실 복도)","2.6 × 2.6m",Vx),kt("office.cabinet","사무·실내","나무 수납장","층별 안내(7층 KMI)","1.2 × 0.5m, 높이 1.1m",Wx),kt("office.partition","사무·실내","칸막이 벽","층별 안내","두께 0.14m, 높이 2.4m",Xx,[{label:"높이 2.4m",o:{}},{label:"높이 1.6m",o:{h:1.6}}])],ii={put:an,B:gt,C:fn,S:En,G:Un,rnd:xn,seeded:Hs,addTick:pn,glass:Sc,tex:eo,mat:Nn,screen:zf};var{put:ze,B:Q,C:xe,S:hi,G:zn,seeded:Rc,addTick:We,tex:Yo}=ii,Ht=Math.PI,si=n=>new ee({color:n});function Oe(n,t,e,i=-Ht/2,s={}){let r=e/t,o=s.W?s.W/s.W0:r,a=s.H?s.H/s.H0:o*(s.k||1),c=new z;return n.rotation.y+=i,n.scale.multiply(new S(r,a,o)),c.add(n),c.userData.s={x:r,y:a,z:o},c.userData.scale=a,c}var Of=(n,t)=>{let e=t.userData.s,i=Math.abs(Math.sin(n.rotation.y))>.5;return n.scale.multiply(new S(1/(i?e.z:e.x),1/e.y,1/(i?e.x:e.z))),n},cr=["#ef7a32","#2f9e9a","#3b4f9a","#f2c04b","#7fae3b","#c94c6a","#5aa7d9"],ip={};function rp(n){return ip[n]||(ip[n]=new Pe({map:Yo((t,e,i)=>{t.fillStyle=n,t.fillRect(0,0,e,i),t.fillStyle="rgba(0,0,0,.13)";for(let s=4;s<128;s+=9)t.fillRect(s,0,3,64);t.fillStyle="rgba(255,255,255,.18)",t.fillRect(0,0,128,4)},128,64)}))}var qx={"20ft":[6.058,2.591,2.438],"40ft":[12.192,2.591,2.438]};function Bf(n={}){let[t,e,i]=qx[n.size||"20ft"],s=new z,r=new _t(new ye(i,e,t),rp(n.color||cr[0]));return r.position.y=e/2,r.castShadow=r.receiveShadow=!0,s.add(r),s}var Gf=new ye(2.05,.86,1.12),kf=n=>rp(cr[Math.floor(n()*cr.length)]),Yx=(()=>{let n=new me;return n.moveTo(-8.4,-2.3),n.lineTo(4.6,-2.3),n.quadraticCurveTo(7.6,-2.1,8.9,0),n.quadraticCurveTo(7.6,2.1,4.6,2.3),n.lineTo(-8.4,2.3),n.lineTo(-8.6,0),n.closePath(),n})();function op(n,t,e="#f5f5f2"){let i=(s,r,o,a=1)=>{let c=new Ye(Yx,{depth:s,bevelEnabled:!1});c.rotateX(-Ht/2),ze(c,r,0,o,0,n).scale.set(a,1,a)};i(1.3,"#2f3b55",-1),i(1.75,t,.3),i(.32,e,2.05,.985)}function Zx(n,t=-6.6,e="#f7f7f3"){Q(2.6,3,3.7,e,t,2.35,0,n),Q(3.1,.95,4.6,e,t+.2,5.35,0,n),Q(.06,.42,4.2,"#26375e",t+1.77,5.62,0,n);for(let i of[-2.31,2.31])Q(2.6,.36,.06,"#26375e",t+.2,5.65,i,n);for(let i=0;i<3;i++)Q(.06,.28,3.2,"#26375e",t+1.32,2.9+i*.8,0,n)}function Jx(n="#d23b3b",t={}){let e=new z,i=Rc(t.seed||5);op(e,n,t.stripe),Zx(e),xe(.55,.65,1.7,t.funnel||n,-7.8,6.3,0,e),xe(.66,.66,.32,"#f2c04b",-7.8,6.3,0,e);for(let s of[-3.3,-1.15,1,3.15,5.3])for(let r of[-1.18,0,1.18]){let o=s>4.5?r===0?2:1:(t.low?1:2)+(i()<.5?1:0);for(let a=0;a<o;a++){let c=new _t(Gf,kf(i));c.position.set(s,2.8+a*.88,r),c.castShadow=!0,e.add(c)}}if(t.icebreaker){let s=ze(new Ue(1.25,3.2,4),"#a92e31",8.4,.35,0,e);s.rotation.set(Ht/4,0,-Ht/2),s.scale.set(1,1,.55)}if(t.sensor){hi(.75,"#ffffff",-6.4,7.4,0,e),xe(.08,.08,1.2,"#d0d0d0",-5.2,6.3,0,e);let s=xe(.35,.35,.3,"#2f9e9a",-5.2,7.5,0,e);We(e,r=>{s.rotation.y=r*4})}else{xe(.06,.06,1.6,"#d0d0d0",-6.4,6.3,0,e);let s=Q(1.1,.1,.16,"#f2c04b",-6.4,7.85,0,e);We(e,r=>{s.rotation.y=r*1.5})}return e}function bn(n,t=.03){let e=n.userData.scale||1;return We(n,i=>{n.children[0].position.y=Math.sin(i*1.3)*t*e,n.children[0].rotation.z=Math.sin(i*.9)*.01})}var $x=33.2/3.05/(61/4.6),Kx={초대형:{c:"#3b4f9a",opt:{},L:399.9,W:61},메탄올:{c:"#b04a8c",opt:{low:!0,funnel:"#7fae3b",stripe:"#7fae3b"},L:350,W:53.5},자율운항:{c:"#2f9e9a",opt:{sensor:!0,low:!0},L:170,W:27},쇄빙형:{c:"#d23b3b",opt:{icebreaker:!0},L:200,W:32}};function Qx(n={}){let t=Kx[n.kind||"초대형"];return bn(Oe(Jx(t.c,t.opt),17.5,n.L||t.L,-Ht/2,{W0:4.6,W:n.W||t.W,k:$x}))}function lr(n="#2f6fb8",t="#ffffff",e=1){let i=new z,s=new me;s.moveTo(-2,-.8),s.lineTo(1.2,-.8),s.quadraticCurveTo(2.2,-.6,2.6,0),s.quadraticCurveTo(2.2,.6,1.2,.8),s.lineTo(-2,.8),s.closePath();let r=new Ye(s,{depth:1,bevelEnabled:!1});return r.rotateX(-Ht/2),ze(r,n,0,-.4,0,i),Q(3.6,.12,1.5,"#f4f4f0",0,.6,0,i),Q(1.4,.9,1.2,t,-.8,.7,0,i),Q(.05,.3,1,"#26375e",-.08,1.2,0,i),i.scale.setScalar(e),i}function jx(n={}){return bn(Oe(lr(n.hull||"#2f6fb8","#ffffff",1),4.6,n.L||10,-Ht/2,{W0:1.6,W:3}),.04)}function tE(){let n=new z,t=lr("#2f6fb8","#ffffff",1.5);n.add(t),xe(.07,.07,3.2,"#ffffff",.6,.7,0,t,6),xe(.06,.06,2.4,"#ffffff",-1.6,.7,0,t,6);let e=xe(.04,.04,2.4,"#ffffff",.6,2.2,0,t,5);return e.rotation.z=1,Q(.9,.5,.9,"#ef7a32",1.6,.7,0,t),Q(1.6,.35,1.2,"#5aa7d9",1.9,.85,0,n),bn(Oe(n,6.9,14.4,-Ht/2,{W0:2.4,W:4.2}),.04)}function eE(){let n=lr("#2f6fb8","#ffffff",1.6);xe(.07,.07,3.4,"#ffffff",.5,.7,0,n,6),xe(.04,.04,2,"#ffffff",.5,2.6,0,n,5).rotation.x=Ht/2;let t=zn(n,-1.55,1.05,.45);ze(new wt(.3,.3,.9,12),"#3a4660",0,0,0,t).rotation.x=Ht/2;for(let i of[-.47,.47])ze(new wt(.42,.42,.06,12),"#ef7a32",0,0,i,t).rotation.x=Ht/2;Q(.9,.45,.8,"#5aa7d9",.2,.7,.45,n),Q(.8,.3,.7,"#ffffff",.2,1.15,.45,n);let e=nE(n,-1.5,.7,-.4);return We(n,i=>{t.rotation.z=i*.8,e.move(i)}),bn(Oe(n,7.36,47,-Ht/2,{W0:2.56,W:9.34}),.04)}function nE(n,t,e,i){let s=zn(n,t,e,i);xe(.22,.26,.25,"#3a4660",0,0,0,s,10);let r=zn(s,0,.25,0);xe(.18,.18,.2,"#ef7a32",0,0,0,r,10);let o=zn(r,0,.2,0);Q(.14,1.4,.14,"#ef7a32",0,0,0,o);let a=zn(o,0,1.4,0);hi(.12,"#3a4660",0,0,0,a,8,6);let c=zn(a);Q(.12,1.4,.12,"#ef7a32",0,0,0,c);let l=zn(c,0,1.4,0);Q(.36,.08,.2,"#3a4660",0,0,0,l);for(let f of[-.08,.08])Q(.05,.22,.05,"#3a4660",.12,-.22,f,l);return{move:f=>{r.rotation.y=Math.sin(f*.5)*.8,o.rotation.z=.35+Math.sin(f*.9)*.25,a.rotation.z=-1.1+Math.sin(f*.9+1)*.35}}}function iE(){let n=lr("#ffffff","#e9eef4",1.35);return Q(.05,.45,1.5,"#2f5fb3",1.2,.3,0,n),Q(.05,.2,1.5,"#e2484d",1.2,.8,0,n),xe(.05,.05,1.3,"#999",-.9,1.6,0,n),Q(.8,.08,.14,"#f2c04b",-.9,2.9,0,n),Q(.06,.4,.4,"#2f5fb3",-1.95,.4,0,n),bn(Oe(n,6.21,122.3,-Ht/2,{W0:2.16,W:15}))}function sE(){let n=new z,t=new me;t.moveTo(-1.1,-.38),t.lineTo(.9,-.38),t.lineTo(1.45,0),t.lineTo(.9,.38),t.lineTo(-1.1,.38),t.closePath();let e=new Ye(t,{depth:.55,bevelEnabled:!1});e.rotateX(-Ht/2),ze(e,"#ffffff",0,-.2,0,n),Q(2.3,.1,.78,"#2f6fb8",.05,.12,0,n),Q(.9,.55,.6,"#f4f6f9",-.25,.35,0,n);let i=hi(.09,si("#ff3b3b"),-.35,1,-.12,n,8,6),s=hi(.09,si("#3b7bff"),-.35,1,.12,n,8,6);return xe(.03,.03,.1,"#9aa3b0",-.35,.9,0,n,5),We(n,r=>{let o=Math.sin(r*8)>0;i.visible=o,s.visible=!o}),bn(Oe(n,2.55,42.3,-Ht/2,{W0:.78,W:6.8}),.05)}function rE(){return bn(Oe(lr("#ff8a1a","#ffffff",.9),4.14,15,-Ht/2,{W0:1.44,W:4.24}),.05)}function oE(){let n=lr("#ffffff","#2f5fb3",1);return Q(.05,.3,1.5,"#2f5fb3",1.3,.3,0,n),bn(Oe(n,4.6,68,-Ht/2,{W0:1.6,W:12.4}))}function aE(n="#ffffff",t="#2f6fb8",e=!0){let i=new z,s=new me;s.moveTo(-1.1,-.42),s.lineTo(.5,-.42),s.quadraticCurveTo(1.05,-.3,1.3,0),s.quadraticCurveTo(1.05,.3,.5,.42),s.lineTo(-1.1,.42),s.closePath();let r=new Ye(s,{depth:.4,bevelEnabled:!1});if(r.rotateX(-Ht/2),ze(r,n,0,-.15,0,i),Q(2.3,.07,.86,t,-.02,.08,0,i),Q(.9,.3,.6,"#ffffff",-.35,.38,0,i),Q(.6,.14,.62,"#26375e",-.25,.45,0,i),e){xe(.03,.03,2.6,"#dfe3ea",.1,1.5,0,i,5);let o=new me;o.moveTo(0,0),o.lineTo(0,2.3),o.lineTo(-1.1,0),o.closePath(),ze(new Ai(o),new Pe({color:"#fdfdfd",side:de}),.05,.3,0,i)}return i}function cE(n={}){return bn(Oe(aE("#ffffff",n.band||"#2f6fb8",n.sail!==!1),2.4,12,-Ht/2,{W0:.86,W:4}),.04)}function lE(){let n=new z,t=new me;t.moveTo(-7,-1.35),t.lineTo(4.6,-1.35),t.quadraticCurveTo(7.4,-1.1,8.4,0),t.quadraticCurveTo(7.4,1.1,4.6,1.35),t.lineTo(-7,1.35),t.closePath();let e=new Ye(t,{depth:1.7,bevelEnabled:!1});e.rotateX(-Ht/2),ze(e,"#ffffff",0,-.75,0,n),ze(e,"#1f3a6e",0,-.78,0,n).scale.set(1.004,.2,1.01),Q(15,.14,2.72,"#2f6fb8",-.3,.62,0,n),[[12.4,2.5,-.6],[11.4,2.36,-.9],[9.8,2.2,-1.3],[7.4,1.9,-1.8]].forEach(([s,r,o],a)=>{let c=.95+a*.62;Q(s,.62,r,"#f6f8fb",o,c,0,n),Q(s+.02,.16,r+.02,"#5aa7d9",o,c+.3,0,n)}),Q(3.2,.08,1.3,"#7fd3f2",-2.6,3.44,0,n),Q(1.6,.5,1.5,"#f6f8fb",2.4,3.42,0,n),Q(1.62,.14,1.52,"#26375e",2.4,3.66,0,n),xe(.06,.06,1.2,"#d0d0d0",2.8,3.9,0,n,6),xe(.55,.68,1.4,"#d23b3b",-5.2,3.4,0,n,14),xe(.57,.57,.16,"#1f2d4d",-5.2,4.7,0,n,14);for(let s=0;s<7;s++)for(let r of[-1.3,1.3])Q(.72,.34,.24,"#ef7a32",-4.6+s*1.25,1.25,r,n);return n}function fE(){return bn(Oe(lE(),15.4,315.83,-Ht/2,{W0:2.72,W:43,H0:5.64,H:65}))}var sp,hE=()=>sp||(sp=Yo((n,t,e)=>{n.fillStyle="#5fb84a",n.beginPath(),n.roundRect(4,4,t-8,e-8,22),n.fill(),n.fillStyle="#ffe34a",n.beginPath(),n.moveTo(70,12),n.lineTo(32,70),n.lineTo(60,70),n.lineTo(46,118),n.lineTo(98,52),n.lineTo(68,52),n.lineTo(84,12),n.closePath(),n.fill()},128,128));function io(n,t,e,i,s,r,o){let a=new _t(new _e(t,t),new ee({map:hE(),transparent:!0}));return a.position.set(e,i,s),a.rotation.set(r,o,0),n.add(a),a}function uE(n={}){let t=n.big!==!1,e=lr("#2f6fb8","#ffffff",t?1.1:.95);return Q(3.2,.14,1.66,"#5fc25a",-.4,.02,0,e),t?(Q(2.6,.6,1.3,"#ffffff",-.2,1.25,0,e),Q(2.4,.18,.05,"#26375e",-.2,1.6,.66,e),Q(2.4,.18,.05,"#26375e",-.2,1.6,-.66,e),Q(2.5,.06,1.2,"#2c4f8a",-.2,1.88,0,e),io(e,.55,.75,1.55,.67,0,0),io(e,.55,.75,1.55,-.67,0,Ht)):(Q(1.3,.06,1.1,"#2c4f8a",-.8,1.62,0,e),io(e,.45,-.15,1.15,.62,0,0),io(e,.45,-.15,1.15,-.62,0,Ht)),io(e,.6,t?-1.1:-.8,t?1.95:1.69,0,-Ht/2,0),Q(.55,.42,1,"#3a4660",-1.75,.6,0,e),Q(.57,.07,1.02,si("#7fe08a"),-1.75,.78,0,e),Q(.57,.07,1.02,si("#7fe08a"),-1.75,.9,0,e),bn(Oe(e,4.6*(t?1.1:.95),n.L||40,-Ht/2,{W0:1.66*(t?1.1:.95),W:n.W||11}),.04)}function dE(n,t,e="#ffffff",i=512,s=160){return Yo((r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.fillStyle=e;let c=a*.72;r.font="bold "+c+'px "Noto Sans KR",sans-serif';let l=r.measureText(n).width;l>o*.9&&(c*=o*.9/l),r.font="bold "+Math.floor(c)+'px "Noto Sans KR",sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(n,o/2,a/2+2)},i,s)}function pE(){let n=new z,t=new me;t.moveTo(-2.4,-.85),t.lineTo(1.5,-.85),t.quadraticCurveTo(2.5,-.65,2.9,0),t.quadraticCurveTo(2.5,.65,1.5,.85),t.lineTo(-2.4,.85),t.closePath();let e=new Ye(t,{depth:.95,bevelEnabled:!1});e.rotateX(-Ht/2),ze(e,"#2f7d6a",0,-.4,0,n),Q(4.6,.1,1.6,"#e9eef2",.1,.55,0,n),Q(4.7,.12,1.72,"#f4f6f8",.1,.42,0,n),Q(1.1,1.05,1.3,"#ffffff",-1.75,.62,0,n),Q(.05,.26,1.1,"#26375e",-1.18,1.32,0,n),xe(.04,.04,.9,"#d0d0d0",-1.9,1.67,0,n,5);for(let r of[-.42,.42])ze(new wt(.42,.42,2.5,12),"#f4f6f8",.75,.95,r,n).rotation.z=Ht/2,ze(new wt(.44,.44,.22,12),"#7fae3b",.75,.95,r,n).rotation.z=Ht/2;xe(.07,.07,1.5,"#f2c04b",-.55,.6,.62,n,6);let i=zn(n,.75,1.55,0);xe(.04,.04,1.1,"#d0d0d0",0,0,0,i,5),Q(2.5,.75,.06,"#2b3550",0,1,0,i);let s=dE("메탄올 벙커링선","#2f7d6a");for(let r of[1,-1]){let o=new _t(new _e(2.3,.55),new ee({map:s}));o.position.set(0,1.375,.04*r),o.rotation.y=r>0?0:Ht,i.add(o)}return bn(Oe(n,5.3,90,-Ht/2,{W0:1.72,W:15}),.04)}function mE(){let n=new z;op(n,"#c8302f","#ffffff"),Q(6.2,3.2,4.2,"#f7f7f3",3.2,2.3,0,n),Q(4.4,1.1,4.6,"#f7f7f3",3.6,5.5,0,n),Q(.06,.45,4.2,"#26375e",5.83,5.8,0,n);for(let e=0;e<3;e++)Q(.06,.3,3.6,"#26375e",6.32,2.9+e*.85,0,n);xe(.07,.07,2.2,"#d0d0d0",3.2,6.6,0,n,6),hi(.55,"#ffffff",3.2,9,0,n),Q(4.2,.2,4.4,"#5a6170",-5.6,2.4,0,n);let t=new _t(new os(1,1.25,20),si("#f2c04b"));t.rotation.x=-Ht/2,t.position.set(-5.6,2.62,0),n.add(t);for(let e of[-1.7,1.7])Q(.3,2.6,.3,"#ef7a32",-8.2,2.3,e,n);return Q(.3,.3,3.7,"#ef7a32",-8.2,4.9,0,n),xe(.5,.6,1.6,"#c8302f",.2,2.3,0,n,10),bn(Oe(n,17.5,130,-Ht/2,{W0:4.6,W:24}))}function gE(){let n=new z;Q(7,1.3,4.4,"#f2c04b",0,.6,0,n),Q(2,1.6,4.4,"#ffffff",-2.6,1.9,0,n);for(let[s,r]of[[-3,-1.9],[3,-1.9],[-3,1.9],[3,1.9]])xe(.22,.22,5.3,"#d0d4da",s,-1.4,r,n,8);let t=zn(n,-2.3,1.9,0);xe(.35,.45,1.2,"#e2484d",0,0,0,t,8);let e=zn(t,0,1.1,0),i=Q(.2,.2,8,"#e2484d",0,0,0,e);return i.geometry.translate(0,0,4),i.position.z=0,e.rotation.x=-.9,We(n,s=>{t.rotation.y=Math.sin(s*.15)*.6}),Oe(n,7,148,-Ht/2,{W0:4.4,W:56})}function yE(){let n=new z;return Q(4.4,.7,1.9,"#3b4f9a",0,-.2,0,n),Q(1.1,1.1,1.6,"#ffffff",-1.8,.5,0,n),ze(new wt(.5,.55,2.8,10),"#f4f4f4",.6,.85,0,n).rotation.z=Ht/2,bn(Oe(n,4.4,80,-Ht/2,{W0:1.9,W:24}))}function _E(){let n=new z;return Q(4.2,.7,2.6,"#2f6fb8",0,-.35,0,n),Q(1.8,1.3,1.6,"#f4f6f9",-.9,.35,0,n),Q(1,1,1,"#ef7a32",.9,.35,0,n),bn(Oe(n,4.2,30,-Ht/2,{W0:2.6,W:10}),.04)}function xE(){let n=new z,t=new me;t.moveTo(-1.6,-.5),t.lineTo(1.3,-.5),t.lineTo(1.9,0),t.lineTo(1.3,.5),t.lineTo(-1.6,.5),t.closePath();let e=new Ye(t,{depth:.7,bevelEnabled:!1});return e.rotateX(-Ht/2),ze(e,"#2c3e8f",0,-.25,0,n),Q(3.2,.12,.96,"#ffffff",-.15,.45,0,n),Q(1.1,.75,.8,"#ffffff",-.8,.55,0,n),Q(.5,.35,.62,"#f2c94c",-.8,1.3,0,n),Q(1,.45,.75,"#d9434b",.5,.55,0,n),bn(Oe(n,3.5,80,-Ht/2,{W0:1,W:13}))}function EE(){let n=new z;Q(.9,.3,.45,"#e2484d",0,0,0,n);let t=(i,s,r)=>{let o=Ve({pose:"sit",color:s,swim:r,seat:.3});o.scale.setScalar(.42),o.position.set(i,.05,0),o.rotation.y=Ht/2,n.add(o)};t(-.05,"#2b3550");let e=ze(new li(.22,2.2,4,8),"#ffd23f",-2.6,.12,0,n);return e.rotation.z=Ht/2,["#2f9e9a","#ff7fa8","#2f6fb8","#ef7a32"].forEach((i,s)=>t(-1.8-s*.55,i,1+s%2)),n.add(new ci(new pe().setFromPoints([new S(-.45,.2,0),new S(-1.4,.2,0)]),new Hn({color:"#ffffff"}))),bn(Oe(n,4.4,9,-Ht/2,{W0:.45,W:1.2}),.05)}function vE(n={}){let t=new z;Q(1.4,.14,.36,n.color||"#ef7a32",0,0,0,t);let e=Ve({pose:"sit",color:"#2f6fb8",seat:.1});e.scale.setScalar(.3),e.rotation.y=Ht/2,t.add(e);let i=Q(.04,.04,1.3,"#2b3550",0,.32,0,t);return We(t,s=>{i.rotation.y=.5+Math.sin(s*2)*.4}),bn(Oe(t,1.4,4,-Ht/2,{W0:.36,W:.7}),.04)}function ME(n={}){let t=new z,e=n.color||"#e2484d";Q(3.6,.24,1.2,"#4a5568",-.7,.42,0,t);for(let r of[-2.1,-1.4,1.9])for(let o of[-.55,.55])ze(new wt(.3,.3,.2,10),"#1d2230",r,.3,o,t).rotation.x=Ht/2;Q(1.15,1.2,1.3,e,1.85,.42,0,t),Q(.05,.45,1.1,"#26375e",2.43,1.02,0,t);for(let r of[-.66,.66])Q(.6,.35,.04,"#26375e",1.85,1.15,r,t);let i=Oe(t,4.95,16,-Ht/2,{W0:1.3,W:2.5,H0:1.62,H:3.2}),s=Ve({pose:"sit",color:"#3b4f9a"});if(s.rotation.y=Ht/2,Of(s,i),s.position.set(1.75,.5,0),t.add(s),n.box!==!1){let r=Bf({size:"40ft",color:n.boxColor||cr[2]});r.rotation.y=Ht/2,Of(r,i),r.position.set(-.7,.66,0),t.add(r)}return i}var Ff;function bE(n,t,e,i,s,r){Ff||(Ff=Yo((l,f,h)=>{l.fillStyle="#2f86d0",l.fillRect(0,h*.72,f,h*.14),l.save(),l.translate(h*.36,h*.4),l.strokeStyle="#2f86d0",l.lineWidth=h*.06,l.lineCap="round";for(let d=0;d<3;d++){l.save(),l.rotate(d*Math.PI/3),l.beginPath(),l.moveTo(-h*.26,0),l.lineTo(h*.26,0),l.stroke();for(let u of[-1,1])l.beginPath(),l.moveTo(u*h*.15,0),l.lineTo(u*h*.22,-h*.07),l.moveTo(u*h*.15,0),l.lineTo(u*h*.22,h*.07),l.stroke();l.restore()}l.restore(),l.fillStyle="#1f5fa8",l.font="bold "+Math.round(h*.4)+'px "Noto Sans KR",sans-serif',l.textBaseline="middle",l.fillText("냉장",h*.74,h*.42)},512,200));let o=Math.min(t*.86,i*2.56),a=o/2.56,c=new ee({map:Ff,transparent:!0,depthWrite:!1});for(let l of[1,-1]){let f=new _t(new _e(o,a),c);f.position.set(-t*.04,e+i*.5,l*(s/2+.012)),f.rotation.y=l>0?0:Ht,n.add(f)}Q(.3,.42,s*.7,"#cfd6de",r+.15,e+i-.42,0,n);for(let l=0;l<3;l++)Q(.02,.06,s*.6,"#7a8696",r+.31,e+i-.34+l*.11,0,n)}function TE(){let n=new z;Q(3.4,1.8,1.5,"#f4f8fc",0,.3,0,n),Q(1.1,1.3,1.5,"#2f6fb8",2.3,.3,0,n),bE(n,3.4,.3,1.8,1.5,1.7);for(let[t,e]of[[-1.2,.65],[-1.2,-.65],[2.2,.65],[2.2,-.65]])ze(new wt(.32,.32,.25,8),"#333",t,.32,e,n).rotation.x=Ht/2;return Oe(n,4.55,9,-Ht/2,{W0:1.5,W:2.5,H0:2.1,H:3.6})}function wE(n={}){let t=new z;for(let s of[-1.3,-.45,.45,1.3])for(let r of[-.66,.66])ze(new wt(.22,.22,.16,10),"#1d2230",s,.22,r,t).rotation.x=Ht/2;Q(3.9,.18,1.36,"#2b3550",0,.26,0,t),Q(3.8,.3,1.5,"#e9eef2",0,.48,0,t),Q(3.62,.07,1.53,"#2f9e8a",0,.42,0,t);for(let s of[-1,1]){Q(.12,.3,1.3,"#ffd36b",s*1.96,.4,0,t),Q(.04,.07,1,si("#5fe0f5"),s*2.03,.5,0,t);for(let r of[-.6,.6])xe(.08,.08,.12,"#2b3550",s*1.78,.69,r,t,8)}let e=hi(.07,si("#7fe08a"),0,.66,.76,t,6,4),i=Oe(t,3.9,15,-Ht/2,{W0:1.53,W:3,H0:.78,H:1.7});if(n.box){let s=Bf({size:"40ft",color:cr[0]});s.rotation.y=Ht/2,Of(s,i),s.position.y=.78,t.add(s)}return We(i,s=>{e.visible=Math.sin(s*4)>-.6})}function SE(){let n=new z;Q(1.22,.12,.86,"#2b3550",0,0,0,n),Q(1.2,.3,.84,"#f4f6f8",0,.12,0,n),Q(1.24,.05,.88,si("#5fe0f5"),0,.32,0,n),xe(.12,.12,.12,"#2f9e9a",.45,.37,0,n,8);let t=hi(.07,si("#ffb347"),-.5,.45,0,n,6,4);return Q(.7,.36,.62,"#5aa7d9",-.05,.37,0,n),Q(.72,.06,.64,"#ffffff",-.05,.73,0,n),We(Oe(n,1.24,1.5,-Ht/2,{W0:.88,W:1,H0:.79,H:.9}),e=>{t.visible=Math.sin(e*5)>0})}function RE(){let n=new z;return Q(2.2,.34,.34,"#ffffff",0,0,0,n),Q(.5,.06,2.4,"#2f6fb8",.1,.12,0,n),Q(.3,.5,.06,"#2f6fb8",-1,.25,0,n),Q(.18,.04,.9,"#2f6fb8",-1,.25,0,n),Oe(n,2.2,37.6,-Ht/2,{W0:2.4,W:35.8,H0:.75,H:11.8})}function AE(){let n=new z,t="#2f5fb3",e=Rc(3);for(let[a,c]of[[-1.4,-1.5],[1.4,-1.5],[-1.4,2],[1.4,2]])Q(.32,8,.32,t,a,0,c,n);Q(3.2,.4,.4,t,0,3.2,-1.5,n),Q(3.2,.4,.4,t,0,3.2,2,n),Q(.5,.5,11.4,t,-1.2,8,-2.7,n),Q(.5,.5,11.4,t,1.2,8,-2.7,n),Q(3,.9,2.2,"#f2c04b",0,8.5,2.2,n);let i=Q(2.8,.5,1.2,"#e8eef5",0,7.6,-.5,n),s=Q(.06,1,.06,"#444",0,0,0,n),r=new _t(Gf,kf(e));r.rotation.y=Ht/2,r.castShadow=!0,n.add(r),We(n,a=>{let c=a%10/10,l=u=>u*u*(3-2*u),f,h;c<.25?(f=-.5-4.7*l(c/.25),h=6.6):c<.4?(f=-5.2,h=6.6-1.45*Math.sin((c-.25)/.15*Ht)):c<.65?(f=-5.2+4.7*l((c-.4)/.25),h=6.6):(f=-.5,h=6.6-5.67*Math.sin((c-.65)/.35*Ht)),i.position.z=f,r.position.set(0,h,f);let d=7.6-h;s.scale.y=Math.max(.05,d-.4),s.position.set(0,h+.43+(d-.4)/2,f)});let o=new z;return n.rotation.y=Ht,n.scale.setScalar(75/9.4),o.add(n),o}function CE(){let n=new z,t="#2f5fb3",e=Rc(4);for(let a of[-1.3,1.3])for(let c of[-3.1,3.1])Q(.3,4.2,.3,t,a,0,c,n);for(let a of[-3.1,3.1])Q(2.9,.3,.4,t,0,0,a,n),Q(2.9,.4,.4,t,0,3.9,a,n);for(let a of[-1.3,1.3])Q(.3,.4,6.6,t,a,3.9,0,n);let i=Q(2.4,.45,1.2,"#f2c04b",0,4.3,0,n),s=Q(.06,1,.06,"#444",0,0,0,n),r=new _t(Gf,kf(e));r.castShadow=!0,n.add(r),We(n,a=>{let c=-2.3+(Math.sin(a*.7)+1)*2.3;i.position.z=c;let l=.2+Math.max(0,Math.sin(a*1.4))*2.4;r.position.set(0,4.3-l-.43,c),s.scale.y=l,s.position.set(0,4.3-l/2,c)});let o=new z;return n.scale.setScalar(30/6.5),o.add(n),o}function Ac(n="#f4f4f4"){let t=new z;Q(.9,.3,.9,n,0,0,0,t);let e=[];for(let[i,s]of[[.8,.8],[-.8,.8],[.8,-.8],[-.8,-.8]])Q(.9,.08,.12,"#555",i/2,.12,s/2,t).rotation.y=Math.atan2(s,i),e.push(ze(new wt(.45,.45,.03,12),new ee({color:"#dfe6ee",transparent:!0,opacity:.7}),i,.25,s,t,!1));return We(t,i=>{t.position.y=Math.sin(i*1.3)*.1,e.forEach(s=>s.rotation.y=i*30)})}function PE(){return Oe(Ac(),2.5,1,0)}function LE(n={}){let t=new z;if(n.style==="오오아이"){Q(1.1,.9,.9,"#e8ecf1",0,0,0,t);for(let e of[-1,1])Q(1.9,.05,.9,"#2a4f9a",e*1.55,.42,0,t);ze(new wt(.18,.28,.3,12),"#c9d1db",0,-.1,0,t)}else{Q(1,1.2,1,"#e9d9a6",0,-.6,0,t);for(let e of[-1,1])Q(2.6,.08,1.1,"#3f62b8",e*1.9,-.04,0,t)}return We(t,e=>{t.rotation.y=e*.1}),Oe(t,n.style==="오오아이"?5:6.4,n.style==="오오아이"?5:6,0)}function IE(){let n=new z,t=(r,o,a,c=0,l=0,f=0)=>ze(r,o,c,l,f,a),e=(r,o,a,c,l,f,h,d)=>Q(r,o,a,c,l,f,h,d);for(let r of[-.37,.37])t(new li(.19,2.32,4,10),"#2b3038",n,0,.1,r).rotation.z=Ht/2;e(1.9,.3,.98,"#d7303a",.05,.18,0,n),e(.55,.24,.98,"#d7303a",1.1,.18,0,n).rotation.z=-.3,e(1,.08,.8,"#24282f",0,.48,0,n);let i=zn(n,1.55,.18,0);t(new wt(.19,.19,.94,12),"#1d2128",i).rotation.x=Ht/2;for(let r=0;r<6;r++){let o=e(.05,.14,.92,"#3a4150",0,0,0,i);o.position.set(Math.cos(r)*.2,Math.sin(r)*.2,0),o.rotation.z=r}let s=zn(n,-1.1,.28,0);return e(.7,.34,.9,"#f2c94c",0,0,0,s),e(.24,.12,.28,"#ffffff",-.25,.56,0,n),t(new on(.06,8,6),si("#5fe0f5"),n,.15,.6,0),We(n,r=>{i.rotation.z=-r*3}),bn(Oe(n,3.2,3.84),.03)}function DE(){let n=new z;for(let o of[-.78,.78])ze(new wt(.3,.3,3,10),"#ffffff",0,.05,o,n).rotation.z=Ht/2,ze(new wt(.31,.31,.4,10),"#ef7a32",1.3,.05,o,n).rotation.z=Ht/2;Q(2.3,.18,1.9,"#f4f4f4",-.3,.32,0,n);let t=zn(n,1.35,.35,0);Q(1.5,.08,1.2,"#2b3550",.55,0,0,t);for(let o of[-.62,.62])Q(1.5,.22,.06,"#ef7a32",.55,0,o,t);t.rotation.z=-.42;let e=zn(n,-.55,.5,0),i=new rs(new Qr(new ye(1.3,.9,1.3)),new Hn({color:"#3a4660"}));i.position.y=.45,e.add(i);let s=Q(1.24,1,1.24,"#9fb0c0",0,0,0,e);s.scale.y=.4;for(let[o,a]of[[-1.25,-.75],[-1.25,.75],[.15,-.75],[.15,.75]])Q(.06,1.1,.06,"#9aa3b0",o,.42,a,n);Q(1.7,.06,1.7,"#2c4f8a",-.55,1.52,0,n),xe(.05,.05,.9,"#9aa3b0",.5,.42,0,n,6),Q(.32,.22,.3,"#ffffff",.55,1.32,0,n);let r=xe(.14,.14,.14,"#2f9e9a",.5,1.55,0,n,10);return hi(.08,si("#7fe08a"),-.2,1.62,0,n,6,4),We(n,o=>{r.rotation.y=o*4}),bn(Oe(n,4.3,4),.04)}function HE(){let n=new z;Q(.9,.55,1.2,"#f2c04b",0,-.28,0,n);for(let e of[-1,1])ze(new wt(.14,.14,.35,8),"#26375e",e*.55,.07,-.4,n).rotation.x=Ht/2;Q(.3,.14,.06,"#26375e",0,.05,.61,n),We(n,e=>{n.position.y=Math.sin(e)*.05});let t=new z;return n.scale.setScalar(1.5/1.2),t.add(n),t}function UE(){let n=new z;Q(.6,.3,.34,"#f2c04b",0,.32,0,n);let t=[];for(let[e,i]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14]])t.push(Q(.06,.32,.06,"#3b4f9a",e,0,i,n));return Q(.18,.16,.16,"#26375e",.32,.5,0,n),We(n,e=>t.forEach((i,s)=>{i.rotation.z=Math.sin(e*6+s%2*Ht)*.15})),Oe(n,.68,1)}function NE(){let n=new z;xe(.35,.4,.6,"#ef7a32",0,0,0,n);let t=zn(n,0,.6,0);Q(.3,1.8,.3,"#ef7a32",0,0,0,t);let e=zn(t,0,1.8,0);Q(1.6,.26,.26,"#ef7a32",.8,0,0,e),Q(.2,.4,.4,"#555",1.6,-.3,0,e),We(n,s=>{n.rotation.y=-Ht/2+Math.sin(s*.9)*.6,t.rotation.z=Math.sin(s*1.2)*.25,e.rotation.z=-.5+Math.sin(s*1.5)*.3});let i=new z;return n.scale.setScalar(2.5/2.66),i.add(n),i}function zE(){let n=new z;Q(1,.5,5,"#4a5568",0,0,0,n);let t=[];for(let e=0;e<4;e++)t.push(Q(.6,.35,.6,"#5aa7d9",0,.5,0,n));return We(n,e=>t.forEach((i,s)=>{i.position.z=-2.3+(e*.7+s*1.2)%4.6}))}function FE(n={}){let t=new z;xe(.07,.07,2.2,"#5a6170",0,0,0,t,6);let e=zn(t,0,2.2,0);if(Q(.45,.3,.7,"#f4f4f4",0,-.15,0,e),ze(new wt(.12,.12,.08,10),"#1d2740",0,-0,.38,e).rotation.x=Ht/2,hi(.06,si("#ff4b4b"),.18,0,.3,e,6,4),n.cone){let r=new Ue(1.25,4.2,18,1,!0);r.translate(0,-4.2/2,0),r.rotateX(-Ht/2);let o=new _t(r,new ee({color:"#7ff0c8",transparent:!0,opacity:.22,depthWrite:!1,side:de}));o.rotation.x=.35,e.add(o)}We(t,s=>{e.rotation.y=Math.sin(s*.4)*.6});let i=new z;return t.scale.setScalar(4/2.35),i.add(t),i}function OE(){let n=new z;xe(.06,.06,1.6,"#d0d0d0",0,0,0,n);let t=Q(1.1,.1,.16,"#f2c04b",0,1.55,0,n);We(n,i=>{t.rotation.y=i*1.5});let e=new z;return n.scale.setScalar(2/1.1),e.add(n),e}function BE(){let n=new z;xe(.08,.08,1.2,"#d0d0d0",0,0,0,n);let t=xe(.35,.35,.3,"#2f9e9a",0,1.2,0,n);return We(n,e=>{t.rotation.y=e*4}),n}function GE(){let n=new z;Q(.5,.45,1,"#e8ecf1",0,-.22,0,n);for(let e of[-.3,.3])ze(new wt(.13,.13,.16,12),"#111a2c",-.3,0,e,n).rotation.z=Ht/2;Q(.06,3,.06,"#9aa3ad",.1,.2,0,n);let t=new z;return n.rotation.y=Ht/2,n.scale.setScalar(.6),n.position.y=.22*.6,t.add(n),t}function kE(){let n=new z;Q(.1,1.8,.1,"#9aa3ad",0,0,0,n);let t=zn(n,0,1.9,0);Q(.45,.35,.35,"#f4f6f9",0,-.17,0,t),hi(.12,"#111a2c",.2,0,0,t,10,8),We(n,i=>{t.rotation.y=Math.sin(i*.5)*1.2});let e=new z;return n.scale.setScalar(2.5/2.08),e.add(n),e}function VE(){let n=new z;ze(new wt(.55,.7,.8,14),"#f2c230",0,0,0,n),Q(.08,1.6,.08,"#555",0,.3,0,n);let t=Q(1,.05,.7,"#24395f",0,1.5,0,n);return t.rotation.x=-.5,ze(new wt(.03,.03,.9,5),"#555",.35,2.2,0,n),We(n,e=>{n.position.y=Math.sin(e*1.2)*.06,n.rotation.z=Math.sin(e*.9)*.05}),n}function WE(n={}){let t=new z,e=n.color||"#f2c04b";xe(.62,.82,.8,e,0,.12,0,t),xe(.86,.86,.12,"#2b3550",0,-.2,0,t),xe(.1,.1,2.2,"#999",0,1.2,0,t),Q(.8,.06,.6,"#3f62b8",0,2.1,0,t).rotation.z=.4;let i=hi(.18,si("#fff6a0"),0,3.35,0,t);We(t,r=>{i.visible=Math.sin(r*3)>0,t.position.y=Math.sin(r*1.1)*.08});let s=new z;return t.scale.setScalar(5/3.55),s.add(t),s}function XE(){let n=new z;xe(.9,.7,.8,"#f2c04b",0,-.3,0,n,10),xe(.12,.12,1.6,"#d0d4da",0,.5,0,n,6),Q(.5,.35,.5,"#26375e",0,2.1,0,n);for(let e=0;e<3;e++){let i=new _t(new wt(.03,.03,9,4),new ee({color:"#7fd3ff",transparent:!0,opacity:.6,depthWrite:!1}));i.geometry.translate(0,4.5,0),i.position.y=2.4,i.rotation.z=.25*Math.cos(e*2.1),i.rotation.x=.25*Math.sin(e*2.1),n.add(i)}We(n,e=>{n.position.y=Math.sin(e*1.1)*.06});let t=new z;return n.scale.setScalar(4/2.75),t.add(n),t}function qE(){let n=new z;xe(.12,.2,6.2,"#d6dce6",0,0,0,n);for(let e of[0,2.1,4.2])Q(.18,.9,.45,"#ffffff",Math.cos(e)*.3,5.2,Math.sin(e)*.3,n).rotation.y=-e;let t=new z;return n.scale.setScalar(25/6.2),t.add(n),t}function YE(){let n=new z;Q(.5,1.4,.4,"#7fae3b",0,0,0,n),io(n,.42,0,1,.21,0,0);let t=hi(.1,si("#b8ff7a"),0,1.52,0,n,6,4);We(n,i=>{t.visible=Math.sin(i*4)>-.3});let e=new z;return n.scale.setScalar(1.8/1.62),e.add(n),e}function ZE(){let n=new z;Q(1.3,1.7,.9,"#6b7382",0,0,0,n),Q(1.4,.12,1,"#4a5160",0,1.7,0,n);let t=new _t(new _e(.8,.8),new ee({map:Yo((i,s,r)=>{i.fillStyle="#6b7382",i.fillRect(0,0,s,r),i.fillStyle="#ffffff",i.fillRect(46,18,10,26),i.fillRect(72,18,10,26),i.beginPath(),i.roundRect(32,42,64,40,10),i.fill(),i.fillRect(58,80,12,30)},128,128)}));t.position.set(0,1.05,.46),n.add(t),hi(.08,si("#7fe08a"),.45,1.45,.46,n,6,4);let e=new z;return n.scale.setScalar(2/1.82),e.add(n),e}function JE(){let n=new z;for(let s of[0,2.1,4.2])Q(.12,3.6,.12,"#c9ced6",Math.cos(s),0,Math.sin(s),n).rotation.z=Math.cos(s)*-.2;ze(new Ue(1.1,1.4,10),"#f2c04b",0,3.6,0,n).rotation.x=Ht,xe(1.1,1.1,.6,"#f2c04b",0,4.3,0,n);let t=Rc(2),e=[];for(let s=0;s<18;s++)e.push({m:ze(new on(.07,5,4),"#c98a4a",0,0,0,n,!1),o:t(),a:t()*6.3,rr:t()*1.2});We(n,s=>e.forEach(r=>{let o=(s*.6+r.o)%1;r.m.position.set(Math.cos(r.a)*r.rr*o*2,2.9-o*2.9,Math.sin(r.a)*r.rr*o*2)}));let i=new z;return n.scale.setScalar(5/4.9),i.add(n),i}function $E(){let n=new z;return ze(new wt(.32,.32,2.4,10),"#f2c04b",0,0,0,n).rotation.z=Ht/2,Q(.06,.05,2.4,"#f2c04b",0,-.025,0,n),hi(.32,"#f2c04b",1.2,0,0,n,10,8),We(n,t=>{n.rotation.z=Math.cos(t*.9)*.25,n.position.y=Math.sin(t*.9)*.3}),Oe(n,2.4,2)}var fi={hmm:"HMM 24,000TEU급(HMM Algeciras) 전장 399.9m",ane:"메탄올 추진 컨테이너선 Ane Mærsk(16,000TEU급) 전장 350m",msc:"MSC 벨리시마(부산 준모항 운영 크루즈) 전장 약 315.8m · 폭 43m · 높이 65m",kcg:"해경 3000톤급 경비함(부산 3001함, 2024 인도) 길이 122.3m · 폭 15m. 높이는 그림 단면 비율(가정)",kcgb:"해경 신형 경비정(2022) 길이 42.3m · 폭 6.8m. 높이는 그림 단면 비율(가정)",rescue:"해경 신형 연안구조정(창원 S-59, 2024) 길이 15m · 폭 4.24m. 높이는 그림 단면 비율(가정)",guide:"국가어업지도선 무궁화25호(1,149톤) 전장 68m · 전폭 12.4m. 높이는 그림 단면 비율(가정)",wtiv:"한화오션 인도 해상풍력 설치선(2025) 길이 148m · 폭 56m. 높이·다리 길이는 가정",ferry:"부산항만공사 전기 여객선 e-Green 길이 40m · 폭 11m. 높이는 그림 단면 비율(가정)",seiner:"대형선망 본선(총톤수 214톤 기준선) 수선 길이 46.76m · 폭 9.34m. 높이는 그림 단면 비율(가정)",fisher10:"연안·근해 어선 회귀식 기준 10톤급 평균 길이 약 14.4m. 폭 4.2m는 가정",fisher5:"같은 회귀식 기준 5톤급 평균 길이 약 10m. 폭 3m는 가정",koai:"코아이 제공 사양: 길이 3.84 × 폭 1.36 × 높이 0.93m",iso:"ISO 표준 컨테이너 치수"},Ae=n=>"가정값: "+n,re=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]});var Vf=[re("ship.container","선박","컨테이너선","미래상(자율하역·녹색해운·자율운항·북극항로)","종류마다 색과 장비가 다름. 길이는 종류별 기준값",Qx,[{label:"초대형",o:{kind:"초대형"},basis:fi.hmm+", 폭 61m, 형깊이 33.2m"},{label:"메탄올 추진",o:{kind:"메탄올"},basis:fi.ane+", 폭 53.5m. 높이는 HMM과 같은 단면 비율(가정)"},{label:"자율운항(센서)",o:{kind:"자율운항"},basis:Ae("170 × 27m(중형 컨테이너선 크기로 가정)")},{label:"북극항로(쇄빙형)",o:{kind:"쇄빙형"},basis:Ae("200 × 32m(내빙 컨테이너선 크기로 가정)")}]),re("ship.cruise","선박","크루즈선","미래상(크루즈 관광)","흰 선체, 층층 객실, 빨간 굴뚝",fE,null,fi.msc),re("ship.icebreaker","선박","쇄빙연구선","미래상(북극항로 상세)","빨간 선체, 앞 흰 상부구조, 뒤 헬기갑판과 A프레임",mE,null,Ae("130 × 24m. 차세대 쇄빙연구선은 총톤수 1만6,560톤(아라온호 7,507톤의 두 배 이상)으로 알려졌으나 길이는 찾지 못함")),re("ship.bunker","선박","메탄올 벙커링선","미래상(녹색해운항로)","녹색 선체, 연료 탱크 둘, 이름판",pE,null,Ae("90 × 15m(소형 연료공급선 크기로 가정)")),re("ship.eferry","선박","전기 여객선","미래상(섬 생활교통)","번개 표시, 초록 띠, 태양광 지붕, 배터리함",uE,[{label:"여객선",o:{}},{label:"작은 배",o:{big:!1,L:20,W:6},basis:Ae("20 × 6m")}],fi.ferry),re("ship.patrol","선박","해경 경비함","미래상(AI 해양감시)","흰 선체, 파랑·빨강 띠, 레이더 마스트",iE,null,fi.kcg),re("ship.patrolBoat","선박","해경 경비정","입주기업 장면(인터버드)","흰 선체, 파란 띠, 번갈아 켜지는 경광등",sE,null,fi.kcgb),re("ship.rescue","선박","구조정","미래상(AI 해양감시)","주황 선체",rE,null,fi.rescue),re("ship.guidance","선박","어업지도선","미래상(AI 조업 안전)","흰 선체, 파란 조타실과 띠",oE,null,fi.guide),re("ship.seiner","선박","조업선(로봇팔)","미래상(어획량 자원관리)","그물 드럼과 로봇팔이 움직임",eE,null,fi.seiner),re("ship.fisher","선박","연안 어선","미래상(위판장)","돛대·붐·어창 상자",tE,null,fi.fisher10),re("ship.small","선박","소형선","미래상(여러 장면)","가장 기본이 되는 작은 배. 선체 색을 고름",jx,[{label:"파랑",o:{}},{label:"청록",o:{hull:"#2f9e9a"}},{label:"보라",o:{hull:"#7a3fb0"}}],fi.fisher5),re("ship.cargo","선박","연안 화물선","입주기업 장면(인터버드)","남색 선체, 흰 갑판, 빨간 화물",xE,null,Ae("80 × 13m")),re("ship.wtiv","선박","해상풍력 설치선","미래상(해상풍력 상세)","다리를 내리고 크레인이 돎. 다리 길이는 원래 장면보다 줄임",gE,null,fi.wtiv),re("ship.barge","선박","운반선(풍력 기자재)","미래상(해상풍력 상세)","타워 부재를 싣고 지원항만과 설치선을 오감",yE,null,Ae("80 × 24m")),re("ship.feed","선박","급이선","입주기업 장면(아가비타)","파란 선체, 주황 사료 탱크",_E,null,Ae("30 × 10m")),re("ship.yacht","선박","요트","미래상(마리나)","돛 있음과 없음",cE,[{label:"돛 있음",o:{}},{label:"돛 없음",o:{sail:!1}},{label:"빨간 띠",o:{band:"#e2484d"}}],Ae("12 × 4m")),re("ship.banana","선박","바나나보트","미래상(해양레저 상세)","수상오토바이가 끌고 넷이 탐",EE,null,Ae("전체 9m, 폭 1.2m")),re("ship.kayak","선박","카약","미래상(해양레저 상세)","노를 저음",vE,[{label:"주황",o:{}},{label:"청록",o:{color:"#2f9e9a"}},{label:"노랑",o:{color:"#f2c04b"}}],Ae("4 × 0.7m")),re("vehicle.truck","차량","컨테이너 트럭","미래상(자율하역)","운전자와 40피트 컨테이너. 트럭 색을 고름",ME,[{label:"빨강",o:{}},{label:"주황",o:{color:"#ef7a32"}},{label:"청록",o:{color:"#2f9e9a"}},{label:"빈 트레일러",o:{box:!1}}],Ae("길이 16m · 폭 2.5m · 운전석 높이 3.2m(컨테이너 포함 약 4m)")),re("vehicle.reefer","차량","냉동탑차","미래상(수산물 유통)","눈송이와 「냉장」 표시",TE,null,Ae("9 × 2.5 × 3.6m")),re("vehicle.agv","차량","무인 이송장비(AGV)","미래상(자율하역)","운전석 없는 납작한 양방향 운반차",wE,[{label:"빈 차",o:{}},{label:"40피트 적재",o:{box:!0}}],Ae("15 × 3 × 1.7m")),re("vehicle.amr","차량","위판장 이송 로봇","미래상(부두 ↔ 위판장)","상자를 싣고 다니는 작은 로봇",SE,null,Ae("1.5 × 1.0 × 0.9m")),re("vehicle.plane","차량","비행기","미래상(크루즈 관광)","흰 동체와 파란 날개",RE,null,Ae("길이 37.6m · 날개 폭 35.8m · 높이 11.8m(중형 여객기 크기로 가정)")),re("equip.container","장비","컨테이너","미래상(항만)","표준 치수. 색 일곱 가지",Bf,[{label:"20피트",o:{}},{label:"40피트",o:{size:"40ft",color:cr[2]}},...cr.slice(1).map((n,t)=>({label:["청록","남색","노랑","연두","자주","하늘"][t],o:{color:n}}))],fi.iso),re("equip.sts","장비","안벽 크레인","미래상(자율하역)","붐이 정면(바다) 쪽. 트롤리가 하역을 되풀이",AE,null,Ae("높이 75m")),re("equip.yard","장비","장치장 크레인","미래상(자율하역)","레일식 자동화 크레인. 트롤리와 집게가 움직임",CE,null,Ae("레일 간격 30m")),re("equip.drone","장비","드론","미래상 · 오오아이 장면","프로펠러가 돌고 떠 있음",PE,null,Ae("폭 1m")),re("equip.satellite","장비","위성","미래상 · 오오아이 장면","두 가지 모양",LE,[{label:"미래상",o:{}},{label:"오오아이 장면",o:{style:"오오아이"}}],Ae("태양전지판 포함 폭 5~6m")),re("equip.koai","장비","수거로봇(코아이)","입주기업 장면(코아이)","붉은 선체, 쌍동 부력체, 앞쪽 드럼이 돎",IE,null,fi.koai),re("equip.debrisBot","장비","수거로봇(미래상)","미래상(해양쓰레기 자율 수거)","경사 수거판, 적재함, 회전 카메라",DE,null,Ae("4m")),re("equip.rov","장비","수중 점검 로봇(ROV)","미래상(해상풍력 유지관리)","노란 몸체와 추진기 둘",HE,null,Ae("1.5m")),re("equip.patrolRobot","장비","순찰 로봇","미래상(자율운항 기관실)","네 다리로 걸음",UE,null,Ae("1m")),re("equip.arm","장비","로봇팔","미래상(수산물 가공)","돌고 굽히며 집는 동작",NE,null,Ae("높이 2.5m")),re("equip.conveyor","장비","컨베이어","미래상(위판장·가공)","상자가 흘러감",zE,null,Ae("5m")),re("equip.cctv","장비","CCTV","미래상(위판장)","좌우로 돌아봄. 시야 원뿔을 켤 수 있음",FE,[{label:"기본",o:{}},{label:"시야 원뿔",o:{cone:!0}}],Ae("기둥 포함 4m")),re("equip.radar","장비","레이더","미래상(선박 마스트)","노란 안테나가 돎",OE,null,Ae("안테나 폭 2m")),re("equip.lidar","장비","라이다","미래상(자율운항선)","센서 머리가 돎",BE,null,Ae("높이 1.5m")),re("equip.stereoCam","장비","수중 스테레오 카메라","입주기업 장면(아가비타)","렌즈 둘이 정면",GE,null,Ae("본체 0.6m")),re("equip.ptz","장비","물 위 회전 카메라","입주기업 장면(아가비타)","머리가 좌우로 돎",kE,null,Ae("높이 2.5m")),re("equip.controlBuoy","장비","관제 부이","입주기업 장면(아가비타)","태양광판과 안테나, 물결에 흔들림",VE,null,Ae("높이 약 3m")),re("equip.lightBuoy","장비","등부표","미래상(기후·해양 예측)","불빛이 깜빡이고 흔들림",WE,null,Ae("높이 5m")),re("equip.floatLidar","장비","부유식 라이다","미래상(해상풍력 상세)","위로 쏘는 빔 셋",XE,null,Ae("높이 4m(빔 제외)")),re("equip.tower5g","장비","5G 기지국","미래상(자율운항 상세)","안테나 판 셋",qE,null,Ae("높이 25m")),re("equip.charger","장비","전기선박 충전기","미래상(섬 생활교통)","번개 표시와 불빛",YE,null,Ae("높이 1.8m")),re("equip.shorePower","장비","육상전원 공급 장치","미래상(녹색해운항로)","플러그 그림과 녹색 불빛",ZE,null,Ae("높이 2m")),re("equip.feeder","장비","자동 사료 투입기","미래상(스마트양식)","깔때기에서 사료가 떨어짐",JE,null,Ae("높이 5m")),re("equip.glider","장비","수중 글라이더","미래상(기후·해양 예측)","오르내리며 미끄러짐",$E,null,Ae("2m"))];var{put:mn,B:ie,C:ui,S:Ns,G:Ci,seeded:ap,addTick:cs,tex:cp,mat:fr}=ii,oe=Math.PI,KE=n=>fr(n,{side:de}),so=(n,t=1)=>new ee({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:de}),hn='"Noto Sans KR",sans-serif';function qf(n,t,e){let i=cp(()=>{},n,t),s=i.userData.canvas.getContext("2d"),r=null;return{t:i,upd(o){let a=JSON.stringify(o);a!==r&&(r=a,e(s,n,t,o),i.needsUpdate=!0)}}}function Zo(n,t,e,i,s,r){n.beginPath(),n.roundRect(t,e,i,s,r)}function Wf(n="#2b2b2b"){return new ci(new pe().setFromPoints([new S,new S]),new Hn({color:n}))}var Xf=(n,t)=>{n.geometry.setFromPoints(t),n.geometry.computeBoundingSphere()};function ls(n){let{L:t,Bm:e,T:i,deck:s,hw:r,top:o="#f4f5f2",bottom:a="#b3262c",deckC:c="#8a9096",rake:l=3,N:f=44,extra:h=[]}=n,d=[];for(let I=0;I<=f;I++)d.push(I/f);h.forEach(I=>d.push(I)),d.sort((I,v)=>I-v);let u=I=>{let v=r(I),b=Math.max(0,(I-.55)/.45),U=Math.pow(Math.max(0,1-b),.9),V=-i+(I<.12?(.12-I)/.12*i*.55:0),q=s(I),R=v*(I>.55?U:1),D=[[v,q],[v*.985,0],[R*.93,V*.5],[R*.72,V*.88],[0,V]],B=Math.max(0,(I-.8)/.2);return D.map(([k,$])=>[k,$,-l*B*(q-$)/(q-V+1e-6)])},g=[],y=[],p=(I,v,b,U,V)=>I.push(...v,...b,...U,...v,...U,...V);for(let I=0;I<d.length-1;I++){let v=d[I],b=d[I+1],U=-t/2+v*t,V=-t/2+b*t,q=u(v),R=u(b);for(let D of[1,-1])for(let B=0;B<4;B++){let k=($,F,G)=>[D*$[G][0],$[G][1],F+$[G][2]];p(B===0?g:y,k(q,U,B),k(R,V,B),k(R,V,B+1),k(q,U,B+1))}}let m=new z,x=(I,v)=>{let b=new pe;b.setAttribute("position",new te(I,3)),b.computeVertexNormals();let U=mn(b,KE(v),0,0,0,m);return U.castShadow=!1,U.userData.noCast=!0,U},_=u(0),E=-t/2,w=[],M=[];for(let I of[1,-1]){p(w,[0,_[0][1],E],[I*_[0][0],_[0][1],E],[I*_[1][0],0,E],[0,0,E]);for(let v=1;v<4;v++)p(M,[0,_[v][1],E],[I*_[v][0],_[v][1],E],[I*_[v+1][0],_[v+1][1],E],[0,_[v+1][1],E])}g.push(...w),y.push(...M);let A=[];for(let I=0;I<d.length-1;I++){let v=d[I],b=d[I+1],U=-t/2+v*t,V=-t/2+b*t,q=u(v)[0],R=u(b)[0];p(A,[-q[0],q[1],U],[q[0],q[1],U],[R[0],R[1],V+R[2]],[-R[0],R[1],V+R[2]])}return x(g,o),x(y,a),x(A,c),m.userData.prof=u,m}function hr(n,{L:t,hw:e,deck:i,s0:s,s1:r,h:o=1.1,out:a="#f4f5f2",inn:c="#3f8a55",rail:l="#ffffff",gaps:f=[],step:h=.02}){for(let d of[1,-1])for(let u=s;u<r-1e-6;u+=h){let g=u,y=Math.min(r,u+h);if(f.some(([I,v,b])=>b===d&&g<v&&y>I))continue;let p=-t/2+g*t,m=-t/2+y*t,x=d*(e(g)-.06),_=d*(e(y)-.06),E=Math.hypot(m-p,_-x),w=i((g+y)/2),M=[fr(d>0?a:c),fr(d>0?c:a),fr(l),fr(l),fr(a),fr(a)],A=new _t(new ye(.1,o,E+.02),M);A.position.set((x+_)/2,w+o/2,(p+m)/2),A.rotation.y=Math.atan2(_-x,m-p),A.castShadow=A.receiveShadow=!0,n.add(A),ie(.18,.06,E+.02,l,(x+_)/2,w+o,(p+m)/2,n).rotation.y=A.rotation.y}}function lp(n={}){let t=new z,e=n.color||"#2f6fb8";ie(.55,.7,.55,"#5a6170",0,0,0,t),ie(.7,.06,.7,"#3a4150",0,0,0,t);let i=Ci(t,0,.92,0),s=Ci(i),r=mn(new wt(.25,.25,.08,24),e,-.07,0,0,s);r.rotation.z=oe/2;let o=mn(new wt(.25,.25,.08,24),e,.07,0,0,s);o.rotation.z=oe/2,mn(new wt(.17,.17,.08,20),"#1d2230",0,0,0,s).rotation.z=oe/2;for(let c=0;c<6;c++){let l=ie(.02,.22,.03,"#dfe5ec",-.11,-.11,0,s);l.rotation.x=c*oe/3,l.position.set(-.115,Math.cos(c*oe/3)*0,0)}mn(new wt(.12,.12,.22,14),"#26303f",.22,.92,0,t).rotation.z=oe/2,ie(.08,.3,.08,"#5a6170",0,.65,-.3,t);let a=mn(new wt(.05,.05,.26,10),"#e9eef3",0,1,-.34,t);return a.rotation.z=oe/2,t.userData.drum=s,t.userData.lineIn=new S(0,1,-.38),cs(t,(c,l)=>{s.rotation.x-=l*(n.speed??6)})}function fp(n={}){let t=new z;ie(1.6,.8,.9,"#7f8a96",0,0,0,t),ie(1.7,.05,1,"#5a6170",0,.8,0,t);let e=Ci(t,0,1.05,-.35);ie(.5,.35,.45,"#2f6fb8",0,-.2,0,e);let i=mn(new wt(.13,.13,.32,16),"#e9eef3",0,.12,-.08,e),s=mn(new wt(.13,.13,.32,16),"#e9eef3",0,.12,.18,e);i.rotation.z=s.rotation.z=oe/2,mn(new wt(.09,.09,.2,12),"#26303f",.3,0,.05,e).rotation.z=oe/2;let r=Ci(t,.55,.85,.25);for(let o=0;o<3;o++)ui(.09,.09,.5,"#f4f5f2",o*.2,0,0,r,8),ui(.012,.012,.7,"#2b2b2b",o*.2,.5,0,r,4),Ns(.03,"#e2484d",o*.2,1.22,0,r,6,4);for(let o=0;o<4;o++)Ns(.18,"#ff7a1a",-.55+o%2*.38,1+Math.floor(o/2)*.3,.2,t,10,8);return t.userData.lineOut=new S(0,1.2,-.55),cs(t,(o,a)=>{n.run!==!1&&(i.rotation.x-=a*9,s.rotation.x+=a*9)})}function hp(n={}){let t=new z,e=n.kind||"고정형";ie(.06,.25,.06,"#c9ced6",0,0,0,t);let i=Ci(t,0,.3,0);if(i.rotation.x=(n.tilt??25)*oe/180,e==="광각"){Ns(.11,"#f4f5f2",0,0,0,i,14,10);let r=mn(new on(.1,16,10,0,oe*2,0,oe/2),new Pe({color:"#1d2a44",transparent:!0,opacity:.75}),0,0,.04,i);r.rotation.x=oe/2}else if(ie(.13,.13,.3,"#f4f5f2",0,-.065,0,i),ie(.17,.02,.34,"#e9edf2",0,.07,.02,i),mn(new wt(.045,.045,.02,16),"#1d2a44",0,0,.16,i).rotation.x=oe/2,e==="줌"){let r=ie(.012,.09,.012,"#2b3550",.02,-.04,.172,i);cs(t,o=>{r.rotation.z=Math.sin(o*2)*.9})}let s=Ns(.012,so("#ff3b3b"),.05,.05,.1,i,6,4);return cs(t,r=>{s.visible=Math.sin(r*4)>0}),t.userData.head=i,t}function up(n,t,e){let i=n*Math.tan(t*oe/360),s=new Ue(i,n,20,1,!0);s.translate(0,-n/2,0),s.rotateX(-oe/2);let r=new _t(s,so(e,.13));return r.castShadow=!1,r.userData.noShadow=!0,r.userData.fx=!0,r}function Jo(n,t="#5fe0f5"){let e=cp((s,r,o)=>{s.clearRect(0,0,r,o),s.fillStyle="rgba(15,28,58,.85)",Zo(s,0,0,r,o,18),s.fill(),s.strokeStyle=t,s.lineWidth=4,Zo(s,2,2,r-4,o-4,16),s.stroke(),s.fillStyle=t,s.font=`bold 40px ${hn}`,s.textAlign="center",s.textBaseline="middle",s.fillText(n,r/2,o/2+2)},220,64),i=new Kr(new ir({map:e,transparent:!0,depthTest:!1}));return i.scale.set(1.4,.4,1),i.renderOrder=10,i.userData.fx=!0,i}function Cc(n={}){return Ve({color:"#e2484d",pants:"#2b3550",helmet:"#ffffff",...n})}function QE(n=1.3){let t=new z,e=Ci(t,0,0,0,-oe/2,n/1.6),i=new on(.5,14,10);mn(i,"#24395f",0,0,0,e).scale.set(1.6,.5,.42),mn(i,"#d5dde6",0,-.08,0,e).scale.set(1.45,.34,.38);let o=mn(new Ue(.28,.5,4),"#24395f",-.92,0,0,e);o.rotation.z=oe/2,o.scale.set(1,1,.25);let a=mn(new Ue(.08,.45,3),"#f2c230",-.1,.38,0,e);a.rotation.z=-.3;let c=mn(new Ue(.07,.4,3),"#f2c230",-.1,-.32,0,e);c.rotation.z=oe+.3;for(let l=0;l<5;l++)ie(.05,.05,.05,"#f2c230",-.3-l*.11,.13,0,e);return t}function jE(n={}){let t=n.L||54,e=n.W||8.7,i=3.3,s=n.mode||"양승",r=n.hull||"#f4f5f2",o=n.bottom||"#b3262c",a=n.bulwark||"#3f8a55",c=.8,l=1.25,f=3.25,h=K=>{let dt=e/2;if(K<.06)return dt*(.84+.16*K/.06);if(K<=.6)return dt;let Tt=(K-.6)/.4;return dt*Math.pow(Math.max(0,1-Tt*Tt),.9)},d=K=>K<c?l+.25*Math.pow(Math.max(0,(K-.55)/.25),2):f+.3*Math.pow((K-c)/(1-c),2),u=K=>-t/2+K*t,g=K=>h(K),y=new z,p=Ci(y);p.add(ls({L:t,Bm:e,T:i,deck:d,hw:h,top:r,bottom:o,extra:[c-1e-4,c]})),ie(e-.3,f-l-.25,.12,r,0,l+.25,u(c)-.05,p);for(let K=0;K<2;K++)ie(.7,.05,.12,"#26375e",-1.4+K*2.8,l+1.1,u(c)-.12,p);let m=.73,x=-1;hr(p,{L:t,hw:h,deck:d,s0:.004,s1:c,out:r,inn:a,gaps:[[m-.013,m+.013,x]]}),hr(p,{L:t,hw:h,deck:d,s0:c,s1:.995,h:.95,out:r,inn:r,step:.025});let _=u(.47),E=u(.655),w=e-1.8,M=2.3;ie(w,M,E-_,"#f7f7f3",0,l,(_+E)/2,p);for(let K of[1,-1])for(let dt=0;dt<6;dt++)mn(new wt(.16,.16,.04,12),"#26375e",K*(w/2+.02),l+1.45,_+1.2+dt*(E-_-2.2)/5,p).rotation.z=oe/2;let A=E-4.6,I=2.2,v=l+M;ie(w-.5,I,4.6,"#f7f7f3",0,v,E-2.3,p),ie(w-.3,.14,4.9,"#e3e6ea",0,v+I,E-2.3,p),ie(w-.46,.75,.05,"#26375e",0,v+1.1,E+.01,p);for(let K of[1,-1])ie(.05,.75,4,"#26375e",K*((w-.5)/2+.01),v+1.1,E-2.4,p);for(let K of[1,-1])ie(1,.06,1.6,"#e3e6ea",K*(w/2+.2),v,E-1.6,p),ie(.04,.9,1.6,"#ffffff",K*(w/2+.71),v,E-1.6,p);ie(1.3,1.3,1.1,"#f7f7f3",0,v,A-1,p),ie(1.32,.3,1.12,"#1d2230",0,v+1.3,A-1,p);for(let K of[1,-1])mn(new wt(.3,.3,1,12),"#f4f5f2",K*(w/2-.5),v+.3,A-2.6,p).rotation.x=oe/2;let b=E-2.2,U=v+I+.14;ui(.07,.09,4.2,"#f4f5f2",0,U,b,p,8),ie(2.4,.08,.08,"#f4f5f2",0,U+2.6,b,p);let V=Ci(p,0,U+3,b);ie(1.8,.1,.18,"#2b3550",0,0,0,V),Ns(.18,"#ffffff",0,U+4.35,b,p,10,8);for(let K of[1,-1])ui(.015,.015,1.4,"#2b2b2b",K*1,U+2.68,b,p,4);Ns(.07,so("#ffffff"),0,U+4.2,b+.15,p,6,4),ui(.07,.09,6.5,"#f4f5f2",0,d(.92),u(.92),p,8),ie(1.6,.07,.07,"#f4f5f2",0,d(.92)+4.8,u(.92),p);let q=u(m),R=x*(g(m)-.1),D=d(m),B=mn(new wt(.07,.07,1,12),"#e9eef3",R,D+.75,q,p);B.rotation.x=oe/2;let k=lp({speed:s==="양승"?6:0});k.position.set(R-x*1.25,D,q+.2),k.rotation.y=x*oe/2,p.add(k),ie(2.2,.9,1.3,"#9aa3ad",R-x*2,D,q-1.9,p),ie(2.3,.05,1.4,"#c9ced6",R-x*2,D+.9,q-1.9,p);for(let K=0;K<2;K++)mn(new wt(.08,.08,u(.36)-(q-2.6),10),"#dfe3e8",R-x*(.55+K*.2),D+1,(u(.36)+q-2.6)/2,p).rotation.x=oe/2;let $=ap(21);for(let K=0;K<14;K++)Ns(.19,"#ff7a1a",R-x*(3+K%4*.38),D+.2+Math.floor(K/8)*.33,q+.9+Math.floor(K%8/4)*.38,p,10,8);for(let K=0;K<3;K++)ie(.6,.32,.42,"#f2c230",R-x*3.4,D+K*.33,q-3.2,p);ie(.9,.5,.6,"#2f8fd9",R-x*2.6,D,q-4.2,p),ie(.55,.75,.45,"#26303f",R-x*1,D,q-3.5,p),ie(.5,.04,.4,"#9aa3ad",R-x*1,D+.75,q-3.5,p);let F=R-x*1.6,G=D+4.3;for(let K of[-2.4,2.4])for(let dt of[-1.3,1.3])ui(.05,.05,4.3,"#c9ced6",F+dt,D,q+K,p,6);ie(2.7,.08,.08,"#c9ced6",F,G,q-2.4,p),ie(2.7,.08,.08,"#c9ced6",F,G,q+2.4,p),ie(.08,.08,4.9,"#c9ced6",F+1.3,G,q,p),ie(.08,.08,4.9,"#c9ced6",F-1.3,G,q,p),ie(.5,.1,.3,so("#fff6d8"),F,G-.12,q,p);let j=u(.3);ie(3.2,1.25,2.6,"#3f8a55",0,l,j,p),ie(2.9,.02,2.3,"#2b2b2b",0,l+1.1,j,p);for(let K=0;K<3;K++){let dt=mn(new Je(.9-K*.12,.1,6,24),"#7f8a96",0,l+1.12+K*.02,j,p);dt.rotation.x=oe/2}for(let K=0;K<2;K++)for(let dt=0;dt<4;dt++){let Tt=x*(-1.2-dt*0),Ut=-2.4+dt*1.6,Vt=u(.4)+K*.9;ie(.75,.45,.75,"#9aa3ad",Ut,l,Vt,p);let lt=mn(new Je(.25,.06,5,16),"#dfe3e8",Ut,l+.47,Vt,p);lt.rotation.x=oe/2}for(let K=0;K<10;K++)Ns(.19,"#ff7a1a",2.6+K%2*.38,l+.2+Math.floor(K/2)%2*.33,u(.17)+Math.floor(K/4)*.4,p,10,8);let ut=fp({run:s==="투승"});ut.position.set(0,l,u(.03)),p.add(ut);let Z=.6*g(.02),nt=u(.012);ui(.07,.1,7,"#f4f5f2",Z,l,nt,p,8);let yt=new S(Z,l+7,nt);for(let K of[1,-1])ui(.08,.08,4.2,"#f4f5f2",K*2.2,l,u(.06),p,8);ie(4.5,.14,.14,"#f4f5f2",0,l+4.2,u(.06),p),ie(.5,.1,.3,so("#fff6d8"),-1.2,l+4.05,u(.06),p);let Rt=Ci(p);Rt.visible=n.crew!==!1;let Mt=Cc();Mt.position.set(R-x*.7,D,q-.5),Mt.rotation.y=x*oe/2,Rt.add(Mt);let zt=Cc({pose:"walk",color:"#ff6a3c"});zt.position.set(R-x*2.2,D,q-3),Rt.add(zt);let Jt=Cc();Jt.position.set(R-x*2,D,q-1),Jt.rotation.y=oe,Rt.add(Jt);let Ot=Cc({tablet:!0});Ot.position.set(.9,l,u(.055)),Ot.rotation.y=oe,Rt.add(Ot),cs(Rt,K=>{zt.position.z=q-3+Math.sin(K*.4)*1.6,zt.rotation.y=Math.cos(K*.4)>0?0:oe});let jt=Ci(p),H=["#5fe0f5","#ffd36b","#7fe08a","#ff9ad5","#b197fc"],xt=(K,dt,Tt,Ut,Vt,lt,fe)=>{let Qt=hp({kind:dt,tilt:Vt});Qt.position.copy(Tt),Qt.rotation.y=Ut,p.add(Qt);let Zt=Ci(jt);Zt.position.copy(Tt).add(new S(0,.3,0)),Zt.rotation.order="YXZ",Zt.rotation.y=Ut,Zt.rotation.x=Vt*oe/180,Zt.add(up(lt,fe,H[K-1]));let qt=Jo("CAM "+K,H[K-1]);qt.position.copy(Tt).add(new S(0,.95,0)),jt.add(qt)};xt(1,"고정형",new S(0,v+I+.14,E-.05),0,35,7,60),xt(2,"줌",new S(F,G-.3,q),x*oe/2,75,4.2,70),xt(3,"광각",new S(R-x*.25,D+1.15,q+1),x*oe/2,35,5,100),xt(4,"고정형",new S(0,l+M,_-.05),oe,25,7,70),xt(5,"고정형",new S(0,l+4.2,u(.06)-.1),oe,20,8,60),jt.visible=n.cams!==!1;let tt=new S(R+x*9,0,q+7),Et=new S(R,D+.82,q),ot=Wf("#2b2b2b");p.add(ot);let Dt=QE(1.3);p.add(Dt),Dt.visible=!1,ot.userData.fx=Dt.userData.fx=!0,y.userData.cams=jt,y.userData.fish=Dt,y.userData.crew=Rt;let Lt=new S(0,l+1.2,u(.03)-.55),C=new S(0,0,u(0)-14),T=Wf("#2b2b2b");p.add(T),T.userData.fx=!0;let W=Wf("#e2484d");p.add(W),W.userData.fx=!0;let pt=[];for(let K=0;K<9;K++){let dt=new _t(new _e(.06,1),so(K%2?"#ff7a1a":"#e2484d"));dt.userData.fx=!0,p.add(dt),pt.push(dt)}let ht=new S,ft=(K,dt,Tt)=>{let Ut=[];for(let Vt=0;Vt<=24;Vt++){let lt=Vt/24;ht.lerpVectors(K,dt,lt),Ut.push(new S(ht.x,ht.y-Math.sin(lt*oe)*Tt,ht.z))}return Ut};return cs(y,K=>{let dt=s==="양승",Tt=s==="투승";if(ot.visible=dt,T.visible=Tt,W.visible=Tt,pt.forEach(Ut=>Ut.visible=Tt),dt){Xf(ot,[tt,Et,k.position.clone().add(new S(0,.95,0))]);let Ut=K%16/16;if(Dt.visible=Ut<.45,Dt.visible){let Vt=Ut/.45;Dt.position.lerpVectors(tt,Et,Vt),Dt.position.y+=-1.2*(1-Vt)*(Vt<.3?1:0),Dt.rotation.set(0,x>0?oe/2:-oe/2,-.9+Vt*.4),Dt.rotation.z+=Math.sin(K*9)*.15}}else Dt.visible=!1;if(Tt){Xf(T,ft(Lt,C,-.4));let Ut=new S(Z*.3,0,u(0)-60),Vt=ft(yt,Ut,2.5);Xf(W,Vt),pt.forEach((lt,fe)=>{let Qt=Vt[2+fe*2],Zt=Math.max(.4,Qt.y*.95);lt.scale.y=Zt,lt.position.set(Qt.x+Math.sin(K*6+fe)*.08,Qt.y-Zt/2,Qt.z),lt.rotation.y=Math.sin(K*5+fe)*.6})}p.rotation.z=Math.sin(K*.7)*.025,p.rotation.x=Math.sin(K*.5+1)*.012,p.position.y=Math.sin(K*.9)*.08,V.rotation.y=K*2.2}),y.userData.cams=jt,y}function tv(n={}){return lp(n)}function ev(n={}){return fp(n)}function nv(n={}){let t=new z,e=hp(n);if(t.add(e),n.cone!==!1){let i=Ci(t,0,.3,0);i.rotation.x=(n.tilt??25)*oe/180,i.add(up(n.len||3,n.kind==="광각"?100:n.kind==="줌"?30:60,n.color||"#5fe0f5"))}return t}function dp(n,t,e,i,s){let r=s.scene||"양승 갑판";if(n.fillStyle="#0b0f17",n.fillRect(0,0,t,e),r==="바다"){let a=n.createLinearGradient(0,0,0,e);a.addColorStop(0,"#1f4f8f"),a.addColorStop(1,"#0d2a55"),n.fillStyle=a,n.fillRect(0,0,t,e),n.strokeStyle="rgba(255,255,255,.25)";for(let c=0;c<18;c++){n.beginPath();let l=(c*37+i*20)%e;n.moveTo(0,l),n.bezierCurveTo(t*.3,l-10,t*.6,l+10,t,l),n.stroke()}n.strokeStyle="#e8e8e8",n.lineWidth=3,n.beginPath(),n.moveTo(t*.1,e),n.quadraticCurveTo(t*.4,e*.4,t*.95,e*.25),n.stroke(),n.fillStyle="#ff7a1a",n.beginPath(),n.arc(t*(.55+.05*Math.sin(i)),e*.45,9,0,7),n.fill();return}if(n.fillStyle="#5d6470",n.fillRect(0,0,t*.78,e),n.fillStyle="#060a12",n.fillRect(t*.82,0,t*.18,e),n.fillStyle="#2f7a4a",n.fillRect(t*.74,0,t*.05,e),n.fillStyle="#e8edf2",n.fillRect(t*.79,0,t*.03,e),n.fillStyle="rgba(255,255,230,.18)",n.beginPath(),n.ellipse(t*.5,e*.45,t*.32,e*.42,0,0,7),n.fill(),r==="양승 갑판"){for(let a=0;a<4;a++)n.fillStyle="#e9b52a",n.fillRect(t*.12,e*(.12+a*.1),t*.1,e*.08);n.fillStyle="#2f8fd9",n.fillRect(t*.03,e*.72,t*.12,e*.2),n.fillStyle="#3f9a55",n.fillRect(t*.3,e*.4,t*.05,e*.5);for(let a=0;a<9;a++)n.fillStyle="#ff7a1a",n.beginPath(),n.arc(t*(.05+a%3*.05),e*(.05+Math.floor(a/3)*.07),9,0,7),n.fill();n.fillStyle="#b98a3a",n.fillRect(t*.4,e*.7,t*.22,e*.28)}else for(let a=0;a<3;a++)for(let c=0;c<4;c++)n.fillStyle="#9aa3ad",n.fillRect(t*(.08+c*.15),e*(.12+a*.27),t*.12,e*.2),n.strokeStyle="#dfe3e8",n.lineWidth=3,n.beginPath(),n.arc(t*(.14+c*.15),e*(.22+a*.27),14,0,7),n.stroke();if([[.55+.03*Math.sin(i*.7),.35],[.62,.62+.04*Math.sin(i)],[.45,.2]].forEach(([a,c])=>{n.fillStyle="#e2484d",n.beginPath(),n.ellipse(t*a,e*c,16,12,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(t*a,e*c-2,7,0,7),n.fill()}),s.detect!==!1){let a=t*(.5+.02*Math.sin(i)),c=e*.5;n.fillStyle="#c7d0db",n.beginPath(),n.ellipse(a,c,46,12,.1,0,7),n.fill(),n.fillStyle="#24395f",n.beginPath(),n.ellipse(a,c-4,44,7,.1,0,7),n.fill();let l=s.label||"황다랑어 0.93 · 129cm",f=/상어|보호/.test(l),h=f?"#ff5a4a":"#ffd23f";n.strokeStyle=h,n.lineWidth=3,n.strokeRect(a-60,c-26,120,52),n.font=`bold 18px ${hn}`;let d=n.measureText(l).width+14;n.fillStyle=h,n.fillRect(a-60,c-50,d,24),n.fillStyle="#0b0f17",n.fillText(l,a-53,c-32),f&&(n.fillStyle="#ff5a4a",n.fillRect(10,40,170,26),n.fillStyle="#fff",n.font=`bold 16px ${hn}`,n.fillText("보호종 · 즉시 확인",18,59))}}function pp(n,t,e,i,s){dp(n,t,e,i,s),n.fillStyle="rgba(0,0,0,.55)",n.fillRect(0,0,t,32),n.fillStyle="#ffffff",n.font=`bold 18px ${hn}`,n.fillText(s.title||"CAM 2 · 양승 갑판",12,22),n.fillStyle=Math.floor(i*2)%2?"#ff3b3b":"#7a1a1a",n.beginPath(),n.arc(t-70,16,7,0,7),n.fill(),n.fillStyle="#ffffff",n.fillText("녹화",t-58,22),n.fillStyle="rgba(255,255,255,.7)",n.font=`14px ${hn}`,n.fillText("2026-07-22 06:"+String(17+Math.floor(i/60)%40).padStart(2,"0")+":"+String(Math.floor(i)%60).padStart(2,"0")+" · 35°03′N 129°07′E",12,e-10)}function iv(n={}){let t=new z,e=n.w||3.2,i=e*9/16,s=qf(640,360,(o,a,c,l)=>pp(o,a,c,l,n)),r=new _t(new _e(e,i),new ee({map:s.t}));return r.position.y=(n.y??1.2)+i/2,t.add(r),ie(e+.1,i+.1,.06,"#1d2230",0,(n.y??1.2)-.05,-.04,t),n.stand!==!1&&(ui(.05,.05,n.y??1.2,"#9aa3b0",0,0,-.06,t,8),ui(.4,.4,.05,"#9aa3b0",0,0,-.06,t,16)),cs(t,o=>s.upd(Math.floor(o*6)/6))}function sv(n,t,e,i,s){n.fillStyle="#0b1220",n.fillRect(0,0,t,e);let r=(d,u,g,y,p=12)=>{n.fillStyle="#121c2e",Zo(n,d,u,g,y,p),n.fill()};r(14,14,230,150),n.fillStyle="#e8f0ff",n.font=`900 40px ${hn}`,n.fillText("EM",30,60),n.font=`bold 20px ${hn}`,n.fillText(s.vessel||"제55 원양호",30,145),n.fillStyle="#f4f5f2",n.fillRect(120,90,70,16),n.fillStyle="#b3262c",n.fillRect(120,106,70,8),r(14,176,230,260),n.fillStyle="#e8f0ff",n.font=`bold 20px ${hn}`,n.fillText("항해",30,206),n.strokeStyle="#3a4d75",n.lineWidth=8,n.beginPath(),n.arc(129,318,78,0,7),n.stroke();let o=(102+Math.sin(i*.3)*6)*oe/180;n.strokeStyle="#43d17a",n.lineWidth=4,n.beginPath(),n.moveTo(129,318),n.lineTo(129+Math.sin(o)*70,318-Math.cos(o)*70),n.stroke(),n.fillStyle="#e8f0ff",n.font=`bold 22px ${hn}`,n.textAlign="center",n.fillText(Math.round(o*180/oe)+"°",129,326),n.textAlign="left",r(14,448,230,98),n.fillStyle="#e8f0ff",n.font=`bold 20px ${hn}`,n.fillText("저장 공간",30,478),[0,1].forEach(d=>{n.fillStyle="#26344d",n.fillRect(30,494+d*26,196,10),n.fillStyle="#43d17a",n.fillRect(30,494+d*26,172,10)}),r(256,14,600,100),[["속력","9.5 kn"],["투승",s.mode==="투승"?"진행 중":"대기"],["선원","4명 감지"],["양승",s.mode==="투승"?"대기":"진행 중"]].forEach(([d,u],g)=>{let y=300+g*140;n.strokeStyle="#26344d",n.lineWidth=7,n.beginPath(),n.arc(y+30,56,24,oe*.8,oe*2.2),n.stroke(),n.strokeStyle=/진행|감지|kn/.test(u)?"#43d17a":"#ffd36b",n.beginPath(),n.arc(y+30,56,24,oe*.8,oe*(.8+1.4*(.5+.5*Math.sin(i*.5+g)))),n.stroke(),n.fillStyle="#9aa8c4",n.font=`16px ${hn}`,n.fillText(d,y+14,30),n.fillStyle="#e8f0ff",n.font=`bold 16px ${hn}`,n.fillText(u,y,104)});let c=Math.floor(i*2)%2;n.fillStyle=c?"#e2484d":"#a8343a",Zo(n,868,14,158,100,12),n.fill(),n.fillStyle="#fff",n.font=`bold 18px ${hn}`,n.fillText("● 녹화",884,42),n.font=`bold 34px ${hn}`;let l=Math.floor(i);n.fillText("00:"+String(Math.floor(l/60)%60).padStart(2,"0")+":"+String(l%60).padStart(2,"0"),884,92),r(256,126,600,420),n.strokeStyle="rgba(95,224,245,.15)",n.lineWidth=1;for(let d=0;d<12;d++)n.beginPath(),n.moveTo(256,300+d*20),n.lineTo(856,260+d*26),n.stroke();n.save(),n.translate(556,340),n.rotate(-.18),n.fillStyle="#b3262c",n.beginPath(),n.moveTo(-200,20),n.lineTo(150,20),n.lineTo(210,0),n.lineTo(150,36),n.lineTo(-200,36),n.closePath(),n.fill(),n.fillStyle="#f4f5f2",n.beginPath(),n.moveTo(-200,-20),n.lineTo(170,-20),n.lineTo(215,-2),n.lineTo(150,20),n.lineTo(-200,20),n.closePath(),n.fill(),n.fillStyle="#e3e6ea",n.fillRect(-20,-70,110,50),n.fillStyle="#26375e",n.fillRect(-14,-60,98,14),n.fillStyle="#f4f5f2",n.fillRect(30,-130,6,60),[[70,-74,1],[140,-24,2],[120,18,3],[-26,-66,4],[-190,-40,5]].forEach(([d,u,g])=>{n.fillStyle="#5fe0f5",n.beginPath(),n.arc(d,u,7,0,7),n.fill(),n.font=`bold 14px ${hn}`,n.fillText("CAM "+g,d+8,u-8)}),n.restore(),["CAM 1 · 갑판","CAM 2 · 양승 갑판","CAM 3 · 어구","CAM 4 · 저장 구역","CAM 5 · 투승"].forEach((d,u)=>{let g=126+u*86;r(868,g,158,78,8),n.save(),n.beginPath(),n.rect(872,g+4,150,70),n.clip(),n.translate(872,g+4),n.scale(150/640,70/360),dp(n,640,360,i+u,{scene:u===2||u===4?"바다":u===3?"저장":"양승 갑판",detect:u===1}),n.restore(),n.fillStyle="rgba(0,0,0,.6)",n.fillRect(872,g+54,150,20),n.fillStyle="#fff",n.font=`bold 13px ${hn}`,n.fillText(d,878,g+69)})}function rv(n={}){let t=new z,e=n.w||3.6,i=e*560/1040,s=qf(1040,560,(o,a,c,l)=>sv(o,a,c,l,n)),r=new _t(new _e(e,i),new ee({map:s.t}));return r.position.y=(n.y??1.1)+i/2,t.add(r),ie(e+.12,i+.12,.07,"#1d2230",0,(n.y??1.1)-.06,-.05,t),n.stand!==!1&&(ui(.06,.06,n.y??1.1,"#9aa3b0",0,0,-.07,t,8),ui(.45,.45,.05,"#9aa3b0",0,0,-.07,t,16)),cs(t,o=>s.upd(Math.floor(o*4)/4))}function ov(n,t,e,i,s,r){n.fillStyle="#0b1220",n.fillRect(0,0,t,e),n.fillStyle="#5fe0f5",n.font=`bold 26px ${hn}`;let o={지도:"선박 위치 감시(VMS)",표:"조업 선박 현황",경보:"경보 · 확인 요청",카메라:"선상 영상"};if(n.fillText(r.title||o[s],20,38),s==="지도"){n.fillStyle="#163a6b",n.fillRect(20,56,t-40,e-76),n.strokeStyle="rgba(127,211,255,.15)";for(let c=20;c<t-20;c+=40)n.beginPath(),n.moveTo(c,56),n.lineTo(c,e-20),n.stroke();n.fillStyle="#3c6b4a",n.beginPath(),n.moveTo(20,e-20),n.lineTo(20,e-150),n.bezierCurveTo(90,e-160,130,e-90,200,e-20),n.fill(),n.strokeStyle="#ffd36b",n.setLineDash([10,8]),n.lineWidth=3,n.beginPath(),n.moveTo(300,56),n.bezierCurveTo(330,200,420,300,560,e-20),n.stroke(),n.setLineDash([]),n.fillStyle="#ffd36b",n.font=`16px ${hn}`,n.fillText("배타적경제수역 경계",330,90);let a=ap(3);for(let c=0;c<26;c++){let l=60+a()*(t-120),f=80+a()*(e-120),h=c===7;if(n.fillStyle=h?"#ff5a4a":"#43d17a",n.beginPath(),n.moveTo(l+9,f),n.lineTo(l-6,f-6),n.lineTo(l-6,f+6),n.fill(),h){let d=14+i*12%26;n.strokeStyle="rgba(255,90,74,"+(1-d/40)+")",n.lineWidth=3,n.beginPath(),n.arc(l,f,d,0,7),n.stroke(),n.fillStyle="#ff5a4a",n.font=`bold 16px ${hn}`,n.fillText("항적 끊김 · 확인 필요",l+14,f-12)}}}else if(s==="표"){let a=["선명","위치","속력","조업","EM"],c=[["제55 원양호","태평양 중부","9.5","양승","정상"],["제7 대양호","인도양","0.0","대기","정상"],["제12 동양호","대서양","8.1","투승","정상"],["제3 해성호","태평양 서부","2.3","양승","확인"],["제21 금양호","태평양 남부","10.4","이동","정상"],["제9 신양호","인도양","1.1","양승","정상"]],l=[190,160,80,90,80],f=20;n.font=`bold 18px ${hn}`,a.forEach((h,d)=>{n.fillStyle="#9aa8c4",n.fillText(h,f,82),f+=l[d]}),c.forEach((h,d)=>{let u=118+d*42,g=Math.floor(i/2)%c.length===d;n.fillStyle=g?"#1d3358":d%2?"#111b2c":"#0e1726",n.fillRect(14,u-28,t-28,38),f=20,h.forEach((y,p)=>{n.fillStyle=p===4&&y==="확인"?"#ff9a3c":p===3&&y!=="대기"&&y!=="이동"?"#43d17a":"#e8f0ff",n.font=`${p?500:700} 18px ${hn}`,n.fillText(y,f,u),f+=l[p]})})}else s==="경보"?[["보호종(상어) 어획 의심","제55 원양호 · CAM 2","#ff5a4a"],["항적 신호 끊김 2시간","제3 해성호","#ff9a3c"],["투승 중 새 쫓는 줄 미사용","제12 동양호 · CAM 5","#ff9a3c"],["어획 보고와 영상 불일치","제9 신양호","#ffd36b"]].forEach(([c,l,f],h)=>{let d=62+h*92,u=h===0&&Math.floor(i*2)%2;n.fillStyle=u?"#3a1a22":"#121c2e",Zo(n,16,d,t-32,80,10),n.fill(),n.fillStyle=f,n.fillRect(16,d,8,80),n.font=`bold 22px ${hn}`,n.fillText("⚠ "+c,40,d+34),n.fillStyle="#9aa8c4",n.font=`18px ${hn}`,n.fillText(l,40,d+64)}):(n.save(),n.translate(20,56),n.scale((t-40)/640,(e-76)/360),pp(n,640,360,i,{label:"상어 · 보호종 147cm",title:"CAM 2 · 양승 갑판"}),n.restore())}function mp(n={}){let t=new z,e=n.kind||"지도",i=n.w||3.2,s=i*9/16,r=qf(640,360,(a,c,l,f)=>ov(a,c,l,f,e,n)),o=new _t(new _e(i,s),new ee({map:r.t}));return o.position.y=(n.y??1.2)+s/2,t.add(o),ie(i+.1,s+.1,.06,"#1d2230",0,(n.y??1.2)-.05,-.04,t),n.stand!==!1&&(ui(.05,.05,n.y??1.2,"#9aa3b0",0,0,-.06,t,8),ui(.4,.4,.05,"#9aa3b0",0,0,-.06,t,16)),cs(t,a=>r.upd(Math.floor(a*4)/4))}function av(n={}){let t=new z,e=2.4,i=e*9/16,s=[["지도","경보","카메라"],["표","지도","카메라"]];if(ie(3*e+.4,2*i+.4,.2,"#1d2230",0,.8,-.15,t),s.forEach((r,o)=>r.forEach((a,c)=>{let l=mp({kind:a,w:e,y:0,stand:!1,title:a==="지도"&&o?"어장 · 조업 구역":void 0});l.position.set((c-1)*(e+.04),.8+.2+(1-o)*(i+.04),0),t.add(l)})),n.desk!==!1){ie(5.2,.75,1,"#e3e6ea",0,0,2.6,t);for(let r of[-1.6,0,1.6]){ie(.9,.55,.05,"#1d2230",r,.78,2.4,t);let o=Ve({pose:"sit",color:"#2c3e8f",hair:"#2a2a33",seat:.5});o.position.set(r,0,3.4),o.rotation.y=oe,t.add(o),ie(.5,.5,.5,"#4a5568",r,0,3.4,t)}}return t}var Us=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),Pc="썬컴 발표자료 · 시연 영상(One Ocean Week 2026)",QM=[Us("ship.longliner","선박","원양 참치 연승어선","입주기업 장면(썬컴) — "+Pc,"우현 앞 양승 구역(양승기 · 롤러 · 작업대 · 부이), 뒤 갑판 주낙줄 통 · 투승기 · 새 쫓는 줄 기둥, EM 카메라 5대와 보는 범위",jE,[{label:"양승 중",o:{}},{label:"투승 중",o:{mode:"투승"}},{label:"카메라 범위 끄기",o:{cams:!1}}],"전장 54m · 폭 8.7m · 선원 22명(미국 해양대기청 관찰 보고서의 공해 참치 연승어선). 흘수 3.3m · 갑판 높이 · 상부구조 크기는 가정값. 카메라 배치는 썬컴 발표자료"),Us("equip.lineHauler","장비","양승기(주낙 끌어올리는 기계)","입주기업 장면(썬컴)","받침 · 유압 모터 · V자 홈 드럼 · 안내 롤러. 드럼이 돎",tv,null,"가정값: 높이 약 1.15m · 드럼 지름 0.5m"),Us("equip.lineShooter","장비","투승대(투승기 · 작업대 · 무선 부표)","입주기업 장면(썬컴)","주낙줄을 내보내는 롤러 둘 · 부이 · 무선 부표",ev,null,"가정값: 작업대 1.6 × 0.9m"),Us("equip.emCamera","장비","선상 전자모니터링(EM) 카메라","입주기업 장면(썬컴) — "+Pc,"햇빛 가리개 달린 하우징 · 받침 · 보는 범위. 고정형 / 줌(렌즈 와이퍼) / 광각(돔)",nv,[{label:"고정형",o:{}},{label:"줌(와이퍼)",o:{kind:"줌"}},{label:"광각(돔)",o:{kind:"광각"}}],"가정값: 하우징 약 0.3m. 종류는 썬컴 발표자료(광각 최대 180도 · 광학 줌 · 렌즈 와이퍼)"),Us("info.emScreen","정보 표현","선상 EM 화면","입주기업 장면(썬컴) — "+Pc,"항해 나침반 · 저장 공간 · 배 모형과 카메라 위치 · 카메라 5개 · 속력 · 투승 · 선원 · 양승 · 녹화 시간",rv,[{label:"양승 중",o:{}},{label:"투승 중",o:{mode:"투승"}}],"표시용: 폭 3.6m — 장면에서 크기를 다시 정함. 화면 구성은 썬컴 EM 플랫폼 시연 화면을 따름"),Us("info.camFeed","정보 표현","선상 카메라 화면","입주기업 장면(썬컴) — "+Pc,"위에서 내려다본 양승 갑판 · 탐지 상자와 이름 · 녹화 표시 · 시각과 위치",iv,[{label:"황다랑어 탐지",o:{}},{label:"보호종(상어) 경보",o:{label:"상어 · 보호종 147cm"}},{label:"저장 구역",o:{scene:"저장",detect:!1,title:"CAM 4 · 저장 구역"}},{label:"바다(투승)",o:{scene:"바다",detect:!1,title:"CAM 5 · 투승"}}],"표시용: 폭 3.2m. 장면 구성은 썬컴 시연 영상(양승 갑판 카메라)을 따름"),Us("info.fmcPanel","정보 표현","조업감시센터 화면","입주기업 장면(썬컴)","선박 위치 지도 · 선박 표 · 경보 목록 · 선상 영상 중 하나",mp,[{label:"지도",o:{}},{label:"선박 표",o:{kind:"표"}},{label:"경보",o:{kind:"경보"}},{label:"카메라",o:{kind:"카메라"}}],"표시용: 폭 3.2m. 지도는 실제 지형이 아닌 그림"),Us("info.fmcWall","정보 표현","조업감시센터 상황판","입주기업 장면(썬컴)","화면 3 × 2(지도 · 경보 · 카메라 · 선박 표) · 관제 책상 · 근무자 셋",av,[{label:"책상 포함",o:{}},{label:"화면만",o:{desk:!1}}],"표시용: 폭 약 7.6m")];var{put:Gn,B:bt,C:Yf,S:Ei,G:ve,seeded:cv,addTick:Fs,tex:lv,mat:fv}=ii,Te=Math.PI,fs=(n,t=1)=>new ee({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:de}),vn=(n,t,e,i,s,r,o,a="y",c=16)=>{let l=Gn(new wt(n,n,t,c),e,i,s,r,o);return a==="x"&&(l.rotation.z=Te/2),a==="z"&&(l.rotation.x=Te/2),l};function Zf(n,t,e,i,s,r,o,a,c="rgba(0,0,0,0)",l="#ffffff"){let f=lv((d,u,g)=>{d.clearRect(0,0,u,g),d.fillStyle=c,d.fillRect(0,0,u,g),d.fillStyle=l,d.font=`bold ${g*.7}px "Noto Sans KR",sans-serif`,d.textAlign="center",d.textBaseline="middle",d.fillText(t,u/2,g/2+2)},512,96),h=new _t(new _e(e,i),new ee({map:f,transparent:!0,side:de}));return h.position.set(s,r,o),h.rotation.y=a,n.add(h),h}function hv(n,t,e,i,s=1,r="#8a8f98"){let o=ve(n,t,e,i),a=[];o.userData.fx=!0;for(let c=0;c<10;c++){let l=Ei(1,new Pe({color:r,transparent:!0,opacity:.5,depthWrite:!1}),0,0,0,o,8,6);l.castShadow=!1,a.push({m:l,o:c/10})}return Fs(o,c=>a.forEach(l=>{let f=(c*.12+l.o)%1;l.m.position.set(-f*6*s,f*14*s,-f*10*s),l.m.scale.setScalar((1.2+f*4)*s),l.m.material.opacity=.45*(1-f)})),o}function uv(n={}){let t=n.L||199.98,e=n.W||32.24,i=19.3,s=n.draft??11,r=i-s,o=k=>{let $=e/2;if(k<.05)return $*(.8+.2*k/.05);if(k<=.82)return $;let F=(k-.82)/.18;return $*Math.pow(Math.max(0,1-F*F),.75)},a=k=>r+(k>.93?2.6:0)+.8*Math.pow(Math.max(0,(k-.7)/.3),2),c=k=>-t/2+k*t,l=new z,f=ve(l);f.add(ls({L:t,Bm:e,T:s,deck:a,hw:o,top:n.hull||"#1f2a44",bottom:n.bottom||"#a3282d",deckC:"#7a4e3e",rake:6,extra:[.93-1e-4,.93]})),hr(f,{L:t,hw:o,deck:a,s0:.93,s1:.995,h:1.2,out:n.hull||"#1f2a44",inn:"#dfe3e8",step:.01});let h=[],d=.2,u=.9,g=5,y=(u-d)*t/g;for(let k=0;k<g;k++){let $=c(d)+y*(k+.5);bt(e*.62,1.6,y-6,"#2f3a33",0,r,$,f);let F=bt(e*.6,.9,y-6.4,n.hatch||"#4f6b4a",0,r+1.6,$,f);h.push(F);for(let G=-2;G<=2;G++)bt(e*.6,.12,.25,"#3f5a3b",0,r+2.5,$+G*(y-7)/4,f)}let p=[];for(let k=0;k<4;k++){let $=c(d)+y*(k+1),F=ve(f,0,r,$);vn(1.4,8,"#f4f5f2",0,4,0,F);let G=ve(F,0,8,0);bt(4.2,4,4.4,"#f4f5f2",0,0,0,G),bt(1.6,1.2,.1,"#26375e",1,2.2,2.25,G);let j=ve(G,0,1.5,1.6),ut=bt(1.2,1.2,28,n.crane||"#f2c04b",0,-.6,14,j);j.rotation.x=-.18,p.push({hs:G,jb:j});let Z=new ci(new pe().setFromPoints([new S(0,0,28),new S(0,-6,28)]),new Hn({color:"#333"}));j.add(Z)}let m=c(.03),x=c(.15),_=2.8,E=6,w=e-5;for(let k=0;k<E;k++){let $=w-k*.4;bt($,_,x-m-k*.3,"#f4f5f2",0,r+k*_,(m+x)/2+k*.15,f);for(let F of[1,-1])bt(.05,.9,x-m-3,"#26375e",F*($/2+.02),r+k*_+1.2,(m+x)/2,f);bt($-1,.9,.05,"#26375e",0,r+k*_+1.2,x+k*.15-k*.3/2+.02,f)}let M=r+E*_;bt(e,3.2,9,"#f4f5f2",0,M,x-4.5,f),bt(e-1,1.3,.06,"#26375e",0,M+1.4,x+.02,f),bt(e+.4,.3,9.4,"#e3e6ea",0,M+3.2,x-4.5,f);let A=m+5,I=M,v=8.5,b=n.funnel||"#f4f5f2",U=ve(f,0,I,A);bt(7,v,8,b,0,0,0,U),bt(7.05,1.6,8.05,n.band||"#2f6fb8",0,v-3.2,0,U),bt(7.1,1.2,8.1,"#1d2230",0,v,0,U);for(let k of[-1.6,1.6])vn(.7,3,"#3a4150",k,v+1.2+1.5,-.5,U);Yf(.25,.3,12,"#f4f5f2",0,M+3.5,x-3,f,8),bt(6,.25,.25,"#f4f5f2",0,M+11,x-3,f);let V=ve(f,0,M+12.2,x-3);bt(4,.3,.5,"#2b3550",0,0,0,V);let q=ve(f);q.userData.fx=!0,q.visible=n.highlight!==!1;let R=new rs(new Qr(new ye(7.8,v+5.5,8.8)),new Hn({color:"#ffd23f"}));R.position.set(0,I+(v+5.5)/2,A),q.add(R);let D=Jo(n.label||"굴뚝(연돌)","#ffd23f");D.scale.set(14,4,1),D.position.set(0,I+v+10,A),q.add(D);let B=hv(f,0,I+v+4,A-.5,1.4);if(B.visible=n.smoke!==!1,l.userData.funnel=ve(f,0,I+v,A),n.name)for(let k of[1,-1])Zf(f,n.name,34,4,k*(e/2+.05),r-3,c(.86),k*Te/2);return Fs(l,k=>{f.position.y=Math.sin(k*.4)*.15,f.rotation.z=Math.sin(k*.3)*.006,R.material.color.setHSL(.13,1,.5+.2*Math.sin(k*4)),V.rotation.y=k*1.5}),l}function dv(n={}){let t=new z,e=12,i=9,s=10,r=1.8,o=2.4,a=n.hull||"#a3282d",c=n.top||"#1f2a44",l="#c9ced6",f=[];for(let F=0;F<=10;F++)f.push(new mt(F/10*(i-o),0));for(let F=1;F<=10;F++){let G=-Te/2+F/10*Te/2;f.push(new mt(i-o+Math.cos(G)*o,o+Math.sin(G)*o))}f.push(new mt(i,s));let h=new me;h.moveTo(0,-.25),f.forEach((F,G)=>{let j=G<10?[0,-1]:G<21?[Math.cos(-Te/2+(G-10)/10*Te/2),Math.sin(-Te/2+(G-10)/10*Te/2)]:[1,0];h.lineTo(F.x+j[0]*.25,F.y+j[1]*.25)});for(let F=f.length-1;F>=0;F--)h.lineTo(f[F].x,f[F].y);h.closePath();let d=new Ye(h,{depth:e,bevelEnabled:!1});d.translate(0,0,-e/2);let u=Gn(d,fv(a,{side:de}),0,0,0,t),g=n.wl??7,y=new _t(new _e(e,.5),fs("#1d2230"));y.rotation.y=Te/2,y.position.set(i+.26,g,0),t.add(y),bt(.26,s-g,e,c,i+.12,g,0,t),bt(i-.3,.15,e/2,l,(i-.3)/2,r,e/4,t);for(let F=0;F<4;F++){let G=1.5+F*1.8;G>3.7&&G<6.3?(bt(.15,r,e/2-3.4,"#9aa3ad",G,0,(-e/2-3.4)/2,t),bt(.15,r,e/2-1.4,"#9aa3ad",G,0,(e/2-1.4)/2,t)):bt(.15,r,e,"#9aa3ad",G,0,0,t)}bt(i-1,.08,4,"#7f8a96",(i-1)/2,r+1.2,e/2-2,t);let p=(F,G,j,ut,Z)=>{let nt=ve(t,...F),yt="#8e979f";if(Z==="y"){for(let[Rt,Mt,zt,Jt]of[[-G/2,0,.15,ut],[G/2,0,.15,ut],[0,-ut/2,G,.15],[0,ut/2,G,.15]])n.open&&(Rt<0||Mt<0)||bt(zt,j,Jt,yt,Rt,0,Mt,nt);n.open||bt(G,.15,ut,yt,0,j,0,nt)}else{for(let[Rt,Mt,zt,Jt]of[[0,-ut/2,j,.15],[0,ut/2,j,.15]])bt(G,zt,Jt,yt,0,Rt,Mt,nt);bt(G,.15,ut,yt,0,0,0,nt),bt(G,.15,ut,yt,0,j,0,nt),bt(.15,j,ut,yt,-G/2,0,0,nt)}return nt},m=p([5,0,-2.4],2.4,r-.1,2,"y"),x=p([i-1.1,2.6,2.8],2,1.4,2.2,"x"),_=(F,G,j,ut)=>{let Z=ve(F);for(let nt=0;nt<=8;nt++)bt(.06,.08,j,"#5a6170",-G/2+nt*G/8,0,0,Z);return Z.rotation.copy(ut),Z};_(t,2.4,2,new Ni(0,0,0)).position.set(5,-.3,-2.4),_(t,1.4,2.2,new Ni(0,0,Te/2)).position.set(i+.32,2.6+.7,2.8);let M="#2f8f6a",A=new ke([new S(5,r-.1,-2.4),new S(5,r+1,-2.4),new S(5,r+2,-1.2),new S(4.2,r+2.2,0),new S(3,r+2.2,.6)]);Gn(new $e(A,30,.22,10),M,0,0,0,t);let I=new ke([new S(i-1.1,3.3,2.8),new S(6.5,3.3,2),new S(4.2,r+2.2,.8),new S(3,r+2.2,.6)]);Gn(new $e(I,30,.18,10),M,0,0,0,t);let v=(F,G,j)=>{vn(.32,.5,"#3a4150",F,G,j,t,"x"),vn(.05,.6,"#c9ced6",F,G+.4,j,t);let ut=Gn(new Je(.28,.04,6,20),"#e2484d",F,G+.72,j,t);ut.rotation.x=Te/2};v(5,r+.9,-2.4),v(7.6,3.3,2.6),vn(.55,1.4,"#4a6b8a",3,r+1.6,.6,t),vn(.6,.15,"#2b3550",3,r+2.35,.6,t);let b=ve(t,1.3,r+.1,1.6);bt(1.2,.9,1,"#2f6fb8",0,0,0,b),vn(.38,1,"#2b3550",0,1.4,0,b),Gn(new $e(new ke([new S(3,r+1,.6),new S(2,r+.5,1.2),new S(1.3,r+.5,1.6)]),12,.16,8),M,0,0,0,t);let U=ve(t);U.visible=!!n.fouling;let V=cv(5);for(let F=0;F<70;F++){let G=F<40,j=G?5+(V()-.5)*2.2:i-.2,ut=G?.1+V()*(r-.3):2.7+V()*1.2,Z=G?-2.4+(V()-.5)*1.8:2.8+(V()-.5)*2;Gn(new Ue(.07+V()*.06,.1,6),V()<.5?"#d8cfb8":"#7f9a5a",j,ut,Z,U).rotation.set(V()*3,V()*3,0)}let q=ve(t);q.userData.fx=!0,q.visible=n.flow!==!1;let R=[];for(let F=0;F<18;F++){let G=Ei(.09,fs("#5fe0f5"),0,0,0,q,8,6);G.castShadow=!1,R.push({m:G,o:F/18,c:F%2?I:A})}let D=[new S(5,-1.6,-2.4),new S(i+1.6,3.3,2.8)],B=new S;Fs(q,F=>R.forEach(G=>{let j=(F*.25+G.o)%1;if(j<.3){let ut=D[G.c===A?0:1],Z=G.c.getPointAt(0);B.lerpVectors(ut,Z,j/.3)}else G.c.getPointAt((j-.3)/.7,B);G.m.position.copy(B)}));let k=ve(t);k.userData.fx=!0,k.visible=n.labels!==!1,[["아래 시체스트",5,-2.2,-2.4],["옆 시체스트",i+2.2,4.6,2.8],["해수 밸브",5,r+1.9,-3.6],["여과기",3,r+3,.6],["냉각수 펌프",1.3,r+2.8,1.6]].forEach(([F,G,j,ut])=>{let Z=Jo(F,"#5fe0f5");Z.scale.set(2.6,.75,1),Z.position.set(G,j,ut),k.add(Z)});let $=new z;return t.rotation.y=Te,t.position.x=i/2,$.add(t),$}function Jf(n={}){let t=n.L||63.8,e=n.W||12,i=4.5,s=2.4,r=.62,o=R=>{let D=e/2;if(R<.05)return D*(.9+.1*R/.05);if(R<=.6)return D;let B=(R-.6)/.4;return D*Math.pow(Math.max(0,1-B*B),.8)},a=R=>R<r?s:s+2.6+.5*Math.pow((R-r)/(1-r),2),c=R=>-t/2+R*t,l=new z,f=ve(l),h=n.hull||"#f4f5f2",d=n.band||"#2c4f8a";f.add(ls({L:t,Bm:e,T:i,deck:a,hw:o,top:h,bottom:n.bottom||"#a3282d",deckC:"#8a9096",rake:4,extra:[r-1e-4,r]})),hr(f,{L:t,hw:o,deck:a,s0:.004,s1:r,h:1,out:h,inn:"#dfe3e8",step:.03});for(let R of[1,-1]){let D=[];for(let B=0;B<=30;B++){let k=B/30;D.push(new S(R*(o(k)+.02),s-.9,c(k)))}Gn(new $e(new ke(D),40,.35,4),d,0,0,0,f)}let u=c(.5),g=c(.8);for(let R=0;R<3;R++){let D=e-1.6-R*.8,B=u+R*1.5;bt(D,2.6,g-B-R*.5,"#f7f7f3",0,a(.7)+R*2.6-(R?0:2.6),(B+g-R*.5)/2,f)}let y=a(.7)+2*2.6;bt(e-3,2.4,6,"#f7f7f3",0,y,g-4,f),bt(e-3.1,.9,.05,"#26375e",0,y+1.2,g-1+.02,f);for(let R of[1,-1])bt(.05,.9,5,"#26375e",R*((e-3)/2+.02),y+1.2,g-4,f);Yf(.15,.2,7,"#f4f5f2",0,y+2.4,g-4.5,f,8),bt(3,.15,.15,"#f4f5f2",0,y+6.5,g-4.5,f),Ei(.6,"#ffffff",-1.2,y+7.2,g-4.5,f,12,8),Ei(.6,"#ffffff",1.2,y+7.2,g-4.5,f,12,8);let p=ve(f,0,y+8.6,g-4.5);bt(3,.2,.3,"#2b3550",0,0,0,p),bt(2.2,3.5,2.5,"#f7f7f3",0,y,u+1.5,f),bt(2.25,.6,2.55,"#1d2230",0,y+3.5,u+1.5,f);let m=ve(f,0,s,c(.02)),x=8;for(let R of[1,-1]){let D=bt(.5,x,.5,"#ef7a32",R*3.2,0,0,m)}bt(6.9,.6,.6,"#ef7a32",0,x,0,m),m.rotation.x=-.35;let _=Ei(.35,"#26303f",0,x-.5,0,m,8,6),E=-1,w=E*(e/2-.8),M=c(.36),A=ve(f,w,s,M);bt(.4,5,.4,"#ef7a32",0,0,-1,A),bt(.4,5,.4,"#ef7a32",0,0,1,A),bt(2.8,.4,2.4,"#ef7a32",E*1,5,0,A),A.rotation.z=E*.15;let I=ve(f,w+E*2.6,s+2.2,M);for(let R=0;R<12;R++){let D=R/12*Te*2;vn(.09,.9,"#9aa3ad",Math.cos(D)*.55,.45,Math.sin(D)*.55,I)}Gn(new Je(.65,.05,6,20),"#5a6170",0,0,0,I).rotation.x=Te/2,Gn(new Je(.65,.05,6,20),"#5a6170",0,1,0,I).rotation.x=Te/2,vn(.15,.5,"#e2484d",0,.1,0,I);let v=new ci(new pe().setFromPoints([new S(w+E*2.6,s+5.2,M),new S(w+E*2.6,s+3.2,M)]),new Hn({color:"#333"}));f.add(v);for(let[R,D]of[[1.6,c(.22)],[-1,c(.12)]]){let B=ve(f,R,s,D);bt(1.8,1.2,1.4,"#3a4150",0,0,0,B),vn(.6,1.6,n.winch||"#2f6fb8",0,1.6,0,B,"x")}bt(2.44,2.59,6.06,"#f4f5f2",3.2,s,c(.3),f),bt(2.5,.42,6.12,"#2c4f8a",3.2,s+2.2,c(.3),f);let b=ve(f,3.5,s,c(.45));vn(.5,3,"#f4f5f2",0,1.5,0,b);let U=bt(.5,.5,9,"#ef7a32",0,3,4.5,b);U.rotation.x=-.35,bt(1.2,.8,4,"#5a6170",0,-i-.8,c(.62),f);let V=ve(f);V.userData.fx=!0,V.visible=n.sonar!==!1;let q=new _t(new wt(0,25,30,32,1,!0,-Te/3,Te*2/3),fs("#5fe0f5",.12));if(q.rotation.x=Te,q.rotation.y=Te/2,q.position.set(0,-i-16,c(.62)),q.scale.z=.08,V.add(q),n.name)for(let R of[1,-1])Zf(f,n.name,14,1.8,R*(e/2+.05),s-2.4,c(.85),R*Te/2);return Fs(l,R=>{f.position.y=Math.sin(R*.7)*.1,f.rotation.z=Math.sin(R*.5)*.015,p.rotation.y=R*2,I.position.y=s+2.2-(Math.sin(R*.3)>.5?2.5:0),q.material.opacity=.08+.08*Math.max(0,Math.sin(R*3))}),l}function $f(n={}){let t=n.L||8,e=n.W||2.2,i=.7,s=.9,r=m=>{let x=e/2;if(m<.05)return x*.92;if(m<=.55)return x;let _=(m-.55)/.45;return x*Math.pow(Math.max(0,1-_*_),.8)},o=m=>s+.25*Math.pow(Math.max(0,(m-.5)/.5),2),a=new z,c=ve(a),l=m=>-t/2+m*t,f=n.hull||"#ff7a1a";c.add(ls({L:t,Bm:e,T:i,deck:o,hw:r,top:f,bottom:"#2b3550",deckC:"#e9edf2",rake:.8,N:30})),bt(e-.5,.35,t*.45,"#f4f5f2",0,s,l(.42),c);for(let m=0;m<3;m++)bt(.6,.04,.5,"#9aa3ad",-.4+m%2*.8,s+.35,l(.3+m*.1),c);let h=n.mast!==!1,d=l(.62),u=ve(c,0,s+.35,d);u.rotation.x=h?0:-1.35,bt(.12,2.2,.12,"#f4f5f2",-.35,0,0,u),bt(.12,2.2,.12,"#f4f5f2",.35,0,0,u),bt(.9,.1,.3,"#f4f5f2",0,2.2,0,u),Ei(.12,"#ffffff",-.35,2.4,0,u,10,8),Ei(.12,"#ffffff",.35,2.4,0,u,10,8),bt(.9,.12,.2,"#2b3550",0,1.8,0,u);let g=Ei(.06,fs("#ffffff"),0,2.55,0,u,6,4);Yf(.15,.15,.2,"#26303f",0,1.4,.18,u,10),bt(.5,.3,.5,"#26303f",0,-i-.25,l(.5),c);let y=new _t(new wt(0,8,10,24,1,!0,-Te/3,Te*2/3),fs("#5fe0f5",.14));y.rotation.x=Te,y.rotation.y=Te/2,y.position.set(0,-i-5.4,l(.5)),y.scale.z=.08;let p=ve(c);p.userData.fx=!0,p.add(y),p.visible=n.sonar!==!1;for(let m of[1,-1])vn(.18,.5,"#26303f",m*.5,-.35,l(0)-.1,c,"z");return Fs(a,m=>{c.position.y=Math.sin(m*1.3)*.05,c.rotation.z=Math.sin(m*1.1)*.03,g.visible=Math.sin(m*3)>0,y.material.opacity=.08+.1*Math.max(0,Math.sin(m*4))}),a}function Kf(n={}){let t=new z,e=ve(t,0,.25,0),i=n.frame||"#2b2f36",s=n.foam||"#f2c04b";for(let h of[-.28,.28]){bt(.04,.04,1,i,h,-.25,0,e),bt(.04,.04,1,i,h,.08,0,e);for(let d of[-.48,.48])bt(.04,.37,.04,i,h,-.25,d,e)}for(let h of[-.48,.48,0])bt(.6,.04,.04,i,0,-.25,h,e);bt(.6,.17,.92,s,0,.1,0,e),bt(.4,.02,.4,"#ffffff",0,.27,-.1,e),vn(.11,.55,"#9aa3ad",0,-.08,-.05,e,"z");let r=Gn(new on(.1,16,10,0,Te*2,0,Te/2),new Pe({color:"#1d2a44",transparent:!0,opacity:.8}),0,-.08,.23,e);r.rotation.x=Te/2;let o=ve(e,0,.05,.44);vn(.05,.08,"#dfe3e8",-.18,0,0,o,"z"),vn(.05,.08,"#dfe3e8",.18,0,0,o,"z");let a=new _t(new Ue(.9,3,20,1,!0),fs("#fff6d8",.12));a.rotation.x=-Te/2,a.position.set(0,0,1.55),a.userData.fx=!0,o.add(a),a.visible=n.lights!==!1;let c=[];for(let[h,d,u]of[[-.33,.36,-Te/4],[.33,.36,Te/4],[-.33,-.36,Te/4],[.33,-.36,-Te/4]]){let g=ve(e,h,-.08,d,u);vn(.07,.16,"#26303f",0,0,0,g,"z");let y=bt(.13,.01,.03,"#9aa3ad",0,0,.09,g);c.push(y)}let l=ve(e,0,-.06,-.2);vn(.07,.14,"#26303f",0,0,0,l);let f=bt(.13,.01,.03,"#9aa3ad",0,.08,0,l);return c.push(f),n.tether!==!1&&(Gn(new $e(new ke([new S(0,.3,-.4),new S(0,.9,-1),new S(0,1.8,-1.4),new S(0,3,-1.6)]),20,.015,6),"#ffcc33",0,.25,0,t).userData.fx=!0),Fs(t,(h,d)=>{e.position.y=.25+Math.sin(h*1.4)*.04,c.forEach((u,g)=>{g<4?u.rotation.z+=d*25:u.rotation.y+=d*25})})}function gp(n={}){let t=new z,e=n.kind||"이중저",i=n.w||16,s=n.l||20,r=n.h||2.5,o=n.color||"#9c4a35",a="#8a3f2d";if(e==="이중저"){bt(i,.2,s,o,0,0,0,t);for(let c=0;c<=5;c++)bt(.18,r-.04,s,a,-i/2+.1+c*(i-.2)/5,.2,0,t);for(let c=0;c<=6;c++){let l=-s/2+.1+c*(s-.2)/6;bt(i,r,.16,o,0,.2,l,t);for(let f=0;f<5;f++)Gn(new wt(.45,.45,.2,14),"#5a2a1e",-i/2+(f+.5)*i/5,.2+r/2,l,t).rotation.x=Te/2}for(let c=0;c<14;c++)bt(.12,.35,s,"#7a3626",-i/2+.6+c*(i-1.2)/13,.2,0,t);n.top!==!1&&bt(i,.18,s*.5,o,0,.2+r,-s/4,t)}else{let c=i*.7,l=new me;l.moveTo(0,0),l.absarc(0,c,c,-Te/2,0,!1),l.lineTo(c+.2,c),l.absarc(0,c,c+.2,0,-Te/2,!0),l.closePath();let f=new Ye(l,{depth:s,bevelEnabled:!1});f.translate(-c/2,0,-s/2),Gn(f,o,0,0,0,t);for(let h=0;h<=5;h++){let d=-s/2+h*s/5,u=new me;u.absarc(0,c,c-.05,-Te/2,0,!1),u.absarc(0,c,c-.9,0,-Te/2,!0);let g=new Ye(u,{depth:.15,bevelEnabled:!1});g.translate(-c/2,0,d),Gn(g,a,0,0,0,t)}}for(let[c,l]of[[-i/3,-s/3],[i/3,-s/3],[-i/3,s/3],[i/3,s/3]]){let f=Gn(new Je(.25,.08,6,14,Te),"#e2b34a",c,e==="이중저"?r+.4:i*.7+.25,l,t)}return n.label!==""&&Zf(t,n.label||"B21P",3.6,1.1,0,e==="이중저"?1.3:i*.35,s/2+.2,0,"#ffffff","#1d2230"),t}function pv(n,t,e,i,s){let r=new S().subVectors(e,t),o=Gn(new ye(i,r.length(),i),s,0,0,0,n);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),o}function mv(n={}){let t=new z,e=n.span||180,i=n.h||90,s=n.girder||"#f4f5f2",r=n.leg||"#f2c04b",o=12,a=10,c=i-a;for(let p of[-o/2+1.5,o/2-1.5])bt(e+20,a,3,s,0,c,p,t);for(let p=0;p<=20;p++)bt(1,1,o-2,s,-e/2-10+p*(e+20)/20,c+a-1,0,t);bt(e+20.4,1.4,o+.4,n.stripe||"#2f6fb8",0,c+a*.45,0,t);for(let[p,m]of[[-e/2,!1],[e/2,!0]]){let x=ve(t,p,0,0);for(let _ of[-1,1])pv(x,new S(0,3,_*12),new S(0,c,_*(o/2-1.5)),m?2.8:4.2,r);bt(6,4,26,"#5a6170",0,0,0,x);for(let _ of[-11,-6,6,11])vn(1.2,3,"#2b2f36",0,1.2,_,x,"x");m||(bt(5,6,5,r,0,c-6,0,x),bt(4,3,3,"#f4f5f2",2.5,18,0,x))}let l=[-30,25].map(p=>{let m=ve(t,p,c+a,0);return bt(14,4,o+2,"#e3e6ea",0,0,0,m),bt(4,3,4,"#2f6fb8",-4,4,0,m),m}),f=ve(t),h=bt(4,2.5,3,"#e2484d",0,0,0,f),d=[0,1,2,3].map(()=>{let p=new ci(new pe().setFromPoints([new S,new S]),new Hn({color:"#333"}));return t.add(p),p}),u=gp({kind:"이중저",w:14,l:18,h:2.5,label:n.label||"B21P"});u.visible=n.load!==!1,t.add(u);let g=Jo("최고 인양 높이 78m","#ffd23f");g.scale.set(24,7,1),g.position.set(e/2-20,i+12,0),g.visible=n.labels!==!1,g.userData.fx=!0,t.add(g);let y=n.lo??5;return Fs(t,p=>{let m=Math.sin(p*.08)*50,x=y+(55-y)*(1+Math.sin(p*.15))/2;l[0].position.x=m-8,l[1].position.x=m+8,f.position.set(m,x,0),u.position.set(m,x-9,0),d.forEach((_,E)=>{let w=E<2?-8:8,M=E%2?2:-2;_.geometry.setFromPoints([new S(m+w,c+a,M),new S(m+w*.2,x+2.5,M*.5)])})})}function gv(n={}){let t=new z,e=n.color||"#ef7a32";bt(3,.08,.3,"#5a6170",0,0,-.25,t),bt(3,.08,.3,"#5a6170",0,0,.25,t);let i=ve(t);bt(.7,.25,.7,"#3a4150",0,.08,0,i);for(let[p,m]of[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])vn(.06,.05,"#1d2230",p,.12,m,i,"z");let s=ve(i,0,.33,0);vn(.17,.18,e,0,.09,0,s);let r=ve(s,0,.2,0);bt(.2,.2,.2,e,0,0,0,r);let o=ve(r,0,.15,0);bt(.12,.55,.14,e,0,0,0,o);let a=ve(o,0,.55,0);Ei(.08,"#3a4150",0,0,0,a,10,8),bt(.1,.1,.5,e,0,0,.25,a);let c=ve(a,0,0,.5);Ei(.06,"#3a4150",0,0,0,c,10,8);let l=ve(c);vn(.025,.28,"#c9ced6",0,-.1,.08,l).rotation.x=.9;let f=new S(0,-.2,.2),h=Ei(.05,fs("#e8f6ff"),f.x,f.y,f.z,l,8,6),d=Ei(.22,fs("#9fd8ff",.35),f.x,f.y,f.z,l,10,8),u=[];for(let p=0;p<14;p++){let m=Ei(.012,fs("#ffd36b"),0,0,0,t,4,3);u.push({m,o:p/14,a:p*2.4})}bt(.4,.45,.3,"#26303f",-.9,.08,.45,t);let g=new ci(new pe().setFromPoints([new S(-.9,.5,.45),new S(-.3,.7,.2),new S(0,.9,0)]),new Hn({color:"#1d2230"}));t.add(g),n.plate!==!1&&(bt(1.6,.02,.8,"#9c4a35",.9,0,.85,t),bt(1.6,.5,.02,"#9c4a35",.9,.02,.5,t));let y=new S;return Fs(t,p=>{let m=n.weld!==!1&&Math.sin(p*.6)>-.3;i.position.x=Math.sin(p*.2)*.8,r.rotation.y=.6+Math.sin(p*.5)*.2,o.rotation.x=.35+Math.sin(p*.7)*.1,a.rotation.x=.6+Math.sin(p*.7+1)*.15,h.visible=d.visible=m;let x=.7+Math.random()*.6;d.scale.setScalar(x),l.updateMatrixWorld(),h.getWorldPosition(y),t.worldToLocal(y),u.forEach(_=>{_.m.visible=m;let E=(p*2+_.o)%1;_.m.position.set(y.x+Math.cos(_.a)*E*.35,y.y+E*.15-E*E*.6,y.z+Math.sin(_.a)*E*.35)})})}var zs=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),ib=[zs("ship.bulk","선박","벌크선(울트라막스) · 굴뚝 강조","입주기업 장면(마린소프트 · 데이터플레어)","화물창 덮개 5개 · 데크 크레인 4대 · 선미 거주구 · 굴뚝(빛나는 테두리 · 이름표 · 연기)",uv,[{label:"굴뚝 강조",o:{}},{label:"강조 끄기",o:{highlight:!1}},{label:"연기 끄기",o:{smoke:!1}}],"전장 199.98m · 폭 32.24m · 형깊이 19.3m · 화물창 5 · 30톤 크레인 4대 · 용골~마스트 끝 46.7m(울트라막스 벌크선 공개 제원). 흘수 11m · 거주구 층수 · 굴뚝 크기는 가정값"),zs("ship.seaChest","선박","선체 단면(시체스트 · 해수 취입구)","입주기업 장면(프록시헬스케어)","선체를 길이 12m만큼 잘라 낸 단면. 아래 · 옆 시체스트와 격자, 해수 밸브 · 여과기 · 냉각수 펌프, 바닷물 흐름",dv,[{label:"깨끗한 상태",o:{}},{label:"부착생물 낌",o:{fouling:!0}},{label:"이름표 끄기",o:{labels:!1}}],"가정값: 단면 반폭 9m · 높이 10m · 이중저 1.8m · 시체스트 약 2.4 × 2.0m(일반 구조를 따른 그림)"),zs("ship.survey","선박","해양조사선(온누리호 크기)","입주기업 장면(유에스티21)","앞쪽 상부구조 · 선미 A프레임 · 우현 측면 갠트리와 CTD 채수기 · 윈치 · 실험실 컨테이너 · 선저 다중빔과 해저 스캔",Jf,[{label:"기본",o:{}},{label:"해저 스캔 끄기",o:{sonar:!1}}],"전장 63.8m · 폭 12.0m(한국해양과학기술원 온누리호). 장비 배치 · 상부구조 크기는 가정값"),zs("ship.usvSurvey","선박","무인 조사선(USV)","입주기업 장면(유에스티21)","선실 없는 선체 · 접는 마스트(GNSS 안테나 · 레이더 · 카메라 · 등) · 선저 다중빔 · 해저 스캔",$f,[{label:"마스트 폄",o:{}},{label:"마스트 접음",o:{mast:!1}}],"길이 8m · 폭 2.2m · 높이 2.3/4.4m · 흘수 0.7m(Kongsberg 사운더 USV)"),zs("equip.rovFalcon","장비","ROV(소형 관측급)","입주기업 장면(유에스티21)","틀 · 노란 부력재 · 카메라 돔 · 조명 · 수평 추진기 4개와 수직 추진기 · 케이블",Kf,[{label:"기본",o:{}},{label:"조명 끄기",o:{lights:!1}}],"길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)"),zs("equip.shipBlock","장비","조선소 블록","입주기업 장면(늘푸른정보기술)","이중저 블록(거더 · 늑판 · 보강재 · 인양 고리 · 블록 번호) / 곡블록(빌지 곡면)",gp,[{label:"이중저 블록",o:{}},{label:"곡블록",o:{kind:"곡블록",w:8,l:14}}],"가정값: 이중저 블록 20 × 16 × 2.5m"),zs("equip.goliath","장비","골리앗 크레인","입주기업 장면(늘푸른정보기술)","주 거더 · 고정 다리와 유연 다리 · 트롤리 둘 · 블록을 들어 옮김 · lo(훅 최저 높이, 기본 5)",mv,[{label:"블록 인양",o:{}},{label:"크레인만",o:{load:!1}}],"폭 180m · 높이 90m · 최고 인양 높이 78m(대우조선해양 900톤급). 거더 단면 · 다리 형태는 가정값"),zs("equip.weldRobot","장비","용접 로봇(이동식 6축)","입주기업 장면(늘푸른정보기술)","레일 대차 위 6축 팔 · 용접 토치와 아크 빛 · 불티 · 용접할 판",gv,null,"가정값: 팔 길이 약 1m · 레일 3m")];var{put:Fe,B:ct,C:Fn,S:Tn,G:Xt,seeded:lb,addTick:On,tex:yv,mat:_v}=ii,Wt=Math.PI,He=(n,t=1)=>new ee({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:de}),Le=(n,t,e,i,s,r,o,a="y",c=14)=>{let l=Fe(new wt(n,n,t,c),e,i,s,r,o);return a==="x"&&(l.rotation.z=Wt/2),a==="z"&&(l.rotation.x=Wt/2),l};function we(n,t,e,i,s){let r=new S().subVectors(e,t),o=Fe(new ye(i,r.length(),i),s,0,0,0,n);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),o}function Gi(n,t,e,i,s,r,o,a="#1f3f8f"){let c=yv((f,h,d)=>{f.clearRect(0,0,h,d),f.fillStyle=a,f.font=`900 ${d*.72}px "Noto Sans KR",sans-serif`,f.textAlign="center",f.textBaseline="middle",f.fillText(t,h/2,d/2+3)},512,110),l=new _t(new _e(e*512/110,e),new ee({map:c,transparent:!0,depthWrite:!1}));return l.position.set(i,s,r),l.rotation.y=o,n.add(l),l}var hs=(n,t,e=.06,i=.02)=>On(n,s=>{t.position.y=Math.sin(s*1.1)*e,t.rotation.z=Math.sin(s*.8)*i});function di(n,{L:t,W:e,T:i,D0:s,top:r,bottom:o,deckC:a="#8a9096",fs:c=.6,fine:l=.8,raise:f=0,rs:h=.8,rake:d=2,bw:u=!0,bwh:g=1,inn:y="#dfe3e8"}){let p=x=>{let _=e/2;if(x<.05)return _*(.88+.12*x/.05);if(x<=c)return _;let E=(x-c)/(1-c);return _*Math.pow(Math.max(0,1-E*E),l)},m=x=>s+(x>h?f:0)+.4*Math.pow(Math.max(0,(x-.6)/.4),2);return n.add(ls({L:t,Bm:e,T:i,deck:m,hw:p,top:r,bottom:o,deckC:a,rake:d,extra:f?[h-1e-4,h]:[]})),u&&hr(n,{L:t,hw:p,deck:m,s0:.004,s1:.99,h:g,out:r,inn:y,step:.03}),{hw:p,deck:m,Z:x=>-t/2+x*t}}function yp(n,t,e,i,s,r){for(let o of[1,-1]){let c=o*(e(.78)+.03),l=i(.78),f=t*.035,h=(d,u,g)=>{let y=new _t(new _e(g,l*1.6),He(u));y.position.set(o*(e(.78-d/t)+.04),l*.45,s(.78)-d),y.rotation.y=o*Wt/2,y.rotation.z=o*.5,n.add(y)};h(0,"#1f4fb0",f),h(f*.9,"#e2484d",f*.25),Gi(n,"해양경찰",l*.32,o*(e(.55)+.05),l*.55,s(.55),o*Wt/2),r&&Gi(n,r,l*.35,o*(e(.88)+.05),l*.62,s(.88),o*Wt/2,"#1d2230")}}function xv(n={}){let t=n.L||42.3,e=n.W||6.8,i=new z,s=Xt(i),{hw:r,deck:o,Z:a}=di(s,{L:t,W:e,T:1.4,D0:2.2,top:"#f6f7f9",bottom:"#a3282d",fs:.5,fine:.7,rake:3,bwh:.8});yp(s,t,r,o,a,n.num||"1007");let c=a(.4),l=a(.68);ct(e-1.6,2.4,l-c,"#f6f7f9",0,2.2,(c+l)/2,s);let f=4.6;ct(e-2,2.2,6,"#f6f7f9",0,f,l-3,s);let h=ct(e-2.1,.9,.06,"#1d2a44",0,f+1.1,l+.02,s);h.rotation.x=-.25;for(let x of[1,-1])ct(.05,.8,5,"#1d2a44",x*((e-2)/2+.02),f+1.2,l-3,s);let d=l-3.5;Fn(.12,.15,4,"#f6f7f9",0,f+2.2,d,s,8),ct(2.4,.12,.12,"#f6f7f9",0,f+5.2,d,s);let u=Xt(s,0,f+6.4,d);ct(1.8,.14,.26,"#2b3550",0,0,0,u);let g=Tn(.13,He("#ff3b3b"),-.6,f+5.45,d,s,8,6),y=Tn(.13,He("#3b7bff"),.6,f+5.45,d,s,8,6),p=Xt(s,0,o(.86),a(.86));Le(.25,.5,"#5a6170",0,.25,0,p),Le(.05,1.3,"#3a4150",0,.7,.6,p,"z");let m=Xt(s,0,2.2,a(.1));return Le(.32,5,"#26303f",-.75,.35,0,m,"z"),Le(.32,5,"#26303f",.75,.35,0,m,"z"),ct(1.3,.3,4.6,"#f6f7f9",0,.2,0,m),Le(.06,1.6,"#c9ced6",0,1.2,-1.6,m),On(i,x=>{s.position.y=Math.sin(x*1.2)*.08,s.rotation.z=Math.sin(x*.9)*.015,u.rotation.y=x*2.5;let _=Math.sin(x*8)>0;g.visible=_,y.visible=!_}),i}function Ev(n={}){let t=n.L||80,e=n.W||13,i=new z,s=Xt(i),r=n.hull||"#2c3e8f",{deck:o,Z:a}=di(s,{L:t,W:e,T:4.5,D0:2.2,top:r,bottom:"#a3282d",deckC:"#7a4e3e",raise:2.2,rs:.88,rake:3.5,bwh:1,inn:r});for(let[d,u]of[[.22,.5],[.53,.84]]){let g=(a(d)+a(u))/2,y=(u-d)*t;ct(e*.7,1.2,y,"#3a4150",0,2.2,g,s),ct(e*.68,.5,y-.3,n.hatch||"#d9434b",0,3.4,g,s);for(let p=1;p<6;p++)ct(e*.68,.08,.2,"#a8343a",0,3.9,g-y/2+p*y/6,s)}let c=[],l=[];for(let[d,u]of[[.22,.5],[.53,.84]])l.push(Xt(s,0,3.9,(a(d)+a(u))/2));for(let d of[.36,.69]){let u=a(d),g=Xt(s,0,2.2,u+5);Fn(.35,.4,7,"#f2c94c",0,0,0,g,10),ct(.9,.5,.9,"#c9a64a",0,6.8,0,g);let y=Xt(g,0,1.5,0);ct(.8,.6,.8,"#3a4150",0,-.3,0,y);let p=Xt(y);ct(.35,.35,12,"#f2c94c",0,-.17,-6,p),p.rotation.x=.45,ct(.45,.4,.4,"#3a4150",0,-.2,-12,p);let m=Fe(new wt(.04,.04,1,5),"#2b2f36",0,0,0,s),x=Xt(s);ct(.45,.35,.3,"#f2c94c",0,0,0,x),Fn(.06,.06,.25,"#3a4150",0,-.25,0,x,6);let _={kp:g,sl:y,jb:p,hook:x,Lb:12,drop:2.5},E=new S(0,0,0),w=new S(1,1,1);_.update=()=>{p.updateMatrixWorld(!0);let M=s.worldToLocal(p.localToWorld(new S(0,0,-12)));x.position.set(M.x,M.y-_.drop-.35,M.z),m.position.set(M.x,M.y-_.drop/2,M.z),m.scale.set(1,_.drop,1)},_.aim=(M,A)=>{g.updateMatrixWorld(!0);let I=y.parent.worldToLocal(M.clone());y.rotation.y=Math.atan2(-I.x,-I.z);let v=Math.hypot(I.x,I.z);p.rotation.x=Math.acos(Math.min(.985,v/_.Lb)),p.updateMatrixWorld(!0);let b=p.localToWorld(new S(0,0,-12));return s.getWorldScale(w),_.drop=Math.max(.5,(b.y-A)/w.y-.6),_.update(),_.hook},_.update(),c.push(_)}i.userData.cranes=c,i.userData.hatchTops=l;let f=a(.02),h=a(.17);for(let d=0;d<3;d++)ct(e-2-d*.5,2.6,h-f-d*.8,"#f7f7f3",0,2.2+d*2.6,(f+h)/2-d*.3,s);if(ct(e-1,.8,.06,"#26375e",0,2.2+2*2.6+1.2,h-1.6+.03,s),ct(e,.2,4,"#e3e6ea",0,2.2+3*2.6,h-3,s),ct(2,3.6,2.4,"#f7f7f3",0,2.2+3*2.6,f+2.5,s),ct(2.05,.8,2.45,"#1d2230",0,2.2+3*2.6+3.6,f+2.5,s),Fn(.12,.15,5,"#f7f7f3",0,2.2+3*2.6,h-3,s,8),Fn(.1,.12,7,"#f7f7f3",0,o(.95),a(.95),s,8),n.name)for(let d of[1,-1])Gi(s,n.name,1.4,d*(e/2+.05),1.2,a(.86),d*Wt/2,"#ffffff");return hs(i,s,.1,.01)}function vv(n={}){let t=n.L||30,e=n.W||10,i=new z,s=Xt(i),r=n.hull||"#2f6fb8",o=p=>{let m=e/2,x=Math.min(p,1-p);return x>.12?m:m*Math.sqrt(1-Math.pow(1-x/.12,2))*.5+m*.5};s.add(ls({L:t,Bm:e,T:1.6,deck:()=>1.4,hw:o,top:r,bottom:"#26303f",deckC:"#9aa3ad",rake:.5}));let a=5.2;ct(e-1.2,a,t*.62,n.house||"#f4f6f9",0,1.4,-t*.06,s);let c=e/2-.4,l=new me;l.moveTo(c,0),l.absarc(0,0,c,0,Wt,!1),l.lineTo(c,0);let f=new Ye(l,{depth:t*.62,bevelEnabled:!1,curveSegments:16});f.translate(0,0,-t*.31);let h=Fe(f,n.roof||"#ef7a32",0,1.4+a,-t*.06,s);h.scale.y=.35;for(let p=0;p<3;p++)Le(.35,.6,"#c9ced6",0,1.4+a+c*.35+.2,-t*.06-t*.2+p*t*.2,s);for(let p=0;p<5;p++)ct(.06,1.2,1.6,"#26375e",e/2-.58,3.2,-t*.3+p*3.2,s);let d=Xt(s,0,1.4,t*.36);ct(e-1.6,3,4,"#f4f6f9",0,0,0,d),ct(e-2,2.4,3.4,"#f4f6f9",0,3,-.2,d),ct(e-2.1,.8,.06,"#1d2a44",0,4.1,1.52,d),Fn(.1,.1,3,"#c9ced6",1.5,5.4,0,d,6),Tn(.25,"#ffffff",1.5,8.5,0,d,8,6),ct(1.6,.1,.2,"#2b3550",-1.2,5.6,0,d);let u=Xt(s,-e/2+1.2,1.4,t*.2);Fn(.3,.35,2,"#f2c04b",0,0,0,u,8);let g=Xt(u,0,2,0);ct(.3,.3,6,"#f2c04b",0,0,3,g),g.rotation.x=-.5;let y=Xt(s);for(let p=0;p<4;p++){let m=[];for(let x=0;x<=12;x++){let _=x/12;m.push(new S(e/2+_*22,Math.sin(_*Wt)*.2+(_>.05?-.1:1.6),-t*.25+p*4+_*(p-1.5)*10))}Fe(new $e(new ke(m),30,.12,6),"#1d2230",0,0,0,y)}if(y.userData.fx=!0,y.visible=n.pipes!==!1,n.name)for(let p of[1,-1])Gi(s,n.name,1,p*(e/2+.05),.7,0,p*Wt/2,"#ffffff");return hs(i,s,.05,.006)}function Mv(n={}){let t=new z,e=n.base||.5,i=Xt(t,0,.45,0);ct(e+.3,.05,.05,"#c9ced6",0,0,0,i);for(let r of[-(e+.3)/2,(e+.3)/2])ct(.05,.4,.05,"#c9ced6",r,-.4,0,i);ct(e+.3,.05,.05,"#c9ced6",0,-.4,0,i);for(let r of[-e/2,e/2]){Le(.07,.3,"#2b3550",r,.1,0,i,"z");let o=Fe(new on(.068,14,10,0,Wt*2,0,Wt/2),new Pe({color:"#9fd8ff",transparent:!0,opacity:.55}),r,.1,.15,i);o.rotation.x=Wt/2}Le(.05,.18,"#3a4150",0,-.15,.02,i,"z");let s=Tn(.04,He("#fff6d8"),0,-.15,.12,i,8,6);if(Fe(new $e(new ke([new S(0,.5,-.1),new S(.1,.9,-.3),new S(.3,1.6,-.4)]),12,.012,6),"#1d2230",0,0,0,t).userData.fx=!0,n.view!==!1)for(let r of[-e/2,e/2]){let o=new Ue(.9,2.4,16,1,!0);o.translate(0,-1.2,0),o.rotateX(-Wt/2);let a=new _t(o,He("#7fe3ff",.1));a.position.set(r,.55,.15),a.userData.fx=!0,t.add(a)}return On(t,r=>{s.visible=Math.sin(r*2)>-.5})}function bv(n={}){let t=new z,e=n.h||3;Le(.07,e,"#c9ced6",0,e/2,0,t),ct(.5,.05,.5,"#9aa3ad",0,0,0,t),ct(.35,.45,.2,"#e9edf2",0,1.2,.12,t),Le(.03,.12,"#9aa3ad",0,e+.06,0,t);let i=Xt(t,0,e+.12,0);i.rotation.x=-.5,ct(.8,.04,.55,"#1d3f8f",0,-.02,0,i),ct(.4,.06,.06,"#e9edf2",.2,e-.2,0,t);let s=Xt(t,.4,e-.23,0);Le(.12,.1,"#f4f5f2",0,-.05,0,s);let r=Xt(s,0,-.15,0);Tn(.12,"#f4f5f2",0,0,0,r,14,10);let o=Fe(new on(.1,14,10,0,Wt*2,Wt/2,Wt/2),new Pe({color:"#1d2a44",transparent:!0,opacity:.75}),0,-.02,0,r);Fe(new wt(.03,.03,.03,10),"#0b0f17",0,-.02,.1,r).rotation.x=Wt/2;let a=Tn(.03,He("#ff5a4a"),.06,.03,.1,r,6,4);return On(t,c=>{s.rotation.y=Math.sin(c*.35)*1.6,r.rotation.x=.3+Math.sin(c*.5)*.2,a.visible=Math.sin(c*3)>0})}function Tv(n={}){let t=new z,e=Xt(t),i=n.color||"#f2c04b";Fe(new wt(1.2,.9,.9,24),i,0,0,0,e),Fe(new Je(1.18,.08,6,24),"#2b2f36",0,.2,0,e).rotation.x=Wt/2,Fe(new wt(.9,.6,.6,20),"#2b2f36",0,-.75,0,e);let s=Xt(e,0,.45,0);for(let l=0;l<3;l++){let f=l*Wt*2/3;we(s,new S(Math.cos(f)*.7,0,Math.sin(f)*.7),new S(Math.cos(f)*.25,2.2,Math.sin(f)*.25),.07,i);let h=ct(.62,.7,.04,"#1d3f8f",0,0,0,s);h.position.set(Math.cos(f+Wt/3)*.5,.7,Math.sin(f+Wt/3)*.5),h.rotation.y=-(f+Wt/3)+Wt/2,h.rotation.x=-.2}let r=Tn(.12,He("#ffd36b"),0,2.45,0,s,10,8);Fn(.13,.13,.12,"#2b2f36",0,2.25,0,s,10);for(let l of[0,Wt/2])ct(.5,.08,.08,i,0,2.75,0,s).rotation.set(0,l,.78);Fn(.015,.015,.9,"#2b2b2b",.2,2.2,0,s,4);let o=Xt(s,-.2,2.6,0);for(let l=0;l<3;l++){let f=Fe(new on(.05,6,4,0,Wt*2,0,Wt/2),"#f4f5f2",Math.cos(l*2.1)*.14,0,Math.sin(l*2.1)*.14,o)}let a=[];for(let l=0;l<10;l++)a.push(new S(Math.sin(l*.5)*.3,-1.05-l*.5,l*.2));let c=Fe(new $e(new ke(a),20,.03,5),"#5a6170",0,0,0,e);return c.userData.fx=!0,On(t,l=>{e.position.y=Math.sin(l*1.2)*.08,e.rotation.z=Math.sin(l*.9)*.05,e.rotation.x=Math.sin(l*.7)*.04,r.visible=l%4<.5,o.rotation.y=l*4}),t}function wv(n={}){let t=new z,e=.6,i=.8,s=n.h||1.2,r="#1d2230";ct(e-.02,.08,i-.02,r,0,0,0,t),ct(e-.02,.04,i-.02,r,0,s-.04,0,t);for(let f of[-e/2+.02,e/2-.02])ct(.04,s,i,"#262c38",f,0,0,t);ct(e,s,.03,"#262c38",0,0,-i/2+.015,t);let o=[],a=.12;[[.09,"#cfd5de",4],[.09,"#cfd5de",4],[.045,"#2b3550",24],[.135,"#9aa3ad",6],[.09,"#cfd5de",4],[.045,"#2b3550",24]].forEach(([f,h,d])=>{ct(e-.08,f-.006,i-.12,h,0,a,0,t),ct(e-.1,f-.02,.01,"#1d2230",0,a+.007,i/2-.06,t);for(let u=0;u<Math.min(d,12);u++){let g=Tn(.006,He(u%3?"#43d17a":"#5fe0f5"),-e/2+.07+u*.035,a+f/2,i/2-.05,t,4,3);o.push(g)}a+=f});let l=ct(e-.02,s-.14,.02,new Pe({color:"#9fb8d8",transparent:!0,opacity:.25}),0,.1,i/2+.01,t);return l.castShadow=!1,ct(.02,.3,.03,"#c9ced6",e/2-.06,s/2,i/2+.03,t),On(t,f=>o.forEach((h,d)=>{h.visible=Math.sin(f*(4+d%5)+d)>-.2}))}function Sv(n={}){let t=new z,e=n.color||"#ef7a32",i=Xt(t);ct(.8,.28,1,"#f4f5f2",0,.12,0,i),ct(.82,.06,1.02,e,0,.38,0,i);for(let[a,c]of[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]])Le(.12,.08,"#26303f",a,.12,c,i,"x",16);Le(.07,.08,"#26303f",0,.48,.4,i);let s=Le(.06,.05,"#5fe0f5",0,.55,.4,i);Fn(.025,.025,.7,"#c9ced6",-.3,.44,.4,i,6),ct(.12,.08,.1,"#26303f",-.3,1.12,.4,i);let r=Tn(.03,He("#43d17a"),.3,.5,.45,i,6,4);ct(.7,.1,.55,"#3a4150",0,.44,-.15,i);let o=ct(.4,.3,.35,n.box||"#9b8ff5",0,.54,-.15,i);return On(t,a=>{s.rotation.y=a*8,r.visible=Math.sin(a*3)>0,i.position.y=Math.abs(Math.sin(a*6))*.006})}function Rv(n={}){let t=new z,e=Xt(t),i="#d9312b",s="#1d1f24",r=n.kind!=="구형";if(ct(1.5,.08,2.2,i,0,.05,-.2,e),r){let p=new me;p.absarc(0,0,1.45,Wt*.08,Wt*.92,!0),p.absarc(0,0,1.05,Wt*.92,Wt*.08,!1);let m=new Ye(p,{depth:.38,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});m.rotateX(-Wt/2);let x=Fe(m,s,0,.02,-.25,e);x.rotation.y=Wt,x.scale.set(1,1,1.25)}else for(let p of[-.85,.85])Fe(new li(.22,2.6,4,10),s,p,.2,0,e).rotation.x=Wt/2;let o=Xt(e,0,.13,.45);ct(1.2,.5,.9,s,0,0,0,o);for(let p=0;p<5;p++)ct(.14,.12,.5,"#2b2f36",-.4+p*.2,.5,0,o);let a=Xt(o,0,.5,-.75),c=new me;c.moveTo(-.4,0),c.lineTo(.4,0),c.lineTo(.4,.3),c.lineTo(-.2,.75),c.lineTo(-.4,.75),c.closePath();let l=new Ye(c,{depth:.9,bevelEnabled:!1});l.translate(0,0,-.45);let f=Fe(l,i,0,0,0,a);f.rotation.y=Wt/2;let h=Fe(new Je(.12,.035,6,14,Wt*1.3),i,0,1.1,-.55,o);h.rotation.y=Wt/2,Fn(.035,.035,.45,i,0,.55,-.55,o,6),Fe(new Je(.18,.025,6,14,Wt),s,0,.5,.3,o).rotation.y=Wt/2;let d=Le(.22,1.1,"#f2efe8",0,.2,1.15,e,"x",18),u=Xt(o,0,.5,.4);ct(.16,.1,.1,"#26303f",0,.05,0,u);let g=Le(.06,.07,"#26303f",.3,.06,0,u);if(!r||n.bag){let p=Fe(new li(.3,1.2,4,10),"#f2d23f",0,.1,-1.9,e);p.rotation.x=Wt/2,p.userData.fx=!1}let y=Xt(t);y.userData.fx=!0;for(let p=0;p<6;p++){let m=Tn(.2,He("#ffffff",.5),p%2?.6:-.6,.02,1.3+p*.1,y,6,4);m.scale.y=.2}return On(t,p=>{e.position.y=Math.sin(p*1.3)*.03,e.rotation.z=Math.sin(p*1.1)*.02,d.rotation.x=p*3,g.rotation.y=p*6}),t}function Av(n={}){let t=new z,e=Ve({color:n.color||"#2c3e8f",hair:n.hair??ne.hairDark,pants:n.pants,height:n.height,arms:!0});t.add(e);let[i,s]=e.userData.arms;s.rotation.z=1.1,s.rotation.x=-.3;let r=Le(.012,1,"#333333",0,-.95,0,s);if(i.rotation.x=-.5,n.screen!==!1){let o=Xt(t,1.6,0,.6);o.rotation.y=-Wt/2+.5,ct(1.8,1.05,.05,"#1f2d4d",0,1,0,o),ct(1.7,.95,.02,He("#5fe0f5",.9),0,1.05,.03,o),Fn(.04,.04,1,"#9aa3b0",0,0,-.05,o,6)}return On(t,o=>{s.rotation.z=1+Math.sin(o*1.4)*.2,e.rotation.y=Math.sin(o*.4)*.25})}function Cv(n={}){let t=n.len||1.4,e=new z,i=Xt(e,0,t*.25,0),s=n.back||"#1d2f5a",r=[];for(let x=0;x<=24;x++){let _=x/24,E=.135*Math.pow(Math.sin(Math.min(1,_*1.15)*Wt*.5+(_>.87,0)),.7)*(_<.9?Math.pow(1-Math.max(0,_-.6)/.4,1.4):.12)+.004;r.push(new mt(E,_))}let o=new sr(r,20);o.rotateX(-Wt/2),o.scale(t,t,t),o.translate(0,0,t*.55);let a=o.attributes.position,c=[],l=new $t(s),f=new $t("#d8dee6");for(let x=0;x<a.count;x++){a.setX(x,a.getX(x)*.78);let _=Rd.smoothstep(a.getY(x),-.02*t,.03*t);c.push(...f.clone().lerp(l,_).toArray())}o.setAttribute("color",new te(c,3)),o.computeVertexNormals();let h=new _t(o,new Pe({vertexColors:!0,side:de}));i.add(h);let d=(x,_)=>{let E=new me;E.moveTo(...x[0]),x.slice(1).forEach(M=>E.lineTo(...M));let w=new _t(new Ai(E),_v(_,{side:de}));return w.rotation.y=-Wt/2,w},u=Xt(i,0,0,-t*.5),g=d([[0,0],[-.05,.17],[-.13,.2],[-.05,0],[-.13,-.2],[-.05,-.17]].map(([x,_])=>[x*t,_*t]),s);u.add(g);let y=d([[0,0],[-.08,.13],[-.1,.12],[-.06,0]].map(([x,_])=>[x*t,_*t]),"#c9a23a");y.position.set(0,.11*t,-t*.08),i.add(y);let p=d([[0,0],[-.08,-.12],[-.1,-.11],[-.06,0]].map(([x,_])=>[x*t,_*t]),"#c9a23a");p.position.set(0,-.1*t,-t*.08),i.add(p);let m=d([[0,0],[.02,.07],[-.12,.02],[-.12,0]].map(([x,_])=>[x*t,_*t]),s);m.position.set(0,.12*t,t*.12),i.add(m);for(let x of[1,-1]){let _=d([[0,0],[-.1,.02],[-.12,-.01]].map(([E,w])=>[E*t,w*t]),s);_.rotation.set(0,-Wt/2+x*.35,0),_.position.set(x*.09*t,-.01*t,t*.2),i.add(_)}for(let x=0;x<7;x++)for(let _ of[1,-1])ct(.012*t,.02*t,.02*t,"#f2c230",0,_*(.055-x*.006)*t-.01*t,-t*(.2+x*.035),i);return On(e,x=>{u.rotation.y=Math.sin(x*5)*.35,i.rotation.y=Math.sin(x*5)*.05}),e}function Pv(n={}){let t=n.L||122.3,e=n.W||15,i=new z,s=Xt(i),{hw:r,deck:o,Z:a}=di(s,{L:t,W:e,T:4.8,D0:6.5,top:"#f6f7f9",bottom:"#a3282d",fs:.45,fine:.65,rake:7,raise:1.5,rs:.7,bwh:1.1});yp(s,t,r,o,a,n.num||"3009");let c=Xt(s,0,o(.82),a(.82));Fe(new wt(1.1,1.4,1.4,10),"#c9ced6",0,.7,0,c),Le(.12,3.5,"#9aa3ad",0,1,2,c,"z");let l=a(.38),f=a(.68);ct(e-3,3,f-l,"#f6f7f9",0,6.5,(l+f)/2,s),ct(e-4,3,(f-l)*.7,"#f6f7f9",0,9.5,f-(f-l)*.35,s);let h=12.5;ct(e-4,3,9,"#f6f7f9",0,h,f-4.5,s);let d=ct(e-4.1,1.2,.08,"#1d2a44",0,h+1.4,f+.04,s);for(let E of[1,-1])ct(.08,1.1,8,"#1d2a44",E*((e-4)/2+.04),h+1.4,f-4.5,s),ct(2.2,.12,2,"#e3e6ea",E*(e/2-.5),h,f-2,s);let u=f-6,g=Xt(s,0,h+3,u);we(g,new S(-1.5,0,1),new S(0,10,0),.35,"#f6f7f9"),we(g,new S(1.5,0,1),new S(0,10,0),.35,"#f6f7f9"),we(g,new S(0,0,-1.5),new S(0,10,0),.35,"#f6f7f9"),ct(4,.2,.2,"#f6f7f9",0,7,0,g);let y=Xt(g,0,10.6,0);ct(3.5,.2,.4,"#2b3550",0,0,0,y),Tn(.7,"#ffffff",0,12,0,g,12,8);let p=Tn(.2,He("#ff3b3b"),-1.6,7.3,0,g,8,6),m=Tn(.2,He("#3b7bff"),1.6,7.3,0,g,8,6);ct(3.5,5,4.5,"#f6f7f9",0,9.5,l+3.5,s),ct(3.55,1,4.55,"#1d2230",0,14.5,l+3.5,s);for(let E of[1,-1]){let w=Xt(s,E*(e/2-1.2),8.5,l+9);Le(.4,6,"#ef7a32",-.4,.4,0,w,"z"),Le(.4,6,"#ef7a32",.4,.4,0,w,"z"),ct(.9,.3,5.6,"#f6f7f9",0,.4,0,w)}ct(e-4,5,14,"#f6f7f9",0,6.5,a(.27),s),ct(e-4.2,4.2,.1,"#c9ced6",0,6.5,a(.27)-7.05,s);let x=Xt(s,0,o(.1)+.05,a(.1));ct(e-1,.1,22,"#5a6170",0,0,0,x);let _=new _t(new os(4,4.4,32),He("#f2c04b"));return _.rotation.x=-Wt/2,_.position.y=.12,x.add(_),Gi(x,"H",3,0,.13,0,0,"#ffffff").rotation.x=-Wt/2,On(i,E=>{s.position.y=Math.sin(E*.6)*.15,s.rotation.z=Math.sin(E*.45)*.012,y.rotation.y=E*1.8;let w=Math.sin(E*6)>0;p.visible=w,m.visible=!w}),i}function Lv(n={}){let t=n.L||15,e=n.W||4.24,i=new z,s=Xt(i),{hw:r,deck:o,Z:a}=di(s,{L:t,W:e,T:.9,D0:1.3,top:n.hull||"#ff7a1a",bottom:"#2b3550",fs:.45,fine:.7,rake:1.2,bwh:.6});for(let h of[1,-1]){let d=[];for(let u=0;u<=20;u++){let g=.03+u/20*.9;d.push(new S(h*(r(g)+.1),1,a(g)))}Fe(new $e(new ke(d),30,.14,6),"#26303f",0,0,0,s)}let c=a(.55);ct(e-1.2,1.9,4.5,"#f6f7f9",0,1.3,c,s),ct(e-1.3,.7,.06,"#1d2a44",0,2.3,c+2.26,s).rotation.x=-.3;for(let h of[1,-1])ct(.06,.6,3.6,"#1d2a44",h*((e-1.2)/2+.03),2.35,c,s);let l=Xt(s,0,3.2,c-1.5);for(let h of[1,-1])we(l,new S(h*(e/2-.7),0,0),new S(h*(e/2-1.1),1.4,0),.12,"#f6f7f9");ct(e-2.1,.12,.12,"#f6f7f9",0,1.4,0,l);let f=Tn(.12,He("#3b7bff"),0,1.6,0,l,8,6);return Le(.15,.25,"#26303f",.6,1.6,.1,l,"z"),Tn(.06,"#ffffff",-.7,1.7,0,l,6,4),Fn(.15,.18,.7,"#26303f",0,o(.08),a(.08),s,10),ct(.6,.9,.06,"#c9ced6",e/2-.2,.3,a(.2),s),Gi(s,"해양경찰",.4,-(r(.5)+.05),.75,a(.5),-Wt/2,"#ffffff"),Gi(s,"해양경찰",.4,r(.5)+.05,.75,a(.5),Wt/2,"#ffffff"),On(i,h=>{s.position.y=Math.sin(h*1.3)*.06,s.rotation.z=Math.sin(h*1)*.03,f.visible=Math.sin(h*7)>0}),i}function Iv(n={}){let t=n.L||68,e=n.W||12.4,i=new z,s=Xt(i),r=n.band||"#1f4fb0",{hw:o,deck:a,Z:c}=di(s,{L:t,W:e,T:4,D0:3.6,top:"#f6f7f9",bottom:"#a3282d",fs:.5,fine:.75,rake:4,raise:2.4,rs:.78,bwh:1});for(let g of[1,-1]){let y=[];for(let p=0;p<=30;p++){let m=.02+p/30*.95;y.push(new S(g*(o(m)+.03),a(m)-1.3,c(m)))}Fe(new $e(new ke(y),40,.45,4),r,0,0,0,s),Gi(s,n.name||"무궁화 25",1.3,g*(o(.8)+.06),a(.8)-.1,c(.8),g*Wt/2,"#1d2a44"),Gi(s,"해양수산부",1,g*(o(.45)+.06),1.8,c(.45),g*Wt/2,r)}let l=c(.45),f=c(.74);for(let g=0;g<3;g++)ct(e-2-g,2.6,f-l-g*2.5,"#f6f7f9",0,3.6+g*2.6,(l+f)/2+g*1.25,s);let h=3.6+3*2.6;ct(e-4,2.5,6,"#f6f7f9",0,h,f-3,s),ct(e-4.1,1,.06,"#1d2a44",0,h+1.2,f+.03,s);for(let g of[1,-1])ct(.06,.9,5,"#1d2a44",g*((e-4)/2+.03),h+1.2,f-3,s);ct(e-3,.5,6.6,r,0,h+2.5,f-3,s),Fn(.15,.2,6,"#f6f7f9",0,h+3,f-3.5,s,8),ct(3,.15,.15,"#f6f7f9",0,h+7,f-3.5,s);let d=Xt(s,0,h+8.2,f-3.5);ct(2.6,.18,.3,"#2b3550",0,0,0,d),ct(2.2,4,3,"#f6f7f9",0,3.6+2.6,l+2,s),ct(2.25,.8,3.05,"#1d2230",0,3.6+6.6,l+2,s);let u=Xt(s,e/2-1.5,3.6+2.6,c(.4));return Le(.35,5.5,"#ef7a32",-.4,.35,0,u,"z"),Le(.35,5.5,"#ef7a32",.4,.35,0,u,"z"),On(i,g=>{s.position.y=Math.sin(g*.8)*.1,s.rotation.z=Math.sin(g*.6)*.015,d.rotation.y=g*2}),i}function Dv(n={}){let t=n.L||80,e=n.W||24,i=new z,s=Xt(i),{Z:r}=di(s,{L:t,W:e,T:3.5,D0:2.5,top:n.hull||"#3b4f9a",bottom:"#a3282d",deckC:"#6d7682",fs:.78,fine:1.1,rake:2,bwh:.8}),o=r(.92);ct(e-4,3,7,"#f6f7f9",0,2.5,o-3.5,s),ct(e-6,3,5,"#f6f7f9",0,5.5,o-2.5,s),ct(e-6.1,1,.06,"#1d2a44",0,6.6,o+.03,s),Fn(.15,.2,5,"#f6f7f9",0,8.5,o-3,s,8);for(let a=0;a<3;a++){let c=Xt(s,-6+a*4,3.7,r(.42)),l=new me;l.moveTo(0,-1.6),l.quadraticCurveTo(1.2,-1.6,1.8,0),l.lineTo(.4,50),l.lineTo(-.1,50),l.quadraticCurveTo(-.6,0,0,-1.6);let f=new Ye(l,{depth:.5,bevelEnabled:!1});f.rotateX(-Wt/2),f.translate(0,0,25);let h=Fe(f,"#f4f5f2",0,0,0,c);h.rotation.y=Wt;for(let d of[-20,0,18])ct(1.6,1.2,.6,"#ef7a32",0,-1.2,d,c)}for(let[a,c]of[[7.5,26],[-7.5+0,0]])c&&(Le(3,c,"#f4f5f2",a,2.5+3.4,r(.32),s,"z",20),Le(3.05,.4,"#c9ced6",a,2.5+3.4,r(.32)-c/2,s,"z",20),ct(5,1,1,"#ef7a32",a,2.5,r(.32)-8,s),ct(5,1,1,"#ef7a32",a,2.5,r(.32)+8,s));return Le(2.6,22,"#f4f5f2",7.5,2.5+2.6,r(.12),s,"z",18),hs(i,s,.1,.008)}function Hv(n={}){let t=new z,e=Xt(t,0,.6,0),i=Ve({color:n.color||"#1d2230",pants:n.color||"#1d2230",swim:2,arms:!0});i.rotation.x=Wt/2.15,i.position.set(0,0,-.85),e.add(i);let s=i.userData.up,[r,o]=i.userData.arms;r.rotation.x=o.rotation.x=.2,Le(.11,.62,"#f2c04b",0,.45,-.2,s),Tn(.06,"#9aa3ad",0,.78,-.2,s,6,4),ct(.42,.4,.18,n.bcd||"#2f6fb8",0,.28,.02,s),ct(.2,.08,.06,"#1d2a44",0,.82,.15,s);for(let c of i.userData.legs){let l=ct(.15,.03,.45,n.fin||"#f2c04b",0,-.55,.15,c)}let a=[];for(let c=0;c<5;c++){let l=Tn(.05,He("#ffffff",.7),0,0,0,t,8,6);l.userData.fx=!0,a.push(l)}return On(t,c=>{e.position.y=.6+Math.sin(c*.8)*.05,i.userData.legs.forEach((l,f)=>{l.rotation.x=Math.sin(c*3+f*Wt)*.35}),a.forEach((l,f)=>{let h=(c*.7+f/5)%1;l.position.set(.05,.85+h*1.4,.2),l.material.opacity=.8*(1-h)})})}function Uv(){let n=new z,t="#26303f",e=1.2,i=1.2,s=2.3;for(let[o,a]of[[-e/2,-i/2],[e/2,-i/2],[-e/2,i/2],[e/2,i/2]])ct(.07,s,.07,t,o,0,a,n);for(let o of[-i/2,i/2])ct(e,.07,.07,t,0,s-.07,o,n),ct(e,.06,.06,t,0,.05,o,n);for(let o of[-e/2,e/2])ct(.07,.07,i,t,o,s-.07,0,n);for(let o of[-e/2,e/2])ct(.05,.05,i,"#c9ced6",o,.75,0,n);let r=Xt(n,0,1.4,-i/2+.1);Le(.015,2.2,"#c9ced6",0,0,0,r,"x");for(let o of[1,-1])Le(.22,.05,"#1d2230",o*.8,0,0,r,"x",20),Le(.17,.04,"#e2484d",o*.86,0,0,r,"x",20);return ct(.3,.45,1.2,"#1d2230",0,0,.1,n),ct(.32,.08,1.2,"#2c3e8f",0,.45,.1,n),n}function Nv(n={}){let t=new z,e=n.h||60,i="#9aa3ad",s=7,r=1.6,o=12,a=[],c=h=>s+(r-s)*Math.min(1,h/(e*.85));for(let h=0;h<o;h++){let d=h*e*.85/o,u=(h+1)*e*.85/o,g=c(d),y=c(u);for(let[p,m]of[[1,1],[1,-1],[-1,-1],[-1,1]])we(t,new S(p*g,d,m*g),new S(p*y,u,m*y),.35,i);for(let p of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]]){let[m,x]=p;a.push(new S(m[0]*g,d,m[1]*g),new S(x[0]*y,u,x[1]*y),new S(x[0]*g,d,x[1]*g),new S(m[0]*y,u,m[1]*y))}}let l=e*.85;we(t,new S(-r,l,0),new S(0,e,0),.3,i),we(t,new S(r,l,0),new S(0,e,0),.3,i);let f=new rs(new pe().setFromPoints(a),new Hn({color:"#7f8a96"}));if(t.add(f),[[.55,9],[.68,8],[.8,7]].forEach(([h,d])=>{let u=e*h;we(t,new S(-d,u,0),new S(d,u,0),.5,i),we(t,new S(-d,u,0),new S(-c(u-3),u-3,0),.3,i),we(t,new S(d,u,0),new S(c(u-3),u-3,0),.3,i);for(let g of[1,-1]){let y=Xt(t,g*(d-.3),u,0);for(let p=0;p<8;p++)Fe(new wt(.22,.22,.06,10),"#6b8fb8",0,-.25-p*.3,0,y);Fn(.04,.04,2.6,"#5a6170",0,-2.6,0,y,5)}}),n.wires!==!1){let h=[];[[.55,9],[.68,8],[.8,7]].forEach(([u,g])=>{for(let y of[1,-1])for(let p of[-1,1]){let m=e*u-2.7;for(let x=0;x<12;x++){let _=p*x*4,E=p*(x+1)*4;h.push(new S(y*(g-.3),m-Math.pow(x/12,2)*4,_),new S(y*(g-.3),m-Math.pow((x+1)/12,2)*4,E))}}});let d=new rs(new pe().setFromPoints(h),new Hn({color:"#1d2230"}));d.userData.fx=!0,t.add(d)}return t}function zv(n={}){let t=new z,e=n.color||"#f2c04b",i="#f4f5f2";ct(1.8,.5,1.8,"#5a6170",0,0,0,t),Le(.35,6,i,0,3.25,0,t),Le(.5,.4,"#5a6170",0,6.4,0,t);let s=Xt(t,0,6.6,0),r=Xt(s);r.rotation.x=.6,Le(.3,7,e,0,3.5,0,r);let o=Xt(r,0,-.6,0);ct(1.2,1.2,1.4,"#3a4150",0,-1.2,0,o);let a=Xt(r,0,7,0);Tn(.45,"#5a6170",0,0,0,a,10,8);let c=Xt(a);c.rotation.x=2,Le(.26,7,e,0,3.5,0,c);let l=Xt(c,0,7,0);Tn(.35,"#5a6170",0,0,0,l,10,8),Le(.24,.6,"#5a6170",0,.4,0,l),ct(.7,.35,.7,"#e2484d",0,.7,0,l);for(let[h,d]of[[s,r],[a,c]]);let f=Fe(new $e(new ke([new S(.5,.5,0),new S(.5,4,0),new S(.5,6.6,0)]),8,.08,6),"#3a4150",0,0,0,t);return On(t,h=>{s.rotation.y=Math.sin(h*.2)*.3,r.rotation.x=.6+Math.sin(h*.3)*.1,c.rotation.x=2-Math.sin(h*.3)*.15})}function Fv(n={}){let t=new z,e=n.color||"#f2c04b",i=Xt(t,0,.55,0);ct(.42,.2,1,e,0,-.1,0,i),ct(.36,.08,.9,"#26303f",0,.1,0,i);for(let o of[.52,-.52])ct(.3,.14,.06,"#26303f",0,-.06,o,i),ct(.2,.06,.02,He("#5fe0f5"),0,-.03,o+(o>0?.035:-.035),i);ct(.12,.12,.16,"#26303f",0,.16,.3,i);let s=Le(.06,.06,"#5fe0f5",0,.26,.3,i),r=[];for(let[o,a,c]of[[-.24,.38,0],[.24,.38,Wt],[-.24,-.38,Wt],[.24,-.38,0]]){let l=Xt(i,o,-.12,a);ct(.08,.3,.08,"#26303f",0,-.3,0,l);let f=Xt(l,0,-.3,0);ct(.06,.3,.06,e,0,-.3,0,f),Tn(.04,"#1d2230",0,-.3,0,f,6,4),r.push({hip:l,kn:f,ph:c})}return On(t,o=>{r.forEach(a=>{let c=Math.sin(o*5+a.ph);a.hip.rotation.x=.5+c*.3,a.kn.rotation.x=-1+Math.max(0,c)*.4}),i.position.y=.52+Math.abs(Math.sin(o*5))*.015,s.rotation.y=o*6})}function Ov(){let n=new z,t=Xt(n),e=Xt(t,0,0,2.6),i=new me;i.moveTo(-.55,-1.6),i.lineTo(.55,-1.6),i.quadraticCurveTo(.6,.6,0,1.7),i.quadraticCurveTo(-.6,.6,-.55,-1.6);let s=new Ye(i,{depth:.55,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});s.rotateX(-Wt/2),Fe(s,"#e2484d",0,-.25,0,e),ct(.42,.2,1.1,"#1d2230",0,.36,-.4,e),ct(.7,.05,.08,"#1d2230",0,.85,.5,e),Fn(.04,.04,.4,"#1d2230",0,.45,.5,e,6),ct(.5,.1,.3,"#f4f5f2",0,.3,.95,e);let r=Ve({pose:"sit",color:"#2b3550",seat:.35,arms:!0});r.position.set(0,.2,-.5),r.userData.arms.forEach(f=>f.rotation.x=-1.1),e.add(r);let o=Xt(t,0,.15,-3.2),a=Fe(new li(.27,4.2,6,12),"#ffd23f",0,0,0,o);a.rotation.x=Wt/2;let c=Fe(new Ue(.27,.8,12),"#ffd23f",0,.25,2.6,o);c.rotation.x=-1.1;for(let f of[1,-1])Fe(new li(.12,3.2,4,8),"#ffd23f",f*.38,-.1,0,o).rotation.x=Wt/2;["#2f9e9a","#ff7fa8","#2f6fb8","#ef7a32"].forEach((f,h)=>{let d=Ve({pose:"sit",color:f,swim:1+h%2,seat:.25,arms:!0});d.position.set(0,.2,1.4-h*.95),d.userData.arms.forEach(u=>u.rotation.x=-.8),o.add(d),Fn(.025,.025,.25,"#1d2230",0,.25,1.7-h*.95,o,6)});let l=new ci(new pe().setFromPoints([new S(0,.25,1),new S(0,.3,-.6)]),new Hn({color:"#ffffff"}));return t.add(l),On(n,f=>{e.rotation.z=Math.sin(f*2)*.05,o.rotation.z=Math.sin(f*2+1)*.08,o.position.y=.15+Math.sin(f*2.4)*.05}),n}function Bv(n={}){let t=new z,e=Xt(t),i=4,s=.7,r=l=>s/2*Math.pow(Math.max(0,Math.sin(l*Wt)),.7);e.add(ls({L:i,Bm:s,T:.18,deck:l=>.2+.06*Math.sin(l*Wt),hw:r,top:n.color||"#ef7a32",bottom:n.color||"#ef7a32",deckC:n.color||"#ef7a32",rake:.25,N:24}));let o=Fe(new Je(.26,.04,6,20),"#1d2230",0,.3,0,e);o.rotation.x=Wt/2,o.scale.y=1.6;let a=Ve({pose:"sit",color:"#2f6fb8",seat:.05,arms:!0});a.position.y=.02,e.add(a),a.userData.arms.forEach(l=>{l.rotation.x=-1});let c=Xt(e,0,.95,.38);Le(.015,2.2,"#2b3550",0,0,0,c,"x");for(let l of[1,-1]){let f=ct(.04,.4,.15,"#f2c04b",l*1.05,-.2,0,c);f.rotation.x=l*.6}return On(t,l=>{c.rotation.z=Math.sin(l*2)*.45,c.rotation.y=Math.sin(l*2)*.2,e.position.y=Math.sin(l*1.4)*.03,e.rotation.z=Math.sin(l*2)*.04}),t}var nn="(다시 만듦 2026-12-12) ",fb={"ship.patrolBoat":{make:xv,desc:nn+"고속 선형 · 높은 조타실 · 레이더 마스트 · 경광등 · 선수 기관총 · 선미 고속단정 · 해경 도색",variants:[{label:"기본",o:{}}]},"ship.cargo":{make:Ev,desc:nn+"선수루 · 화물창 덮개 둘 · 데릭 크레인 둘 · 선미 거주구와 굴뚝",variants:[{label:"기본",o:{}}]},"ship.feed":{make:vv,desc:nn+"둥근 끝 바지 · 사료 저장고 6개(지붕 안) · 관제실 · 크레인 · 가두리로 가는 사료관",variants:[{label:"사료관 포함",o:{}},{label:"바지선만",o:{pipes:!1}}],basis:"가정값: 30 × 10m. 해상 사료 바지선의 일반 구조(저장고 · 송풍기 · 관제실 · 사료관)를 따름. 아가비타 자료는 찾지 못함"},"equip.stereoCam":{make:Mv,desc:nn+"가로대 양 끝 하우징 둘(돔 창) · 가운데 조명 · 틀 · 케이블 · 보는 범위",variants:[{label:"기본",o:{}},{label:"보는 범위 끄기",o:{view:!1}}],basis:"가정값: 두 렌즈 간격 0.5m(수중 스테레오 측정 카메라의 일반 구조)"},"equip.ptz":{make:bv,desc:nn+"기둥 · 함 · 태양광판 · 팔 끝에서 좌우로 도는 돔 카메라 · 적외선 등",variants:[{label:"기본",o:{}}],basis:"가정값: 기둥 3m · 돔 지름 0.24m"},"equip.controlBuoy":{make:Tv,desc:nn+"원반형 노란 부체 · 세 면 태양광판 탑 · 등명기 · 풍향풍속계 · 안테나 · X자 표지 · 계류 사슬",variants:[{label:"기본",o:{}}],basis:"가정값: 지름 2.4m · 탑 높이 2.9m(해양 관측 부이의 일반 구조)"},"equip.miniServer":{make:wv,desc:nn+"24U 짧은 랙 · 유리문 · 서버 · 스위치 · 표시등",variants:[{label:"기본",o:{}}],basis:"가정값: 0.6 × 0.8 × 1.2m(19인치 24U 랙)"},"equip.collectorBot":{make:Sv,desc:nn+"바퀴 넷 이동 로봇 · 라이다 · 카메라 기둥 · 짐칸의 자료 상자",variants:[{label:"기본",o:{}}],basis:"가정값: 0.8 × 1.0m"},"equip.koai":{make:Rv,desc:nn+"빨간 몸체 · 고리 · 검은 전지함 · 앞 흰 롤러 · 검은 말굽형 부력 띠(신형) / 양옆 부력체와 노란 수거망(구형)",variants:[{label:"신형(말굽 띠)",o:{}},{label:"구형(수거망)",o:{kind:"구형"}}],basis:"길이 3.84m(코아이 제원). 모양은 코아이 One Ocean Week 2026 발표자료 사진"},"person.teacher":{make:Av,desc:nn+"팔 있는 사람 · 지시봉을 든 팔 · 작은 발표 화면",variants:[{label:"화면 포함",o:{}},{label:"사람만",o:{screen:!1}}]},"nature.tuna":{make:Cv,desc:nn+"방추형 몸통 · 낫 모양 꼬리 · 낫 모양 등 · 뒷지느러미 · 노란 토막지느러미 · 꼬리 움직임",variants:[{label:"1.4m",o:{}},{label:"2m(큰 개체)",o:{len:2}}],basis:"길이 1.4m(양식 참다랑어 크기, 가정값). 모양은 참다랑어 일반 형태"},"ship.patrol":{make:Pv,desc:nn+"날카로운 함수 · 함포 · 높은 함교 · 레이더 마스트 · 굴뚝 · 고속단정 둘 · 격납고와 헬기갑판 · 해경 도색",variants:[{label:"기본",o:{}}]},"ship.rescue":{make:Lv,desc:nn+"주황 선체 · 흰 조타실 · 롤바(경광등 · 탐조등) · 방현재 · 견인 기둥 · 사다리",variants:[{label:"기본",o:{}}]},"ship.guidance":{make:Iv,desc:nn+"흰 선체 · 파란 띠 · 앞쪽 상부구조 · 마스트 · 고속단정 · 「무궁화」 글자",variants:[{label:"기본",o:{}}]},"ship.barge":{make:Dv,desc:nn+"앞쪽 선교 · 넓은 평갑판 · 날개 세 장과 받침대 · 타워 마디 둘",variants:[{label:"기본",o:{}}]},"ship.research":{make:n=>Jf({L:50,W:10,band:"#a77bc9",...n}),desc:nn+"정밀 해양조사선 부품을 50 × 10m · 보라 띠로 씀",variants:[{label:"기본",o:{}}]},"ship.usv":{make:n=>$f({L:8,W:2.6,hull:"#f2c04b",...n}),desc:nn+"정밀 무인 조사선 부품을 노란 선체로 씀",variants:[{label:"기본",o:{}}]},"person.diver":{make:Hv,desc:nn+"팔 있는 사람 · 공기통 · 부력조끼 · 마스크 · 오리발 · 발차기 · 물방울",variants:[{label:"기본",o:{}}]},"office.weight":{make:Uv,desc:nn+"파워랙 · 안전봉 · 바벨과 원판 · 벤치",variants:[{label:"기본",o:{}}],basis:"가정값: 1.2 × 1.2 × 2.3m"},"fac.pylon":{make:Nv,desc:nn+"격자 철골 네 다리 · 팔 세 단 · 애자 · 전선",variants:[{label:"전선 포함",o:{}},{label:"탑만",o:{wires:!1}}]},"equip.loadingArm":{make:zv,desc:nn+"기둥 · 안쪽 팔 · 균형추 · 바깥 팔 · 회전 관절 · 연결구",variants:[{label:"기본",o:{}}]},"equip.rov":{make:n=>Kf(n),desc:nn+"정밀 ROV 부품(소형 관측급)을 씀",variants:[{label:"기본",o:{}}],basis:"길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)"},"equip.patrolRobot":{make:Fv,desc:nn+"몸통 · 앞뒤 센서 · 엉덩이와 무릎이 있는 다리 넷 · 걸음",variants:[{label:"기본",o:{}}],basis:"가정값: 길이 1.1m · 높이 약 0.7m(산업용 네 다리 로봇 크기)"},"ship.banana":{make:Ov,desc:nn+"수상오토바이(좌석 · 손잡이 · 운전자) · 줄 · 노란 바나나 튜브 · 탑승자 넷",variants:[{label:"기본",o:{}}]},"ship.kayak":{make:Bv,desc:nn+"양 끝이 뾰족한 선체 · 조종석 · 실제 크기 사람 · 2.2m 양날 노",variants:[{label:"기본",o:{}}]}};var{put:Kt,B:N,C:le,S:Ne,G:It,seeded:nh,addTick:ri,tex:dr,mat:gn}=ii,Pt=Math.PI,Ct=(n,t,e)=>new S(n,t,e);function ro(n){let t=[],e=[],i=0;for(let c of n){let l=c.index?c.toNonIndexed():c;l.attributes.normal||l.computeVertexNormals(),t.push(l.attributes.position.array),e.push(l.attributes.normal.array),i+=l.attributes.position.count}let s=new Float32Array(i*3),r=new Float32Array(i*3),o=0;for(let c=0;c<t.length;c++)s.set(t[c],o),r.set(e[c],o),o+=t[c].length;let a=new pe;return a.setAttribute("position",new _n(s,3)),a.setAttribute("normal",new _n(r,3)),a}function pi(n,t,e){let i=new S().subVectors(t,n),s=new ye(e,i.length(),e);s.applyQuaternion(new Dn().setFromUnitVectors(Ct(0,1,0),i.clone().normalize()));let r=n.clone().add(t).multiplyScalar(.5);return s.translate(r.x,r.y,r.z),s}function Ko(n,t,e,i,s,r=s*.6,o=1){let a=[],c=d=>1+(o-1)*d/e,l=(d,u)=>{let g=c(u),y=d===0||d===3?-1:1,p=d<2?-1:1;return Ct(y*n/2*g,u,p*t/2*g)};for(let d=0;d<4;d++)a.push(pi(l(d,0),l(d,e),s));let f=Math.max(1,Math.round(e/i)),h=e/f;for(let d=0;d<=f;d++)for(let u=0;u<4;u++){let g=(u+1)%4,y=d*h;a.push(pi(l(u,y),l(g,y),r)),d<f&&a.push(pi(l(u,y),l(g,y+h),r))}return ro(a)}function Gv(n,t,e,i=16,s=6){let r=new $e(n,i,1,s,!1),o=r.attributes.position,a=new S;for(let c=0;c<=i;c++){let l=n.getPointAt(c/i),f=t+(e-t)*c/i;for(let h=0;h<=s;h++){let d=c*(s+1)+h;a.fromBufferAttribute(o,d).sub(l).multiplyScalar(f).add(l),o.setXYZ(d,a.x,a.y,a.z)}}return r.computeVertexNormals(),r}function Qf(n,t,e,i,s,r){let o=It(n,i,s,r);return Kt(new wt(t,t,e,14),"#26282d",0,0,0,o).rotation.z=Pt/2,Kt(new wt(t*.55,t*.55,e+.02,10),"#c9ced6",0,0,0,o).rotation.z=Pt/2,o}function ih(n,t,e,i,s,r,o,a=0,c="#ffffff",l="#1d2a44"){let f=dr((d,u,g)=>{d.fillStyle=c,d.fillRect(0,0,u,g),d.fillStyle=l,d.font=`900 ${g*.6}px "Noto Sans KR",sans-serif`,d.textAlign="center",d.textBaseline="middle",d.fillText(t,u/2,g/2+2)},Math.round(128*e/i),128),h=new _t(new _e(e,i),new ee({map:f}));return h.position.set(s,r,o),h.rotation.y=a,n.add(h),h}var _p,kv=()=>_p||(_p=dr((n,t,e)=>{n.clearRect(0,0,t,e),n.fillStyle="#7fe08a",n.beginPath(),n.arc(t/2,e/2,t/2-4,0,Pt*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(t*.56,e*.12),n.lineTo(t*.3,e*.55),n.lineTo(t*.48,e*.55),n.lineTo(t*.42,e*.88),n.lineTo(t*.7,e*.42),n.lineTo(t*.52,e*.42),n.closePath(),n.fill()},128,128));function jf(n,t,e,i,s,r){let o=new _t(new _e(t,t),new ee({map:kv(),transparent:!0,depthWrite:!1}));return o.position.set(e,i,s),o.rotation.y=r,n.add(o),o}function $o(n,t,e,i,s,r,o=4,a=2,c=0){let l=It(n,i,s,r);l.rotation.x=c;let f=t/o,h=e/a;for(let d=0;d<o;d++)for(let u=0;u<a;u++)N(f*.94,.05,h*.92,"#2c4f8a",-t/2+f*(d+.5),0,-e/2+h*(u+.5),l);return l}var ur=n=>(n.userData.fx=!0,n),th=["#e2484d","#2f6fb8","#2f9e9a","#f2c04b","#ef7a32","#7fae3b","#3b4f9a"];function eh(n,t,e,i,s,r){let o=It(n,i,s,r);N(t,2.59,2.44,e,0,0,0,o);for(let a of[-1,1])N(.12,2.6,2.46,"#2b3550",a*(t/2-.05),0,0,o);return o}var xp={회색:["#b9c9d8","#8fa3b8"],주황:["#f08a5a","#d8643a"],노랑:["#f2c04b","#d9a03a"],하늘:["#9fb8d0","#7f9ab8"]};function Vv(n={}){let[t,e]=xp[n.kind]||xp.회색,i=.4,s=.055,r=new z,o=It(r),a=[];for(let x=0;x<=18;x++){let _=x/18;a.push(new mt(s*Math.pow(Math.sin(Pt*Math.pow(_,.78)),.8)+(_<.5?.006*(1-_*2):0),_*i))}let c=new sr(a,12);c.rotateX(Pt/2),c.translate(0,0,-i*.5),Kt(c,t,0,0,0,o).scale.set(.5,1,1);let f=(x,_)=>new _t(new Ai(x),gn(_,{side:de})),h=It(o,0,0,-i*.5+.012),d=new me;d.moveTo(0,.012),d.lineTo(-.095,.07),d.quadraticCurveTo(-.06,0,-.095,-.07),d.lineTo(0,-.012),d.closePath();let u=f(d,e);u.rotation.y=-Pt/2,h.add(u);let g=new me;g.moveTo(.05,0),g.lineTo(-.06,0),g.lineTo(-.03,.045),g.closePath();let y=f(g,e);y.rotation.y=-Pt/2,y.position.set(0,s*.85,0),o.add(y);let p=new me;p.moveTo(0,0),p.lineTo(-.05,0),p.lineTo(-.04,-.03),p.closePath();let m=f(p,e);m.rotation.y=-Pt/2,m.position.set(0,-s*.8,-.08),o.add(m);for(let x of[-1,1]){let _=new me;_.moveTo(0,0),_.lineTo(-.05,.012),_.lineTo(-.045,-.012),_.closePath();let E=f(_,e);E.rotation.set(Pt/2,-Pt/2+x*.5,0),E.position.set(x*.02,-.015,.07),o.add(E),Ne(.009,"#1d2230",x*.024,.014,.14,o,6,4),Ne(.013,"#f4f6f8",x*.022,.014,.138,o,6,4)}return n.jump?ri(r,x=>{let _=x*.55%2.6,E=_<1?Math.sin(_*Pt):-1;o.visible=E>0,o.position.set(0,E*.6,-.5+_*.45),o.rotation.x=-(.5-Math.min(_,1))*1.5,h.rotation.y=Math.sin(x*14)*.5}):ri(r,x=>{o.position.y=Math.sin(x*2)*.03,o.rotation.y=Math.sin(x*3)*.12,h.rotation.y=Math.sin(x*7)*.4}),r}function Wv(n={}){let t=new z,e=n.L||3,i="#f6f7f8",s="#c9ced6";N(e-.02,.1,.54,"#c9ced6",0,0,-.02,t),N(e,.76,.6,i,0,.1,0,t);for(let o=-e/2+.6;o<e/2-.1;o+=.6)N(.012,.7,.006,s,o,.13,.301,t);for(let o=-e/2+.3;o<e/2;o+=.6)N(.14,.015,.02,"#8d949c",o,.78,.31,t);N(e+.02,.04,.64,"#e4e1da",0,.86,.01,t);let r=-e/2+1.1;N(.62,.012,.4,"#8d949c",r,.897,.03,t),N(.56,.01,.34,"#5f666e",r,.905,.03,t),le(.018,.022,.28,"#c9ced6",r,.9,-.2,t,8),N(.025,.025,.2,"#c9ced6",r,1.16,-.11,t),N(.06,.015,.03,"#c9ced6",r+.08,.93,-.21,t),N(.26,.36,.3,"#2b3550",e/2-.45,.9,-.1,t),N(.1,.06,.04,He("#7fe08a"),e/2-.45,1.12,.055,t),N(.2,.05,.18,"#c9ced6",e/2-.45,.9,.1,t),N(e,.62,.02,"#dfe9f0",0,.9,-.3,t),n.wall!==!1&&N(e+.1,2.4,.06,"#eef1f4",0,0,-.34,t),N(e,.7,.35,i,0,1.52,-.135,t);for(let o=-e/2+.6;o<e/2-.1;o+=.6)N(.012,.66,.006,s,o,1.54,.041,t);for(let o=-e/2+.3;o<e/2;o+=.6)N(.02,.14,.02,"#8d949c",o,1.56,.05,t);return N(e-.1,.02,.05,He("#fff4d6"),0,1.5,0,t),t}function vp(n={}){let t=new z,e=.6,i=2,s=1.2,r=dr(()=>{},96,320),o=r.userData.canvas,a=o.getContext("2d"),c=()=>{a.fillStyle="#141c2e",a.fillRect(0,0,96,320),a.strokeStyle="#3a4866",a.lineWidth=4,a.strokeRect(2,2,92,316);let u=10;for(;u<306;){let g=1+Math.floor(Math.random()*3),y=g*6.8;a.fillStyle=g===1?"#2c3a5e":g===2?"#26324f":"#33415f",a.fillRect(8,u,80,y-1.4);for(let p=0;p<3;p++)a.fillStyle=Math.random()<.55?"#5fe0f5":Math.random()<.5?"#7fe08a":"#2c3a5e",a.fillRect(12+p*6,u+2,3.5,3);u+=y}r.needsUpdate=!0};c();let l=gn("#1d2740"),f=gn("#2b3550"),h=new ee({map:r});Kt(new ye(e,i-.06,s),[l,l,f,l,h,l],0,.06+(i-.06)/2,0,t),N(e-.02,.06,s-.04,"#11161f",0,0,0,t),N(e+.02,.04,s+.02,"#2b3550",0,i,0,t),N(e*.5,.04,s*.9,n.cap||ne.yellow,0,i+.04,0,t);for(let u of[-1,1])N(.02,.03,.03,"#9aa3ad",u*(e/2-.04),1,s/2+.015,t);if(n.no){let u=dr((y,p,m)=>{y.fillStyle="#fff",y.fillRect(0,0,p,m),y.fillStyle="#1d2740",y.font='900 62px "Noto Sans KR",sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText(String(n.no).padStart(2,"0"),64,52)},128,96),g=new _t(new _e(.36,.27),new ee({map:u}));g.position.set(0,i-.25,s/2+.012),t.add(g)}let d=0;return ri(t,u=>{u-d>.6&&(d=u,c())})}function Xv(n={}){let t=new z,e=n.n||6,i=.6,s=1.2,r=s/2+.6,o=0;for(let[a,c]of[[-r,0],[r,Pt]]){for(let f=0;f<e;f++){let h=vp({no:++o,cap:n.cap});h.position.set((f-(e-1)/2)*i,0,a),h.rotation.y=c,t.add(h)}let l=a+(a<0?-.2:.2);N(e*i+.2,.05,.4,n.tray||"#f2c04b",0,2.45,l,t);for(let f of[-1,1])N(.02,.45,.02,"#9aa3ad",f*(e*i/2),2.5,l,t)}for(let a=0;a<e;a++)N(i-.04,.012,s-.1,"#dfe5ec",(a-(e-1)/2)*i,0,0,t);for(let a of[-.35,.35]){let c=new _t(new ye(e*i,.02,.05),He("#53d6ff"));c.position.set(0,.02,a),t.add(c)}if(n.contain!==!1)for(let a of[-1,1])N(.04,2,s,gn("#9fd0f0",{transparent:!0,opacity:.35}),a*(e*i/2+.02),0,0,t),N(.06,.06,s,"#9aa3ad",a*(e*i/2+.02),2,0,t);return t}function qv(n={}){let t=new z,e=n.L||1.4,i=.75,s=n.top||"#f4f5f6",r="#5a6170";N(e,.03,i,s,0,.69,0,t);for(let a of[-1,1]){let c=a*(e/2-.05);for(let l of[-1,1])N(.04,.66,.04,r,c,.03,l*(i/2-.06),t);N(.05,.03,i-.06,r,c,0,0,t),N(.04,.04,i-.12,r,c,.64,0,t)}N(e-.14,.32,.015,"#d5d9df",0,.34,-i/2+.07,t);let o=e/2-.3;N(.4,.54,.55,"#e4e7eb",o,.06,.05,t);for(let a=0;a<3;a++)N(.38,.005,.005,"#b8bec6",o,.24+a*.17,.326,t),N(.12,.015,.02,"#8d949c",o,.19+a*.17,.33,t);for(let[a,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])Ne(.025,"#26282d",o+a*.16,.03,.05+c*.22,t,6,4);return t}function Yv(n={}){let t=new z,e=n.color||ne.chair[0],i="#9aa3ad";N(.44,.035,.42,e,0,.44,.02,t);let s=N(.42,.28,.025,e,0,.52,-.19,t);s.rotation.x=-.12;for(let[r,o]of[[-.19,.2],[.19,.2],[-.19,-.17],[.19,-.17]])le(.011,.011,.44,i,r,0,o,t,6);for(let r of[-1,1]){let o=le(.011,.011,.38,i,r*.19,.44,-.19,t,6);o.rotation.x=-.12,N(.012,.012,.38,i,r*.19,.16,.015,t)}return t}function Ep(n,t,e,i,s){let r=It(n,t,0,e,i),o="#2b2f36";for(let c=0;c<5;c++){let l=c/5*Pt*2,f=N(.3,.03,.04,o,Math.cos(l)*.15,.05,Math.sin(l)*.15,r);f.rotation.y=-l,Ne(.025,o,Math.cos(l)*.29,.025,Math.sin(l)*.29,r,6,4)}le(.025,.03,.34,"#8d949c",0,.06,0,r,8),N(.48,.08,.46,s,0,.4,.02,r);let a=N(.44,.5,.06,s,0,.5,-.22,r);a.rotation.x=-.1;for(let c of[-1,1])N(.03,.18,.03,o,c*.25,.48,.02,r),N(.06,.03,.26,o,c*.25,.66,.02,r);return r}function Zv(n={}){let t=new z,e=n.L||3.6,i=1.2,s=ne.wood,r="#4a5160";N(e,.045,i,s,0,.7,0,t);for(let c of[-1,1]){let l=c*(e/2-.4);N(.06,.66,i-.4,r,l,.04,0,t),N(.1,.04,i-.2,r,l,0,0,t)}N(e-.9,.05,.06,r,0,.6,0,t),N(.3,.01,.12,"#2b2f36",0,.745,0,t);let o=Math.max(1,Math.floor((e-.4)/.9)),a=(e-.4)/o;for(let c=0;c<o;c++){let l=-e/2+.2+a*(c+.5);Ep(t,l,-i/2-.42,0,"#2c3e8f"),Ep(t,l,i/2+.42,Pt,"#2c3e8f")}return t}function Jv(n={}){let t=new z,e=n.color||"#3fb4cf",i="#4a5160";le(.6,.6,.04,ne.wood,0,.68,0,t,24),le(.06,.06,.66,i,0,.02,0,t,10),le(.28,.32,.03,i,0,0,0,t,16);for(let s=0;s<3;s++){let r=s/3*Pt*2+Pt/6,o=1.15,a=It(t,Math.cos(r)*o,0,Math.sin(r)*o,0);a.rotation.y=-r-Pt/2,le(.3,.27,.3,"#2b3550",0,0,0,a,14),le(.34,.34,.12,e,0,.3,0,a,16);let c=new _t(new wt(.36,.36,.42,18,1,!0,Pt*.2,Pt*1.6),gn(e,{side:de}));c.position.y=.51,a.add(c);let l=It(a,0,.72,0);l.rotation.y=-2.2;let f=new _t(new Je(.36,.035,6,18,Pt*1.6),gn(e));f.rotation.x=Pt/2,l.add(f)}return t}function $v(n={}){let t=new z,e=It(t),i=ne.skin;Ne(.105,i,0,.2,0,e,10,8).scale.set(1,1.15,1.05),Ne(.11,n.hair||ne.hairDark,0,.24,-.02,e,10,6).scale.set(1,.8,1),le(.045,.05,.1,i,0,.02,0,e,8),N(.42,.28,.2,i,0,-.26,0,e),N(.43,.1,.21,n.color||"#2f6fb8",0,-.3,0,e);let s=[-1,1].map(l=>{let f=It(e,l*.22,-.01,0);return N(.085,.32,.085,i,0,-.32,0,f),Ne(.05,i,0,-.34,0,f,6,5),f}),r=l=>new ee({color:"#ffffff",transparent:!0,opacity:l,depthWrite:!1,side:de}),o=[0,1,2].map(()=>{let l=ur(new _t(new os(.3,.36,24),r(.6)));return l.rotation.x=-Pt/2,l.position.y=.01,t.add(l),l}),a=ur(new _t(new Fi(.32,20),r(.35)));a.rotation.x=-Pt/2,a.position.y=.008,t.add(a);let c=[];for(let l=0;l<14;l++){let f=ur(Ne(.018,r(.85),0,0,0,t,5,4));f.userData.a=l/14*Pt*2,f.userData.side=l%2?1:-1,c.push(f)}return ri(t,l=>{e.position.y=Math.sin(l*3)*.03,e.rotation.y=Math.sin(l*.7)*.3,s.forEach((f,h)=>{let d=l*4+h*Pt,u=(Math.sin(d)+1)/2;f.rotation.z=(h?-1:1)*-(.3+u*2.2),f.rotation.x=-.3}),o.forEach((f,h)=>{let d=(l*.7+h/3)%1;f.scale.setScalar(1+d*2.4),f.material.opacity=.6*(1-d)}),c.forEach(f=>{let h=f.userData.side,d=(l*4+(h>0?Pt:0))/(Pt*2)%1,u=(d+.25)%1,g=h*.55;f.position.set(g*.8+Math.cos(f.userData.a)*u*.35,.05+Math.sin(u*Pt)*.45,Math.sin(f.userData.a)*u*.35),f.visible=u<.9})})}function Kv(n={}){let t=new z,e=.9,i=n.color||"#b0604a",s="#c97a62",r=new _t(new Fi(.14,16),new ee({color:"#3d2f22"}));r.rotation.x=-Pt/2,r.position.y=.005,t.add(r);let o=It(t,0,0,0,0,e);Ne(.075,i,0,.12,-.03,o,12,10).scale.set(1,1.35,1.1),Ne(.055,i,0,.02,.02,o,10,8);for(let l of[-1,1])Ne(.018,"#f4e6c8",l*.035,.05,.055,o,6,5),Ne(.009,"#1d2230",l*.037,.052,.07,o,5,4);let c=[];for(let l=0;l<8;l++){let f=l/8*Pt*2+.2,h=(g,y,p=0)=>Ct(Math.cos(f+p)*g,y,Math.sin(f+p)*g),d=It(o),u=new ke([h(.03,0),h(.08,-.06,.05),h(.14,-.13,.15),h(.19,-.16,.32),h(.2,-.14,.55),h(.17,-.13,.7)]);Kt(Gv(u,.02,.004,18,6),s,0,0,0,d),c.push(d)}return ri(t,l=>{let f=l*.25%1,h=f<.6?Math.sin(f/.6*Pt):0;o.position.y=(-.25+h*.42)*e,o.visible=h>.05,o.rotation.y=l*.5,c.forEach((d,u)=>{d.rotation.y=Math.sin(l*2+u)*.08,d.rotation.x=Math.sin(l*1.6+u*.7)*.05})})}function Qv(n={}){let t=new z,e=n.color||"#d9534a",i="#8a2f22",s=It(t,0,.07,0);Ne(.1,e,0,0,0,s,12,8).scale.set(1.25,.42,.85),Ne(.07,e,0,.01,.04,s,10,6).scale.set(1.5,.4,.8);for(let c of[-1,1])le(.007,.007,.04,i,c*.03,.02,.075,s,5),Ne(.012,"#1d2230",c*.03,.065,.075,s,6,4);let o=[],a=[];for(let c of[-1,1]){we(s,Ct(c*.09,0,.05),Ct(c*.14,.01,.11),.028,e);let l=It(s,c*.14,.015,.13);Ne(.034,e,0,0,0,l,8,6).scale.set(.9,.75,1.3);let h=N(.016,.014,.06,i,c*-.012,.006,.045,l),d=It(l,c*.012,-.004,.025);N(.016,.014,.055,i,0,-.007,.028,d),o.push(d);for(let u=0;u<4;u++){let g=.03-u*.04,y=It(s,c*.1,-.005,g);we(y,Ct(0,0,0),Ct(c*.08,.045,-.012),.018,e),we(y,Ct(c*.08,.045,-.012),Ct(c*.135,-.065,-.025),.014,i),a.push(y)}}return ri(t,c=>{s.position.x=Math.sin(c*.7)*.25,s.position.y=.07+Math.abs(Math.sin(c*9))*.006,a.forEach((l,f)=>{l.rotation.z=Math.sin(c*9+f*1.3)*.18}),o.forEach((l,f)=>{l.rotation.y=(f?-1:1)*(.1+(Math.sin(c*2.2)+1)*.18)})})}function Lc(n,t,e,i,s,r,o="#f6f7f9",a="#26375e"){N(t,e,i,o,0,s,r,n),N(t-.1,e*.32,.04,a,0,s+e*.55,r+i/2+.01,n);for(let c of[-1,1])N(.04,e*.3,i*.75,a,c*(t/2+.01),s+e*.56,r,n);N(t+.2,.08,i+.3,"#e3e6ea",0,s+e,r,n)}function Mp(n,t,e,i,s,r=.2){for(let o of s)for(let a of[-1,1]){let c=Kt(new Je(r,r*.38,6,12),"#26303f",a*(t(o)+r*.35),e(o)-r*1.6,i(o),n);c.rotation.y=Pt/2}}function jv(n={}){let i=new z,s=It(i),r=n.hull||"#2f6fb8",{hw:o,deck:a,Z:c}=di(s,{L:10,W:3,T:.6,D0:.95,top:r,bottom:"#a3282d",deckC:"#9aa3ad",fs:.45,fine:.75,raise:.2,rs:.78,rake:.8,bwh:.45,inn:"#e9edf2"}),l=c(.25),f=c(.5),h=a(.38);Lc(s,2,1.55,f-l,h,(l+f)/2);let d=(l+f)/2-.3;le(.04,.05,1.3,"#f6f7f9",0,h+1.63,d,s,6);let u=It(s,0,h+2.6,d);N(.7,.06,.14,"#2b3550",0,0,0,u),Ne(.06,He("#ffffff"),0,h+2.95,d,s,6,4),N(.5,.03,.03,"#f6f7f9",0,h+2.4,d,s),N(.9,.16,.9,"#e3e6ea",0,a(.7),c(.7),s),N(.6,.5,.6,"#ef7a32",.5,a(.15),c(.13),s),Mp(s,o,a,c,[.3,.55],.16);let g=Kt(new Je(.2,.05,6,12),"#ef7a32",2/2+.03,h+.9,l+.4,s);return g.rotation.y=Pt/2,ri(i,y=>{u.rotation.y=y*2.5}),hs(i,s,.05,.02)}function tM(n={}){let t=n.big!==!1,e=n.L||(t?40:20),i=n.W||(t?11:6),s=e/40,r=new z,o=It(r),a="#2f6fb8",c="#5fc25a",l=i*.27,f=2.6*Math.max(.7,s);for(let E of[-1,1]){let w=It(o,E*(i/2-l/2));di(w,{L:e,W:l,T:1.5*s,D0:f,top:a,bottom:"#a3282d",fs:.55,fine:.9,rake:1.5*s,bw:!1})}N(i,.9*s,e*.84,a,0,f-.9*s,-e*.03,o),N(i,.15,e*.86,"#dfe3e8",0,f,-e*.03,o);let h=f+.15,d=e*.62,u=-e*.04,g=i-1,y=2.6*Math.max(.75,s);N(g,y,d,"#f6f7f9",0,h,u,o);for(let E of[-1,1])N(.05,y*.42,d*.92,"#26375e",E*(g/2+.02),h+y*.45,u,o),N(.05,y*.14,d,c,E*(g/2+.02),h+y*.16,u,o);let p=N(g-.3,y*.4,.06,"#26375e",0,h+y*.46,u+d/2+.02,o);p.rotation.x=-.15;let m=h+y,x=d;if(t){let E=i-2.6,w=2.3,M=e*.34,A=u+e*.08;N(E,w,M,"#f6f7f9",0,m,A,o);for(let I of[-1,1])N(.05,w*.42,M*.85,"#26375e",I*(E/2+.02),m+w*.45,A,o),jf(o,1.6,I*(E/2+.04),m+w*.5,A-M*.3,I*Pt/2);N(E-.2,w*.45,.06,"#26375e",0,m+w*.45,A+M/2+.02,o),m+=w,x=M,$o(o,E-.4,M-.6,0,m+.05,A,5,3),le(.08,.1,3,"#f6f7f9",0,m,A-M/2+1,o,6),Ne(.12,He("#ffffff"),0,m+3.1,A-M/2+1,o,6,4),$o(o,g-.4,d-M-1.2,0,h+y+.05,u-d/2+(d-M-1.2)/2+.4,4,3)}else{$o(o,g-.3,d-.4,0,m+.05,u,4,3);for(let E of[-1,1])jf(o,1.1,E*(g/2+.04),h+y*.72,u-d*.3,E*Pt/2)}let _=-e/2+2.4*s;N(3*s+.6,.9,2.2*s+.4,"#3a4660",0,f+.15,_,o);for(let E of[.3,.55])N(3*s+.62,.07,2.2*s+.42,He("#7fe08a"),0,f+.15+E,_,o);N(.5,.5,.4,"#f2c04b",i/2-.8,f+.15,_,o);for(let E of[-1,1])N(.06,.9,e*.8,"#f6f7f9",E*(i/2-.1),f+.15,-e*.03,o);return hs(r,o,.08,.01)}function eM(n={}){let i=new z,s=It(i),r="#2f6fb8",o=nh(11),{hw:a,deck:c,Z:l}=di(s,{L:47,W:9.34,T:3.6,D0:2.8,top:r,bottom:"#a3282d",deckC:"#7d8590",fs:.5,fine:.8,raise:2.2,rs:.74,rake:3.5,bwh:1.1,inn:"#e9edf2"}),f=l(.56),h=l(.8),d=c(.6);N(9.34-2.4,2.6,h-f,"#f6f7f9",0,d,(f+h)/2,s),N(9.34-3.4,2.4,(h-f)*.75,"#f6f7f9",0,d+2.6,(f+h)/2+1,s),Lc(s,9.34-4,2.2,5,d+5,h-3.5);let u=d+7.3,g=h-5,y=It(s,0,u,g);we(y,Ct(-1.2,0,.8),Ct(0,7,0),.22,"#f6f7f9"),we(y,Ct(1.2,0,.8),Ct(0,7,0),.22,"#f6f7f9"),we(y,Ct(0,0,-1.2),Ct(0,7,0),.22,"#f6f7f9"),le(.55,.5,.9,"#f6f7f9",0,5.2,0,y,10);let p=It(y,0,7.2,0);N(2.6,.14,.3,"#2b3550",0,0,0,p),Ne(.12,He("#ffffff"),0,7.6,0,y,6,4);let m=l(.5),x=c(.5);le(.28,.34,13,"#f6f7f9",0,x,m,s,10);let _=Ct(0,x+2,m),E=Ct(-(9.34/2+1.5),x+15,m-4);we(s,_,E,.38,"#f6f7f9"),we(s,Ct(0,x+12.5,m),E.clone().add(Ct(0,.6,0)),.08,"#3a4150");let w=It(s,E.x,E.y-.5,E.z),M=Kt(new wt(.95,.95,.55,16),"#ef7a32",0,0,0,w);M.rotation.x=Pt/2,N(.25,.9,.7,"#3a4150",0,.5,0,w);let A=(l(.12)+l(.44))/2,I=l(.44)-l(.12);for(let nt=0;nt<14;nt++){let yt=2+o()*2.5,Rt=2+o()*3,Mt=.7+o()*1.1;N(yt,Mt,Rt,o()<.5?"#2f5a46":"#35664f",(o()-.5)*(9.34-3.5-yt*.5),c(.3)-.1+o()*.4,A+(o()-.5)*(I-Rt),s)}for(let nt=0;nt<24;nt++)Ne(.18,"#f2c04b",(o()-.5)*(9.34-4),c(.3)+1.6+o()*.4,A+(o()-.5)*I,s,6,4);let v=new ke([Ct(-(9.34/2+9),-.3,m-6),Ct(-(9.34/2+4),4,m-5),Ct(E.x-.2,E.y+.5,E.z),Ct(-4,x+9,m-6.5),Ct(-1.5,c(.3)+2.2,m-7)]),b=ur(Kt(new $e(v,60,.28,6),"#2f5a46",0,0,0,s)),U=[];for(let nt=0;nt<9;nt++)U.push(ur(Ne(.24,"#f2c04b",0,0,0,s,6,5)));if(n.net!==!1){let nt=Ct(-22.67,.05,m-6),yt=9,Rt=ur(Kt(new Je(yt,.07,4,48),He("#f2d23f"),nt.x,nt.y,nt.z,s));Rt.rotation.x=Pt/2;for(let Mt=0;Mt<26;Mt++){let zt=Mt/26*Pt*2;ur(Ne(.28,"#ef7a32",nt.x+Math.cos(zt)*yt,.1,nt.z+Math.sin(zt)*yt,s,6,5))}}let V=It(s,0,c(.05)+.3,l(.02));V.rotation.x=.14,di(V,{L:8,W:3.2,T:.8,D0:1.4,top:"#ef7a32",bottom:"#2b3550",fs:.45,fine:.7,rake:1,bw:!1}),Lc(V,1.8,1.3,1.6,1.4,.5,"#ffffff");let q=It(s,0,c(.47)+1.3,l(.47));Kt(new wt(.9,.9,9.34-4.5,14),"#3a4660",0,0,0,q).rotation.z=Pt/2;for(let nt of[-1,1])Kt(new wt(1.3,1.3,.15,16),"#ef7a32",nt*(9.34-4.5)/2,0,0,q).rotation.z=Pt/2;let R=It(s,-(9.34/2-1.8),c(.53),l(.53)),D="#ef7a32",B="#3a4150";le(.75,.9,.8,B,0,0,0,R,14),N(2.2,.12,2.2,gn("#e2484d",{transparent:!0,opacity:.55}),0,.02,0,R);let k=It(R,0,.8,0);le(.55,.55,.6,D,0,0,0,k,12);let $=It(k,0,.6,0);N(.5,3.4,.5,D,0,0,0,$),Ne(.38,B,0,3.4,0,$,8,6);let F=It($,0,3.4,0);N(.4,3,.4,D,0,0,0,F);let G=It(F,0,3,0);Ne(.28,B,0,0,0,G,8,6),N(.9,.22,.5,B,0,-.2,0,G);let j=It(G,-.35,-.3,0),ut=It(G,.35,-.3,0);N(.14,.7,.3,B,0,-.35,0,j),N(.14,.7,.3,B,0,-.35,0,ut);let Z=new S;return ri(i,nt=>{p.rotation.y=nt*2,q.rotation.x=nt*.5,M.rotation.y=0,M.rotation.z=-nt*1.2,U.forEach((Mt,zt)=>{v.getPointAt((nt*.045+zt/9)%1,Z),Mt.position.copy(Z)});let yt=(Math.sin(nt*.55)+1)/2;k.rotation.y=-.55-yt*1.15,$.rotation.z=.55+yt*.35,F.rotation.z=1.25-yt*.45,G.rotation.z=-.4;let Rt=.25+.2*Math.max(0,Math.sin(nt*1.1));j.position.x=-Rt,ut.position.x=Rt}),hs(i,s,.1,.012)}function nM(n={}){let i=new z,s=It(i),r="#2f6fb8",{hw:o,deck:a,Z:c}=di(s,{L:14.4,W:4.2,T:1.1,D0:1.4,top:r,bottom:"#a3282d",deckC:"#9aa3ad",fs:.42,fine:.7,raise:.45,rs:.8,rake:1.2,bwh:.6,inn:"#e9edf2"}),l=c(.2),f=c(.42),h=a(.3);Lc(s,4.2-1.2,2,f-l,h,(l+f)/2);for(let x of[-1,1])N(.04,.5,f-l,"#f6f7f9",x*((4.2-1.2)/2+.1),h+2.08,(l+f)/2,s);let d=It(s,.6,h+2.08,f-.3);le(.06,.06,.3,"#2b3550",0,0,0,d,6),Ne(.12,"#f6f7f9",0,.38,0,d,8,6),Ne(.06,"#1d2230",0,.34,.08,d,6,4);let u=c(.7);le(.08,.1,6,"#f6f7f9",0,a(.7),u,s,8),N(1.6,.06,.06,"#f6f7f9",0,a(.7)+4.8,u,s);let g=It(s,0,a(.7)+1.2,u);g.rotation.x=-.9,N(.08,.08,4.2,"#f6f7f9",0,0,-2.1,g);let y=new _t(new _e(.7,.45),gn("#e2484d",{side:de}));y.position.set(0,a(.7)+5.6,u-.35),y.rotation.y=Pt/2,s.add(y),le(.03,.03,.8,"#f6f7f9",0,a(.7)+5.2,u,s,5),N(1.4,.25,1.4,"#e3e6ea",0,a(.55),c(.55),s);let p=It(s,4.2/2-.7,a(.62),c(.62));N(.4,.6,.4,"#3a4150",0,0,0,p);let m=Kt(new wt(.28,.28,.3,12),"#f2c04b",0,.85,0,p);m.rotation.z=Pt/2;for(let x=0;x<4;x++)N(.7,.32,.5,x%2?"#5aa7d9":"#ef7a32",-.8+x%2*.8,a(.12)+Math.floor(x/2)*.32,c(.12),s);return N(.9,.5,.9,"#ef7a32",-.6,a(.6),c(.6),s),Mp(s,o,a,c,[.25,.5,.7],.2),ri(i,x=>{d.rotation.y=Math.sin(x*.5)*.8,m.rotation.x=x*3,y.rotation.x=Math.sin(x*5)*.1}),hs(i,s,.06,.02)}function iM(n={}){let i=new z,s=It(i),r="#2f9e4a",{hw:o,deck:a,Z:c}=di(s,{L:12,W:4,T:.8,D0:1.3,top:"#f8f9fb",bottom:"#2b3550",deckC:"#c9a77a",fs:.42,fine:.62,rake:2.4,bw:!1});for(let y of[-1,1]){let p=[];for(let m=0;m<=24;m++){let x=.02+m/24*.93;p.push(Ct(y*(o(x)+.02),a(x)-.45,c(x)))}Kt(new $e(new ke(p),30,.09,4),r,0,0,0,s),jf(s,.55,y*(o(.3)+.04),a(.3)-.5,c(.3),y*Pt/2)}let l=c(.48),f=4.6,h=4-1.1,d=a(.48);N(h,1,f,"#f8f9fb",0,d,l,s);for(let y of[-1,1])N(.04,.42,f*.85,"#1d2a44",y*(h/2+.01),d+.45,l,s);let u=N(h-.2,.9,.05,"#1d2a44",0,d+.8,l+f/2+.25,s);u.rotation.x=-.9;let g=d+2.1;for(let y of[-1,1])for(let p of[-1.6,.6])le(.04,.04,1.1,"#dfe3ea",y*(h/2-.15),d+1,l+p,s,6);N(h+.2,.1,3.6,"#f8f9fb",0,g,l-.4,s),$o(s,h-.1,3.2,0,g+.1,l-.4,3,2),N(.9,.5,.8,"#2b3550",0,a(.1),c(.1),s);for(let y of[.15,.3])N(.92,.05,.82,He("#7fe08a"),0,a(.1)+y,c(.1),s);N(4-.5,.08,.9,"#c9a77a",0,.35,-12/2-.35,s);for(let y of[-1,1]){let p=[];for(let m=0;m<=12;m++){let x=.55+m/12*.4;p.push(Ct(y*(o(x)-.1),a(x)+.45,c(x)))}Kt(new $e(new ke(p),16,.025,4),"#dfe3ea",0,0,0,s)}return hs(i,s,.05,.015)}function sM(n={}){let i=new z,s="#f2c04b",r="#e2484d",o=14,a=It(i,0,o,0),{deck:c,Z:l}=di(a,{L:148,W:56,T:6,D0:10.5,top:s,bottom:"#2b3550",deckC:"#8a9096",fs:.8,fine:.5,rake:2,bw:!1}),f=56/2-7,h=[l(.17),l(.74)],d=140,u=-o-42,g=Ko(8,8,d,7,.9,.45);for(let R of h)for(let D of[-1,1]){let B=Kt(g,"#d0d4da",D*f,u,R,a);B.castShadow=!1,N(12,5,12,"#c9ced6",D*f,u-5,R,a),N(13,16,13,"#e9eef4",D*f,c(.5),R,a),N(13.2,1.2,13.2,s,D*f,c(.5)+15,R,a)}let y=l(.84),p=c(.85);for(let R=0;R<4;R++)N(40-R*3,3.2,14-R,"#f6f7f9",0,p+R*3.2,y+R*.5,a);N(30,1.6,.2,"#26375e",0,p+3*3.2+1.2,y+7.5+.1,a);for(let R of[-1,1])N(.2,1.2,10,"#26375e",R*(31/2+.1),p+3*3.2+1.4,y+1.5,a);let m=It(a,0,p+13.2+3,y+6);for(let[R,D]of[[-8,-6],[8,-6],[-8,6],[8,6]])we(m,Ct(R*.7,-3,D*.6-4),Ct(R,0,D),.5,"#c9ced6");Kt(new wt(13,13,.5,8),"#4a5160",0,0,0,m).rotation.y=Pt/8;let x=new _t(new os(5,5.8,32),He("#f2c04b"));x.rotation.x=-Pt/2,x.position.y=.27,m.add(x),Gi(m,"H",5,0,.28,0,0,"#ffffff").rotation.x=-Pt/2;let _=f,E=h[0],w=It(a,_,c(.2),E);Kt(new wt(9,10,8,24),r,0,4,0,w);let M=It(w,0,8,0);N(16,9,12,r,0,0,-12,M),N(4,3,4,"#26375e",7,4,6,M),we(M,Ct(-5,9,-16),Ct(0,26,-9),1,r),we(M,Ct(5,9,-16),Ct(0,26,-9),1,r);let A=It(M,0,3,7),I=Ko(6,4,130,6,.6,.3,.45),v=Kt(I,r,0,0,0,A);v.castShadow=!1,A.rotation.x=.38;let b=new S,U=It(a);N(2.2,2.6,2.2,"#f2c04b",0,-1.3,0,U);let V=Kt(new wt(.15,.15,1,5),"#3a4150",0,0,0,a);for(let R=0;R<3;R++){let D=It(a,-18+R*9,c(.33),l(.33));le(3.6,4,28,"#f4f5f2",0,0,0,D,18),le(4.1,4.1,.6,"#9aa3ad",0,0,0,D,18)}for(let R=0;R<2;R++){let D=It(a,-16+R*11,c(.6),l(.6));N(8,8,18,"#f4f5f2",0,1,0,D),Ne(2.6,"#dfe3ea",0,5,10,D,12,8).scale.set(1,1,1.4),N(6,1,6,s,0,0,-4,D)}let q=It(a,8,c(.4)+2,l(.4));for(let R=0;R<3;R++){let D=It(q,0,R*5,0),B=new ye(1,1,1,1,1,20),k=B.attributes.position;for(let $=0;$<k.count;$++){let F=k.getZ($)+.5,G=F<.08?5:5.8-F*5,j=F<.08?5:Math.max(.5,3.2-F*3.2);k.setXYZ($,k.getX($)*G,k.getY($)*j,F*110-55)}B.computeVertexNormals(),Kt(B,"#f8f8f6",0,0,0,D)}for(let R of[-40,0,40])for(let D of[-1,1])N(.8,15,1.5,"#3a4150",D*4,-2,R,q);return ri(i,R=>{M.rotation.y=Math.sin(R*.1)*.5,a.updateMatrixWorld(!0),v.localToWorld(b.set(0,130,0)),a.worldToLocal(b);let D=c(.3)+30+Math.sin(R*.3)*6;U.position.set(b.x,D,b.z);let B=b.y-D;V.scale.y=Math.max(.1,B),V.position.set(b.x,D+B/2,b.z)}),i}function bp(n,t,e="#3a4150"){let i=It(n);for(let[s,r]of t)Kt(new wt(.06,.06,1,5),e,s,0,r,i).geometry.translate(0,-.5,0);return i}function rM(n={}){let t=new z,e=It(t),i=n.color||"#2f5fb3",s="#e9eef4",r="#f2c04b",o=30.48/2,a=9,c=56,l=-o-26,f=o+2,h=o+69.5+6;for(let v of[-1,1])for(let b of[-1,1]){N(2.4,c-2,2.4,i,v*a,2,b*o,e),N(3.2,2,8,"#3a4150",v*a,0,b*o,e);for(let U of[-2.6,0,2.6])Kt(new wt(.55,.55,1,10),"#26282d",v*a,.55,b*o+U,e).rotation.z=Pt/2}for(let v of[-1,1])N(2,2.6,2*o,i,v*a,14,0,e),we(e,Ct(v*a,16.6,-o),Ct(v*a,c-3,o),1.3,i),we(e,Ct(v*a,16.6,o),Ct(v*a,c-3,-o),1.3,i);for(let v of[-1,1])N(2*a+2.4,3,2.6,i,0,c-3,v*o,e);for(let v of[-1,1])N(1.8,3.6,f-l,i,v*3.2,c,(l+f)/2,e);let d=It(e,0,c,f);for(let v of[-1,1])N(1.6,3.2,h-f,i,v*3.2,.2,(h-f)/2,d),N(.5,.25,h-f-.02,"#9aa3ad",v*3.2,3.4,(h-f)/2-.01,d);for(let v of[44,56,68])N(6.4,.8,.8,i,0,.2,v,d);N(8,3.4,1,i,0,.2,h-f-.5,d);let u=84,g=o-6;for(let v of[-1,1]){let b=v*4.5,U=Ct(b,u,g);we(e,Ct(v*a,c,o),U,1.7,i),we(e,Ct(v*a,c,-o),U,1.7,i),we(e,U,Ct(v*3.2,c+3.4,h-3),.45,i),we(e,U,Ct(v*3.2,c+3.4,o+36),.45,i),we(e,U,Ct(v*3.2,c+3.4,l+3),.45,i)}N(11,2.2,2.2,i,0,u-1.1,g,e),Ne(.5,He("#ff3b3b"),0,u+1.4,g,e,6,4),N(13,7,14,s,0,c+3.6,l+8,e),N(13.1,1,14.1,i,0,c+10.6,l+8,e),N(1.6,c-18,1.6,s,a+2,16,-o,e);let y=It(e,0,c,0);N(8.2,2.4,6.5,r,0,3.6,0,y);let p=It(y,-4.6,-3.2,2.6);N(2.4,2.6,2.8,s,0,0,0,p),N(2.45,1,2.85,"#26375e",0,.9,0,p);let m=It(e);N(12.2,.7,2.5,r,0,0,0,m);let x=eh(m,12.19,n.box||"#e2484d",0,-2.62,0),_=bp(e,[[-1.1,-1],[1.1,-1],[-1.1,1],[1.1,1]]),E=-4,w=o+34,M=49,A=2.65,I=16;return ri(t,v=>{let b=v%16/16,U=D=>D*D*(3-2*D),V,q,R=!0;b<.22?(V=E+(w-E)*U(b/.22),q=M):b<.42?(V=w,q=M-(M-I)*Math.sin((b-.22)/.2*Pt),R=(b-.22)/.2<.5):b<.64?(V=w+(E-w)*U((b-.42)/.22),q=M,R=!1):(V=E,q=M-(M-A)*Math.sin((b-.64)/.36*Pt),R=(b-.64)/.36>.5),y.position.z=V,m.position.set(0,q+2.6,V),x.visible=R,_.position.set(0,c+3.6,V),_.scale.y=Math.max(.1,c+3.6-(q+3.3))}),t}function oM(n={}){let t=new z,e=It(t),i=n.color||"#2f5fb3",s="#f2c04b",r=15,o=6,a=22,c=nh(5);for(let p of[-1,1]){for(let m of[-1,1])N(1.4,a-1.6,1.4,i,m*o,1.6,p*r,e),we(e,Ct(m*o,2,p*r),Ct(0,a-.5,p*r),.7,i);N(2*o+3,1.6,1.8,i,0,0,p*r,e);for(let m of[-1,1])for(let x of[-1,1])Kt(new wt(.45,.45,.8,10),"#26282d",m*o+x*1.2,.45,p*r,e).rotation.x=Pt/2;N(2*o+1.4,2.6,1.6,i,0,a,p*r,e)}for(let p of[-1,1])N(1.2,3,2*r+1.6,i,p*2.4,a+.2,0,e);N(5,3,3,"#e9eef4",0,a+2.6,-r,e),N(5.05,.3,3.05,"#2b3550",0,a+5.6,-r,e);let l=It(e,-o-1.4,3.2,-r);if(Kt(new wt(2.4,2.4,.5,20),"#3a4150",0,0,0,l).rotation.z=Pt/2,n.stack!==!1)for(let p=0;p<9;p++){let m=-11+p*2.75,x=1+Math.floor(c()*4);for(let _=0;_<x;_++)eh(e,12.19,th[Math.floor(c()*th.length)],0,_*2.6,m)}let f=It(e,0,a+3.2,0);N(6.6,2.2,5,s,0,0,0,f),N(6.7,.3,5.1,"#3a4150",0,2.2,0,f);let h=It(e);N(12.2,.6,2.5,s,0,0,0,h);let d=eh(h,12.19,n.box||"#2f9e9a",0,-2.62,0),u=bp(e,[[-1,-.8],[1,-.8],[-1,.8],[1,.8]]),g=-11+2.75,y=11-2.75;return ri(t,p=>{let m=p%12/12,x=M=>M*M*(3-2*M),_=6,E,w;m<.3?(E=g+(y-g)*x(m/.3),w=18):m<.5?(E=y,w=18-(18-_)*Math.sin((m-.3)/.2*Pt)):m<.8?(E=y+(g-y)*x((m-.5)/.3),w=18):(E=g,w=18-(18-_)*Math.sin((m-.8)/.2*Pt)),f.position.z=E,h.position.set(0,w+2.6,E),u.position.set(0,a+3.2,E),u.scale.y=Math.max(.1,a+3.2-(w+3.2)),l.rotation.x=p*.3}),t}function sh(n={}){let t=new z,e=It(t),i="#f6f7f9",s=n.tail||"#2f6fb8",r="#d5dbe3",o=1.98,a=-9.6,c=12.6;Kt(new wt(o,o,c-a,22),i,0,0,(a+c)/2,e).rotation.x=Pt/2,Ne(o,i,0,0,c,e,22,14).scale.set(1,1,2.2);let f=new wt(.42,o,11,22,8);f.rotateX(-Pt/2),f.translate(0,0,a-5.5);let h=f.attributes.position;for(let _=0;_<h.count;_++){let E=h.getZ(_);E<a&&h.setY(_,h.getY(_)+(a-E)/11*1.5)}f.computeVertexNormals(),Kt(f,i,0,0,0,e);let d=N(2.1,.34,.05,"#26375e",0,1.05,c+3.35,e);d.rotation.x=-1;for(let _ of[-1,1])N(.02,.3,21,"#26375e",_*1.93,.35,1.6,e),N(.02,.14,30,s,_*1.96,-.2,-1,e);let u=new me;u.moveTo(1.2,-2.5),u.lineTo(17.9,5.3),u.lineTo(17.9,6.9),u.lineTo(1.2,4.6),u.closePath();let g=new Ye(u,{depth:.38,bevelEnabled:!1});g.rotateX(-Pt/2);let y=new me;y.moveTo(.6,15.8),y.lineTo(6.3,18.6),y.lineTo(6.3,19.9),y.lineTo(.6,19.4),y.closePath();let p=new Ye(y,{depth:.2,bevelEnabled:!1});p.rotateX(-Pt/2);for(let _ of[-1,1]){let E=It(e);E.scale.x=_;let w=Kt(g,r,0,-1.25,0,E);w.rotation.z=.08;let M=N(.15,1.6,1.4,s,17.85,-.4,-6.2,E);M.rotation.z=-.25;let A=It(E,5.75,-2.35,1.4);Kt(new wt(1.05,.85,4.3,18),"#dfe3ea",0,0,0,A).rotation.x=Pt/2;let I=new _t(new Fi(.92,18),gn("#2b2f36"));I.position.z=2.16,A.add(I),N(.3,1.1,2.8,r,0,.8,-.6,A),Kt(p,r,0,1,0,E).rotation.z=.05}let m=new me;m.moveTo(-11.8,1.2),m.lineTo(-17.8,7.6),m.lineTo(-20.3,7.6),m.lineTo(-20.2,1.8),m.closePath();let x=new Ye(m,{depth:.34,bevelEnabled:!1});if(x.rotateY(-Pt/2),x.translate(.17,0,0),Kt(x,s,0,0,0,e),n.gear)for(let[_,E,w]of[[0,c+1.2,1],[-3.8,-1.2,2],[3.8,-1.2,2]]){le(.12,.12,1.4,"#9aa3ad",_,-o-1.2,E,e,6);for(let M=0;M<w;M++)Qf(e,.55,.4,_+(M-(w-1)/2)*.5,-o-1.4,E)}return t}function aM(n={}){let t=new z,e=It(t),i="#ffffff",s="#ef7a32";for(let h of[-1,1])Qf(e,.4,.28,h*.96,.4,1.95),Qf(e,.4,.28,h*.96,.4,-1.75);N(2.08,.3,5.9,"#3a4150",0,.35,0,e),N(2.1,1,1.3,i,0,.55,2.35,e),N(2.1,.85,.95,i,0,1.55,2.2,e);let r=N(1.9,.8,.05,"#26375e",0,1.6,2.72,e);r.rotation.x=-.35;for(let h of[-1,1])N(.04,.5,.7,"#26375e",h*1.06,1.75,2.2,e),Ne(.1,He("#fff4d6"),h*.78,.85,3,e,8,6),N(.08,.25,.14,"#2b2f36",h*1.18,1.75,2.65,e);N(2.15,.25,.16,"#3a4150",0,.3,3.02,e),N(1.2,.25,.04,"#4a5160",0,.62,3.01,e),N(2.2,2.35,4.7,i,0,.6,-.65,e),N(2.22,.28,4.72,s,0,2.62,-.65,e),N(2.22,.22,4.72,s,0,.62,-.65,e),N(.04,1,2.4,"#2b3550",1.11,1.3,-.7,e),N(.4,.05,2.4,"#c9a77a",1.3,1.28,-.7,e);let o=dr((h,d,u)=>{for(let g=0;g<8;g++)h.fillStyle=g%2?"#ffffff":s,h.fillRect(g*d/8,0,d/8,u)},256,32),a=It(e,1.11,2.35,-.7),c=new _t(new ye(1.1,.05,2.6),[gn(s),gn(s),new Pe({map:o}),gn(s),gn(s),gn(s)]);c.position.x=.55,a.add(c),a.rotation.z=.3;for(let h of[-1.25,1.25])we(e,Ct(1.11,1.5,-.7+h),Ct(2.15,2.6,-.7+h),.04,"#9aa3ad");let l=dr((h,d,u)=>{h.fillStyle="#1d2a44",h.fillRect(0,0,d,u),h.fillStyle="#f2c04b",h.font='900 30px "Noto Sans KR",sans-serif',h.textAlign="center",h.fillText("차림표",d/2,38),h.fillStyle="#ffffff",h.font='700 22px "Noto Sans KR",sans-serif',h.textAlign="left",["어묵꼬치","오징어구이","새우튀김","식혜"].forEach((g,y)=>h.fillText(g,14,78+y*32))},160,210),f=new _t(new _e(.6,.8),new ee({map:l}));return f.position.set(1.115,1.5,-2.4),f.rotation.y=Pt/2,e.add(f),N(1.6,.45,.1,"#2b3550",0,2.95,.9,e),ih(e,"바다 간식",1.5,.38,0,3.17,.96,0,s,"#ffffff"),t}function cM(n,t,e){let i=[],s=[];for(let a=0;a<=e;a++){let c=a/e,l=n.getPointAt(c),f=n.getTangentAt(c).setY(0).normalize();s.push([l,Ct(-f.z,0,f.x)])}let r=(a,c)=>{let[l,f]=s[a],[h,d]=t[c];return[l.x+f.x*h,d,l.z+f.z*h]};for(let a=0;a<e;a++)for(let c=0;c<t.length-1;c++){let l=r(a,c),f=r(a+1,c),h=r(a+1,c+1),d=r(a,c+1);i.push(...l,...f,...h,...l,...h,...d)}let o=new pe;return o.setAttribute("position",new te(i,3)),o.computeVertexNormals(),{g:o,fr:s}}function lM(n=1){let t=[],e=[Ct(0,1,0)];for(let i=0;i<3;i++){let s=i*2*Pt/3;e.push(Ct(Math.sin(1.9106)*Math.cos(s),Math.cos(1.9106),Math.sin(1.9106)*Math.sin(s)))}for(let i of e){let s=new wt(.42*n,.72*n,1.5*n,8);s.translate(0,.75*n,0),s.applyQuaternion(new Dn().setFromUnitVectors(Ct(0,1,0),i)),t.push(s)}return ro(t)}function fM(n={}){let t=new z,e=n.L||200,i=nh(8),s=new ke([[-e/2,0],[-e/6,10],[e/6,6],[e/2,-14]].map(([E,w])=>Ct(E,0,w))),r=[[-17,-3],[-12,0],[-7,4.2],[-5,4.5],[3,4.5],[3,7.6],[5,7.6],[5.5,6],[18,-3]],o=60,a=[[0,2,"#8f939b"],[2,4,"#c9ccd2"],[4,7,"#d8dade"],[7,8,"#7f858e"]],c;for(let[E,w,M]of a){let{g:A,fr:I}=cM(s,r.slice(E,w+1),o);c=I,Kt(A,gn(M,{side:de}),0,0,0,t)}for(let E of[0,o]){let[w,M]=c[E],A=new S().crossVectors(M,Ct(0,1,0)),I=new me(r.map(([b,U])=>new mt(b,U))),v=new Ai(I);v.applyMatrix4(new Ge().makeBasis(M,Ct(0,1,0),A).setPosition(w)),Kt(v,gn("#b8bcc3",{side:de}),0,0,0,t)}let l=(E,w)=>{let M=s.getPointAt(E),A=s.getTangentAt(E).setY(0).normalize();return Ct(M.x-A.z*w,0,M.z+A.x*w)},f=lM(1.3),h=216,d=new Ls(f,gn("#d3d5d9"),h),u=new Ge,g=new Dn,y=new Ni,p=0;for(let E=0;E<3;E++)for(let w=0;w<72;w++){let M=7.6+E*3.6+(i()-.5),A=(w+.5*(E%2)+i()*.3)/72,I=l(Math.min(.999,A),M);I.y=6-(M-5.5)*(9/12.5)+.9,g.setFromEuler(y.set(i()*6,i()*6,i()*6)),u.compose(I,g,Ct(1,1,1)),d.setMatrixAt(p++,u)}d.castShadow=!0,d.receiveShadow=!0,t.add(d);let m=new Oi(1.2,0),x=140,_=new Ls(m,gn("#7d8188"),x);p=0;for(let E=0;E<2;E++)for(let w=0;w<70;w++){let M=-8.5-E*2.6,A=(w+i()*.5)/70,I=l(Math.min(.999,A),M);I.y=(M>-12?(M+12)/5*4.2:0)+.4;let v=.7+i()*.6;g.setFromEuler(y.set(i()*6,i()*6,i()*6)),u.compose(I,g,Ct(v,v*.8,v)),_.setMatrixAt(p++,u)}if(_.castShadow=!0,t.add(_),n.light!==!1){let E=l(.985,-1),w=It(t,E.x,4.5,E.z);le(1.1,1.4,8,"#e2484d",0,0,0,w,12),le(1.15,1.15,1,"#ffffff",0,4,0,w,12),le(.7,.7,1.2,"#2b3550",0,8,0,w,10);let M=Ne(.45,He("#ff4b3b"),0,8.7,0,w,8,6);ri(t,A=>{M.visible=A%4<.6})}return t}function hM(n={}){let t=new z,e=It(t),i=n.jacket||"#f2c04b",s="#9aa3b0",r=-6,o=12,a=9.5,c=6.5,l=(m,x)=>{let _=a+(c-a)*(x-r)/(o-r),E=m===0||m===3?-1:1,w=m<2?-1:1;return Ct(E*_,x,w*_)},f=[];for(let m=0;m<4;m++)f.push(pi(l(m,r),l(m,o),1.1));let h=[r,0,6,o];for(let m=0;m<h.length;m++)for(let x=0;x<4;x++){let _=(x+1)%4;f.push(pi(l(x,h[m]),l(_,h[m]),.5)),m<h.length-1&&(f.push(pi(l(x,h[m]),l(_,h[m+1]),.4)),f.push(pi(l(_,h[m]),l(x,h[m+1]),.4)))}Kt(ro(f),i,0,0,0,e),N(15,.6,15,s,0,o,0,e),N(16,.6,16,s,0,o+5.4,0,e);for(let[m,x]of[[-6.5,-6.5],[6.5,-6.5],[-6.5,6.5],[6.5,6.5]])le(.5,.5,4.8,i,m,o+.6,x,e,10);let d=o+6;N(8,4.5,6,"#e9eef4",-3,d,-4,e),N(7.9,.6,.05,"#26375e",-3,d+3,-.98,e),N(5,3.2,6,"#c9ced6",4,d,3.5,e),N(1,2.1,.05,"#4a5160",4,d,.48,e);for(let m of[-1,1])N(16,.08,.08,i,0,d+1.1,m*8,e),N(.08,.08,16,i,m*8,d+1.1,0,e);let u=It(e,5.2,d,-5.2);le(.9,1.1,3.4,"#ef7a32",0,0,0,u,12);let g=It(u,0,3.4,0);N(2,1.8,2.6,"#ef7a32",0,0,.4,g),N(1.2,.8,.05,"#26375e",.3,1,1.71,g);let y=It(g,0,.8,-.6);y.rotation.x=-.95,Kt(Ko(.9,.9,16,2,.16,.08,.45),"#ef7a32",0,0,0,y);let p=It(e,-a+1,-1,0);for(let m of[-1.2,1.2])N(.25,5,.25,i,-.6,0,m,p);for(let m of[0,1.6,3.2])N(.25,.25,2.6,i,-.6,m,0,p);return Ne(.3,He("#ffffff"),-3,d+4.9,-4,e,6,4),ri(t,m=>{g.rotation.y=Math.sin(m*.2)*1.2}),t}function uM(n={}){let t=new z,e=It(t),i="#f2c04b",s=.82;for(let u of[-1,1])Kt(new wt(.55,.55,10,16),"#2b3550",u*4.2,0,0,e).rotation.x=Pt/2;for(let u of[-4.2,0,4.2])N(10,.3,.4,"#4a5160",0,.4,u,e);N(10,.12,10,"#b8bec6",0,.7,0,e);let r=[],o=4.85;for(let u=0;u<=5;u++){let g=-o+u*o*2/5;for(let[y,p]of[[g,-o],[g,o],[-o,g],[o,g]])p===o&&Math.abs(y-2)<1||r.push(pi(Ct(y,s,p),Ct(y,s+1.05,p),.06))}for(let u of[s+.5,s+1.05])for(let[g,y]of[[[-o,-o],[o,-o]],[[-o,o],[1,o]],[[3,o],[o,o]],[[-o,-o],[-o,o]],[[o,-o],[o,o]]])r.push(pi(Ct(g[0],u,g[1]),Ct(y[0],u,y[1]),.06));Kt(ro(r),i,0,0,0,e);let a=-2.2,c=-2.5;N(4.6,2.6,3.6,"#f6f7f9",a,s,c,e),N(4.4,.8,.05,"#26375e",a,s+1.4,c+1.82,e),N(.05,.8,2.8,"#26375e",a+2.32,s+1.4,c,e),N(.9,2,.05,"#4a5160",a-1.4,s,c+1.83,e),N(5,.12,4,"#e3e6ea",a,s+2.6,c,e),$o(e,4.2,3.2,a,s+2.85,c,3,2,-.12),N(.8,.5,.5,"#c9ced6",a+2.5,s+.3,c-1,e),le(.05,.06,3.4,"#9aa3ad",a-2,s+2.7,c-1.5,e,6),Ne(.1,He("#ff3b3b"),a-2,s+6.15,c-1.5,e,6,4);let l=2.6,f=-2.4;for(let[u,g]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])le(.07,.07,1.5,"#9aa3ad",l+u,s,f+g,e,6);Kt(new Ue(1.3,1.1,18),"#e9eef4",l,s+1.75,f,e).rotation.x=Pt,le(1.3,1.3,2.6,"#e9eef4",l,s+2.3,f,e,18),le(1.32,1.32,.35,"#2f9e9a",l,s+3.6,f,e,18),Kt(new Ue(1.3,.6,18),"#e9eef4",l,s+5.2,f,e),N(1.2,.9,1,"#3a4150",l,s,f+1.9,e);for(let[u,g]of[[-.3,"#2b2f36"],[.3,i]]){let y=new ke([Ct(l+u,s+.7,f+2.4),Ct(l+u+.4,s+.4,3.8),Ct(l+u+1,s+.6,5.2),Ct(l+u+2,.2,7.5),Ct(l+u+3.5,-.05,11)]);Kt(new $e(y,24,.09,6),g,0,0,0,e)}le(.05,.05,1.6,"#4a5160",2.8,s,3.6,e,6),ii.screen(e,1.8,1.1,2.8,s+2.1,3.62);let h=Ve({color:"#ef7a32",helmet:"#ffffff"});h.position.set(.4,s,1.6),h.rotation.y=Pt*.8,e.add(h);let d=Kt(new Je(.32,.07,6,14),"#ef7a32",-o-.02,s+.8,1.5,e);return d.rotation.y=Pt/2,ri(t,u=>{e.position.y=Math.sin(u*1.1)*.05,e.rotation.z=Math.sin(u*.8)*.008})}function dM(n={}){let t=new z,e=40,i=30,s="#8d99a6",r="#e9eef4";N(e,.2,i,"#b9bcc2",0,0,0,t);let o=[],a=e/2-.3,c=i/2-.3;for(let x=-a;x<=a+.01;x+=4)for(let _ of[-c,c])o.push(pi(Ct(x,.2,_),Ct(x,2.6,_),.1));for(let x=-c;x<=c+.01;x+=4)for(let _ of[-a,a])o.push(pi(Ct(_,.2,x),Ct(_,2.6,x),.1));for(let x of[.4,2.5])for(let[_,E]of[[[-a,-c],[a,-c]],[[-a,c],[-4,c]],[[4,c],[a,c]],[[-a,-c],[-a,c]],[[a,-c],[a,c]]])o.push(pi(Ct(_[0],x,_[1]),Ct(E[0],x,E[1]),.06));Kt(ro(o),"#9aa3ad",0,0,0,t);for(let[x,_]of[[[-a,-c],[a,-c]],[[-a,-c],[-a,c]],[[a,-c],[a,c]]]){let E=Math.hypot(_[0]-x[0],_[1]-x[1]),w=new _t(new _e(E,2.1),gn("#9aa3ad",{transparent:!0,opacity:.25,side:de}));w.position.set((x[0]+_[0])/2,1.45,(x[1]+_[1])/2),w.rotation.y=x[0]===_[0]?Pt/2:0,t.add(w)}let l=-11,f=-7;N(13,5,9,r,l,.2,f,t),N(12,.9,.05,"#26375e",l,3,f+4.52,t),N(1.6,2.3,.05,"#4a5160",l+4,.2,f+4.53,t),N(3,1,2.4,"#c9ced6",l-3,5.2,f,t),ih(t,"변환소",3.2,.8,l-2,4.4,f+4.56);let h=[];for(let x of[5,15]){let _=It(t,x,.2,-6);N(6.4,.3,5,"#c9ced6",0,0,0,_),N(4.8,3.6,3,s,0,.3,0,_);for(let E=0;E<7;E++)for(let w of[-1,1])N(.08,2.8,.9,"#7d8896",-2.1+E*.7,.6,w*1.95,_);Kt(new wt(.5,.5,3,12),s,0,4.7,-1,_).rotation.z=Pt/2;for(let E of[-1,1])N(.12,.8,.12,s,E*1.2,3.9,-1,_);for(let E=0;E<3;E++){let w=-1.2+E*1.2;le(.11,.16,1.8,"#8b5a3c",w,3.9,.7,_,8);for(let M=0;M<5;M++)le(.22,.22,.06,"#8b5a3c",w,4.1+M*.3,.7,_,10);h.push(Ct(x+w,.2+5.7,-6+.7))}}let d=6,u=12,g=Ko(1.2,1.2,u,1.5,.16,.08);for(let x of[-1,10,21])Kt(g,"#9aa3ad",x,.2,d,t);let y=Ko(1,1,22,1.5,.14,.07);y.rotateZ(-Pt/2),Kt(y,"#9aa3ad",-1,.2+u,d,t);let p=[],m=0;for(let x of[5,15])for(let _=0;_<3;_++){let E=x-1.2+_*1.2,w=d;le(.12,.12,1.4,"#d9d2c3",E,.2+u-1.9,w,t,8);for(let M=0;M<5;M++)le(.25,.25,.05,"#d9d2c3",E,.2+u-1.85+M*.28,w,t,10);p.push(pi(Ct(E,.2+u-1.9,w),h[m++],.06)),p.push(pi(Ct(E,.2+u-.4,w),Ct(E+1,.2+u+3,w+12),.05))}return Kt(ro(p),"#3a4150",0,0,0,t),t}function pM(n){let t=new ye(1,1,1,1,1,24),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getZ(i)+.5,r=s<.06?5.2:s<.22?5.2+(s-.06)/.16*.9:Math.max(.7,6.1-(s-.22)/.78*5.4),o=s<.06?5.2:Math.max(.35,5.2-(s-.06)*9);e.setXYZ(i,e.getX(i)*r,e.getY(i)*o,s*n)}return t.computeVertexNormals(),t}function mM(n={}){let t=new z,e="#f2c04b",i="#f4f4f2";N(160,2,130,"#c7ccd4",0,-2,0,t);for(let[r,o,a,c]of[[150,.4,0,62],[150,.4,0,-62],[.4,124,-72,0],[.4,124,72,0],[.4,124,-18,0]])N(r,.02,o,e,a,0,c,t);let s=pM(117);for(let r=0;r<3;r++){let o=-60+r*13,a=It(t,o,3.6,-58);Kt(s,i,0,0,0,a),Kt(new wt(2.7,2.7,1,20),"#9aa3ad",0,0,-.4,a).rotation.x=Pt/2,N(7,3.6,3,e,0,-3.6,2,a),N(5,2.2,2.5,e,0,-3.6,80,a)}for(let r=0;r<3;r++){let o=It(t,22+r*12,4.6,26);Kt(new wt(4,4.4,30,22),i,0,0,0,o).rotation.z=Pt/2;for(let a of[-15,15])Kt(new wt(4.5,4.5,.5,22),"#9aa3ad",a,0,0,o).rotation.z=Pt/2;for(let a of[-10,10])N(3,1.6,9,e,a,-4.6,0,o)}for(let r=0;r<2;r++){let o=It(t,26+r*16,0,-22);le(4.5,4.5,15,e,0,0,0,o,22),le(6.5,6.5,.6,"#9aa3ad",0,11,0,o,22),le(4.7,4.7,.5,"#9aa3ad",0,14.5,0,o,22)}for(let r=0;r<2;r++){let o=It(t,58+r*0,0,-36+r*30);N(9,1.2,22,e,0,0,0,o),N(8,8,20,i,0,1.2,0,o),N(8.05,.6,20.05,"#2f6fb8",0,6.4,0,o),Ne(3.2,i,0,5.2,12,o,14,10).scale.set(1,1,1.3)}return t}function gM(n={}){let t=new z,e=100,i=60,s="#f4f6f8",r=n.roof||"#d23b3b";N(e,4,i,s,0,0,0,t);for(let h of[-1,1])N(e-6,2.4,.1,"#9fd0f0",0,.8,h*(i/2+.02),t);let o=dr((h,d,u)=>{h.fillStyle="#7fb8de",h.fillRect(0,0,d,u),h.fillStyle="#a8d4ef",h.fillRect(0,0,d,u*.45),h.strokeStyle="#e9eef4",h.lineWidth=6,h.strokeRect(0,0,d,u),h.beginPath(),h.moveTo(0,u/2),h.lineTo(d,u/2),h.stroke()},64,64);o.wrapS=o.wrapT=Co,o.repeat.set(24,4);let a=new Pe({map:o}),c=gn(s);Kt(new ye(e-6,10,i-6),[a,a,c,c,a,a],0,9,0,t);let l=new _e(e+8,i+8,48,1);l.rotateX(-Pt/2);let f=l.attributes.position;for(let h=0;h<f.count;h++)f.setY(h,16.6+2.4*Math.sin((f.getX(h)/(e+8)+.25)*Pt*2));l.computeVertexNormals(),Kt(l,gn(r,{side:de}),0,0,0,t);for(let h of[-1,1]){let d=[];for(let u=0;u<=48;u++){let g=-(e+8)/2+u*(e+8)/48;d.push(Ct(g,16.6+2.4*Math.sin((g/(e+8)+.25)*Pt*2),h*(i+8)/2))}Kt(new $e(new ke(d),60,.55,6),r,0,0,0,t);for(let u=-e/2;u<=e/2+.1;u+=12.5)le(.35,.35,16.6+2.4*Math.sin((u/(e+8)+.25)*Pt*2)-4,"#c9ced6",u,4,h*(i/2+2.5),t,8)}for(let h of[-25,25]){let d=i/2+13;N(3.4,3.4,26,s,h,7,d,t);for(let u of[-1,1])N(.05,1.1,24,"#26375e",h+u*1.72,8.6,d,t);for(let u of[-6,6])le(.45,.45,7,"#9aa3ad",h,0,d+u,t,8);N(4.4,4,3.4,"#c9ced6",h,6.8,i/2+27.5,t)}for(let[h,d]of[[-11,-i/2-7],[11,-i/2-7]])le(.35,.35,5,"#c9ced6",h,0,d,t,8);N(26,.5,9,"#e3e6ea",0,5,-i/2-4,t),ih(t,"크루즈 터미널",22,3,0,13,-i/2+2.95,Pt,"#ffffff","#1d2a44");for(let h=0;h<3;h++){let d=-40+h*5,u=-i/2-10;le(.1,.12,12,"#dfe3ea",d,0,u,t,6);let g=new _t(new _e(2.4,1.5),gn(th[h*2],{side:de}));g.position.set(d+1.2,11,u),t.add(g)}return t}var Ke="(다시 만듦 2026-12-12 재검토) ",mb={"nature.fish":{make:Vv,desc:Ke+"방추형 몸통에 꼬리지느러미를 붙임 · 등 · 가슴 · 뒷지느러미 · 눈 · 꼬리 흔들기"},"office.sink":{make:Wv,desc:Ke+"하부장 · 상판 · 개수대 · 수전 · 커피 머신 · 벽 타일 · 벽에 붙은 상부장과 밑 조명. 기본 3m",basis:"가정값: 길이 3m · 깊이 0.65m · 높이 2.4m(벽 포함)"},"office.rack":{make:vp,desc:Ke+"42U 표준 랙. 앞면 장치 칸과 표시등이 깜빡임 · 위 노란 띠 · 번호판",basis:"42U 표준 서버 랙: 높이 약 2.0m · 폭 0.6m · 깊이 1.2m"},"office.serverRoom":{make:Xv,desc:Ke+"42U 랙 두 줄이 앞면을 마주 봄 · 가운데 냉복도(바닥판 · 빛줄) · 양 끝 유리문 · 위 케이블 선반(tray: 선반 색 · cap: 랙 윗면 색, 기본 노랑)",basis:"42U 랙(높이 2.0m · 폭 0.6m) 6대씩 두 줄, 냉복도 폭 1.2m(가정값)"},"office.desk":{make:qv,desc:Ke+"상판 · 양옆 다리 틀 · 가림판 · 바퀴 달린 서랍장",basis:"1.4 × 0.75m, 높이 0.72m(일반 사무 책상)"},"office.chair":{make:Yv,desc:Ke+"쌓는 의자: 좌판 · 등판 · 쇠 다리 넷. 색 네 가지",basis:"가정값: 좌판 높이 0.45m · 전체 높이 약 0.8m"},"office.meeting":{make:Zv,desc:Ke+"나무 상판 · 판형 다리 둘 · 전원함 · 양쪽 회의 의자(바퀴 · 팔걸이)"},"office.lounge":{make:Jv,desc:Ke+"둥근 탁자(기둥 다리) · 통 모양 1인 의자 셋",basis:"가정값: 탁자 지름 1.2m · 높이 0.72m"},"ship.small":{make:jv,desc:Ke+"실제 선형 · 현장벽 · 뒤쪽 조타실 · 마스트(레이더 · 등) · 앞 해치 · 타이어 방현재 · 구명환. 선체 색을 고름"},"ship.eferry":{make:tM,desc:Ke+"쌍동선 · 2층 객실(긴 창 띠) · 조타실 · 지붕 태양광 · 초록 띠 · 번개 표시 · 배터리실 · 충전 연결구"},"ship.seiner":{make:eM,desc:Ke+"대형선망 본선: 앞쪽 상부구조 · 망루 마스트 · 우현 위로 기운 붐과 그물 끌어올림 도르래 · 바다에서 도르래를 거쳐 갑판 그물 더미로 이어지는 그물 · 우현 뱃전의 작업용 로봇팔(그물을 받아 펴 놓음) · 죔줄 드럼 · 선미 보조선",variants:[{label:"바다 그물 포함",o:{}},{label:"배만",o:{net:!1}}]},"ship.fisher":{make:nM,desc:Ke+"높은 이물 · 조타실 · 돛대와 붐 · 깃발 · 어창 해치 · 양승기 · 어상자 · 선상 CCTV · 타이어 방현재"},"ship.eYacht":{make:iM,desc:Ke+"날렵한 선형 · 초록 띠 · 선실 · 앞 유리 · 하드톱 태양광 · 배터리함 · 수영 발판 · 난간 · 번개 표시"},"ship.wtiv":{make:sM,desc:Ke+"다리를 내려 선체를 물 위로 올린 상태 · 격자 다리 넷과 잭 하우스 · 다리를 감싸 도는 주 크레인(격자 붐 · 갈고리) · 거주구와 헬기갑판 · 갑판 위 타워 · 나셀 · 날개",basis:"한화오션이 2025년 카델라에 인도한 설치선: 길이 148m · 폭 56m · 최대 2,600톤 인양 · 15MW 터빈 5기 적재 · 수심 65m까지 설치. 다리 길이(140m) · 크레인 붐(130m) · 거주구는 가정값"},"equip.sts":{make:rM,desc:Ke+"다리 넷(대차) · 옆 문형 보 · 거더 둘 · 바다 쪽 붐 · A자 틀과 당김줄 · 기계실 · 트롤리 · 운전실 · 스프레더. 컨테이너가 육지 쪽 차로와 배 위를 오감",basis:"Liebherr 메가맥스 안벽 크레인(미국 Maher 터미널): 레일 간격 30.48m · 뒤쪽 팔 22.9m · 바다 쪽 팔 69.5m · 레일 위 양정 53.34m. 다리 간격 18m · 옆 보 높이 14m · A자 틀 높이 84m는 가정값"},"equip.yard":{make:oM,desc:Ke+"양쪽 다리 틀(대차) · 주 거더 둘 · 트롤리 · 스프레더 · 전기실 · 케이블 릴 · 아래 컨테이너 줄. 트롤리가 줄 사이를 오가며 내리고 올림",variants:[{label:"컨테이너 줄 포함",o:{}},{label:"크레인만",o:{stack:!1}}],basis:"레일 간격 30m · 양정 18m · 5단 위 1단. 근거: APM 마스플락테 II 자동화 장치장 크레인(레일 간격 27.8m · 양정 18.1m · 9열), 부산신항 BNCT 자동화 장치장 크레인(10열 · 5단 위 1단). 다리 · 거더 치수는 가정값"},"vehicle.plane":{make:sh,desc:Ke+"원통 동체 · 기수와 조종석 창 · 올라간 꼬리 · 뒤로 젖힌 날개(상반각 · 날개 끝) · 엔진 둘 · 꼬리날개 · 객실 창 띠",variants:[{label:"나는 모습",o:{}},{label:"바퀴 내림",o:{gear:!0}}],basis:"중형 여객기(A320 급) 길이 37.6m · 날개 폭 35.8m. 높이 11.8m는 바퀴를 내리고 땅에 선 높이. 이 부품은 바퀴를 접으면 약 11m, 내리면 약 12m"},"vehicle.foodtruck":{make:aM,desc:Ke+"앞 운전석(앞 유리 · 전조등 · 거울) · 판매칸 · 판매창과 줄무늬 차양 · 받침대 · 차림표 · 지붕 간판 · 바퀴"},"fac.breakwater":{make:fM,desc:Ke+"경사제 단면(항내 쪽 사석 · 마루 도로 · 파라펫 벽 · 바다 쪽 경사면) · 바다 쪽 테트라포드 세 줄 · 항내 쪽 큰 돌 · 끝 등대(깜빡임)",variants:[{label:"등대 포함",o:{}},{label:"등대 없음",o:{light:!1}}],basis:"가정값: 길이 200m · 마루 폭 8m · 물 위 높이 4.5m(파라펫 7.6m) · 바닥 폭 약 35m"},"fac.rig":{make:hM,desc:Ke+"소형 재킷 플랫폼: 기울어진 다리 넷과 X자 가새 · 갑판 둘 · 모듈 둘 · 회전 크레인 · 보트 접안대 · 난간 · 항해등",basis:"가정값: 상판 폭 15m · 수면 위 갑판 12m · 17.4m"},"fac.feedDeck":{make:uM,desc:Ke+"떠 있는 사료 공급 바지: 부력관 · 노란 난간 · 관제실(지붕 태양광) · 사료 저장통 · 송풍기 · 가두리로 가는 사료관 · 상황판 · 작업자",basis:"가정값: 10 × 10m"},"fac.converter":{make:dM,desc:Ke+"변전소 구역: 울타리 · 제어동 · 변압기 둘(방열판 · 애자) · 격자 철골 가대 · 애자 줄 · 전선",basis:"가정값: 구역 40 × 30m · 가대 높이 12m"},"fac.windStock":{make:mM,desc:Ke+"구획선 · 날개 셋(운반 받침) · 누운 타워 마디 셋 · 선 전이부 둘 · 나셀 둘(허브)",basis:"날개 길이 117m(로터 240m 기준). 바닥 160 × 130m와 부재 크기는 가정값"},"fac.cruiseTerminal":{make:gM,desc:Ke+"1층 기단 · 유리 커튼월 대합실 · 물결 지붕 · 바다 쪽 탑승교 둘 · 육지 쪽 입구 캐노피 · 간판 · 깃대",basis:"가정값: 건물 100 × 60m · 높이 20m(탑승교는 바다 쪽으로 약 30m 더 나옴)"},"person.splash":{make:$v,desc:Ke+"머리 · 어깨 · 번갈아 물을 치는 두 팔 · 퍼지는 물결 · 튀는 물방울"},"nature.octopus":{make:Kv,desc:Ke+"머리(몸통) · 눈 · 가늘어지며 끝이 말린 다리 여덟 · 구멍을 드나듦"},"nature.crab":{make:Qv,desc:Ke+"등딱지 · 눈자루 · 벌렸다 닫는 집게발 둘 · 걷는 다리 넷씩 · 옆걸음"}};var{put:ah,B:kn,C:xb,S:yM,G:Ic,addTick:_M}=ii,oh=Math.PI,Os=(n,t,e)=>new S(n,t,e),xM="#2f5fb3",rh="#f2c04b",Rp="#2b3550",Tp="#f4f6f9",wp="#26375e",Sp=n=>n*n*(3-2*n);function EM(n,t){let e=Ic(n);for(let[i,s]of t)ah(new wt(.025,.025,1,4),"#3a4150",i,0,s,e,!1).geometry.translate(0,-.5,0);return e}function vM(n,t,e,i=.9){kn(.5,.3,i,Rp,t,0,e,n);for(let s of[-i/3,0,i/3]){let r=ah(new wt(.11,.11,.52,10),"#1d2230",t,.12,e+s,n);r.rotation.z=oh/2}}var MM=()=>new ye(2.05,.86,1.12);function Ap(n={}){let t=new z,e=n.color||xM,i=8;for(let u of[-1.4,1.4])for(let g of[-1.5,2])kn(.34,i,.34,e,u,0,g,t),vM(t,u,g);for(let u of[-1.5,2])kn(3.14,.4,.4,e,0,3.2,u,t),kn(3.14,.5,.5,e,0,i-.1,u,t);for(let u of[-1.4,1.4])kn(.3,.34,3.5,e,u,3.25,.25,t),we(t,Os(u,3.6,-1.5),Os(u,i-.2,2),.2,e);for(let u of[-1.2,1.2])kn(.46,.5,11.4,e,u,i,-2.7,t);for(let u of[-8.1,2.8])kn(2.4,.2,.3,e,0,i+.15,u,t);let s=i+2.8,r=1.2;for(let u of[-1.2,1.2]){let g=Os(u*.7,s,r);we(t,Os(u,i+.4,-1.5),g,.26,e),we(t,Os(u,i+.4,2),g,.26,e),we(t,g,Os(u,i+.5,-8.2),.07,e),we(t,g,Os(u,i+.5,-4.2),.07,e),we(t,g,Os(u,i+.5,2.9),.07,e)}kn(2,.3,.3,e,0,s-.15,r,t),yM(.12,He("#ff3b3b"),0,s+.3,r,t,6,4),kn(3,1,2.2,Tp,0,i+.5,2.2,t),kn(3.02,.28,2.22,wp,0,i+.95,2.2,t),kn(3.06,.08,2.26,e,0,i+1.5,2.2,t);let o=Ic(t,0,0,-.5);kn(1.6,.5,1.2,rh,0,i-.4,0,o),kn(1.62,.08,1.22,Rp,0,i+.1,0,o);let a=Ic(o,-.95,i-1.15,0);kn(.6,.6,.7,Tp,0,0,0,a),kn(.62,.22,.72,wp,0,.3,0,a);let c=Ic(t);kn(2.1,.12,.5,rh,0,0,0,c);for(let u of[-1,1])kn(.12,.14,1.14,rh,u*.98,-.02,0,c);let l=ah(MM(),n.box||"#e2484d",0,0,0,t),f=EM(t,[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]]),h=i-.4,d=(u,g)=>{o.position.z=u,l.position.set(0,g,u),c.position.set(0,g+.43,u),f.position.set(0,h,u),f.scale.y=Math.max(.05,h-(g+.55))};return t.userData.crane={tr:o,sp:c,box:l,set:d},d(-.5,6.6),n.auto!==!1&&_M(t,x=>{let _=x%14/14,E=-.5,w=6.6,M=!0;_<.2?(w=6.6+(.93-6.6)*Math.sin(_/.2*oh),M=_<.1):_<.45?(E=-.5+(-5.2- -.5)*Sp((_-.2)/.25),M=!1):_<.65?(E=-5.2,w=6.6+(5.15-6.6)*Math.sin((_-.45)/.2*oh),M=_>.55):_<.9&&(E=-5.2+(-.5- -5.2)*Sp((_-.65)/.25)),d(E,w),l.visible=M}),t}var Xn={from:"2026",to:"2027",oldC:["#fff3df","#fff3df","#ffcf5a","#ffcf5a"],newC:["#ff5a43","#ff5a43","#ffb400","#ffb400"],start:2.6,load:6},{B:Ze,G:wn,C:gr}=ii,Bn=Math.PI,oi=(n,t,e)=>new S(n,t,e),xh=matchMedia("(prefers-reduced-motion:reduce)").matches,vi=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),Mi=(n,t,e)=>n+(t-n)*e,Gp=(n,t,e={})=>n.find(i=>i.id===t).make(e),Kn=document.getElementById("stage"),ps=new zo({antialias:!0,powerPreference:"high-performance"});ps.setPixelRatio(Math.min(devicePixelRatio,2));ps.shadowMap.enabled=!0;ps.shadowMap.type=Sf;Kn.appendChild(ps.domElement);var Be=new sc,je=new ei(50,1,1,1500),kp=new _c("#cfdcff","#4a6fae",1.2),ms=new Xo("#ffe9cf",1),Eh=new Xo("#ffb066",1);ms.position.set(-26,34,46);ms.castShadow=!0;ms.shadow.mapSize.set(2048,2048);ms.shadow.bias=-6e-4;ms.shadow.normalBias=.03;Object.assign(ms.shadow.camera,{left:-32,right:32,top:26,bottom:-14,near:10,far:130});Eh.position.set(12,14,-90);Be.add(kp,ms,Eh);var ph={s:{value:0},sun:{value:oi(0,0,-1)}},Vp=new _t(new on(900,32,24),new zi({side:Jn,depthWrite:!1,uniforms:ph,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float s;uniform vec3 sun;
 void main(){vec3 n=normalize(d);float h=max(n.y,0.);
 vec3 top=mix(vec3(.36,.30,.66),vec3(.10,.42,.86),s),mid=mix(vec3(.93,.50,.60),vec3(.42,.74,.96),s),low=mix(vec3(1.,.74,.46),vec3(.86,.95,.97),s);
 vec3 c=mix(low,mid,smoothstep(0.,.16,h));c=mix(c,top,smoothstep(.10,.46,h));
 float a=max(dot(n,normalize(sun)),0.);c+=vec3(1.,.55,.22)*pow(a,38.)*.55*s;c+=vec3(1.,.8,.5)*pow(a,260.)*.5*s;
 gl_FragColor=vec4(c,1.);}`}));Vp.renderOrder=-2;Be.add(Vp);var Gc=new _t(new Fi(23,64),new ee({color:"#fff3b0"}));Gc.position.set(-62,40,-420);Be.add(Gc);var Wp=wn(Be);{let n=new Pe({color:"#ffffff",flatShading:!0,emissive:"#9fc4e6",emissiveIntensity:.4});for(let[t,e,i,s]of[[-95,62,-300,1.5],[80,84,-330,1.9],[-30,104,-360,1.3],[170,52,-320,1.6],[-190,80,-330,1.9]]){let r=wn(Wp,t,e,i,0,s);for(let[o,a,c]of[[-13,0,6],[-4,3,9],[7,1.5,7.5],[15,-.5,5]]){let l=new _t(new Oi(c,1),n);l.position.set(o,a,0),l.scale.y=.62,r.add(l)}}}var Wc=new _t(new _e(420,120),new Pe({color:"#dfe8ec"}));Wc.rotation.x=-Bn/2;Wc.position.z=26;Wc.receiveShadow=!0;Be.add(Wc);var Xp=new ee({color:"#4aa5dc"}),vh=new _t(new _e(2400,900),Xp);vh.rotation.x=-Bn/2;vh.position.set(0,-1,-484);Be.add(vh);var Mh=(n,t,e)=>{let i=new _t(new _e(420,t),new Pe({color:e}));i.rotation.x=-Bn/2,i.position.set(0,.03,n),i.receiveShadow=!0,Be.add(i)};Mh(56,63,"#a9dc86");Mh(7.4,7.6,"#c6ecE6");Mh(18.6,8.4,"#5b6b86");for(let n=-120;n<120;n+=6)Ze(3,.04,.3,"#ffffff",n,.04,18.6,Be);for(let n of[3.7,11.1])Ze(420,.05,.28,"#ffd034",0,.04,n,Be);for(let n of[14.2,23])Ze(420,.05,.22,"#ffffff",0,.04,n,Be);Ze(420,1.4,.8,"#b9c8d2",0,-1.2,-34,Be);{let n=(t,e,i,s)=>{let r=wn(Be,t,-1,e,0,i);for(let[o,a,c]of[[0,19,20],[17,12,15],[-18,10,14]]){let l=new _t(new Oi(1,2),new Pe({color:s,flatShading:!0}));l.scale.set(c*1.15,a,c*.8),l.position.set(o,0,0),l.rotation.y=o,r.add(l)}};n(-95,-235,1.5,"#5fae8c"),n(120,-250,1.7,"#58a58f"),n(-190,-250,1.8,"#74b7a2"),n(215,-240,1.6,"#74b7a2"),n(20,-290,1.9,"#86c2b4")}var qp=(n,t,e=0,i=Be)=>{let s=wn(i),r=wn(s);r.add(n),r.rotation.y=e,r.updateWorldMatrix(!0,!0);let o=new Ui().setFromObject(r),a=o.getSize(oi()),c=t/Math.max(a.x,a.z);return r.scale.setScalar(c),r.position.y=-o.min.y*c,s.userData.len=t,s},yr=17,na=7,_r=2,ho=1.5,bh=-(yr-1)*_r/2,Xc=1.55,Th=0,lo=Xc+na*ho,bM=.96,uo=wn(Be,0,0,-8,0,bM);Ze(yr*_r+1.4,.35,4.4,"#f4f8fa",0,0,.6,uo);for(let n=0;n<=na;n++)for(let t of[-.75])Ze(yr*_r-3.9,.07,.07,"#ffffff",0,Xc+n*ho-ho/2-.06,Th+t,uo);for(let n=1;n<yr;n++)if(n%4<2)for(let t of[-.8,.8])Ze(.12,na*ho+.3,.12,"#2f6fb8",bh+(n-.5)*_r,Xc-ho/2-.3,Th+t,uo);var TM={0:["111","101","101","101","101","101","111"],1:["010","110","010","010","010","010","111"],2:["111","001","001","111","100","100","111"],3:["111","001","001","111","001","001","111"],4:["101","101","101","111","001","001","001"],5:["111","100","100","111","001","001","111"],6:["111","100","100","111","101","101","111"],7:["111","001","001","001","001","001","001"],8:["111","101","101","111","101","101","111"],9:["111","101","101","111","001","001","111"]},Cp=(n,t,e,i)=>{let s=n-1,r=Math.floor(s/4);return s>=0&&s%4<3&&r<4&&TM[e[r]][6-t][s%4]==="1"?i[r]:null},wh=(()=>{let n=document.createElement("canvas");n.width=256,n.height=192;let t=n.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,256,192),t.fillStyle="#0000000d",t.fillRect(0,0,256,10),t.fillRect(0,182,256,10),t.fillStyle="#00000017",t.fillRect(106,0,44,192),t.fillStyle="#ffffffd0",t.fillRect(176,112,60,50),t.fillStyle="#00000055";for(let i=0;i<9;i++)t.fillRect(183+i*5.4,120,i%3?2:3.4,22);t.fillRect(183,148,40,4);let e=new Is(n);return e.colorSpace=rn,e})(),wM=yr*na,Gs=new Ls(new ye(1.74,1.26,1.5),new ee({map:wh}),wM);Gs.castShadow=!0;Gs.frustumCulled=!1;uo.add(Gs);var Yp=[],Pp=new Ge,Lp=new $t;for(let n=0;n<yr;n++)for(let t=0;t<na;t++)Yp.push({c:n,r:t,a:Cp(n,t,Xn.from,Xn.oldC),b:Cp(n,t,Xn.to,Xn.newC),x:bh+n*_r,y:Xc+t*ho});var SM=4,Zp=4*_r,RM=Array.from({length:SM},(n,t)=>{let e=wn(uo,0,0,2.1);Ze(2,.7,1.1,"#24324f",0,.1,0,e);for(let o of[-1,1])Ze(.2,lo-.4,.3,"#ffffff",o*.9,.6,0,e);Ze(2,.4,.5,"#ff6b4a",0,lo-.3,0,e);let i=wn(e);Ze(1.7,.2,1.1,"#ff6b4a",0,-.72,0,i);let s=new _t(Gs.geometry,new Pe({map:wh,color:"#ffd034"}));s.scale.set(.88,.95,.8),i.add(s);let r=Ze(.3,.3,.3,"#7dffea",0,lo+.1,0,e);return{g:e,k:i,m:s,l:r,x0:bh+t*Zp}});Ze(yr*_r+1,.12,.3,"#8fa3b5",0,.35,2.1,uo);var AM=n=>Math.min(1,Math.max(0,(n-Xn.start)/(Xn.load-Xn.start)));function CM(n){let t=AM(n),e=vi(t)*.5+t*.5;RM.forEach((s,r)=>{let o=s.x0+e*Zp;s.g.position.x=o,s.k.position.y=t>0&&t<1?Mi(2,lo-2,.5+.5*Math.sin(n*7+r*2)):Mi(2,lo-2,.5+.5*Math.sin(n*.9+r*1.7)),s.m.material.color.set(r%2?"#ffffff":"#5cc8f0")});let i=n-Xn.load;Yp.forEach((s,r)=>{let o=s.c%4/4,a=e>=o&&t>0,c=a?t<1?(e-o)*(Xn.load-Xn.start):9:-1,l=(a?s.b:s.a)?1:0,f=Th;if(a&&c<.45&&(l*=.35+.65*vi(c/.3),f+=1.1*Math.sin(Math.min(1,c/.45)*Bn)),i>0&&i<2.4){let h=1-Math.abs(i*16-s.c-s.r*.5)/2.2;h>0&&(f+=h*.9)}Pp.makeScale(l,l,l).setPosition(s.x,s.y,f),Gs.setMatrixAt(r,Pp),Lp.set((a?s.b:s.a)||"#fff"),Gs.setColorAt(r,Lp)}),Gs.instanceMatrix.needsUpdate=!0,Gs.instanceColor.needsUpdate=!0}var kc=(n,t,e=1,i=0)=>{let s=new _t(new ye(1.5*e,1.1*e,1.3*e),new Pe({map:wh,color:t}));return s.position.y=i,s.castShadow=!0,n.add(s),s},PM=Array.from({length:10},(n,t)=>{let e=wn(Be);Ze(2.3,.55,1.7,"#ffffff",0,.28,0,e),Ze(2.36,.16,1.76,"#12a89d",0,.42,0,e);for(let i of[-.7,.7])for(let s of[-.7,.7])gr(.27,.27,.2,"#24324f",i,.02,s,e,12);return Ze(.1,.16,1,"#7dffea",1.17,.56,0,e),kc(e,["#ffd034","#ff8a5c","#ffffff","#5cc8f0","#e9a7ff"][t%5],1,1.42),t%3===0&&kc(e,"#ffd9a0",.7,2.35),e}),Ip=[["#e2484d","#f4f8fa"],["#2f9e9a","#ef7a32"],["#ef7a32","#2f9e9a"],["#2f6fb8","#f2c04b"]].map(([n,t])=>qp(Gp(Vf,"vehicle.truck",{color:n,boxColor:t}),9.5)),mh=wn(Be);mh.add(sh({tail:"#ff6b4a"}));var Dp=[0,1,2,3].map(n=>{let t=wn(Be,0,0,0,0,1.25);return t.add(Ac(["#ffffff","#ffd034","#12a89d","#ffffff"][n])),kc(t,["#ff8a5c","#ffffff","#ffd034","#5cc8f0"][n],.62,-.62),t.traverse(e=>{e.castShadow=!1}),t}),Sb=[-1,1].map(n=>{let t=Ap({auto:!1,color:n<0?"#2f5fb3":"#e2562f"});return t.scale.setScalar(1.15),t.position.set(n*31,0,-28),t.rotation.y=Bn,Be.add(t),t}),Hp=qp(Gp(Vf,"ship.container",{kind:"초대형"}),40,0),Jp=(n,t,e,i=Be)=>{let s=wn(i,n,0,t,0,e);gr(.18,.24,1.4,"#8b5a3c",0,0,0,s,8);for(let[r,o]of[[2.1,1.25],[3.1,.95]]){let a=new _t(new Oi(o,1),new Pe({color:r>3?"#6fcf72":"#4fb868",flatShading:!0}));a.position.y=r,a.castShadow=!0,s.add(a)}};for(let n of[-1,1])for(let t=0;t<6;t++)Jp(n*(22.5+t*4.5),-3-t*7%5,1.2+t%3*.2);Ze(420,.9,.25,"#ffd034",0,.35,26.4,Be);Ze(420,.9,.25,"#ffd034",0,.35,29.2,Be);Ze(420,.5,2.6,"#44587c",0,.5,27.8,Be);for(let n=-80;n<=80;n+=4)for(let t of[26.4,29.2])Ze(.3,.6,.3,"#e9a81c",n,0,t,Be);var LM=Array.from({length:22},(n,t)=>{let e=wn(Be);return kc(e,["#ff8a5c","#ffffff","#5cc8f0","#ffd034","#e9a7ff"][t%5],[1.15,.9,1.3][t%3],1+[.63,.5,.72][t%3]),e}),ia=wn(Be);for(let n of[-1,1])for(let t=0;t<9;t++)Jp(n*(8.6+t*5.2),34+t*5%3*1.6,1.05+t%3*.15,ia);{let n=new _t(new _e(420,4.6),new Pe({color:"#f1e6cf"}));n.rotation.x=-Bn/2,n.position.set(0,.06,42.6),n.receiveShadow=!0,ia.add(n)}var IM=[0,1,2,3].map(n=>{let t=wn(ia);Ze(1.7,1,1.1,"#ffffff",0,.35,0,t),Ze(1.72,.2,1.12,["#ff6b4a","#12a89d","#ffd034","#5cc8f0"][n],0,1.15,0,t),Ze(.06,.45,.8,"#24324f",.86,.65,0,t);for(let e of[-.2,.2])Ze(.05,.16,.16,"#7dffea",.9,.82,e,t);for(let e of[-.55,0,.55])for(let i of[-.55,.55])gr(.24,.24,.16,"#24324f",e,.1,i,t,12).rotation.x=Bn/2;return gr(.03,.03,1.1,"#8fa3b5",-.7,1.3,.4,t,6),Ze(.4,.26,.04,"#ff6b4a",-.5,2.15,.4,t),t});for(let n=0;n<70;n++){let t=n*7.31%1,e=n*13.7%90-45,i=31+n*5.3%30,s=new _t(new on(.2,8,6),new Pe({color:["#ffffff","#ffd034","#ff8fa8"][n%3],emissive:"#554444"}));s.position.set(e,.22,i),Math.abs(i-42.6)>2.8&&ia.add(s)}var Wn=wn(Be);gr(3.5,3.7,.5,"#ffffff",0,-.5,0,Wn,48);gr(3.56,3.56,.16,"#ffd034",0,-.3,0,Wn,48);gr(3.7,3.9,6,"#12a89d",0,-6.5,0,Wn,48);{let n=(t,e,i,s,r)=>{let o=wn(Wn,t,0,e,.4*Math.sign(t),i);Ze(1,.8,1,s,0,0,0,o),Ze(1.02,.82,.18,r,0,0,0,o),Ze(.18,.82,1.02,r,0,0,0,o);for(let a of[-1,1]){let c=new _t(new Je(.15,.05,8,16),new Pe({color:r}));c.position.set(a*.14,.93,0),c.rotation.y=.4*a,o.add(c)}};n(-2.55,-1,1.15,"#ff8a5c","#ffffff"),n(2.6,-1.1,1.25,"#5cc8f0","#ffd034"),n(2.35,.6,.75,"#ffffff","#ff5d73")}var ks=Gd();ks.scale.setScalar(2.55);Wn.add(ks);var qc=wn(ks.userData.up),ta=wn(qc),gh=["#ff5d73","#5cc8f0","#ffd034","#8fd66a"],$p=new Pe({color:gh[0]}),ch=new Pe({color:"#ffffff"});{let n=(t,e,i,s,r)=>{let o=new _t(new ye(t,e,i),s);return o.position.y=r,ta.add(o),o};n(.4,.32,.36,$p,.16),n(.41,.33,.07,ch,.165),n(.07,.33,.37,ch,.165);for(let t of[-1,1]){let e=new _t(new Je(.065,.022,8,16),ch);e.position.set(t*.06,.385,0),e.rotation.y=.4*t,ta.add(e)}}var ea=wn(qc,0,0,0,0,.3);ea.add(Ac("#ffffff"));var fo=new _t(new pe,new ee({color:"#ff5a5a",transparent:!0,opacity:.45,side:de,depthWrite:!1}));fo.geometry.setAttribute("position",new _n(new Float32Array(9),3));fo.frustumCulled=!1;qc.add(fo);var lh=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.fillStyle="#19b36b",t.beginPath(),t.arc(64,64,58,0,7),t.fill(),t.strokeStyle="#fff",t.lineWidth=14,t.lineCap=t.lineJoin="round",t.beginPath(),t.moveTo(37,66),t.lineTo(57,86),t.lineTo(92,46),t.stroke();let e=new Is(n);e.colorSpace=rn;let i=new Kr(new ir({map:e,depthWrite:!1}));return qc.add(i),i})();Wn.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!1)});var Kp=17,co=8.6,fh=3.2,oo=(n,t,e)=>new Dn().setFromEuler(new Ni(n,t,e)),hh=new Dn,pr=oi(),mr=oi(),Vn=oi(),Dc=oi(),Hc={scan:oo(0,0,0),palm:oo(-1.45,0,0),hold:oo(-1.2,0,0),v:oo(Bn,0,-.12).multiply(oo(0,Bn,0)),rest:oo(0,0,0)},Up=[oi(-.7,-1,-.5),oi(.7,-1,-.5)];function DM(n){let{up:t,head:e,eyes:i,reach:s,scanner:r,v:o,body:a}=ks.userData,c=n-Xn.load-.5,l=c<0?99:c%Kp,f=l<co?Math.min(1,l*3.2,(co-l)*2.2):0,h=l>.35&&l<2.7?Math.sin((l-.35)/2.35*Bn):0,d=l>2.9&&l<co-.3?Math.min(1,(l-2.9)*3,(co-.3-l)*3):0,u=vi(f),g=vi(d),y=n%fh/fh,p=y<.34&&u<.05,m=Math.sin(n*2)*.012;pr.set(-.4+Math.sin(n*2.6)*.02,.66+Math.sin(n*3.1)*.015,.62),mr.set(.5,.52+m,.58),pr.lerp(Dc.set(-.2,.42,.56),u),mr.lerp(Dc.set(.2,.42,.56),u),pr.lerp(Dc.set(-.76+Math.sin(n*5)*.015,1.32,.36),g),mr.lerp(Dc.set(.44,.48+Math.sin(n*3)*.02,.66),g),hh.copy(Hc.scan).slerp(Hc.hold,u).slerp(Hc.v,g),s(0,pr,Up[0],hh),s(1,mr,Up[1],hh.copy(Hc.palm)),r.scale.setScalar(Math.max(.001,1-u*1.4)),r.visible=u<.7,o.visible=g>.4,Vn.set(Mi(mr.x,0,u*(1-g)),mr.y+.075,mr.z+.09);let x=u>.02?0:vi((y-.5)/.34),_=u>.02?1:y>.86?vi((y-.86)/.12):1;u<=.02&&y>.86?ta.position.copy(Vn):ta.position.set(Vn.x+x*1.1,Vn.y+x*x*2.6,Vn.z-x*.4),ta.scale.setScalar(Math.max(.001,y>.86||u>.02?_*Mi(1,1.08,u):1-.75*vi((x-.55)/.45))),(y>.86||y<.05||u>.02)&&$p.color.set(u>.02?gh[0]:gh[Math.floor(n/fh+(y>.86?1:0))%4]);let E=u>.02?1:vi((y-.28)/.2),w=u>.02?Mi(1,1.12,Math.sin(n)*.5+.5):Vn.x+.75*(1-E)+x*1.1,M=u>.02?2.35+Math.sin(n*2)*.05:Vn.y+.56+(1-E)*1.7+x*x*2.6;if(ea.position.set(w,M,Vn.z-(1-E)*.3-x*.4),ea.scale.setScalar(u>.02?.3:Math.max(.001,.3*(y>.86||y<.2?0:1)*Math.min(1,E*4)*(1-vi((x-.7)/.3)))),ea.visible=u<=.02||!un&&!1,fo.visible=p&&Math.sin(n*22)>-.5,fo.visible){let b=fo.geometry.attributes.position,U=pr.y+.08;b.setXYZ(0,pr.x+.25,U,pr.z+.02),b.setXYZ(1,Vn.x-.2,Vn.y+.02,Vn.z+.12),b.setXYZ(2,Vn.x-.2,Vn.y+.32,Vn.z+.12),b.needsUpdate=!0}let A=y>.32&&y<.62&&u<.05?Math.min(1,(y-.32)*14):0;lh.visible=A>0,lh.position.set(Vn.x+.3,Vn.y+.42+A*.05,Vn.z+.2),lh.scale.setScalar(.24*A);let I=u>.05?0:.24+.1*Math.sin(n*.8);e.rotation.y+=(I*(Math.sin(n*.7)>-.2?1:-.3)-e.rotation.y)*.08,e.rotation.x=u>.05?0:.05,e.rotation.z=g*(.1+Math.sin(n*2.4)*.04),t.rotation.x=h*.6,t.rotation.y=(1-u)*Math.sin(n*1.1)*.04,a.position.y=g*Math.abs(Math.sin(n*3.4))*.05;let v=n%3.9;i.forEach(b=>b.scale.y=v<.13?.12:1)}var Yc=900,Qo=["#ff6b3d","#ffc83d","#ffffff","#53d6cf","#ff5d73","#8fe06a","#7fc4ff"].map(n=>new $t(n)),Vc=[],Uc=0,Vs=new Ls(new ye(.95,.6,.12),new ee,Yc);Vs.frustumCulled=!1;Be.add(Vs);var us=new Sn;us.scale.setScalar(0);us.updateMatrix();for(let n=0;n<Yc;n++)Vs.setMatrixAt(n,us.matrix),Vs.setColorAt(n,Qo[0]),Vc.push(null);function Qp(n,t=75,e=1){let i=Qo[Math.floor(Math.random()*Qo.length)],s=Qo[Math.floor(Math.random()*Qo.length)];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*2.39996,l=(r%3?10.5:6)*e;Vc[Uc]={p:n.clone(),v:oi(Math.cos(c)*a*l,o*l+1.5,Math.sin(c)*a*l*.6),a:0,l:1.7+Math.random()*.7,s:e,q:c},Vs.setColorAt(Uc,r%3?i:s),Uc=(Uc+1)%Yc}Vs.instanceColor.needsUpdate=!0}function HM(n){for(let t=0;t<Yc;t++){let e=Vc[t];e&&(e.a+=n,e.a>e.l?(Vc[t]=null,us.scale.setScalar(0)):(e.v.multiplyScalar(1-n*1.25),e.v.y-=n*3.4,e.p.addScaledVector(e.v,n),us.position.copy(e.p),us.rotation.set(e.q+e.a*3,e.q*2+e.a*2,0),us.scale.setScalar(e.s*Math.min(1,(1-e.a/e.l)*1.8))),us.updateMatrix(),Vs.setMatrixAt(t,us.matrix))}Vs.instanceMatrix.needsUpdate=!0}function jp(n,t){let e=jo*t;je.position.set(Math.sin(n)*e,un?13:12.5,Math.cos(n)*e),je.lookAt(0,un?9.4:Mi(1,-.4,Math.min(1,je.aspect/.46))-((Kn.clientHeight||innerHeight)<720?1.6:0),0)}var Np=document.querySelector(".sky"),t0=()=>Np.offsetTop+Np.offsetHeight*(un?1:.6),e0=document.querySelector(".sign"),ds=document.getElementById("say"),jo=95,un=!1,Nc=0,Zc=0;function Jc(){let n=Kn.clientWidth||innerWidth,t=Kn.clientHeight||innerHeight;ps.setSize(n,t,!1),je.aspect=n/t,un=n/t>1,je.fov=un?36:50;let e=Math.tan(je.fov*Bn/360)*je.aspect;jo=Math.max(21/e,un?62:70)+4,je.updateProjectionMatrix(),ds.classList.toggle("side",un),ds.style.left="",ds.style.top=un?"":t0()+Math.min(18,t*.02)+"px",jp(0,1),je.updateMatrixWorld();let i=e0.getBoundingClientRect().top,s=i-t*(un?.045:.04),r=un?31:36,o=(u,g)=>(1-oi(0,u,g).project(je).y)/2*t,a=o(.6,2.4),c=r,l=0,f=1;for(;c>14;c-=1){let u=jo-c,g=o(0,u);if(f=g-o(1,u),l=(g-s)/f,l>1.1)break}let h=oi(1,l+4,jo-c).project(je).x*n/2,d=c/r*(un?.7*Math.min(1,je.aspect/1.7):1);Wn.scale.setScalar(d),ks.scale.setScalar(un?2.55:Math.max(1.55,Math.min(3.3,(s-a)/f/3.95/d,(n/2-6)/h/2.35/d))),Wn.userData.at=[un?-10.4*Math.min(1.25,je.aspect/1.6)*c/r:.35*d,l,jo-c]}addEventListener("resize",Jc);Jc();document.fonts?.ready.then(Jc);var zp=Kn.clientWidth,Fp=Kn.clientHeight;function UM(){let n=Kn.clientWidth,t=Kn.clientHeight;n&&t&&(n!==zp||t!==Fp)&&(zp=n,Fp=t,Jc())}var Yi=null;Kn.addEventListener("pointerdown",n=>{Yi={x:n.clientX,y:n.clientY,yaw:Zc,m:!1},Kn.setPointerCapture(n.pointerId)});Kn.addEventListener("pointermove",n=>{if(!Yi)return;let t=n.clientX-Yi.x;Math.abs(t)>6&&(Yi.m=!0),Yi.m&&(Zc=Math.max(-.5,Math.min(.5,Yi.yaw-t/innerWidth*1.1)))});var zc=new Ec;Kn.addEventListener("pointerup",n=>{if(Yi&&!Yi.m){zc.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},je);let t=zc.ray.direction,e=(-24-zc.ray.origin.z)/t.z,i=zc.ray.origin.clone().addScaledVector(t,e);i.y=Math.max(i.y,17),Qp(i,80)}Yi=null,Zc*=.999});Kn.addEventListener("pointercancel",()=>Yi=null);var Bs,Oc=0;function NM(){Oc=.9;try{Bs??=new(window.AudioContext||webkitAudioContext),Bs.resume();let n=Bs.currentTime,t=Bs.createGain(),e=Bs.createBiquadFilter();e.type="lowpass",e.frequency.value=1500,t.gain.value=0,t.connect(e).connect(Bs.destination);for(let[i,s]of[[0,.22],[.34,.85]])t.gain.setValueAtTime(0,n+i),t.gain.linearRampToValueAtTime(.2,n+i+.02),t.gain.setValueAtTime(.2,n+s-.05),t.gain.linearRampToValueAtTime(0,n+s);for(let i of[311,392,494]){let s=Bs.createOscillator();s.type="sawtooth",s.frequency.value=i;let r=Bs.createGain();r.gain.value=.3,s.connect(r).connect(t),s.start(n),s.stop(n+1)}}catch{}}document.getElementById("horn").onclick=NM;var yh=0,uh=0,_h=0,Bc=!1;function n0(n=0){yh=n,Bc=!1,_h=0,document.body.classList.remove("done")}document.getElementById("again").onclick=()=>n0(0);var zM=new xc,ao=(n,t)=>(n%t+t)%t-t/2,FM=new $t("#7a6ba6"),OM=new $t("#4aa5dc"),BM=new $t("#ffc09a"),GM=new $t("#fff6e6");function dh(n){UM(),yh+=n;let t=yh,e=vi((t-Xn.start)/(Xn.load-Xn.start+.6));ph.s.value=e,Gc.position.y=Mi(6,96,e),ph.sun.value.copy(Gc.position).sub(je.position),kp.intensity=Mi(2.1,2.2,e),ms.intensity=Mi(1.7,2.2,e),ms.color.copy(BM).lerp(GM,e),Eh.intensity=Mi(1.6,.6,e),Xp.color.copy(FM).lerp(OM,e),CM(t),DM(t),PM.forEach((u,g)=>{let y=g%2?-1:1;u.position.set(ao(t*(y>0?3.6:3)*y+Math.floor(g/2)*15,75),.02,y>0?5.6:9.2),u.rotation.y=y>0?0:Bn}),ia.visible=!un,IM.forEach((u,g)=>{let y=g%2?-1:1;u.position.set(ao(t*2.1*y+Math.floor(g/2)*17+g*4,34),.06,y>0?43.6:41.6),u.rotation.y=y>0?0:Bn}),LM.forEach((u,g)=>u.position.set(ao(t*2.6+g*4,88),0,27.8)),Ip.forEach((u,g)=>{let y=g%2?-1:1;u.position.set(ao(t*(y>0?6:5)*y+Math.floor(g/2)*48+(y>0?40:52),96),.05+(Oc>0?Math.abs(Math.sin(t*30))*.12:0),y>0?20.8:16.4),u.rotation.y=y>0?Bn/2:-Bn/2}),Oc>0&&(Oc-=n);{let u=ao(t*13+70,260);mh.position.set(u,Mi(40,52,(u+130)/260),-95),mh.rotation.set(-.1,Bn/2,0,"YXZ")}Dp.forEach((u,g)=>{let y=t*.4+g*Bn/2;u.position.set(Math.cos(y)*(13+g%2*3),lo+7+g*1.3+Math.sin(t*1.7+g)*.5,5+Math.sin(y)*5),u.rotation.y=-y}),Hp.position.set(ao(t*1.1+60,190),0,-62),Wp.position.x=t*.6%40,!Bc&&t>Xn.load+.05&&(Bc=!0,document.body.classList.add("done"),uh=t),Bc&&t>uh&&!xh&&(Qp(oi(Mi(-17,17,Math.random()),Mi(24,un?28:38,Math.random()),-14),70,un?.85:1.1),_h++,uh=t+(_h<7?.42:3.4)),HM(n),Ip.forEach(u=>qo(u,t,n)),Dp.forEach(u=>qo(u,t,n)),qo(ea,t,n),qo(Hp,t,n),Nc+=(Zc+Math.sin(t*.22)*.05-Nc)*Math.min(1,n*4);let i=.985+.015*vi(t/4);jp(Nc,i);let[s,r,o]=Wn.userData.at,a=Nc*.93,c=Math.cos(a),l=Math.sin(a);Wn.position.set(s*c+o*l,r,o*c-s*l),Wn.rotation.y=a+(un?.18:0);let f=t-Xn.load-.5,h=f<0?99:f%Kp,d=vi(h/1.1)*(1-vi((h-co)/1.6));ds.classList.toggle("on",h>.6&&h<co+.1),ks.rotation.x=un?0:-.85*(1-d)*Math.atan2(je.position.y-r-1.7*Wn.scale.x*ks.scale.x,Math.hypot(je.position.x-Wn.position.x,je.position.z-Wn.position.z)),d>0&&kM(d,a,l,c,r)}var Fc=oi(),Op=oi(),Bp=oi();function kM(n,t,e,i,s){let r=Kn.clientWidth,o=Kn.clientHeight,a=Wn.scale.x*ks.scale.x,c=3.42,l=un?t0()+o*.07:ds.offsetTop+ds.offsetHeight+30,f=e0.getBoundingClientRect().top-4,h=Math.min((f-l)/(un?3.15:3.55),r/3.1),d=h/a,u=o/(2*Math.tan(je.fov*Bn/360)*d),g=l+(c-2.2)*h,y=s+2.2*a+(g-o/2)/d,p=un?r*.2/d:0,m=Wn.position.x+i*p,x=Wn.position.z-e*p;un&&(ds.style.left=r*.3+h*1.28+"px",ds.style.top=l+(c-2.3)*h-ds.offsetHeight*.58+"px"),je.getWorldDirection(Fc),Fc.multiplyScalar(u).add(je.position),Op.set(m,y,x),Bp.set(m+e*u,y,x+i*u),je.position.lerp(Bp,n),Fc.lerp(Op,n),je.lookAt(Fc)}n0(xh?Xn.load+3:0);xh?(dh(.001),dh(2.4),ps.render(Be,je),addEventListener("resize",()=>ps.render(Be,je)),document.getElementById("again").hidden=!0,Kn.style.pointerEvents="none"):ps.setAnimationLoop(()=>{dh(Math.min(zM.getDelta(),.05)),ps.render(Be,je)});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
