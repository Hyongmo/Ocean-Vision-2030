var c0=0,Ih=1,l0=2;var yd=1,Pf=2,rs=3,Hs=0,ei=1,de=2;var Ps=0,Jr=1,Dh=2,Hh=3,Uh=4,f0=5,sr=100,h0=101,u0=102,Nh=103,zh=104,d0=200,p0=201,m0=202,g0=203,Bl=204,Gl=205,y0=206,_0=207,x0=208,E0=209,v0=210,M0=211,b0=212,T0=213,w0=214,S0=0,R0=1,A0=2,Wa=3,C0=4,P0=5,L0=6,I0=7,wc=0,D0=1,H0=2,Ls=0,U0=1,N0=2,z0=3,F0=4,O0=5,B0=6;var _d=300,jr=301,to=302,kl=303,Vl=304,Sc=306,Uo=1e3,Oi=1001,Wl=1002,ai=1003,Fh=1004;var sl=1005;var Li=1006,G0=1007;var No=1008;var Is=1009,k0=1010,V0=1011,Lf=1012,xd=1013,Rs=1014,As=1015,zo=1016,Ed=1017,vd=1018,or=1020,W0=1021,Bi=1023,X0=1024,q0=1025,ar=1026,eo=1027,Y0=1028,Md=1029,Z0=1030,bd=1031,Td=1033,rl=33776,ol=33777,al=33778,cl=33779,Oh=35840,Bh=35841,Gh=35842,kh=35843,wd=36196,Vh=37492,Wh=37496,Xh=37808,qh=37809,Yh=37810,Zh=37811,Jh=37812,$h=37813,Kh=37814,Qh=37815,jh=37816,tu=37817,eu=37818,nu=37819,iu=37820,su=37821,ll=36492,ru=36494,ou=36495,J0=36283,au=36284,cu=36285,lu=36286;var Xa=2300,qa=2301,fl=2302,fu=2400,hu=2401,uu=2402;var Sd=3e3,cr=3001,$0=3200,K0=3201,If=0,Q0=1,Ii="",cn="srgb",cs="srgb-linear",Df="display-p3",Rc="display-p3-linear",Ya="linear",rn="srgb",Za="rec709",Ja="p3";var wr=7680;var du=519,j0=512,tm=513,em=514,Rd=515,nm=516,im=517,sm=518,rm=519,Xl=35044;var pu="300 es",ql=1035,as=2e3,$a=2001,Us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,$r=Math.PI/180,Fo=180/Math.PI;function Ji(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[e&63|128]+jn[e>>8&255]+"-"+jn[e>>16&255]+jn[e>>24&255]+jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]).toLowerCase()}function Nn(n,t,e){return Math.max(t,Math.min(e,n))}function Hf(n,t){return(n%t+t)%t}function om(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function am(n,t,e){return n!==t?(e-n)/(t-n):0}function Po(n,t,e){return(1-e)*n+e*t}function cm(n,t,e,i){return Po(n,t,1-Math.exp(-e*i))}function lm(n,t=1){return t-Math.abs(Hf(n,t*2)-t)}function fm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function hm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function um(n,t){return n+Math.floor(Math.random()*(t-n+1))}function dm(n,t){return n+Math.random()*(t-n)}function pm(n){return n*(.5-Math.random())}function mm(n){n!==void 0&&(mu=n);let t=mu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gm(n){return n*$r}function ym(n){return n*Fo}function Yl(n){return(n&n-1)===0&&n!==0}function _m(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ka(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),f=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*f,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*f,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*f,a*l);break;case"XZX":n.set(a*f,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*f,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ze(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ad={DEG2RAD:$r,RAD2DEG:Fo,generateUUID:Ji,clamp:Nn,euclideanModulo:Hf,mapLinear:om,inverseLerp:am,lerp:Po,damp:cm,pingpong:lm,smoothstep:fm,smootherstep:hm,randInt:um,randFloat:dm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:ym,isPowerOfTwo:Yl,ceilPowerOfTwo:_m,floorPowerOfTwo:Ka,setQuaternionFromProperEuler:xm,normalize:Ze,denormalize:Zi},ht=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],d=i[2],u=i[5],g=i[8],y=s[0],p=s[3],m=s[6],x=s[1],_=s[4],E=s[7],w=s[2],M=s[5],C=s[8];return r[0]=o*y+a*x+c*w,r[3]=o*p+a*_+c*M,r[6]=o*m+a*E+c*C,r[1]=l*y+f*x+h*w,r[4]=l*p+f*_+h*M,r[7]=l*m+f*E+h*C,r[2]=d*y+u*x+g*w,r[5]=d*p+u*_+g*M,r[8]=d*m+u*E+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,d=a*c-f*r,u=l*r-o*c,g=e*h+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=h*y,t[1]=(s*l-f*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(f*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*c-l*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hl.makeScale(t,e)),this}rotate(t){return this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hl=new Pe;function Cd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Em(){let n=Oo("canvas");return n.style.display="block",n}var gu={};function Lo(n){n in gu||(gu[n]=!0,console.warn(n))}var yu=new Pe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_u=new Pe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fa={[cs]:{transfer:Ya,primaries:Za,toReference:n=>n,fromReference:n=>n},[cn]:{transfer:rn,primaries:Za,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Rc]:{transfer:Ya,primaries:Ja,toReference:n=>n.applyMatrix3(_u),fromReference:n=>n.applyMatrix3(yu)},[Df]:{transfer:rn,primaries:Ja,toReference:n=>n.convertSRGBToLinear().applyMatrix3(_u),fromReference:n=>n.applyMatrix3(yu).convertLinearToSRGB()}},vm=new Set([cs,Rc]),Je={enabled:!0,_workingColorSpace:cs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!vm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=fa[t].toReference,s=fa[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return fa[n].primaries},getTransfer:function(n){return n===Ii?Ya:fa[n].transfer}};function Kr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ul(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sr,Qa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Sr===void 0&&(Sr=Oo("canvas")),Sr.width=t.width,Sr.height=t.height;let i=Sr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Sr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Kr(e[i]/255)*255):e[i]=Kr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mm=0,ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Ji(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dl(s[o].image)):r.push(dl(s[o]))}else r=dl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bm=0,Ti=class n extends Us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Oi,s=Oi,r=Li,o=No,a=Bi,c=Is,l=n.DEFAULT_ANISOTROPY,f=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Ji(),this.name="",this.source=new ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===cr?cn:Ii),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_d)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Uo:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Uo:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===cn?cr:Sd}set encoding(t){Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===cr?cn:Ii}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=_d;Ti.DEFAULT_ANISOTROPY=1;var zn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],d=c[1],u=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,E=(u+1)/2,w=(m+1)/2,M=(f+d)/4,C=(h+y)/4,L=(g+p)/4;return _>E&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=C/i):E>w?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=M/s,r=L/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=C/r,s=L/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(h-y)*(h-y)+(d-f)*(d-f));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-y)/x,this.z=(d-f)/x,this.w=Math.acos((l+u+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends Us{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new zn(0,0,t,e),this.scissorTest=!1,this.viewport=new zn(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Lo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===cr?cn:Ii),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ti(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ls=class extends Zl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},tc=class extends Ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jl=class extends Ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=y;return}if(h!==y||c!==d||l!==u||f!==g){let p=1-a,m=c*d+l*u+f*g+h*y,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),M=Math.atan2(w,m*x);p=Math.sin(p*M)/w,a=Math.sin(a*M)/w}let E=a*x;if(c=c*p+d*E,l=l*p+u*E,f=f*p+g*E,h=h*p+y*E,p===1-a){let w=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=w,l*=w,f*=w,h*=w}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+f*h+c*u-l*d,t[e+1]=c*g+f*d+l*h-a*u,t[e+2]=l*g+f*u+a*d-c*h,t[e+3]=f*g-a*h-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),d=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*f*h+l*u*g,this._y=l*u*h-d*f*g,this._z=l*f*g+d*u*h,this._w=l*f*h-d*u*g;break;case"YXZ":this._x=d*f*h+l*u*g,this._y=l*u*h-d*f*g,this._z=l*f*g-d*u*h,this._w=l*f*h+d*u*g;break;case"ZXY":this._x=d*f*h-l*u*g,this._y=l*u*h+d*f*g,this._z=l*f*g+d*u*h,this._w=l*f*h-d*u*g;break;case"ZYX":this._x=d*f*h-l*u*g,this._y=l*u*h+d*f*g,this._z=l*f*g-d*u*h,this._w=l*f*h+d*u*g;break;case"YZX":this._x=d*f*h+l*u*g,this._y=l*u*h+d*f*g,this._z=l*f*g-d*u*h,this._w=l*f*h-d*u*g;break;case"XZY":this._x=d*f*h-l*u*g,this._y=l*u*h-d*f*g,this._z=l*f*g+d*u*h,this._w=l*f*h+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],d=i+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>h){let u=2*Math.sqrt(1+i-a-h);this._w=(f-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-i-h);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+h-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,d=Math.sin(e*f)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new S,xu=new Fn,Gi=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),ua.subVectors(this.max,vo),Rr.subVectors(t.a,vo),Ar.subVectors(t.b,vo),Cr.subVectors(t.c,vo),Ms.subVectors(Ar,Rr),bs.subVectors(Cr,Ar),js.subVectors(Rr,Cr);let e=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-js.z,js.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,js.z,0,-js.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-js.y,js.x,0];return!ml(e,Rr,Ar,Cr,ua)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,Rr,Ar,Cr,ua))?!1:(da.crossVectors(Ms,bs),e=[da.x,da.y,da.z],ml(e,Rr,Ar,Cr,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ts=[new S,new S,new S,new S,new S,new S,new S,new S],Ni=new S,ha=new Gi,Rr=new S,Ar=new S,Cr=new S,Ms=new S,bs=new S,js=new S,vo=new S,ua=new S,da=new S,tr=new S;function ml(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){tr.fromArray(n,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),c=t.dot(tr),l=e.dot(tr),f=i.dot(tr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Tm=new Gi,Mo=new S,gl=new S,Ns=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Mo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(gl)),this.expandByPoint(Mo.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},es=new S,yl=new S,pa=new S,Ts=new S,_l=new S,ma=new S,xl=new S,Bo=class{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yl.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(yl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pa),a=Ts.dot(this.direction),c=-Ts.dot(pa),l=Ts.lengthSq(),f=Math.abs(1-o*o),h,d,u,g;if(f>0)if(h=o*c-a,d=o*a-c,g=r*f,h>=0)if(d>=-g)if(d<=g){let y=1/f;h*=y,d*=y,u=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(yl).addScaledVector(pa,d),u}intersectSphere(t,e){es.subVectors(t.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,i,s,r){_l.subVectors(e,t),ma.subVectors(i,t),xl.crossVectors(_l,ma);let o=this.direction.dot(xl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,t);let c=a*this.direction.dot(ma.crossVectors(Ts,ma));if(c<0)return null;let l=a*this.direction.dot(_l.cross(Ts));if(l<0||c+l>o)return null;let f=-a*Ts.dot(xl);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class n{constructor(t,e,i,s,r,o,a,c,l,f,h,d,u,g,y,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,d,u,g,y,p)}set(t,e,i,s,r,o,a,c,l,f,h,d,u,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=h,m[14]=d,m[3]=u,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),o=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*h,g=a*f,y=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=u+g*l,e[5]=d-y*l,e[9]=-a*c,e[2]=y-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*f,u=c*h,g=l*f,y=l*h;e[0]=d+y*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=u*a-g,e[6]=y+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*f,u=c*h,g=l*f,y=l*h;e[0]=d-y*a,e[4]=-o*h,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*f,e[9]=y-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*f,u=o*h,g=a*f,y=a*h;e[0]=c*f,e[4]=g*l-u,e[8]=d*l+y,e[1]=c*h,e[5]=y*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,g=a*c,y=a*l;e[0]=c*f,e[4]=y-d*h,e[8]=g*h+u,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=u*h+g,e[10]=d-y*h}else if(t.order==="XZY"){let d=o*c,u=o*l,g=a*c,y=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=d*h+y,e[5]=o*f,e[9]=u*h-g,e[2]=g*h-u,e[6]=a*f,e[10]=y*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wm,t,Sm)}lookAt(t,e,i){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),ws.crossVectors(i,Mi),ws.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),ws.crossVectors(i,Mi)),ws.normalize(),ga.crossVectors(Mi,ws),s[0]=ws.x,s[4]=ga.x,s[8]=Mi.x,s[1]=ws.y,s[5]=ga.y,s[9]=Mi.y,s[2]=ws.z,s[6]=ga.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],d=i[9],u=i[13],g=i[2],y=i[6],p=i[10],m=i[14],x=i[3],_=i[7],E=i[11],w=i[15],M=s[0],C=s[4],L=s[8],v=s[12],T=s[1],H=s[5],W=s[9],q=s[13],R=s[2],I=s[6],G=s[10],B=s[14],J=s[3],O=s[7],V=s[11],et=s[15];return r[0]=o*M+a*T+c*R+l*J,r[4]=o*C+a*H+c*I+l*O,r[8]=o*L+a*W+c*G+l*V,r[12]=o*v+a*q+c*B+l*et,r[1]=f*M+h*T+d*R+u*J,r[5]=f*C+h*H+d*I+u*O,r[9]=f*L+h*W+d*G+u*V,r[13]=f*v+h*q+d*B+u*et,r[2]=g*M+y*T+p*R+m*J,r[6]=g*C+y*H+p*I+m*O,r[10]=g*L+y*W+p*G+m*V,r[14]=g*v+y*q+p*B+m*et,r[3]=x*M+_*T+E*R+w*J,r[7]=x*C+_*H+E*I+w*O,r[11]=x*L+_*W+E*G+w*V,r[15]=x*v+_*q+E*B+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],d=t[10],u=t[14],g=t[3],y=t[7],p=t[11],m=t[15];return g*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*u-i*c*u)+y*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*f-r*c*f)+p*(+e*l*h-e*a*u-r*o*h+i*o*u+r*a*f-i*l*f)+m*(-s*a*f-e*c*h+e*a*d+s*o*h-i*o*d+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],d=t[10],u=t[11],g=t[12],y=t[13],p=t[14],m=t[15],x=h*p*l-y*d*l+y*c*u-a*p*u-h*c*m+a*d*m,_=g*d*l-f*p*l-g*c*u+o*p*u+f*c*m-o*d*m,E=f*y*l-g*h*l+g*a*u-o*y*u-f*a*m+o*h*m,w=g*h*c-f*y*c-g*a*d+o*y*d+f*a*p-o*h*p,M=e*x+i*_+s*E+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return t[0]=x*C,t[1]=(y*d*r-h*p*r-y*s*u+i*p*u+h*s*m-i*d*m)*C,t[2]=(a*p*r-y*c*r+y*s*l-i*p*l-a*s*m+i*c*m)*C,t[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*u-i*c*u)*C,t[4]=_*C,t[5]=(f*p*r-g*d*r+g*s*u-e*p*u-f*s*m+e*d*m)*C,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*C,t[7]=(o*d*r-f*c*r+f*s*l-e*d*l-o*s*u+e*c*u)*C,t[8]=E*C,t[9]=(g*h*r-f*y*r-g*i*u+e*y*u+f*i*m-e*h*m)*C,t[10]=(o*y*r-g*a*r+g*i*l-e*y*l-o*i*m+e*a*m)*C,t[11]=(f*a*r-o*h*r-f*i*l+e*h*l+o*i*u-e*a*u)*C,t[12]=w*C,t[13]=(f*y*s-g*h*s+g*i*d-e*y*d-f*i*p+e*h*p)*C,t[14]=(g*a*s-o*y*s-g*i*c+e*y*c+o*i*p-e*a*p)*C,t[15]=(o*h*s-f*a*s+f*i*c-e*h*c-o*i*d+e*a*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,d=r*l,u=r*f,g=r*h,y=o*f,p=o*h,m=a*h,x=c*l,_=c*f,E=c*h,w=i.x,M=i.y,C=i.z;return s[0]=(1-(y+m))*w,s[1]=(u+E)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(u-E)*M,s[5]=(1-(d+m))*M,s[6]=(p+x)*M,s[7]=0,s[8]=(g+_)*C,s[9]=(p-x)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zi.copy(this);let l=1/r,f=1/o,h=1/a;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=f,zi.elements[5]*=f,zi.elements[6]*=f,zi.elements[8]*=h,zi.elements[9]*=h,zi.elements[10]*=h,e.setFromRotationMatrix(zi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=as){let c=this.elements,l=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),u,g;if(a===as)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===$a)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=as){let c=this.elements,l=1/(e-t),f=1/(i-s),h=1/(o-r),d=(e+t)*l,u=(i+s)*f,g,y;if(a===as)g=(o+r)*h,y=-2*h;else if(a===$a)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Pr=new S,zi=new We,wm=new S(0,0,0),Sm=new S(1,1,1),ws=new S,ga=new S,Mi=new S,Eu=new We,vu=new Fn,ki=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Nn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vu.setFromEuler(this),this.setFromQuaternion(vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rm=0,Mu=new S,Lr=new Fn,ns=new We,ya=new S,bo=new S,Am=new S,Cm=new Fn,bu=new S(1,0,0),Tu=new S(0,1,0),wu=new S(0,0,1),Pm={type:"added"},Lm={type:"removed"},Ln=class n extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new S,e=new ki,i=new Fn,s=new S(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Pe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ya.copy(t):ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(bo,ya,this.up):ns.lookAt(ya,bo,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(ns),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Pm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lm)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,t,Am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,Cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ln.DEFAULT_UP=new S(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new S,is=new S,El=new S,ss=new S,Ir=new S,Dr=new S,Su=new S,vl=new S,Ml=new S,bl=new S,_a=!1,Cs=class n{constructor(t=new S,e=new S,i=new S){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),is.subVectors(i,e),El.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(is),c=Fi.dot(El),l=is.dot(is),f=is.dot(El),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(l*c-a*f)*d,g=(o*f-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getUV(t,e,i,s,r,o,a,c){return _a===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_a=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ss.x),c.addScaledVector(o,ss.y),c.addScaledVector(a,ss.z),c)}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),is.subVectors(t,e),Fi.cross(is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Fi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return _a===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_a=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,i),Dr.subVectors(r,i),vl.subVectors(t,i);let c=Ir.dot(vl),l=Dr.dot(vl);if(c<=0&&l<=0)return e.copy(i);Ml.subVectors(t,s);let f=Ir.dot(Ml),h=Dr.dot(Ml);if(f>=0&&h<=f)return e.copy(s);let d=c*h-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Ir,o);bl.subVectors(t,r);let u=Ir.dot(bl),g=Dr.dot(bl);if(g>=0&&u<=g)return e.copy(r);let y=u*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Dr,a);let p=f*g-u*h;if(p<=0&&h-f>=0&&u-g>=0)return Su.subVectors(r,s),a=(h-f)/(h-f+(u-g)),e.copy(s).addScaledVector(Su,a);let m=1/(p+y+d);return o=y*m,a=d*m,e.copy(i).addScaledVector(Ir,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Tl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Je.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Je.workingColorSpace){return this.r=t,this.g=e,this.b=i,Je.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Je.workingColorSpace){if(t=Hf(t,1),e=Nn(e,0,1),i=Nn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Tl(o,r,t+1/3),this.g=Tl(o,r,t),this.b=Tl(o,r,t-1/3)}return Je.toWorkingColorSpace(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=Pd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}copyLinearToSRGB(t){return this.r=ul(t.r),this.g=ul(t.g),this.b=ul(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Je.fromWorkingColorSpace(ti.copy(this),t),Math.round(Nn(ti.r*255,0,255))*65536+Math.round(Nn(ti.g*255,0,255))*256+Math.round(Nn(ti.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Je.workingColorSpace){Je.fromWorkingColorSpace(ti.copy(this),e);let i=ti.r,s=ti.g,r=ti.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=Je.workingColorSpace){return Je.fromWorkingColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=cn){Je.fromWorkingColorSpace(ti.copy(this),t);let e=ti.r,i=ti.g,s=ti.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(xa);let i=Po(Ss.h,xa.h,e),s=Po(Ss.s,xa.s,e),r=Po(Ss.l,xa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Qt;Qt.NAMES=Pd;var Im=0,$i=class extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Jr,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=Gl,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(i.blending=this.blending),this.side!==Hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Gl&&(i.blendDst=this.blendDst),this.blendEquation!==sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ee=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Sn=new S,Ea=new ht,Mn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=As,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ze(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}};var ec=class extends Mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var nc=class extends Mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends Mn{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Dm=0,Pi=new We,wl=new Ln,Hr=new S,bi=new Gi,To=new Gi,Un=new S,ge=class n extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?nc:ec)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new S,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(bi.min,To.min),bi.expandByPoint(Un),Un.addVectors(bi.max,To.max),bi.expandByPoint(Un)):(bi.expandByPoint(To.min),bi.expandByPoint(To.max))}bi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Un.fromBufferAttribute(a,l),c&&(Hr.fromBufferAttribute(t,l),Un.add(Hr)),s=Math.max(s,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],f=[];for(let T=0;T<a;T++)l[T]=new S,f[T]=new S;let h=new S,d=new S,u=new S,g=new ht,y=new ht,p=new ht,m=new S,x=new S;function _(T,H,W){h.fromArray(s,T*3),d.fromArray(s,H*3),u.fromArray(s,W*3),g.fromArray(o,T*2),y.fromArray(o,H*2),p.fromArray(o,W*2),d.sub(h),u.sub(h),y.sub(g),p.sub(g);let q=1/(y.x*p.y-p.x*y.y);isFinite(q)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(u,-y.y).multiplyScalar(q),x.copy(u).multiplyScalar(y.x).addScaledVector(d,-p.x).multiplyScalar(q),l[T].add(m),l[H].add(m),l[W].add(m),f[T].add(x),f[H].add(x),f[W].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let T=0,H=E.length;T<H;++T){let W=E[T],q=W.start,R=W.count;for(let I=q,G=q+R;I<G;I+=3)_(i[I+0],i[I+1],i[I+2])}let w=new S,M=new S,C=new S,L=new S;function v(T){C.fromArray(r,T*3),L.copy(C);let H=l[T];w.copy(H),w.sub(C.multiplyScalar(C.dot(H))).normalize(),M.crossVectors(L,H);let q=M.dot(f[T])<0?-1:1;c[T*4]=w.x,c[T*4+1]=w.y,c[T*4+2]=w.z,c[T*4+3]=q}for(let T=0,H=E.length;T<H;++T){let W=E[T],q=W.start,R=W.count;for(let I=q,G=q+R;I<G;I+=3)v(i[I+0]),v(i[I+1]),v(i[I+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new S,r=new S,o=new S,a=new S,c=new S,l=new S,f=new S,h=new S;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,p),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,d=new l.constructor(c.length*f),u=0,g=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?u=c[y]*a.data.stride+a.offset:u=c[y]*f;for(let m=0;m<f;m++)d[g++]=l[u++]}return new Mn(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let d=l[f],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];f.push(u.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new We,er=new Bo,va=new Ns,Au=new S,Ur=new S,Nr=new S,zr=new S,Sl=new S,Ma=new S,ba=new ht,Ta=new ht,wa=new ht,Cu=new S,Pu=new S,Lu=new S,Sa=new S,Ra=new S,gt=class extends Ln{constructor(t=new ge,e=new ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(Sl.fromBufferAttribute(h,t),o?Ma.addScaledVector(Sl,f):Ma.addScaledVector(Sl.sub(e),f))}e.add(Ma)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(va.containsPoint(er.origin)===!1&&(er.intersectSphere(va,Au)===null||er.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(Ru.copy(r).invert(),er.copy(t.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),_=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let E=x,w=_;E<w;E+=3){let M=a.getX(E),C=a.getX(E+1),L=a.getX(E+2);s=Aa(this,m,t,i,l,f,h,M,C,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let x=a.getX(p),_=a.getX(p+1),E=a.getX(p+2);s=Aa(this,o,t,i,l,f,h,x,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),_=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let E=x,w=_;E<w;E+=3){let M=E,C=E+1,L=E+2;s=Aa(this,m,t,i,l,f,h,M,C,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(c.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let x=p,_=p+1,E=p+2;s=Aa(this,o,t,i,l,f,h,x,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Hm(n,t,e,i,s,r,o,a){let c;if(t.side===ei?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Hs,a),c===null)return null;Ra.copy(a),Ra.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ra);return l<e.near||l>e.far?null:{distance:l,point:Ra.clone(),object:n}}function Aa(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ur),n.getVertexPosition(c,Nr),n.getVertexPosition(l,zr);let f=Hm(n,t,e,i,Ur,Nr,zr,Sa);if(f){s&&(ba.fromBufferAttribute(s,a),Ta.fromBufferAttribute(s,c),wa.fromBufferAttribute(s,l),f.uv=Cs.getInterpolation(Sa,Ur,Nr,zr,ba,Ta,wa,new ht)),r&&(ba.fromBufferAttribute(r,a),Ta.fromBufferAttribute(r,c),wa.fromBufferAttribute(r,l),f.uv1=Cs.getInterpolation(Sa,Ur,Nr,zr,ba,Ta,wa,new ht),f.uv2=f.uv1),o&&(Cu.fromBufferAttribute(o,a),Pu.fromBufferAttribute(o,c),Lu.fromBufferAttribute(o,l),f.normal=Cs.getInterpolation(Sa,Ur,Nr,zr,Cu,Pu,Lu,new S),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new S,materialIndex:0};Cs.getNormal(Ur,Nr,zr,h.normal),f.face=h}return f}var xe=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(h,2));function g(y,p,m,x,_,E,w,M,C,L,v){let T=E/C,H=w/L,W=E/2,q=w/2,R=M/2,I=C+1,G=L+1,B=0,J=0,O=new S;for(let V=0;V<G;V++){let et=V*H-q;for(let dt=0;dt<I;dt++){let Z=dt*T-W;O[y]=Z*x,O[p]=et*_,O[m]=R,l.push(O.x,O.y,O.z),O[y]=0,O[p]=0,O[m]=M>0?1:-1,f.push(O.x,O.y,O.z),h.push(dt/C),h.push(1-V/L),B+=1}}for(let V=0;V<L;V++)for(let et=0;et<C;et++){let dt=d+et+I*V,Z=d+et+I*(V+1),Q=d+(et+1)+I*(V+1),yt=d+(et+1)+I*V;c.push(dt,Z,yt),c.push(Z,Q,yt),J+=6}a.addGroup(u,J,v),u+=J,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function no(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function oi(n){let t={};for(let e=0;e<n.length;e++){let i=no(n[e]);for(let s in i)t[s]=i[s]}return t}function Um(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ld(n){return n.getRenderTarget()===null?n.outputColorSpace:Je.workingColorSpace}var Nm={clone:no,merge:oi},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ic=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=as}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ci=class extends ic{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($r*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fr=-90,Or=1,$l=class extends Ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ci(Fr,Or,t,e);s.layers=this.layers,this.add(s);let r=new ci(Fr,Or,t,e);r.layers=this.layers,this.add(r);let o=new ci(Fr,Or,t,e);o.layers=this.layers,this.add(o);let a=new ci(Fr,Or,t,e);a.layers=this.layers,this.add(a);let c=new ci(Fr,Or,t,e);c.layers=this.layers,this.add(c);let l=new ci(Fr,Or,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===as)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sc=class extends Ti{constructor(t,e,i,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:jr,super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kl=class extends ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Lo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===cr?cn:Ii),this.texture=new sc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:no(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Ps});r.uniforms.tEquirect.value=e;let o=new gt(s,r),a=e.minFilter;return e.minFilter===No&&(e.minFilter=Li),new $l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Rl=new S,Om=new S,Bm=new Pe,os=class{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rl.subVectors(i,e).cross(Om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bm.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new Ns,Ca=new S,ko=class{constructor(t=new os,e=new os,i=new os,s=new os,r=new os,o=new os){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=as){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],h=s[6],d=s[7],u=s[8],g=s[9],y=s[10],p=s[11],m=s[12],x=s[13],_=s[14],E=s[15];if(i[0].setComponents(c-r,d-l,p-u,E-m).normalize(),i[1].setComponents(c+r,d+l,p+u,E+m).normalize(),i[2].setComponents(c+o,d+f,p+g,E+x).normalize(),i[3].setComponents(c-o,d-f,p-g,E-x).normalize(),i[4].setComponents(c-a,d-h,p-y,E-_).normalize(),e===as)i[5].setComponents(c+a,d+h,p+y,E+_).normalize();else if(e===$a)i[5].setComponents(a,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Id(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Gm(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,f){let h=l.array,d=l.usage,u=h.byteLength,g=n.createBuffer();n.bindBuffer(f,g),n.bufferData(f,h,d),l.onUploadCallback();let y;if(h instanceof Float32Array)y=n.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=n.SHORT;else if(h instanceof Uint32Array)y=n.UNSIGNED_INT;else if(h instanceof Int32Array)y=n.INT;else if(h instanceof Int8Array)y=n.BYTE;else if(h instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,f,h){let d=f.array,u=f._updateRange,g=f.updateRanges;if(n.bindBuffer(h,l),u.count===-1&&g.length===0&&n.bufferSubData(h,0,d),g.length!==0){for(let y=0,p=g.length;y<p;y++){let m=g[y];e?n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}f.clearUpdateRanges()}u.count!==-1&&(e?n.bufferSubData(h,u.offset*d.BYTES_PER_ELEMENT,d,u.offset,u.count):n.bufferSubData(h,u.offset*d.BYTES_PER_ELEMENT,d.subarray(u.offset,u.offset+u.count)),u.count=-1),f.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=i.get(l);f&&(n.deleteBuffer(f.buffer),i.delete(l))}function c(l,f){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);if(h===void 0)i.set(l,s(l,f));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,l,f),h.version=l.version}}return{get:o,remove:a,update:c}}var Ee=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,d=e/c,u=[],g=[],y=[],p=[];for(let m=0;m<f;m++){let x=m*d-o;for(let _=0;_<l;_++){let E=_*h-r;g.push(E,-x,0),y.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let _=x+l*m,E=x+l*(m+1),w=x+1+l*(m+1),M=x+1+l*m;u.push(_,E,M),u.push(E,w,M)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},km=`#ifdef USE_ALPHAHASH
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
#endif`,t2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e2=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n2=`#ifdef USE_MORPHNORMALS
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
#endif`,i2=`#ifdef USE_MORPHTARGETS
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
#endif`,s2=`#ifdef USE_MORPHTARGETS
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
#endif`,r2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f2=`#ifdef USE_NORMALMAP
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
#endif`,h2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S2=`float getShadowMask() {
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
}`,R2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A2=`#ifdef USE_SKINNING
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
#endif`,C2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P2=`#ifdef USE_SKINNING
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
#endif`,L2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U2=`#ifdef USE_TRANSMISSION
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
#endif`,N2=`#ifdef USE_TRANSMISSION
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
#endif`,z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k2=`uniform sampler2D t2D;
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
}`,V2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y2=`#include <common>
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
}`,Z2=`#if DEPTH_PACKING == 3200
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
}`,J2=`#define DISTANCE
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
}`,$2=`#define DISTANCE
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
}`,K2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j2=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:km,alphahash_pars_fragment:Vm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:$m,batching_vertex:Km,begin_vertex:Qm,beginnormal_vertex:jm,bsdfs:t1,iridescence_fragment:e1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:o1,color_fragment:a1,color_pars_fragment:c1,color_pars_vertex:l1,color_vertex:f1,common:h1,cube_uv_reflection_fragment:u1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:y1,colorspace_fragment:_1,colorspace_pars_fragment:x1,envmap_fragment:E1,envmap_common_pars_fragment:v1,envmap_pars_fragment:M1,envmap_pars_vertex:b1,envmap_physical_pars_fragment:U1,envmap_vertex:T1,fog_vertex:w1,fog_pars_vertex:S1,fog_fragment:R1,fog_pars_fragment:A1,gradientmap_pars_fragment:C1,lightmap_fragment:P1,lightmap_pars_fragment:L1,lights_lambert_fragment:I1,lights_lambert_pars_fragment:D1,lights_pars_begin:H1,lights_toon_fragment:N1,lights_toon_pars_fragment:z1,lights_phong_fragment:F1,lights_phong_pars_fragment:O1,lights_physical_fragment:B1,lights_physical_pars_fragment:G1,lights_fragment_begin:k1,lights_fragment_maps:V1,lights_fragment_end:W1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:K1,map_particle_pars_fragment:Q1,metalnessmap_fragment:j1,metalnessmap_pars_fragment:t2,morphcolor_vertex:e2,morphnormal_vertex:n2,morphtarget_pars_vertex:i2,morphtarget_vertex:s2,normal_fragment_begin:r2,normal_fragment_maps:o2,normal_pars_fragment:a2,normal_pars_vertex:c2,normal_vertex:l2,normalmap_pars_fragment:f2,clearcoat_normal_fragment_begin:h2,clearcoat_normal_fragment_maps:u2,clearcoat_pars_fragment:d2,iridescence_pars_fragment:p2,opaque_fragment:m2,packing:g2,premultiplied_alpha_fragment:y2,project_vertex:_2,dithering_fragment:x2,dithering_pars_fragment:E2,roughnessmap_fragment:v2,roughnessmap_pars_fragment:M2,shadowmap_pars_fragment:b2,shadowmap_pars_vertex:T2,shadowmap_vertex:w2,shadowmask_pars_fragment:S2,skinbase_vertex:R2,skinning_pars_vertex:A2,skinning_vertex:C2,skinnormal_vertex:P2,specularmap_fragment:L2,specularmap_pars_fragment:I2,tonemapping_fragment:D2,tonemapping_pars_fragment:H2,transmission_fragment:U2,transmission_pars_fragment:N2,uv_pars_fragment:z2,uv_pars_vertex:F2,uv_vertex:O2,worldpos_vertex:B2,background_vert:G2,background_frag:k2,backgroundCube_vert:V2,backgroundCube_frag:W2,cube_vert:X2,cube_frag:q2,depth_vert:Y2,depth_frag:Z2,distanceRGBA_vert:J2,distanceRGBA_frag:$2,equirect_vert:K2,equirect_frag:Q2,linedashed_vert:j2,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:cg,meshphong_vert:lg,meshphong_frag:fg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:yg,shadow_frag:_g,sprite_vert:xg,sprite_frag:Eg},Rt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},Yi={basic:{uniforms:oi([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:oi([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:oi([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:oi([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:oi([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:oi([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:oi([Rt.points,Rt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:oi([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:oi([Rt.common,Rt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:oi([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:oi([Rt.sprite,Rt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:oi([Rt.common,Rt.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:oi([Rt.lights,Rt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Yi.physical={uniforms:oi([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Pa={r:0,b:0,g:0};function vg(n,t,e,i,s,r,o){let a=new Qt(0),c=r===!0?0:1,l,f,h=null,d=0,u=null;function g(p,m){let x=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?y(a,c):_&&_.isColor&&(y(_,1),x=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Sc)?(f===void 0&&(f=new gt(new xe(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:no(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,f.material.toneMapped=Je.getTransfer(_.colorSpace)!==rn,(h!==_||d!==_.version||u!==n.toneMapping)&&(f.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),f.layers.enableAll(),p.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new gt(new Ee(2,2),new Vi({name:"BackgroundMaterial",uniforms:no(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Je.getTransfer(_.colorSpace)!==rn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function y(p,m){p.getRGB(Pa,Ld(n)),i.buffers.color.setClear(Pa.r,Pa.g,Pa.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,y(a,c)},render:g}}function Mg(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,f=!1;function h(R,I,G,B,J){let O=!1;if(o){let V=y(B,G,I);l!==V&&(l=V,u(l.object)),O=m(R,B,G,J),O&&x(R,B,G,J)}else{let V=I.wireframe===!0;(l.geometry!==B.id||l.program!==G.id||l.wireframe!==V)&&(l.geometry=B.id,l.program=G.id,l.wireframe=V,O=!0)}J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(O||f)&&(f=!1,L(R,I,G,B),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(R){return i.isWebGL2?n.bindVertexArray(R):r.bindVertexArrayOES(R)}function g(R){return i.isWebGL2?n.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function y(R,I,G){let B=G.wireframe===!0,J=a[R.id];J===void 0&&(J={},a[R.id]=J);let O=J[I.id];O===void 0&&(O={},J[I.id]=O);let V=O[B];return V===void 0&&(V=p(d()),O[B]=V),V}function p(R){let I=[],G=[],B=[];for(let J=0;J<s;J++)I[J]=0,G[J]=0,B[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:B,object:R,attributes:{},index:null}}function m(R,I,G,B){let J=l.attributes,O=I.attributes,V=0,et=G.getAttributes();for(let dt in et)if(et[dt].location>=0){let Q=J[dt],yt=O[dt];if(yt===void 0&&(dt==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),dt==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),Q===void 0||Q.attribute!==yt||yt&&Q.data!==yt.data)return!0;V++}return l.attributesNum!==V||l.index!==B}function x(R,I,G,B){let J={},O=I.attributes,V=0,et=G.getAttributes();for(let dt in et)if(et[dt].location>=0){let Q=O[dt];Q===void 0&&(dt==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),dt==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));let yt={};yt.attribute=Q,Q&&Q.data&&(yt.data=Q.data),J[dt]=yt,V++}l.attributes=J,l.attributesNum=V,l.index=B}function _(){let R=l.newAttributes;for(let I=0,G=R.length;I<G;I++)R[I]=0}function E(R){w(R,0)}function w(R,I){let G=l.newAttributes,B=l.enabledAttributes,J=l.attributeDivisors;G[R]=1,B[R]===0&&(n.enableVertexAttribArray(R),B[R]=1),J[R]!==I&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,I),J[R]=I)}function M(){let R=l.newAttributes,I=l.enabledAttributes;for(let G=0,B=I.length;G<B;G++)I[G]!==R[G]&&(n.disableVertexAttribArray(G),I[G]=0)}function C(R,I,G,B,J,O,V){V===!0?n.vertexAttribIPointer(R,I,G,J,O):n.vertexAttribPointer(R,I,G,B,J,O)}function L(R,I,G,B){if(i.isWebGL2===!1&&(R.isInstancedMesh||B.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let J=B.attributes,O=G.getAttributes(),V=I.defaultAttributeValues;for(let et in O){let dt=O[et];if(dt.location>=0){let Z=J[et];if(Z===void 0&&(et==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),et==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),Z!==void 0){let Q=Z.normalized,yt=Z.itemSize,Tt=e.get(Z);if(Tt===void 0)continue;let Et=Tt.buffer,Ot=Tt.type,$t=Tt.bytesPerElement,Gt=i.isWebGL2===!0&&(Ot===n.INT||Ot===n.UNSIGNED_INT||Z.gpuType===xd);if(Z.isInterleavedBufferAttribute){let Zt=Z.data,D=Zt.stride,xt=Z.offset;if(Zt.isInstancedInterleavedBuffer){for(let rt=0;rt<dt.locationSize;rt++)w(dt.location+rt,Zt.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Zt.meshPerAttribute*Zt.count)}else for(let rt=0;rt<dt.locationSize;rt++)E(dt.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Et);for(let rt=0;rt<dt.locationSize;rt++)C(dt.location+rt,yt/dt.locationSize,Ot,Q,D*$t,(xt+yt/dt.locationSize*rt)*$t,Gt)}else{if(Z.isInstancedBufferAttribute){for(let Zt=0;Zt<dt.locationSize;Zt++)w(dt.location+Zt,Z.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Zt=0;Zt<dt.locationSize;Zt++)E(dt.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,Et);for(let Zt=0;Zt<dt.locationSize;Zt++)C(dt.location+Zt,yt/dt.locationSize,Ot,Q,yt*$t,yt/dt.locationSize*Zt*$t,Gt)}}else if(V!==void 0){let Q=V[et];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(dt.location,Q);break;case 3:n.vertexAttrib3fv(dt.location,Q);break;case 4:n.vertexAttrib4fv(dt.location,Q);break;default:n.vertexAttrib1fv(dt.location,Q)}}}}M()}function v(){W();for(let R in a){let I=a[R];for(let G in I){let B=I[G];for(let J in B)g(B[J].object),delete B[J];delete I[G]}delete a[R]}}function T(R){if(a[R.id]===void 0)return;let I=a[R.id];for(let G in I){let B=I[G];for(let J in B)g(B[J].object),delete B[J];delete I[G]}delete a[R.id]}function H(R){for(let I in a){let G=a[I];if(G[R.id]===void 0)continue;let B=G[R.id];for(let J in B)g(B[J].object),delete B[J];delete G[R.id]}}function W(){q(),f=!0,l!==c&&(l=c,u(l.object))}function q(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:W,resetDefaultState:q,dispose:v,releaseStatesOfGeometry:T,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:E,disableUnusedAttributes:M}}function bg(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}function a(f,h){n.drawArrays(r,f,h),e.update(h,r,1)}function c(f,h,d){if(d===0)return;let u,g;if(s)u=n,g="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,f,h,d),e.update(h,r,d)}function l(f,h,d){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<d;g++)this.render(f[g],h[g]);else{u.multiDrawArraysWEBGL(r,f,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Tg(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),f=e.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,E=o||t.has("OES_texture_float"),w=_&&E,M=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:E,floatVertexTextures:w,maxSamples:M}}function wg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new os,a=new Pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||s;return s=d,i=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,u){let g=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?f(null):l();else{let x=r?0:i,_=x*4,E=m.clippingState||null;c.value=E,E=f(g,d,_,u);for(let w=0;w!==_;++w)E[w]=e[w];m.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,d,u,g){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=u+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,E=u;_!==y;++_,E+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function Sg(n){let t=new WeakMap;function e(o,a){return a===kl?o.mapping=jr:a===Vl&&(o.mapping=to),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kl||a===Vl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kl(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var rc=class extends ic{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qr=4,Iu=[.125,.215,.35,.446,.526,.582],rr=20,Al=new rc,Du=new Qt,Cl=null,Pl=0,Ll=0,ir=(1+Math.sqrt(5))/2,Br=1/ir,Hu=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,ir,Br),new S(0,ir,-Br),new S(Br,0,ir),new S(-Br,0,ir),new S(ir,Br,0),new S(-ir,Br,0)],oc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cl,Pl,Ll),t.scissorTest=!1,La(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jr||t.mapping===to?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:zo,format:Bi,colorSpace:cs,depthBuffer:!1},s=Uu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(r)),this._blurMaterial=Ag(r,t,e)}return s}_compileMaterial(t){let e=new gt(this._lodPlanes[0],t);this._renderer.compile(e,Al)}_sceneToCubeUV(t,e,i,s){let a=new ci(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Du),f.toneMapping=Ls,f.autoClear=!1;let u=new ee({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),g=new gt(new xe,u),y=!1,p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,y=!0):(u.color.copy(Du),y=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;La(s,x*_,m>2?_:0,_,_),f.setRenderTarget(s),y&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===jr||t.mapping===to;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;La(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Al)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hu[(s-1)%Hu.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new gt(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*rr-1),y=r/g,p=isFinite(r)?1+Math.floor(f*y):rr;p>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rr}`);let m=[],x=0;for(let C=0;C<rr;++C){let L=C/y,v=Math.exp(-L*L/2);m.push(v),C===0?x+=v:C<p&&(x+=2*v)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let E=this._sizeLods[s],w=3*E*(s>_-qr?s-_+qr:0),M=4*(this._cubeSize-E);La(e,w,M,3*E,2*E),c.setRenderTarget(e),c.render(h,Al)}};function Rg(n){let t=[],e=[],i=[],s=n,r=n-qr+1+Iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-qr?c=Iu[o-n+qr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,h=1+l,d=[f,f,h,f,h,h,f,f,h,h,f,h],u=6,g=6,y=3,p=2,m=1,x=new Float32Array(y*g*u),_=new Float32Array(p*g*u),E=new Float32Array(m*g*u);for(let M=0;M<u;M++){let C=M%3*2/3-1,L=M>2?0:-1,v=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];x.set(v,y*g*M),_.set(d,p*g*M);let T=[M,M,M,M,M,M];E.set(T,m*g*M)}let w=new ge;w.setAttribute("position",new Mn(x,y)),w.setAttribute("uv",new Mn(_,p)),w.setAttribute("faceIndex",new Mn(E,m)),t.push(w),s>qr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Uu(n,t,e){let i=new ls(n,t,e);return i.texture.mapping=Sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function La(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ag(n,t,e){let i=new Float32Array(rr),s=new S(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uf(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Nu(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uf(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function zu(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Uf(){return`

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
	`}function Cg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===kl||c===Vl,f=c===jr||c===to;if(l||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=t.get(a);return e===null&&(e=new oc(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),t.set(a,h),h.texture}else{if(t.has(a))return t.get(a).texture;{let h=a.image;if(l&&h&&h.height>0||f&&h&&s(h)){e===null&&(e=new oc(n));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Pg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Lg(n,t,e,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)t.remove(y[p])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let u=h.morphAttributes;for(let g in u){let y=u[g];for(let p=0,m=y.length;p<m;p++)t.update(y[p],n.ARRAY_BUFFER)}}function l(h){let d=[],u=h.index,g=h.attributes.position,y=0;if(u!==null){let x=u.array;y=u.version;for(let _=0,E=x.length;_<E;_+=3){let w=x[_+0],M=x[_+1],C=x[_+2];d.push(w,M,M,C,C,w)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,E=x.length/3-1;_<E;_+=3){let w=_+0,M=_+1,C=_+2;d.push(w,M,M,C,C,w)}}else return;let p=new(Cd(d)?nc:ec)(d,1);p.version=y;let m=r.get(h);m&&t.remove(m),r.set(h,p)}function f(h){let d=r.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function Ig(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function f(u,g){n.drawElements(r,g,a,u*c),e.update(g,r,1)}function h(u,g,y){if(y===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,u*c,y),e.update(g,r,y)}function d(u,g,y){if(y===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<y;m++)this.render(u[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,u,0,y);let m=0;for(let x=0;x<y;x++)m+=g[x];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d}function Dg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Hg(n,t){return n[0]-t[0]}function Ug(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Ng(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new zn,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,f,h){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let u=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=u!==void 0?u.length:0,y=r.get(f);if(y===void 0||y.count!==g){let R=function(){W.dispose(),r.delete(f),f.removeEventListener("dispose",R)};y!==void 0&&y.texture.dispose();let x=f.morphAttributes.position!==void 0,_=f.morphAttributes.normal!==void 0,E=f.morphAttributes.color!==void 0,w=f.morphAttributes.position||[],M=f.morphAttributes.normal||[],C=f.morphAttributes.color||[],L=0;x===!0&&(L=1),_===!0&&(L=2),E===!0&&(L=3);let v=f.attributes.position.count*L,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let H=new Float32Array(v*T*4*g),W=new tc(H,v,T,g);W.type=As,W.needsUpdate=!0;let q=L*4;for(let I=0;I<g;I++){let G=w[I],B=M[I],J=C[I],O=v*T*4*I;for(let V=0;V<G.count;V++){let et=V*q;x===!0&&(o.fromBufferAttribute(G,V),H[O+et+0]=o.x,H[O+et+1]=o.y,H[O+et+2]=o.z,H[O+et+3]=0),_===!0&&(o.fromBufferAttribute(B,V),H[O+et+4]=o.x,H[O+et+5]=o.y,H[O+et+6]=o.z,H[O+et+7]=0),E===!0&&(o.fromBufferAttribute(J,V),H[O+et+8]=o.x,H[O+et+9]=o.y,H[O+et+10]=o.z,H[O+et+11]=J.itemSize===4?o.w:1)}}y={count:g,texture:W,size:new ht(v,T)},r.set(f,y),f.addEventListener("dispose",R)}let p=0;for(let x=0;x<d.length;x++)p+=d[x];let m=f.morphTargetsRelative?1:1-p;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",d),h.getUniforms().setValue(n,"morphTargetsTexture",y.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let u=d===void 0?0:d.length,g=i[f.id];if(g===void 0||g.length!==u){g=[];for(let _=0;_<u;_++)g[_]=[_,0];i[f.id]=g}for(let _=0;_<u;_++){let E=g[_];E[0]=_,E[1]=d[_]}g.sort(Ug);for(let _=0;_<8;_++)_<u&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Hg);let y=f.morphAttributes.position,p=f.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let E=a[_],w=E[0],M=E[1];w!==Number.MAX_SAFE_INTEGER&&M?(y&&f.getAttribute("morphTarget"+_)!==y[w]&&f.setAttribute("morphTarget"+_,y[w]),p&&f.getAttribute("morphNormal"+_)!==p[w]&&f.setAttribute("morphNormal"+_,p[w]),s[_]=M,m+=M):(y&&f.hasAttribute("morphTarget"+_)===!0&&f.deleteAttribute("morphTarget"+_),p&&f.hasAttribute("morphNormal"+_)===!0&&f.deleteAttribute("morphNormal"+_),s[_]=0)}let x=f.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",x),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function zg(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ac=class extends Ti{constructor(t,e,i,s,r,o,a,c,l,f){if(f=f!==void 0?f:ar,f!==ar&&f!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===ar&&(i=Rs),i===void 0&&f===eo&&(i=or),super(null,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ai,this.minFilter=c!==void 0?c:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dd=new Ti,Hd=new ac(1,1);Hd.compareFunction=Rd;var Ud=new tc,Nd=new Jl,zd=new sc,Fu=[],Ou=[],Bu=new Float32Array(16),Gu=new Float32Array(9),ku=new Float32Array(4);function oo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function In(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ac(n,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2fv(this.addr,t),Dn(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;n.uniform3fv(this.addr,t),Dn(e,t)}}function Gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4fv(this.addr,t),Dn(e,t)}}function kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Dn(e,t)}else{if(In(e,i))return;ku.set(i),n.uniformMatrix2fv(this.addr,!1,ku),Dn(e,i)}}function Vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Dn(e,t)}else{if(In(e,i))return;Gu.set(i),n.uniformMatrix3fv(this.addr,!1,Gu),Dn(e,i)}}function Wg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Dn(e,t)}else{if(In(e,i))return;Bu.set(i),n.uniformMatrix4fv(this.addr,!1,Bu),Dn(e,i)}}function Xg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2iv(this.addr,t),Dn(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3iv(this.addr,t),Dn(e,t)}}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4iv(this.addr,t),Dn(e,t)}}function Jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2uiv(this.addr,t),Dn(e,t)}}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3uiv(this.addr,t),Dn(e,t)}}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4uiv(this.addr,t),Dn(e,t)}}function jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Hd:Dd;e.setTexture2D(t||r,s)}function ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nd,s)}function ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||zd,s)}function ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ud,s)}function iy(n){switch(n){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return Gg;case 35674:return kg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return $g;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ny}}function sy(n,t){n.uniform1fv(this.addr,t)}function ry(n,t){let e=oo(t,this.size,2);n.uniform2fv(this.addr,e)}function oy(n,t){let e=oo(t,this.size,3);n.uniform3fv(this.addr,e)}function ay(n,t){let e=oo(t,this.size,4);n.uniform4fv(this.addr,e)}function cy(n,t){let e=oo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ly(n,t){let e=oo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fy(n,t){let e=oo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hy(n,t){n.uniform1iv(this.addr,t)}function uy(n,t){n.uniform2iv(this.addr,t)}function dy(n,t){n.uniform3iv(this.addr,t)}function py(n,t){n.uniform4iv(this.addr,t)}function my(n,t){n.uniform1uiv(this.addr,t)}function gy(n,t){n.uniform2uiv(this.addr,t)}function yy(n,t){n.uniform3uiv(this.addr,t)}function _y(n,t){n.uniform4uiv(this.addr,t)}function xy(n,t,e){let i=this.cache,s=t.length,r=Ac(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Dd,r[o])}function Ey(n,t,e){let i=this.cache,s=t.length,r=Ac(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nd,r[o])}function vy(n,t,e){let i=this.cache,s=t.length,r=Ac(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zd,r[o])}function My(n,t,e){let i=this.cache,s=t.length,r=Ac(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ud,r[o])}function by(n){switch(n){case 5126:return sy;case 35664:return ry;case 35665:return oy;case 35666:return ay;case 35674:return cy;case 35675:return ly;case 35676:return fy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return yy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return My}}var Ql=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iy(e.type)}},jl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=by(e.type)}},tf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Il=/(\w+)(\])?(\[|\.)?/g;function Vu(n,t){n.seq.push(t),n.map[t.id]=t}function Ty(n,t,e){let i=n.name,s=i.length;for(Il.lastIndex=0;;){let r=Il.exec(i),o=Il.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vu(e,l===void 0?new Ql(a,n,t):new jl(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new tf(a),Vu(e,h)),e=h}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ty(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Wu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wy=37297,Sy=0;function Ry(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Ay(n){let t=Je.getPrimaries(Je.workingColorSpace),e=Je.getPrimaries(n),i;switch(t===e?i="":t===Ja&&e===Za?i="LinearDisplayP3ToLinearSRGB":t===Za&&e===Ja&&(i="LinearSRGBToLinearDisplayP3"),n){case cs:case Rc:return[i,"LinearTransferOETF"];case cn:case Df:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Xu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ry(n.getShaderSource(t),o)}else return s}function Cy(n,t){let e=Ay(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Py(n,t){let e;switch(t){case U0:e="Linear";break;case N0:e="Reinhard";break;case z0:e="OptimizedCineon";break;case F0:e="ACESFilmic";break;case B0:e="AgX";break;case O0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ly(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Yr).join(`
`)}function Iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Yr).join(`
`)}function Dy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Yr(n){return n!==""}function qu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ef(n){return n.replace(Uy,zy)}var Ny=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function zy(n,t){let e=be[t];if(e===void 0){let i=Ny.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ef(e)}var Fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(n){return n.replace(Fy,Oy)}function Oy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function By(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===rs&&(t="SHADOWMAP_TYPE_VSM"),t}function Gy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case jr:case to:t="ENVMAP_TYPE_CUBE";break;case Sc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ky(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===to&&(t="ENVMAP_MODE_REFRACTION"),t}function Vy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wc:t="ENVMAP_BLENDING_MULTIPLY";break;case D0:t="ENVMAP_BLENDING_MIX";break;case H0:t="ENVMAP_BLENDING_ADD";break}return t}function Wy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Xy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=By(e),l=Gy(e),f=ky(e),h=Vy(e),d=Wy(e),u=e.isWebGL2?"":Ly(e),g=Iy(e),y=Dy(r),p=s.createProgram(),m,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Yr).join(`
`),m.length>0&&(m+=`
`),x=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Yr).join(`
`),x.length>0&&(x+=`
`)):(m=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),x=[u,Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?be.tonemapping_pars_fragment:"",e.toneMapping!==Ls?Py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Cy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),o=ef(o),o=qu(o,e),o=Yu(o,e),a=ef(a),a=qu(a,e),a=Yu(a,e),o=Zu(o),a=Zu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let E=_+m+o,w=_+x+a,M=Wu(s,s.VERTEX_SHADER,E),C=Wu(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function L(W){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(p).trim(),R=s.getShaderInfoLog(M).trim(),I=s.getShaderInfoLog(C).trim(),G=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,C);else{let J=Xu(s,M,"vertex"),O=Xu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+q+`
`+J+`
`+O)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(R===""||I==="")&&(B=!1);B&&(W.diagnostics={runnable:G,programLog:q,vertexShader:{log:R,prefix:m},fragmentShader:{log:I,prefix:x}})}s.deleteShader(M),s.deleteShader(C),v=new Qr(s,p),T=Hy(s,p)}let v;this.getUniforms=function(){return v===void 0&&L(this),v};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(p,wy)),H},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=C,this}var qy=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sf(t),e.set(t,i)),i}},sf=class{constructor(t){this.id=qy++,this.code=t,this.usedTimes=0}};function Yy(n,t,e,i,s,r,o){let a=new Go,c=new nf,l=[],f=s.isWebGL2,h=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return v===0?"uv":`uv${v}`}function p(v,T,H,W,q){let R=W.fog,I=q.geometry,G=v.isMeshStandardMaterial?W.environment:null,B=(v.isMeshStandardMaterial?e:t).get(v.envMap||G),J=B&&B.mapping===Sc?B.image.height:null,O=g[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,et=V!==void 0?V.length:0,dt=0;I.morphAttributes.position!==void 0&&(dt=1),I.morphAttributes.normal!==void 0&&(dt=2),I.morphAttributes.color!==void 0&&(dt=3);let Z,Q,yt,Tt;if(O){let Yt=Yi[O];Z=Yt.vertexShader,Q=Yt.fragmentShader}else Z=v.vertexShader,Q=v.fragmentShader,c.update(v),yt=c.getVertexShaderID(v),Tt=c.getFragmentShaderID(v);let Et=n.getRenderTarget(),Ot=q.isInstancedMesh===!0,$t=q.isBatchedMesh===!0,Gt=!!v.map,Zt=!!v.matcap,D=!!B,xt=!!v.aoMap,rt=!!v.lightMap,_t=!!v.bumpMap,st=!!v.normalMap,Nt=!!v.displacementMap,At=!!v.emissiveMap,A=!!v.metalnessMap,b=!!v.roughnessMap,X=v.anisotropy>0,ut=v.clearcoat>0,ct=v.iridescence>0,ft=v.sheen>0,K=v.transmission>0,lt=X&&!!v.anisotropyMap,Mt=ut&&!!v.clearcoatMap,zt=ut&&!!v.clearcoatNormalMap,Vt=ut&&!!v.clearcoatRoughnessMap,ot=ct&&!!v.iridescenceMap,pe=ct&&!!v.iridescenceThicknessMap,re=ft&&!!v.sheenColorMap,qt=ft&&!!v.sheenRoughnessMap,Jt=!!v.specularMap,Bt=!!v.specularColorMap,ue=!!v.specularIntensityMap,He=K&&!!v.transmissionMap,Ye=K&&!!v.thicknessMap,Me=!!v.gradientMap,wt=!!v.alphaMap,z=v.alphaTest>0,Ct=!!v.alphaHash,St=!!v.extensions,F=!!I.attributes.uv1,k=!!I.attributes.uv2,nt=!!I.attributes.uv3,pt=Ls;return v.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(pt=n.toneMapping),{isWebGL2:f,shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:Q,defines:v.defines,customVertexShaderID:yt,customFragmentShaderID:Tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:$t,instancing:Ot,instancingColor:Ot&&q.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:cs,map:Gt,matcap:Zt,envMap:D,envMapMode:D&&B.mapping,envMapCubeUVHeight:J,aoMap:xt,lightMap:rt,bumpMap:_t,normalMap:st,displacementMap:d&&Nt,emissiveMap:At,normalMapObjectSpace:st&&v.normalMapType===Q0,normalMapTangentSpace:st&&v.normalMapType===If,metalnessMap:A,roughnessMap:b,anisotropy:X,anisotropyMap:lt,clearcoat:ut,clearcoatMap:Mt,clearcoatNormalMap:zt,clearcoatRoughnessMap:Vt,iridescence:ct,iridescenceMap:ot,iridescenceThicknessMap:pe,sheen:ft,sheenColorMap:re,sheenRoughnessMap:qt,specularMap:Jt,specularColorMap:Bt,specularIntensityMap:ue,transmission:K,transmissionMap:He,thicknessMap:Ye,gradientMap:Me,opaque:v.transparent===!1&&v.blending===Jr,alphaMap:wt,alphaTest:z,alphaHash:Ct,combine:v.combine,mapUv:Gt&&y(v.map.channel),aoMapUv:xt&&y(v.aoMap.channel),lightMapUv:rt&&y(v.lightMap.channel),bumpMapUv:_t&&y(v.bumpMap.channel),normalMapUv:st&&y(v.normalMap.channel),displacementMapUv:Nt&&y(v.displacementMap.channel),emissiveMapUv:At&&y(v.emissiveMap.channel),metalnessMapUv:A&&y(v.metalnessMap.channel),roughnessMapUv:b&&y(v.roughnessMap.channel),anisotropyMapUv:lt&&y(v.anisotropyMap.channel),clearcoatMapUv:Mt&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:zt&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:re&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:qt&&y(v.sheenRoughnessMap.channel),specularMapUv:Jt&&y(v.specularMap.channel),specularColorMapUv:Bt&&y(v.specularColorMap.channel),specularIntensityMapUv:ue&&y(v.specularIntensityMap.channel),transmissionMapUv:He&&y(v.transmissionMap.channel),thicknessMapUv:Ye&&y(v.thicknessMap.channel),alphaMapUv:wt&&y(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(st||X),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:F,vertexUv2s:k,vertexUv3s:nt,pointsUvs:q.isPoints===!0&&!!I.attributes.uv&&(Gt||wt),fog:!!R,useFog:v.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:q.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:dt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===rn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===de,flipSided:v.side===ei,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:St&&v.extensions.derivatives===!0,extensionFragDepth:St&&v.extensions.fragDepth===!0,extensionDrawBuffers:St&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:St&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:St&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let H in v.defines)T.push(H),T.push(v.defines[H]);return v.isRawShaderMaterial===!1&&(x(T,v),_(T,v),T.push(n.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function x(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function _(v,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function E(v){let T=g[v.type],H;if(T){let W=Yi[T];H=Nm.clone(W.uniforms)}else H=v.uniforms;return H}function w(v,T){let H;for(let W=0,q=l.length;W<q;W++){let R=l[W];if(R.cacheKey===T){H=R,++H.usedTimes;break}}return H===void 0&&(H=new Xy(n,T,v,r),l.push(H)),H}function M(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),v.destroy()}}function C(v){c.remove(v)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:E,acquireProgram:w,releaseProgram:M,releaseShaderCache:C,programs:l,dispose:L}}function Zy(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Jy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $u(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ku(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,d,u,g,y,p){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:u,groupOrder:g,renderOrder:h.renderOrder,z:y,group:p},n[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=u,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=y,m.group=p),t++,m}function a(h,d,u,g,y,p){let m=o(h,d,u,g,y,p);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(h,d,u,g,y,p){let m=o(h,d,u,g,y,p);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,d){e.length>1&&e.sort(h||Jy),i.length>1&&i.sort(d||$u),s.length>1&&s.sort(d||$u)}function f(){for(let h=t,d=n.length;h<d;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function $y(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ku,n.set(i,[o])):s>=r.length?(o=new Ku,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ky(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new Qt};break;case"SpotLight":e={position:new S,direction:new S,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new S,halfWidth:new S,halfHeight:new S};break}return n[t.id]=e,e}}}function Qy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var jy=0;function t_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function e_(n,t){let e=new Ky,i=Qy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new S);let r=new S,o=new We,a=new We;function c(f,h){let d=0,u=0,g=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let y=0,p=0,m=0,x=0,_=0,E=0,w=0,M=0,C=0,L=0,v=0;f.sort(t_);let T=h===!0?Math.PI:1;for(let W=0,q=f.length;W<q;W++){let R=f[W],I=R.color,G=R.intensity,B=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=I.r*G*T,u+=I.g*G*T,g+=I.b*G*T;else if(R.isLightProbe){for(let O=0;O<9;O++)s.probe[O].addScaledVector(R.sh.coefficients[O],G);v++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity*T),R.castShadow){let V=R.shadow,et=i.get(R);et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize=V.mapSize,s.directionalShadow[y]=et,s.directionalShadowMap[y]=J,s.directionalShadowMatrix[y]=R.shadow.matrix,E++}s.directional[y]=O,y++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(I).multiplyScalar(G*T),O.distance=B,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,s.spot[m]=O;let V=R.shadow;if(R.map&&(s.spotLightMap[C]=R.map,C++,V.updateMatrices(R),R.castShadow&&L++),s.spotLightMatrix[m]=V.matrix,R.castShadow){let et=i.get(R);et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize=V.mapSize,s.spotShadow[m]=et,s.spotShadowMap[m]=J,M++}m++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(I).multiplyScalar(G),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),s.rectArea[x]=O,x++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity*T),O.distance=R.distance,O.decay=R.decay,R.castShadow){let V=R.shadow,et=i.get(R);et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize=V.mapSize,et.shadowCameraNear=V.camera.near,et.shadowCameraFar=V.camera.far,s.pointShadow[p]=et,s.pointShadowMap[p]=J,s.pointShadowMatrix[p]=R.shadow.matrix,w++}s.point[p]=O,p++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(G*T),O.groundColor.copy(R.groundColor).multiplyScalar(G*T),s.hemi[_]=O,_++}}x>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=u,s.ambient[2]=g;let H=s.hash;(H.directionalLength!==y||H.pointLength!==p||H.spotLength!==m||H.rectAreaLength!==x||H.hemiLength!==_||H.numDirectionalShadows!==E||H.numPointShadows!==w||H.numSpotShadows!==M||H.numSpotMaps!==C||H.numLightProbes!==v)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=x,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=M+C-L,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=v,H.directionalLength=y,H.pointLength=p,H.spotLength=m,H.rectAreaLength=x,H.hemiLength=_,H.numDirectionalShadows=E,H.numPointShadows=w,H.numSpotShadows=M,H.numSpotMaps=C,H.numLightProbes=v,s.version=jy++)}function l(f,h){let d=0,u=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let x=0,_=f.length;x<_;x++){let E=f[x];if(E.isDirectionalLight){let w=s.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),d++}else if(E.isSpotLight){let w=s.spot[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let w=s.rectArea[y];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),a.identity(),o.copy(E.matrixWorld),o.premultiply(m),a.extractRotation(o),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let w=s.point[u];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){let w=s.hemi[p];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function Qu(n,t){let e=new e_(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(h){i.push(h)}function a(h){s.push(h)}function c(h){e.setup(i,h)}function l(h){e.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function n_(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Qu(n,t),e.set(r,[c])):o>=a.length?(c=new Qu(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var rf=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},of=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},i_=`void main() {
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
}`;function r_(n,t,e){let i=new ko,s=new ht,r=new ht,o=new zn,a=new rf({depthPacking:K0}),c=new of,l={},f=e.maxTextureSize,h={[Hs]:ei,[ei]:Hs,[de]:de},d=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yd;let m=this.type;this.render=function(M,C,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let v=n.getRenderTarget(),T=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Ps),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let q=m!==rs&&this.type===rs,R=m===rs&&this.type!==rs;for(let I=0,G=M.length;I<G;I++){let B=M[I],J=B.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let O=J.getFrameExtents();if(s.multiply(O),r.copy(J.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/O.x),s.x=r.x*O.x,J.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/O.y),s.y=r.y*O.y,J.mapSize.y=r.y)),J.map===null||q===!0||R===!0){let et=this.type!==rs?{minFilter:ai,magFilter:ai}:{};J.map!==null&&J.map.dispose(),J.map=new ls(s.x,s.y,et),J.map.texture.name=B.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let V=J.getViewportCount();for(let et=0;et<V;et++){let dt=J.getViewport(et);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),W.viewport(o),J.updateMatrices(B,et),i=J.getFrustum(),E(C,L,J.camera,B,this.type)}J.isPointLightShadow!==!0&&this.type===rs&&x(J,L),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(v,T,H)};function x(M,C){let L=t.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ls(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(C,null,L,d,y,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(C,null,L,u,y,null)}function _(M,C,L,v){let T=null,H=L.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)T=H;else if(T=L.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=T.uuid,q=C.uuid,R=l[W];R===void 0&&(R={},l[W]=R);let I=R[q];I===void 0&&(I=T.clone(),R[q]=I,C.addEventListener("dispose",w)),T=I}if(T.visible=C.visible,T.wireframe=C.wireframe,v===rs?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:h[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let W=n.properties.get(T);W.light=L}return T}function E(M,C,L,v,T){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===rs)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld);let q=t.update(M),R=M.material;if(Array.isArray(R)){let I=q.groups;for(let G=0,B=I.length;G<B;G++){let J=I[G],O=R[J.materialIndex];if(O&&O.visible){let V=_(M,O,v,T);M.onBeforeShadow(n,M,C,L,q,V,J),n.renderBufferDirect(L,null,q,V,M,J),M.onAfterShadow(n,M,C,L,q,V,J)}}}else if(R.visible){let I=_(M,R,v,T);M.onBeforeShadow(n,M,C,L,q,I,null),n.renderBufferDirect(L,null,q,I,M,null),M.onAfterShadow(n,M,C,L,q,I,null)}}let W=M.children;for(let q=0,R=W.length;q<R;q++)E(W[q],C,L,v,T)}function w(M){M.target.removeEventListener("dispose",w);for(let L in l){let v=l[L],T=M.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function o_(n,t,e){let i=e.isWebGL2;function s(){let z=!1,Ct=new zn,St=null,F=new zn(0,0,0,0);return{setMask:function(k){St!==k&&!z&&(n.colorMask(k,k,k,k),St=k)},setLocked:function(k){z=k},setClear:function(k,nt,pt,Dt,Yt){Yt===!0&&(k*=Dt,nt*=Dt,pt*=Dt),Ct.set(k,nt,pt,Dt),F.equals(Ct)===!1&&(n.clearColor(k,nt,pt,Dt),F.copy(Ct))},reset:function(){z=!1,St=null,F.set(-1,0,0,0)}}}function r(){let z=!1,Ct=null,St=null,F=null;return{setTest:function(k){k?$t(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(k){Ct!==k&&!z&&(n.depthMask(k),Ct=k)},setFunc:function(k){if(St!==k){switch(k){case S0:n.depthFunc(n.NEVER);break;case R0:n.depthFunc(n.ALWAYS);break;case A0:n.depthFunc(n.LESS);break;case Wa:n.depthFunc(n.LEQUAL);break;case C0:n.depthFunc(n.EQUAL);break;case P0:n.depthFunc(n.GEQUAL);break;case L0:n.depthFunc(n.GREATER);break;case I0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=k}},setLocked:function(k){z=k},setClear:function(k){F!==k&&(n.clearDepth(k),F=k)},reset:function(){z=!1,Ct=null,St=null,F=null}}}function o(){let z=!1,Ct=null,St=null,F=null,k=null,nt=null,pt=null,Dt=null,Yt=null;return{setTest:function(Ut){z||(Ut?$t(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(Ut){Ct!==Ut&&!z&&(n.stencilMask(Ut),Ct=Ut)},setFunc:function(Ut,se,ce){(St!==Ut||F!==se||k!==ce)&&(n.stencilFunc(Ut,se,ce),St=Ut,F=se,k=ce)},setOp:function(Ut,se,ce){(nt!==Ut||pt!==se||Dt!==ce)&&(n.stencilOp(Ut,se,ce),nt=Ut,pt=se,Dt=ce)},setLocked:function(Ut){z=Ut},setClear:function(Ut){Yt!==Ut&&(n.clearStencil(Ut),Yt=Ut)},reset:function(){z=!1,Ct=null,St=null,F=null,k=null,nt=null,pt=null,Dt=null,Yt=null}}}let a=new s,c=new r,l=new o,f=new WeakMap,h=new WeakMap,d={},u={},g=new WeakMap,y=[],p=null,m=!1,x=null,_=null,E=null,w=null,M=null,C=null,L=null,v=new Qt(0,0,0),T=0,H=!1,W=null,q=null,R=null,I=null,G=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,O=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(V)[1]),J=O>=1):V.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),J=O>=2);let et=null,dt={},Z=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),yt=new zn().fromArray(Z),Tt=new zn().fromArray(Q);function Et(z,Ct,St,F){let k=new Uint8Array(4),nt=n.createTexture();n.bindTexture(z,nt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pt=0;pt<St;pt++)i&&(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ct,0,n.RGBA,1,1,F,0,n.RGBA,n.UNSIGNED_BYTE,k):n.texImage2D(Ct+pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,k);return nt}let Ot={};Ot[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ot[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),$t(n.DEPTH_TEST),c.setFunc(Wa),At(!1),A(Ih),$t(n.CULL_FACE),st(Ps);function $t(z){d[z]!==!0&&(n.enable(z),d[z]=!0)}function Gt(z){d[z]!==!1&&(n.disable(z),d[z]=!1)}function Zt(z,Ct){return u[z]!==Ct?(n.bindFramebuffer(z,Ct),u[z]=Ct,i&&(z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ct),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ct)),!0):!1}function D(z,Ct){let St=y,F=!1;if(z)if(St=g.get(Ct),St===void 0&&(St=[],g.set(Ct,St)),z.isWebGLMultipleRenderTargets){let k=z.texture;if(St.length!==k.length||St[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,pt=k.length;nt<pt;nt++)St[nt]=n.COLOR_ATTACHMENT0+nt;St.length=k.length,F=!0}}else St[0]!==n.COLOR_ATTACHMENT0&&(St[0]=n.COLOR_ATTACHMENT0,F=!0);else St[0]!==n.BACK&&(St[0]=n.BACK,F=!0);F&&(e.isWebGL2?n.drawBuffers(St):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(St))}function xt(z){return p!==z?(n.useProgram(z),p=z,!0):!1}let rt={[sr]:n.FUNC_ADD,[h0]:n.FUNC_SUBTRACT,[u0]:n.FUNC_REVERSE_SUBTRACT};if(i)rt[Nh]=n.MIN,rt[zh]=n.MAX;else{let z=t.get("EXT_blend_minmax");z!==null&&(rt[Nh]=z.MIN_EXT,rt[zh]=z.MAX_EXT)}let _t={[d0]:n.ZERO,[p0]:n.ONE,[m0]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[v0]:n.SRC_ALPHA_SATURATE,[x0]:n.DST_COLOR,[y0]:n.DST_ALPHA,[g0]:n.ONE_MINUS_SRC_COLOR,[Gl]:n.ONE_MINUS_SRC_ALPHA,[E0]:n.ONE_MINUS_DST_COLOR,[_0]:n.ONE_MINUS_DST_ALPHA,[M0]:n.CONSTANT_COLOR,[b0]:n.ONE_MINUS_CONSTANT_COLOR,[T0]:n.CONSTANT_ALPHA,[w0]:n.ONE_MINUS_CONSTANT_ALPHA};function st(z,Ct,St,F,k,nt,pt,Dt,Yt,Ut){if(z===Ps){m===!0&&(Gt(n.BLEND),m=!1);return}if(m===!1&&($t(n.BLEND),m=!0),z!==f0){if(z!==x||Ut!==H){if((_!==sr||M!==sr)&&(n.blendEquation(n.FUNC_ADD),_=sr,M=sr),Ut)switch(z){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}E=null,w=null,C=null,L=null,v.set(0,0,0),T=0,x=z,H=Ut}return}k=k||Ct,nt=nt||St,pt=pt||F,(Ct!==_||k!==M)&&(n.blendEquationSeparate(rt[Ct],rt[k]),_=Ct,M=k),(St!==E||F!==w||nt!==C||pt!==L)&&(n.blendFuncSeparate(_t[St],_t[F],_t[nt],_t[pt]),E=St,w=F,C=nt,L=pt),(Dt.equals(v)===!1||Yt!==T)&&(n.blendColor(Dt.r,Dt.g,Dt.b,Yt),v.copy(Dt),T=Yt),x=z,H=!1}function Nt(z,Ct){z.side===de?Gt(n.CULL_FACE):$t(n.CULL_FACE);let St=z.side===ei;Ct&&(St=!St),At(St),z.blending===Jr&&z.transparent===!1?st(Ps):st(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),c.setFunc(z.depthFunc),c.setTest(z.depthTest),c.setMask(z.depthWrite),a.setMask(z.colorWrite);let F=z.stencilWrite;l.setTest(F),F&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),X(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$t(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(z){W!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),W=z)}function A(z){z!==c0?($t(n.CULL_FACE),z!==q&&(z===Ih?n.cullFace(n.BACK):z===l0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),q=z}function b(z){z!==R&&(J&&n.lineWidth(z),R=z)}function X(z,Ct,St){z?($t(n.POLYGON_OFFSET_FILL),(I!==Ct||G!==St)&&(n.polygonOffset(Ct,St),I=Ct,G=St)):Gt(n.POLYGON_OFFSET_FILL)}function ut(z){z?$t(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function ct(z){z===void 0&&(z=n.TEXTURE0+B-1),et!==z&&(n.activeTexture(z),et=z)}function ft(z,Ct,St){St===void 0&&(et===null?St=n.TEXTURE0+B-1:St=et);let F=dt[St];F===void 0&&(F={type:void 0,texture:void 0},dt[St]=F),(F.type!==z||F.texture!==Ct)&&(et!==St&&(n.activeTexture(St),et=St),n.bindTexture(z,Ct||Ot[z]),F.type=z,F.texture=Ct)}function K(){let z=dt[et];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function qt(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Jt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(z){yt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),yt.copy(z))}function He(z){Tt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Tt.copy(z))}function Ye(z,Ct){let St=h.get(Ct);St===void 0&&(St=new WeakMap,h.set(Ct,St));let F=St.get(z);F===void 0&&(F=n.getUniformBlockIndex(Ct,z.name),St.set(z,F))}function Me(z,Ct){let F=h.get(Ct).get(z);f.get(Ct)!==F&&(n.uniformBlockBinding(Ct,F,z.__bindingPointIndex),f.set(Ct,F))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},et=null,dt={},u={},g=new WeakMap,y=[],p=null,m=!1,x=null,_=null,E=null,w=null,M=null,C=null,L=null,v=new Qt(0,0,0),T=0,H=!1,W=null,q=null,R=null,I=null,G=null,yt.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:$t,disable:Gt,bindFramebuffer:Zt,drawBuffers:D,useProgram:xt,setBlending:st,setMaterial:Nt,setFlipSided:At,setCullFace:A,setLineWidth:b,setPolygonOffset:X,setScissorTest:ut,activeTexture:ct,bindTexture:ft,unbindTexture:K,compressedTexImage2D:lt,compressedTexImage3D:Mt,texImage2D:Jt,texImage3D:Bt,updateUBOMapping:Ye,uniformBlockBinding:Me,texStorage2D:re,texStorage3D:qt,texSubImage2D:zt,texSubImage3D:Vt,compressedTexSubImage2D:ot,compressedTexSubImage3D:pe,scissor:ue,viewport:He,reset:wt}}function a_(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,h,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return u?new OffscreenCanvas(A,b):Oo("canvas")}function y(A,b,X,ut){let ct=1;if((A.width>ut||A.height>ut)&&(ct=ut/Math.max(A.width,A.height)),ct<1||b===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let ft=b?Ka:Math.floor,K=ft(ct*A.width),lt=ft(ct*A.height);h===void 0&&(h=g(K,lt));let Mt=X?g(K,lt):h;return Mt.width=K,Mt.height=lt,Mt.getContext("2d").drawImage(A,0,0,K,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+K+"x"+lt+")."),Mt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function p(A){return Yl(A.width)&&Yl(A.height)}function m(A){return a?!1:A.wrapS!==Oi||A.wrapT!==Oi||A.minFilter!==ai&&A.minFilter!==Li}function x(A,b){return A.generateMipmaps&&b&&A.minFilter!==ai&&A.minFilter!==Li}function _(A){n.generateMipmap(A)}function E(A,b,X,ut,ct=!1){if(a===!1)return b;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft=b;if(b===n.RED&&(X===n.FLOAT&&(ft=n.R32F),X===n.HALF_FLOAT&&(ft=n.R16F),X===n.UNSIGNED_BYTE&&(ft=n.R8)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ft=n.R8UI),X===n.UNSIGNED_SHORT&&(ft=n.R16UI),X===n.UNSIGNED_INT&&(ft=n.R32UI),X===n.BYTE&&(ft=n.R8I),X===n.SHORT&&(ft=n.R16I),X===n.INT&&(ft=n.R32I)),b===n.RG&&(X===n.FLOAT&&(ft=n.RG32F),X===n.HALF_FLOAT&&(ft=n.RG16F),X===n.UNSIGNED_BYTE&&(ft=n.RG8)),b===n.RGBA){let K=ct?Ya:Je.getTransfer(ut);X===n.FLOAT&&(ft=n.RGBA32F),X===n.HALF_FLOAT&&(ft=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ft=K===rn?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function w(A,b,X){return x(A,X)===!0||A.isFramebufferTexture&&A.minFilter!==ai&&A.minFilter!==Li?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function M(A){return A===ai||A===Fh||A===sl?n.NEAREST:n.LINEAR}function C(A){let b=A.target;b.removeEventListener("dispose",C),v(b),b.isVideoTexture&&f.delete(b)}function L(A){let b=A.target;b.removeEventListener("dispose",L),H(b)}function v(A){let b=i.get(A);if(b.__webglInit===void 0)return;let X=A.source,ut=d.get(X);if(ut){let ct=ut[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&T(A),Object.keys(ut).length===0&&d.delete(X)}i.remove(A)}function T(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let X=A.source,ut=d.get(X);delete ut[b.__cacheKey],o.memory.textures--}function H(A){let b=A.texture,X=i.get(A),ut=i.get(b);if(ut.__webglTexture!==void 0&&(n.deleteTexture(ut.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(X.__webglFramebuffer[ct]))for(let ft=0;ft<X.__webglFramebuffer[ct].length;ft++)n.deleteFramebuffer(X.__webglFramebuffer[ct][ft]);else n.deleteFramebuffer(X.__webglFramebuffer[ct]);X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer[ct])}else{if(Array.isArray(X.__webglFramebuffer))for(let ct=0;ct<X.__webglFramebuffer.length;ct++)n.deleteFramebuffer(X.__webglFramebuffer[ct]);else n.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&n.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let ct=0;ct<X.__webglColorRenderbuffer.length;ct++)X.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(X.__webglColorRenderbuffer[ct]);X.__webglDepthRenderbuffer&&n.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ct=0,ft=b.length;ct<ft;ct++){let K=i.get(b[ct]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(b[ct])}i.remove(b),i.remove(A)}let W=0;function q(){W=0}function R(){let A=W;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function I(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function G(A,b){let X=i.get(A);if(A.isVideoTexture&&Nt(A),A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){let ut=A.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(X,A,b);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function B(A,b){let X=i.get(A);if(A.version>0&&X.__version!==A.version){yt(X,A,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function J(A,b){let X=i.get(A);if(A.version>0&&X.__version!==A.version){yt(X,A,b);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function O(A,b){let X=i.get(A);if(A.version>0&&X.__version!==A.version){Tt(X,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}let V={[Uo]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[Wl]:n.MIRRORED_REPEAT},et={[ai]:n.NEAREST,[Fh]:n.NEAREST_MIPMAP_NEAREST,[sl]:n.NEAREST_MIPMAP_LINEAR,[Li]:n.LINEAR,[G0]:n.LINEAR_MIPMAP_NEAREST,[No]:n.LINEAR_MIPMAP_LINEAR},dt={[j0]:n.NEVER,[rm]:n.ALWAYS,[tm]:n.LESS,[Rd]:n.LEQUAL,[em]:n.EQUAL,[sm]:n.GEQUAL,[nm]:n.GREATER,[im]:n.NOTEQUAL};function Z(A,b,X){if(X?(n.texParameteri(A,n.TEXTURE_WRAP_S,V[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,V[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,V[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,et[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,et[b.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==Oi||b.wrapT!==Oi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,M(b.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,M(b.minFilter)),b.minFilter!==ai&&b.minFilter!==Li&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ut=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===ai||b.minFilter!==sl&&b.minFilter!==No||b.type===As&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===zo&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(A,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function Q(A,b){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));let ut=b.source,ct=d.get(ut);ct===void 0&&(ct={},d.set(ut,ct));let ft=I(b);if(ft!==A.__cacheKey){ct[ft]===void 0&&(ct[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ct[ft].usedTimes++;let K=ct[A.__cacheKey];K!==void 0&&(ct[A.__cacheKey].usedTimes--,K.usedTimes===0&&T(b)),A.__cacheKey=ft,A.__webglTexture=ct[ft].texture}return X}function yt(A,b,X){let ut=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ut=n.TEXTURE_3D);let ct=Q(A,b),ft=b.source;e.bindTexture(ut,A.__webglTexture,n.TEXTURE0+X);let K=i.get(ft);if(ft.version!==K.__version||ct===!0){e.activeTexture(n.TEXTURE0+X);let lt=Je.getPrimaries(Je.workingColorSpace),Mt=b.colorSpace===Ii?null:Je.getPrimaries(b.colorSpace),zt=b.colorSpace===Ii||lt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let Vt=m(b)&&p(b.image)===!1,ot=y(b.image,Vt,!1,s.maxTextureSize);ot=At(b,ot);let pe=p(ot)||a,re=r.convert(b.format,b.colorSpace),qt=r.convert(b.type),Jt=E(b.internalFormat,re,qt,b.colorSpace,b.isVideoTexture);Z(ut,b,pe);let Bt,ue=b.mipmaps,He=a&&b.isVideoTexture!==!0&&Jt!==wd,Ye=K.__version===void 0||ct===!0,Me=w(b,ot,pe);if(b.isDepthTexture)Jt=n.DEPTH_COMPONENT,a?b.type===As?Jt=n.DEPTH_COMPONENT32F:b.type===Rs?Jt=n.DEPTH_COMPONENT24:b.type===or?Jt=n.DEPTH24_STENCIL8:Jt=n.DEPTH_COMPONENT16:b.type===As&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===ar&&Jt===n.DEPTH_COMPONENT&&b.type!==Lf&&b.type!==Rs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Rs,qt=r.convert(b.type)),b.format===eo&&Jt===n.DEPTH_COMPONENT&&(Jt=n.DEPTH_STENCIL,b.type!==or&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=or,qt=r.convert(b.type))),Ye&&(He?e.texStorage2D(n.TEXTURE_2D,1,Jt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Jt,ot.width,ot.height,0,re,qt,null));else if(b.isDataTexture)if(ue.length>0&&pe){He&&Ye&&e.texStorage2D(n.TEXTURE_2D,Me,Jt,ue[0].width,ue[0].height);for(let wt=0,z=ue.length;wt<z;wt++)Bt=ue[wt],He?e.texSubImage2D(n.TEXTURE_2D,wt,0,0,Bt.width,Bt.height,re,qt,Bt.data):e.texImage2D(n.TEXTURE_2D,wt,Jt,Bt.width,Bt.height,0,re,qt,Bt.data);b.generateMipmaps=!1}else He?(Ye&&e.texStorage2D(n.TEXTURE_2D,Me,Jt,ot.width,ot.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,re,qt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Jt,ot.width,ot.height,0,re,qt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){He&&Ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Jt,ue[0].width,ue[0].height,ot.depth);for(let wt=0,z=ue.length;wt<z;wt++)Bt=ue[wt],b.format!==Bi?re!==null?He?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,Bt.width,Bt.height,ot.depth,re,Bt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,wt,Jt,Bt.width,Bt.height,ot.depth,0,Bt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?e.texSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,Bt.width,Bt.height,ot.depth,re,qt,Bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,wt,Jt,Bt.width,Bt.height,ot.depth,0,re,qt,Bt.data)}else{He&&Ye&&e.texStorage2D(n.TEXTURE_2D,Me,Jt,ue[0].width,ue[0].height);for(let wt=0,z=ue.length;wt<z;wt++)Bt=ue[wt],b.format!==Bi?re!==null?He?e.compressedTexSubImage2D(n.TEXTURE_2D,wt,0,0,Bt.width,Bt.height,re,Bt.data):e.compressedTexImage2D(n.TEXTURE_2D,wt,Jt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?e.texSubImage2D(n.TEXTURE_2D,wt,0,0,Bt.width,Bt.height,re,qt,Bt.data):e.texImage2D(n.TEXTURE_2D,wt,Jt,Bt.width,Bt.height,0,re,qt,Bt.data)}else if(b.isDataArrayTexture)He?(Ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Jt,ot.width,ot.height,ot.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,re,qt,ot.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Jt,ot.width,ot.height,ot.depth,0,re,qt,ot.data);else if(b.isData3DTexture)He?(Ye&&e.texStorage3D(n.TEXTURE_3D,Me,Jt,ot.width,ot.height,ot.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,re,qt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Jt,ot.width,ot.height,ot.depth,0,re,qt,ot.data);else if(b.isFramebufferTexture){if(Ye)if(He)e.texStorage2D(n.TEXTURE_2D,Me,Jt,ot.width,ot.height);else{let wt=ot.width,z=ot.height;for(let Ct=0;Ct<Me;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Jt,wt,z,0,re,qt,null),wt>>=1,z>>=1}}else if(ue.length>0&&pe){He&&Ye&&e.texStorage2D(n.TEXTURE_2D,Me,Jt,ue[0].width,ue[0].height);for(let wt=0,z=ue.length;wt<z;wt++)Bt=ue[wt],He?e.texSubImage2D(n.TEXTURE_2D,wt,0,0,re,qt,Bt):e.texImage2D(n.TEXTURE_2D,wt,Jt,re,qt,Bt);b.generateMipmaps=!1}else He?(Ye&&e.texStorage2D(n.TEXTURE_2D,Me,Jt,ot.width,ot.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,re,qt,ot)):e.texImage2D(n.TEXTURE_2D,0,Jt,re,qt,ot);x(b,pe)&&_(ut),K.__version=ft.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Tt(A,b,X){if(b.image.length!==6)return;let ut=Q(A,b),ct=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+X);let ft=i.get(ct);if(ct.version!==ft.__version||ut===!0){e.activeTexture(n.TEXTURE0+X);let K=Je.getPrimaries(Je.workingColorSpace),lt=b.colorSpace===Ii?null:Je.getPrimaries(b.colorSpace),Mt=b.colorSpace===Ii||K===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let zt=b.isCompressedTexture||b.image[0].isCompressedTexture,Vt=b.image[0]&&b.image[0].isDataTexture,ot=[];for(let wt=0;wt<6;wt++)!zt&&!Vt?ot[wt]=y(b.image[wt],!1,!0,s.maxCubemapSize):ot[wt]=Vt?b.image[wt].image:b.image[wt],ot[wt]=At(b,ot[wt]);let pe=ot[0],re=p(pe)||a,qt=r.convert(b.format,b.colorSpace),Jt=r.convert(b.type),Bt=E(b.internalFormat,qt,Jt,b.colorSpace),ue=a&&b.isVideoTexture!==!0,He=ft.__version===void 0||ut===!0,Ye=w(b,pe,re);Z(n.TEXTURE_CUBE_MAP,b,re);let Me;if(zt){ue&&He&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,Bt,pe.width,pe.height);for(let wt=0;wt<6;wt++){Me=ot[wt].mipmaps;for(let z=0;z<Me.length;z++){let Ct=Me[z];b.format!==Bi?qt!==null?ue?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,z,0,0,Ct.width,Ct.height,qt,Ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,z,Bt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,z,0,0,Ct.width,Ct.height,qt,Jt,Ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,z,Bt,Ct.width,Ct.height,0,qt,Jt,Ct.data)}}}else{Me=b.mipmaps,ue&&He&&(Me.length>0&&Ye++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,Bt,ot[0].width,ot[0].height));for(let wt=0;wt<6;wt++)if(Vt){ue?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ot[wt].width,ot[wt].height,qt,Jt,ot[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Bt,ot[wt].width,ot[wt].height,0,qt,Jt,ot[wt].data);for(let z=0;z<Me.length;z++){let St=Me[z].image[wt].image;ue?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,z+1,0,0,St.width,St.height,qt,Jt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,z+1,Bt,St.width,St.height,0,qt,Jt,St.data)}}else{ue?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,qt,Jt,ot[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Bt,qt,Jt,ot[wt]);for(let z=0;z<Me.length;z++){let Ct=Me[z];ue?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,z+1,0,0,qt,Jt,Ct.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,z+1,Bt,qt,Jt,Ct.image[wt])}}}x(b,re)&&_(n.TEXTURE_CUBE_MAP),ft.__version=ct.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Et(A,b,X,ut,ct,ft){let K=r.convert(X.format,X.colorSpace),lt=r.convert(X.type),Mt=E(X.internalFormat,K,lt,X.colorSpace);if(!i.get(b).__hasExternalTextures){let Vt=Math.max(1,b.width>>ft),ot=Math.max(1,b.height>>ft);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,ft,Mt,Vt,ot,b.depth,0,K,lt,null):e.texImage2D(ct,ft,Mt,Vt,ot,0,K,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),st(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,ct,i.get(X).__webglTexture,0,_t(b)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,ct,i.get(X).__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(A,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let ut=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(X||st(b)){let ct=b.depthTexture;ct&&ct.isDepthTexture&&(ct.type===As?ut=n.DEPTH_COMPONENT32F:ct.type===Rs&&(ut=n.DEPTH_COMPONENT24));let ft=_t(b);st(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,ut,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,ut,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,ut,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let ut=_t(b);X&&st(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,n.DEPTH24_STENCIL8,b.width,b.height):st(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let ut=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ct=0;ct<ut.length;ct++){let ft=ut[ct],K=r.convert(ft.format,ft.colorSpace),lt=r.convert(ft.type),Mt=E(ft.internalFormat,K,lt,ft.colorSpace),zt=_t(b);X&&st(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Mt,b.width,b.height):st(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,Mt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let ut=i.get(b.depthTexture).__webglTexture,ct=_t(b);if(b.depthTexture.format===ar)st(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(b.depthTexture.format===eo)st(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Gt(A){let b=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");$t(b.__webglFramebuffer,A)}else if(X){b.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ut]),b.__webglDepthbuffer[ut]=n.createRenderbuffer(),Ot(b.__webglDepthbuffer[ut],A,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),Ot(b.__webglDepthbuffer,A,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(A,b,X){let ut=i.get(A);b!==void 0&&Et(ut.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Gt(A)}function D(A){let b=A.texture,X=i.get(A),ut=i.get(b);A.addEventListener("dispose",L),A.isWebGLMultipleRenderTargets!==!0&&(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=b.version,o.memory.textures++);let ct=A.isWebGLCubeRenderTarget===!0,ft=A.isWebGLMultipleRenderTargets===!0,K=p(A)||a;if(ct){X.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(a&&b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[lt]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)X.__webglFramebuffer[lt][Mt]=n.createFramebuffer()}else X.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)X.__webglFramebuffer[lt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ft)if(s.drawBuffers){let lt=A.texture;for(let Mt=0,zt=lt.length;Mt<zt;Mt++){let Vt=i.get(lt[Mt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&st(A)===!1){let lt=ft?b:[b];X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Mt=0;Mt<lt.length;Mt++){let zt=lt[Mt];X.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Mt]);let Vt=r.convert(zt.format,zt.colorSpace),ot=r.convert(zt.type),pe=E(zt.internalFormat,Vt,ot,zt.colorSpace,A.isXRRenderTarget===!0),re=_t(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,pe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,X.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Z(n.TEXTURE_CUBE_MAP,b,K);for(let lt=0;lt<6;lt++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)Et(X.__webglFramebuffer[lt][Mt],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt);else Et(X.__webglFramebuffer[lt],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);x(b,K)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){let lt=A.texture;for(let Mt=0,zt=lt.length;Mt<zt;Mt++){let Vt=lt[Mt],ot=i.get(Vt);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),Z(n.TEXTURE_2D,Vt,K),Et(X.__webglFramebuffer,A,Vt,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,0),x(Vt,K)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?lt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,ut.__webglTexture),Z(lt,b,K),a&&b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)Et(X.__webglFramebuffer[Mt],A,b,n.COLOR_ATTACHMENT0,lt,Mt);else Et(X.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,lt,0);x(b,K)&&_(lt),e.unbindTexture()}A.depthBuffer&&Gt(A)}function xt(A){let b=p(A)||a,X=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ut=0,ct=X.length;ut<ct;ut++){let ft=X[ut];if(x(ft,b)){let K=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,lt=i.get(ft).__webglTexture;e.bindTexture(K,lt),_(K),e.unbindTexture()}}}function rt(A){if(a&&A.samples>0&&st(A)===!1){let b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],X=A.width,ut=A.height,ct=n.COLOR_BUFFER_BIT,ft=[],K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(A),Mt=A.isWebGLMultipleRenderTargets===!0;if(Mt)for(let zt=0;zt<b.length;zt++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let zt=0;zt<b.length;zt++){ft.push(n.COLOR_ATTACHMENT0+zt),A.depthBuffer&&ft.push(K);let Vt=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(Vt===!1&&(A.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),Mt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[zt]),Vt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[K]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[K])),Mt){let ot=i.get(b[zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,X,ut,0,0,X,ut,ct,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let zt=0;zt<b.length;zt++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[zt]);let Vt=i.get(b[zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function _t(A){return Math.min(s.maxSamples,A.samples)}function st(A){let b=i.get(A);return a&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Nt(A){let b=o.render.frame;f.get(A)!==b&&(f.set(A,b),A.update())}function At(A,b){let X=A.colorSpace,ut=A.format,ct=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===ql||X!==cs&&X!==Ii&&(Je.getTransfer(X)===rn?a===!1?t.has("EXT_sRGB")===!0&&ut===Bi?(A.format=ql,A.minFilter=Li,A.generateMipmaps=!1):b=Qa.sRGBToLinear(b):(ut!==Bi||ct!==Is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}this.allocateTextureUnit=R,this.resetTextureUnits=q,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=O,this.rebindTextures=Zt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=st}function c_(n,t,e){let i=e.isWebGL2;function s(r,o=Ii){let a,c=Je.getTransfer(o);if(r===Is)return n.UNSIGNED_BYTE;if(r===Ed)return n.UNSIGNED_SHORT_4_4_4_4;if(r===vd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===k0)return n.BYTE;if(r===V0)return n.SHORT;if(r===Lf)return n.UNSIGNED_SHORT;if(r===xd)return n.INT;if(r===Rs)return n.UNSIGNED_INT;if(r===As)return n.FLOAT;if(r===zo)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===W0)return n.ALPHA;if(r===Bi)return n.RGBA;if(r===X0)return n.LUMINANCE;if(r===q0)return n.LUMINANCE_ALPHA;if(r===ar)return n.DEPTH_COMPONENT;if(r===eo)return n.DEPTH_STENCIL;if(r===ql)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Y0)return n.RED;if(r===Md)return n.RED_INTEGER;if(r===Z0)return n.RG;if(r===bd)return n.RG_INTEGER;if(r===Td)return n.RGBA_INTEGER;if(r===rl||r===ol||r===al||r===cl)if(c===rn)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===rl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===cl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===rl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ol)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===al)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===cl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Oh||r===Bh||r===Gh||r===kh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Oh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Bh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===kh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===wd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Vh||r===Wh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Vh)return c===rn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Wh)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xh||r===qh||r===Yh||r===Zh||r===Jh||r===$h||r===Kh||r===Qh||r===jh||r===tu||r===eu||r===nu||r===iu||r===su)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Xh)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qh)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yh)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Zh)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Jh)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===$h)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kh)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qh)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jh)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===tu)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===eu)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===nu)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===iu)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===su)return c===rn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ll||r===ru||r===ou)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ll)return c===rn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ru)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ou)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===J0||r===au||r===cu||r===lu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ll)return a.COMPRESSED_RED_RGTC1_EXT;if(r===au)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===cu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===lu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===or?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var af=class extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},N=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},l_={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new N,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new N,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new N,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new N;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},cf=class extends Us{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,d=null,u=null,g=null,y=e.getContextAttributes(),p=null,m=null,x=[],_=[],E=new ht,w=null,M=new ci;M.layers.enable(1),M.viewport=new zn;let C=new ci;C.layers.enable(2),C.viewport=new zn;let L=[M,C],v=new af;v.layers.enable(1),v.layers.enable(2);let T=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=x[Z];return Q===void 0&&(Q=new Io,x[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=x[Z];return Q===void 0&&(Q=new Io,x[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=x[Z];return Q===void 0&&(Q=new Io,x[Z]=Q),Q.getHandSpace()};function W(Z){let Q=_.indexOf(Z.inputSource);if(Q===-1)return;let yt=x[Q];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,l||o),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",R);for(let Z=0;Z<x.length;Z++){let Q=_[Z];Q!==null&&(_[Z]=null,x[Z].disconnect(Q))}T=null,H=null,t.setRenderTarget(p),u=null,d=null,h=null,s=null,m=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",q),s.addEventListener("inputsourceschange",R),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Q={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),m=new ls(u.framebufferWidth,u.framebufferHeight,{format:Bi,type:Is,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let Q=null,yt=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=y.stencil?eo:ar,yt=y.stencil?or:Rs);let Et={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new ls(d.textureWidth,d.textureHeight,{format:Bi,type:Is,depthTexture:new ac(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Ot=t.properties.get(m);Ot.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(Z){for(let Q=0;Q<Z.removed.length;Q++){let yt=Z.removed[Q],Tt=_.indexOf(yt);Tt>=0&&(_[Tt]=null,x[Tt].disconnect(yt))}for(let Q=0;Q<Z.added.length;Q++){let yt=Z.added[Q],Tt=_.indexOf(yt);if(Tt===-1){for(let Ot=0;Ot<x.length;Ot++)if(Ot>=_.length){_.push(yt),Tt=Ot;break}else if(_[Ot]===null){_[Ot]=yt,Tt=Ot;break}if(Tt===-1)break}let Et=x[Tt];Et&&Et.connect(yt)}}let I=new S,G=new S;function B(Z,Q,yt){I.setFromMatrixPosition(Q.matrixWorld),G.setFromMatrixPosition(yt.matrixWorld);let Tt=I.distanceTo(G),Et=Q.projectionMatrix.elements,Ot=yt.projectionMatrix.elements,$t=Et[14]/(Et[10]-1),Gt=Et[14]/(Et[10]+1),Zt=(Et[9]+1)/Et[5],D=(Et[9]-1)/Et[5],xt=(Et[8]-1)/Et[0],rt=(Ot[8]+1)/Ot[0],_t=$t*xt,st=$t*rt,Nt=Tt/(-xt+rt),At=Nt*-xt;Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(At),Z.translateZ(Nt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let A=$t+Nt,b=Gt+Nt,X=_t-At,ut=st+(Tt-At),ct=Zt*Gt/b*A,ft=D*Gt/b*A;Z.projectionMatrix.makePerspective(X,ut,ct,ft,A,b),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function J(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;v.near=C.near=M.near=Z.near,v.far=C.far=M.far=Z.far,(T!==v.near||H!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,H=v.far);let Q=Z.parent,yt=v.cameras;J(v,Q);for(let Tt=0;Tt<yt.length;Tt++)J(yt[Tt],Q);yt.length===2?B(v,M,C):v.projectionMatrix.copy(M.projectionMatrix),O(Z,v,Q)};function O(Z,Q,yt){yt===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)};let V=null;function et(Z,Q){if(f=Q.getViewerPose(l||o),g=Q,f!==null){let yt=f.views;u!==null&&(t.setRenderTargetFramebuffer(m,u.framebuffer),t.setRenderTarget(m));let Tt=!1;yt.length!==v.cameras.length&&(v.cameras.length=0,Tt=!0);for(let Et=0;Et<yt.length;Et++){let Ot=yt[Et],$t=null;if(u!==null)$t=u.getViewport(Ot);else{let Zt=h.getViewSubImage(d,Ot);$t=Zt.viewport,Et===0&&(t.setRenderTargetTextures(m,Zt.colorTexture,d.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(m))}let Gt=L[Et];Gt===void 0&&(Gt=new ci,Gt.layers.enable(Et),Gt.viewport=new zn,L[Et]=Gt),Gt.matrix.fromArray(Ot.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ot.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set($t.x,$t.y,$t.width,$t.height),Et===0&&(v.matrix.copy(Gt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Tt===!0&&v.cameras.push(Gt)}}for(let yt=0;yt<x.length;yt++){let Tt=_[yt],Et=x[yt];Tt!==null&&Et!==void 0&&Et.update(Tt,Q,l||o)}V&&V(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let dt=new Id;dt.setAnimationLoop(et),this.setAnimationLoop=function(Z){V=Z},this.dispose=function(){}}};function f_(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Ld(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,_,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),f(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ei&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ei&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function h_(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,_){let E=_.program;i.uniformBlockBinding(x,E)}function l(x,_){let E=s[x.id];E===void 0&&(g(x),E=f(x),s[x.id]=E,x.addEventListener("dispose",p));let w=_.program;i.updateUBOMapping(x,w);let M=t.render.frame;r[x.id]!==M&&(d(x),r[x.id]=M)}function f(x){let _=h();x.__bindingPointIndex=_;let E=n.createBuffer(),w=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,E),E}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],E=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,C=E.length;M<C;M++){let L=Array.isArray(E[M])?E[M]:[E[M]];for(let v=0,T=L.length;v<T;v++){let H=L[v];if(u(H,M,v,w)===!0){let W=H.__offset,q=Array.isArray(H.value)?H.value:[H.value],R=0;for(let I=0;I<q.length;I++){let G=q[I],B=y(G);typeof G=="number"||typeof G=="boolean"?(H.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,W+R,H.__data)):G.isMatrix3?(H.__data[0]=G.elements[0],H.__data[1]=G.elements[1],H.__data[2]=G.elements[2],H.__data[3]=0,H.__data[4]=G.elements[3],H.__data[5]=G.elements[4],H.__data[6]=G.elements[5],H.__data[7]=0,H.__data[8]=G.elements[6],H.__data[9]=G.elements[7],H.__data[10]=G.elements[8],H.__data[11]=0):(G.toArray(H.__data,R),R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,H.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,_,E,w){let M=x.value,C=_+"_"+E;if(w[C]===void 0)return typeof M=="number"||typeof M=="boolean"?w[C]=M:w[C]=M.clone(),!0;{let L=w[C];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return w[C]=M,!0}else if(L.equals(M)===!1)return L.copy(M),!0}return!1}function g(x){let _=x.uniforms,E=0,w=16;for(let C=0,L=_.length;C<L;C++){let v=Array.isArray(_[C])?_[C]:[_[C]];for(let T=0,H=v.length;T<H;T++){let W=v[T],q=Array.isArray(W.value)?W.value:[W.value];for(let R=0,I=q.length;R<I;R++){let G=q[R],B=y(G),J=E%w;J!==0&&w-J<B.boundary&&(E+=w-J),W.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=E,E+=B.storage}}}let M=E%w;return M>0&&(E+=w-M),x.__size=E,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let E=o.indexOf(_.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Vo=class{constructor(t={}){let{canvas:e=Em(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let u=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this._useLegacyLights=!1,this.toneMapping=Ls,this.toneMappingExposure=1;let _=this,E=!1,w=0,M=0,C=null,L=-1,v=null,T=new zn,H=new zn,W=null,q=new Qt(0),R=0,I=e.width,G=e.height,B=1,J=null,O=null,V=new zn(0,0,I,G),et=new zn(0,0,I,G),dt=!1,Z=new ko,Q=!1,yt=!1,Tt=null,Et=new We,Ot=new ht,$t=new S,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Zt(){return C===null?B:1}let D=i;function xt(P,Y){for(let tt=0;tt<P.length;tt++){let it=P[tt],j=e.getContext(it,Y);if(j!==null)return j}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),D===null){let Y=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&Y.shift(),D=xt(Y,P),D===null)throw xt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let rt,_t,st,Nt,At,A,b,X,ut,ct,ft,K,lt,Mt,zt,Vt,ot,pe,re,qt,Jt,Bt,ue,He;function Ye(){rt=new Pg(D),_t=new Tg(D,rt,t),rt.init(_t),Bt=new c_(D,rt,_t),st=new o_(D,rt,_t),Nt=new Dg(D),At=new Zy,A=new a_(D,rt,st,At,_t,Bt,Nt),b=new Sg(_),X=new Cg(_),ut=new Gm(D,_t),ue=new Mg(D,rt,ut,_t),ct=new Lg(D,ut,Nt,ue),ft=new zg(D,ct,ut,Nt),re=new Ng(D,_t,A),Vt=new wg(At),K=new Yy(_,b,X,rt,_t,ue,Vt),lt=new f_(_,At),Mt=new $y,zt=new n_(rt,_t),pe=new vg(_,b,X,st,ft,d,c),ot=new r_(_,ft,_t),He=new h_(D,Nt,_t,st),qt=new bg(D,rt,Nt,_t),Jt=new Ig(D,rt,Nt,_t),Nt.programs=K.programs,_.capabilities=_t,_.extensions=rt,_.properties=At,_.renderLists=Mt,_.shadowMap=ot,_.state=st,_.info=Nt}Ye();let Me=new cf(_,D);this.xr=Me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=rt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=rt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(I,G,!1))},this.getSize=function(P){return P.set(I,G)},this.setSize=function(P,Y,tt=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=P,G=Y,e.width=Math.floor(P*B),e.height=Math.floor(Y*B),tt===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(I*B,G*B).floor()},this.setDrawingBufferSize=function(P,Y,tt){I=P,G=Y,B=tt,e.width=Math.floor(P*tt),e.height=Math.floor(Y*tt),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(V)},this.setViewport=function(P,Y,tt,it){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,Y,tt,it),st.viewport(T.copy(V).multiplyScalar(B).floor())},this.getScissor=function(P){return P.copy(et)},this.setScissor=function(P,Y,tt,it){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,Y,tt,it),st.scissor(H.copy(et).multiplyScalar(B).floor())},this.getScissorTest=function(){return dt},this.setScissorTest=function(P){st.setScissorTest(dt=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){O=P},this.getClearColor=function(P){return P.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor.apply(pe,arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha.apply(pe,arguments)},this.clear=function(P=!0,Y=!0,tt=!0){let it=0;if(P){let j=!1;if(C!==null){let Ft=C.texture.format;j=Ft===Td||Ft===bd||Ft===Md}if(j){let Ft=C.texture.type,Kt=Ft===Is||Ft===Rs||Ft===Lf||Ft===or||Ft===Ed||Ft===vd,oe=pe.getClearColor(),fe=pe.getClearAlpha(),Se=oe.r,me=oe.g,_e=oe.b;Kt?(u[0]=Se,u[1]=me,u[2]=_e,u[3]=fe,D.clearBufferuiv(D.COLOR,0,u)):(g[0]=Se,g[1]=me,g[2]=_e,g[3]=fe,D.clearBufferiv(D.COLOR,0,g))}else it|=D.COLOR_BUFFER_BIT}Y&&(it|=D.DEPTH_BUFFER_BIT),tt&&(it|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Mt.dispose(),zt.dispose(),At.dispose(),b.dispose(),X.dispose(),ft.dispose(),ue.dispose(),He.dispose(),K.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Yt),Me.removeEventListener("sessionend",Ut),Tt&&(Tt.dispose(),Tt=null),se.stop()};function wt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let P=Nt.autoReset,Y=ot.enabled,tt=ot.autoUpdate,it=ot.needsUpdate,j=ot.type;Ye(),Nt.autoReset=P,ot.enabled=Y,ot.autoUpdate=tt,ot.needsUpdate=it,ot.type=j}function Ct(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function St(P){let Y=P.target;Y.removeEventListener("dispose",St),F(Y)}function F(P){k(P),At.remove(P)}function k(P){let Y=At.get(P).programs;Y!==void 0&&(Y.forEach(function(tt){K.releaseProgram(tt)}),P.isShaderMaterial&&K.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,tt,it,j,Ft){Y===null&&(Y=Gt);let Kt=j.isMesh&&j.matrixWorld.determinant()<0,oe=s0(P,Y,tt,it,j);st.setMaterial(it,Kt);let fe=tt.index,Se=1;if(it.wireframe===!0){if(fe=ct.getWireframeAttribute(tt),fe===void 0)return;Se=2}let me=tt.drawRange,_e=tt.attributes.position,vn=me.start*Se,vi=(me.start+me.count)*Se;Ft!==null&&(vn=Math.max(vn,Ft.start*Se),vi=Math.min(vi,(Ft.start+Ft.count)*Se)),fe!==null?(vn=Math.max(vn,0),vi=Math.min(vi,fe.count)):_e!=null&&(vn=Math.max(vn,0),vi=Math.min(vi,_e.count));let Hn=vi-vn;if(Hn<0||Hn===1/0)return;ue.setup(j,it,oe,tt,fe);let ji,hn=qt;if(fe!==null&&(ji=ut.get(fe),hn=Jt,hn.setIndex(ji)),j.isMesh)it.wireframe===!0?(st.setLineWidth(it.wireframeLinewidth*Zt()),hn.setMode(D.LINES)):hn.setMode(D.TRIANGLES);else if(j.isLine){let Ce=it.linewidth;Ce===void 0&&(Ce=1),st.setLineWidth(Ce*Zt()),j.isLineSegments?hn.setMode(D.LINES):j.isLineLoop?hn.setMode(D.LINE_LOOP):hn.setMode(D.LINE_STRIP)}else j.isPoints?hn.setMode(D.POINTS):j.isSprite&&hn.setMode(D.TRIANGLES);if(j.isBatchedMesh)hn.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)hn.renderInstances(vn,Hn,j.count);else if(tt.isInstancedBufferGeometry){let Ce=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,tl=Math.min(tt.instanceCount,Ce);hn.renderInstances(vn,Hn,tl)}else hn.render(vn,Hn)};function nt(P,Y,tt){P.transparent===!0&&P.side===de&&P.forceSinglePass===!1?(P.side=ei,P.needsUpdate=!0,si(P,Y,tt),P.side=Hs,P.needsUpdate=!0,si(P,Y,tt),P.side=de):si(P,Y,tt)}this.compile=function(P,Y,tt=null){tt===null&&(tt=P),p=zt.get(tt),p.init(),x.push(p),tt.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),P!==tt&&P.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights(_._useLegacyLights);let it=new Set;return P.traverse(function(j){let Ft=j.material;if(Ft)if(Array.isArray(Ft))for(let Kt=0;Kt<Ft.length;Kt++){let oe=Ft[Kt];nt(oe,tt,j),it.add(oe)}else nt(Ft,tt,j),it.add(Ft)}),x.pop(),p=null,it},this.compileAsync=function(P,Y,tt=null){let it=this.compile(P,Y,tt);return new Promise(j=>{function Ft(){if(it.forEach(function(Kt){At.get(Kt).currentProgram.isReady()&&it.delete(Kt)}),it.size===0){j(P);return}setTimeout(Ft,10)}rt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let pt=null;function Dt(P){pt&&pt(P)}function Yt(){se.stop()}function Ut(){se.start()}let se=new Id;se.setAnimationLoop(Dt),typeof self<"u"&&se.setContext(self),this.setAnimationLoop=function(P){pt=P,Me.setAnimationLoop(P),P===null?se.stop():se.start()},Me.addEventListener("sessionstart",Yt),Me.addEventListener("sessionend",Ut),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Y),Y=Me.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,Y,C),p=zt.get(P,x.length),p.init(),x.push(p),Et.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z.setFromProjectionMatrix(Et),yt=this.localClippingEnabled,Q=Vt.init(this.clippingPlanes,yt),y=Mt.get(P,m.length),y.init(),m.push(y),ce(P,Y,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(J,O),this.info.render.frame++,Q===!0&&Vt.beginShadows();let tt=p.state.shadowsArray;if(ot.render(tt,P,Y),Q===!0&&Vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),pe.render(y,P),p.setupLights(_._useLegacyLights),Y.isArrayCamera){let it=Y.cameras;for(let j=0,Ft=it.length;j<Ft;j++){let Kt=it[j];we(y,P,Kt,Kt.viewport)}}else we(y,P,Y);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(_,P,Y),ue.resetDefaultState(),L=-1,v=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function ce(P,Y,tt,it){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)tt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){it&&$t.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);let Kt=ft.update(P),oe=P.material;oe.visible&&y.push(P,Kt,oe,tt,$t.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){let Kt=ft.update(P),oe=P.material;if(it&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),$t.copy(P.boundingSphere.center)):(Kt.boundingSphere===null&&Kt.computeBoundingSphere(),$t.copy(Kt.boundingSphere.center)),$t.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(oe)){let fe=Kt.groups;for(let Se=0,me=fe.length;Se<me;Se++){let _e=fe[Se],vn=oe[_e.materialIndex];vn&&vn.visible&&y.push(P,Kt,vn,tt,$t.z,_e)}}else oe.visible&&y.push(P,Kt,oe,tt,$t.z,null)}}let Ft=P.children;for(let Kt=0,oe=Ft.length;Kt<oe;Kt++)ce(Ft[Kt],Y,tt,it)}function we(P,Y,tt,it){let j=P.opaque,Ft=P.transmissive,Kt=P.transparent;p.setupLightsView(tt),Q===!0&&Vt.setGlobalState(_.clippingPlanes,tt),Ft.length>0&&gn(j,Ft,Y,tt),it&&st.viewport(T.copy(it)),j.length>0&&en(j,Y,tt),Ft.length>0&&en(Ft,Y,tt),Kt.length>0&&en(Kt,Y,tt),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function gn(P,Y,tt,it){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;let Ft=_t.isWebGL2;Tt===null&&(Tt=new ls(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")?zo:Is,minFilter:No,samples:Ft?4:0})),_.getDrawingBufferSize(Ot),Ft?Tt.setSize(Ot.x,Ot.y):Tt.setSize(Ka(Ot.x),Ka(Ot.y));let Kt=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(q),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear();let oe=_.toneMapping;_.toneMapping=Ls,en(P,tt,it),A.updateMultisampleRenderTarget(Tt),A.updateRenderTargetMipmap(Tt);let fe=!1;for(let Se=0,me=Y.length;Se<me;Se++){let _e=Y[Se],vn=_e.object,vi=_e.geometry,Hn=_e.material,ji=_e.group;if(Hn.side===de&&vn.layers.test(it.layers)){let hn=Hn.side;Hn.side=ei,Hn.needsUpdate=!0,Pn(vn,tt,it,vi,Hn,ji),Hn.side=hn,Hn.needsUpdate=!0,fe=!0}}fe===!0&&(A.updateMultisampleRenderTarget(Tt),A.updateRenderTargetMipmap(Tt)),_.setRenderTarget(Kt),_.setClearColor(q,R),_.toneMapping=oe}function en(P,Y,tt){let it=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,Ft=P.length;j<Ft;j++){let Kt=P[j],oe=Kt.object,fe=Kt.geometry,Se=it===null?Kt.material:it,me=Kt.group;oe.layers.test(tt.layers)&&Pn(oe,Y,tt,fe,Se,me)}}function Pn(P,Y,tt,it,j,Ft){P.onBeforeRender(_,Y,tt,it,j,Ft),P.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(_,Y,tt,it,P,Ft),j.transparent===!0&&j.side===de&&j.forceSinglePass===!1?(j.side=ei,j.needsUpdate=!0,_.renderBufferDirect(tt,Y,it,j,P,Ft),j.side=Hs,j.needsUpdate=!0,_.renderBufferDirect(tt,Y,it,j,P,Ft),j.side=de):_.renderBufferDirect(tt,Y,it,j,P,Ft),P.onAfterRender(_,Y,tt,it,j,Ft)}function si(P,Y,tt){Y.isScene!==!0&&(Y=Gt);let it=At.get(P),j=p.state.lights,Ft=p.state.shadowsArray,Kt=j.state.version,oe=K.getParameters(P,j.state,Ft,Y,tt),fe=K.getProgramCacheKey(oe),Se=it.programs;it.environment=P.isMeshStandardMaterial?Y.environment:null,it.fog=Y.fog,it.envMap=(P.isMeshStandardMaterial?X:b).get(P.envMap||it.environment),Se===void 0&&(P.addEventListener("dispose",St),Se=new Map,it.programs=Se);let me=Se.get(fe);if(me!==void 0){if(it.currentProgram===me&&it.lightsStateVersion===Kt)return $s(P,oe),me}else oe.uniforms=K.getUniforms(P),P.onBuild(tt,oe,_),P.onBeforeCompile(oe,_),me=K.acquireProgram(oe,fe),Se.set(fe,me),it.uniforms=oe.uniforms;let _e=it.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(_e.clippingPlanes=Vt.uniform),$s(P,oe),it.needsLights=o0(P),it.lightsStateVersion=Kt,it.needsLights&&(_e.ambientLightColor.value=j.state.ambient,_e.lightProbe.value=j.state.probe,_e.directionalLights.value=j.state.directional,_e.directionalLightShadows.value=j.state.directionalShadow,_e.spotLights.value=j.state.spot,_e.spotLightShadows.value=j.state.spotShadow,_e.rectAreaLights.value=j.state.rectArea,_e.ltc_1.value=j.state.rectAreaLTC1,_e.ltc_2.value=j.state.rectAreaLTC2,_e.pointLights.value=j.state.point,_e.pointLightShadows.value=j.state.pointShadow,_e.hemisphereLights.value=j.state.hemi,_e.directionalShadowMap.value=j.state.directionalShadowMap,_e.directionalShadowMatrix.value=j.state.directionalShadowMatrix,_e.spotShadowMap.value=j.state.spotShadowMap,_e.spotLightMatrix.value=j.state.spotLightMatrix,_e.spotLightMap.value=j.state.spotLightMap,_e.pointShadowMap.value=j.state.pointShadowMap,_e.pointShadowMatrix.value=j.state.pointShadowMatrix),it.currentProgram=me,it.uniformsList=null,me}function Tr(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=Qr.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function $s(P,Y){let tt=At.get(P);tt.outputColorSpace=Y.outputColorSpace,tt.batching=Y.batching,tt.instancing=Y.instancing,tt.instancingColor=Y.instancingColor,tt.skinning=Y.skinning,tt.morphTargets=Y.morphTargets,tt.morphNormals=Y.morphNormals,tt.morphColors=Y.morphColors,tt.morphTargetsCount=Y.morphTargetsCount,tt.numClippingPlanes=Y.numClippingPlanes,tt.numIntersection=Y.numClipIntersection,tt.vertexAlphas=Y.vertexAlphas,tt.vertexTangents=Y.vertexTangents,tt.toneMapping=Y.toneMapping}function s0(P,Y,tt,it,j){Y.isScene!==!0&&(Y=Gt),A.resetTextureUnits();let Ft=Y.fog,Kt=it.isMeshStandardMaterial?Y.environment:null,oe=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:cs,fe=(it.isMeshStandardMaterial?X:b).get(it.envMap||Kt),Se=it.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,me=!!tt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),_e=!!tt.morphAttributes.position,vn=!!tt.morphAttributes.normal,vi=!!tt.morphAttributes.color,Hn=Ls;it.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Hn=_.toneMapping);let ji=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,hn=ji!==void 0?ji.length:0,Ce=At.get(it),tl=p.state.lights;if(Q===!0&&(yt===!0||P!==v)){let Ci=P===v&&it.id===L;Vt.setState(it,P,Ci)}let yn=!1;it.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==tl.state.version||Ce.outputColorSpace!==oe||j.isBatchedMesh&&Ce.batching===!1||!j.isBatchedMesh&&Ce.batching===!0||j.isInstancedMesh&&Ce.instancing===!1||!j.isInstancedMesh&&Ce.instancing===!0||j.isSkinnedMesh&&Ce.skinning===!1||!j.isSkinnedMesh&&Ce.skinning===!0||j.isInstancedMesh&&Ce.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ce.instancingColor===!1&&j.instanceColor!==null||Ce.envMap!==fe||it.fog===!0&&Ce.fog!==Ft||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Vt.numPlanes||Ce.numIntersection!==Vt.numIntersection)||Ce.vertexAlphas!==Se||Ce.vertexTangents!==me||Ce.morphTargets!==_e||Ce.morphNormals!==vn||Ce.morphColors!==vi||Ce.toneMapping!==Hn||_t.isWebGL2===!0&&Ce.morphTargetsCount!==hn)&&(yn=!0):(yn=!0,Ce.__version=it.version);let Ks=Ce.currentProgram;yn===!0&&(Ks=si(it,Y,j));let Ph=!1,Eo=!1,el=!1,Qn=Ks.getUniforms(),Qs=Ce.uniforms;if(st.useProgram(Ks.program)&&(Ph=!0,Eo=!0,el=!0),it.id!==L&&(L=it.id,Eo=!0),Ph||v!==P){Qn.setValue(D,"projectionMatrix",P.projectionMatrix),Qn.setValue(D,"viewMatrix",P.matrixWorldInverse);let Ci=Qn.map.cameraPosition;Ci!==void 0&&Ci.setValue(D,$t.setFromMatrixPosition(P.matrixWorld)),_t.logarithmicDepthBuffer&&Qn.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Qn.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,Eo=!0,el=!0)}if(j.isSkinnedMesh){Qn.setOptional(D,j,"bindMatrix"),Qn.setOptional(D,j,"bindMatrixInverse");let Ci=j.skeleton;Ci&&(_t.floatVertexTextures?(Ci.boneTexture===null&&Ci.computeBoneTexture(),Qn.setValue(D,"boneTexture",Ci.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(Qn.setOptional(D,j,"batchingTexture"),Qn.setValue(D,"batchingTexture",j._matricesTexture,A));let nl=tt.morphAttributes;if((nl.position!==void 0||nl.normal!==void 0||nl.color!==void 0&&_t.isWebGL2===!0)&&re.update(j,tt,Ks),(Eo||Ce.receiveShadow!==j.receiveShadow)&&(Ce.receiveShadow=j.receiveShadow,Qn.setValue(D,"receiveShadow",j.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Qs.envMap.value=fe,Qs.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),Eo&&(Qn.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ce.needsLights&&r0(Qs,el),Ft&&it.fog===!0&&lt.refreshFogUniforms(Qs,Ft),lt.refreshMaterialUniforms(Qs,it,B,G,Tt),Qr.upload(D,Tr(Ce),Qs,A)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Qr.upload(D,Tr(Ce),Qs,A),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Qn.setValue(D,"center",j.center),Qn.setValue(D,"modelViewMatrix",j.modelViewMatrix),Qn.setValue(D,"normalMatrix",j.normalMatrix),Qn.setValue(D,"modelMatrix",j.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Ci=it.uniformsGroups;for(let il=0,a0=Ci.length;il<a0;il++)if(_t.isWebGL2){let Lh=Ci[il];He.update(Lh,Ks),He.bind(Lh,Ks)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ks}function r0(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function o0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,Y,tt){At.get(P.texture).__webglTexture=Y,At.get(P.depthTexture).__webglTexture=tt;let it=At.get(P);it.__hasExternalTextures=!0,it.__hasExternalTextures&&(it.__autoAllocateDepthBuffer=tt===void 0,it.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,Y){let tt=At.get(P);tt.__webglFramebuffer=Y,tt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,tt=0){C=P,w=Y,M=tt;let it=!0,j=null,Ft=!1,Kt=!1;if(P){let fe=At.get(P);fe.__useDefaultFramebuffer!==void 0?(st.bindFramebuffer(D.FRAMEBUFFER,null),it=!1):fe.__webglFramebuffer===void 0?A.setupRenderTarget(P):fe.__hasExternalTextures&&A.rebindTextures(P,At.get(P.texture).__webglTexture,At.get(P.depthTexture).__webglTexture);let Se=P.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(Kt=!0);let me=At.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(me[Y])?j=me[Y][tt]:j=me[Y],Ft=!0):_t.isWebGL2&&P.samples>0&&A.useMultisampledRTT(P)===!1?j=At.get(P).__webglMultisampledFramebuffer:Array.isArray(me)?j=me[tt]:j=me,T.copy(P.viewport),H.copy(P.scissor),W=P.scissorTest}else T.copy(V).multiplyScalar(B).floor(),H.copy(et).multiplyScalar(B).floor(),W=dt;if(st.bindFramebuffer(D.FRAMEBUFFER,j)&&_t.drawBuffers&&it&&st.drawBuffers(P,j),st.viewport(T),st.scissor(H),st.setScissorTest(W),Ft){let fe=At.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe.__webglTexture,tt)}else if(Kt){let fe=At.get(P.texture),Se=Y||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.__webglTexture,tt||0,Se)}L=-1},this.readRenderTargetPixels=function(P,Y,tt,it,j,Ft,Kt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=At.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Kt!==void 0&&(oe=oe[Kt]),oe){st.bindFramebuffer(D.FRAMEBUFFER,oe);try{let fe=P.texture,Se=fe.format,me=fe.type;if(Se!==Bi&&Bt.convert(Se)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let _e=me===zo&&(rt.has("EXT_color_buffer_half_float")||_t.isWebGL2&&rt.has("EXT_color_buffer_float"));if(me!==Is&&Bt.convert(me)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(me===As&&(_t.isWebGL2||rt.has("OES_texture_float")||rt.has("WEBGL_color_buffer_float")))&&!_e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-it&&tt>=0&&tt<=P.height-j&&D.readPixels(Y,tt,it,j,Bt.convert(Se),Bt.convert(me),Ft)}finally{let fe=C!==null?At.get(C).__webglFramebuffer:null;st.bindFramebuffer(D.FRAMEBUFFER,fe)}}},this.copyFramebufferToTexture=function(P,Y,tt=0){let it=Math.pow(2,-tt),j=Math.floor(Y.image.width*it),Ft=Math.floor(Y.image.height*it);A.setTexture2D(Y,0),D.copyTexSubImage2D(D.TEXTURE_2D,tt,0,0,P.x,P.y,j,Ft),st.unbindTexture()},this.copyTextureToTexture=function(P,Y,tt,it=0){let j=Y.image.width,Ft=Y.image.height,Kt=Bt.convert(tt.format),oe=Bt.convert(tt.type);A.setTexture2D(tt,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,tt.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,tt.unpackAlignment),Y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,it,P.x,P.y,j,Ft,Kt,oe,Y.image.data):Y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,it,P.x,P.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Kt,Y.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,it,P.x,P.y,Kt,oe,Y.image),it===0&&tt.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),st.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,tt,it,j=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ft=P.max.x-P.min.x+1,Kt=P.max.y-P.min.y+1,oe=P.max.z-P.min.z+1,fe=Bt.convert(it.format),Se=Bt.convert(it.type),me;if(it.isData3DTexture)A.setTexture3D(it,0),me=D.TEXTURE_3D;else if(it.isDataArrayTexture||it.isCompressedArrayTexture)A.setTexture2DArray(it,0),me=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,it.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,it.unpackAlignment);let _e=D.getParameter(D.UNPACK_ROW_LENGTH),vn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),vi=D.getParameter(D.UNPACK_SKIP_PIXELS),Hn=D.getParameter(D.UNPACK_SKIP_ROWS),ji=D.getParameter(D.UNPACK_SKIP_IMAGES),hn=tt.isCompressedTexture?tt.mipmaps[j]:tt.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,hn.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,hn.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,P.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,P.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,P.min.z),tt.isDataTexture||tt.isData3DTexture?D.texSubImage3D(me,j,Y.x,Y.y,Y.z,Ft,Kt,oe,fe,Se,hn.data):tt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(me,j,Y.x,Y.y,Y.z,Ft,Kt,oe,fe,hn.data)):D.texSubImage3D(me,j,Y.x,Y.y,Y.z,Ft,Kt,oe,fe,Se,hn),D.pixelStorei(D.UNPACK_ROW_LENGTH,_e),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,vi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Hn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ji),j===0&&it.generateMipmaps&&D.generateMipmap(me),st.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?A.setTextureCube(P,0):P.isData3DTexture?A.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?A.setTexture2DArray(P,0):A.setTexture2D(P,0),st.unbindTexture()},this.resetState=function(){w=0,M=0,C=null,st.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Df?"display-p3":"srgb",e.unpackColorSpace=Je.workingColorSpace===Rc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===cn?cr:Sd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===cr?cn:cs}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},lf=class extends Vo{};lf.prototype.isWebGL1Renderer=!0;var cc=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},ff=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new S,lc=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lr=class extends $i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gr,wo=new S,kr=new S,Vr=new S,Wr=new ht,So=new ht,Fd=new We,Ia=new S,Ro=new S,Da=new S,ju=new ht,Dl=new ht,td=new ht,io=class extends Ln{constructor(t=new lr){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ff(e,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new lc(i,3,0,!1)),Gr.setAttribute("uv",new lc(i,2,3,!1))}this.geometry=Gr,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),Fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Vr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ha(Ia.set(-.5,-.5,0),Vr,o,kr,s,r),Ha(Ro.set(.5,-.5,0),Vr,o,kr,s,r),Ha(Da.set(.5,.5,0),Vr,o,kr,s,r),ju.set(0,0),Dl.set(1,0),td.set(1,1);let a=t.ray.intersectTriangle(Ia,Ro,Da,!1,wo);if(a===null&&(Ha(Ro.set(-.5,.5,0),Vr,o,kr,s,r),Dl.set(0,1),a=t.ray.intersectTriangle(Ia,Da,Ro,!1,wo),a===null))return;let c=t.ray.origin.distanceTo(wo);c<t.near||c>t.far||e.push({distance:c,point:wo.clone(),uv:Cs.getInterpolation(wo,Ia,Ro,Da,ju,Dl,td,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ha(n,t,e,i,s,r){Wr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(So.x=r*Wr.x-s*Wr.y,So.y=s*Wr.x+r*Wr.y):So.copy(Wr),n.copy(t),n.x+=So.x,n.y+=So.y,n.applyMatrix4(Fd)}var fc=class extends Mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new We,ed=new We,Ua=[],nd=new Gi,u_=new We,Ao=new gt,Co=new Ns,zs=class extends gt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,u_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),nd.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),Co.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),ed.multiplyMatrices(i,Xr),Ao.matrixWorld=ed,Ao.raycast(t,Ua);for(let o=0,a=Ua.length;o<a;o++){let c=Ua[o];c.instanceId=r,c.object=this,e.push(c)}Ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var On=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},id=new S,sd=new S,rd=new We,Hl=new Bo,Na=new Ns,di=class extends Ln{constructor(t=new ge,e=new On){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)id.fromBufferAttribute(e,s-1),sd.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=id.distanceTo(sd);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;rd.copy(s).invert(),Hl.copy(t.ray).applyMatrix4(rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new S,f=new S,h=new S,d=new S,u=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let _=m,E=x-1;_<E;_+=u){let w=g.getX(_),M=g.getX(_+1);if(l.fromBufferAttribute(p,w),f.fromBufferAttribute(p,M),Hl.distanceSqToSegment(l,f,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(d);L<t.near||L>t.far||e.push({distance:L,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let _=m,E=x-1;_<E;_+=u){if(l.fromBufferAttribute(p,_),f.fromBufferAttribute(p,_+1),Hl.distanceSqToSegment(l,f,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(d);M<t.near||M>t.far||e.push({distance:M,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},od=new S,ad=new S,fs=class extends di{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)od.fromBufferAttribute(e,s),ad.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+od.distanceTo(ad);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fs=class extends Ti{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],d=i[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ht:new S);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new S,s=[],r=[],o=[],a=new S,c=new We;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new S)}r[0]=new S,o[0]=new S;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Nn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Nn(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wo=class extends Di{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new ht,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*f-u*h+this.aX,l=d*h+u*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hf=class extends Wo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let d=(o-r)/l-(a-r)/(l+f)+(a-o)/f,u=(a-o)/f-(c-o)/(f+h)+(c-a)/h;d*=f,u*=f,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var za=new S,Ul=new Nf,Nl=new Nf,zl=new Nf,Ge=class extends Di{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new S){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),l=za);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=za),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),u),y=Math.pow(h.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(f),u);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),Ul.initNonuniformCatmullRom(l.x,h.x,d.x,f.x,g,y,p),Nl.initNonuniformCatmullRom(l.y,h.y,d.y,f.y,g,y,p),zl.initNonuniformCatmullRom(l.z,h.z,d.z,f.z,g,y,p)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,h.x,d.x,f.x,this.tension),Nl.initCatmullRom(l.y,h.y,d.y,f.y,this.tension),zl.initCatmullRom(l.z,h.z,d.z,f.z,this.tension));return i.set(Ul.calc(c),Nl.calc(c),zl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new S().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function d_(n,t){let e=1-n;return e*e*t}function p_(n,t){return 2*(1-n)*n*t}function m_(n,t){return n*n*t}function Do(n,t,e,i){return d_(n,t)+p_(n,e)+m_(n,i)}function g_(n,t){let e=1-n;return e*e*e*t}function y_(n,t){let e=1-n;return 3*e*e*n*t}function __(n,t){return 3*(1-n)*n*n*t}function x_(n,t){return n*n*n*t}function Ho(n,t,e,i,s){return g_(n,t)+y_(n,e)+__(n,i)+x_(n,s)}var hc=class extends Di{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ho(t,s.x,r.x,o.x,a.x),Ho(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uf=class extends Di{constructor(t=new S,e=new S,i=new S,s=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new S){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ho(t,s.x,r.x,o.x,a.x),Ho(t,s.y,r.y,o.y,a.y),Ho(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends Di{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},df=class extends Di{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends Di{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends Di{constructor(t=new S,e=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new S){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y),Do(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(cd(a,c.x,l.x,f.x,h.x),cd(a,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:hf,CatmullRomCurve3:Ge,CubicBezierCurve:hc,CubicBezierCurve3:uf,EllipseCurve:Wo,LineCurve:uc,LineCurve3:df,QuadraticBezierCurve:dc,QuadraticBezierCurve3:pc,SplineCurve:mc}),pf=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new gc[s.type]().fromJSON(s))}return this}},Xo=class extends pf{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new uc(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new dc(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new hc(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new mc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Wo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hs=class n extends ge{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Nn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,h=new S,d=new ht,u=new S,g=new S,y=new S,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,y.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),c.push(u.x,u.y,u.z),y.copy(g)}for(let x=0;x<=e;x++){let _=i+x*f*s,E=Math.sin(_),w=Math.cos(_);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*E,h.y=t[M].y,h.z=t[M].x*w,o.push(h.x,h.y,h.z),d.x=x/e,d.y=M/(t.length-1),a.push(d.x,d.y);let C=c[3*M+0]*E,L=c[3*M+1],v=c[3*M+0]*w;l.push(C,L,v)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let E=_+x*t.length,w=E,M=E+t.length,C=E+t.length+1,L=E+1;r.push(w,M,L),r.push(C,L,M)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},pi=class n extends hs{constructor(t=1,e=1,i=4,s=8){let r=new Xo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},wi=class n extends ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new S,f=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=i+h/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bt=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],u=[],g=0,y=[],p=i/2,m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(u,2));function x(){let E=new S,w=new S,M=0,C=(e-t)/i;for(let L=0;L<=r;L++){let v=[],T=L/r,H=T*(e-t)+t;for(let W=0;W<=s;W++){let q=W/s,R=q*c+a,I=Math.sin(R),G=Math.cos(R);w.x=H*I,w.y=-T*i+p,w.z=H*G,h.push(w.x,w.y,w.z),E.set(I,C,G).normalize(),d.push(E.x,E.y,E.z),u.push(q,1-T),v.push(g++)}y.push(v)}for(let L=0;L<s;L++)for(let v=0;v<r;v++){let T=y[v][L],H=y[v+1][L],W=y[v+1][L+1],q=y[v][L+1];f.push(T,H,q),f.push(H,W,q),M+=6}l.addGroup(m,M,0),m+=M}function _(E){let w=g,M=new ht,C=new S,L=0,v=E===!0?t:e,T=E===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,p*T,0),d.push(0,T,0),u.push(.5,.5),g++;let H=g;for(let W=0;W<=s;W++){let R=W/s*c+a,I=Math.cos(R),G=Math.sin(R);C.x=v*G,C.y=p*T,C.z=v*I,h.push(C.x,C.y,C.z),d.push(0,T,0),M.x=I*.5+.5,M.y=G*.5*T+.5,u.push(M.x,M.y),g++}for(let W=0;W<s;W++){let q=w+W,R=H+W;E===!0?f.push(R,R+1,q):f.push(R+1,R,q),L+=3}l.addGroup(m,L,E===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ze=class n extends bt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yc=class n extends ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new S,E=new S,w=new S;for(let M=0;M<e.length;M+=3)u(e[M+0],_),u(e[M+1],E),u(e[M+2],w),c(_,E,w,x)}function c(x,_,E,w){let M=w+1,C=[];for(let L=0;L<=M;L++){C[L]=[];let v=x.clone().lerp(E,L/M),T=_.clone().lerp(E,L/M),H=M-L;for(let W=0;W<=H;W++)W===0&&L===M?C[L][W]=v:C[L][W]=v.clone().lerp(T,W/H)}for(let L=0;L<M;L++)for(let v=0;v<2*(M-L)-1;v++){let T=Math.floor(v/2);v%2===0?(d(C[L][T+1]),d(C[L+1][T]),d(C[L][T])):(d(C[L][T+1]),d(C[L+1][T+1]),d(C[L+1][T]))}}function l(x){let _=new S;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(x),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function f(){let x=new S;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let E=p(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(E,1-w)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){let _=o[x+0],E=o[x+2],w=o[x+4],M=Math.max(_,E,w),C=Math.min(_,E,w);M>.9&&C<.1&&(_<.2&&(o[x+0]+=1),E<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,_){let E=x*3;_.x=t[E+0],_.y=t[E+1],_.z=t[E+2]}function g(){let x=new S,_=new S,E=new S,w=new S,M=new ht,C=new ht,L=new ht;for(let v=0,T=0;v<r.length;v+=9,T+=6){x.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),E.set(r[v+6],r[v+7],r[v+8]),M.set(o[T+0],o[T+1]),C.set(o[T+2],o[T+3]),L.set(o[T+4],o[T+5]),w.copy(x).add(_).add(E).divideScalar(3);let H=p(w);y(M,T+0,x,H),y(C,T+2,_,H),y(L,T+4,E,H)}}function y(x,_,E,w){w<0&&x.x===1&&(o[_]=x.x-1),E.x===0&&E.z===0&&(o[_]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},_c=class n extends yc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Fa=new S,Oa=new S,Fl=new S,Ba=new Cs,so=class extends ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos($r*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],f=["a","b","c"],h=new Array(3),d={},u=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:p,c:m}=Ba;if(y.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Ba.getNormal(Fl),h[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,h[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){let _=(x+1)%3,E=h[x],w=h[_],M=Ba[f[x]],C=Ba[f[_]],L=`${E}_${w}`,v=`${w}_${E}`;v in d&&d[v]?(Fl.dot(d[v].normal)<=r&&(u.push(M.x,M.y,M.z),u.push(C.x,C.y,C.z)),d[v]=null):L in d||(d[L]={index0:l[x],index1:l[_],normal:Fl.clone()})}}for(let g in d)if(d[g]){let{index0:y,index1:p}=d[g];Fa.fromBufferAttribute(a,y),Oa.fromBufferAttribute(a,p),u.push(Fa.x,Fa.y,Fa.z),u.push(Oa.x,Oa.y,Oa.z)}this.setAttribute("position",new te(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ye=class extends Xo{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Xo().fromJSON(s))}return this}},E_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Od(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,h,d,u;if(i&&(r=w_(n,t,r,e)),n.length>80*e){a=l=n[0],c=f=n[1];for(let g=e;g<s;g+=e)h=n[g],d=n[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>f&&(f=d);u=Math.max(l-a,f-c),u=u!==0?32767/u:0}return qo(r,o,e,a,c,u,0),o}};function Od(n,t,e,i,s){let r,o;if(s===N_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=ld(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=ld(r,n[r],n[r+1],o);return o&&Cc(o,o.next)&&(Zo(o),o=o.next),o}function fr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Cc(e,e.next)||un(e.prev,e,e.next)===0)){if(Zo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function qo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&P_(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?M_(n,i,s,r):v_(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Zo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=b_(fr(n),t,e),qo(n,t,e,i,s,r,2)):o===2&&T_(n,t,e,i,s,r):qo(fr(n),t,e,i,s,r,1);break}}}function v_(n){let t=n.prev,e=n,i=n.next;if(un(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=d&&g.y>=h&&g.y<=u&&Zr(s,a,r,c,o,l,g.x,g.y)&&un(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function M_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(un(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,g=f<h?f<d?f:d:h<d?h:d,y=a>c?a>l?a:l:c>l?c:l,p=f>h?f>d?f:d:h>d?h:d,m=mf(u,g,t,e,i),x=mf(y,p,t,e,i),_=n.prevZ,E=n.nextZ;for(;_&&_.z>=m&&E&&E.z<=x;){if(_.x>=u&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Zr(a,f,c,h,l,d,_.x,_.y)&&un(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=u&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Zr(a,f,c,h,l,d,E.x,E.y)&&un(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=m;){if(_.x>=u&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Zr(a,f,c,h,l,d,_.x,_.y)&&un(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=x;){if(E.x>=u&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Zr(a,f,c,h,l,d,E.x,E.y)&&un(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function b_(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Cc(s,r)&&Bd(s,i,i.next,r)&&Yo(s,r)&&Yo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Zo(i),Zo(i.next),i=n=r),i=i.next}while(i!==n);return fr(i)}function T_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D_(o,a)){let c=Gd(o,a);o=fr(o,o.next),c=fr(c,c.next),qo(o,t,e,i,s,r,0),qo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function w_(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Od(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(I_(l));for(s.sort(S_),r=0;r<s.length;r++)e=R_(s[r],e);return e}function S_(n,t){return n.x-t.x}function R_(n,t){let e=A_(n,t);if(!e)return t;let i=Gd(e,n);return fr(i,i.next),fr(e,e.next)}function A_(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Zr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Yo(e,n)&&(h<f||h===f&&(e.x>s.x||e.x===s.x&&C_(s,e)))&&(s=e,f=h)),e=e.next;while(e!==a);return s}function C_(n,t){return un(n.prev,n,t.prev)<0&&un(t.next,n,n.next)<0}function P_(n,t,e,i){let s=n;do s.z===0&&(s.z=mf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,L_(s)}function L_(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function mf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function I_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Zr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function D_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!H_(n,t)&&(Yo(n,t)&&Yo(t,n)&&U_(n,t)&&(un(n.prev,n,t.prev)||un(n,t.prev,t))||Cc(n,t)&&un(n.prev,n,n.next)>0&&un(t.prev,t,t.next)>0)}function un(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Cc(n,t){return n.x===t.x&&n.y===t.y}function Bd(n,t,e,i){let s=ka(un(n,t,e)),r=ka(un(n,t,i)),o=ka(un(e,i,n)),a=ka(un(e,i,t));return!!(s!==r&&o!==a||s===0&&Ga(n,e,t)||r===0&&Ga(n,i,t)||o===0&&Ga(e,n,i)||a===0&&Ga(e,t,i))}function Ga(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ka(n){return n>0?1:n<0?-1:0}function H_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Bd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Yo(n,t){return un(n.prev,n,n.next)<0?un(n,t,n.next)>=0&&un(n,n.prev,t)>=0:un(n,t,n.prev)<0||un(n,n.next,t)<0}function U_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Gd(n,t){let e=new gf(n.i,n.x,n.y),i=new gf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ld(n,t,e,i){let s=new gf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Zo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gf(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function N_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ds=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];fd(t),hd(i,t);let o=t.length;e.forEach(fd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,hd(i,e[c]);let a=E_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function fd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var $e=class n extends ge{constructor(t=new ye([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:z_,_,E=!1,w,M,C,L;m&&(_=m.getSpacedPoints(f),E=!0,d=!1,w=m.computeFrenetFrames(f,!1),M=new S,C=new S,L=new S),d||(p=0,u=0,g=0,y=0);let v=a.extractPoints(l),T=v.shape,H=v.holes;if(!Ds.isClockWise(T)){T=T.reverse();for(let D=0,xt=H.length;D<xt;D++){let rt=H[D];Ds.isClockWise(rt)&&(H[D]=rt.reverse())}}let q=Ds.triangulateShape(T,H),R=T;for(let D=0,xt=H.length;D<xt;D++){let rt=H[D];T=T.concat(rt)}function I(D,xt,rt){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(xt,rt)}let G=T.length,B=q.length;function J(D,xt,rt){let _t,st,Nt,At=D.x-xt.x,A=D.y-xt.y,b=rt.x-D.x,X=rt.y-D.y,ut=At*At+A*A,ct=At*X-A*b;if(Math.abs(ct)>Number.EPSILON){let ft=Math.sqrt(ut),K=Math.sqrt(b*b+X*X),lt=xt.x-A/ft,Mt=xt.y+At/ft,zt=rt.x-X/K,Vt=rt.y+b/K,ot=((zt-lt)*X-(Vt-Mt)*b)/(At*X-A*b);_t=lt+At*ot-D.x,st=Mt+A*ot-D.y;let pe=_t*_t+st*st;if(pe<=2)return new ht(_t,st);Nt=Math.sqrt(pe/2)}else{let ft=!1;At>Number.EPSILON?b>Number.EPSILON&&(ft=!0):At<-Number.EPSILON?b<-Number.EPSILON&&(ft=!0):Math.sign(A)===Math.sign(X)&&(ft=!0),ft?(_t=-A,st=At,Nt=Math.sqrt(ut)):(_t=At,st=A,Nt=Math.sqrt(ut/2))}return new ht(_t/Nt,st/Nt)}let O=[];for(let D=0,xt=R.length,rt=xt-1,_t=D+1;D<xt;D++,rt++,_t++)rt===xt&&(rt=0),_t===xt&&(_t=0),O[D]=J(R[D],R[rt],R[_t]);let V=[],et,dt=O.concat();for(let D=0,xt=H.length;D<xt;D++){let rt=H[D];et=[];for(let _t=0,st=rt.length,Nt=st-1,At=_t+1;_t<st;_t++,Nt++,At++)Nt===st&&(Nt=0),At===st&&(At=0),et[_t]=J(rt[_t],rt[Nt],rt[At]);V.push(et),dt=dt.concat(et)}for(let D=0;D<p;D++){let xt=D/p,rt=u*Math.cos(xt*Math.PI/2),_t=g*Math.sin(xt*Math.PI/2)+y;for(let st=0,Nt=R.length;st<Nt;st++){let At=I(R[st],O[st],_t);Et(At.x,At.y,-rt)}for(let st=0,Nt=H.length;st<Nt;st++){let At=H[st];et=V[st];for(let A=0,b=At.length;A<b;A++){let X=I(At[A],et[A],_t);Et(X.x,X.y,-rt)}}}let Z=g+y;for(let D=0;D<G;D++){let xt=d?I(T[D],dt[D],Z):T[D];E?(C.copy(w.normals[0]).multiplyScalar(xt.x),M.copy(w.binormals[0]).multiplyScalar(xt.y),L.copy(_[0]).add(C).add(M),Et(L.x,L.y,L.z)):Et(xt.x,xt.y,0)}for(let D=1;D<=f;D++)for(let xt=0;xt<G;xt++){let rt=d?I(T[xt],dt[xt],Z):T[xt];E?(C.copy(w.normals[D]).multiplyScalar(rt.x),M.copy(w.binormals[D]).multiplyScalar(rt.y),L.copy(_[D]).add(C).add(M),Et(L.x,L.y,L.z)):Et(rt.x,rt.y,h/f*D)}for(let D=p-1;D>=0;D--){let xt=D/p,rt=u*Math.cos(xt*Math.PI/2),_t=g*Math.sin(xt*Math.PI/2)+y;for(let st=0,Nt=R.length;st<Nt;st++){let At=I(R[st],O[st],_t);Et(At.x,At.y,h+rt)}for(let st=0,Nt=H.length;st<Nt;st++){let At=H[st];et=V[st];for(let A=0,b=At.length;A<b;A++){let X=I(At[A],et[A],_t);E?Et(X.x,X.y+_[f-1].y,_[f-1].x+rt):Et(X.x,X.y,h+rt)}}}Q(),yt();function Q(){let D=s.length/3;if(d){let xt=0,rt=G*xt;for(let _t=0;_t<B;_t++){let st=q[_t];Ot(st[2]+rt,st[1]+rt,st[0]+rt)}xt=f+p*2,rt=G*xt;for(let _t=0;_t<B;_t++){let st=q[_t];Ot(st[0]+rt,st[1]+rt,st[2]+rt)}}else{for(let xt=0;xt<B;xt++){let rt=q[xt];Ot(rt[2],rt[1],rt[0])}for(let xt=0;xt<B;xt++){let rt=q[xt];Ot(rt[0]+G*f,rt[1]+G*f,rt[2]+G*f)}}i.addGroup(D,s.length/3-D,0)}function yt(){let D=s.length/3,xt=0;Tt(R,xt),xt+=R.length;for(let rt=0,_t=H.length;rt<_t;rt++){let st=H[rt];Tt(st,xt),xt+=st.length}i.addGroup(D,s.length/3-D,1)}function Tt(D,xt){let rt=D.length;for(;--rt>=0;){let _t=rt,st=rt-1;st<0&&(st=D.length-1);for(let Nt=0,At=f+p*2;Nt<At;Nt++){let A=G*Nt,b=G*(Nt+1),X=xt+_t+A,ut=xt+st+A,ct=xt+st+b,ft=xt+_t+b;$t(X,ut,ct,ft)}}}function Et(D,xt,rt){c.push(D),c.push(xt),c.push(rt)}function Ot(D,xt,rt){Gt(D),Gt(xt),Gt(rt);let _t=s.length/3,st=x.generateTopUV(i,s,_t-3,_t-2,_t-1);Zt(st[0]),Zt(st[1]),Zt(st[2])}function $t(D,xt,rt,_t){Gt(D),Gt(xt),Gt(_t),Gt(xt),Gt(rt),Gt(_t);let st=s.length/3,Nt=x.generateSideWallUV(i,s,st-6,st-3,st-2,st-1);Zt(Nt[0]),Zt(Nt[1]),Zt(Nt[3]),Zt(Nt[1]),Zt(Nt[2]),Zt(Nt[3])}function Gt(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function Zt(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return F_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gc[s.type]().fromJSON(s)),new n(i,t.options)}},z_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new ht(r,o),new ht(a,c),new ht(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new ht(o,1-c),new ht(l,1-h),new ht(d,1-g),new ht(y,1-m)]:[new ht(a,1-c),new ht(f,1-h),new ht(u,1-g),new ht(p,1-m)]}};function F_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wi=class n extends yc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var us=class n extends ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],f=[],h=t,d=(e-t)/s,u=new S,g=new ht;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let m=r+p/i*o;u.x=h*Math.cos(m),u.y=h*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,f.push(g.x,g.y)}h+=d}for(let y=0;y<s;y++){let p=y*(i+1);for(let m=0;m<i;m++){let x=m+p,_=x,E=x+i+1,w=x+i+2,M=x+1;a.push(_,E,M),a.push(E,w,M)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hi=class n extends ge{constructor(t=new ye([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function l(f){let h=s.length/3,d=f.extractPoints(e),u=d.shape,g=d.holes;Ds.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Ds.isClockWise(x)===!0&&(g[p]=x.reverse())}let y=Ds.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];u=u.concat(x)}for(let p=0,m=u.length;p<m;p++){let x=u[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=y.length;p<m;p++){let x=y[p],_=x[0]+h,E=x[1]+h,w=x[2]+h;i.push(_,E,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function O_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ln=class n extends ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new S,d=new S,u=[],g=[],y=[],p=[];for(let m=0;m<=i;m++){let x=[],_=m/i,E=0;m===0&&o===0?E=.5/e:m===i&&c===Math.PI&&(E=-.5/e);for(let w=0;w<=e;w++){let M=w/e;h.x=-t*Math.cos(s+M*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+M*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),p.push(M+E,1-_),x.push(l++)}f.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let _=f[m][x+1],E=f[m][x],w=f[m+1][x],M=f[m+1][x+1];(m!==0||o>0)&&u.push(_,E,M),(m!==i-1||c<Math.PI)&&u.push(E,w,M)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var je=class n extends ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new S,h=new S,d=new S;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let y=g/s*r,p=u/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(y),h.y=(t+e*Math.cos(p))*Math.sin(y),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let y=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,m=(s+1)*(u-1)+g,x=(s+1)*u+g;o.push(y,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ke=class n extends ge{constructor(t=new pc(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new S,c=new S,l=new ht,f=new S,h=[],d=[],u=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(u,2));function y(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),x(),m()}function p(_){f=t.getPointAt(_/e,f);let E=o.normals[_],w=o.binormals[_];for(let M=0;M<=s;M++){let C=M/s*Math.PI*2,L=Math.sin(C),v=-Math.cos(C);c.x=v*E.x+L*w.x,c.y=v*E.y+L*w.y,c.z=v*E.z+L*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let E=1;E<=s;E++){let w=(s+1)*(_-1)+(E-1),M=(s+1)*_+(E-1),C=(s+1)*_+E,L=(s+1)*(_-1)+E;g.push(w,M,L),g.push(M,C,L)}}function x(){for(let _=0;_<=e;_++)for(let E=0;E<=s;E++)l.x=_/e,l.y=E/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new gc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var xc=class extends $i{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qt(16777215),this.specular=new Qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ie=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Va(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function B_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ro=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yf=class extends ro{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:r=t,a=2*e-i;break;case uu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case hu:o=t,c=2*i-e;break;case uu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,_=(-1-u)*p+(1.5+u)*y+.5*g,E=u*p-u*y;for(let w=0;w!==a;++w)r[w]=m*o[f+w]+x*o[l+w]+_*o[c+w]+E*o[h+w];return r}},_f=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),h=1-f;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*f;return r}},xf=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Va(e,this.TimeBufferType),this.values=Va(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Va(t.times,Array),values:Va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _f(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xa:e=this.InterpolantFactoryMethodDiscrete;break;case qa:e=this.InterpolantFactoryMethodLinear;break;case fl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&B_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,d=h-i,u=h+i;for(let g=0;g!==i;++g){let y=e[h+g];if(y!==e[d+g]||y!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=qa;var hr=class extends Xi{};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Xa;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends Xi{};Ef.prototype.ValueTypeName="color";var vf=class extends Xi{};vf.prototype.ValueTypeName="number";var Mf=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jo=class extends Xi{InterpolantFactoryMethodLinear(t){return new Mf(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.DefaultInterpolation=qa;Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Xi{};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Xa;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var bf=class extends Xi{};bf.prototype.ValueTypeName="vector";var ud={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Tf=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],g=l[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return g}return null}}},G_=new Tf,$o=class{constructor(t){this.manager=t!==void 0?t:G_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var wf=class extends $o{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ud.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Oo("img");function c(){f(),ud.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){f(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ec=class extends $o{constructor(t){super(t)}load(t,e,i,s){let r=new Ti,o=new wf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},vc=class extends Ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Mc=class extends vc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ol=new We,dd=new S,pd=new S,Sf=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new zn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),Ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Rf=class extends Sf{constructor(){super(new rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ko=class extends vc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Rf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=md(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=md();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function md(){return(typeof performance>"u"?Date:performance).now()}var zf="\\[\\]\\.:\\/",k_=new RegExp("["+zf+"]","g"),Ff="[^"+zf+"]",V_="[^"+zf.replace("\\.","")+"]",W_=/((?:WC+[\/:])*)/.source.replace("WC",Ff),X_=/(WCOD+)?/.source.replace("WCOD",V_),q_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),Y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),Z_=new RegExp("^"+W_+X_+q_+Y_+"$"),J_=["material","materials","bones","map"],Af=class{constructor(t,e,i){let s=i||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},an=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k_,"")}static parseTrackName(t){let e=Z_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Af;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var Tc=class{constructor(t,e,i=0,s=1/0){this.ray=new Bo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Cf(t,this,i,e),i.sort(gd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Cf(t[s],this,i,e);return i.sort(gd),i}};function gd(n,t){return n.distance-t.distance}function Cf(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Cf(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var qn=Math.PI,nn=(n,t={})=>new Ie({color:n,...t}),mi=(n,t,e)=>new S(n,t,e);function kd(){let n=new N,t=new N;n.add(t);let e=nn("#f7d0b0",{emissive:"#f7d0b0",emissiveIntensity:.38}),i=nn("#eebb98",{emissive:"#eebb98",emissiveIntensity:.12}),s=nn("#f3e9d8",{emissive:"#f3e9d8",emissiveIntensity:.2}),r=nn("#d9ccb6"),o=nn("#fbf5ea",{side:de,emissive:"#fbf5ea",emissiveIntensity:.1}),a=nn("#d9a514",{side:de,emissive:"#d9a514",emissiveIntensity:.12}),c=nn("#3a4a72",{side:de,emissive:"#3a4a72",emissiveIntensity:.16}),l=nn("#333a55",{emissive:"#333a55",emissiveIntensity:.12}),f=nn("#7a4a35"),h=nn("#1d1716"),d=nn("#ffffff",{emissive:"#ffffff",emissiveIntensity:.35}),u=nn("#4b2c25",{side:de,emissive:"#4b2c25",emissiveIntensity:.18}),g=nn("#643c30",{emissive:"#643c30",emissiveIntensity:.12}),y=new xc({color:"#cfd6de",shininess:90}),p=(F,k,nt,pt=0,Dt=0,Yt=0,Ut=1,se=1,ce=1)=>{let we=new gt(k,nt);return we.position.set(pt,Dt,Yt),we.scale.set(Ut,se,ce),F.add(we),we},m=(F,k=0,nt=0,pt=0)=>{let Dt=new N;return Dt.position.set(k,nt,pt),F.add(Dt),Dt},x=F=>{let k=new ye;return F.forEach(([nt,pt],Dt)=>Dt?k.lineTo(nt,pt):k.moveTo(nt,pt)),k.closePath(),new Hi(k)},_=new ln(1,24,16),E=(F,k,nt,pt=16)=>new bt(F,k,nt,pt),w=(F,k)=>{let nt=0;for(;nt<F.length-2&&k>F[nt+1][0];)nt++;let[pt,Dt]=[F[nt],F[nt+1]],Yt=Math.min(1,Math.max(0,(k-pt[0])/(Dt[0]-pt[0]))),Ut=F.length-1,se=en=>{let Pn=F[Math.max(0,en-1)],si=F[Math.min(Ut,en+1)];return(si[1]-Pn[1])/(si[0]-Pn[0])},ce=Dt[0]-pt[0],we=Yt*Yt,gn=we*Yt;return pt[1]*(2*gn-3*we+1)+se(nt)*ce*(gn-2*we+Yt)+Dt[1]*(3*we-2*gn)+se(nt+1)*ce*(gn-we)},M=[[-.3,.29],[-.1,.335],[.08,.315],[.3,.27],[.55,.305],[.74,.35],[.86,.345],[.95,.255],[1.02,.15]],C=[[-.3,.2],[-.1,.235],[.08,.215],[.3,.19],[.55,.235],[.74,.225],[.86,.185],[.95,.145],[1.02,.125]],L=(F,k,nt=0)=>{let pt=Math.cos(F),Dt=Math.sin(F),Yt=Ut=>Math.sign(Ut)*Math.pow(Math.abs(Ut),.9);return mi((w(M,k)+nt)*Yt(Dt),k,(w(C,k)+nt)*Yt(pt))},v=(F,k)=>Math.asin(Math.min(1,Math.pow(Math.min(1,Math.abs(F)/w(M,k)),1/.9)))*Math.sign(F),T=(F,k,nt)=>{let pt=[],Dt=[];for(let Ut=0;Ut<=k;Ut++)for(let se=0;se<=F;se++){let ce=nt(se/F,Ut/k);pt.push(ce.x,ce.y,ce.z)}for(let Ut=0;Ut<k;Ut++)for(let se=0;se<F;se++){let ce=Ut*(F+1)+se,we=ce+F+1;Dt.push(ce,ce+1,we,we,ce+1,we+1)}let Yt=new ge;return Yt.setAttribute("position",new te(pt,3)),Yt.setIndex(Dt),Yt.computeVertexNormals(),Yt},H=(F,k,nt)=>F+(k-F)*nt,W=.88,q=[[.3,.345],[.45,.336],[.62,.326],[.78,.312],[.98,.285]],R=[[.3,.25],[.45,.24],[.62,.228],[.78,.212],[.98,.185]],I=(F,k,nt=0)=>mi((w(q,k)+nt)*Math.sin(F),k,(w(R,k)+nt)*Math.cos(F));p(t,T(72,24,(F,k)=>I(F*qn*2,H(.3,.98,k))),c);{let F=p(t,new Ke(new Ge(Array.from({length:40},(nt,pt)=>I(pt/40*qn*2,.3,-.004)),!0),80,.012,8,!0),c);F.castShadow=!1;let k=p(t,new wi(1,40),nn("#26304c",{side:de}),0,.33,0,.335,.24,1);k.rotation.x=qn/2}let G=new hs([[.05,.05],[.047,.1],[.056,.17],[.071,.25],[.074,.32],[.07,.4]].map(([F,k])=>new ht(F,k)),24);for(let F of[-1,1])p(t,G,l,F*.125,0,-.01),p(t,_,f,F*.128,.05,.07,.07,.05,.155),p(t,E(.045,.036,.085),f,F*.127,.0425,-.05);let B=m(t,0,W,0);p(B,T(48,30,(F,k)=>L(F*qn*2,H(-.02,1.02,k),-.022)),a),p(B,E(.105,.105,.24,24),e,0,1.1,0);{let F=p(B,new je(.146,.032,12,36),a,0,.995,.004);F.rotation.x=qn/2-.1,F.scale.set(1.05,.95,1)}let J=-.13,O=.985,V=.27,et=[[J,.045],[-.09,.012],[-.04,.003],[.1,.002],[V,.004],[.45,.055],[.7,.115],[.86,.135],[O,.125]],dt=nn("#f3e9d8",{side:de,emissive:"#f3e9d8",emissiveIntensity:.2}),Z=nn("#e6d9c3",{side:de,emissive:"#e6d9c3",emissiveIntensity:.12}),Q=F=>v(w(et,F),F);p(B,T(72,40,(F,k)=>{let nt=H(J,O,k),pt=Q(nt);return L(H(pt,qn*2-pt,F),nt,.022+.018*Math.max(0,(.1-nt)/.23))}),dt);let yt=(F,k,nt,pt=B)=>p(pt,new Ke(new Ge(F),F.length*3,k,8),nt);yt(Array.from({length:41},(F,k)=>{let nt=Q(J);return L(H(nt,qn*2-nt,k/40),J,.034)}),.014,dt);for(let F of[-1,1]){yt(Array.from({length:21},(nt,pt)=>{let Dt=H(J,.4,pt/20);return L(F*Q(Dt),Dt,.024+.016*Math.max(0,(.1-Dt)/.23))}),.011,dt);let k=(nt,pt,Dt,Yt,Ut=20)=>{let se=(ce,we)=>{let gn=H(nt,pt,we),en=w(et,gn)-.006+Dt(we)*ce;return L(F*v(en,gn),gn+.03*ce*we,Yt+.016*Math.sin(ce*qn*.9))};p(B,T(8,Ut,(ce,we)=>se(F>0?ce:1-ce,we)),Z),yt(Array.from({length:Ut+1},(ce,we)=>se(1,we/Ut)),.007,Z)};k(V+.03,.76,nt=>.015+.125*Math.pow(nt,.8),.036),k(.775,.95,nt=>H(.115,.07,nt),.04,10),p(B,T(10,3,(nt,pt)=>{let Dt=H(.13,.255,F>0?nt:1-nt),Yt=H(.045,.09,pt)+.12*(Dt-.13);return L(F*v(Dt,Yt),Yt,.04)}),Z)}yt(Array.from({length:25},(F,k)=>{let nt=H(1.45,qn*2-1.45,k/24);return L(nt,.965,.03)}),.034,Z);for(let F of[V,.1]){let k=L(.05,F,.036);p(B,E(.024,.024,.018,20),nn("#b08d57"),k.x,k.y,k.z).rotation.x=qn/2}let Tt=.42,Et=.42,Ot=[-1,1].map(F=>{let k=m(B,F*.345,.845,0),nt=m(k,0,-Tt,0),pt=m(nt,0,-Et,0);p(k,_,s,0,-.01,0,.122,.13,.122),p(k,E(.12,.098,Tt,24),s,0,-Tt/2,0),p(nt,_,s,0,0,0,.098,.098,.098),p(nt,E(.098,.082,Et-.11,24),s,0,-(Et-.11)/2,0);{let Ut=p(nt,new je(.076,.014,8,24),s,0,-Et+.115,0);Ut.rotation.x=qn/2}p(nt,E(.058,.055,.12),e,0,-Et+.06,0),F<0&&(p(nt,E(.066,.066,.045),y,0,-Et+.075,0),p(nt,E(.045,.045,.025),y,0,-Et+.075,.068).rotation.x=qn/2);let Dt=p(pt,_,e,0,-.03,0,.1,.115,.075),Yt=p(pt,new pi(.033,.07,4,10),e,-F*.085,-.02,.035);return Yt.rotation.z=-F*.7,{s:F,sh:k,el:nt,ha:pt,palm:Dt}}),$t=m(Ot[0].ha,0,-.1,0);for(let F of[-1,1]){let k=m($t,F*.035,0,0);k.rotation.z=F*.27,p(k,new pi(.034,.17,4,10),e,0,-.1,0)}for(let F of[-1,1])p($t,_,i,F*.035,.045,.062,.036,.042,.03);$t.visible=!1;let Gt=mi(0,-1,0),Zt=mi(),D=mi(),xt=mi(),rt=mi(),_t=new Fn,st=new Fn;function Nt(F,k,nt,pt){let Dt=Ot[F];Zt.copy(k).sub(Dt.sh.position);let Yt=Math.min(Zt.length(),Tt+Et-.004);Zt.setLength(Yt);let Ut=Yt/2,se=Math.sqrt(Math.max(0,Tt*Tt-Ut*Ut));D.copy(Zt).normalize(),xt.copy(nt).addScaledVector(D,-nt.dot(D)).normalize(),rt.copy(Zt).multiplyScalar(.5).addScaledVector(xt,se),Dt.sh.quaternion.setFromUnitVectors(Gt,xt.copy(rt).normalize()),_t.copy(Dt.sh.quaternion).invert(),xt.copy(Zt).sub(rt).normalize().applyQuaternion(_t),Dt.el.quaternion.setFromUnitVectors(Gt,xt),st.copy(Dt.sh.quaternion).multiply(Dt.el.quaternion).invert(),Dt.ha.quaternion.copy(st).multiply(pt)}let At=m(Ot[0].ha,0,-.05,.02);{let F=nn("#12a89d"),k=nn("#ffffff"),nt=nn("#24324f"),pt=p(At,new pi(.05,.17,4,12),nt,0,-.02,0);pt.rotation.z=.12,p(At,new xe(.32,.13,.15),F,.05,.13,0),p(At,new xe(.05,.17,.19),k,.22,.13,0),p(At,new Ee(.15,.1),nn("#ff4b4b",{emissive:"#ff4b4b",emissiveIntensity:.9}),.247,.13,0).rotation.y=qn/2,p(At,new xe(.16,.02,.1),nn("#ffd34d",{emissive:"#ffd34d",emissiveIntensity:.5}),0,.2,0)}let A=m(B,0,1.22,.02),b=.55,X=F=>Math.sign(F)*Math.pow(Math.abs(F),.86),ut=new ln(1,40,30),ct=ut.attributes.position;for(let F=0;F<ct.count;F++){let k=X(ct.getX(F)),nt=ct.getY(F),pt=X(ct.getZ(F)),Dt=nt<0?1-.15*Math.pow(-nt,2.3):1;ct.setXYZ(F,k*.475*Dt,nt*.57,pt*.45*(nt<0?1-.05*-nt:1))}ut.computeVertexNormals(),p(A,ut,e,0,b,0);let ft=(F,k)=>{let nt=(k-b)/.57,pt=nt<0?1-.15*Math.pow(-nt,2.3):1,Dt=Math.sqrt(1-nt*nt),Yt=Math.pow(Math.abs(F)/(.475*pt),1/.86);return Math.pow(Math.sqrt(Math.max(0,Dt*Dt-Yt*Yt)),.86)*.45*(nt<0?1+.05*nt:1)},K=(F,k,nt,pt=A,Dt=.004)=>{let Yt=new Ge(F.map(([ce,we])=>mi(ce,we,ft(ce,we)+Dt))),Ut=new Ke(Yt,24,k,8),se=Ut.attributes.position;for(let ce=0;ce<=24;ce++){let we=Math.pow(Math.sin(qn*(.08+.84*ce/24)),.6),gn=Yt.getPoint(ce/24);for(let en=0;en<=8;en++){let Pn=ce*9+en;se.setXYZ(Pn,gn.x+(se.getX(Pn)-gn.x)*we,gn.y+(se.getY(Pn)-gn.y)*we,gn.z+(se.getZ(Pn)-gn.z)*we)}}return Ut.computeVertexNormals(),p(pt,Ut,nt)},lt=(F,k,nt,pt,Dt)=>{let Yt=new Hi(F,24),Ut=Yt.attributes.position;for(let se=0;se<Ut.count;se++){let ce=Ut.getX(se)+nt,we=Ut.getY(se)+pt;Ut.setXYZ(se,ce,we,ft(ce,we)+Dt)}return Yt.computeVertexNormals(),p(A,Yt,k)};p(A,_,i,0,b-.125,.462,.052,.042,.05),p(A,_,e,0,b-.075,.438,.03,.07,.03);let Mt=b+.03,zt=[];for(let F of[-1,1]){let k=m(A,F*.185,Mt,ft(F*.185,Mt)-.012);k.rotation.y=F*.3,p(k,_,d,0,0,0,.082,.053,.026),p(k,_,nn("#3a211b"),0,.002,.012,.05,.051,.02),p(k,_,h,0,.002,.022,.03,.032,.013),p(k,_,d,.014,.018,.034,.012,.012,.005),zt.push(k);let nt=new Ge([mi(-.092,-.006,.012),mi(-.052,.045,.026),mi(0,.06,.03),mi(.052,.045,.026),mi(.092,-.006,.012)].map(Dt=>Dt));p(k,new Ke(nt,18,.0125,7),h),p(k,new ze(.013,.05,6),h,F*.1,0,.01).rotation.z=-F*1,K([[F*.1,Mt+.13],[F*.19,Mt+.15],[F*.285,Mt+.122]],.018,g);let pt=new ye;pt.absellipse(0,0,.07,.045,0,qn*2),lt(pt,new ee({color:"#ff8f86",transparent:!0,opacity:.36,depthWrite:!1}),F*.265,b-.145,.006)}let Vt=(F,k,nt)=>{let pt=new ye;return pt.moveTo(-F,k),pt.quadraticCurveTo(0,k-.055,F,k),pt.quadraticCurveTo(F*.62,nt,0,nt),pt.quadraticCurveTo(-F*.62,nt,-F,k),pt};lt(Vt(.172,0,-.142),nn("#d4525a",{emissive:"#d4525a",emissiveIntensity:.25}),0,b-.205,.01),lt(Vt(.15,-.01,-.118),nn("#7c2530"),0,b-.205,.014);{let F=new ye;F.moveTo(-.142,-.016),F.quadraticCurveTo(0,-.064,.142,-.016),F.quadraticCurveTo(.1,-.082,0,-.086),F.quadraticCurveTo(-.1,-.082,-.142,-.016),lt(F,nn("#ffffff",{emissive:"#ffffff",emissiveIntensity:.35,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),0,b-.205,.026)}let ot=72,pe=34,re=b+.655,qt=-.2,Jt=.07,Bt=[],ue=[],He=(F,k,nt)=>F+(k-F)*nt,Ye=(F,k,nt)=>(nt=Math.min(1,Math.max(0,(nt-F)/(k-F))),nt*nt*(3-2*nt)),Me=F=>{let k=(F-b)/.655;return k>0?.575*Math.sqrt(Math.max(0,1-Math.pow(k,2.35))):.575-.035*Ye(0,.45,b-F)+.13*Ye(.55,.78,b-F)},wt=F=>{let k=b+.44-F;return k<=0?0:He(0,1.12,Math.pow(Math.min(1,k/.36),.55))-.16*Ye(.3,.75,b-F+.05)},z=(F,k)=>{let nt=wt(k),pt=He(nt,qn*2-nt,F),Dt=1+.017*Math.sin(pt*19+k*5)+.01*Math.sin(pt*31-k*9),Yt=Ye(.1,.6,b-k),Ut=Me(k)*Dt,se=Math.sin(pt);return mi(Ut*se*(1-.06*Yt)+(k>b+.3?Jt*Ye(b+.3,re,k):0),k,Ut*Math.cos(pt)*(Math.cos(pt)<0?.97-.2*Yt:He(.96,.72,Yt))-.02)};for(let F=0;F<=pe;F++){let k=F/pe,nt=k<.45?b+.655*Math.cos(k/.45*qn/2):He(b,qt,(k-.45)/.55);for(let pt=0;pt<=ot;pt++){let Dt=pt/ot,Yt=F===pe?.035*Math.sin(Dt*60):0,Ut=z(Dt,nt+Yt);Bt.push(Ut.x,Ut.y,Ut.z)}}for(let F=0;F<pe;F++)for(let k=0;k<ot;k++){let nt=F*(ot+1)+k,pt=nt+ot+1;ue.push(nt,pt,nt+1,pt,pt+1,nt+1)}let Ct=new ge;Ct.setAttribute("position",new te(Bt,3)),Ct.setIndex(ue),Ct.computeVertexNormals(),p(A,Ct,u);let St=(F,k,nt,pt,Dt,Yt=F,Ut=0)=>{let se=[];for(let en=0;en<=8;en++){let Pn=He(k,nt,en/8),si=z(He(F,Yt,en/8),Pn);si.x*=1+Ut,si.z*=1+Ut,se.push(si)}let ce=new Ge(se),we=new Ke(ce,36,pt,9),gn=we.attributes.position;for(let en=0;en<=36;en++){let Pn=ce.getPoint(en/36),si=Math.min(1,.35+en/36*4)*(en>25?Math.max(.05,(36-en)/11):1);for(let Tr=0;Tr<=9;Tr++){let $s=en*10+Tr;gn.setXYZ($s,Pn.x+(gn.getX($s)-Pn.x)*si,Pn.y+(gn.getY($s)-Pn.y)*si,Pn.z+(gn.getZ($s)-Pn.z)*si)}}we.computeVertexNormals(),p(A,we,Dt)};for(let F of[0,1]){let k=nt=>F?1-nt:nt;St(k(.004),b+.43,qt-.05,.062,u,k(.012),-.015),St(k(.035),b+.5,qt-.02,.05,g,k(.05),0),St(k(.09),b+.52,qt-.06,.055,u,k(.1),0),St(k(.15),b+.5,qt-.03,.045,g,k(.16),0),St(k(.2),b+.4,qt-.05,.05,u,k(.22),0)}return n.userData={up:B,head:A,body:t,eyes:zt,arms:Ot,reach:Nt,scanner:At,v:$t},n}var Ue=Math.PI,ne={skin:"#f3c9a0",pants:"#3a4660",hairDark:"#2a2a33",hairBrown:"#5a3a2a",clothes:["#2f6fb8","#ef7a32","#2c3e8f","#1f8a99","#e2484d","#7fae3b","#ffffff"],orange:"#ef7a32",green:"#7fae3b",red:"#e2484d",blue:"#2f6fb8",yellow:"#f2c04b",teal:"#2f9e9a",navy:"#3b4f9a",ink:"#2b3550",leaf:["#5fae5a","#4f9e4c","#72bd62"],leafRound:["#4fb848","#7ccf52"],trunk:"#8a6a4a",trunkRound:"#8b5a3c",ground:"#a8d46f",sand:"#e3d5a3",seaA:"#7ea6d2",seaB:"#98b8de",sky:"#cfe6f6",chair:["#2c3e8f","#1f8a99","#ef7a32","#3fb4cf"],wood:"#e0a86c"},Vd={};function Gn(n,t){let e=n+(t?JSON.stringify(t):"");return Vd[e]||(Vd[e]=new Ie({color:n,flatShading:!0,...t||{}}))}var Pc=(n,t=.5)=>Gn(n,{transparent:!0,opacity:t});function fn(n,t,e,i,s,r,o=!0){let a=new gt(n,typeof t=="string"?Gn(t):t);return a.position.set(e,i,s),o&&(a.castShadow=!0,a.receiveShadow=!0),r.add(a),a}var mt=(n,t,e,i,s,r,o,a)=>fn(new xe(n,t,e),i,s,r+t/2,o,a),dn=(n,t,e,i,s,r,o,a,c=10)=>fn(new bt(n,t,e,c),i,s,r+e/2,o,a),Tn=(n,t,e,i,s,r,o=10,a=8)=>fn(new ln(n,o,a),t,e,i,s,r),Bn=(n,t=0,e=0,i=0,s=0,r=1)=>{let o=new N;return o.position.set(t,e,i),o.rotation.y=s,o.scale.setScalar(r),n&&n.add(o),o},bn=(n,t,e=Math.random)=>n+e()*(t-n);function Bs(n=7){let t=n;return()=>(t=t*16807%2147483647,t/2147483647)}function ao(n,t=256,e=160){let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new Fs(i);return s.colorSpace=cn,s.userData.canvas=i,s}var _n=(n,t)=>{let e=n.userData.tick;return n.userData.tick=e?(i,s)=>{e(i,s),t(i,s)}:t,n};function Qo(n,t,e){n.traverse(i=>{i.userData.tick&&i.userData.tick(t,e)})}var Wd,Xd,$_=()=>Wd||(Wd=ao((n,t,e)=>{n.fillStyle="#14234a",n.fillRect(0,0,t,e),n.strokeStyle="#5fe0f5",n.lineWidth=5,n.beginPath(),n.moveTo(10,120),[50,90,130,70,170,95,210,40,250,60].forEach((i,s,r)=>{s%2===0&&n.lineTo(i,r[s+1])}),n.stroke(),n.fillStyle="#7fe08a",[40,70,55,95].forEach((i,s)=>n.fillRect(20+s*30,150-i,18,i))})),K_=()=>Xd||(Xd=ao((n,t,e)=>{n.fillStyle="#0f1c3a",n.fillRect(0,0,t,e),n.strokeStyle="#5fe0f5",n.lineWidth=5,n.beginPath();for(let i=0;i<=10;i++){let s=110-Math.sin(i*.8)*35-i*4;i?n.lineTo(20+i*21,s):n.moveTo(20,s)}n.stroke(),n.fillStyle="#7fe08a";for(let i=0;i<5;i++)n.fillRect(24+i*44,128,26,14)}));function Gf(n,t,e,i,s,r,o=$_,a=0){let c=new gt(new Ee(t,e),new ee({map:o()}));c.position.set(i,s,r),c.rotation.x=a,n.add(c);let l=new gt(new xe(t+.06,e+.06,.04),Gn("#2b3550"));return l.position.z=-.025,c.add(l),c}var qd=1.7/1.48;function Xe(n={}){let t=new N,e=(n.height||1.7)/1.7,i=Bn(t,0,0,0,0,qd*e),s=n.color||ne.clothes[0],r=n.pose||"stand",o=n.swim===1?ne.skin:s,a=n.swim?ne.skin:n.pants||ne.pants,c=Bn(i),l=[],f;if(r==="sit"){let d=(n.seat??.45)/(qd*e);c.position.y=d,n.swim?(dn(.22,.24,.22,s,0,0,0,c,7),dn(.2,.22,.33,o,0,.22,0,c,7)):dn(.2,.24,.55,s,0,0,0,c,7),f=.75;for(let u of[-.08,.08])mt(.11,.13,.42,a,u,d-.12,.19,i),mt(.11,d-.12,.13,a,u,0,.37,i)}else{for(let d of[-.08,.08]){let u=Bn(i,d,.52,0);mt(.11,.52,.13,a,0,-.52,0,u),l.push(u)}c.position.y=.52,n.swim?(dn(.22,.24,.24,s,0,0,0,c,7),dn(.2,.22,.38,o,0,.24,0,c,7)):dn(.2,.24,.62,s,0,0,0,c,7),f=.8}if(Tn(.18,ne.skin,0,f,0,c,7,5),n.arms!==!1){let d=n.swim===1?ne.skin:s,u=r==="sit"?.5:.56;t.userData.arms=[-1,1].map(g=>{let y=Bn(c,g*.265,u,0);return mt(.09,.44,.1,d,0,-.44,0,y),Tn(.055,ne.skin,0,-.48,0,y,6,5),y}),n.tablet&&t.userData.arms.forEach(g=>{g.rotation.x=-.9,g.rotation.z=g.position.x>0?-.35:.35})}if(n.hair&&(Tn(.19,n.hair,0,f+.05,-.03,c,7,4).scale.y=.7),n.helmet&&(Tn(.2,n.helmet,0,f+.08,0,c,7,4).scale.y=.55),n.tablet){let d=mt(.34,.26,.03,"#2b3550",0,.36,.27,c);d.rotation.x=-.6}if(r==="sit"&&n.chair){let d=n.seat??.45,u=Bn(t);if(n.chair==="벤치"){mt(1.3,.05,.4,"#c99a62",0,d-.05,.1,u);for(let g of[-.55,.55])mt(.07,d-.05,.34,"#6b5a45",g,0,.1,u)}else{let g=n.chairColor||ne.chair[0];mt(.48,.07,.46,g,0,d-.07,.1,u),mt(.46,.46,.07,g,0,d+.1,-.33,u),mt(.07,.2,.05,"#3a3f4a",0,d-.06,-.3,u),mt(.07,.05,.2,"#3a3f4a",0,d-.06,-.2,u),dn(.03,.03,d-.13,"#3a3f4a",0,.06,.1,u,8);for(let y=0;y<5;y++){let p=Bn(u,0,.03,.1);p.rotation.y=y*Ue*2/5,mt(.05,.03,.3,"#3a3f4a",0,0,.15,p)}}}t.userData.legs=l,t.userData.up=c,t.userData.body=i;let h=Math.random()*6;if(r==="walk"||r==="run"){let d=r==="run",u=d?13:7,g=d?.8:.5,y=d?.06:.035;_n(t,(p,m)=>{h+=m*u*(n.speed||1);let x=Math.sin(h)*g;l[0].rotation.x=x,l[1].rotation.x=-x;let _=t.userData.arms;_&&!n.tablet&&(_[0].rotation.x=-x*.8,_[1].rotation.x=x*.8),i.position.y=Math.abs(Math.sin(h))*y})}else if(r==="bow")_n(t,d=>{let u=d%4-.5;c.rotation.x=u>0&&u<1.3?Math.sin(u/1.3*Ue)*.62:0});else if(r==="sit"){let d=t.rotation.y;_n(t,u=>{i.rotation.y=Math.sin(u*.6+h)*.12})}else n.look&&_n(t,d=>{i.rotation.y=Math.sin(d*.5+h)*.45});return t}function Q_(n={}){let t=new N,e=Xe({color:n.color||"#2b3550",swim:2});e.rotation.x=Ue/2.2,e.position.set(0,0,-.85),t.add(e);let i=[];for(let s=0;s<4;s++)i.push(Tn(.07,new ee({color:"#ffffff",transparent:!0,opacity:.7}),0,0,0,t,8,6));return _n(t,s=>i.forEach((r,o)=>{let a=(s*.8+o/4)%1;r.position.set(.15,.2+a*1.3,.6-a*.1),r.material.opacity=.8*(1-a)}))}function j_(n={}){let t=new N,e=Bn(t);mt(.55,.08,2.1,n.board||ne.yellow,0,0,0,e);let i=Xe({color:n.color||ne.blue,swim:1});return i.rotation.y=Ue/2,i.position.y=.08,e.add(i),_n(t,s=>{e.rotation.z=Math.sin(s*1.6)*.12,e.position.y=Math.sin(s*1.3)*.05})}function tx(n={}){let t=new N,e=n.s||1;return dn(.22,.28,1,ne.trunk,0,0,0,t,6),fn(new ze(1.3,3.2,7),Gn(n.leaf||ne.leaf[0]),0,2.6,0,t),t.scale.setScalar(e),t}function ex(n={}){let t=new N;return dn(.18,.25,2.6,ne.trunkRound,0,0,0,t,6),fn(new Wi(1.9,0),Gn(n.leaf||ne.leafRound[0]),0,3.9,0,t).scale.set(1,1.15,1),t.scale.setScalar(n.s||1),t}function nx(n={}){let t=n.w||30,e=n.d||30,i=new Ee(t,e,Math.round(t),Math.round(e));i.rotateX(-Ue/2);let s=i.attributes.position.array.slice(),r=i.attributes.position.count,o=new Float32Array(r*3),a=new Qt(ne.seaA),c=new Qt(ne.seaB),l=new Qt;for(let g=0;g<r;g++)l.copy(a).lerp(c,(s[g*3+2]+e/2)/e),o.set([l.r,l.g,l.b],g*3);i.setAttribute("color",new Mn(o,3));let f=new gt(i,new Ie({vertexColors:!0,flatShading:!0}));f.receiveShadow=!0;let h=new N;h.add(f);let d=(g,y,p)=>.12*Math.sin(.32*g+.4*y+p*1.1)+.08*Math.cos(.27*y-p*.8+.2*g),u=-1;return _n(h,g=>{if(g-u<.04)return;u=g;let y=i.attributes.position.array;for(let p=0;p<y.length;p+=3)y[p+1]=d(s[p],s[p+2],g);i.attributes.position.needsUpdate=!0,i.computeVertexNormals()})}function ix(n={}){let t=n.r||10,e=n.seed||1,i=new ye;for(let a=0;a<12;a++){let c=a/12*Ue*2,l=.8+.2*Math.sin(a*2.3+e),f=Math.cos(c)*t*l*1.3,h=Math.sin(c)*t*l*.82;a?i.lineTo(f,-h):i.moveTo(f,-h)}let s=new $e(i,{depth:1.3,bevelEnabled:!1});s.rotateX(-Ue/2);let r=new gt(s,[Gn(n.top||ne.ground),Gn(ne.sand)]);r.position.y=-.5,r.castShadow=r.receiveShadow=!0;let o=new N;return o.add(r),o}function sx(n={}){let t=new N,e=n.r||28,i=n.h||36;return fn(new ze(e,i,7),"#b9cfe0",0,i/2,0,t),fn(new ze(e*.45,i*.45,7),"#ffffff",0,i*.775+.02,0,t),t}function rx(n={}){let t=n.r||2.5,e=Bs(n.seed||3),i=new ye,s=6+Math.floor(e()*5);for(let c=0;c<s;c++){let l=(c+bn(-.25,.25,e))/s*Ue*2,f=bn(.6,1,e);c?i.lineTo(Math.cos(l)*f,Math.sin(l)*f):i.moveTo(Math.cos(l)*f,Math.sin(l)*f)}let r=new $e(i,{depth:.28,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});r.rotateX(-Ue/2);let o=new N,a=fn(r,"#f7fbff",0,0,0,o);return a.scale.set(t,1,t),_n(o,c=>{a.position.y=Math.sin(c*1.1+t)*.06-.04})}function ox(n={}){let t=new N,e=Bs(n.seed||5),i=new Wi(1,1),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=bn(.8,1.12,e);s.setXYZ(r,s.getX(r)*o,Math.max(s.getY(r)*o*1.3,-.3),s.getZ(r)*o)}return i.computeVertexNormals(),fn(i,"#d9ecf7",0,0,0,t).scale.setScalar(n.s||5),t}function ax(){let n=new N,t=Bn(n,0,0,0,-Ue/2,.9),e="#f4efe1";Tn(.62,e,0,.95,0,t).scale.set(1.45,.92,.92),Tn(.36,e,.95,1.18,0,t),Tn(.17,e,1.27,1.1,0,t),Tn(.06,"#2a2a33",1.43,1.13,0,t);for(let i of[-.15,.15])Tn(.045,"#2a2a33",1.18,1.3,i,t),Tn(.09,e,.86,1.48,i*1.6,t);for(let[i,s]of[[.55,.3],[.55,-.3],[-.55,.3],[-.55,-.3]])dn(.16,.18,.6,e,i,0,s,t,7);return n}function cx(n={}){let t=new N,e=Bs(n.seed||11),i=new ze(.07,1.5,3);i.translate(0,.75,0);let s=new ze(.13,.55,5);s.translate(0,.27,0);let r=[];for(let o=0;o<9;o++){let a={a:bn(0,6.3,e),lean:bn(.12,.45,e),h:bn(.7,1.15,e),ph:bn(0,6.3,e)},c=Bn(t,Math.cos(a.a)*.08,0,Math.sin(a.a)*.08),l=new gt(i,Gn(o%3?"#a9b85e":"#c9bb7c"));if(l.scale.y=a.h,l.castShadow=!0,c.add(l),o<4){let f=new gt(s,Gn("#a5825a"));f.position.y=1.5*a.h,c.add(f)}a.piv=c,r.push(a)}return _n(t,o=>r.forEach(a=>{let c=Math.sin(o*1.2+a.ph)*.06;a.piv.rotation.set(Math.sin(a.a)*a.lean+c,0,Math.cos(a.a)*a.lean+c*.5)}))}function Jd(n,t,e=1.3,i=.85){let s=[];for(let r=0;r<10;r++){let o=r/10*Ue*2,a=n*bn(.75,1.1,t);s.push([Math.cos(o)*a*e,Math.sin(o)*a*i])}return s}function Of(n,t,e,i,s){let r=new ye;n.forEach(([c,l],f)=>f?r.lineTo(c,-l):r.moveTo(c,-l));let o=new $e(r,{depth:i,bevelEnabled:!1});o.rotateX(-Ue/2);let a=new gt(o,Array.isArray(t)?t.map(c=>Gn(c)):Gn(t));return a.position.y=e,a.receiveShadow=!0,s.add(a),a}function lx(n={}){let t=new N;return Of(Jd(n.r||3,Bs(n.seed||2)),"#8fae5a",0,.05,t),t}function fx(n={}){let t=new N,e=n.r||10,i=Bs(n.seed||4);Of(Jd(e,i,1.3,.9),["#a89a74","#8f8466"],-.3,.3,t);let s=[],r=[];for(let o=0;o<=12;o++){let a=-e*.8+o/12*e*1.5,c=Math.sin(o*.6)*e*.25,l=.5+o*.05;s.push([c-l,a]),r.unshift([c+l,a])}return Of(s.concat(r),"#86a9d0",0,.02,t),t}function hx(){let n=new N,t=Bn(n,0,0,0,-Ue/2,.45);dn(.025,.025,.9,"#3a3a3a",.08,0,0,t,4),dn(.025,.025,.9,"#3a3a3a",-.08,0,0,t,4),Tn(.34,"#ffffff",0,1.08,0,t,9,7).scale.set(1.55,.82,.78),fn(new ze(.16,.5,5),"#ffffff",-.6,1.1,0,t).rotation.z=Ue/2+.3;let e=fn(new bt(.07,.09,.55,6),"#ffffff",.48,1.32,0,t);e.rotation.z=-.7;let i=fn(new bt(.06,.07,.55,6),"#ffffff",.62,1.72,0,t);return i.rotation.z=.35,Tn(.12,"#ffffff",.56,2,0,t,7,5),fn(new ze(.045,.5,4),"#f2c04b",.86,1.98,0,t).rotation.z=-Ue/2-.1,_n(n,s=>{t.rotation.y=-Ue/2+Math.sin(s*.35)*.35})}function ux(n={}){let t=new N,e=Bn(t,0,.08,0,-Ue/2,.45),i=n.color||"#d9534a";Tn(.17,i,0,0,0,e,8,5).scale.set(1.25,.5,1);for(let s of[-1,1]){Tn(.07,i,.16,.04,s*.17,e,6,4).scale.set(1.2,.8,.8);for(let r=0;r<3;r++){let o=mt(.03,.03,.14,"#7a2a1e",-.05+r*.06,-.045,s*.2,e);o.rotation.x=s*.5}}return Tn(.03,"#1d2230",.12,.09,.06,e,5,4),Tn(.03,"#1d2230",.12,.09,-.06,e,5,4),_n(t,s=>{let r=Math.sin(s*.7);e.position.x=r*.25,e.position.y=.08+Math.abs(Math.sin(s*9))*.01})}function dx(){let n=new N,t=.8,e=new gt(new wi(.16*t,12),new ee({color:"#3d2f22"}));e.rotation.x=-Ue/2,e.position.y=.005,n.add(e);let i=Bn(n,0,0,0,0,t);Tn(.16,"#b0604a",0,0,0,i,8,6).scale.set(1,1.3,1);for(let s=0;s<6;s++){let r=s/6*Ue*2,o=mt(.04,.04,.42,"#c0705a",Math.cos(r)*.16,-.16,Math.sin(r)*.16,i);o.rotation.y=-r,o.rotation.x=.9}return _n(n,s=>{let r=s*.25%1,o=r<.6?Math.sin(r/.6*Ue):0;i.position.y=(-.25+o*.45)*t,i.visible=o>.05,i.rotation.y=s*.6})}var Yd={회색:["#b9c9d8","#a9b9c8"],주황:["#f08a5a","#e07a4a"],노랑:["#f2c04b","#d9a93a"],하늘:["#9fb8d0","#8fa8c0"]};function $d(n="회색"){let[t,e]=Yd[n]||Yd.회색,i=new N,s=Tn(.2,t,0,0,0,i,7,5);s.scale.set(1.9,.7,.55),fn(new ze(.14,.3,4),e,-.42,0,0,s,!1).rotation.z=Ue/2;let r=new N;return i.rotation.y=-Ue/2,r.add(i),r.scale.setScalar(.3),r}function Kd(n={}){let t=new N,e=$d(n.kind);return t.add(e),n.jump?_n(t,i=>{let s=i*.55%2.6,r=s<1?Math.sin(s*Ue):-1;e.visible=r>0,e.position.set(0,r*.6,-.5+s*.45),e.rotation.x=-(.5-Math.min(s,1))*1.5}):_n(t,i=>{e.position.y=Math.sin(i*2)*.03,e.rotation.y=Math.sin(i*3)*.12}),t}function Qd(){let n=new N,t=Bn(n,0,0,0,-Ue/2,.7),e=new ln(.5,14,10);fn(e,"#24395f",0,0,0,t).scale.set(1.6,.5,.42),fn(e,"#c9d3de",0,-.08,0,t).scale.set(1.45,.34,.38);let r=fn(new ze(.28,.5,4),"#24395f",-.92,0,0,t);r.rotation.z=Ue/2,r.scale.set(1,1,.25),fn(new ze(.12,.34,3),"#24395f",.1,.26,0,t);for(let o=0;o<3;o++)mt(.06,.06,.06,"#f2c230",-.35-o*.15,.11,0,t);return _n(n,o=>{r.rotation.x=Math.sin(o*6)*.3})}function px(n={}){let t=new N,e=n.n||(n.tuna?14:30),i=n.r||(n.tuna?4:2.5),s=n.h||2,r=[],o=Bs(9);for(let a=0;a<e;a++){let c=n.tuna?Qd():$d(a%3?"회색":"주황");n.tuna&&c.scale.setScalar(bn(.85,1.25,o)),t.add(c),r.push({f:c,r:bn(i*.3,i,o),y:bn(.3,s,o),w:bn(.35,.6,o)*(a%5?1:-1),ph:bn(0,6.3,o)})}return _n(t,a=>r.forEach(c=>{let l=c.ph+a*c.w;c.f.position.set(Math.cos(l)*c.r,c.y+Math.sin(a+c.ph)*.1,Math.sin(l)*c.r),c.f.rotation.y=Math.atan2(-Math.sin(l)*Math.sign(c.w),Math.cos(l)*Math.sign(c.w))}))}function mx(n={}){let t=new N,e=n.r||10,i=Bs(n.seed||6),s=new gt(new wi(e,24),Gn("#e2cb8e"));s.rotation.x=-Ue/2,s.receiveShadow=!0,t.add(s);for(let o=0;o<14;o++){let a=bn(0,6.3,i),c=bn(e*.45,e*.9,i);fn(new _c(bn(.35,.8,i),0),"#8f8a80",Math.cos(a)*c,.1,Math.sin(a)*c,t).scale.y=.6}let r=[];for(let o=0;o<16;o++){let a=bn(0,6.3,i),c=bn(e*.45,e*.9,i),l=bn(1.6,3.2,i),f=Bn(t,Math.cos(a)*c,0,Math.sin(a)*c);dn(.07,.12,l,o%2?"#4f9a5a":"#6fae4a",0,0,0,f,5),r.push({piv:f,ph:bn(0,6,i)})}return _n(t,o=>r.forEach(a=>{a.piv.rotation.z=Math.sin(o*.9+a.ph)*.08,a.piv.rotation.x=Math.cos(o*.7+a.ph)*.05}))}function gx(n={}){let t=new N,e=n.s||2,i=new Ie({color:"#f4f6fa",transparent:!0,opacity:.55,depthWrite:!1});return[[0,1,0,2.4],[2.4,.9,.8,2],[-2.4,.8,-.4,2.1],[1,1.2,-1.6,1.8],[-1,1,1.5,1.9],[3.8,.7,-.8,1.5],[-3.8,.6,.8,1.6]].forEach(([s,r,o,a])=>{let c=new gt(new ln(a*e,10,8),i);c.position.set(s*e,r*e,o*e),c.scale.y=.55,t.add(c)}),_n(t,s=>{t.position.x=Math.sin(s*.15)*e*.6})}var Ki="#ffffff";function jd(){let n=new N;return mt(1.4,.72,.75,Ki,0,0,0,n),n}function yx(n={}){let t=new N;return mt(.5,.5,.5,n.color||ne.chair[0],0,0,0,t),t}function tp(n={}){let t=jd();if(mt(.5,.5,.5,n.chairColor||ne.chair[1],0,0,.75,t),n.monitor!==!1&&(Gf(t,.8,.5,0,1.05,-.18),mt(.08,.2,.08,"#9aa3b0",0,.72,-.2,t)),n.worker!==!1){let e=Xe({pose:"sit",seat:.5,color:n.color||ne.clothes[0]});e.position.z=.78,e.rotation.y=Ue,t.add(e)}return t}function _x(n={}){let t=new N,e=n.L||3.6,i=1.2;mt(e,.74,i,ne.wood,0,0,0,t);for(let s=-e/2+.6;s<e/2-.3;s+=1)for(let r of[-i/2-.45,i/2+.45])mt(.48,.5,.48,"#2c3e8f",s,0,r,t);return t}function xx(){let n=new N;dn(.6,.6,.72,ne.wood,0,0,0,n,14);for(let t=0;t<3;t++)mt(.5,.45,.5,"#3fb4cf",Math.cos(t*2.1)*1.05,0,Math.sin(t*2.1)*1.05,n);return n}function ep(n={}){let t=new N,e=n.color||"#e9dfc6";return mt(.85,.42,.85,e,0,0,0,t),mt(.85,.78,.18,e,0,0,-.34,t),t}function Ex(){let n=new N;return["#9a9a9e","#f0b733","#e6dccb","#bdb8ae"].forEach((e,i)=>{let s=(i-1.5)*1.15;mt(1.1,.42,.9,e,s,0,0,n),mt(1.12,.8,.22,e==="#f0b733"?"#e6dccb":e,s,0,-.4,n)}),n}function vx(n={}){let t=new N,e=n.L||2.8,i="#c9955f",s="#c9cbcf";mt(e+1.4,1.1,.1,i,0,0,-.42,t);for(let r of[-(e/2+.35),e/2+.35])mt(.7,.55,.73,i,r,0,0,t);return mt(e,.4,.73,i,0,0,0,t),mt(e,.12,.7,s,0,.4,.015,t),mt(e,.38,.2,s,0,.62,-.27,t),n.table!==!1&&(mt(1.8,.42,.65,Pc("#d6eef5",.55),0,0,1.15,t),Zd(t,-.7,2.1),Zd(t,.7,2.1)),t}function Zd(n,t,e){let i=ep();i.position.set(t,0,e),i.rotation.y=Ue,n.add(i)}function Mx(n={}){let t=new N,e=n.L||4,i="#c9955f",s="#2b2f36";mt(e,.06,.7,i,0,1.02,0,t),mt(e,.3,.1,i,0,1.02,-.32,t);for(let r=-e/2+.1;r<e/2;r+=1.2)mt(.07,1.02,.07,s,r,0,-.3,t);mt(e,.05,.07,s,0,.3,-.3,t);for(let r=-e/2+.45;r<e/2-.2;r+=.85)dn(.2,.2,.72,"#f7f7f5",r,0,.6,t,16);return t}function bx(n={}){let t=new N,e=n.w||2.2,i=n.d||2.2,s=Ki,r=1.6;mt(e,r,.14,s,0,0,-i/2,t),mt(.14,r,i,s,-e/2,0,0,t),mt(.14,r,i,s,e/2,0,0,t);let o=tp({worker:n.worker!==!1});return o.position.z=-i/2+.45,t.add(o),t}function Tx(){let n=new N;return mt(3,.95,.8,"#6f7681",0,0,-.2,n),mt(3,1.2,.4,"#5d6470",0,0,.4,n),mt(3.1,.05,1.3,"#f2f4f7",0,1.2,0,n),mt(.5,.32,.05,"#1d2430",0,1.29,-.2,n),n}function wx(){let n=new N,t="#efe6d6";dn(.34,.34,.06,Ki,0,.7,0,n,16),dn(.04,.04,.7,"#c9d1dc",0,0,0,n,6);for(let e of[-.75,.75]){let i=Bn(n,0,0,e,e>0?Ue:0);mt(.62,.55,.6,t,0,0,0,i),mt(.62,.42,.1,t,0,.41,-.28,i)}return n}function Sx(n={}){let t=new N,e=n.L||3;return mt(e,.88,.65,"#f6f7f8",0,0,0,t),mt(e,.04,.67,"#e4e1da",0,.88,0,t),mt(.8,.03,.4,Gn("#8d949c"),-e/2+1.4,.9,.05,t),mt(e,.05,.3,"#f6f7f8",0,1.9,-.17,t),t}function Rx(){let n=new N;return mt(.8,1.8,.75,"#5f646b",0,0,0,n),mt(.04,.7,.04,"#c9d1dc",.3,.9,.39,n),n}function Ax(){let n=new N;return mt(.4,1.25,.4,"#f6f7f8",0,0,0,n),mt(.2,.08,.05,"#2f6fb8",0,.95,.21,n),n}function Cx(){let n=new N;dn(.42,.42,.04,"#f6f7f8",0,.7,0,n,18),dn(.06,.06,.7,"#f6f7f8",0,0,0,n,8);for(let[t,e]of[[.75,0],[-.75,0],[0,.75],[0,-.75]])mt(.44,.06,.44,"#9aa0a8",t,.4,e,n),mt(.4,.4,.4,"#d8b88c",t,0,e,n),mt(e?.44:.06,.32,t?.44:.06,"#f6f7f8",t*1.27,.46,e*1.27,n);return n}function Px(){let n=new N;mt(4.4,3.4,.5,"#eef0e2",0,0,0,n);let t=new gt(new Ee(3.4,2),new ee({color:"#c9b8f0"}));return t.position.set(0,2.1,.26),n.add(t),n}var Os="#2f3540",np="#4a5160",co="#aeb6bf";function Lx(){let n=new N;mt(.76,.22,1.9,Os,0,0,0,n),mt(.56,.03,1.6,np,0,.22,.05,n);for(let t of[-.34,.34])mt(.08,1.25,.1,co,t,0,-.9,n);return mt(.8,.1,.35,Os,0,1.25,-.88,n),n}function Ix(){let n=new N;mt(.24,.12,1.1,Os,0,0,0,n),mt(.12,.6,.12,co,0,.12,.3,n),mt(.36,.08,.45,Os,0,.72,.27,n),mt(.12,.85,.12,co,0,.12,-.4,n),mt(.6,.05,.18,Os,0,.97,-.45,n);let t=fn(new bt(.25,.25,.08,14),"#c94b4b",0,.35,-.1,n);return t.rotation.z=Ue/2,n}function Dx(){let n=new N;mt(.45,.1,1.8,Os,0,.4,0,n);for(let t of[-.7,.7])mt(.15,.4,.1,co,0,0,t,n);return n}function Hx(){let n=new N;for(let t of[-1.45,1.45])mt(.1,2.1,2.6,co,t,0,0,n);mt(2.9,.06,2.6,co,0,2.1,0,n),mt(2.3,1.1,.5,Os,0,0,-1,n),mt(1.2,.12,1.2,np,0,.35,.2,n);for(let t of[-1.05,1.05])mt(.1,.05,1.8,Os,t,1.45,.1,n);return n}function Ux(){let n=new N;mt(2.4,.86,.75,Ki,0,0,0,n),mt(2.5,.05,.82,"#2b3550",0,.86,0,n);let t=Bn(n,-.5,.91,0);mt(.2,.06,.2,"#2b3550",0,0,0,t),dn(.03,.03,.28,"#d0d0d0",0,.06,0,t,6).rotation.z=.3,dn(.05,.035,.15,"#2b3550",.05,.31,0,t,6),[["#e2484d",.2],["#2f9e9a",.45],["#f2c04b",.7]].forEach(([i,s])=>dn(.05,.06,.18,Pc(i,.85),s,.91,0,n,8));let e=Xe({color:Ki,hair:ne.hairDark});return e.position.z=.7,e.rotation.y=Ue,n.add(e),n}function Nx(){let n=new N;mt(1.6,.7,.8,"#5a6170",0,0,0,n),mt(1.5,.9,.7,Pc("#9fd8f2",.5),0,.7,0,n);for(let e=0;e<3;e++)fn(new ze(.06,.6,4),"#4f9a6a",-.45+e*.45,1,-.1,n);let t=Kd({kind:"주황"});return t.position.y=1.2,n.add(t),_n(n,e=>{t.position.x=Math.sin(e*.8)*.5,t.rotation.y=Math.cos(e*.8)>0?Ue/2:-Ue/2})}function ip(n={}){let t=new N,e=.9,i=2.4,s=1.25,r=ao((u,g,y)=>{},128,256),o=r.userData.canvas,a=o.getContext("2d"),c=()=>{a.fillStyle="#1d2740",a.fillRect(0,0,128,256);for(let u=0;u<14;u++){a.fillStyle="#2c3a5e",a.fillRect(10,8+u*17.5,108,12);for(let g=0;g<6;g++)a.fillStyle=Math.random()<.6?"#5fe0f5":"#7fe08a",a.fillRect(18+g*12,11+u*17.5,6,6)}r.needsUpdate=!0};c();let l=Gn("#1d2740"),f=Gn("#2b3550"),h=new ee({map:r});if(fn(new xe(e,i,s),[l,l,f,l,h,l],0,i/2,0,t),mt(e+.04,.1,s+.06,"#2b3550",0,i,0,t),mt(e*.32,.1,s+.06,ne.yellow,0,i+.08,0,t),n.no){let u=ao((y,p,m)=>{y.fillStyle="#fff",y.fillRect(0,0,p,m),y.fillStyle="#1d2740",y.font='900 62px "Noto Sans KR",sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText(String(n.no).padStart(2,"0"),64,52)},128,96),g=new gt(new Ee(.6,.45),new ee({map:u}));g.position.set(0,i-.35,s/2+.015),t.add(g)}let d=0;return _n(t,u=>{u-d>.6&&(d=u,c())})}function zx(n={}){let t=new N,e=n.n||6,i=.5,s=0;for(let[r,o]of[[-1.9,0],[1.9,Ue]])for(let a=0;a<e;a++){let c=ip({no:++s});c.position.set((a-(e-1)/2)*(.9+i),0,r),c.rotation.y=o,t.add(c)}for(let r of[-.7,0,.7]){let o=new gt(new xe(e*1.4,.03,.14),new ee({color:"#53d6ff"}));o.position.set(0,.02,r),t.add(o)}return t}function Fx(){let n=new N;mt(4,.75,1,Ki,0,0,0,n);for(let e of[-1,1])Gf(n,1.5,.95,e,1.45,-.2,K_),mt(.1,.5,.1,"#9aa3b0",e,.75,-.25,n);let t=Xe({pose:"sit",seat:.5,color:Ki});return t.position.z=1.2,t.rotation.y=Ue,n.add(t),n}function Ox(n={}){let t=new N,e=Gn("#dfe4ea"),i=n.image?new Ec().load(n.image):ao((s,r,o)=>{s.fillStyle="#ffffff",s.fillRect(0,0,r,o),s.fillStyle="#2c3e8f",s.fillRect(0,0,r,220),s.fillStyle="#fff",s.font='900 58px "Noto Sans KR",sans-serif',s.fillText("기업 이름",34,130),s.fillStyle="#2c3e8f",s.font='700 36px "Noto Sans KR",sans-serif',["주요 기술","제품·서비스","실증 사례"].forEach((a,c)=>s.fillText(a,34,330+c*230)),s.fillStyle="#e6ebf2";for(let a=0;a<3;a++)s.fillRect(34,360+a*230,r-68,140);s.fillStyle="#ef7a32",s.fillRect(0,o-40,r,40)},410,1120);return i.colorSpace=cn,fn(new xe(.82,2.24,.05),[e,e,e,e,new ee({map:i}),e],0,1.3,0,t),mt(.7,.06,.36,"#9aa3b0",0,0,0,t),t}var Bf={스타트업:"#e0702a",입주기업:"#2c3e8f",입주가능:"#6fa82e",앵커기업:"#ef7a32",KMI:"#2f6fb8"};function Bx(n={}){let t=new N,e=Bf[n.kind]||Bf.입주기업,i=Bn(t,-.55,0,0);mt(1.1,2.15,.26,e,.55,0,0,i);for(let c of[.16,-.16])Tn(.06,"#e7e9ee",.98,1.05,c,i,8,6);let s=n.label||"000 기업명",r=document.createElement("canvas");r.width=512,r.height=128;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,128),o.fillStyle="#fff",o.font='900 56px "Noto Sans KR",sans-serif',o.textBaseline="middle",o.fillText(s,22,66);let a=new Fs(r);a.colorSpace=cn;for(let[c,l]of[[.1,0],[-.1,Ue]]){let f=new gt(new Ee(2,.5),new ee({map:a}));f.position.set(.25,2.55,c),f.rotation.y=l,t.add(f)}return t.userData.open=0,_n(t,(c,l)=>{let f=n.auto?c%6<3?1:0:t.userData.open;i.userData.a=(i.userData.a||0)+(f-(i.userData.a||0))*Math.min(1,l*4),i.rotation.y=-i.userData.a*1.45})}function Gx(){let n=new N,t=2.6,e=2.2;return mt(t,2.7,e,Ki,0,0,0,n),mt(t-.9,2.1,.08,"#5d6b82",0,0,e/2,n),mt(t-1.1,2,.05,Gn("#c9d1dc"),0,.05,e/2+.05,n),mt(.02,2,.06,"#9aa3b0",0,.05,e/2+.06,n),n}function kx(n={}){let t=new N,e=n.L||5,i=2.7,s=7,r="#cfd6e0";mt(e,.3,i,r,0,0,0,t);for(let o=0;o<s;o++){let a=-e/2+e*(o+.5)/s;mt(e/s,.3+(o+1)*.18,i/2,r,a,0,-i/4,t),mt(e/s,.3+(s-o)*.18,i/2,r,a,0,i/4,t)}return t}function Vx(){let n=new N;mt(2.6,2.6,.14,"#7d8596",0,0,0,n);for(let t=1;t<4;t++)mt(2.6,.05,.18,"#c3cad6",0,t*.62,0,n);return n}function Wx(){let n=new N;return mt(1.2,1.1,.5,"#c8a46a",0,0,0,n),mt(.02,.9,.02,"#8a6a3a",0,.1,.26,n),n}function Xx(n={}){let t=new N;return mt(n.L||4,n.h||2.4,.14,Ki,0,0,0,t),t}var kt=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),ni=ne.clothes;var XM=[kt("person.stand","사람","서 있는 사람","미래상 · 층별 안내","키 1.7m. 옷 색을 바꿔 씀",Xe,[{label:"파랑",o:{color:ni[0]}},{label:"주황",o:{color:ni[1]}},{label:"남색",o:{color:ni[2]}},{label:"청록",o:{color:ni[3]}},{label:"빨강",o:{color:ni[4]}},{label:"연두",o:{color:ni[5]}},{label:"흰색",o:{color:ni[6]}}]),kt("person.walk","사람","걷는 사람","층별 안내","다리를 번갈아 내딛음. 장면에서는 정해진 길을 따라 이동",n=>Xe({...n,pose:"walk"}),[{label:"파랑",o:{color:ni[0]}},{label:"주황",o:{color:ni[1]}},{label:"연두",o:{color:ni[5]}}]),kt("person.run","사람","달리는 사람","층별 안내(체력단련실)","제자리 달리기",n=>Xe({...n,pose:"run"}),[{label:"빨강",o:{color:ni[4]}}]),kt("person.sit","사람","앉은 사람","미래상 · 층별 안내","앉는 높이 0.45m 기준. 몸을 조금씩 돌림. o.chair로 의자(사무 의자) · 벤치를 함께 놓음",n=>Xe({...n,pose:"sit"}),[{label:"파랑",o:{color:ni[0]}},{label:"흰색",o:{color:ni[6]}},{label:"의자에 앉음",o:{color:ni[0],chair:!0}},{label:"벤치에 앉음",o:{color:ni[1],chair:"벤치"}}]),kt("person.bow","사람","인사하는 사람","층별 안내(입주기업 문 앞)","허리 숙여 인사를 되풀이",n=>Xe({...n,pose:"bow"}),[{label:"남색",o:{color:ni[2]}}]),kt("person.worker","사람","작업자(안전모)","미래상(부두·위판장)","안전모 색을 고름",n=>Xe({color:ne.orange,helmet:"#ffffff",...n}),[{label:"흰 안전모",o:{helmet:"#ffffff"}},{label:"노란 안전모",o:{helmet:ne.yellow,color:ne.yellow}}]),kt("person.inspector","사람","검수원(태블릿)","미래상(어획량 자원관리)","노란 안전모와 태블릿",n=>Xe({color:ne.navy,helmet:ne.yellow,tablet:!0,...n})),kt("person.researcher","사람","연구원","미래상(해양바이오 연구동)","흰 옷과 머리카락",n=>Xe({color:Ki,...n}),[{label:"검은 머리",o:{hair:ne.hairDark}},{label:"갈색 머리",o:{hair:ne.hairBrown}}]),kt("person.swim","사람","수영객","미래상(해양관광)","수영복 두 가지",n=>Xe({color:ne.red,...n}),[{label:"하의만",o:{swim:1}},{label:"전신",o:{swim:2,color:ne.teal}}]),kt("person.surfer","사람","서퍼(보드 포함)","미래상(해양관광)","보드 길이 2.1m. 파도에 흔들림",j_),kt("person.diver","사람","다이버","미래상(해양관광)","물속 자세와 올라가는 물방울",Q_),kt("nature.coneTree","자연","나무(원뿔형)","미래상 · 층별 안내 배경","높이 약 4.2m. 잎 색 세 가지",tx,[{label:"초록",o:{leaf:ne.leaf[0]}},{label:"짙은 초록",o:{leaf:ne.leaf[1]}},{label:"연한 초록",o:{leaf:ne.leaf[2]}}]),kt("nature.roundTree","자연","나무(둥근 잎)","층별 안내 조경","높이 약 6m",ex,[{label:"초록",o:{leaf:ne.leafRound[0]}},{label:"연두",o:{leaf:ne.leafRound[1]}}]),kt("nature.sea","자연","바다(물결)","미래상 · 층별 안내","크기를 정해 깔고 물결이 움직임. 기본 30×30m",nx),kt("nature.island","자연","섬","미래상","수면 위 0.8m, 옆면 모래색. 기본 반지름 10m",ix,[{label:"작은 섬",o:{r:6,seed:1}},{label:"큰 섬",o:{r:12,seed:2}}]),kt("nature.tidalFlat","자연","갯벌과 갯골","미래상(습지·블루카본)","갯벌 바닥과 굽은 물길",fx),kt("nature.saltMarsh","자연","염생식물 군락","미래상(습지)","갯벌 위 풀밭",lx),kt("nature.reeds","자연","갈대 덤불","미래상(습지)","높이 1.5~2m. 바람에 흔들림",cx),kt("nature.egret","자연","백로","미래상(습지)","키 약 0.95m. 고개를 천천히 돌림",hx),kt("nature.crab","자연","게","미래상(갯벌)","폭 약 0.25m. 옆걸음",ux,[{label:"빨강",o:{color:"#d9534a"}},{label:"주황",o:{color:"#e07a3c"}}]),kt("nature.octopus","자연","낙지","미래상(갯벌)","구멍을 드나듦",dx),kt("nature.fish","자연","물고기","미래상(양식장·습지)","길이 약 0.4m",Kd,[{label:"회색",o:{kind:"회색"}},{label:"주황",o:{kind:"주황"}},{label:"노랑",o:{kind:"노랑"}},{label:"뛰어오르기",o:{kind:"하늘",jump:!0}}]),kt("nature.school","자연","물고기 떼","미래상(양식장)","반지름 안에서 돎. 기본 30마리",px,[{label:"작은 물고기",o:{}},{label:"참다랑어",o:{tuna:!0}}]),kt("nature.tuna","자연","참다랑어","입주기업 장면(아가비타)","길이 약 1.4m",Qd),kt("nature.seabed","자연","해저면","미래상(양식장 물속)","모래 바닥 · 바위 · 흔들리는 해초",mx),kt("nature.fog","자연","해무","미래상(AI 해양감시)","천천히 흘러감",gx),kt("nature.snowMountain","자연","설산","미래상(북극항로)","배경용. 기본 높이 36m",sx),kt("nature.iceberg","자연","빙산","미래상(북극항로)","배경용. 기본 지름 약 10m",ox),kt("nature.iceFloe","자연","유빙","미래상(북극항로)","물에 뜬 얼음 조각. 기본 지름 약 4m",rx,[{label:"모양 1",o:{seed:3}},{label:"모양 2",o:{seed:8,r:1.6}}]),kt("nature.polarBear","자연","북극곰","미래상(북극항로)","몸길이 약 2.3m",ax),kt("office.desk","사무·실내","책상","층별 안내","1.4 × 0.75m, 높이 0.72m",jd),kt("office.chair","사무·실내","간이 의자","층별 안내","0.5m 상자형. 색 네 가지",yx,ne.chair.map((n,t)=>({label:["남색","청록","주황","하늘"][t],o:{color:n}}))),kt("office.workDesk","사무·실내","근무 자리","미래상 · 층별 안내","책상 · 의자 · 화면 · 근무자 한 벌",tp,[{label:"근무자 있음",o:{}},{label:"빈자리",o:{worker:!1}}]),kt("office.cubicle","사무·실내","칸막이 자리","층별 안내(7층 KMI 셀)","높이 1.6m 칸막이, 앞쪽 트임",bx),kt("office.meeting","사무·실내","회의 탁자","층별 안내(회의실·704호)","나무 탁자와 양쪽 의자. 기본 길이 3.6m",_x,[{label:"3.6m",o:{L:3.6}},{label:"6m",o:{L:6}}]),kt("office.lounge","사무·실내","라운지 탁자","층별 안내(휴게실)","둥근 탁자와 소파 의자 셋",xx),kt("office.armChair","사무·실내","1인 소파 의자","층별 안내(코지라운지)","등받이가 뒤(-Z)",ep),kt("office.moduleSofa","사무·실내","모듈 소파","층별 안내(4층 코지라운지)","회색·노랑·베이지 네 칸",Ex),kt("office.builtinSofa","사무·실내","붙박이 소파","층별 안내(4층 코지라운지)","나무 상자 사이 소파, 앞에 유리 탁자와 1인 의자",vx,[{label:"탁자 포함",o:{}},{label:"소파만",o:{table:!1}}]),kt("office.standingDesk","사무·실내","스탠딩 데스크","층별 안내(4층 창가)","상판 높이 1.02m, 높은 의자",Mx),kt("office.infoDesk","사무·실내","안내데스크","층별 안내(1층 로비)","앞이 높은 2단 카운터",Tx),kt("office.cafe","사무·실내","카페 탁자","층별 안내(1층 카페)","둥근 탁자와 의자 둘",wx),kt("office.sink","사무·실내","탕비실 싱크대","층별 안내(탕비실)","긴 싱크대와 위 선반. 기본 3m",Sx),kt("office.fridge","사무·실내","냉장고","층별 안내(탕비실)","높이 1.8m",Rx),kt("office.purifier","사무·실내","정수기","층별 안내(탕비실)","높이 1.25m",Ax),kt("office.pantryTable","사무·실내","탕비실 탁자","층별 안내(탕비실)","둥근 탁자와 의자 넷",Cx),kt("office.led","사무·실내","대형 화면 벽","층별 안내(1층 로비)","화면 3.4 × 2.0m",Px),kt("office.treadmill","사무·실내","러닝머신","층별 안내(체력단련실)","길이 1.9m",Lx),kt("office.bike","사무·실내","실내 자전거","층별 안내(체력단련실)","",Ix),kt("office.bench","사무·실내","운동 벤치","층별 안내(체력단련실)","",Dx),kt("office.weight","사무·실내","웨이트 기구","층별 안내(체력단련실)","틀 높이 2.1m",Hx),kt("office.lab","사무·실내","실험대","미래상(해양바이오 연구동)","현미경 · 시약병 · 연구원",Ux),kt("office.tank","사무·실내","연구용 수조","미래상(해양바이오 연구동)","받침 위 수조, 물고기가 오감",Nx),kt("office.rack","사무·실내","서버 랙","미래상 · 층별 안내(전산실)","높이 2.4m. 표시등이 깜빡임",ip,[{label:"번호 없음",o:{}},{label:"번호 01",o:{no:1}}]),kt("office.serverRoom","사무·실내","서버실(랙 12대)","층별 안내(1층 전산실)","두 줄 마주 보기, 가운데 냉복도",zx),kt("office.control","사무·실내","관제석","층별 안내(1층 전산실)","책상 · 화면 둘 · 근무자",Fx),kt("office.banner","사무·실내","전시 배너","층별 안내(입주기업 문 옆)","높이 약 2.4m. 기업 배너 그림을 넣어 씀",Ox),kt("office.door","사무·실내","방 문(문패)","층별 안내","문 색은 공간 종류에 따름",Bx,Object.keys(Bf).map(n=>({label:n,o:{kind:n,label:n==="KMI"?"701 KMI":n==="입주가능"?"406 입주 가능":"000 "+n,auto:!0}}))),kt("office.elevator","사무·실내","엘리베이터","층별 안내","승강로와 문",Gx),kt("office.stairs","사무·실내","계단(꺾인 계단)","층별 안내(코어)","한쪽은 오르고 반대쪽은 내려옴",kx),kt("office.shutter","사무·실내","고속 셔터 문","층별 안내(1층 연구실 복도)","2.6 × 2.6m",Vx),kt("office.cabinet","사무·실내","나무 수납장","층별 안내(7층 KMI)","1.2 × 0.5m, 높이 1.1m",Wx),kt("office.partition","사무·실내","칸막이 벽","층별 안내","두께 0.14m, 높이 2.4m",Xx,[{label:"높이 2.4m",o:{}},{label:"높이 1.6m",o:{h:1.6}}])],li={put:fn,B:mt,C:dn,S:Tn,G:Bn,rnd:bn,seeded:Bs,addTick:_n,glass:Pc,tex:ao,mat:Gn,screen:Gf};var{put:Oe,B:$,C:ve,S:yi,G:kn,seeded:Lc,addTick:qe,tex:jo}=li,Ht=Math.PI,fi=n=>new ee({color:n});function ke(n,t,e,i=-Ht/2,s={}){let r=e/t,o=s.W?s.W/s.W0:r,a=s.H?s.H/s.H0:o*(s.k||1),c=new N;return n.rotation.y+=i,n.scale.multiply(new S(r,a,o)),c.add(n),c.userData.s={x:r,y:a,z:o},c.userData.scale=a,c}var Vf=(n,t)=>{let e=t.userData.s,i=Math.abs(Math.sin(n.rotation.y))>.5;return n.scale.multiply(new S(1/(i?e.z:e.x),1/e.y,1/(i?e.x:e.z))),n},dr=["#ef7a32","#2f9e9a","#3b4f9a","#f2c04b","#7fae3b","#c94c6a","#5aa7d9"],sp={};function op(n){return sp[n]||(sp[n]=new Ie({map:jo((t,e,i)=>{t.fillStyle=n,t.fillRect(0,0,e,i),t.fillStyle="rgba(0,0,0,.13)";for(let s=4;s<128;s+=9)t.fillRect(s,0,3,64);t.fillStyle="rgba(255,255,255,.18)",t.fillRect(0,0,128,4)},128,64)}))}var qx={"20ft":[6.058,2.591,2.438],"40ft":[12.192,2.591,2.438]};function Wf(n={}){let[t,e,i]=qx[n.size||"20ft"],s=new N,r=new gt(new xe(i,e,t),op(n.color||dr[0]));return r.position.y=e/2,r.castShadow=r.receiveShadow=!0,s.add(r),s}var Xf=new xe(2.05,.86,1.12),qf=n=>op(dr[Math.floor(n()*dr.length)]),Yx=(()=>{let n=new ye;return n.moveTo(-8.4,-2.3),n.lineTo(4.6,-2.3),n.quadraticCurveTo(7.6,-2.1,8.9,0),n.quadraticCurveTo(7.6,2.1,4.6,2.3),n.lineTo(-8.4,2.3),n.lineTo(-8.6,0),n.closePath(),n})();function ap(n,t,e="#f5f5f2"){let i=(s,r,o,a=1)=>{let c=new $e(Yx,{depth:s,bevelEnabled:!1});c.rotateX(-Ht/2),Oe(c,r,0,o,0,n).scale.set(a,1,a)};i(1.3,"#2f3b55",-1),i(1.75,t,.3),i(.32,e,2.05,.985)}function Zx(n,t=-6.6,e="#f7f7f3"){$(2.6,3,3.7,e,t,2.35,0,n),$(3.1,.95,4.6,e,t+.2,5.35,0,n),$(.06,.42,4.2,"#26375e",t+1.77,5.62,0,n);for(let i of[-2.31,2.31])$(2.6,.36,.06,"#26375e",t+.2,5.65,i,n);for(let i=0;i<3;i++)$(.06,.28,3.2,"#26375e",t+1.32,2.9+i*.8,0,n)}function Jx(n="#d23b3b",t={}){let e=new N,i=Lc(t.seed||5);ap(e,n,t.stripe),Zx(e),ve(.55,.65,1.7,t.funnel||n,-7.8,6.3,0,e),ve(.66,.66,.32,"#f2c04b",-7.8,6.3,0,e);for(let s of[-3.3,-1.15,1,3.15,5.3])for(let r of[-1.18,0,1.18]){let o=s>4.5?r===0?2:1:(t.low?1:2)+(i()<.5?1:0);for(let a=0;a<o;a++){let c=new gt(Xf,qf(i));c.position.set(s,2.8+a*.88,r),c.castShadow=!0,e.add(c)}}if(t.icebreaker){let s=Oe(new ze(1.25,3.2,4),"#a92e31",8.4,.35,0,e);s.rotation.set(Ht/4,0,-Ht/2),s.scale.set(1,1,.55)}if(t.sensor){yi(.75,"#ffffff",-6.4,7.4,0,e),ve(.08,.08,1.2,"#d0d0d0",-5.2,6.3,0,e);let s=ve(.35,.35,.3,"#2f9e9a",-5.2,7.5,0,e);qe(e,r=>{s.rotation.y=r*4})}else{ve(.06,.06,1.6,"#d0d0d0",-6.4,6.3,0,e);let s=$(1.1,.1,.16,"#f2c04b",-6.4,7.85,0,e);qe(e,r=>{s.rotation.y=r*1.5})}return e}function Rn(n,t=.03){let e=n.userData.scale||1;return qe(n,i=>{n.children[0].position.y=Math.sin(i*1.3)*t*e,n.children[0].rotation.z=Math.sin(i*.9)*.01})}var $x=33.2/3.05/(61/4.6),Kx={초대형:{c:"#3b4f9a",opt:{},L:399.9,W:61},메탄올:{c:"#b04a8c",opt:{low:!0,funnel:"#7fae3b",stripe:"#7fae3b"},L:350,W:53.5},자율운항:{c:"#2f9e9a",opt:{sensor:!0,low:!0},L:170,W:27},쇄빙형:{c:"#d23b3b",opt:{icebreaker:!0},L:200,W:32}};function Qx(n={}){let t=Kx[n.kind||"초대형"];return Rn(ke(Jx(t.c,t.opt),17.5,n.L||t.L,-Ht/2,{W0:4.6,W:n.W||t.W,k:$x}))}function pr(n="#2f6fb8",t="#ffffff",e=1){let i=new N,s=new ye;s.moveTo(-2,-.8),s.lineTo(1.2,-.8),s.quadraticCurveTo(2.2,-.6,2.6,0),s.quadraticCurveTo(2.2,.6,1.2,.8),s.lineTo(-2,.8),s.closePath();let r=new $e(s,{depth:1,bevelEnabled:!1});return r.rotateX(-Ht/2),Oe(r,n,0,-.4,0,i),$(3.6,.12,1.5,"#f4f4f0",0,.6,0,i),$(1.4,.9,1.2,t,-.8,.7,0,i),$(.05,.3,1,"#26375e",-.08,1.2,0,i),i.scale.setScalar(e),i}function jx(n={}){return Rn(ke(pr(n.hull||"#2f6fb8","#ffffff",1),4.6,n.L||10,-Ht/2,{W0:1.6,W:3}),.04)}function tE(){let n=new N,t=pr("#2f6fb8","#ffffff",1.5);n.add(t),ve(.07,.07,3.2,"#ffffff",.6,.7,0,t,6),ve(.06,.06,2.4,"#ffffff",-1.6,.7,0,t,6);let e=ve(.04,.04,2.4,"#ffffff",.6,2.2,0,t,5);return e.rotation.z=1,$(.9,.5,.9,"#ef7a32",1.6,.7,0,t),$(1.6,.35,1.2,"#5aa7d9",1.9,.85,0,n),Rn(ke(n,6.9,14.4,-Ht/2,{W0:2.4,W:4.2}),.04)}function eE(){let n=pr("#2f6fb8","#ffffff",1.6);ve(.07,.07,3.4,"#ffffff",.5,.7,0,n,6),ve(.04,.04,2,"#ffffff",.5,2.6,0,n,5).rotation.x=Ht/2;let t=kn(n,-1.55,1.05,.45);Oe(new bt(.3,.3,.9,12),"#3a4660",0,0,0,t).rotation.x=Ht/2;for(let i of[-.47,.47])Oe(new bt(.42,.42,.06,12),"#ef7a32",0,0,i,t).rotation.x=Ht/2;$(.9,.45,.8,"#5aa7d9",.2,.7,.45,n),$(.8,.3,.7,"#ffffff",.2,1.15,.45,n);let e=nE(n,-1.5,.7,-.4);return qe(n,i=>{t.rotation.z=i*.8,e.move(i)}),Rn(ke(n,7.36,47,-Ht/2,{W0:2.56,W:9.34}),.04)}function nE(n,t,e,i){let s=kn(n,t,e,i);ve(.22,.26,.25,"#3a4660",0,0,0,s,10);let r=kn(s,0,.25,0);ve(.18,.18,.2,"#ef7a32",0,0,0,r,10);let o=kn(r,0,.2,0);$(.14,1.4,.14,"#ef7a32",0,0,0,o);let a=kn(o,0,1.4,0);yi(.12,"#3a4660",0,0,0,a,8,6);let c=kn(a);$(.12,1.4,.12,"#ef7a32",0,0,0,c);let l=kn(c,0,1.4,0);$(.36,.08,.2,"#3a4660",0,0,0,l);for(let f of[-.08,.08])$(.05,.22,.05,"#3a4660",.12,-.22,f,l);return{move:f=>{r.rotation.y=Math.sin(f*.5)*.8,o.rotation.z=.35+Math.sin(f*.9)*.25,a.rotation.z=-1.1+Math.sin(f*.9+1)*.35}}}function iE(){let n=pr("#ffffff","#e9eef4",1.35);return $(.05,.45,1.5,"#2f5fb3",1.2,.3,0,n),$(.05,.2,1.5,"#e2484d",1.2,.8,0,n),ve(.05,.05,1.3,"#999",-.9,1.6,0,n),$(.8,.08,.14,"#f2c04b",-.9,2.9,0,n),$(.06,.4,.4,"#2f5fb3",-1.95,.4,0,n),Rn(ke(n,6.21,122.3,-Ht/2,{W0:2.16,W:15}))}function sE(){let n=new N,t=new ye;t.moveTo(-1.1,-.38),t.lineTo(.9,-.38),t.lineTo(1.45,0),t.lineTo(.9,.38),t.lineTo(-1.1,.38),t.closePath();let e=new $e(t,{depth:.55,bevelEnabled:!1});e.rotateX(-Ht/2),Oe(e,"#ffffff",0,-.2,0,n),$(2.3,.1,.78,"#2f6fb8",.05,.12,0,n),$(.9,.55,.6,"#f4f6f9",-.25,.35,0,n);let i=yi(.09,fi("#ff3b3b"),-.35,1,-.12,n,8,6),s=yi(.09,fi("#3b7bff"),-.35,1,.12,n,8,6);return ve(.03,.03,.1,"#9aa3b0",-.35,.9,0,n,5),qe(n,r=>{let o=Math.sin(r*8)>0;i.visible=o,s.visible=!o}),Rn(ke(n,2.55,42.3,-Ht/2,{W0:.78,W:6.8}),.05)}function rE(){return Rn(ke(pr("#ff8a1a","#ffffff",.9),4.14,15,-Ht/2,{W0:1.44,W:4.24}),.05)}function oE(){let n=pr("#ffffff","#2f5fb3",1);return $(.05,.3,1.5,"#2f5fb3",1.3,.3,0,n),Rn(ke(n,4.6,68,-Ht/2,{W0:1.6,W:12.4}))}function aE(n="#ffffff",t="#2f6fb8",e=!0){let i=new N,s=new ye;s.moveTo(-1.1,-.42),s.lineTo(.5,-.42),s.quadraticCurveTo(1.05,-.3,1.3,0),s.quadraticCurveTo(1.05,.3,.5,.42),s.lineTo(-1.1,.42),s.closePath();let r=new $e(s,{depth:.4,bevelEnabled:!1});if(r.rotateX(-Ht/2),Oe(r,n,0,-.15,0,i),$(2.3,.07,.86,t,-.02,.08,0,i),$(.9,.3,.6,"#ffffff",-.35,.38,0,i),$(.6,.14,.62,"#26375e",-.25,.45,0,i),e){ve(.03,.03,2.6,"#dfe3ea",.1,1.5,0,i,5);let o=new ye;o.moveTo(0,0),o.lineTo(0,2.3),o.lineTo(-1.1,0),o.closePath(),Oe(new Hi(o),new Ie({color:"#fdfdfd",side:de}),.05,.3,0,i)}return i}function cE(n={}){return Rn(ke(aE("#ffffff",n.band||"#2f6fb8",n.sail!==!1),2.4,12,-Ht/2,{W0:.86,W:4}),.04)}function lE(){let n=new N,t=new ye;t.moveTo(-7,-1.35),t.lineTo(4.6,-1.35),t.quadraticCurveTo(7.4,-1.1,8.4,0),t.quadraticCurveTo(7.4,1.1,4.6,1.35),t.lineTo(-7,1.35),t.closePath();let e=new $e(t,{depth:1.7,bevelEnabled:!1});e.rotateX(-Ht/2),Oe(e,"#ffffff",0,-.75,0,n),Oe(e,"#1f3a6e",0,-.78,0,n).scale.set(1.004,.2,1.01),$(15,.14,2.72,"#2f6fb8",-.3,.62,0,n),[[12.4,2.5,-.6],[11.4,2.36,-.9],[9.8,2.2,-1.3],[7.4,1.9,-1.8]].forEach(([s,r,o],a)=>{let c=.95+a*.62;$(s,.62,r,"#f6f8fb",o,c,0,n),$(s+.02,.16,r+.02,"#5aa7d9",o,c+.3,0,n)}),$(3.2,.08,1.3,"#7fd3f2",-2.6,3.44,0,n),$(1.6,.5,1.5,"#f6f8fb",2.4,3.42,0,n),$(1.62,.14,1.52,"#26375e",2.4,3.66,0,n),ve(.06,.06,1.2,"#d0d0d0",2.8,3.9,0,n,6),ve(.55,.68,1.4,"#d23b3b",-5.2,3.4,0,n,14),ve(.57,.57,.16,"#1f2d4d",-5.2,4.7,0,n,14);for(let s=0;s<7;s++)for(let r of[-1.3,1.3])$(.72,.34,.24,"#ef7a32",-4.6+s*1.25,1.25,r,n);return n}function fE(){return Rn(ke(lE(),15.4,315.83,-Ht/2,{W0:2.72,W:43,H0:5.64,H:65}))}var rp,hE=()=>rp||(rp=jo((n,t,e)=>{n.fillStyle="#5fb84a",n.beginPath(),n.roundRect(4,4,t-8,e-8,22),n.fill(),n.fillStyle="#ffe34a",n.beginPath(),n.moveTo(70,12),n.lineTo(32,70),n.lineTo(60,70),n.lineTo(46,118),n.lineTo(98,52),n.lineTo(68,52),n.lineTo(84,12),n.closePath(),n.fill()},128,128));function lo(n,t,e,i,s,r,o){let a=new gt(new Ee(t,t),new ee({map:hE(),transparent:!0}));return a.position.set(e,i,s),a.rotation.set(r,o,0),n.add(a),a}function uE(n={}){let t=n.big!==!1,e=pr("#2f6fb8","#ffffff",t?1.1:.95);return $(3.2,.14,1.66,"#5fc25a",-.4,.02,0,e),t?($(2.6,.6,1.3,"#ffffff",-.2,1.25,0,e),$(2.4,.18,.05,"#26375e",-.2,1.6,.66,e),$(2.4,.18,.05,"#26375e",-.2,1.6,-.66,e),$(2.5,.06,1.2,"#2c4f8a",-.2,1.88,0,e),lo(e,.55,.75,1.55,.67,0,0),lo(e,.55,.75,1.55,-.67,0,Ht)):($(1.3,.06,1.1,"#2c4f8a",-.8,1.62,0,e),lo(e,.45,-.15,1.15,.62,0,0),lo(e,.45,-.15,1.15,-.62,0,Ht)),lo(e,.6,t?-1.1:-.8,t?1.95:1.69,0,-Ht/2,0),$(.55,.42,1,"#3a4660",-1.75,.6,0,e),$(.57,.07,1.02,fi("#7fe08a"),-1.75,.78,0,e),$(.57,.07,1.02,fi("#7fe08a"),-1.75,.9,0,e),Rn(ke(e,4.6*(t?1.1:.95),n.L||40,-Ht/2,{W0:1.66*(t?1.1:.95),W:n.W||11}),.04)}function dE(n,t,e="#ffffff",i=512,s=160){return jo((r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.fillStyle=e;let c=a*.72;r.font="bold "+c+'px "Noto Sans KR",sans-serif';let l=r.measureText(n).width;l>o*.9&&(c*=o*.9/l),r.font="bold "+Math.floor(c)+'px "Noto Sans KR",sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(n,o/2,a/2+2)},i,s)}function pE(){let n=new N,t=new ye;t.moveTo(-2.4,-.85),t.lineTo(1.5,-.85),t.quadraticCurveTo(2.5,-.65,2.9,0),t.quadraticCurveTo(2.5,.65,1.5,.85),t.lineTo(-2.4,.85),t.closePath();let e=new $e(t,{depth:.95,bevelEnabled:!1});e.rotateX(-Ht/2),Oe(e,"#2f7d6a",0,-.4,0,n),$(4.6,.1,1.6,"#e9eef2",.1,.55,0,n),$(4.7,.12,1.72,"#f4f6f8",.1,.42,0,n),$(1.1,1.05,1.3,"#ffffff",-1.75,.62,0,n),$(.05,.26,1.1,"#26375e",-1.18,1.32,0,n),ve(.04,.04,.9,"#d0d0d0",-1.9,1.67,0,n,5);for(let r of[-.42,.42])Oe(new bt(.42,.42,2.5,12),"#f4f6f8",.75,.95,r,n).rotation.z=Ht/2,Oe(new bt(.44,.44,.22,12),"#7fae3b",.75,.95,r,n).rotation.z=Ht/2;ve(.07,.07,1.5,"#f2c04b",-.55,.6,.62,n,6);let i=kn(n,.75,1.55,0);ve(.04,.04,1.1,"#d0d0d0",0,0,0,i,5),$(2.5,.75,.06,"#2b3550",0,1,0,i);let s=dE("메탄올 벙커링선","#2f7d6a");for(let r of[1,-1]){let o=new gt(new Ee(2.3,.55),new ee({map:s}));o.position.set(0,1.375,.04*r),o.rotation.y=r>0?0:Ht,i.add(o)}return Rn(ke(n,5.3,90,-Ht/2,{W0:1.72,W:15}),.04)}function mE(){let n=new N;ap(n,"#c8302f","#ffffff"),$(6.2,3.2,4.2,"#f7f7f3",3.2,2.3,0,n),$(4.4,1.1,4.6,"#f7f7f3",3.6,5.5,0,n),$(.06,.45,4.2,"#26375e",5.83,5.8,0,n);for(let e=0;e<3;e++)$(.06,.3,3.6,"#26375e",6.32,2.9+e*.85,0,n);ve(.07,.07,2.2,"#d0d0d0",3.2,6.6,0,n,6),yi(.55,"#ffffff",3.2,9,0,n),$(4.2,.2,4.4,"#5a6170",-5.6,2.4,0,n);let t=new gt(new us(1,1.25,20),fi("#f2c04b"));t.rotation.x=-Ht/2,t.position.set(-5.6,2.62,0),n.add(t);for(let e of[-1.7,1.7])$(.3,2.6,.3,"#ef7a32",-8.2,2.3,e,n);return $(.3,.3,3.7,"#ef7a32",-8.2,4.9,0,n),ve(.5,.6,1.6,"#c8302f",.2,2.3,0,n,10),Rn(ke(n,17.5,130,-Ht/2,{W0:4.6,W:24}))}function gE(){let n=new N;$(7,1.3,4.4,"#f2c04b",0,.6,0,n),$(2,1.6,4.4,"#ffffff",-2.6,1.9,0,n);for(let[s,r]of[[-3,-1.9],[3,-1.9],[-3,1.9],[3,1.9]])ve(.22,.22,5.3,"#d0d4da",s,-1.4,r,n,8);let t=kn(n,-2.3,1.9,0);ve(.35,.45,1.2,"#e2484d",0,0,0,t,8);let e=kn(t,0,1.1,0),i=$(.2,.2,8,"#e2484d",0,0,0,e);return i.geometry.translate(0,0,4),i.position.z=0,e.rotation.x=-.9,qe(n,s=>{t.rotation.y=Math.sin(s*.15)*.6}),ke(n,7,148,-Ht/2,{W0:4.4,W:56})}function yE(){let n=new N;return $(4.4,.7,1.9,"#3b4f9a",0,-.2,0,n),$(1.1,1.1,1.6,"#ffffff",-1.8,.5,0,n),Oe(new bt(.5,.55,2.8,10),"#f4f4f4",.6,.85,0,n).rotation.z=Ht/2,Rn(ke(n,4.4,80,-Ht/2,{W0:1.9,W:24}))}function _E(){let n=new N;return $(4.2,.7,2.6,"#2f6fb8",0,-.35,0,n),$(1.8,1.3,1.6,"#f4f6f9",-.9,.35,0,n),$(1,1,1,"#ef7a32",.9,.35,0,n),Rn(ke(n,4.2,30,-Ht/2,{W0:2.6,W:10}),.04)}function xE(){let n=new N,t=new ye;t.moveTo(-1.6,-.5),t.lineTo(1.3,-.5),t.lineTo(1.9,0),t.lineTo(1.3,.5),t.lineTo(-1.6,.5),t.closePath();let e=new $e(t,{depth:.7,bevelEnabled:!1});return e.rotateX(-Ht/2),Oe(e,"#2c3e8f",0,-.25,0,n),$(3.2,.12,.96,"#ffffff",-.15,.45,0,n),$(1.1,.75,.8,"#ffffff",-.8,.55,0,n),$(.5,.35,.62,"#f2c94c",-.8,1.3,0,n),$(1,.45,.75,"#d9434b",.5,.55,0,n),Rn(ke(n,3.5,80,-Ht/2,{W0:1,W:13}))}function EE(){let n=new N;$(.9,.3,.45,"#e2484d",0,0,0,n);let t=(i,s,r)=>{let o=Xe({pose:"sit",color:s,swim:r,seat:.3});o.scale.setScalar(.42),o.position.set(i,.05,0),o.rotation.y=Ht/2,n.add(o)};t(-.05,"#2b3550");let e=Oe(new pi(.22,2.2,4,8),"#ffd23f",-2.6,.12,0,n);return e.rotation.z=Ht/2,["#2f9e9a","#ff7fa8","#2f6fb8","#ef7a32"].forEach((i,s)=>t(-1.8-s*.55,i,1+s%2)),n.add(new di(new ge().setFromPoints([new S(-.45,.2,0),new S(-1.4,.2,0)]),new On({color:"#ffffff"}))),Rn(ke(n,4.4,9,-Ht/2,{W0:.45,W:1.2}),.05)}function vE(n={}){let t=new N;$(1.4,.14,.36,n.color||"#ef7a32",0,0,0,t);let e=Xe({pose:"sit",color:"#2f6fb8",seat:.1});e.scale.setScalar(.3),e.rotation.y=Ht/2,t.add(e);let i=$(.04,.04,1.3,"#2b3550",0,.32,0,t);return qe(t,s=>{i.rotation.y=.5+Math.sin(s*2)*.4}),Rn(ke(t,1.4,4,-Ht/2,{W0:.36,W:.7}),.04)}function ME(n={}){let t=new N,e=n.color||"#e2484d";$(3.6,.24,1.2,"#4a5568",-.7,.42,0,t);for(let r of[-2.1,-1.4,1.9])for(let o of[-.55,.55])Oe(new bt(.3,.3,.2,10),"#1d2230",r,.3,o,t).rotation.x=Ht/2;$(1.15,1.2,1.3,e,1.85,.42,0,t),$(.05,.45,1.1,"#26375e",2.43,1.02,0,t);for(let r of[-.66,.66])$(.6,.35,.04,"#26375e",1.85,1.15,r,t);let i=ke(t,4.95,16,-Ht/2,{W0:1.3,W:2.5,H0:1.62,H:3.2}),s=Xe({pose:"sit",color:"#3b4f9a"});if(s.rotation.y=Ht/2,Vf(s,i),s.position.set(1.75,.5,0),t.add(s),n.box!==!1){let r=Wf({size:"40ft",color:n.boxColor||dr[2]});r.rotation.y=Ht/2,Vf(r,i),r.position.set(-.7,.66,0),t.add(r)}return i}var kf;function bE(n,t,e,i,s,r){kf||(kf=jo((l,f,h)=>{l.fillStyle="#2f86d0",l.fillRect(0,h*.72,f,h*.14),l.save(),l.translate(h*.36,h*.4),l.strokeStyle="#2f86d0",l.lineWidth=h*.06,l.lineCap="round";for(let d=0;d<3;d++){l.save(),l.rotate(d*Math.PI/3),l.beginPath(),l.moveTo(-h*.26,0),l.lineTo(h*.26,0),l.stroke();for(let u of[-1,1])l.beginPath(),l.moveTo(u*h*.15,0),l.lineTo(u*h*.22,-h*.07),l.moveTo(u*h*.15,0),l.lineTo(u*h*.22,h*.07),l.stroke();l.restore()}l.restore(),l.fillStyle="#1f5fa8",l.font="bold "+Math.round(h*.4)+'px "Noto Sans KR",sans-serif',l.textBaseline="middle",l.fillText("냉장",h*.74,h*.42)},512,200));let o=Math.min(t*.86,i*2.56),a=o/2.56,c=new ee({map:kf,transparent:!0,depthWrite:!1});for(let l of[1,-1]){let f=new gt(new Ee(o,a),c);f.position.set(-t*.04,e+i*.5,l*(s/2+.012)),f.rotation.y=l>0?0:Ht,n.add(f)}$(.3,.42,s*.7,"#cfd6de",r+.15,e+i-.42,0,n);for(let l=0;l<3;l++)$(.02,.06,s*.6,"#7a8696",r+.31,e+i-.34+l*.11,0,n)}function TE(){let n=new N;$(3.4,1.8,1.5,"#f4f8fc",0,.3,0,n),$(1.1,1.3,1.5,"#2f6fb8",2.3,.3,0,n),bE(n,3.4,.3,1.8,1.5,1.7);for(let[t,e]of[[-1.2,.65],[-1.2,-.65],[2.2,.65],[2.2,-.65]])Oe(new bt(.32,.32,.25,8),"#333",t,.32,e,n).rotation.x=Ht/2;return ke(n,4.55,9,-Ht/2,{W0:1.5,W:2.5,H0:2.1,H:3.6})}function wE(n={}){let t=new N;for(let s of[-1.3,-.45,.45,1.3])for(let r of[-.66,.66])Oe(new bt(.22,.22,.16,10),"#1d2230",s,.22,r,t).rotation.x=Ht/2;$(3.9,.18,1.36,"#2b3550",0,.26,0,t),$(3.8,.3,1.5,"#e9eef2",0,.48,0,t),$(3.62,.07,1.53,"#2f9e8a",0,.42,0,t);for(let s of[-1,1]){$(.12,.3,1.3,"#ffd36b",s*1.96,.4,0,t),$(.04,.07,1,fi("#5fe0f5"),s*2.03,.5,0,t);for(let r of[-.6,.6])ve(.08,.08,.12,"#2b3550",s*1.78,.69,r,t,8)}let e=yi(.07,fi("#7fe08a"),0,.66,.76,t,6,4),i=ke(t,3.9,15,-Ht/2,{W0:1.53,W:3,H0:.78,H:1.7});if(n.box){let s=Wf({size:"40ft",color:dr[0]});s.rotation.y=Ht/2,Vf(s,i),s.position.y=.78,t.add(s)}return qe(i,s=>{e.visible=Math.sin(s*4)>-.6})}function SE(){let n=new N;$(1.22,.12,.86,"#2b3550",0,0,0,n),$(1.2,.3,.84,"#f4f6f8",0,.12,0,n),$(1.24,.05,.88,fi("#5fe0f5"),0,.32,0,n),ve(.12,.12,.12,"#2f9e9a",.45,.37,0,n,8);let t=yi(.07,fi("#ffb347"),-.5,.45,0,n,6,4);return $(.7,.36,.62,"#5aa7d9",-.05,.37,0,n),$(.72,.06,.64,"#ffffff",-.05,.73,0,n),qe(ke(n,1.24,1.5,-Ht/2,{W0:.88,W:1,H0:.79,H:.9}),e=>{t.visible=Math.sin(e*5)>0})}function RE(){let n=new N;return $(2.2,.34,.34,"#ffffff",0,0,0,n),$(.5,.06,2.4,"#2f6fb8",.1,.12,0,n),$(.3,.5,.06,"#2f6fb8",-1,.25,0,n),$(.18,.04,.9,"#2f6fb8",-1,.25,0,n),ke(n,2.2,37.6,-Ht/2,{W0:2.4,W:35.8,H0:.75,H:11.8})}function AE(){let n=new N,t="#2f5fb3",e=Lc(3);for(let[a,c]of[[-1.4,-1.5],[1.4,-1.5],[-1.4,2],[1.4,2]])$(.32,8,.32,t,a,0,c,n);$(3.2,.4,.4,t,0,3.2,-1.5,n),$(3.2,.4,.4,t,0,3.2,2,n),$(.5,.5,11.4,t,-1.2,8,-2.7,n),$(.5,.5,11.4,t,1.2,8,-2.7,n),$(3,.9,2.2,"#f2c04b",0,8.5,2.2,n);let i=$(2.8,.5,1.2,"#e8eef5",0,7.6,-.5,n),s=$(.06,1,.06,"#444",0,0,0,n),r=new gt(Xf,qf(e));r.rotation.y=Ht/2,r.castShadow=!0,n.add(r),qe(n,a=>{let c=a%10/10,l=u=>u*u*(3-2*u),f,h;c<.25?(f=-.5-4.7*l(c/.25),h=6.6):c<.4?(f=-5.2,h=6.6-1.45*Math.sin((c-.25)/.15*Ht)):c<.65?(f=-5.2+4.7*l((c-.4)/.25),h=6.6):(f=-.5,h=6.6-5.67*Math.sin((c-.65)/.35*Ht)),i.position.z=f,r.position.set(0,h,f);let d=7.6-h;s.scale.y=Math.max(.05,d-.4),s.position.set(0,h+.43+(d-.4)/2,f)});let o=new N;return n.rotation.y=Ht,n.scale.setScalar(75/9.4),o.add(n),o}function CE(){let n=new N,t="#2f5fb3",e=Lc(4);for(let a of[-1.3,1.3])for(let c of[-3.1,3.1])$(.3,4.2,.3,t,a,0,c,n);for(let a of[-3.1,3.1])$(2.9,.3,.4,t,0,0,a,n),$(2.9,.4,.4,t,0,3.9,a,n);for(let a of[-1.3,1.3])$(.3,.4,6.6,t,a,3.9,0,n);let i=$(2.4,.45,1.2,"#f2c04b",0,4.3,0,n),s=$(.06,1,.06,"#444",0,0,0,n),r=new gt(Xf,qf(e));r.castShadow=!0,n.add(r),qe(n,a=>{let c=-2.3+(Math.sin(a*.7)+1)*2.3;i.position.z=c;let l=.2+Math.max(0,Math.sin(a*1.4))*2.4;r.position.set(0,4.3-l-.43,c),s.scale.y=l,s.position.set(0,4.3-l/2,c)});let o=new N;return n.scale.setScalar(30/6.5),o.add(n),o}function Ic(n="#f4f4f4"){let t=new N;$(.9,.3,.9,n,0,0,0,t);let e=[];for(let[i,s]of[[.8,.8],[-.8,.8],[.8,-.8],[-.8,-.8]])$(.9,.08,.12,"#555",i/2,.12,s/2,t).rotation.y=Math.atan2(s,i),e.push(Oe(new bt(.45,.45,.03,12),new ee({color:"#dfe6ee",transparent:!0,opacity:.7}),i,.25,s,t,!1));return qe(t,i=>{t.position.y=Math.sin(i*1.3)*.1,e.forEach(s=>s.rotation.y=i*30)})}function PE(){return ke(Ic(),2.5,1,0)}function LE(n={}){let t=new N;if(n.style==="오오아이"){$(1.1,.9,.9,"#e8ecf1",0,0,0,t);for(let e of[-1,1])$(1.9,.05,.9,"#2a4f9a",e*1.55,.42,0,t);Oe(new bt(.18,.28,.3,12),"#c9d1db",0,-.1,0,t)}else{$(1,1.2,1,"#e9d9a6",0,-.6,0,t);for(let e of[-1,1])$(2.6,.08,1.1,"#3f62b8",e*1.9,-.04,0,t)}return qe(t,e=>{t.rotation.y=e*.1}),ke(t,n.style==="오오아이"?5:6.4,n.style==="오오아이"?5:6,0)}function IE(){let n=new N,t=(r,o,a,c=0,l=0,f=0)=>Oe(r,o,c,l,f,a),e=(r,o,a,c,l,f,h,d)=>$(r,o,a,c,l,f,h,d);for(let r of[-.37,.37])t(new pi(.19,2.32,4,10),"#2b3038",n,0,.1,r).rotation.z=Ht/2;e(1.9,.3,.98,"#d7303a",.05,.18,0,n),e(.55,.24,.98,"#d7303a",1.1,.18,0,n).rotation.z=-.3,e(1,.08,.8,"#24282f",0,.48,0,n);let i=kn(n,1.55,.18,0);t(new bt(.19,.19,.94,12),"#1d2128",i).rotation.x=Ht/2;for(let r=0;r<6;r++){let o=e(.05,.14,.92,"#3a4150",0,0,0,i);o.position.set(Math.cos(r)*.2,Math.sin(r)*.2,0),o.rotation.z=r}let s=kn(n,-1.1,.28,0);return e(.7,.34,.9,"#f2c94c",0,0,0,s),e(.24,.12,.28,"#ffffff",-.25,.56,0,n),t(new ln(.06,8,6),fi("#5fe0f5"),n,.15,.6,0),qe(n,r=>{i.rotation.z=-r*3}),Rn(ke(n,3.2,3.84),.03)}function DE(){let n=new N;for(let o of[-.78,.78])Oe(new bt(.3,.3,3,10),"#ffffff",0,.05,o,n).rotation.z=Ht/2,Oe(new bt(.31,.31,.4,10),"#ef7a32",1.3,.05,o,n).rotation.z=Ht/2;$(2.3,.18,1.9,"#f4f4f4",-.3,.32,0,n);let t=kn(n,1.35,.35,0);$(1.5,.08,1.2,"#2b3550",.55,0,0,t);for(let o of[-.62,.62])$(1.5,.22,.06,"#ef7a32",.55,0,o,t);t.rotation.z=-.42;let e=kn(n,-.55,.5,0),i=new fs(new so(new xe(1.3,.9,1.3)),new On({color:"#3a4660"}));i.position.y=.45,e.add(i);let s=$(1.24,1,1.24,"#9fb0c0",0,0,0,e);s.scale.y=.4;for(let[o,a]of[[-1.25,-.75],[-1.25,.75],[.15,-.75],[.15,.75]])$(.06,1.1,.06,"#9aa3b0",o,.42,a,n);$(1.7,.06,1.7,"#2c4f8a",-.55,1.52,0,n),ve(.05,.05,.9,"#9aa3b0",.5,.42,0,n,6),$(.32,.22,.3,"#ffffff",.55,1.32,0,n);let r=ve(.14,.14,.14,"#2f9e9a",.5,1.55,0,n,10);return yi(.08,fi("#7fe08a"),-.2,1.62,0,n,6,4),qe(n,o=>{r.rotation.y=o*4}),Rn(ke(n,4.3,4),.04)}function HE(){let n=new N;$(.9,.55,1.2,"#f2c04b",0,-.28,0,n);for(let e of[-1,1])Oe(new bt(.14,.14,.35,8),"#26375e",e*.55,.07,-.4,n).rotation.x=Ht/2;$(.3,.14,.06,"#26375e",0,.05,.61,n),qe(n,e=>{n.position.y=Math.sin(e)*.05});let t=new N;return n.scale.setScalar(1.5/1.2),t.add(n),t}function UE(){let n=new N;$(.6,.3,.34,"#f2c04b",0,.32,0,n);let t=[];for(let[e,i]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14]])t.push($(.06,.32,.06,"#3b4f9a",e,0,i,n));return $(.18,.16,.16,"#26375e",.32,.5,0,n),qe(n,e=>t.forEach((i,s)=>{i.rotation.z=Math.sin(e*6+s%2*Ht)*.15})),ke(n,.68,1)}function NE(){let n=new N;ve(.35,.4,.6,"#ef7a32",0,0,0,n);let t=kn(n,0,.6,0);$(.3,1.8,.3,"#ef7a32",0,0,0,t);let e=kn(t,0,1.8,0);$(1.6,.26,.26,"#ef7a32",.8,0,0,e),$(.2,.4,.4,"#555",1.6,-.3,0,e),qe(n,s=>{n.rotation.y=-Ht/2+Math.sin(s*.9)*.6,t.rotation.z=Math.sin(s*1.2)*.25,e.rotation.z=-.5+Math.sin(s*1.5)*.3});let i=new N;return n.scale.setScalar(2.5/2.66),i.add(n),i}function zE(){let n=new N;$(1,.5,5,"#4a5568",0,0,0,n);let t=[];for(let e=0;e<4;e++)t.push($(.6,.35,.6,"#5aa7d9",0,.5,0,n));return qe(n,e=>t.forEach((i,s)=>{i.position.z=-2.3+(e*.7+s*1.2)%4.6}))}function FE(n={}){let t=new N;ve(.07,.07,2.2,"#5a6170",0,0,0,t,6);let e=kn(t,0,2.2,0);if($(.45,.3,.7,"#f4f4f4",0,-.15,0,e),Oe(new bt(.12,.12,.08,10),"#1d2740",0,-0,.38,e).rotation.x=Ht/2,yi(.06,fi("#ff4b4b"),.18,0,.3,e,6,4),n.cone){let r=new ze(1.25,4.2,18,1,!0);r.translate(0,-4.2/2,0),r.rotateX(-Ht/2);let o=new gt(r,new ee({color:"#7ff0c8",transparent:!0,opacity:.22,depthWrite:!1,side:de}));o.rotation.x=.35,e.add(o)}qe(t,s=>{e.rotation.y=Math.sin(s*.4)*.6});let i=new N;return t.scale.setScalar(4/2.35),i.add(t),i}function OE(){let n=new N;ve(.06,.06,1.6,"#d0d0d0",0,0,0,n);let t=$(1.1,.1,.16,"#f2c04b",0,1.55,0,n);qe(n,i=>{t.rotation.y=i*1.5});let e=new N;return n.scale.setScalar(2/1.1),e.add(n),e}function BE(){let n=new N;ve(.08,.08,1.2,"#d0d0d0",0,0,0,n);let t=ve(.35,.35,.3,"#2f9e9a",0,1.2,0,n);return qe(n,e=>{t.rotation.y=e*4}),n}function GE(){let n=new N;$(.5,.45,1,"#e8ecf1",0,-.22,0,n);for(let e of[-.3,.3])Oe(new bt(.13,.13,.16,12),"#111a2c",-.3,0,e,n).rotation.z=Ht/2;$(.06,3,.06,"#9aa3ad",.1,.2,0,n);let t=new N;return n.rotation.y=Ht/2,n.scale.setScalar(.6),n.position.y=.22*.6,t.add(n),t}function kE(){let n=new N;$(.1,1.8,.1,"#9aa3ad",0,0,0,n);let t=kn(n,0,1.9,0);$(.45,.35,.35,"#f4f6f9",0,-.17,0,t),yi(.12,"#111a2c",.2,0,0,t,10,8),qe(n,i=>{t.rotation.y=Math.sin(i*.5)*1.2});let e=new N;return n.scale.setScalar(2.5/2.08),e.add(n),e}function VE(){let n=new N;Oe(new bt(.55,.7,.8,14),"#f2c230",0,0,0,n),$(.08,1.6,.08,"#555",0,.3,0,n);let t=$(1,.05,.7,"#24395f",0,1.5,0,n);return t.rotation.x=-.5,Oe(new bt(.03,.03,.9,5),"#555",.35,2.2,0,n),qe(n,e=>{n.position.y=Math.sin(e*1.2)*.06,n.rotation.z=Math.sin(e*.9)*.05}),n}function WE(n={}){let t=new N,e=n.color||"#f2c04b";ve(.62,.82,.8,e,0,.12,0,t),ve(.86,.86,.12,"#2b3550",0,-.2,0,t),ve(.1,.1,2.2,"#999",0,1.2,0,t),$(.8,.06,.6,"#3f62b8",0,2.1,0,t).rotation.z=.4;let i=yi(.18,fi("#fff6a0"),0,3.35,0,t);qe(t,r=>{i.visible=Math.sin(r*3)>0,t.position.y=Math.sin(r*1.1)*.08});let s=new N;return t.scale.setScalar(5/3.55),s.add(t),s}function XE(){let n=new N;ve(.9,.7,.8,"#f2c04b",0,-.3,0,n,10),ve(.12,.12,1.6,"#d0d4da",0,.5,0,n,6),$(.5,.35,.5,"#26375e",0,2.1,0,n);for(let e=0;e<3;e++){let i=new gt(new bt(.03,.03,9,4),new ee({color:"#7fd3ff",transparent:!0,opacity:.6,depthWrite:!1}));i.geometry.translate(0,4.5,0),i.position.y=2.4,i.rotation.z=.25*Math.cos(e*2.1),i.rotation.x=.25*Math.sin(e*2.1),n.add(i)}qe(n,e=>{n.position.y=Math.sin(e*1.1)*.06});let t=new N;return n.scale.setScalar(4/2.75),t.add(n),t}function qE(){let n=new N;ve(.12,.2,6.2,"#d6dce6",0,0,0,n);for(let e of[0,2.1,4.2])$(.18,.9,.45,"#ffffff",Math.cos(e)*.3,5.2,Math.sin(e)*.3,n).rotation.y=-e;let t=new N;return n.scale.setScalar(25/6.2),t.add(n),t}function YE(){let n=new N;$(.5,1.4,.4,"#7fae3b",0,0,0,n),lo(n,.42,0,1,.21,0,0);let t=yi(.1,fi("#b8ff7a"),0,1.52,0,n,6,4);qe(n,i=>{t.visible=Math.sin(i*4)>-.3});let e=new N;return n.scale.setScalar(1.8/1.62),e.add(n),e}function ZE(){let n=new N;$(1.3,1.7,.9,"#6b7382",0,0,0,n),$(1.4,.12,1,"#4a5160",0,1.7,0,n);let t=new gt(new Ee(.8,.8),new ee({map:jo((i,s,r)=>{i.fillStyle="#6b7382",i.fillRect(0,0,s,r),i.fillStyle="#ffffff",i.fillRect(46,18,10,26),i.fillRect(72,18,10,26),i.beginPath(),i.roundRect(32,42,64,40,10),i.fill(),i.fillRect(58,80,12,30)},128,128)}));t.position.set(0,1.05,.46),n.add(t),yi(.08,fi("#7fe08a"),.45,1.45,.46,n,6,4);let e=new N;return n.scale.setScalar(2/1.82),e.add(n),e}function JE(){let n=new N;for(let s of[0,2.1,4.2])$(.12,3.6,.12,"#c9ced6",Math.cos(s),0,Math.sin(s),n).rotation.z=Math.cos(s)*-.2;Oe(new ze(1.1,1.4,10),"#f2c04b",0,3.6,0,n).rotation.x=Ht,ve(1.1,1.1,.6,"#f2c04b",0,4.3,0,n);let t=Lc(2),e=[];for(let s=0;s<18;s++)e.push({m:Oe(new ln(.07,5,4),"#c98a4a",0,0,0,n,!1),o:t(),a:t()*6.3,rr:t()*1.2});qe(n,s=>e.forEach(r=>{let o=(s*.6+r.o)%1;r.m.position.set(Math.cos(r.a)*r.rr*o*2,2.9-o*2.9,Math.sin(r.a)*r.rr*o*2)}));let i=new N;return n.scale.setScalar(5/4.9),i.add(n),i}function $E(){let n=new N;return Oe(new bt(.32,.32,2.4,10),"#f2c04b",0,0,0,n).rotation.z=Ht/2,$(.06,.05,2.4,"#f2c04b",0,-.025,0,n),yi(.32,"#f2c04b",1.2,0,0,n,10,8),qe(n,t=>{n.rotation.z=Math.cos(t*.9)*.25,n.position.y=Math.sin(t*.9)*.3}),ke(n,2.4,2)}var gi={hmm:"HMM 24,000TEU급(HMM Algeciras) 전장 399.9m",ane:"메탄올 추진 컨테이너선 Ane Mærsk(16,000TEU급) 전장 350m",msc:"MSC 벨리시마(부산 준모항 운영 크루즈) 전장 약 315.8m · 폭 43m · 높이 65m",kcg:"해경 3000톤급 경비함(부산 3001함, 2024 인도) 길이 122.3m · 폭 15m. 높이는 그림 단면 비율(가정)",kcgb:"해경 신형 경비정(2022) 길이 42.3m · 폭 6.8m. 높이는 그림 단면 비율(가정)",rescue:"해경 신형 연안구조정(창원 S-59, 2024) 길이 15m · 폭 4.24m. 높이는 그림 단면 비율(가정)",guide:"국가어업지도선 무궁화25호(1,149톤) 전장 68m · 전폭 12.4m. 높이는 그림 단면 비율(가정)",wtiv:"한화오션 인도 해상풍력 설치선(2025) 길이 148m · 폭 56m. 높이·다리 길이는 가정",ferry:"부산항만공사 전기 여객선 e-Green 길이 40m · 폭 11m. 높이는 그림 단면 비율(가정)",seiner:"대형선망 본선(총톤수 214톤 기준선) 수선 길이 46.76m · 폭 9.34m. 높이는 그림 단면 비율(가정)",fisher10:"연안·근해 어선 회귀식 기준 10톤급 평균 길이 약 14.4m. 폭 4.2m는 가정",fisher5:"같은 회귀식 기준 5톤급 평균 길이 약 10m. 폭 3m는 가정",koai:"코아이 제공 사양: 길이 3.84 × 폭 1.36 × 높이 0.93m",iso:"ISO 표준 컨테이너 치수"},Le=n=>"가정값: "+n,ae=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]});var Yf=[ae("ship.container","선박","컨테이너선","미래상(자율하역·녹색해운·자율운항·북극항로)","종류마다 색과 장비가 다름. 길이는 종류별 기준값",Qx,[{label:"초대형",o:{kind:"초대형"},basis:gi.hmm+", 폭 61m, 형깊이 33.2m"},{label:"메탄올 추진",o:{kind:"메탄올"},basis:gi.ane+", 폭 53.5m. 높이는 HMM과 같은 단면 비율(가정)"},{label:"자율운항(센서)",o:{kind:"자율운항"},basis:Le("170 × 27m(중형 컨테이너선 크기로 가정)")},{label:"북극항로(쇄빙형)",o:{kind:"쇄빙형"},basis:Le("200 × 32m(내빙 컨테이너선 크기로 가정)")}]),ae("ship.cruise","선박","크루즈선","미래상(크루즈 관광)","흰 선체, 층층 객실, 빨간 굴뚝",fE,null,gi.msc),ae("ship.icebreaker","선박","쇄빙연구선","미래상(북극항로 상세)","빨간 선체, 앞 흰 상부구조, 뒤 헬기갑판과 A프레임",mE,null,Le("130 × 24m. 차세대 쇄빙연구선은 총톤수 1만6,560톤(아라온호 7,507톤의 두 배 이상)으로 알려졌으나 길이는 찾지 못함")),ae("ship.bunker","선박","메탄올 벙커링선","미래상(녹색해운항로)","녹색 선체, 연료 탱크 둘, 이름판",pE,null,Le("90 × 15m(소형 연료공급선 크기로 가정)")),ae("ship.eferry","선박","전기 여객선","미래상(섬 생활교통)","번개 표시, 초록 띠, 태양광 지붕, 배터리함",uE,[{label:"여객선",o:{}},{label:"작은 배",o:{big:!1,L:20,W:6},basis:Le("20 × 6m")}],gi.ferry),ae("ship.patrol","선박","해경 경비함","미래상(AI 해양감시)","흰 선체, 파랑·빨강 띠, 레이더 마스트",iE,null,gi.kcg),ae("ship.patrolBoat","선박","해경 경비정","입주기업 장면(인터버드)","흰 선체, 파란 띠, 번갈아 켜지는 경광등",sE,null,gi.kcgb),ae("ship.rescue","선박","구조정","미래상(AI 해양감시)","주황 선체",rE,null,gi.rescue),ae("ship.guidance","선박","어업지도선","미래상(AI 조업 안전)","흰 선체, 파란 조타실과 띠",oE,null,gi.guide),ae("ship.seiner","선박","조업선(로봇팔)","미래상(어획량 자원관리)","그물 드럼과 로봇팔이 움직임",eE,null,gi.seiner),ae("ship.fisher","선박","연안 어선","미래상(위판장)","돛대·붐·어창 상자",tE,null,gi.fisher10),ae("ship.small","선박","소형선","미래상(여러 장면)","가장 기본이 되는 작은 배. 선체 색을 고름",jx,[{label:"파랑",o:{}},{label:"청록",o:{hull:"#2f9e9a"}},{label:"보라",o:{hull:"#7a3fb0"}}],gi.fisher5),ae("ship.cargo","선박","연안 화물선","입주기업 장면(인터버드)","남색 선체, 흰 갑판, 빨간 화물",xE,null,Le("80 × 13m")),ae("ship.wtiv","선박","해상풍력 설치선","미래상(해상풍력 상세)","다리를 내리고 크레인이 돎. 다리 길이는 원래 장면보다 줄임",gE,null,gi.wtiv),ae("ship.barge","선박","운반선(풍력 기자재)","미래상(해상풍력 상세)","타워 부재를 싣고 지원항만과 설치선을 오감",yE,null,Le("80 × 24m")),ae("ship.feed","선박","급이선","입주기업 장면(아가비타)","파란 선체, 주황 사료 탱크",_E,null,Le("30 × 10m")),ae("ship.yacht","선박","요트","미래상(마리나)","돛 있음과 없음",cE,[{label:"돛 있음",o:{}},{label:"돛 없음",o:{sail:!1}},{label:"빨간 띠",o:{band:"#e2484d"}}],Le("12 × 4m")),ae("ship.banana","선박","바나나보트","미래상(해양레저 상세)","수상오토바이가 끌고 넷이 탐",EE,null,Le("전체 9m, 폭 1.2m")),ae("ship.kayak","선박","카약","미래상(해양레저 상세)","노를 저음",vE,[{label:"주황",o:{}},{label:"청록",o:{color:"#2f9e9a"}},{label:"노랑",o:{color:"#f2c04b"}}],Le("4 × 0.7m")),ae("vehicle.truck","차량","컨테이너 트럭","미래상(자율하역)","운전자와 40피트 컨테이너. 트럭 색을 고름",ME,[{label:"빨강",o:{}},{label:"주황",o:{color:"#ef7a32"}},{label:"청록",o:{color:"#2f9e9a"}},{label:"빈 트레일러",o:{box:!1}}],Le("길이 16m · 폭 2.5m · 운전석 높이 3.2m(컨테이너 포함 약 4m)")),ae("vehicle.reefer","차량","냉동탑차","미래상(수산물 유통)","눈송이와 「냉장」 표시",TE,null,Le("9 × 2.5 × 3.6m")),ae("vehicle.agv","차량","무인 이송장비(AGV)","미래상(자율하역)","운전석 없는 납작한 양방향 운반차",wE,[{label:"빈 차",o:{}},{label:"40피트 적재",o:{box:!0}}],Le("15 × 3 × 1.7m")),ae("vehicle.amr","차량","위판장 이송 로봇","미래상(부두 ↔ 위판장)","상자를 싣고 다니는 작은 로봇",SE,null,Le("1.5 × 1.0 × 0.9m")),ae("vehicle.plane","차량","비행기","미래상(크루즈 관광)","흰 동체와 파란 날개",RE,null,Le("길이 37.6m · 날개 폭 35.8m · 높이 11.8m(중형 여객기 크기로 가정)")),ae("equip.container","장비","컨테이너","미래상(항만)","표준 치수. 색 일곱 가지",Wf,[{label:"20피트",o:{}},{label:"40피트",o:{size:"40ft",color:dr[2]}},...dr.slice(1).map((n,t)=>({label:["청록","남색","노랑","연두","자주","하늘"][t],o:{color:n}}))],gi.iso),ae("equip.sts","장비","안벽 크레인","미래상(자율하역)","붐이 정면(바다) 쪽. 트롤리가 하역을 되풀이",AE,null,Le("높이 75m")),ae("equip.yard","장비","장치장 크레인","미래상(자율하역)","레일식 자동화 크레인. 트롤리와 집게가 움직임",CE,null,Le("레일 간격 30m")),ae("equip.drone","장비","드론","미래상 · 오오아이 장면","프로펠러가 돌고 떠 있음",PE,null,Le("폭 1m")),ae("equip.satellite","장비","위성","미래상 · 오오아이 장면","두 가지 모양",LE,[{label:"미래상",o:{}},{label:"오오아이 장면",o:{style:"오오아이"}}],Le("태양전지판 포함 폭 5~6m")),ae("equip.koai","장비","수거로봇(코아이)","입주기업 장면(코아이)","붉은 선체, 쌍동 부력체, 앞쪽 드럼이 돎",IE,null,gi.koai),ae("equip.debrisBot","장비","수거로봇(미래상)","미래상(해양쓰레기 자율 수거)","경사 수거판, 적재함, 회전 카메라",DE,null,Le("4m")),ae("equip.rov","장비","수중 점검 로봇(ROV)","미래상(해상풍력 유지관리)","노란 몸체와 추진기 둘",HE,null,Le("1.5m")),ae("equip.patrolRobot","장비","순찰 로봇","미래상(자율운항 기관실)","네 다리로 걸음",UE,null,Le("1m")),ae("equip.arm","장비","로봇팔","미래상(수산물 가공)","돌고 굽히며 집는 동작",NE,null,Le("높이 2.5m")),ae("equip.conveyor","장비","컨베이어","미래상(위판장·가공)","상자가 흘러감",zE,null,Le("5m")),ae("equip.cctv","장비","CCTV","미래상(위판장)","좌우로 돌아봄. 시야 원뿔을 켤 수 있음",FE,[{label:"기본",o:{}},{label:"시야 원뿔",o:{cone:!0}}],Le("기둥 포함 4m")),ae("equip.radar","장비","레이더","미래상(선박 마스트)","노란 안테나가 돎",OE,null,Le("안테나 폭 2m")),ae("equip.lidar","장비","라이다","미래상(자율운항선)","센서 머리가 돎",BE,null,Le("높이 1.5m")),ae("equip.stereoCam","장비","수중 스테레오 카메라","입주기업 장면(아가비타)","렌즈 둘이 정면",GE,null,Le("본체 0.6m")),ae("equip.ptz","장비","물 위 회전 카메라","입주기업 장면(아가비타)","머리가 좌우로 돎",kE,null,Le("높이 2.5m")),ae("equip.controlBuoy","장비","관제 부이","입주기업 장면(아가비타)","태양광판과 안테나, 물결에 흔들림",VE,null,Le("높이 약 3m")),ae("equip.lightBuoy","장비","등부표","미래상(기후·해양 예측)","불빛이 깜빡이고 흔들림",WE,null,Le("높이 5m")),ae("equip.floatLidar","장비","부유식 라이다","미래상(해상풍력 상세)","위로 쏘는 빔 셋",XE,null,Le("높이 4m(빔 제외)")),ae("equip.tower5g","장비","5G 기지국","미래상(자율운항 상세)","안테나 판 셋",qE,null,Le("높이 25m")),ae("equip.charger","장비","전기선박 충전기","미래상(섬 생활교통)","번개 표시와 불빛",YE,null,Le("높이 1.8m")),ae("equip.shorePower","장비","육상전원 공급 장치","미래상(녹색해운항로)","플러그 그림과 녹색 불빛",ZE,null,Le("높이 2m")),ae("equip.feeder","장비","자동 사료 투입기","미래상(스마트양식)","깔때기에서 사료가 떨어짐",JE,null,Le("높이 5m")),ae("equip.glider","장비","수중 글라이더","미래상(기후·해양 예측)","오르내리며 미끄러짐",$E,null,Le("2m"))];var{put:xn,B:ie,C:_i,S:ks,G:Ui,seeded:cp,addTick:ps,tex:lp,mat:mr}=li,le=Math.PI,KE=n=>mr(n,{side:de}),fo=(n,t=1)=>new ee({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:de}),pn='"Noto Sans KR",sans-serif';function $f(n,t,e){let i=lp(()=>{},n,t),s=i.userData.canvas.getContext("2d"),r=null;return{t:i,upd(o){let a=JSON.stringify(o);a!==r&&(r=a,e(s,n,t,o),i.needsUpdate=!0)}}}function ta(n,t,e,i,s,r){n.beginPath(),n.roundRect(t,e,i,s,r)}function Zf(n="#2b2b2b"){return new di(new ge().setFromPoints([new S,new S]),new On({color:n}))}var Jf=(n,t)=>{n.geometry.setFromPoints(t),n.geometry.computeBoundingSphere()};function ms(n){let{L:t,Bm:e,T:i,deck:s,hw:r,top:o="#f4f5f2",bottom:a="#b3262c",deckC:c="#8a9096",rake:l=3,N:f=44,extra:h=[]}=n,d=[];for(let L=0;L<=f;L++)d.push(L/f);h.forEach(L=>d.push(L)),d.sort((L,v)=>L-v);let u=L=>{let v=r(L),T=Math.max(0,(L-.55)/.45),H=Math.pow(Math.max(0,1-T),.9),W=-i+(L<.12?(.12-L)/.12*i*.55:0),q=s(L),R=v*(L>.55?H:1),I=[[v,q],[v*.985,0],[R*.93,W*.5],[R*.72,W*.88],[0,W]],G=Math.max(0,(L-.8)/.2);return I.map(([B,J])=>[B,J,-l*G*(q-J)/(q-W+1e-6)])},g=[],y=[],p=(L,v,T,H,W)=>L.push(...v,...T,...H,...v,...H,...W);for(let L=0;L<d.length-1;L++){let v=d[L],T=d[L+1],H=-t/2+v*t,W=-t/2+T*t,q=u(v),R=u(T);for(let I of[1,-1])for(let G=0;G<4;G++){let B=(J,O,V)=>[I*J[V][0],J[V][1],O+J[V][2]];p(G===0?g:y,B(q,H,G),B(R,W,G),B(R,W,G+1),B(q,H,G+1))}}let m=new N,x=(L,v)=>{let T=new ge;T.setAttribute("position",new te(L,3)),T.computeVertexNormals();let H=xn(T,KE(v),0,0,0,m);return H.castShadow=!1,H.userData.noCast=!0,H},_=u(0),E=-t/2,w=[],M=[];for(let L of[1,-1]){p(w,[0,_[0][1],E],[L*_[0][0],_[0][1],E],[L*_[1][0],0,E],[0,0,E]);for(let v=1;v<4;v++)p(M,[0,_[v][1],E],[L*_[v][0],_[v][1],E],[L*_[v+1][0],_[v+1][1],E],[0,_[v+1][1],E])}g.push(...w),y.push(...M);let C=[];for(let L=0;L<d.length-1;L++){let v=d[L],T=d[L+1],H=-t/2+v*t,W=-t/2+T*t,q=u(v)[0],R=u(T)[0];p(C,[-q[0],q[1],H],[q[0],q[1],H],[R[0],R[1],W+R[2]],[-R[0],R[1],W+R[2]])}return x(g,o),x(y,a),x(C,c),m.userData.prof=u,m}function gr(n,{L:t,hw:e,deck:i,s0:s,s1:r,h:o=1.1,out:a="#f4f5f2",inn:c="#3f8a55",rail:l="#ffffff",gaps:f=[],step:h=.02}){for(let d of[1,-1])for(let u=s;u<r-1e-6;u+=h){let g=u,y=Math.min(r,u+h);if(f.some(([L,v,T])=>T===d&&g<v&&y>L))continue;let p=-t/2+g*t,m=-t/2+y*t,x=d*(e(g)-.06),_=d*(e(y)-.06),E=Math.hypot(m-p,_-x),w=i((g+y)/2),M=[mr(d>0?a:c),mr(d>0?c:a),mr(l),mr(l),mr(a),mr(a)],C=new gt(new xe(.1,o,E+.02),M);C.position.set((x+_)/2,w+o/2,(p+m)/2),C.rotation.y=Math.atan2(_-x,m-p),C.castShadow=C.receiveShadow=!0,n.add(C),ie(.18,.06,E+.02,l,(x+_)/2,w+o,(p+m)/2,n).rotation.y=C.rotation.y}}function fp(n={}){let t=new N,e=n.color||"#2f6fb8";ie(.55,.7,.55,"#5a6170",0,0,0,t),ie(.7,.06,.7,"#3a4150",0,0,0,t);let i=Ui(t,0,.92,0),s=Ui(i),r=xn(new bt(.25,.25,.08,24),e,-.07,0,0,s);r.rotation.z=le/2;let o=xn(new bt(.25,.25,.08,24),e,.07,0,0,s);o.rotation.z=le/2,xn(new bt(.17,.17,.08,20),"#1d2230",0,0,0,s).rotation.z=le/2;for(let c=0;c<6;c++){let l=ie(.02,.22,.03,"#dfe5ec",-.11,-.11,0,s);l.rotation.x=c*le/3,l.position.set(-.115,Math.cos(c*le/3)*0,0)}xn(new bt(.12,.12,.22,14),"#26303f",.22,.92,0,t).rotation.z=le/2,ie(.08,.3,.08,"#5a6170",0,.65,-.3,t);let a=xn(new bt(.05,.05,.26,10),"#e9eef3",0,1,-.34,t);return a.rotation.z=le/2,t.userData.drum=s,t.userData.lineIn=new S(0,1,-.38),ps(t,(c,l)=>{s.rotation.x-=l*(n.speed??6)})}function hp(n={}){let t=new N;ie(1.6,.8,.9,"#7f8a96",0,0,0,t),ie(1.7,.05,1,"#5a6170",0,.8,0,t);let e=Ui(t,0,1.05,-.35);ie(.5,.35,.45,"#2f6fb8",0,-.2,0,e);let i=xn(new bt(.13,.13,.32,16),"#e9eef3",0,.12,-.08,e),s=xn(new bt(.13,.13,.32,16),"#e9eef3",0,.12,.18,e);i.rotation.z=s.rotation.z=le/2,xn(new bt(.09,.09,.2,12),"#26303f",.3,0,.05,e).rotation.z=le/2;let r=Ui(t,.55,.85,.25);for(let o=0;o<3;o++)_i(.09,.09,.5,"#f4f5f2",o*.2,0,0,r,8),_i(.012,.012,.7,"#2b2b2b",o*.2,.5,0,r,4),ks(.03,"#e2484d",o*.2,1.22,0,r,6,4);for(let o=0;o<4;o++)ks(.18,"#ff7a1a",-.55+o%2*.38,1+Math.floor(o/2)*.3,.2,t,10,8);return t.userData.lineOut=new S(0,1.2,-.55),ps(t,(o,a)=>{n.run!==!1&&(i.rotation.x-=a*9,s.rotation.x+=a*9)})}function up(n={}){let t=new N,e=n.kind||"고정형";ie(.06,.25,.06,"#c9ced6",0,0,0,t);let i=Ui(t,0,.3,0);if(i.rotation.x=(n.tilt??25)*le/180,e==="광각"){ks(.11,"#f4f5f2",0,0,0,i,14,10);let r=xn(new ln(.1,16,10,0,le*2,0,le/2),new Ie({color:"#1d2a44",transparent:!0,opacity:.75}),0,0,.04,i);r.rotation.x=le/2}else if(ie(.13,.13,.3,"#f4f5f2",0,-.065,0,i),ie(.17,.02,.34,"#e9edf2",0,.07,.02,i),xn(new bt(.045,.045,.02,16),"#1d2a44",0,0,.16,i).rotation.x=le/2,e==="줌"){let r=ie(.012,.09,.012,"#2b3550",.02,-.04,.172,i);ps(t,o=>{r.rotation.z=Math.sin(o*2)*.9})}let s=ks(.012,fo("#ff3b3b"),.05,.05,.1,i,6,4);return ps(t,r=>{s.visible=Math.sin(r*4)>0}),t.userData.head=i,t}function dp(n,t,e){let i=n*Math.tan(t*le/360),s=new ze(i,n,20,1,!0);s.translate(0,-n/2,0),s.rotateX(-le/2);let r=new gt(s,fo(e,.13));return r.castShadow=!1,r.userData.noShadow=!0,r.userData.fx=!0,r}function ea(n,t="#5fe0f5"){let e=lp((s,r,o)=>{s.clearRect(0,0,r,o),s.fillStyle="rgba(15,28,58,.85)",ta(s,0,0,r,o,18),s.fill(),s.strokeStyle=t,s.lineWidth=4,ta(s,2,2,r-4,o-4,16),s.stroke(),s.fillStyle=t,s.font=`bold 40px ${pn}`,s.textAlign="center",s.textBaseline="middle",s.fillText(n,r/2,o/2+2)},220,64),i=new io(new lr({map:e,transparent:!0,depthTest:!1}));return i.scale.set(1.4,.4,1),i.renderOrder=10,i.userData.fx=!0,i}function Dc(n={}){return Xe({color:"#e2484d",pants:"#2b3550",helmet:"#ffffff",...n})}function QE(n=1.3){let t=new N,e=Ui(t,0,0,0,-le/2,n/1.6),i=new ln(.5,14,10);xn(i,"#24395f",0,0,0,e).scale.set(1.6,.5,.42),xn(i,"#d5dde6",0,-.08,0,e).scale.set(1.45,.34,.38);let o=xn(new ze(.28,.5,4),"#24395f",-.92,0,0,e);o.rotation.z=le/2,o.scale.set(1,1,.25);let a=xn(new ze(.08,.45,3),"#f2c230",-.1,.38,0,e);a.rotation.z=-.3;let c=xn(new ze(.07,.4,3),"#f2c230",-.1,-.32,0,e);c.rotation.z=le+.3;for(let l=0;l<5;l++)ie(.05,.05,.05,"#f2c230",-.3-l*.11,.13,0,e);return t}function jE(n={}){let t=n.L||54,e=n.W||8.7,i=3.3,s=n.mode||"양승",r=n.hull||"#f4f5f2",o=n.bottom||"#b3262c",a=n.bulwark||"#3f8a55",c=.8,l=1.25,f=3.25,h=K=>{let lt=e/2;if(K<.06)return lt*(.84+.16*K/.06);if(K<=.6)return lt;let Mt=(K-.6)/.4;return lt*Math.pow(Math.max(0,1-Mt*Mt),.9)},d=K=>K<c?l+.25*Math.pow(Math.max(0,(K-.55)/.25),2):f+.3*Math.pow((K-c)/(1-c),2),u=K=>-t/2+K*t,g=K=>h(K),y=new N,p=Ui(y);p.add(ms({L:t,Bm:e,T:i,deck:d,hw:h,top:r,bottom:o,extra:[c-1e-4,c]})),ie(e-.3,f-l-.25,.12,r,0,l+.25,u(c)-.05,p);for(let K=0;K<2;K++)ie(.7,.05,.12,"#26375e",-1.4+K*2.8,l+1.1,u(c)-.12,p);let m=.73,x=-1;gr(p,{L:t,hw:h,deck:d,s0:.004,s1:c,out:r,inn:a,gaps:[[m-.013,m+.013,x]]}),gr(p,{L:t,hw:h,deck:d,s0:c,s1:.995,h:.95,out:r,inn:r,step:.025});let _=u(.47),E=u(.655),w=e-1.8,M=2.3;ie(w,M,E-_,"#f7f7f3",0,l,(_+E)/2,p);for(let K of[1,-1])for(let lt=0;lt<6;lt++)xn(new bt(.16,.16,.04,12),"#26375e",K*(w/2+.02),l+1.45,_+1.2+lt*(E-_-2.2)/5,p).rotation.z=le/2;let C=E-4.6,L=2.2,v=l+M;ie(w-.5,L,4.6,"#f7f7f3",0,v,E-2.3,p),ie(w-.3,.14,4.9,"#e3e6ea",0,v+L,E-2.3,p),ie(w-.46,.75,.05,"#26375e",0,v+1.1,E+.01,p);for(let K of[1,-1])ie(.05,.75,4,"#26375e",K*((w-.5)/2+.01),v+1.1,E-2.4,p);for(let K of[1,-1])ie(1,.06,1.6,"#e3e6ea",K*(w/2+.2),v,E-1.6,p),ie(.04,.9,1.6,"#ffffff",K*(w/2+.71),v,E-1.6,p);ie(1.3,1.3,1.1,"#f7f7f3",0,v,C-1,p),ie(1.32,.3,1.12,"#1d2230",0,v+1.3,C-1,p);for(let K of[1,-1])xn(new bt(.3,.3,1,12),"#f4f5f2",K*(w/2-.5),v+.3,C-2.6,p).rotation.x=le/2;let T=E-2.2,H=v+L+.14;_i(.07,.09,4.2,"#f4f5f2",0,H,T,p,8),ie(2.4,.08,.08,"#f4f5f2",0,H+2.6,T,p);let W=Ui(p,0,H+3,T);ie(1.8,.1,.18,"#2b3550",0,0,0,W),ks(.18,"#ffffff",0,H+4.35,T,p,10,8);for(let K of[1,-1])_i(.015,.015,1.4,"#2b2b2b",K*1,H+2.68,T,p,4);ks(.07,fo("#ffffff"),0,H+4.2,T+.15,p,6,4),_i(.07,.09,6.5,"#f4f5f2",0,d(.92),u(.92),p,8),ie(1.6,.07,.07,"#f4f5f2",0,d(.92)+4.8,u(.92),p);let q=u(m),R=x*(g(m)-.1),I=d(m),G=xn(new bt(.07,.07,1,12),"#e9eef3",R,I+.75,q,p);G.rotation.x=le/2;let B=fp({speed:s==="양승"?6:0});B.position.set(R-x*1.25,I,q+.2),B.rotation.y=x*le/2,p.add(B),ie(2.2,.9,1.3,"#9aa3ad",R-x*2,I,q-1.9,p),ie(2.3,.05,1.4,"#c9ced6",R-x*2,I+.9,q-1.9,p);for(let K=0;K<2;K++)xn(new bt(.08,.08,u(.36)-(q-2.6),10),"#dfe3e8",R-x*(.55+K*.2),I+1,(u(.36)+q-2.6)/2,p).rotation.x=le/2;let J=cp(21);for(let K=0;K<14;K++)ks(.19,"#ff7a1a",R-x*(3+K%4*.38),I+.2+Math.floor(K/8)*.33,q+.9+Math.floor(K%8/4)*.38,p,10,8);for(let K=0;K<3;K++)ie(.6,.32,.42,"#f2c230",R-x*3.4,I+K*.33,q-3.2,p);ie(.9,.5,.6,"#2f8fd9",R-x*2.6,I,q-4.2,p),ie(.55,.75,.45,"#26303f",R-x*1,I,q-3.5,p),ie(.5,.04,.4,"#9aa3ad",R-x*1,I+.75,q-3.5,p);let O=R-x*1.6,V=I+4.3;for(let K of[-2.4,2.4])for(let lt of[-1.3,1.3])_i(.05,.05,4.3,"#c9ced6",O+lt,I,q+K,p,6);ie(2.7,.08,.08,"#c9ced6",O,V,q-2.4,p),ie(2.7,.08,.08,"#c9ced6",O,V,q+2.4,p),ie(.08,.08,4.9,"#c9ced6",O+1.3,V,q,p),ie(.08,.08,4.9,"#c9ced6",O-1.3,V,q,p),ie(.5,.1,.3,fo("#fff6d8"),O,V-.12,q,p);let et=u(.3);ie(3.2,1.25,2.6,"#3f8a55",0,l,et,p),ie(2.9,.02,2.3,"#2b2b2b",0,l+1.1,et,p);for(let K=0;K<3;K++){let lt=xn(new je(.9-K*.12,.1,6,24),"#7f8a96",0,l+1.12+K*.02,et,p);lt.rotation.x=le/2}for(let K=0;K<2;K++)for(let lt=0;lt<4;lt++){let Mt=x*(-1.2-lt*0),zt=-2.4+lt*1.6,Vt=u(.4)+K*.9;ie(.75,.45,.75,"#9aa3ad",zt,l,Vt,p);let ot=xn(new je(.25,.06,5,16),"#dfe3e8",zt,l+.47,Vt,p);ot.rotation.x=le/2}for(let K=0;K<10;K++)ks(.19,"#ff7a1a",2.6+K%2*.38,l+.2+Math.floor(K/2)%2*.33,u(.17)+Math.floor(K/4)*.4,p,10,8);let dt=hp({run:s==="투승"});dt.position.set(0,l,u(.03)),p.add(dt);let Z=.6*g(.02),Q=u(.012);_i(.07,.1,7,"#f4f5f2",Z,l,Q,p,8);let yt=new S(Z,l+7,Q);for(let K of[1,-1])_i(.08,.08,4.2,"#f4f5f2",K*2.2,l,u(.06),p,8);ie(4.5,.14,.14,"#f4f5f2",0,l+4.2,u(.06),p),ie(.5,.1,.3,fo("#fff6d8"),-1.2,l+4.05,u(.06),p);let Tt=Ui(p);Tt.visible=n.crew!==!1;let Et=Dc();Et.position.set(R-x*.7,I,q-.5),Et.rotation.y=x*le/2,Tt.add(Et);let Ot=Dc({pose:"walk",color:"#ff6a3c"});Ot.position.set(R-x*2.2,I,q-3),Tt.add(Ot);let $t=Dc();$t.position.set(R-x*2,I,q-1),$t.rotation.y=le,Tt.add($t);let Gt=Dc({tablet:!0});Gt.position.set(.9,l,u(.055)),Gt.rotation.y=le,Tt.add(Gt),ps(Tt,K=>{Ot.position.z=q-3+Math.sin(K*.4)*1.6,Ot.rotation.y=Math.cos(K*.4)>0?0:le});let Zt=Ui(p),D=["#5fe0f5","#ffd36b","#7fe08a","#ff9ad5","#b197fc"],xt=(K,lt,Mt,zt,Vt,ot,pe)=>{let re=up({kind:lt,tilt:Vt});re.position.copy(Mt),re.rotation.y=zt,p.add(re);let qt=Ui(Zt);qt.position.copy(Mt).add(new S(0,.3,0)),qt.rotation.order="YXZ",qt.rotation.y=zt,qt.rotation.x=Vt*le/180,qt.add(dp(ot,pe,D[K-1]));let Jt=ea("CAM "+K,D[K-1]);Jt.position.copy(Mt).add(new S(0,.95,0)),Zt.add(Jt)};xt(1,"고정형",new S(0,v+L+.14,E-.05),0,35,7,60),xt(2,"줌",new S(O,V-.3,q),x*le/2,75,4.2,70),xt(3,"광각",new S(R-x*.25,I+1.15,q+1),x*le/2,35,5,100),xt(4,"고정형",new S(0,l+M,_-.05),le,25,7,70),xt(5,"고정형",new S(0,l+4.2,u(.06)-.1),le,20,8,60),Zt.visible=n.cams!==!1;let rt=new S(R+x*9,0,q+7),_t=new S(R,I+.82,q),st=Zf("#2b2b2b");p.add(st);let Nt=QE(1.3);p.add(Nt),Nt.visible=!1,st.userData.fx=Nt.userData.fx=!0,y.userData.cams=Zt,y.userData.fish=Nt,y.userData.crew=Tt;let At=new S(0,l+1.2,u(.03)-.55),A=new S(0,0,u(0)-14),b=Zf("#2b2b2b");p.add(b),b.userData.fx=!0;let X=Zf("#e2484d");p.add(X),X.userData.fx=!0;let ut=[];for(let K=0;K<9;K++){let lt=new gt(new Ee(.06,1),fo(K%2?"#ff7a1a":"#e2484d"));lt.userData.fx=!0,p.add(lt),ut.push(lt)}let ct=new S,ft=(K,lt,Mt)=>{let zt=[];for(let Vt=0;Vt<=24;Vt++){let ot=Vt/24;ct.lerpVectors(K,lt,ot),zt.push(new S(ct.x,ct.y-Math.sin(ot*le)*Mt,ct.z))}return zt};return ps(y,K=>{let lt=s==="양승",Mt=s==="투승";if(st.visible=lt,b.visible=Mt,X.visible=Mt,ut.forEach(zt=>zt.visible=Mt),lt){Jf(st,[rt,_t,B.position.clone().add(new S(0,.95,0))]);let zt=K%16/16;if(Nt.visible=zt<.45,Nt.visible){let Vt=zt/.45;Nt.position.lerpVectors(rt,_t,Vt),Nt.position.y+=-1.2*(1-Vt)*(Vt<.3?1:0),Nt.rotation.set(0,x>0?le/2:-le/2,-.9+Vt*.4),Nt.rotation.z+=Math.sin(K*9)*.15}}else Nt.visible=!1;if(Mt){Jf(b,ft(At,A,-.4));let zt=new S(Z*.3,0,u(0)-60),Vt=ft(yt,zt,2.5);Jf(X,Vt),ut.forEach((ot,pe)=>{let re=Vt[2+pe*2],qt=Math.max(.4,re.y*.95);ot.scale.y=qt,ot.position.set(re.x+Math.sin(K*6+pe)*.08,re.y-qt/2,re.z),ot.rotation.y=Math.sin(K*5+pe)*.6})}p.rotation.z=Math.sin(K*.7)*.025,p.rotation.x=Math.sin(K*.5+1)*.012,p.position.y=Math.sin(K*.9)*.08,W.rotation.y=K*2.2}),y.userData.cams=Zt,y}function tv(n={}){return fp(n)}function ev(n={}){return hp(n)}function nv(n={}){let t=new N,e=up(n);if(t.add(e),n.cone!==!1){let i=Ui(t,0,.3,0);i.rotation.x=(n.tilt??25)*le/180,i.add(dp(n.len||3,n.kind==="광각"?100:n.kind==="줌"?30:60,n.color||"#5fe0f5"))}return t}function pp(n,t,e,i,s){let r=s.scene||"양승 갑판";if(n.fillStyle="#0b0f17",n.fillRect(0,0,t,e),r==="바다"){let a=n.createLinearGradient(0,0,0,e);a.addColorStop(0,"#1f4f8f"),a.addColorStop(1,"#0d2a55"),n.fillStyle=a,n.fillRect(0,0,t,e),n.strokeStyle="rgba(255,255,255,.25)";for(let c=0;c<18;c++){n.beginPath();let l=(c*37+i*20)%e;n.moveTo(0,l),n.bezierCurveTo(t*.3,l-10,t*.6,l+10,t,l),n.stroke()}n.strokeStyle="#e8e8e8",n.lineWidth=3,n.beginPath(),n.moveTo(t*.1,e),n.quadraticCurveTo(t*.4,e*.4,t*.95,e*.25),n.stroke(),n.fillStyle="#ff7a1a",n.beginPath(),n.arc(t*(.55+.05*Math.sin(i)),e*.45,9,0,7),n.fill();return}if(n.fillStyle="#5d6470",n.fillRect(0,0,t*.78,e),n.fillStyle="#060a12",n.fillRect(t*.82,0,t*.18,e),n.fillStyle="#2f7a4a",n.fillRect(t*.74,0,t*.05,e),n.fillStyle="#e8edf2",n.fillRect(t*.79,0,t*.03,e),n.fillStyle="rgba(255,255,230,.18)",n.beginPath(),n.ellipse(t*.5,e*.45,t*.32,e*.42,0,0,7),n.fill(),r==="양승 갑판"){for(let a=0;a<4;a++)n.fillStyle="#e9b52a",n.fillRect(t*.12,e*(.12+a*.1),t*.1,e*.08);n.fillStyle="#2f8fd9",n.fillRect(t*.03,e*.72,t*.12,e*.2),n.fillStyle="#3f9a55",n.fillRect(t*.3,e*.4,t*.05,e*.5);for(let a=0;a<9;a++)n.fillStyle="#ff7a1a",n.beginPath(),n.arc(t*(.05+a%3*.05),e*(.05+Math.floor(a/3)*.07),9,0,7),n.fill();n.fillStyle="#b98a3a",n.fillRect(t*.4,e*.7,t*.22,e*.28)}else for(let a=0;a<3;a++)for(let c=0;c<4;c++)n.fillStyle="#9aa3ad",n.fillRect(t*(.08+c*.15),e*(.12+a*.27),t*.12,e*.2),n.strokeStyle="#dfe3e8",n.lineWidth=3,n.beginPath(),n.arc(t*(.14+c*.15),e*(.22+a*.27),14,0,7),n.stroke();if([[.55+.03*Math.sin(i*.7),.35],[.62,.62+.04*Math.sin(i)],[.45,.2]].forEach(([a,c])=>{n.fillStyle="#e2484d",n.beginPath(),n.ellipse(t*a,e*c,16,12,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(t*a,e*c-2,7,0,7),n.fill()}),s.detect!==!1){let a=t*(.5+.02*Math.sin(i)),c=e*.5;n.fillStyle="#c7d0db",n.beginPath(),n.ellipse(a,c,46,12,.1,0,7),n.fill(),n.fillStyle="#24395f",n.beginPath(),n.ellipse(a,c-4,44,7,.1,0,7),n.fill();let l=s.label||"황다랑어 0.93 · 129cm",f=/상어|보호/.test(l),h=f?"#ff5a4a":"#ffd23f";n.strokeStyle=h,n.lineWidth=3,n.strokeRect(a-60,c-26,120,52),n.font=`bold 18px ${pn}`;let d=n.measureText(l).width+14;n.fillStyle=h,n.fillRect(a-60,c-50,d,24),n.fillStyle="#0b0f17",n.fillText(l,a-53,c-32),f&&(n.fillStyle="#ff5a4a",n.fillRect(10,40,170,26),n.fillStyle="#fff",n.font=`bold 16px ${pn}`,n.fillText("보호종 · 즉시 확인",18,59))}}function mp(n,t,e,i,s){pp(n,t,e,i,s),n.fillStyle="rgba(0,0,0,.55)",n.fillRect(0,0,t,32),n.fillStyle="#ffffff",n.font=`bold 18px ${pn}`,n.fillText(s.title||"CAM 2 · 양승 갑판",12,22),n.fillStyle=Math.floor(i*2)%2?"#ff3b3b":"#7a1a1a",n.beginPath(),n.arc(t-70,16,7,0,7),n.fill(),n.fillStyle="#ffffff",n.fillText("녹화",t-58,22),n.fillStyle="rgba(255,255,255,.7)",n.font=`14px ${pn}`,n.fillText("2026-07-22 06:"+String(17+Math.floor(i/60)%40).padStart(2,"0")+":"+String(Math.floor(i)%60).padStart(2,"0")+" · 35°03′N 129°07′E",12,e-10)}function iv(n={}){let t=new N,e=n.w||3.2,i=e*9/16,s=$f(640,360,(o,a,c,l)=>mp(o,a,c,l,n)),r=new gt(new Ee(e,i),new ee({map:s.t}));return r.position.y=(n.y??1.2)+i/2,t.add(r),ie(e+.1,i+.1,.06,"#1d2230",0,(n.y??1.2)-.05,-.04,t),n.stand!==!1&&(_i(.05,.05,n.y??1.2,"#9aa3b0",0,0,-.06,t,8),_i(.4,.4,.05,"#9aa3b0",0,0,-.06,t,16)),ps(t,o=>s.upd(Math.floor(o*6)/6))}function sv(n,t,e,i,s){n.fillStyle="#0b1220",n.fillRect(0,0,t,e);let r=(d,u,g,y,p=12)=>{n.fillStyle="#121c2e",ta(n,d,u,g,y,p),n.fill()};r(14,14,230,150),n.fillStyle="#e8f0ff",n.font=`900 40px ${pn}`,n.fillText("EM",30,60),n.font=`bold 20px ${pn}`,n.fillText(s.vessel||"제55 원양호",30,145),n.fillStyle="#f4f5f2",n.fillRect(120,90,70,16),n.fillStyle="#b3262c",n.fillRect(120,106,70,8),r(14,176,230,260),n.fillStyle="#e8f0ff",n.font=`bold 20px ${pn}`,n.fillText("항해",30,206),n.strokeStyle="#3a4d75",n.lineWidth=8,n.beginPath(),n.arc(129,318,78,0,7),n.stroke();let o=(102+Math.sin(i*.3)*6)*le/180;n.strokeStyle="#43d17a",n.lineWidth=4,n.beginPath(),n.moveTo(129,318),n.lineTo(129+Math.sin(o)*70,318-Math.cos(o)*70),n.stroke(),n.fillStyle="#e8f0ff",n.font=`bold 22px ${pn}`,n.textAlign="center",n.fillText(Math.round(o*180/le)+"°",129,326),n.textAlign="left",r(14,448,230,98),n.fillStyle="#e8f0ff",n.font=`bold 20px ${pn}`,n.fillText("저장 공간",30,478),[0,1].forEach(d=>{n.fillStyle="#26344d",n.fillRect(30,494+d*26,196,10),n.fillStyle="#43d17a",n.fillRect(30,494+d*26,172,10)}),r(256,14,600,100),[["속력","9.5 kn"],["투승",s.mode==="투승"?"진행 중":"대기"],["선원","4명 감지"],["양승",s.mode==="투승"?"대기":"진행 중"]].forEach(([d,u],g)=>{let y=300+g*140;n.strokeStyle="#26344d",n.lineWidth=7,n.beginPath(),n.arc(y+30,56,24,le*.8,le*2.2),n.stroke(),n.strokeStyle=/진행|감지|kn/.test(u)?"#43d17a":"#ffd36b",n.beginPath(),n.arc(y+30,56,24,le*.8,le*(.8+1.4*(.5+.5*Math.sin(i*.5+g)))),n.stroke(),n.fillStyle="#9aa8c4",n.font=`16px ${pn}`,n.fillText(d,y+14,30),n.fillStyle="#e8f0ff",n.font=`bold 16px ${pn}`,n.fillText(u,y,104)});let c=Math.floor(i*2)%2;n.fillStyle=c?"#e2484d":"#a8343a",ta(n,868,14,158,100,12),n.fill(),n.fillStyle="#fff",n.font=`bold 18px ${pn}`,n.fillText("● 녹화",884,42),n.font=`bold 34px ${pn}`;let l=Math.floor(i);n.fillText("00:"+String(Math.floor(l/60)%60).padStart(2,"0")+":"+String(l%60).padStart(2,"0"),884,92),r(256,126,600,420),n.strokeStyle="rgba(95,224,245,.15)",n.lineWidth=1;for(let d=0;d<12;d++)n.beginPath(),n.moveTo(256,300+d*20),n.lineTo(856,260+d*26),n.stroke();n.save(),n.translate(556,340),n.rotate(-.18),n.fillStyle="#b3262c",n.beginPath(),n.moveTo(-200,20),n.lineTo(150,20),n.lineTo(210,0),n.lineTo(150,36),n.lineTo(-200,36),n.closePath(),n.fill(),n.fillStyle="#f4f5f2",n.beginPath(),n.moveTo(-200,-20),n.lineTo(170,-20),n.lineTo(215,-2),n.lineTo(150,20),n.lineTo(-200,20),n.closePath(),n.fill(),n.fillStyle="#e3e6ea",n.fillRect(-20,-70,110,50),n.fillStyle="#26375e",n.fillRect(-14,-60,98,14),n.fillStyle="#f4f5f2",n.fillRect(30,-130,6,60),[[70,-74,1],[140,-24,2],[120,18,3],[-26,-66,4],[-190,-40,5]].forEach(([d,u,g])=>{n.fillStyle="#5fe0f5",n.beginPath(),n.arc(d,u,7,0,7),n.fill(),n.font=`bold 14px ${pn}`,n.fillText("CAM "+g,d+8,u-8)}),n.restore(),["CAM 1 · 갑판","CAM 2 · 양승 갑판","CAM 3 · 어구","CAM 4 · 저장 구역","CAM 5 · 투승"].forEach((d,u)=>{let g=126+u*86;r(868,g,158,78,8),n.save(),n.beginPath(),n.rect(872,g+4,150,70),n.clip(),n.translate(872,g+4),n.scale(150/640,70/360),pp(n,640,360,i+u,{scene:u===2||u===4?"바다":u===3?"저장":"양승 갑판",detect:u===1}),n.restore(),n.fillStyle="rgba(0,0,0,.6)",n.fillRect(872,g+54,150,20),n.fillStyle="#fff",n.font=`bold 13px ${pn}`,n.fillText(d,878,g+69)})}function rv(n={}){let t=new N,e=n.w||3.6,i=e*560/1040,s=$f(1040,560,(o,a,c,l)=>sv(o,a,c,l,n)),r=new gt(new Ee(e,i),new ee({map:s.t}));return r.position.y=(n.y??1.1)+i/2,t.add(r),ie(e+.12,i+.12,.07,"#1d2230",0,(n.y??1.1)-.06,-.05,t),n.stand!==!1&&(_i(.06,.06,n.y??1.1,"#9aa3b0",0,0,-.07,t,8),_i(.45,.45,.05,"#9aa3b0",0,0,-.07,t,16)),ps(t,o=>s.upd(Math.floor(o*4)/4))}function ov(n,t,e,i,s,r){n.fillStyle="#0b1220",n.fillRect(0,0,t,e),n.fillStyle="#5fe0f5",n.font=`bold 26px ${pn}`;let o={지도:"선박 위치 감시(VMS)",표:"조업 선박 현황",경보:"경보 · 확인 요청",카메라:"선상 영상"};if(n.fillText(r.title||o[s],20,38),s==="지도"){n.fillStyle="#163a6b",n.fillRect(20,56,t-40,e-76),n.strokeStyle="rgba(127,211,255,.15)";for(let c=20;c<t-20;c+=40)n.beginPath(),n.moveTo(c,56),n.lineTo(c,e-20),n.stroke();n.fillStyle="#3c6b4a",n.beginPath(),n.moveTo(20,e-20),n.lineTo(20,e-150),n.bezierCurveTo(90,e-160,130,e-90,200,e-20),n.fill(),n.strokeStyle="#ffd36b",n.setLineDash([10,8]),n.lineWidth=3,n.beginPath(),n.moveTo(300,56),n.bezierCurveTo(330,200,420,300,560,e-20),n.stroke(),n.setLineDash([]),n.fillStyle="#ffd36b",n.font=`16px ${pn}`,n.fillText("배타적경제수역 경계",330,90);let a=cp(3);for(let c=0;c<26;c++){let l=60+a()*(t-120),f=80+a()*(e-120),h=c===7;if(n.fillStyle=h?"#ff5a4a":"#43d17a",n.beginPath(),n.moveTo(l+9,f),n.lineTo(l-6,f-6),n.lineTo(l-6,f+6),n.fill(),h){let d=14+i*12%26;n.strokeStyle="rgba(255,90,74,"+(1-d/40)+")",n.lineWidth=3,n.beginPath(),n.arc(l,f,d,0,7),n.stroke(),n.fillStyle="#ff5a4a",n.font=`bold 16px ${pn}`,n.fillText("항적 끊김 · 확인 필요",l+14,f-12)}}}else if(s==="표"){let a=["선명","위치","속력","조업","EM"],c=[["제55 원양호","태평양 중부","9.5","양승","정상"],["제7 대양호","인도양","0.0","대기","정상"],["제12 동양호","대서양","8.1","투승","정상"],["제3 해성호","태평양 서부","2.3","양승","확인"],["제21 금양호","태평양 남부","10.4","이동","정상"],["제9 신양호","인도양","1.1","양승","정상"]],l=[190,160,80,90,80],f=20;n.font=`bold 18px ${pn}`,a.forEach((h,d)=>{n.fillStyle="#9aa8c4",n.fillText(h,f,82),f+=l[d]}),c.forEach((h,d)=>{let u=118+d*42,g=Math.floor(i/2)%c.length===d;n.fillStyle=g?"#1d3358":d%2?"#111b2c":"#0e1726",n.fillRect(14,u-28,t-28,38),f=20,h.forEach((y,p)=>{n.fillStyle=p===4&&y==="확인"?"#ff9a3c":p===3&&y!=="대기"&&y!=="이동"?"#43d17a":"#e8f0ff",n.font=`${p?500:700} 18px ${pn}`,n.fillText(y,f,u),f+=l[p]})})}else s==="경보"?[["보호종(상어) 어획 의심","제55 원양호 · CAM 2","#ff5a4a"],["항적 신호 끊김 2시간","제3 해성호","#ff9a3c"],["투승 중 새 쫓는 줄 미사용","제12 동양호 · CAM 5","#ff9a3c"],["어획 보고와 영상 불일치","제9 신양호","#ffd36b"]].forEach(([c,l,f],h)=>{let d=62+h*92,u=h===0&&Math.floor(i*2)%2;n.fillStyle=u?"#3a1a22":"#121c2e",ta(n,16,d,t-32,80,10),n.fill(),n.fillStyle=f,n.fillRect(16,d,8,80),n.font=`bold 22px ${pn}`,n.fillText("⚠ "+c,40,d+34),n.fillStyle="#9aa8c4",n.font=`18px ${pn}`,n.fillText(l,40,d+64)}):(n.save(),n.translate(20,56),n.scale((t-40)/640,(e-76)/360),mp(n,640,360,i,{label:"상어 · 보호종 147cm",title:"CAM 2 · 양승 갑판"}),n.restore())}function gp(n={}){let t=new N,e=n.kind||"지도",i=n.w||3.2,s=i*9/16,r=$f(640,360,(a,c,l,f)=>ov(a,c,l,f,e,n)),o=new gt(new Ee(i,s),new ee({map:r.t}));return o.position.y=(n.y??1.2)+s/2,t.add(o),ie(i+.1,s+.1,.06,"#1d2230",0,(n.y??1.2)-.05,-.04,t),n.stand!==!1&&(_i(.05,.05,n.y??1.2,"#9aa3b0",0,0,-.06,t,8),_i(.4,.4,.05,"#9aa3b0",0,0,-.06,t,16)),ps(t,a=>r.upd(Math.floor(a*4)/4))}function av(n={}){let t=new N,e=2.4,i=e*9/16,s=[["지도","경보","카메라"],["표","지도","카메라"]];if(ie(3*e+.4,2*i+.4,.2,"#1d2230",0,.8,-.15,t),s.forEach((r,o)=>r.forEach((a,c)=>{let l=gp({kind:a,w:e,y:0,stand:!1,title:a==="지도"&&o?"어장 · 조업 구역":void 0});l.position.set((c-1)*(e+.04),.8+.2+(1-o)*(i+.04),0),t.add(l)})),n.desk!==!1){ie(5.2,.75,1,"#e3e6ea",0,0,2.6,t);for(let r of[-1.6,0,1.6]){ie(.9,.55,.05,"#1d2230",r,.78,2.4,t);let o=Xe({pose:"sit",color:"#2c3e8f",hair:"#2a2a33",seat:.5});o.position.set(r,0,3.4),o.rotation.y=le,t.add(o),ie(.5,.5,.5,"#4a5568",r,0,3.4,t)}}return t}var Gs=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),Hc="썬컴 발표자료 · 시연 영상(One Ocean Week 2026)",QM=[Gs("ship.longliner","선박","원양 참치 연승어선","입주기업 장면(썬컴) — "+Hc,"우현 앞 양승 구역(양승기 · 롤러 · 작업대 · 부이), 뒤 갑판 주낙줄 통 · 투승기 · 새 쫓는 줄 기둥, EM 카메라 5대와 보는 범위",jE,[{label:"양승 중",o:{}},{label:"투승 중",o:{mode:"투승"}},{label:"카메라 범위 끄기",o:{cams:!1}}],"전장 54m · 폭 8.7m · 선원 22명(미국 해양대기청 관찰 보고서의 공해 참치 연승어선). 흘수 3.3m · 갑판 높이 · 상부구조 크기는 가정값. 카메라 배치는 썬컴 발표자료"),Gs("equip.lineHauler","장비","양승기(주낙 끌어올리는 기계)","입주기업 장면(썬컴)","받침 · 유압 모터 · V자 홈 드럼 · 안내 롤러. 드럼이 돎",tv,null,"가정값: 높이 약 1.15m · 드럼 지름 0.5m"),Gs("equip.lineShooter","장비","투승대(투승기 · 작업대 · 무선 부표)","입주기업 장면(썬컴)","주낙줄을 내보내는 롤러 둘 · 부이 · 무선 부표",ev,null,"가정값: 작업대 1.6 × 0.9m"),Gs("equip.emCamera","장비","선상 전자모니터링(EM) 카메라","입주기업 장면(썬컴) — "+Hc,"햇빛 가리개 달린 하우징 · 받침 · 보는 범위. 고정형 / 줌(렌즈 와이퍼) / 광각(돔)",nv,[{label:"고정형",o:{}},{label:"줌(와이퍼)",o:{kind:"줌"}},{label:"광각(돔)",o:{kind:"광각"}}],"가정값: 하우징 약 0.3m. 종류는 썬컴 발표자료(광각 최대 180도 · 광학 줌 · 렌즈 와이퍼)"),Gs("info.emScreen","정보 표현","선상 EM 화면","입주기업 장면(썬컴) — "+Hc,"항해 나침반 · 저장 공간 · 배 모형과 카메라 위치 · 카메라 5개 · 속력 · 투승 · 선원 · 양승 · 녹화 시간",rv,[{label:"양승 중",o:{}},{label:"투승 중",o:{mode:"투승"}}],"표시용: 폭 3.6m — 장면에서 크기를 다시 정함. 화면 구성은 썬컴 EM 플랫폼 시연 화면을 따름"),Gs("info.camFeed","정보 표현","선상 카메라 화면","입주기업 장면(썬컴) — "+Hc,"위에서 내려다본 양승 갑판 · 탐지 상자와 이름 · 녹화 표시 · 시각과 위치",iv,[{label:"황다랑어 탐지",o:{}},{label:"보호종(상어) 경보",o:{label:"상어 · 보호종 147cm"}},{label:"저장 구역",o:{scene:"저장",detect:!1,title:"CAM 4 · 저장 구역"}},{label:"바다(투승)",o:{scene:"바다",detect:!1,title:"CAM 5 · 투승"}}],"표시용: 폭 3.2m. 장면 구성은 썬컴 시연 영상(양승 갑판 카메라)을 따름"),Gs("info.fmcPanel","정보 표현","조업감시센터 화면","입주기업 장면(썬컴)","선박 위치 지도 · 선박 표 · 경보 목록 · 선상 영상 중 하나",gp,[{label:"지도",o:{}},{label:"선박 표",o:{kind:"표"}},{label:"경보",o:{kind:"경보"}},{label:"카메라",o:{kind:"카메라"}}],"표시용: 폭 3.2m. 지도는 실제 지형이 아닌 그림"),Gs("info.fmcWall","정보 표현","조업감시센터 상황판","입주기업 장면(썬컴)","화면 3 × 2(지도 · 경보 · 카메라 · 선박 표) · 관제 책상 · 근무자 셋",av,[{label:"책상 포함",o:{}},{label:"화면만",o:{desk:!1}}],"표시용: 폭 약 7.6m")];var{put:Yn,B:vt,C:Kf,S:Si,G:Te,seeded:cv,addTick:Ws,tex:lv,mat:fv}=li,Re=Math.PI,gs=(n,t=1)=>new ee({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:de}),wn=(n,t,e,i,s,r,o,a="y",c=16)=>{let l=Yn(new bt(n,n,t,c),e,i,s,r,o);return a==="x"&&(l.rotation.z=Re/2),a==="z"&&(l.rotation.x=Re/2),l};function Qf(n,t,e,i,s,r,o,a,c="rgba(0,0,0,0)",l="#ffffff"){let f=lv((d,u,g)=>{d.clearRect(0,0,u,g),d.fillStyle=c,d.fillRect(0,0,u,g),d.fillStyle=l,d.font=`bold ${g*.7}px "Noto Sans KR",sans-serif`,d.textAlign="center",d.textBaseline="middle",d.fillText(t,u/2,g/2+2)},512,96),h=new gt(new Ee(e,i),new ee({map:f,transparent:!0,side:de}));return h.position.set(s,r,o),h.rotation.y=a,n.add(h),h}function hv(n,t,e,i,s=1,r="#8a8f98"){let o=Te(n,t,e,i),a=[];o.userData.fx=!0;for(let c=0;c<10;c++){let l=Si(1,new Ie({color:r,transparent:!0,opacity:.5,depthWrite:!1}),0,0,0,o,8,6);l.castShadow=!1,a.push({m:l,o:c/10})}return Ws(o,c=>a.forEach(l=>{let f=(c*.12+l.o)%1;l.m.position.set(-f*6*s,f*14*s,-f*10*s),l.m.scale.setScalar((1.2+f*4)*s),l.m.material.opacity=.45*(1-f)})),o}function uv(n={}){let t=n.L||199.98,e=n.W||32.24,i=19.3,s=n.draft??11,r=i-s,o=B=>{let J=e/2;if(B<.05)return J*(.8+.2*B/.05);if(B<=.82)return J;let O=(B-.82)/.18;return J*Math.pow(Math.max(0,1-O*O),.75)},a=B=>r+(B>.93?2.6:0)+.8*Math.pow(Math.max(0,(B-.7)/.3),2),c=B=>-t/2+B*t,l=new N,f=Te(l);f.add(ms({L:t,Bm:e,T:s,deck:a,hw:o,top:n.hull||"#1f2a44",bottom:n.bottom||"#a3282d",deckC:"#7a4e3e",rake:6,extra:[.93-1e-4,.93]})),gr(f,{L:t,hw:o,deck:a,s0:.93,s1:.995,h:1.2,out:n.hull||"#1f2a44",inn:"#dfe3e8",step:.01});let h=[],d=.2,u=.9,g=5,y=(u-d)*t/g;for(let B=0;B<g;B++){let J=c(d)+y*(B+.5);vt(e*.62,1.6,y-6,"#2f3a33",0,r,J,f);let O=vt(e*.6,.9,y-6.4,n.hatch||"#4f6b4a",0,r+1.6,J,f);h.push(O);for(let V=-2;V<=2;V++)vt(e*.6,.12,.25,"#3f5a3b",0,r+2.5,J+V*(y-7)/4,f)}let p=[];for(let B=0;B<4;B++){let J=c(d)+y*(B+1),O=Te(f,0,r,J);wn(1.4,8,"#f4f5f2",0,4,0,O);let V=Te(O,0,8,0);vt(4.2,4,4.4,"#f4f5f2",0,0,0,V),vt(1.6,1.2,.1,"#26375e",1,2.2,2.25,V);let et=Te(V,0,1.5,1.6),dt=vt(1.2,1.2,28,n.crane||"#f2c04b",0,-.6,14,et);et.rotation.x=-.18,p.push({hs:V,jb:et});let Z=new di(new ge().setFromPoints([new S(0,0,28),new S(0,-6,28)]),new On({color:"#333"}));et.add(Z)}let m=c(.03),x=c(.15),_=2.8,E=6,w=e-5;for(let B=0;B<E;B++){let J=w-B*.4;vt(J,_,x-m-B*.3,"#f4f5f2",0,r+B*_,(m+x)/2+B*.15,f);for(let O of[1,-1])vt(.05,.9,x-m-3,"#26375e",O*(J/2+.02),r+B*_+1.2,(m+x)/2,f);vt(J-1,.9,.05,"#26375e",0,r+B*_+1.2,x+B*.15-B*.3/2+.02,f)}let M=r+E*_;vt(e,3.2,9,"#f4f5f2",0,M,x-4.5,f),vt(e-1,1.3,.06,"#26375e",0,M+1.4,x+.02,f),vt(e+.4,.3,9.4,"#e3e6ea",0,M+3.2,x-4.5,f);let C=m+5,L=M,v=8.5,T=n.funnel||"#f4f5f2",H=Te(f,0,L,C);vt(7,v,8,T,0,0,0,H),vt(7.05,1.6,8.05,n.band||"#2f6fb8",0,v-3.2,0,H),vt(7.1,1.2,8.1,"#1d2230",0,v,0,H);for(let B of[-1.6,1.6])wn(.7,3,"#3a4150",B,v+1.2+1.5,-.5,H);Kf(.25,.3,12,"#f4f5f2",0,M+3.5,x-3,f,8),vt(6,.25,.25,"#f4f5f2",0,M+11,x-3,f);let W=Te(f,0,M+12.2,x-3);vt(4,.3,.5,"#2b3550",0,0,0,W);let q=Te(f);q.userData.fx=!0,q.visible=n.highlight!==!1;let R=new fs(new so(new xe(7.8,v+5.5,8.8)),new On({color:"#ffd23f"}));R.position.set(0,L+(v+5.5)/2,C),q.add(R);let I=ea(n.label||"굴뚝(연돌)","#ffd23f");I.scale.set(14,4,1),I.position.set(0,L+v+10,C),q.add(I);let G=hv(f,0,L+v+4,C-.5,1.4);if(G.visible=n.smoke!==!1,l.userData.funnel=Te(f,0,L+v,C),n.name)for(let B of[1,-1])Qf(f,n.name,34,4,B*(e/2+.05),r-3,c(.86),B*Re/2);return Ws(l,B=>{f.position.y=Math.sin(B*.4)*.15,f.rotation.z=Math.sin(B*.3)*.006,R.material.color.setHSL(.13,1,.5+.2*Math.sin(B*4)),W.rotation.y=B*1.5}),l}function dv(n={}){let t=new N,e=12,i=9,s=10,r=1.8,o=2.4,a=n.hull||"#a3282d",c=n.top||"#1f2a44",l="#c9ced6",f=[];for(let O=0;O<=10;O++)f.push(new ht(O/10*(i-o),0));for(let O=1;O<=10;O++){let V=-Re/2+O/10*Re/2;f.push(new ht(i-o+Math.cos(V)*o,o+Math.sin(V)*o))}f.push(new ht(i,s));let h=new ye;h.moveTo(0,-.25),f.forEach((O,V)=>{let et=V<10?[0,-1]:V<21?[Math.cos(-Re/2+(V-10)/10*Re/2),Math.sin(-Re/2+(V-10)/10*Re/2)]:[1,0];h.lineTo(O.x+et[0]*.25,O.y+et[1]*.25)});for(let O=f.length-1;O>=0;O--)h.lineTo(f[O].x,f[O].y);h.closePath();let d=new $e(h,{depth:e,bevelEnabled:!1});d.translate(0,0,-e/2);let u=Yn(d,fv(a,{side:de}),0,0,0,t),g=n.wl??7,y=new gt(new Ee(e,.5),gs("#1d2230"));y.rotation.y=Re/2,y.position.set(i+.26,g,0),t.add(y),vt(.26,s-g,e,c,i+.12,g,0,t),vt(i-.3,.15,e/2,l,(i-.3)/2,r,e/4,t);for(let O=0;O<4;O++){let V=1.5+O*1.8;V>3.7&&V<6.3?(vt(.15,r,e/2-3.4,"#9aa3ad",V,0,(-e/2-3.4)/2,t),vt(.15,r,e/2-1.4,"#9aa3ad",V,0,(e/2-1.4)/2,t)):vt(.15,r,e,"#9aa3ad",V,0,0,t)}vt(i-1,.08,4,"#7f8a96",(i-1)/2,r+1.2,e/2-2,t);let p=(O,V,et,dt,Z)=>{let Q=Te(t,...O),yt="#8e979f";if(Z==="y"){for(let[Tt,Et,Ot,$t]of[[-V/2,0,.15,dt],[V/2,0,.15,dt],[0,-dt/2,V,.15],[0,dt/2,V,.15]])n.open&&(Tt<0||Et<0)||vt(Ot,et,$t,yt,Tt,0,Et,Q);n.open||vt(V,.15,dt,yt,0,et,0,Q)}else{for(let[Tt,Et,Ot,$t]of[[0,-dt/2,et,.15],[0,dt/2,et,.15]])vt(V,Ot,$t,yt,0,Tt,Et,Q);vt(V,.15,dt,yt,0,0,0,Q),vt(V,.15,dt,yt,0,et,0,Q),vt(.15,et,dt,yt,-V/2,0,0,Q)}return Q},m=p([5,0,-2.4],2.4,r-.1,2,"y"),x=p([i-1.1,2.6,2.8],2,1.4,2.2,"x"),_=(O,V,et,dt)=>{let Z=Te(O);for(let Q=0;Q<=8;Q++)vt(.06,.08,et,"#5a6170",-V/2+Q*V/8,0,0,Z);return Z.rotation.copy(dt),Z};_(t,2.4,2,new ki(0,0,0)).position.set(5,-.3,-2.4),_(t,1.4,2.2,new ki(0,0,Re/2)).position.set(i+.32,2.6+.7,2.8);let M="#2f8f6a",C=new Ge([new S(5,r-.1,-2.4),new S(5,r+1,-2.4),new S(5,r+2,-1.2),new S(4.2,r+2.2,0),new S(3,r+2.2,.6)]);Yn(new Ke(C,30,.22,10),M,0,0,0,t);let L=new Ge([new S(i-1.1,3.3,2.8),new S(6.5,3.3,2),new S(4.2,r+2.2,.8),new S(3,r+2.2,.6)]);Yn(new Ke(L,30,.18,10),M,0,0,0,t);let v=(O,V,et)=>{wn(.32,.5,"#3a4150",O,V,et,t,"x"),wn(.05,.6,"#c9ced6",O,V+.4,et,t);let dt=Yn(new je(.28,.04,6,20),"#e2484d",O,V+.72,et,t);dt.rotation.x=Re/2};v(5,r+.9,-2.4),v(7.6,3.3,2.6),wn(.55,1.4,"#4a6b8a",3,r+1.6,.6,t),wn(.6,.15,"#2b3550",3,r+2.35,.6,t);let T=Te(t,1.3,r+.1,1.6);vt(1.2,.9,1,"#2f6fb8",0,0,0,T),wn(.38,1,"#2b3550",0,1.4,0,T),Yn(new Ke(new Ge([new S(3,r+1,.6),new S(2,r+.5,1.2),new S(1.3,r+.5,1.6)]),12,.16,8),M,0,0,0,t);let H=Te(t);H.visible=!!n.fouling;let W=cv(5);for(let O=0;O<70;O++){let V=O<40,et=V?5+(W()-.5)*2.2:i-.2,dt=V?.1+W()*(r-.3):2.7+W()*1.2,Z=V?-2.4+(W()-.5)*1.8:2.8+(W()-.5)*2;Yn(new ze(.07+W()*.06,.1,6),W()<.5?"#d8cfb8":"#7f9a5a",et,dt,Z,H).rotation.set(W()*3,W()*3,0)}let q=Te(t);q.userData.fx=!0,q.visible=n.flow!==!1;let R=[];for(let O=0;O<18;O++){let V=Si(.09,gs("#5fe0f5"),0,0,0,q,8,6);V.castShadow=!1,R.push({m:V,o:O/18,c:O%2?L:C})}let I=[new S(5,-1.6,-2.4),new S(i+1.6,3.3,2.8)],G=new S;Ws(q,O=>R.forEach(V=>{let et=(O*.25+V.o)%1;if(et<.3){let dt=I[V.c===C?0:1],Z=V.c.getPointAt(0);G.lerpVectors(dt,Z,et/.3)}else V.c.getPointAt((et-.3)/.7,G);V.m.position.copy(G)}));let B=Te(t);B.userData.fx=!0,B.visible=n.labels!==!1,[["아래 시체스트",5,-2.2,-2.4],["옆 시체스트",i+2.2,4.6,2.8],["해수 밸브",5,r+1.9,-3.6],["여과기",3,r+3,.6],["냉각수 펌프",1.3,r+2.8,1.6]].forEach(([O,V,et,dt])=>{let Z=ea(O,"#5fe0f5");Z.scale.set(2.6,.75,1),Z.position.set(V,et,dt),B.add(Z)});let J=new N;return t.rotation.y=Re,t.position.x=i/2,J.add(t),J}function jf(n={}){let t=n.L||63.8,e=n.W||12,i=4.5,s=2.4,r=.62,o=R=>{let I=e/2;if(R<.05)return I*(.9+.1*R/.05);if(R<=.6)return I;let G=(R-.6)/.4;return I*Math.pow(Math.max(0,1-G*G),.8)},a=R=>R<r?s:s+2.6+.5*Math.pow((R-r)/(1-r),2),c=R=>-t/2+R*t,l=new N,f=Te(l),h=n.hull||"#f4f5f2",d=n.band||"#2c4f8a";f.add(ms({L:t,Bm:e,T:i,deck:a,hw:o,top:h,bottom:n.bottom||"#a3282d",deckC:"#8a9096",rake:4,extra:[r-1e-4,r]})),gr(f,{L:t,hw:o,deck:a,s0:.004,s1:r,h:1,out:h,inn:"#dfe3e8",step:.03});for(let R of[1,-1]){let I=[];for(let G=0;G<=30;G++){let B=G/30;I.push(new S(R*(o(B)+.02),s-.9,c(B)))}Yn(new Ke(new Ge(I),40,.35,4),d,0,0,0,f)}let u=c(.5),g=c(.8);for(let R=0;R<3;R++){let I=e-1.6-R*.8,G=u+R*1.5;vt(I,2.6,g-G-R*.5,"#f7f7f3",0,a(.7)+R*2.6-(R?0:2.6),(G+g-R*.5)/2,f)}let y=a(.7)+2*2.6;vt(e-3,2.4,6,"#f7f7f3",0,y,g-4,f),vt(e-3.1,.9,.05,"#26375e",0,y+1.2,g-1+.02,f);for(let R of[1,-1])vt(.05,.9,5,"#26375e",R*((e-3)/2+.02),y+1.2,g-4,f);Kf(.15,.2,7,"#f4f5f2",0,y+2.4,g-4.5,f,8),vt(3,.15,.15,"#f4f5f2",0,y+6.5,g-4.5,f),Si(.6,"#ffffff",-1.2,y+7.2,g-4.5,f,12,8),Si(.6,"#ffffff",1.2,y+7.2,g-4.5,f,12,8);let p=Te(f,0,y+8.6,g-4.5);vt(3,.2,.3,"#2b3550",0,0,0,p),vt(2.2,3.5,2.5,"#f7f7f3",0,y,u+1.5,f),vt(2.25,.6,2.55,"#1d2230",0,y+3.5,u+1.5,f);let m=Te(f,0,s,c(.02)),x=8;for(let R of[1,-1]){let I=vt(.5,x,.5,"#ef7a32",R*3.2,0,0,m)}vt(6.9,.6,.6,"#ef7a32",0,x,0,m),m.rotation.x=-.35;let _=Si(.35,"#26303f",0,x-.5,0,m,8,6),E=-1,w=E*(e/2-.8),M=c(.36),C=Te(f,w,s,M);vt(.4,5,.4,"#ef7a32",0,0,-1,C),vt(.4,5,.4,"#ef7a32",0,0,1,C),vt(2.8,.4,2.4,"#ef7a32",E*1,5,0,C),C.rotation.z=E*.15;let L=Te(f,w+E*2.6,s+2.2,M);for(let R=0;R<12;R++){let I=R/12*Re*2;wn(.09,.9,"#9aa3ad",Math.cos(I)*.55,.45,Math.sin(I)*.55,L)}Yn(new je(.65,.05,6,20),"#5a6170",0,0,0,L).rotation.x=Re/2,Yn(new je(.65,.05,6,20),"#5a6170",0,1,0,L).rotation.x=Re/2,wn(.15,.5,"#e2484d",0,.1,0,L);let v=new di(new ge().setFromPoints([new S(w+E*2.6,s+5.2,M),new S(w+E*2.6,s+3.2,M)]),new On({color:"#333"}));f.add(v);for(let[R,I]of[[1.6,c(.22)],[-1,c(.12)]]){let G=Te(f,R,s,I);vt(1.8,1.2,1.4,"#3a4150",0,0,0,G),wn(.6,1.6,n.winch||"#2f6fb8",0,1.6,0,G,"x")}vt(2.44,2.59,6.06,"#f4f5f2",3.2,s,c(.3),f),vt(2.5,.42,6.12,"#2c4f8a",3.2,s+2.2,c(.3),f);let T=Te(f,3.5,s,c(.45));wn(.5,3,"#f4f5f2",0,1.5,0,T);let H=vt(.5,.5,9,"#ef7a32",0,3,4.5,T);H.rotation.x=-.35,vt(1.2,.8,4,"#5a6170",0,-i-.8,c(.62),f);let W=Te(f);W.userData.fx=!0,W.visible=n.sonar!==!1;let q=new gt(new bt(0,25,30,32,1,!0,-Re/3,Re*2/3),gs("#5fe0f5",.12));if(q.rotation.x=Re,q.rotation.y=Re/2,q.position.set(0,-i-16,c(.62)),q.scale.z=.08,W.add(q),n.name)for(let R of[1,-1])Qf(f,n.name,14,1.8,R*(e/2+.05),s-2.4,c(.85),R*Re/2);return Ws(l,R=>{f.position.y=Math.sin(R*.7)*.1,f.rotation.z=Math.sin(R*.5)*.015,p.rotation.y=R*2,L.position.y=s+2.2-(Math.sin(R*.3)>.5?2.5:0),q.material.opacity=.08+.08*Math.max(0,Math.sin(R*3))}),l}function th(n={}){let t=n.L||8,e=n.W||2.2,i=.7,s=.9,r=m=>{let x=e/2;if(m<.05)return x*.92;if(m<=.55)return x;let _=(m-.55)/.45;return x*Math.pow(Math.max(0,1-_*_),.8)},o=m=>s+.25*Math.pow(Math.max(0,(m-.5)/.5),2),a=new N,c=Te(a),l=m=>-t/2+m*t,f=n.hull||"#ff7a1a";c.add(ms({L:t,Bm:e,T:i,deck:o,hw:r,top:f,bottom:"#2b3550",deckC:"#e9edf2",rake:.8,N:30})),vt(e-.5,.35,t*.45,"#f4f5f2",0,s,l(.42),c);for(let m=0;m<3;m++)vt(.6,.04,.5,"#9aa3ad",-.4+m%2*.8,s+.35,l(.3+m*.1),c);let h=n.mast!==!1,d=l(.62),u=Te(c,0,s+.35,d);u.rotation.x=h?0:-1.35,vt(.12,2.2,.12,"#f4f5f2",-.35,0,0,u),vt(.12,2.2,.12,"#f4f5f2",.35,0,0,u),vt(.9,.1,.3,"#f4f5f2",0,2.2,0,u),Si(.12,"#ffffff",-.35,2.4,0,u,10,8),Si(.12,"#ffffff",.35,2.4,0,u,10,8),vt(.9,.12,.2,"#2b3550",0,1.8,0,u);let g=Si(.06,gs("#ffffff"),0,2.55,0,u,6,4);Kf(.15,.15,.2,"#26303f",0,1.4,.18,u,10),vt(.5,.3,.5,"#26303f",0,-i-.25,l(.5),c);let y=new gt(new bt(0,8,10,24,1,!0,-Re/3,Re*2/3),gs("#5fe0f5",.14));y.rotation.x=Re,y.rotation.y=Re/2,y.position.set(0,-i-5.4,l(.5)),y.scale.z=.08;let p=Te(c);p.userData.fx=!0,p.add(y),p.visible=n.sonar!==!1;for(let m of[1,-1])wn(.18,.5,"#26303f",m*.5,-.35,l(0)-.1,c,"z");return Ws(a,m=>{c.position.y=Math.sin(m*1.3)*.05,c.rotation.z=Math.sin(m*1.1)*.03,g.visible=Math.sin(m*3)>0,y.material.opacity=.08+.1*Math.max(0,Math.sin(m*4))}),a}function eh(n={}){let t=new N,e=Te(t,0,.25,0),i=n.frame||"#2b2f36",s=n.foam||"#f2c04b";for(let h of[-.28,.28]){vt(.04,.04,1,i,h,-.25,0,e),vt(.04,.04,1,i,h,.08,0,e);for(let d of[-.48,.48])vt(.04,.37,.04,i,h,-.25,d,e)}for(let h of[-.48,.48,0])vt(.6,.04,.04,i,0,-.25,h,e);vt(.6,.17,.92,s,0,.1,0,e),vt(.4,.02,.4,"#ffffff",0,.27,-.1,e),wn(.11,.55,"#9aa3ad",0,-.08,-.05,e,"z");let r=Yn(new ln(.1,16,10,0,Re*2,0,Re/2),new Ie({color:"#1d2a44",transparent:!0,opacity:.8}),0,-.08,.23,e);r.rotation.x=Re/2;let o=Te(e,0,.05,.44);wn(.05,.08,"#dfe3e8",-.18,0,0,o,"z"),wn(.05,.08,"#dfe3e8",.18,0,0,o,"z");let a=new gt(new ze(.9,3,20,1,!0),gs("#fff6d8",.12));a.rotation.x=-Re/2,a.position.set(0,0,1.55),a.userData.fx=!0,o.add(a),a.visible=n.lights!==!1;let c=[];for(let[h,d,u]of[[-.33,.36,-Re/4],[.33,.36,Re/4],[-.33,-.36,Re/4],[.33,-.36,-Re/4]]){let g=Te(e,h,-.08,d,u);wn(.07,.16,"#26303f",0,0,0,g,"z");let y=vt(.13,.01,.03,"#9aa3ad",0,0,.09,g);c.push(y)}let l=Te(e,0,-.06,-.2);wn(.07,.14,"#26303f",0,0,0,l);let f=vt(.13,.01,.03,"#9aa3ad",0,.08,0,l);return c.push(f),n.tether!==!1&&(Yn(new Ke(new Ge([new S(0,.3,-.4),new S(0,.9,-1),new S(0,1.8,-1.4),new S(0,3,-1.6)]),20,.015,6),"#ffcc33",0,.25,0,t).userData.fx=!0),Ws(t,(h,d)=>{e.position.y=.25+Math.sin(h*1.4)*.04,c.forEach((u,g)=>{g<4?u.rotation.z+=d*25:u.rotation.y+=d*25})})}function yp(n={}){let t=new N,e=n.kind||"이중저",i=n.w||16,s=n.l||20,r=n.h||2.5,o=n.color||"#9c4a35",a="#8a3f2d";if(e==="이중저"){vt(i,.2,s,o,0,0,0,t);for(let c=0;c<=5;c++)vt(.18,r-.04,s,a,-i/2+.1+c*(i-.2)/5,.2,0,t);for(let c=0;c<=6;c++){let l=-s/2+.1+c*(s-.2)/6;vt(i,r,.16,o,0,.2,l,t);for(let f=0;f<5;f++)Yn(new bt(.45,.45,.2,14),"#5a2a1e",-i/2+(f+.5)*i/5,.2+r/2,l,t).rotation.x=Re/2}for(let c=0;c<14;c++)vt(.12,.35,s,"#7a3626",-i/2+.6+c*(i-1.2)/13,.2,0,t);n.top!==!1&&vt(i,.18,s*.5,o,0,.2+r,-s/4,t)}else{let c=i*.7,l=new ye;l.moveTo(0,0),l.absarc(0,c,c,-Re/2,0,!1),l.lineTo(c+.2,c),l.absarc(0,c,c+.2,0,-Re/2,!0),l.closePath();let f=new $e(l,{depth:s,bevelEnabled:!1});f.translate(-c/2,0,-s/2),Yn(f,o,0,0,0,t);for(let h=0;h<=5;h++){let d=-s/2+h*s/5,u=new ye;u.absarc(0,c,c-.05,-Re/2,0,!1),u.absarc(0,c,c-.9,0,-Re/2,!0);let g=new $e(u,{depth:.15,bevelEnabled:!1});g.translate(-c/2,0,d),Yn(g,a,0,0,0,t)}}for(let[c,l]of[[-i/3,-s/3],[i/3,-s/3],[-i/3,s/3],[i/3,s/3]]){let f=Yn(new je(.25,.08,6,14,Re),"#e2b34a",c,e==="이중저"?r+.4:i*.7+.25,l,t)}return n.label!==""&&Qf(t,n.label||"B21P",3.6,1.1,0,e==="이중저"?1.3:i*.35,s/2+.2,0,"#ffffff","#1d2230"),t}function pv(n,t,e,i,s){let r=new S().subVectors(e,t),o=Yn(new xe(i,r.length(),i),s,0,0,0,n);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),o}function mv(n={}){let t=new N,e=n.span||180,i=n.h||90,s=n.girder||"#f4f5f2",r=n.leg||"#f2c04b",o=12,a=10,c=i-a;for(let p of[-o/2+1.5,o/2-1.5])vt(e+20,a,3,s,0,c,p,t);for(let p=0;p<=20;p++)vt(1,1,o-2,s,-e/2-10+p*(e+20)/20,c+a-1,0,t);vt(e+20.4,1.4,o+.4,n.stripe||"#2f6fb8",0,c+a*.45,0,t);for(let[p,m]of[[-e/2,!1],[e/2,!0]]){let x=Te(t,p,0,0);for(let _ of[-1,1])pv(x,new S(0,3,_*12),new S(0,c,_*(o/2-1.5)),m?2.8:4.2,r);vt(6,4,26,"#5a6170",0,0,0,x);for(let _ of[-11,-6,6,11])wn(1.2,3,"#2b2f36",0,1.2,_,x,"x");m||(vt(5,6,5,r,0,c-6,0,x),vt(4,3,3,"#f4f5f2",2.5,18,0,x))}let l=[-30,25].map(p=>{let m=Te(t,p,c+a,0);return vt(14,4,o+2,"#e3e6ea",0,0,0,m),vt(4,3,4,"#2f6fb8",-4,4,0,m),m}),f=Te(t),h=vt(4,2.5,3,"#e2484d",0,0,0,f),d=[0,1,2,3].map(()=>{let p=new di(new ge().setFromPoints([new S,new S]),new On({color:"#333"}));return t.add(p),p}),u=yp({kind:"이중저",w:14,l:18,h:2.5,label:n.label||"B21P"});u.visible=n.load!==!1,t.add(u);let g=ea("최고 인양 높이 78m","#ffd23f");g.scale.set(24,7,1),g.position.set(e/2-20,i+12,0),g.visible=n.labels!==!1,g.userData.fx=!0,t.add(g);let y=n.lo??5;return Ws(t,p=>{let m=Math.sin(p*.08)*50,x=y+(55-y)*(1+Math.sin(p*.15))/2;l[0].position.x=m-8,l[1].position.x=m+8,f.position.set(m,x,0),u.position.set(m,x-9,0),d.forEach((_,E)=>{let w=E<2?-8:8,M=E%2?2:-2;_.geometry.setFromPoints([new S(m+w,c+a,M),new S(m+w*.2,x+2.5,M*.5)])})})}function gv(n={}){let t=new N,e=n.color||"#ef7a32";vt(3,.08,.3,"#5a6170",0,0,-.25,t),vt(3,.08,.3,"#5a6170",0,0,.25,t);let i=Te(t);vt(.7,.25,.7,"#3a4150",0,.08,0,i);for(let[p,m]of[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])wn(.06,.05,"#1d2230",p,.12,m,i,"z");let s=Te(i,0,.33,0);wn(.17,.18,e,0,.09,0,s);let r=Te(s,0,.2,0);vt(.2,.2,.2,e,0,0,0,r);let o=Te(r,0,.15,0);vt(.12,.55,.14,e,0,0,0,o);let a=Te(o,0,.55,0);Si(.08,"#3a4150",0,0,0,a,10,8),vt(.1,.1,.5,e,0,0,.25,a);let c=Te(a,0,0,.5);Si(.06,"#3a4150",0,0,0,c,10,8);let l=Te(c);wn(.025,.28,"#c9ced6",0,-.1,.08,l).rotation.x=.9;let f=new S(0,-.2,.2),h=Si(.05,gs("#e8f6ff"),f.x,f.y,f.z,l,8,6),d=Si(.22,gs("#9fd8ff",.35),f.x,f.y,f.z,l,10,8),u=[];for(let p=0;p<14;p++){let m=Si(.012,gs("#ffd36b"),0,0,0,t,4,3);u.push({m,o:p/14,a:p*2.4})}vt(.4,.45,.3,"#26303f",-.9,.08,.45,t);let g=new di(new ge().setFromPoints([new S(-.9,.5,.45),new S(-.3,.7,.2),new S(0,.9,0)]),new On({color:"#1d2230"}));t.add(g),n.plate!==!1&&(vt(1.6,.02,.8,"#9c4a35",.9,0,.85,t),vt(1.6,.5,.02,"#9c4a35",.9,.02,.5,t));let y=new S;return Ws(t,p=>{let m=n.weld!==!1&&Math.sin(p*.6)>-.3;i.position.x=Math.sin(p*.2)*.8,r.rotation.y=.6+Math.sin(p*.5)*.2,o.rotation.x=.35+Math.sin(p*.7)*.1,a.rotation.x=.6+Math.sin(p*.7+1)*.15,h.visible=d.visible=m;let x=.7+Math.random()*.6;d.scale.setScalar(x),l.updateMatrixWorld(),h.getWorldPosition(y),t.worldToLocal(y),u.forEach(_=>{_.m.visible=m;let E=(p*2+_.o)%1;_.m.position.set(y.x+Math.cos(_.a)*E*.35,y.y+E*.15-E*E*.6,y.z+Math.sin(_.a)*E*.35)})})}var Vs=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),ib=[Vs("ship.bulk","선박","벌크선(울트라막스) · 굴뚝 강조","입주기업 장면(마린소프트 · 데이터플레어)","화물창 덮개 5개 · 데크 크레인 4대 · 선미 거주구 · 굴뚝(빛나는 테두리 · 이름표 · 연기)",uv,[{label:"굴뚝 강조",o:{}},{label:"강조 끄기",o:{highlight:!1}},{label:"연기 끄기",o:{smoke:!1}}],"전장 199.98m · 폭 32.24m · 형깊이 19.3m · 화물창 5 · 30톤 크레인 4대 · 용골~마스트 끝 46.7m(울트라막스 벌크선 공개 제원). 흘수 11m · 거주구 층수 · 굴뚝 크기는 가정값"),Vs("ship.seaChest","선박","선체 단면(시체스트 · 해수 취입구)","입주기업 장면(프록시헬스케어)","선체를 길이 12m만큼 잘라 낸 단면. 아래 · 옆 시체스트와 격자, 해수 밸브 · 여과기 · 냉각수 펌프, 바닷물 흐름",dv,[{label:"깨끗한 상태",o:{}},{label:"부착생물 낌",o:{fouling:!0}},{label:"이름표 끄기",o:{labels:!1}}],"가정값: 단면 반폭 9m · 높이 10m · 이중저 1.8m · 시체스트 약 2.4 × 2.0m(일반 구조를 따른 그림)"),Vs("ship.survey","선박","해양조사선(온누리호 크기)","입주기업 장면(유에스티21)","앞쪽 상부구조 · 선미 A프레임 · 우현 측면 갠트리와 CTD 채수기 · 윈치 · 실험실 컨테이너 · 선저 다중빔과 해저 스캔",jf,[{label:"기본",o:{}},{label:"해저 스캔 끄기",o:{sonar:!1}}],"전장 63.8m · 폭 12.0m(한국해양과학기술원 온누리호). 장비 배치 · 상부구조 크기는 가정값"),Vs("ship.usvSurvey","선박","무인 조사선(USV)","입주기업 장면(유에스티21)","선실 없는 선체 · 접는 마스트(GNSS 안테나 · 레이더 · 카메라 · 등) · 선저 다중빔 · 해저 스캔",th,[{label:"마스트 폄",o:{}},{label:"마스트 접음",o:{mast:!1}}],"길이 8m · 폭 2.2m · 높이 2.3/4.4m · 흘수 0.7m(Kongsberg 사운더 USV)"),Vs("equip.rovFalcon","장비","ROV(소형 관측급)","입주기업 장면(유에스티21)","틀 · 노란 부력재 · 카메라 돔 · 조명 · 수평 추진기 4개와 수직 추진기 · 케이블",eh,[{label:"기본",o:{}},{label:"조명 끄기",o:{lights:!1}}],"길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)"),Vs("equip.shipBlock","장비","조선소 블록","입주기업 장면(늘푸른정보기술)","이중저 블록(거더 · 늑판 · 보강재 · 인양 고리 · 블록 번호) / 곡블록(빌지 곡면)",yp,[{label:"이중저 블록",o:{}},{label:"곡블록",o:{kind:"곡블록",w:8,l:14}}],"가정값: 이중저 블록 20 × 16 × 2.5m"),Vs("equip.goliath","장비","골리앗 크레인","입주기업 장면(늘푸른정보기술)","주 거더 · 고정 다리와 유연 다리 · 트롤리 둘 · 블록을 들어 옮김 · lo(훅 최저 높이, 기본 5)",mv,[{label:"블록 인양",o:{}},{label:"크레인만",o:{load:!1}}],"폭 180m · 높이 90m · 최고 인양 높이 78m(대우조선해양 900톤급). 거더 단면 · 다리 형태는 가정값"),Vs("equip.weldRobot","장비","용접 로봇(이동식 6축)","입주기업 장면(늘푸른정보기술)","레일 대차 위 6축 팔 · 용접 토치와 아크 빛 · 불티 · 용접할 판",gv,null,"가정값: 팔 길이 약 1m · 레일 3m")];var{put:Be,B:at,C:Vn,S:An,G:Xt,seeded:lb,addTick:Wn,tex:yv,mat:_v}=li,Wt=Math.PI,Ne=(n,t=1)=>new ee({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:de}),De=(n,t,e,i,s,r,o,a="y",c=14)=>{let l=Be(new bt(n,n,t,c),e,i,s,r,o);return a==="x"&&(l.rotation.z=Wt/2),a==="z"&&(l.rotation.x=Wt/2),l};function Ae(n,t,e,i,s){let r=new S().subVectors(e,t),o=Be(new xe(i,r.length(),i),s,0,0,0,n);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),o}function qi(n,t,e,i,s,r,o,a="#1f3f8f"){let c=yv((f,h,d)=>{f.clearRect(0,0,h,d),f.fillStyle=a,f.font=`900 ${d*.72}px "Noto Sans KR",sans-serif`,f.textAlign="center",f.textBaseline="middle",f.fillText(t,h/2,d/2+3)},512,110),l=new gt(new Ee(e*512/110,e),new ee({map:c,transparent:!0,depthWrite:!1}));return l.position.set(i,s,r),l.rotation.y=o,n.add(l),l}var ys=(n,t,e=.06,i=.02)=>Wn(n,s=>{t.position.y=Math.sin(s*1.1)*e,t.rotation.z=Math.sin(s*.8)*i});function xi(n,{L:t,W:e,T:i,D0:s,top:r,bottom:o,deckC:a="#8a9096",fs:c=.6,fine:l=.8,raise:f=0,rs:h=.8,rake:d=2,bw:u=!0,bwh:g=1,inn:y="#dfe3e8"}){let p=x=>{let _=e/2;if(x<.05)return _*(.88+.12*x/.05);if(x<=c)return _;let E=(x-c)/(1-c);return _*Math.pow(Math.max(0,1-E*E),l)},m=x=>s+(x>h?f:0)+.4*Math.pow(Math.max(0,(x-.6)/.4),2);return n.add(ms({L:t,Bm:e,T:i,deck:m,hw:p,top:r,bottom:o,deckC:a,rake:d,extra:f?[h-1e-4,h]:[]})),u&&gr(n,{L:t,hw:p,deck:m,s0:.004,s1:.99,h:g,out:r,inn:y,step:.03}),{hw:p,deck:m,Z:x=>-t/2+x*t}}function _p(n,t,e,i,s,r){for(let o of[1,-1]){let c=o*(e(.78)+.03),l=i(.78),f=t*.035,h=(d,u,g)=>{let y=new gt(new Ee(g,l*1.6),Ne(u));y.position.set(o*(e(.78-d/t)+.04),l*.45,s(.78)-d),y.rotation.y=o*Wt/2,y.rotation.z=o*.5,n.add(y)};h(0,"#1f4fb0",f),h(f*.9,"#e2484d",f*.25),qi(n,"해양경찰",l*.32,o*(e(.55)+.05),l*.55,s(.55),o*Wt/2),r&&qi(n,r,l*.35,o*(e(.88)+.05),l*.62,s(.88),o*Wt/2,"#1d2230")}}function xv(n={}){let t=n.L||42.3,e=n.W||6.8,i=new N,s=Xt(i),{hw:r,deck:o,Z:a}=xi(s,{L:t,W:e,T:1.4,D0:2.2,top:"#f6f7f9",bottom:"#a3282d",fs:.5,fine:.7,rake:3,bwh:.8});_p(s,t,r,o,a,n.num||"1007");let c=a(.4),l=a(.68);at(e-1.6,2.4,l-c,"#f6f7f9",0,2.2,(c+l)/2,s);let f=4.6;at(e-2,2.2,6,"#f6f7f9",0,f,l-3,s);let h=at(e-2.1,.9,.06,"#1d2a44",0,f+1.1,l+.02,s);h.rotation.x=-.25;for(let x of[1,-1])at(.05,.8,5,"#1d2a44",x*((e-2)/2+.02),f+1.2,l-3,s);let d=l-3.5;Vn(.12,.15,4,"#f6f7f9",0,f+2.2,d,s,8),at(2.4,.12,.12,"#f6f7f9",0,f+5.2,d,s);let u=Xt(s,0,f+6.4,d);at(1.8,.14,.26,"#2b3550",0,0,0,u);let g=An(.13,Ne("#ff3b3b"),-.6,f+5.45,d,s,8,6),y=An(.13,Ne("#3b7bff"),.6,f+5.45,d,s,8,6),p=Xt(s,0,o(.86),a(.86));De(.25,.5,"#5a6170",0,.25,0,p),De(.05,1.3,"#3a4150",0,.7,.6,p,"z");let m=Xt(s,0,2.2,a(.1));return De(.32,5,"#26303f",-.75,.35,0,m,"z"),De(.32,5,"#26303f",.75,.35,0,m,"z"),at(1.3,.3,4.6,"#f6f7f9",0,.2,0,m),De(.06,1.6,"#c9ced6",0,1.2,-1.6,m),Wn(i,x=>{s.position.y=Math.sin(x*1.2)*.08,s.rotation.z=Math.sin(x*.9)*.015,u.rotation.y=x*2.5;let _=Math.sin(x*8)>0;g.visible=_,y.visible=!_}),i}function Ev(n={}){let t=n.L||80,e=n.W||13,i=new N,s=Xt(i),r=n.hull||"#2c3e8f",{deck:o,Z:a}=xi(s,{L:t,W:e,T:4.5,D0:2.2,top:r,bottom:"#a3282d",deckC:"#7a4e3e",raise:2.2,rs:.88,rake:3.5,bwh:1,inn:r});for(let[d,u]of[[.22,.5],[.53,.84]]){let g=(a(d)+a(u))/2,y=(u-d)*t;at(e*.7,1.2,y,"#3a4150",0,2.2,g,s),at(e*.68,.5,y-.3,n.hatch||"#d9434b",0,3.4,g,s);for(let p=1;p<6;p++)at(e*.68,.08,.2,"#a8343a",0,3.9,g-y/2+p*y/6,s)}let c=[],l=[];for(let[d,u]of[[.22,.5],[.53,.84]])l.push(Xt(s,0,3.9,(a(d)+a(u))/2));for(let d of[.36,.69]){let u=a(d),g=Xt(s,0,2.2,u+5);Vn(.35,.4,7,"#f2c94c",0,0,0,g,10),at(.9,.5,.9,"#c9a64a",0,6.8,0,g);let y=Xt(g,0,1.5,0);at(.8,.6,.8,"#3a4150",0,-.3,0,y);let p=Xt(y);at(.35,.35,12,"#f2c94c",0,-.17,-6,p),p.rotation.x=.45,at(.45,.4,.4,"#3a4150",0,-.2,-12,p);let m=Be(new bt(.04,.04,1,5),"#2b2f36",0,0,0,s),x=Xt(s);at(.45,.35,.3,"#f2c94c",0,0,0,x),Vn(.06,.06,.25,"#3a4150",0,-.25,0,x,6);let _={kp:g,sl:y,jb:p,hook:x,Lb:12,drop:2.5},E=new S(0,0,0),w=new S(1,1,1);_.update=()=>{p.updateMatrixWorld(!0);let M=s.worldToLocal(p.localToWorld(new S(0,0,-12)));x.position.set(M.x,M.y-_.drop-.35,M.z),m.position.set(M.x,M.y-_.drop/2,M.z),m.scale.set(1,_.drop,1)},_.aim=(M,C)=>{g.updateMatrixWorld(!0);let L=y.parent.worldToLocal(M.clone());y.rotation.y=Math.atan2(-L.x,-L.z);let v=Math.hypot(L.x,L.z);p.rotation.x=Math.acos(Math.min(.985,v/_.Lb)),p.updateMatrixWorld(!0);let T=p.localToWorld(new S(0,0,-12));return s.getWorldScale(w),_.drop=Math.max(.5,(T.y-C)/w.y-.6),_.update(),_.hook},_.update(),c.push(_)}i.userData.cranes=c,i.userData.hatchTops=l;let f=a(.02),h=a(.17);for(let d=0;d<3;d++)at(e-2-d*.5,2.6,h-f-d*.8,"#f7f7f3",0,2.2+d*2.6,(f+h)/2-d*.3,s);if(at(e-1,.8,.06,"#26375e",0,2.2+2*2.6+1.2,h-1.6+.03,s),at(e,.2,4,"#e3e6ea",0,2.2+3*2.6,h-3,s),at(2,3.6,2.4,"#f7f7f3",0,2.2+3*2.6,f+2.5,s),at(2.05,.8,2.45,"#1d2230",0,2.2+3*2.6+3.6,f+2.5,s),Vn(.12,.15,5,"#f7f7f3",0,2.2+3*2.6,h-3,s,8),Vn(.1,.12,7,"#f7f7f3",0,o(.95),a(.95),s,8),n.name)for(let d of[1,-1])qi(s,n.name,1.4,d*(e/2+.05),1.2,a(.86),d*Wt/2,"#ffffff");return ys(i,s,.1,.01)}function vv(n={}){let t=n.L||30,e=n.W||10,i=new N,s=Xt(i),r=n.hull||"#2f6fb8",o=p=>{let m=e/2,x=Math.min(p,1-p);return x>.12?m:m*Math.sqrt(1-Math.pow(1-x/.12,2))*.5+m*.5};s.add(ms({L:t,Bm:e,T:1.6,deck:()=>1.4,hw:o,top:r,bottom:"#26303f",deckC:"#9aa3ad",rake:.5}));let a=5.2;at(e-1.2,a,t*.62,n.house||"#f4f6f9",0,1.4,-t*.06,s);let c=e/2-.4,l=new ye;l.moveTo(c,0),l.absarc(0,0,c,0,Wt,!1),l.lineTo(c,0);let f=new $e(l,{depth:t*.62,bevelEnabled:!1,curveSegments:16});f.translate(0,0,-t*.31);let h=Be(f,n.roof||"#ef7a32",0,1.4+a,-t*.06,s);h.scale.y=.35;for(let p=0;p<3;p++)De(.35,.6,"#c9ced6",0,1.4+a+c*.35+.2,-t*.06-t*.2+p*t*.2,s);for(let p=0;p<5;p++)at(.06,1.2,1.6,"#26375e",e/2-.58,3.2,-t*.3+p*3.2,s);let d=Xt(s,0,1.4,t*.36);at(e-1.6,3,4,"#f4f6f9",0,0,0,d),at(e-2,2.4,3.4,"#f4f6f9",0,3,-.2,d),at(e-2.1,.8,.06,"#1d2a44",0,4.1,1.52,d),Vn(.1,.1,3,"#c9ced6",1.5,5.4,0,d,6),An(.25,"#ffffff",1.5,8.5,0,d,8,6),at(1.6,.1,.2,"#2b3550",-1.2,5.6,0,d);let u=Xt(s,-e/2+1.2,1.4,t*.2);Vn(.3,.35,2,"#f2c04b",0,0,0,u,8);let g=Xt(u,0,2,0);at(.3,.3,6,"#f2c04b",0,0,3,g),g.rotation.x=-.5;let y=Xt(s);for(let p=0;p<4;p++){let m=[];for(let x=0;x<=12;x++){let _=x/12;m.push(new S(e/2+_*22,Math.sin(_*Wt)*.2+(_>.05?-.1:1.6),-t*.25+p*4+_*(p-1.5)*10))}Be(new Ke(new Ge(m),30,.12,6),"#1d2230",0,0,0,y)}if(y.userData.fx=!0,y.visible=n.pipes!==!1,n.name)for(let p of[1,-1])qi(s,n.name,1,p*(e/2+.05),.7,0,p*Wt/2,"#ffffff");return ys(i,s,.05,.006)}function Mv(n={}){let t=new N,e=n.base||.5,i=Xt(t,0,.45,0);at(e+.3,.05,.05,"#c9ced6",0,0,0,i);for(let r of[-(e+.3)/2,(e+.3)/2])at(.05,.4,.05,"#c9ced6",r,-.4,0,i);at(e+.3,.05,.05,"#c9ced6",0,-.4,0,i);for(let r of[-e/2,e/2]){De(.07,.3,"#2b3550",r,.1,0,i,"z");let o=Be(new ln(.068,14,10,0,Wt*2,0,Wt/2),new Ie({color:"#9fd8ff",transparent:!0,opacity:.55}),r,.1,.15,i);o.rotation.x=Wt/2}De(.05,.18,"#3a4150",0,-.15,.02,i,"z");let s=An(.04,Ne("#fff6d8"),0,-.15,.12,i,8,6);if(Be(new Ke(new Ge([new S(0,.5,-.1),new S(.1,.9,-.3),new S(.3,1.6,-.4)]),12,.012,6),"#1d2230",0,0,0,t).userData.fx=!0,n.view!==!1)for(let r of[-e/2,e/2]){let o=new ze(.9,2.4,16,1,!0);o.translate(0,-1.2,0),o.rotateX(-Wt/2);let a=new gt(o,Ne("#7fe3ff",.1));a.position.set(r,.55,.15),a.userData.fx=!0,t.add(a)}return Wn(t,r=>{s.visible=Math.sin(r*2)>-.5})}function bv(n={}){let t=new N,e=n.h||3;De(.07,e,"#c9ced6",0,e/2,0,t),at(.5,.05,.5,"#9aa3ad",0,0,0,t),at(.35,.45,.2,"#e9edf2",0,1.2,.12,t),De(.03,.12,"#9aa3ad",0,e+.06,0,t);let i=Xt(t,0,e+.12,0);i.rotation.x=-.5,at(.8,.04,.55,"#1d3f8f",0,-.02,0,i),at(.4,.06,.06,"#e9edf2",.2,e-.2,0,t);let s=Xt(t,.4,e-.23,0);De(.12,.1,"#f4f5f2",0,-.05,0,s);let r=Xt(s,0,-.15,0);An(.12,"#f4f5f2",0,0,0,r,14,10);let o=Be(new ln(.1,14,10,0,Wt*2,Wt/2,Wt/2),new Ie({color:"#1d2a44",transparent:!0,opacity:.75}),0,-.02,0,r);Be(new bt(.03,.03,.03,10),"#0b0f17",0,-.02,.1,r).rotation.x=Wt/2;let a=An(.03,Ne("#ff5a4a"),.06,.03,.1,r,6,4);return Wn(t,c=>{s.rotation.y=Math.sin(c*.35)*1.6,r.rotation.x=.3+Math.sin(c*.5)*.2,a.visible=Math.sin(c*3)>0})}function Tv(n={}){let t=new N,e=Xt(t),i=n.color||"#f2c04b";Be(new bt(1.2,.9,.9,24),i,0,0,0,e),Be(new je(1.18,.08,6,24),"#2b2f36",0,.2,0,e).rotation.x=Wt/2,Be(new bt(.9,.6,.6,20),"#2b2f36",0,-.75,0,e);let s=Xt(e,0,.45,0);for(let l=0;l<3;l++){let f=l*Wt*2/3;Ae(s,new S(Math.cos(f)*.7,0,Math.sin(f)*.7),new S(Math.cos(f)*.25,2.2,Math.sin(f)*.25),.07,i);let h=at(.62,.7,.04,"#1d3f8f",0,0,0,s);h.position.set(Math.cos(f+Wt/3)*.5,.7,Math.sin(f+Wt/3)*.5),h.rotation.y=-(f+Wt/3)+Wt/2,h.rotation.x=-.2}let r=An(.12,Ne("#ffd36b"),0,2.45,0,s,10,8);Vn(.13,.13,.12,"#2b2f36",0,2.25,0,s,10);for(let l of[0,Wt/2])at(.5,.08,.08,i,0,2.75,0,s).rotation.set(0,l,.78);Vn(.015,.015,.9,"#2b2b2b",.2,2.2,0,s,4);let o=Xt(s,-.2,2.6,0);for(let l=0;l<3;l++){let f=Be(new ln(.05,6,4,0,Wt*2,0,Wt/2),"#f4f5f2",Math.cos(l*2.1)*.14,0,Math.sin(l*2.1)*.14,o)}let a=[];for(let l=0;l<10;l++)a.push(new S(Math.sin(l*.5)*.3,-1.05-l*.5,l*.2));let c=Be(new Ke(new Ge(a),20,.03,5),"#5a6170",0,0,0,e);return c.userData.fx=!0,Wn(t,l=>{e.position.y=Math.sin(l*1.2)*.08,e.rotation.z=Math.sin(l*.9)*.05,e.rotation.x=Math.sin(l*.7)*.04,r.visible=l%4<.5,o.rotation.y=l*4}),t}function wv(n={}){let t=new N,e=.6,i=.8,s=n.h||1.2,r="#1d2230";at(e-.02,.08,i-.02,r,0,0,0,t),at(e-.02,.04,i-.02,r,0,s-.04,0,t);for(let f of[-e/2+.02,e/2-.02])at(.04,s,i,"#262c38",f,0,0,t);at(e,s,.03,"#262c38",0,0,-i/2+.015,t);let o=[],a=.12;[[.09,"#cfd5de",4],[.09,"#cfd5de",4],[.045,"#2b3550",24],[.135,"#9aa3ad",6],[.09,"#cfd5de",4],[.045,"#2b3550",24]].forEach(([f,h,d])=>{at(e-.08,f-.006,i-.12,h,0,a,0,t),at(e-.1,f-.02,.01,"#1d2230",0,a+.007,i/2-.06,t);for(let u=0;u<Math.min(d,12);u++){let g=An(.006,Ne(u%3?"#43d17a":"#5fe0f5"),-e/2+.07+u*.035,a+f/2,i/2-.05,t,4,3);o.push(g)}a+=f});let l=at(e-.02,s-.14,.02,new Ie({color:"#9fb8d8",transparent:!0,opacity:.25}),0,.1,i/2+.01,t);return l.castShadow=!1,at(.02,.3,.03,"#c9ced6",e/2-.06,s/2,i/2+.03,t),Wn(t,f=>o.forEach((h,d)=>{h.visible=Math.sin(f*(4+d%5)+d)>-.2}))}function Sv(n={}){let t=new N,e=n.color||"#ef7a32",i=Xt(t);at(.8,.28,1,"#f4f5f2",0,.12,0,i),at(.82,.06,1.02,e,0,.38,0,i);for(let[a,c]of[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]])De(.12,.08,"#26303f",a,.12,c,i,"x",16);De(.07,.08,"#26303f",0,.48,.4,i);let s=De(.06,.05,"#5fe0f5",0,.55,.4,i);Vn(.025,.025,.7,"#c9ced6",-.3,.44,.4,i,6),at(.12,.08,.1,"#26303f",-.3,1.12,.4,i);let r=An(.03,Ne("#43d17a"),.3,.5,.45,i,6,4);at(.7,.1,.55,"#3a4150",0,.44,-.15,i);let o=at(.4,.3,.35,n.box||"#9b8ff5",0,.54,-.15,i);return Wn(t,a=>{s.rotation.y=a*8,r.visible=Math.sin(a*3)>0,i.position.y=Math.abs(Math.sin(a*6))*.006})}function Rv(n={}){let t=new N,e=Xt(t),i="#d9312b",s="#1d1f24",r=n.kind!=="구형";if(at(1.5,.08,2.2,i,0,.05,-.2,e),r){let p=new ye;p.absarc(0,0,1.45,Wt*.08,Wt*.92,!0),p.absarc(0,0,1.05,Wt*.92,Wt*.08,!1);let m=new $e(p,{depth:.38,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});m.rotateX(-Wt/2);let x=Be(m,s,0,.02,-.25,e);x.rotation.y=Wt,x.scale.set(1,1,1.25)}else for(let p of[-.85,.85])Be(new pi(.22,2.6,4,10),s,p,.2,0,e).rotation.x=Wt/2;let o=Xt(e,0,.13,.45);at(1.2,.5,.9,s,0,0,0,o);for(let p=0;p<5;p++)at(.14,.12,.5,"#2b2f36",-.4+p*.2,.5,0,o);let a=Xt(o,0,.5,-.75),c=new ye;c.moveTo(-.4,0),c.lineTo(.4,0),c.lineTo(.4,.3),c.lineTo(-.2,.75),c.lineTo(-.4,.75),c.closePath();let l=new $e(c,{depth:.9,bevelEnabled:!1});l.translate(0,0,-.45);let f=Be(l,i,0,0,0,a);f.rotation.y=Wt/2;let h=Be(new je(.12,.035,6,14,Wt*1.3),i,0,1.1,-.55,o);h.rotation.y=Wt/2,Vn(.035,.035,.45,i,0,.55,-.55,o,6),Be(new je(.18,.025,6,14,Wt),s,0,.5,.3,o).rotation.y=Wt/2;let d=De(.22,1.1,"#f2efe8",0,.2,1.15,e,"x",18),u=Xt(o,0,.5,.4);at(.16,.1,.1,"#26303f",0,.05,0,u);let g=De(.06,.07,"#26303f",.3,.06,0,u);if(!r||n.bag){let p=Be(new pi(.3,1.2,4,10),"#f2d23f",0,.1,-1.9,e);p.rotation.x=Wt/2,p.userData.fx=!1}let y=Xt(t);y.userData.fx=!0;for(let p=0;p<6;p++){let m=An(.2,Ne("#ffffff",.5),p%2?.6:-.6,.02,1.3+p*.1,y,6,4);m.scale.y=.2}return Wn(t,p=>{e.position.y=Math.sin(p*1.3)*.03,e.rotation.z=Math.sin(p*1.1)*.02,d.rotation.x=p*3,g.rotation.y=p*6}),t}function Av(n={}){let t=new N,e=Xe({color:n.color||"#2c3e8f",hair:n.hair??ne.hairDark,pants:n.pants,height:n.height,arms:!0});t.add(e);let[i,s]=e.userData.arms;s.rotation.z=1.1,s.rotation.x=-.3;let r=De(.012,1,"#333333",0,-.95,0,s);if(i.rotation.x=-.5,n.screen!==!1){let o=Xt(t,1.6,0,.6);o.rotation.y=-Wt/2+.5,at(1.8,1.05,.05,"#1f2d4d",0,1,0,o),at(1.7,.95,.02,Ne("#5fe0f5",.9),0,1.05,.03,o),Vn(.04,.04,1,"#9aa3b0",0,0,-.05,o,6)}return Wn(t,o=>{s.rotation.z=1+Math.sin(o*1.4)*.2,e.rotation.y=Math.sin(o*.4)*.25})}function Cv(n={}){let t=n.len||1.4,e=new N,i=Xt(e,0,t*.25,0),s=n.back||"#1d2f5a",r=[];for(let x=0;x<=24;x++){let _=x/24,E=.135*Math.pow(Math.sin(Math.min(1,_*1.15)*Wt*.5+(_>.87,0)),.7)*(_<.9?Math.pow(1-Math.max(0,_-.6)/.4,1.4):.12)+.004;r.push(new ht(E,_))}let o=new hs(r,20);o.rotateX(-Wt/2),o.scale(t,t,t),o.translate(0,0,t*.55);let a=o.attributes.position,c=[],l=new Qt(s),f=new Qt("#d8dee6");for(let x=0;x<a.count;x++){a.setX(x,a.getX(x)*.78);let _=Ad.smoothstep(a.getY(x),-.02*t,.03*t);c.push(...f.clone().lerp(l,_).toArray())}o.setAttribute("color",new te(c,3)),o.computeVertexNormals();let h=new gt(o,new Ie({vertexColors:!0,side:de}));i.add(h);let d=(x,_)=>{let E=new ye;E.moveTo(...x[0]),x.slice(1).forEach(M=>E.lineTo(...M));let w=new gt(new Hi(E),_v(_,{side:de}));return w.rotation.y=-Wt/2,w},u=Xt(i,0,0,-t*.5),g=d([[0,0],[-.05,.17],[-.13,.2],[-.05,0],[-.13,-.2],[-.05,-.17]].map(([x,_])=>[x*t,_*t]),s);u.add(g);let y=d([[0,0],[-.08,.13],[-.1,.12],[-.06,0]].map(([x,_])=>[x*t,_*t]),"#c9a23a");y.position.set(0,.11*t,-t*.08),i.add(y);let p=d([[0,0],[-.08,-.12],[-.1,-.11],[-.06,0]].map(([x,_])=>[x*t,_*t]),"#c9a23a");p.position.set(0,-.1*t,-t*.08),i.add(p);let m=d([[0,0],[.02,.07],[-.12,.02],[-.12,0]].map(([x,_])=>[x*t,_*t]),s);m.position.set(0,.12*t,t*.12),i.add(m);for(let x of[1,-1]){let _=d([[0,0],[-.1,.02],[-.12,-.01]].map(([E,w])=>[E*t,w*t]),s);_.rotation.set(0,-Wt/2+x*.35,0),_.position.set(x*.09*t,-.01*t,t*.2),i.add(_)}for(let x=0;x<7;x++)for(let _ of[1,-1])at(.012*t,.02*t,.02*t,"#f2c230",0,_*(.055-x*.006)*t-.01*t,-t*(.2+x*.035),i);return Wn(e,x=>{u.rotation.y=Math.sin(x*5)*.35,i.rotation.y=Math.sin(x*5)*.05}),e}function Pv(n={}){let t=n.L||122.3,e=n.W||15,i=new N,s=Xt(i),{hw:r,deck:o,Z:a}=xi(s,{L:t,W:e,T:4.8,D0:6.5,top:"#f6f7f9",bottom:"#a3282d",fs:.45,fine:.65,rake:7,raise:1.5,rs:.7,bwh:1.1});_p(s,t,r,o,a,n.num||"3009");let c=Xt(s,0,o(.82),a(.82));Be(new bt(1.1,1.4,1.4,10),"#c9ced6",0,.7,0,c),De(.12,3.5,"#9aa3ad",0,1,2,c,"z");let l=a(.38),f=a(.68);at(e-3,3,f-l,"#f6f7f9",0,6.5,(l+f)/2,s),at(e-4,3,(f-l)*.7,"#f6f7f9",0,9.5,f-(f-l)*.35,s);let h=12.5;at(e-4,3,9,"#f6f7f9",0,h,f-4.5,s);let d=at(e-4.1,1.2,.08,"#1d2a44",0,h+1.4,f+.04,s);for(let E of[1,-1])at(.08,1.1,8,"#1d2a44",E*((e-4)/2+.04),h+1.4,f-4.5,s),at(2.2,.12,2,"#e3e6ea",E*(e/2-.5),h,f-2,s);let u=f-6,g=Xt(s,0,h+3,u);Ae(g,new S(-1.5,0,1),new S(0,10,0),.35,"#f6f7f9"),Ae(g,new S(1.5,0,1),new S(0,10,0),.35,"#f6f7f9"),Ae(g,new S(0,0,-1.5),new S(0,10,0),.35,"#f6f7f9"),at(4,.2,.2,"#f6f7f9",0,7,0,g);let y=Xt(g,0,10.6,0);at(3.5,.2,.4,"#2b3550",0,0,0,y),An(.7,"#ffffff",0,12,0,g,12,8);let p=An(.2,Ne("#ff3b3b"),-1.6,7.3,0,g,8,6),m=An(.2,Ne("#3b7bff"),1.6,7.3,0,g,8,6);at(3.5,5,4.5,"#f6f7f9",0,9.5,l+3.5,s),at(3.55,1,4.55,"#1d2230",0,14.5,l+3.5,s);for(let E of[1,-1]){let w=Xt(s,E*(e/2-1.2),8.5,l+9);De(.4,6,"#ef7a32",-.4,.4,0,w,"z"),De(.4,6,"#ef7a32",.4,.4,0,w,"z"),at(.9,.3,5.6,"#f6f7f9",0,.4,0,w)}at(e-4,5,14,"#f6f7f9",0,6.5,a(.27),s),at(e-4.2,4.2,.1,"#c9ced6",0,6.5,a(.27)-7.05,s);let x=Xt(s,0,o(.1)+.05,a(.1));at(e-1,.1,22,"#5a6170",0,0,0,x);let _=new gt(new us(4,4.4,32),Ne("#f2c04b"));return _.rotation.x=-Wt/2,_.position.y=.12,x.add(_),qi(x,"H",3,0,.13,0,0,"#ffffff").rotation.x=-Wt/2,Wn(i,E=>{s.position.y=Math.sin(E*.6)*.15,s.rotation.z=Math.sin(E*.45)*.012,y.rotation.y=E*1.8;let w=Math.sin(E*6)>0;p.visible=w,m.visible=!w}),i}function Lv(n={}){let t=n.L||15,e=n.W||4.24,i=new N,s=Xt(i),{hw:r,deck:o,Z:a}=xi(s,{L:t,W:e,T:.9,D0:1.3,top:n.hull||"#ff7a1a",bottom:"#2b3550",fs:.45,fine:.7,rake:1.2,bwh:.6});for(let h of[1,-1]){let d=[];for(let u=0;u<=20;u++){let g=.03+u/20*.9;d.push(new S(h*(r(g)+.1),1,a(g)))}Be(new Ke(new Ge(d),30,.14,6),"#26303f",0,0,0,s)}let c=a(.55);at(e-1.2,1.9,4.5,"#f6f7f9",0,1.3,c,s),at(e-1.3,.7,.06,"#1d2a44",0,2.3,c+2.26,s).rotation.x=-.3;for(let h of[1,-1])at(.06,.6,3.6,"#1d2a44",h*((e-1.2)/2+.03),2.35,c,s);let l=Xt(s,0,3.2,c-1.5);for(let h of[1,-1])Ae(l,new S(h*(e/2-.7),0,0),new S(h*(e/2-1.1),1.4,0),.12,"#f6f7f9");at(e-2.1,.12,.12,"#f6f7f9",0,1.4,0,l);let f=An(.12,Ne("#3b7bff"),0,1.6,0,l,8,6);return De(.15,.25,"#26303f",.6,1.6,.1,l,"z"),An(.06,"#ffffff",-.7,1.7,0,l,6,4),Vn(.15,.18,.7,"#26303f",0,o(.08),a(.08),s,10),at(.6,.9,.06,"#c9ced6",e/2-.2,.3,a(.2),s),qi(s,"해양경찰",.4,-(r(.5)+.05),.75,a(.5),-Wt/2,"#ffffff"),qi(s,"해양경찰",.4,r(.5)+.05,.75,a(.5),Wt/2,"#ffffff"),Wn(i,h=>{s.position.y=Math.sin(h*1.3)*.06,s.rotation.z=Math.sin(h*1)*.03,f.visible=Math.sin(h*7)>0}),i}function Iv(n={}){let t=n.L||68,e=n.W||12.4,i=new N,s=Xt(i),r=n.band||"#1f4fb0",{hw:o,deck:a,Z:c}=xi(s,{L:t,W:e,T:4,D0:3.6,top:"#f6f7f9",bottom:"#a3282d",fs:.5,fine:.75,rake:4,raise:2.4,rs:.78,bwh:1});for(let g of[1,-1]){let y=[];for(let p=0;p<=30;p++){let m=.02+p/30*.95;y.push(new S(g*(o(m)+.03),a(m)-1.3,c(m)))}Be(new Ke(new Ge(y),40,.45,4),r,0,0,0,s),qi(s,n.name||"무궁화 25",1.3,g*(o(.8)+.06),a(.8)-.1,c(.8),g*Wt/2,"#1d2a44"),qi(s,"해양수산부",1,g*(o(.45)+.06),1.8,c(.45),g*Wt/2,r)}let l=c(.45),f=c(.74);for(let g=0;g<3;g++)at(e-2-g,2.6,f-l-g*2.5,"#f6f7f9",0,3.6+g*2.6,(l+f)/2+g*1.25,s);let h=3.6+3*2.6;at(e-4,2.5,6,"#f6f7f9",0,h,f-3,s),at(e-4.1,1,.06,"#1d2a44",0,h+1.2,f+.03,s);for(let g of[1,-1])at(.06,.9,5,"#1d2a44",g*((e-4)/2+.03),h+1.2,f-3,s);at(e-3,.5,6.6,r,0,h+2.5,f-3,s),Vn(.15,.2,6,"#f6f7f9",0,h+3,f-3.5,s,8),at(3,.15,.15,"#f6f7f9",0,h+7,f-3.5,s);let d=Xt(s,0,h+8.2,f-3.5);at(2.6,.18,.3,"#2b3550",0,0,0,d),at(2.2,4,3,"#f6f7f9",0,3.6+2.6,l+2,s),at(2.25,.8,3.05,"#1d2230",0,3.6+6.6,l+2,s);let u=Xt(s,e/2-1.5,3.6+2.6,c(.4));return De(.35,5.5,"#ef7a32",-.4,.35,0,u,"z"),De(.35,5.5,"#ef7a32",.4,.35,0,u,"z"),Wn(i,g=>{s.position.y=Math.sin(g*.8)*.1,s.rotation.z=Math.sin(g*.6)*.015,d.rotation.y=g*2}),i}function Dv(n={}){let t=n.L||80,e=n.W||24,i=new N,s=Xt(i),{Z:r}=xi(s,{L:t,W:e,T:3.5,D0:2.5,top:n.hull||"#3b4f9a",bottom:"#a3282d",deckC:"#6d7682",fs:.78,fine:1.1,rake:2,bwh:.8}),o=r(.92);at(e-4,3,7,"#f6f7f9",0,2.5,o-3.5,s),at(e-6,3,5,"#f6f7f9",0,5.5,o-2.5,s),at(e-6.1,1,.06,"#1d2a44",0,6.6,o+.03,s),Vn(.15,.2,5,"#f6f7f9",0,8.5,o-3,s,8);for(let a=0;a<3;a++){let c=Xt(s,-6+a*4,3.7,r(.42)),l=new ye;l.moveTo(0,-1.6),l.quadraticCurveTo(1.2,-1.6,1.8,0),l.lineTo(.4,50),l.lineTo(-.1,50),l.quadraticCurveTo(-.6,0,0,-1.6);let f=new $e(l,{depth:.5,bevelEnabled:!1});f.rotateX(-Wt/2),f.translate(0,0,25);let h=Be(f,"#f4f5f2",0,0,0,c);h.rotation.y=Wt;for(let d of[-20,0,18])at(1.6,1.2,.6,"#ef7a32",0,-1.2,d,c)}for(let[a,c]of[[7.5,26],[-7.5+0,0]])c&&(De(3,c,"#f4f5f2",a,2.5+3.4,r(.32),s,"z",20),De(3.05,.4,"#c9ced6",a,2.5+3.4,r(.32)-c/2,s,"z",20),at(5,1,1,"#ef7a32",a,2.5,r(.32)-8,s),at(5,1,1,"#ef7a32",a,2.5,r(.32)+8,s));return De(2.6,22,"#f4f5f2",7.5,2.5+2.6,r(.12),s,"z",18),ys(i,s,.1,.008)}function Hv(n={}){let t=new N,e=Xt(t,0,.6,0),i=Xe({color:n.color||"#1d2230",pants:n.color||"#1d2230",swim:2,arms:!0});i.rotation.x=Wt/2.15,i.position.set(0,0,-.85),e.add(i);let s=i.userData.up,[r,o]=i.userData.arms;r.rotation.x=o.rotation.x=.2,De(.11,.62,"#f2c04b",0,.45,-.2,s),An(.06,"#9aa3ad",0,.78,-.2,s,6,4),at(.42,.4,.18,n.bcd||"#2f6fb8",0,.28,.02,s),at(.2,.08,.06,"#1d2a44",0,.82,.15,s);for(let c of i.userData.legs){let l=at(.15,.03,.45,n.fin||"#f2c04b",0,-.55,.15,c)}let a=[];for(let c=0;c<5;c++){let l=An(.05,Ne("#ffffff",.7),0,0,0,t,8,6);l.userData.fx=!0,a.push(l)}return Wn(t,c=>{e.position.y=.6+Math.sin(c*.8)*.05,i.userData.legs.forEach((l,f)=>{l.rotation.x=Math.sin(c*3+f*Wt)*.35}),a.forEach((l,f)=>{let h=(c*.7+f/5)%1;l.position.set(.05,.85+h*1.4,.2),l.material.opacity=.8*(1-h)})})}function Uv(){let n=new N,t="#26303f",e=1.2,i=1.2,s=2.3;for(let[o,a]of[[-e/2,-i/2],[e/2,-i/2],[-e/2,i/2],[e/2,i/2]])at(.07,s,.07,t,o,0,a,n);for(let o of[-i/2,i/2])at(e,.07,.07,t,0,s-.07,o,n),at(e,.06,.06,t,0,.05,o,n);for(let o of[-e/2,e/2])at(.07,.07,i,t,o,s-.07,0,n);for(let o of[-e/2,e/2])at(.05,.05,i,"#c9ced6",o,.75,0,n);let r=Xt(n,0,1.4,-i/2+.1);De(.015,2.2,"#c9ced6",0,0,0,r,"x");for(let o of[1,-1])De(.22,.05,"#1d2230",o*.8,0,0,r,"x",20),De(.17,.04,"#e2484d",o*.86,0,0,r,"x",20);return at(.3,.45,1.2,"#1d2230",0,0,.1,n),at(.32,.08,1.2,"#2c3e8f",0,.45,.1,n),n}function Nv(n={}){let t=new N,e=n.h||60,i="#9aa3ad",s=7,r=1.6,o=12,a=[],c=h=>s+(r-s)*Math.min(1,h/(e*.85));for(let h=0;h<o;h++){let d=h*e*.85/o,u=(h+1)*e*.85/o,g=c(d),y=c(u);for(let[p,m]of[[1,1],[1,-1],[-1,-1],[-1,1]])Ae(t,new S(p*g,d,m*g),new S(p*y,u,m*y),.35,i);for(let p of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]]){let[m,x]=p;a.push(new S(m[0]*g,d,m[1]*g),new S(x[0]*y,u,x[1]*y),new S(x[0]*g,d,x[1]*g),new S(m[0]*y,u,m[1]*y))}}let l=e*.85;Ae(t,new S(-r,l,0),new S(0,e,0),.3,i),Ae(t,new S(r,l,0),new S(0,e,0),.3,i);let f=new fs(new ge().setFromPoints(a),new On({color:"#7f8a96"}));if(t.add(f),[[.55,9],[.68,8],[.8,7]].forEach(([h,d])=>{let u=e*h;Ae(t,new S(-d,u,0),new S(d,u,0),.5,i),Ae(t,new S(-d,u,0),new S(-c(u-3),u-3,0),.3,i),Ae(t,new S(d,u,0),new S(c(u-3),u-3,0),.3,i);for(let g of[1,-1]){let y=Xt(t,g*(d-.3),u,0);for(let p=0;p<8;p++)Be(new bt(.22,.22,.06,10),"#6b8fb8",0,-.25-p*.3,0,y);Vn(.04,.04,2.6,"#5a6170",0,-2.6,0,y,5)}}),n.wires!==!1){let h=[];[[.55,9],[.68,8],[.8,7]].forEach(([u,g])=>{for(let y of[1,-1])for(let p of[-1,1]){let m=e*u-2.7;for(let x=0;x<12;x++){let _=p*x*4,E=p*(x+1)*4;h.push(new S(y*(g-.3),m-Math.pow(x/12,2)*4,_),new S(y*(g-.3),m-Math.pow((x+1)/12,2)*4,E))}}});let d=new fs(new ge().setFromPoints(h),new On({color:"#1d2230"}));d.userData.fx=!0,t.add(d)}return t}function zv(n={}){let t=new N,e=n.color||"#f2c04b",i="#f4f5f2";at(1.8,.5,1.8,"#5a6170",0,0,0,t),De(.35,6,i,0,3.25,0,t),De(.5,.4,"#5a6170",0,6.4,0,t);let s=Xt(t,0,6.6,0),r=Xt(s);r.rotation.x=.6,De(.3,7,e,0,3.5,0,r);let o=Xt(r,0,-.6,0);at(1.2,1.2,1.4,"#3a4150",0,-1.2,0,o);let a=Xt(r,0,7,0);An(.45,"#5a6170",0,0,0,a,10,8);let c=Xt(a);c.rotation.x=2,De(.26,7,e,0,3.5,0,c);let l=Xt(c,0,7,0);An(.35,"#5a6170",0,0,0,l,10,8),De(.24,.6,"#5a6170",0,.4,0,l),at(.7,.35,.7,"#e2484d",0,.7,0,l);for(let[h,d]of[[s,r],[a,c]]);let f=Be(new Ke(new Ge([new S(.5,.5,0),new S(.5,4,0),new S(.5,6.6,0)]),8,.08,6),"#3a4150",0,0,0,t);return Wn(t,h=>{s.rotation.y=Math.sin(h*.2)*.3,r.rotation.x=.6+Math.sin(h*.3)*.1,c.rotation.x=2-Math.sin(h*.3)*.15})}function Fv(n={}){let t=new N,e=n.color||"#f2c04b",i=Xt(t,0,.55,0);at(.42,.2,1,e,0,-.1,0,i),at(.36,.08,.9,"#26303f",0,.1,0,i);for(let o of[.52,-.52])at(.3,.14,.06,"#26303f",0,-.06,o,i),at(.2,.06,.02,Ne("#5fe0f5"),0,-.03,o+(o>0?.035:-.035),i);at(.12,.12,.16,"#26303f",0,.16,.3,i);let s=De(.06,.06,"#5fe0f5",0,.26,.3,i),r=[];for(let[o,a,c]of[[-.24,.38,0],[.24,.38,Wt],[-.24,-.38,Wt],[.24,-.38,0]]){let l=Xt(i,o,-.12,a);at(.08,.3,.08,"#26303f",0,-.3,0,l);let f=Xt(l,0,-.3,0);at(.06,.3,.06,e,0,-.3,0,f),An(.04,"#1d2230",0,-.3,0,f,6,4),r.push({hip:l,kn:f,ph:c})}return Wn(t,o=>{r.forEach(a=>{let c=Math.sin(o*5+a.ph);a.hip.rotation.x=.5+c*.3,a.kn.rotation.x=-1+Math.max(0,c)*.4}),i.position.y=.52+Math.abs(Math.sin(o*5))*.015,s.rotation.y=o*6})}function Ov(){let n=new N,t=Xt(n),e=Xt(t,0,0,2.6),i=new ye;i.moveTo(-.55,-1.6),i.lineTo(.55,-1.6),i.quadraticCurveTo(.6,.6,0,1.7),i.quadraticCurveTo(-.6,.6,-.55,-1.6);let s=new $e(i,{depth:.55,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});s.rotateX(-Wt/2),Be(s,"#e2484d",0,-.25,0,e),at(.42,.2,1.1,"#1d2230",0,.36,-.4,e),at(.7,.05,.08,"#1d2230",0,.85,.5,e),Vn(.04,.04,.4,"#1d2230",0,.45,.5,e,6),at(.5,.1,.3,"#f4f5f2",0,.3,.95,e);let r=Xe({pose:"sit",color:"#2b3550",seat:.35,arms:!0});r.position.set(0,.2,-.5),r.userData.arms.forEach(f=>f.rotation.x=-1.1),e.add(r);let o=Xt(t,0,.15,-3.2),a=Be(new pi(.27,4.2,6,12),"#ffd23f",0,0,0,o);a.rotation.x=Wt/2;let c=Be(new ze(.27,.8,12),"#ffd23f",0,.25,2.6,o);c.rotation.x=-1.1;for(let f of[1,-1])Be(new pi(.12,3.2,4,8),"#ffd23f",f*.38,-.1,0,o).rotation.x=Wt/2;["#2f9e9a","#ff7fa8","#2f6fb8","#ef7a32"].forEach((f,h)=>{let d=Xe({pose:"sit",color:f,swim:1+h%2,seat:.25,arms:!0});d.position.set(0,.2,1.4-h*.95),d.userData.arms.forEach(u=>u.rotation.x=-.8),o.add(d),Vn(.025,.025,.25,"#1d2230",0,.25,1.7-h*.95,o,6)});let l=new di(new ge().setFromPoints([new S(0,.25,1),new S(0,.3,-.6)]),new On({color:"#ffffff"}));return t.add(l),Wn(n,f=>{e.rotation.z=Math.sin(f*2)*.05,o.rotation.z=Math.sin(f*2+1)*.08,o.position.y=.15+Math.sin(f*2.4)*.05}),n}function Bv(n={}){let t=new N,e=Xt(t),i=4,s=.7,r=l=>s/2*Math.pow(Math.max(0,Math.sin(l*Wt)),.7);e.add(ms({L:i,Bm:s,T:.18,deck:l=>.2+.06*Math.sin(l*Wt),hw:r,top:n.color||"#ef7a32",bottom:n.color||"#ef7a32",deckC:n.color||"#ef7a32",rake:.25,N:24}));let o=Be(new je(.26,.04,6,20),"#1d2230",0,.3,0,e);o.rotation.x=Wt/2,o.scale.y=1.6;let a=Xe({pose:"sit",color:"#2f6fb8",seat:.05,arms:!0});a.position.y=.02,e.add(a),a.userData.arms.forEach(l=>{l.rotation.x=-1});let c=Xt(e,0,.95,.38);De(.015,2.2,"#2b3550",0,0,0,c,"x");for(let l of[1,-1]){let f=at(.04,.4,.15,"#f2c04b",l*1.05,-.2,0,c);f.rotation.x=l*.6}return Wn(t,l=>{c.rotation.z=Math.sin(l*2)*.45,c.rotation.y=Math.sin(l*2)*.2,e.position.y=Math.sin(l*1.4)*.03,e.rotation.z=Math.sin(l*2)*.04}),t}var on="(다시 만듦 2026-12-12) ",fb={"ship.patrolBoat":{make:xv,desc:on+"고속 선형 · 높은 조타실 · 레이더 마스트 · 경광등 · 선수 기관총 · 선미 고속단정 · 해경 도색",variants:[{label:"기본",o:{}}]},"ship.cargo":{make:Ev,desc:on+"선수루 · 화물창 덮개 둘 · 데릭 크레인 둘 · 선미 거주구와 굴뚝",variants:[{label:"기본",o:{}}]},"ship.feed":{make:vv,desc:on+"둥근 끝 바지 · 사료 저장고 6개(지붕 안) · 관제실 · 크레인 · 가두리로 가는 사료관",variants:[{label:"사료관 포함",o:{}},{label:"바지선만",o:{pipes:!1}}],basis:"가정값: 30 × 10m. 해상 사료 바지선의 일반 구조(저장고 · 송풍기 · 관제실 · 사료관)를 따름. 아가비타 자료는 찾지 못함"},"equip.stereoCam":{make:Mv,desc:on+"가로대 양 끝 하우징 둘(돔 창) · 가운데 조명 · 틀 · 케이블 · 보는 범위",variants:[{label:"기본",o:{}},{label:"보는 범위 끄기",o:{view:!1}}],basis:"가정값: 두 렌즈 간격 0.5m(수중 스테레오 측정 카메라의 일반 구조)"},"equip.ptz":{make:bv,desc:on+"기둥 · 함 · 태양광판 · 팔 끝에서 좌우로 도는 돔 카메라 · 적외선 등",variants:[{label:"기본",o:{}}],basis:"가정값: 기둥 3m · 돔 지름 0.24m"},"equip.controlBuoy":{make:Tv,desc:on+"원반형 노란 부체 · 세 면 태양광판 탑 · 등명기 · 풍향풍속계 · 안테나 · X자 표지 · 계류 사슬",variants:[{label:"기본",o:{}}],basis:"가정값: 지름 2.4m · 탑 높이 2.9m(해양 관측 부이의 일반 구조)"},"equip.miniServer":{make:wv,desc:on+"24U 짧은 랙 · 유리문 · 서버 · 스위치 · 표시등",variants:[{label:"기본",o:{}}],basis:"가정값: 0.6 × 0.8 × 1.2m(19인치 24U 랙)"},"equip.collectorBot":{make:Sv,desc:on+"바퀴 넷 이동 로봇 · 라이다 · 카메라 기둥 · 짐칸의 자료 상자",variants:[{label:"기본",o:{}}],basis:"가정값: 0.8 × 1.0m"},"equip.koai":{make:Rv,desc:on+"빨간 몸체 · 고리 · 검은 전지함 · 앞 흰 롤러 · 검은 말굽형 부력 띠(신형) / 양옆 부력체와 노란 수거망(구형)",variants:[{label:"신형(말굽 띠)",o:{}},{label:"구형(수거망)",o:{kind:"구형"}}],basis:"길이 3.84m(코아이 제원). 모양은 코아이 One Ocean Week 2026 발표자료 사진"},"person.teacher":{make:Av,desc:on+"팔 있는 사람 · 지시봉을 든 팔 · 작은 발표 화면",variants:[{label:"화면 포함",o:{}},{label:"사람만",o:{screen:!1}}]},"nature.tuna":{make:Cv,desc:on+"방추형 몸통 · 낫 모양 꼬리 · 낫 모양 등 · 뒷지느러미 · 노란 토막지느러미 · 꼬리 움직임",variants:[{label:"1.4m",o:{}},{label:"2m(큰 개체)",o:{len:2}}],basis:"길이 1.4m(양식 참다랑어 크기, 가정값). 모양은 참다랑어 일반 형태"},"ship.patrol":{make:Pv,desc:on+"날카로운 함수 · 함포 · 높은 함교 · 레이더 마스트 · 굴뚝 · 고속단정 둘 · 격납고와 헬기갑판 · 해경 도색",variants:[{label:"기본",o:{}}]},"ship.rescue":{make:Lv,desc:on+"주황 선체 · 흰 조타실 · 롤바(경광등 · 탐조등) · 방현재 · 견인 기둥 · 사다리",variants:[{label:"기본",o:{}}]},"ship.guidance":{make:Iv,desc:on+"흰 선체 · 파란 띠 · 앞쪽 상부구조 · 마스트 · 고속단정 · 「무궁화」 글자",variants:[{label:"기본",o:{}}]},"ship.barge":{make:Dv,desc:on+"앞쪽 선교 · 넓은 평갑판 · 날개 세 장과 받침대 · 타워 마디 둘",variants:[{label:"기본",o:{}}]},"ship.research":{make:n=>jf({L:50,W:10,band:"#a77bc9",...n}),desc:on+"정밀 해양조사선 부품을 50 × 10m · 보라 띠로 씀",variants:[{label:"기본",o:{}}]},"ship.usv":{make:n=>th({L:8,W:2.6,hull:"#f2c04b",...n}),desc:on+"정밀 무인 조사선 부품을 노란 선체로 씀",variants:[{label:"기본",o:{}}]},"person.diver":{make:Hv,desc:on+"팔 있는 사람 · 공기통 · 부력조끼 · 마스크 · 오리발 · 발차기 · 물방울",variants:[{label:"기본",o:{}}]},"office.weight":{make:Uv,desc:on+"파워랙 · 안전봉 · 바벨과 원판 · 벤치",variants:[{label:"기본",o:{}}],basis:"가정값: 1.2 × 1.2 × 2.3m"},"fac.pylon":{make:Nv,desc:on+"격자 철골 네 다리 · 팔 세 단 · 애자 · 전선",variants:[{label:"전선 포함",o:{}},{label:"탑만",o:{wires:!1}}]},"equip.loadingArm":{make:zv,desc:on+"기둥 · 안쪽 팔 · 균형추 · 바깥 팔 · 회전 관절 · 연결구",variants:[{label:"기본",o:{}}]},"equip.rov":{make:n=>eh(n),desc:on+"정밀 ROV 부품(소형 관측급)을 씀",variants:[{label:"기본",o:{}}],basis:"길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)"},"equip.patrolRobot":{make:Fv,desc:on+"몸통 · 앞뒤 센서 · 엉덩이와 무릎이 있는 다리 넷 · 걸음",variants:[{label:"기본",o:{}}],basis:"가정값: 길이 1.1m · 높이 약 0.7m(산업용 네 다리 로봇 크기)"},"ship.banana":{make:Ov,desc:on+"수상오토바이(좌석 · 손잡이 · 운전자) · 줄 · 노란 바나나 튜브 · 탑승자 넷",variants:[{label:"기본",o:{}}]},"ship.kayak":{make:Bv,desc:on+"양 끝이 뾰족한 선체 · 조종석 · 실제 크기 사람 · 2.2m 양날 노",variants:[{label:"기본",o:{}}]}};var{put:jt,B:U,C:he,S:Fe,G:It,seeded:oh,addTick:hi,tex:_r,mat:En}=li,Lt=Math.PI,Pt=(n,t,e)=>new S(n,t,e);function ho(n){let t=[],e=[],i=0;for(let c of n){let l=c.index?c.toNonIndexed():c;l.attributes.normal||l.computeVertexNormals(),t.push(l.attributes.position.array),e.push(l.attributes.normal.array),i+=l.attributes.position.count}let s=new Float32Array(i*3),r=new Float32Array(i*3),o=0;for(let c=0;c<t.length;c++)s.set(t[c],o),r.set(e[c],o),o+=t[c].length;let a=new ge;return a.setAttribute("position",new Mn(s,3)),a.setAttribute("normal",new Mn(r,3)),a}function Ei(n,t,e){let i=new S().subVectors(t,n),s=new xe(e,i.length(),e);s.applyQuaternion(new Fn().setFromUnitVectors(Pt(0,1,0),i.clone().normalize()));let r=n.clone().add(t).multiplyScalar(.5);return s.translate(r.x,r.y,r.z),s}function ia(n,t,e,i,s,r=s*.6,o=1){let a=[],c=d=>1+(o-1)*d/e,l=(d,u)=>{let g=c(u),y=d===0||d===3?-1:1,p=d<2?-1:1;return Pt(y*n/2*g,u,p*t/2*g)};for(let d=0;d<4;d++)a.push(Ei(l(d,0),l(d,e),s));let f=Math.max(1,Math.round(e/i)),h=e/f;for(let d=0;d<=f;d++)for(let u=0;u<4;u++){let g=(u+1)%4,y=d*h;a.push(Ei(l(u,y),l(g,y),r)),d<f&&a.push(Ei(l(u,y),l(g,y+h),r))}return ho(a)}function Gv(n,t,e,i=16,s=6){let r=new Ke(n,i,1,s,!1),o=r.attributes.position,a=new S;for(let c=0;c<=i;c++){let l=n.getPointAt(c/i),f=t+(e-t)*c/i;for(let h=0;h<=s;h++){let d=c*(s+1)+h;a.fromBufferAttribute(o,d).sub(l).multiplyScalar(f).add(l),o.setXYZ(d,a.x,a.y,a.z)}}return r.computeVertexNormals(),r}function nh(n,t,e,i,s,r){let o=It(n,i,s,r);return jt(new bt(t,t,e,14),"#26282d",0,0,0,o).rotation.z=Lt/2,jt(new bt(t*.55,t*.55,e+.02,10),"#c9ced6",0,0,0,o).rotation.z=Lt/2,o}function ah(n,t,e,i,s,r,o,a=0,c="#ffffff",l="#1d2a44"){let f=_r((d,u,g)=>{d.fillStyle=c,d.fillRect(0,0,u,g),d.fillStyle=l,d.font=`900 ${g*.6}px "Noto Sans KR",sans-serif`,d.textAlign="center",d.textBaseline="middle",d.fillText(t,u/2,g/2+2)},Math.round(128*e/i),128),h=new gt(new Ee(e,i),new ee({map:f}));return h.position.set(s,r,o),h.rotation.y=a,n.add(h),h}var xp,kv=()=>xp||(xp=_r((n,t,e)=>{n.clearRect(0,0,t,e),n.fillStyle="#7fe08a",n.beginPath(),n.arc(t/2,e/2,t/2-4,0,Lt*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(t*.56,e*.12),n.lineTo(t*.3,e*.55),n.lineTo(t*.48,e*.55),n.lineTo(t*.42,e*.88),n.lineTo(t*.7,e*.42),n.lineTo(t*.52,e*.42),n.closePath(),n.fill()},128,128));function ih(n,t,e,i,s,r){let o=new gt(new Ee(t,t),new ee({map:kv(),transparent:!0,depthWrite:!1}));return o.position.set(e,i,s),o.rotation.y=r,n.add(o),o}function na(n,t,e,i,s,r,o=4,a=2,c=0){let l=It(n,i,s,r);l.rotation.x=c;let f=t/o,h=e/a;for(let d=0;d<o;d++)for(let u=0;u<a;u++)U(f*.94,.05,h*.92,"#2c4f8a",-t/2+f*(d+.5),0,-e/2+h*(u+.5),l);return l}var yr=n=>(n.userData.fx=!0,n),sh=["#e2484d","#2f6fb8","#2f9e9a","#f2c04b","#ef7a32","#7fae3b","#3b4f9a"];function rh(n,t,e,i,s,r){let o=It(n,i,s,r);U(t,2.59,2.44,e,0,0,0,o);for(let a of[-1,1])U(.12,2.6,2.46,"#2b3550",a*(t/2-.05),0,0,o);return o}var Ep={회색:["#b9c9d8","#8fa3b8"],주황:["#f08a5a","#d8643a"],노랑:["#f2c04b","#d9a03a"],하늘:["#9fb8d0","#7f9ab8"]};function Vv(n={}){let[t,e]=Ep[n.kind]||Ep.회색,i=.4,s=.055,r=new N,o=It(r),a=[];for(let x=0;x<=18;x++){let _=x/18;a.push(new ht(s*Math.pow(Math.sin(Lt*Math.pow(_,.78)),.8)+(_<.5?.006*(1-_*2):0),_*i))}let c=new hs(a,12);c.rotateX(Lt/2),c.translate(0,0,-i*.5),jt(c,t,0,0,0,o).scale.set(.5,1,1);let f=(x,_)=>new gt(new Hi(x),En(_,{side:de})),h=It(o,0,0,-i*.5+.012),d=new ye;d.moveTo(0,.012),d.lineTo(-.095,.07),d.quadraticCurveTo(-.06,0,-.095,-.07),d.lineTo(0,-.012),d.closePath();let u=f(d,e);u.rotation.y=-Lt/2,h.add(u);let g=new ye;g.moveTo(.05,0),g.lineTo(-.06,0),g.lineTo(-.03,.045),g.closePath();let y=f(g,e);y.rotation.y=-Lt/2,y.position.set(0,s*.85,0),o.add(y);let p=new ye;p.moveTo(0,0),p.lineTo(-.05,0),p.lineTo(-.04,-.03),p.closePath();let m=f(p,e);m.rotation.y=-Lt/2,m.position.set(0,-s*.8,-.08),o.add(m);for(let x of[-1,1]){let _=new ye;_.moveTo(0,0),_.lineTo(-.05,.012),_.lineTo(-.045,-.012),_.closePath();let E=f(_,e);E.rotation.set(Lt/2,-Lt/2+x*.5,0),E.position.set(x*.02,-.015,.07),o.add(E),Fe(.009,"#1d2230",x*.024,.014,.14,o,6,4),Fe(.013,"#f4f6f8",x*.022,.014,.138,o,6,4)}return n.jump?hi(r,x=>{let _=x*.55%2.6,E=_<1?Math.sin(_*Lt):-1;o.visible=E>0,o.position.set(0,E*.6,-.5+_*.45),o.rotation.x=-(.5-Math.min(_,1))*1.5,h.rotation.y=Math.sin(x*14)*.5}):hi(r,x=>{o.position.y=Math.sin(x*2)*.03,o.rotation.y=Math.sin(x*3)*.12,h.rotation.y=Math.sin(x*7)*.4}),r}function Wv(n={}){let t=new N,e=n.L||3,i="#f6f7f8",s="#c9ced6";U(e-.02,.1,.54,"#c9ced6",0,0,-.02,t),U(e,.76,.6,i,0,.1,0,t);for(let o=-e/2+.6;o<e/2-.1;o+=.6)U(.012,.7,.006,s,o,.13,.301,t);for(let o=-e/2+.3;o<e/2;o+=.6)U(.14,.015,.02,"#8d949c",o,.78,.31,t);U(e+.02,.04,.64,"#e4e1da",0,.86,.01,t);let r=-e/2+1.1;U(.62,.012,.4,"#8d949c",r,.897,.03,t),U(.56,.01,.34,"#5f666e",r,.905,.03,t),he(.018,.022,.28,"#c9ced6",r,.9,-.2,t,8),U(.025,.025,.2,"#c9ced6",r,1.16,-.11,t),U(.06,.015,.03,"#c9ced6",r+.08,.93,-.21,t),U(.26,.36,.3,"#2b3550",e/2-.45,.9,-.1,t),U(.1,.06,.04,Ne("#7fe08a"),e/2-.45,1.12,.055,t),U(.2,.05,.18,"#c9ced6",e/2-.45,.9,.1,t),U(e,.62,.02,"#dfe9f0",0,.9,-.3,t),n.wall!==!1&&U(e+.1,2.4,.06,"#eef1f4",0,0,-.34,t),U(e,.7,.35,i,0,1.52,-.135,t);for(let o=-e/2+.6;o<e/2-.1;o+=.6)U(.012,.66,.006,s,o,1.54,.041,t);for(let o=-e/2+.3;o<e/2;o+=.6)U(.02,.14,.02,"#8d949c",o,1.56,.05,t);return U(e-.1,.02,.05,Ne("#fff4d6"),0,1.5,0,t),t}function Mp(n={}){let t=new N,e=.6,i=2,s=1.2,r=_r(()=>{},96,320),o=r.userData.canvas,a=o.getContext("2d"),c=()=>{a.fillStyle="#141c2e",a.fillRect(0,0,96,320),a.strokeStyle="#3a4866",a.lineWidth=4,a.strokeRect(2,2,92,316);let u=10;for(;u<306;){let g=1+Math.floor(Math.random()*3),y=g*6.8;a.fillStyle=g===1?"#2c3a5e":g===2?"#26324f":"#33415f",a.fillRect(8,u,80,y-1.4);for(let p=0;p<3;p++)a.fillStyle=Math.random()<.55?"#5fe0f5":Math.random()<.5?"#7fe08a":"#2c3a5e",a.fillRect(12+p*6,u+2,3.5,3);u+=y}r.needsUpdate=!0};c();let l=En("#1d2740"),f=En("#2b3550"),h=new ee({map:r});jt(new xe(e,i-.06,s),[l,l,f,l,h,l],0,.06+(i-.06)/2,0,t),U(e-.02,.06,s-.04,"#11161f",0,0,0,t),U(e+.02,.04,s+.02,"#2b3550",0,i,0,t),U(e*.5,.04,s*.9,n.cap||ne.yellow,0,i+.04,0,t);for(let u of[-1,1])U(.02,.03,.03,"#9aa3ad",u*(e/2-.04),1,s/2+.015,t);if(n.no){let u=_r((y,p,m)=>{y.fillStyle="#fff",y.fillRect(0,0,p,m),y.fillStyle="#1d2740",y.font='900 62px "Noto Sans KR",sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText(String(n.no).padStart(2,"0"),64,52)},128,96),g=new gt(new Ee(.36,.27),new ee({map:u}));g.position.set(0,i-.25,s/2+.012),t.add(g)}let d=0;return hi(t,u=>{u-d>.6&&(d=u,c())})}function Xv(n={}){let t=new N,e=n.n||6,i=.6,s=1.2,r=s/2+.6,o=0;for(let[a,c]of[[-r,0],[r,Lt]]){for(let f=0;f<e;f++){let h=Mp({no:++o,cap:n.cap});h.position.set((f-(e-1)/2)*i,0,a),h.rotation.y=c,t.add(h)}let l=a+(a<0?-.2:.2);U(e*i+.2,.05,.4,n.tray||"#f2c04b",0,2.45,l,t);for(let f of[-1,1])U(.02,.45,.02,"#9aa3ad",f*(e*i/2),2.5,l,t)}for(let a=0;a<e;a++)U(i-.04,.012,s-.1,"#dfe5ec",(a-(e-1)/2)*i,0,0,t);for(let a of[-.35,.35]){let c=new gt(new xe(e*i,.02,.05),Ne("#53d6ff"));c.position.set(0,.02,a),t.add(c)}if(n.contain!==!1)for(let a of[-1,1])U(.04,2,s,En("#9fd0f0",{transparent:!0,opacity:.35}),a*(e*i/2+.02),0,0,t),U(.06,.06,s,"#9aa3ad",a*(e*i/2+.02),2,0,t);return t}function qv(n={}){let t=new N,e=n.L||1.4,i=.75,s=n.top||"#f4f5f6",r="#5a6170";U(e,.03,i,s,0,.69,0,t);for(let a of[-1,1]){let c=a*(e/2-.05);for(let l of[-1,1])U(.04,.66,.04,r,c,.03,l*(i/2-.06),t);U(.05,.03,i-.06,r,c,0,0,t),U(.04,.04,i-.12,r,c,.64,0,t)}U(e-.14,.32,.015,"#d5d9df",0,.34,-i/2+.07,t);let o=e/2-.3;U(.4,.54,.55,"#e4e7eb",o,.06,.05,t);for(let a=0;a<3;a++)U(.38,.005,.005,"#b8bec6",o,.24+a*.17,.326,t),U(.12,.015,.02,"#8d949c",o,.19+a*.17,.33,t);for(let[a,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])Fe(.025,"#26282d",o+a*.16,.03,.05+c*.22,t,6,4);return t}function Yv(n={}){let t=new N,e=n.color||ne.chair[0],i="#9aa3ad";U(.44,.035,.42,e,0,.44,.02,t);let s=U(.42,.28,.025,e,0,.52,-.19,t);s.rotation.x=-.12;for(let[r,o]of[[-.19,.2],[.19,.2],[-.19,-.17],[.19,-.17]])he(.011,.011,.44,i,r,0,o,t,6);for(let r of[-1,1]){let o=he(.011,.011,.38,i,r*.19,.44,-.19,t,6);o.rotation.x=-.12,U(.012,.012,.38,i,r*.19,.16,.015,t)}return t}function vp(n,t,e,i,s){let r=It(n,t,0,e,i),o="#2b2f36";for(let c=0;c<5;c++){let l=c/5*Lt*2,f=U(.3,.03,.04,o,Math.cos(l)*.15,.05,Math.sin(l)*.15,r);f.rotation.y=-l,Fe(.025,o,Math.cos(l)*.29,.025,Math.sin(l)*.29,r,6,4)}he(.025,.03,.34,"#8d949c",0,.06,0,r,8),U(.48,.08,.46,s,0,.4,.02,r);let a=U(.44,.5,.06,s,0,.5,-.22,r);a.rotation.x=-.1;for(let c of[-1,1])U(.03,.18,.03,o,c*.25,.48,.02,r),U(.06,.03,.26,o,c*.25,.66,.02,r);return r}function Zv(n={}){let t=new N,e=n.L||3.6,i=1.2,s=ne.wood,r="#4a5160";U(e,.045,i,s,0,.7,0,t);for(let c of[-1,1]){let l=c*(e/2-.4);U(.06,.66,i-.4,r,l,.04,0,t),U(.1,.04,i-.2,r,l,0,0,t)}U(e-.9,.05,.06,r,0,.6,0,t),U(.3,.01,.12,"#2b2f36",0,.745,0,t);let o=Math.max(1,Math.floor((e-.4)/.9)),a=(e-.4)/o;for(let c=0;c<o;c++){let l=-e/2+.2+a*(c+.5);vp(t,l,-i/2-.42,0,"#2c3e8f"),vp(t,l,i/2+.42,Lt,"#2c3e8f")}return t}function Jv(n={}){let t=new N,e=n.color||"#3fb4cf",i="#4a5160";he(.6,.6,.04,ne.wood,0,.68,0,t,24),he(.06,.06,.66,i,0,.02,0,t,10),he(.28,.32,.03,i,0,0,0,t,16);for(let s=0;s<3;s++){let r=s/3*Lt*2+Lt/6,o=1.15,a=It(t,Math.cos(r)*o,0,Math.sin(r)*o,0);a.rotation.y=-r-Lt/2,he(.3,.27,.3,"#2b3550",0,0,0,a,14),he(.34,.34,.12,e,0,.3,0,a,16);let c=new gt(new bt(.36,.36,.42,18,1,!0,Lt*.2,Lt*1.6),En(e,{side:de}));c.position.y=.51,a.add(c);let l=It(a,0,.72,0);l.rotation.y=-2.2;let f=new gt(new je(.36,.035,6,18,Lt*1.6),En(e));f.rotation.x=Lt/2,l.add(f)}return t}function $v(n={}){let t=new N,e=It(t),i=ne.skin;Fe(.105,i,0,.2,0,e,10,8).scale.set(1,1.15,1.05),Fe(.11,n.hair||ne.hairDark,0,.24,-.02,e,10,6).scale.set(1,.8,1),he(.045,.05,.1,i,0,.02,0,e,8),U(.42,.28,.2,i,0,-.26,0,e),U(.43,.1,.21,n.color||"#2f6fb8",0,-.3,0,e);let s=[-1,1].map(l=>{let f=It(e,l*.22,-.01,0);return U(.085,.32,.085,i,0,-.32,0,f),Fe(.05,i,0,-.34,0,f,6,5),f}),r=l=>new ee({color:"#ffffff",transparent:!0,opacity:l,depthWrite:!1,side:de}),o=[0,1,2].map(()=>{let l=yr(new gt(new us(.3,.36,24),r(.6)));return l.rotation.x=-Lt/2,l.position.y=.01,t.add(l),l}),a=yr(new gt(new wi(.32,20),r(.35)));a.rotation.x=-Lt/2,a.position.y=.008,t.add(a);let c=[];for(let l=0;l<14;l++){let f=yr(Fe(.018,r(.85),0,0,0,t,5,4));f.userData.a=l/14*Lt*2,f.userData.side=l%2?1:-1,c.push(f)}return hi(t,l=>{e.position.y=Math.sin(l*3)*.03,e.rotation.y=Math.sin(l*.7)*.3,s.forEach((f,h)=>{let d=l*4+h*Lt,u=(Math.sin(d)+1)/2;f.rotation.z=(h?-1:1)*-(.3+u*2.2),f.rotation.x=-.3}),o.forEach((f,h)=>{let d=(l*.7+h/3)%1;f.scale.setScalar(1+d*2.4),f.material.opacity=.6*(1-d)}),c.forEach(f=>{let h=f.userData.side,d=(l*4+(h>0?Lt:0))/(Lt*2)%1,u=(d+.25)%1,g=h*.55;f.position.set(g*.8+Math.cos(f.userData.a)*u*.35,.05+Math.sin(u*Lt)*.45,Math.sin(f.userData.a)*u*.35),f.visible=u<.9})})}function Kv(n={}){let t=new N,e=.9,i=n.color||"#b0604a",s="#c97a62",r=new gt(new wi(.14,16),new ee({color:"#3d2f22"}));r.rotation.x=-Lt/2,r.position.y=.005,t.add(r);let o=It(t,0,0,0,0,e);Fe(.075,i,0,.12,-.03,o,12,10).scale.set(1,1.35,1.1),Fe(.055,i,0,.02,.02,o,10,8);for(let l of[-1,1])Fe(.018,"#f4e6c8",l*.035,.05,.055,o,6,5),Fe(.009,"#1d2230",l*.037,.052,.07,o,5,4);let c=[];for(let l=0;l<8;l++){let f=l/8*Lt*2+.2,h=(g,y,p=0)=>Pt(Math.cos(f+p)*g,y,Math.sin(f+p)*g),d=It(o),u=new Ge([h(.03,0),h(.08,-.06,.05),h(.14,-.13,.15),h(.19,-.16,.32),h(.2,-.14,.55),h(.17,-.13,.7)]);jt(Gv(u,.02,.004,18,6),s,0,0,0,d),c.push(d)}return hi(t,l=>{let f=l*.25%1,h=f<.6?Math.sin(f/.6*Lt):0;o.position.y=(-.25+h*.42)*e,o.visible=h>.05,o.rotation.y=l*.5,c.forEach((d,u)=>{d.rotation.y=Math.sin(l*2+u)*.08,d.rotation.x=Math.sin(l*1.6+u*.7)*.05})})}function Qv(n={}){let t=new N,e=n.color||"#d9534a",i="#8a2f22",s=It(t,0,.07,0);Fe(.1,e,0,0,0,s,12,8).scale.set(1.25,.42,.85),Fe(.07,e,0,.01,.04,s,10,6).scale.set(1.5,.4,.8);for(let c of[-1,1])he(.007,.007,.04,i,c*.03,.02,.075,s,5),Fe(.012,"#1d2230",c*.03,.065,.075,s,6,4);let o=[],a=[];for(let c of[-1,1]){Ae(s,Pt(c*.09,0,.05),Pt(c*.14,.01,.11),.028,e);let l=It(s,c*.14,.015,.13);Fe(.034,e,0,0,0,l,8,6).scale.set(.9,.75,1.3);let h=U(.016,.014,.06,i,c*-.012,.006,.045,l),d=It(l,c*.012,-.004,.025);U(.016,.014,.055,i,0,-.007,.028,d),o.push(d);for(let u=0;u<4;u++){let g=.03-u*.04,y=It(s,c*.1,-.005,g);Ae(y,Pt(0,0,0),Pt(c*.08,.045,-.012),.018,e),Ae(y,Pt(c*.08,.045,-.012),Pt(c*.135,-.065,-.025),.014,i),a.push(y)}}return hi(t,c=>{s.position.x=Math.sin(c*.7)*.25,s.position.y=.07+Math.abs(Math.sin(c*9))*.006,a.forEach((l,f)=>{l.rotation.z=Math.sin(c*9+f*1.3)*.18}),o.forEach((l,f)=>{l.rotation.y=(f?-1:1)*(.1+(Math.sin(c*2.2)+1)*.18)})})}function Uc(n,t,e,i,s,r,o="#f6f7f9",a="#26375e"){U(t,e,i,o,0,s,r,n),U(t-.1,e*.32,.04,a,0,s+e*.55,r+i/2+.01,n);for(let c of[-1,1])U(.04,e*.3,i*.75,a,c*(t/2+.01),s+e*.56,r,n);U(t+.2,.08,i+.3,"#e3e6ea",0,s+e,r,n)}function bp(n,t,e,i,s,r=.2){for(let o of s)for(let a of[-1,1]){let c=jt(new je(r,r*.38,6,12),"#26303f",a*(t(o)+r*.35),e(o)-r*1.6,i(o),n);c.rotation.y=Lt/2}}function jv(n={}){let i=new N,s=It(i),r=n.hull||"#2f6fb8",{hw:o,deck:a,Z:c}=xi(s,{L:10,W:3,T:.6,D0:.95,top:r,bottom:"#a3282d",deckC:"#9aa3ad",fs:.45,fine:.75,raise:.2,rs:.78,rake:.8,bwh:.45,inn:"#e9edf2"}),l=c(.25),f=c(.5),h=a(.38);Uc(s,2,1.55,f-l,h,(l+f)/2);let d=(l+f)/2-.3;he(.04,.05,1.3,"#f6f7f9",0,h+1.63,d,s,6);let u=It(s,0,h+2.6,d);U(.7,.06,.14,"#2b3550",0,0,0,u),Fe(.06,Ne("#ffffff"),0,h+2.95,d,s,6,4),U(.5,.03,.03,"#f6f7f9",0,h+2.4,d,s),U(.9,.16,.9,"#e3e6ea",0,a(.7),c(.7),s),U(.6,.5,.6,"#ef7a32",.5,a(.15),c(.13),s),bp(s,o,a,c,[.3,.55],.16);let g=jt(new je(.2,.05,6,12),"#ef7a32",2/2+.03,h+.9,l+.4,s);return g.rotation.y=Lt/2,hi(i,y=>{u.rotation.y=y*2.5}),ys(i,s,.05,.02)}function tM(n={}){let t=n.big!==!1,e=n.L||(t?40:20),i=n.W||(t?11:6),s=e/40,r=new N,o=It(r),a="#2f6fb8",c="#5fc25a",l=i*.27,f=2.6*Math.max(.7,s);for(let E of[-1,1]){let w=It(o,E*(i/2-l/2));xi(w,{L:e,W:l,T:1.5*s,D0:f,top:a,bottom:"#a3282d",fs:.55,fine:.9,rake:1.5*s,bw:!1})}U(i,.9*s,e*.84,a,0,f-.9*s,-e*.03,o),U(i,.15,e*.86,"#dfe3e8",0,f,-e*.03,o);let h=f+.15,d=e*.62,u=-e*.04,g=i-1,y=2.6*Math.max(.75,s);U(g,y,d,"#f6f7f9",0,h,u,o);for(let E of[-1,1])U(.05,y*.42,d*.92,"#26375e",E*(g/2+.02),h+y*.45,u,o),U(.05,y*.14,d,c,E*(g/2+.02),h+y*.16,u,o);let p=U(g-.3,y*.4,.06,"#26375e",0,h+y*.46,u+d/2+.02,o);p.rotation.x=-.15;let m=h+y,x=d;if(t){let E=i-2.6,w=2.3,M=e*.34,C=u+e*.08;U(E,w,M,"#f6f7f9",0,m,C,o);for(let L of[-1,1])U(.05,w*.42,M*.85,"#26375e",L*(E/2+.02),m+w*.45,C,o),ih(o,1.6,L*(E/2+.04),m+w*.5,C-M*.3,L*Lt/2);U(E-.2,w*.45,.06,"#26375e",0,m+w*.45,C+M/2+.02,o),m+=w,x=M,na(o,E-.4,M-.6,0,m+.05,C,5,3),he(.08,.1,3,"#f6f7f9",0,m,C-M/2+1,o,6),Fe(.12,Ne("#ffffff"),0,m+3.1,C-M/2+1,o,6,4),na(o,g-.4,d-M-1.2,0,h+y+.05,u-d/2+(d-M-1.2)/2+.4,4,3)}else{na(o,g-.3,d-.4,0,m+.05,u,4,3);for(let E of[-1,1])ih(o,1.1,E*(g/2+.04),h+y*.72,u-d*.3,E*Lt/2)}let _=-e/2+2.4*s;U(3*s+.6,.9,2.2*s+.4,"#3a4660",0,f+.15,_,o);for(let E of[.3,.55])U(3*s+.62,.07,2.2*s+.42,Ne("#7fe08a"),0,f+.15+E,_,o);U(.5,.5,.4,"#f2c04b",i/2-.8,f+.15,_,o);for(let E of[-1,1])U(.06,.9,e*.8,"#f6f7f9",E*(i/2-.1),f+.15,-e*.03,o);return ys(r,o,.08,.01)}function eM(n={}){let i=new N,s=It(i),r="#2f6fb8",o=oh(11),{hw:a,deck:c,Z:l}=xi(s,{L:47,W:9.34,T:3.6,D0:2.8,top:r,bottom:"#a3282d",deckC:"#7d8590",fs:.5,fine:.8,raise:2.2,rs:.74,rake:3.5,bwh:1.1,inn:"#e9edf2"}),f=l(.56),h=l(.8),d=c(.6);U(9.34-2.4,2.6,h-f,"#f6f7f9",0,d,(f+h)/2,s),U(9.34-3.4,2.4,(h-f)*.75,"#f6f7f9",0,d+2.6,(f+h)/2+1,s),Uc(s,9.34-4,2.2,5,d+5,h-3.5);let u=d+7.3,g=h-5,y=It(s,0,u,g);Ae(y,Pt(-1.2,0,.8),Pt(0,7,0),.22,"#f6f7f9"),Ae(y,Pt(1.2,0,.8),Pt(0,7,0),.22,"#f6f7f9"),Ae(y,Pt(0,0,-1.2),Pt(0,7,0),.22,"#f6f7f9"),he(.55,.5,.9,"#f6f7f9",0,5.2,0,y,10);let p=It(y,0,7.2,0);U(2.6,.14,.3,"#2b3550",0,0,0,p),Fe(.12,Ne("#ffffff"),0,7.6,0,y,6,4);let m=l(.5),x=c(.5);he(.28,.34,13,"#f6f7f9",0,x,m,s,10);let _=Pt(0,x+2,m),E=Pt(-(9.34/2+1.5),x+15,m-4);Ae(s,_,E,.38,"#f6f7f9"),Ae(s,Pt(0,x+12.5,m),E.clone().add(Pt(0,.6,0)),.08,"#3a4150");let w=It(s,E.x,E.y-.5,E.z),M=jt(new bt(.95,.95,.55,16),"#ef7a32",0,0,0,w);M.rotation.x=Lt/2,U(.25,.9,.7,"#3a4150",0,.5,0,w);let C=(l(.12)+l(.44))/2,L=l(.44)-l(.12);for(let Q=0;Q<14;Q++){let yt=2+o()*2.5,Tt=2+o()*3,Et=.7+o()*1.1;U(yt,Et,Tt,o()<.5?"#2f5a46":"#35664f",(o()-.5)*(9.34-3.5-yt*.5),c(.3)-.1+o()*.4,C+(o()-.5)*(L-Tt),s)}for(let Q=0;Q<24;Q++)Fe(.18,"#f2c04b",(o()-.5)*(9.34-4),c(.3)+1.6+o()*.4,C+(o()-.5)*L,s,6,4);let v=new Ge([Pt(-(9.34/2+9),-.3,m-6),Pt(-(9.34/2+4),4,m-5),Pt(E.x-.2,E.y+.5,E.z),Pt(-4,x+9,m-6.5),Pt(-1.5,c(.3)+2.2,m-7)]),T=yr(jt(new Ke(v,60,.28,6),"#2f5a46",0,0,0,s)),H=[];for(let Q=0;Q<9;Q++)H.push(yr(Fe(.24,"#f2c04b",0,0,0,s,6,5)));if(n.net!==!1){let Q=Pt(-22.67,.05,m-6),yt=9,Tt=yr(jt(new je(yt,.07,4,48),Ne("#f2d23f"),Q.x,Q.y,Q.z,s));Tt.rotation.x=Lt/2;for(let Et=0;Et<26;Et++){let Ot=Et/26*Lt*2;yr(Fe(.28,"#ef7a32",Q.x+Math.cos(Ot)*yt,.1,Q.z+Math.sin(Ot)*yt,s,6,5))}}let W=It(s,0,c(.05)+.3,l(.02));W.rotation.x=.14,xi(W,{L:8,W:3.2,T:.8,D0:1.4,top:"#ef7a32",bottom:"#2b3550",fs:.45,fine:.7,rake:1,bw:!1}),Uc(W,1.8,1.3,1.6,1.4,.5,"#ffffff");let q=It(s,0,c(.47)+1.3,l(.47));jt(new bt(.9,.9,9.34-4.5,14),"#3a4660",0,0,0,q).rotation.z=Lt/2;for(let Q of[-1,1])jt(new bt(1.3,1.3,.15,16),"#ef7a32",Q*(9.34-4.5)/2,0,0,q).rotation.z=Lt/2;let R=It(s,-(9.34/2-1.8),c(.53),l(.53)),I="#ef7a32",G="#3a4150";he(.75,.9,.8,G,0,0,0,R,14),U(2.2,.12,2.2,En("#e2484d",{transparent:!0,opacity:.55}),0,.02,0,R);let B=It(R,0,.8,0);he(.55,.55,.6,I,0,0,0,B,12);let J=It(B,0,.6,0);U(.5,3.4,.5,I,0,0,0,J),Fe(.38,G,0,3.4,0,J,8,6);let O=It(J,0,3.4,0);U(.4,3,.4,I,0,0,0,O);let V=It(O,0,3,0);Fe(.28,G,0,0,0,V,8,6),U(.9,.22,.5,G,0,-.2,0,V);let et=It(V,-.35,-.3,0),dt=It(V,.35,-.3,0);U(.14,.7,.3,G,0,-.35,0,et),U(.14,.7,.3,G,0,-.35,0,dt);let Z=new S;return hi(i,Q=>{p.rotation.y=Q*2,q.rotation.x=Q*.5,M.rotation.y=0,M.rotation.z=-Q*1.2,H.forEach((Et,Ot)=>{v.getPointAt((Q*.045+Ot/9)%1,Z),Et.position.copy(Z)});let yt=(Math.sin(Q*.55)+1)/2;B.rotation.y=-.55-yt*1.15,J.rotation.z=.55+yt*.35,O.rotation.z=1.25-yt*.45,V.rotation.z=-.4;let Tt=.25+.2*Math.max(0,Math.sin(Q*1.1));et.position.x=-Tt,dt.position.x=Tt}),ys(i,s,.1,.012)}function nM(n={}){let i=new N,s=It(i),r="#2f6fb8",{hw:o,deck:a,Z:c}=xi(s,{L:14.4,W:4.2,T:1.1,D0:1.4,top:r,bottom:"#a3282d",deckC:"#9aa3ad",fs:.42,fine:.7,raise:.45,rs:.8,rake:1.2,bwh:.6,inn:"#e9edf2"}),l=c(.2),f=c(.42),h=a(.3);Uc(s,4.2-1.2,2,f-l,h,(l+f)/2);for(let x of[-1,1])U(.04,.5,f-l,"#f6f7f9",x*((4.2-1.2)/2+.1),h+2.08,(l+f)/2,s);let d=It(s,.6,h+2.08,f-.3);he(.06,.06,.3,"#2b3550",0,0,0,d,6),Fe(.12,"#f6f7f9",0,.38,0,d,8,6),Fe(.06,"#1d2230",0,.34,.08,d,6,4);let u=c(.7);he(.08,.1,6,"#f6f7f9",0,a(.7),u,s,8),U(1.6,.06,.06,"#f6f7f9",0,a(.7)+4.8,u,s);let g=It(s,0,a(.7)+1.2,u);g.rotation.x=-.9,U(.08,.08,4.2,"#f6f7f9",0,0,-2.1,g);let y=new gt(new Ee(.7,.45),En("#e2484d",{side:de}));y.position.set(0,a(.7)+5.6,u-.35),y.rotation.y=Lt/2,s.add(y),he(.03,.03,.8,"#f6f7f9",0,a(.7)+5.2,u,s,5),U(1.4,.25,1.4,"#e3e6ea",0,a(.55),c(.55),s);let p=It(s,4.2/2-.7,a(.62),c(.62));U(.4,.6,.4,"#3a4150",0,0,0,p);let m=jt(new bt(.28,.28,.3,12),"#f2c04b",0,.85,0,p);m.rotation.z=Lt/2;for(let x=0;x<4;x++)U(.7,.32,.5,x%2?"#5aa7d9":"#ef7a32",-.8+x%2*.8,a(.12)+Math.floor(x/2)*.32,c(.12),s);return U(.9,.5,.9,"#ef7a32",-.6,a(.6),c(.6),s),bp(s,o,a,c,[.25,.5,.7],.2),hi(i,x=>{d.rotation.y=Math.sin(x*.5)*.8,m.rotation.x=x*3,y.rotation.x=Math.sin(x*5)*.1}),ys(i,s,.06,.02)}function iM(n={}){let i=new N,s=It(i),r="#2f9e4a",{hw:o,deck:a,Z:c}=xi(s,{L:12,W:4,T:.8,D0:1.3,top:"#f8f9fb",bottom:"#2b3550",deckC:"#c9a77a",fs:.42,fine:.62,rake:2.4,bw:!1});for(let y of[-1,1]){let p=[];for(let m=0;m<=24;m++){let x=.02+m/24*.93;p.push(Pt(y*(o(x)+.02),a(x)-.45,c(x)))}jt(new Ke(new Ge(p),30,.09,4),r,0,0,0,s),ih(s,.55,y*(o(.3)+.04),a(.3)-.5,c(.3),y*Lt/2)}let l=c(.48),f=4.6,h=4-1.1,d=a(.48);U(h,1,f,"#f8f9fb",0,d,l,s);for(let y of[-1,1])U(.04,.42,f*.85,"#1d2a44",y*(h/2+.01),d+.45,l,s);let u=U(h-.2,.9,.05,"#1d2a44",0,d+.8,l+f/2+.25,s);u.rotation.x=-.9;let g=d+2.1;for(let y of[-1,1])for(let p of[-1.6,.6])he(.04,.04,1.1,"#dfe3ea",y*(h/2-.15),d+1,l+p,s,6);U(h+.2,.1,3.6,"#f8f9fb",0,g,l-.4,s),na(s,h-.1,3.2,0,g+.1,l-.4,3,2),U(.9,.5,.8,"#2b3550",0,a(.1),c(.1),s);for(let y of[.15,.3])U(.92,.05,.82,Ne("#7fe08a"),0,a(.1)+y,c(.1),s);U(4-.5,.08,.9,"#c9a77a",0,.35,-12/2-.35,s);for(let y of[-1,1]){let p=[];for(let m=0;m<=12;m++){let x=.55+m/12*.4;p.push(Pt(y*(o(x)-.1),a(x)+.45,c(x)))}jt(new Ke(new Ge(p),16,.025,4),"#dfe3ea",0,0,0,s)}return ys(i,s,.05,.015)}function sM(n={}){let i=new N,s="#f2c04b",r="#e2484d",o=14,a=It(i,0,o,0),{deck:c,Z:l}=xi(a,{L:148,W:56,T:6,D0:10.5,top:s,bottom:"#2b3550",deckC:"#8a9096",fs:.8,fine:.5,rake:2,bw:!1}),f=56/2-7,h=[l(.17),l(.74)],d=140,u=-o-42,g=ia(8,8,d,7,.9,.45);for(let R of h)for(let I of[-1,1]){let G=jt(g,"#d0d4da",I*f,u,R,a);G.castShadow=!1,U(12,5,12,"#c9ced6",I*f,u-5,R,a),U(13,16,13,"#e9eef4",I*f,c(.5),R,a),U(13.2,1.2,13.2,s,I*f,c(.5)+15,R,a)}let y=l(.84),p=c(.85);for(let R=0;R<4;R++)U(40-R*3,3.2,14-R,"#f6f7f9",0,p+R*3.2,y+R*.5,a);U(30,1.6,.2,"#26375e",0,p+3*3.2+1.2,y+7.5+.1,a);for(let R of[-1,1])U(.2,1.2,10,"#26375e",R*(31/2+.1),p+3*3.2+1.4,y+1.5,a);let m=It(a,0,p+13.2+3,y+6);for(let[R,I]of[[-8,-6],[8,-6],[-8,6],[8,6]])Ae(m,Pt(R*.7,-3,I*.6-4),Pt(R,0,I),.5,"#c9ced6");jt(new bt(13,13,.5,8),"#4a5160",0,0,0,m).rotation.y=Lt/8;let x=new gt(new us(5,5.8,32),Ne("#f2c04b"));x.rotation.x=-Lt/2,x.position.y=.27,m.add(x),qi(m,"H",5,0,.28,0,0,"#ffffff").rotation.x=-Lt/2;let _=f,E=h[0],w=It(a,_,c(.2),E);jt(new bt(9,10,8,24),r,0,4,0,w);let M=It(w,0,8,0);U(16,9,12,r,0,0,-12,M),U(4,3,4,"#26375e",7,4,6,M),Ae(M,Pt(-5,9,-16),Pt(0,26,-9),1,r),Ae(M,Pt(5,9,-16),Pt(0,26,-9),1,r);let C=It(M,0,3,7),L=ia(6,4,130,6,.6,.3,.45),v=jt(L,r,0,0,0,C);v.castShadow=!1,C.rotation.x=.38;let T=new S,H=It(a);U(2.2,2.6,2.2,"#f2c04b",0,-1.3,0,H);let W=jt(new bt(.15,.15,1,5),"#3a4150",0,0,0,a);for(let R=0;R<3;R++){let I=It(a,-18+R*9,c(.33),l(.33));he(3.6,4,28,"#f4f5f2",0,0,0,I,18),he(4.1,4.1,.6,"#9aa3ad",0,0,0,I,18)}for(let R=0;R<2;R++){let I=It(a,-16+R*11,c(.6),l(.6));U(8,8,18,"#f4f5f2",0,1,0,I),Fe(2.6,"#dfe3ea",0,5,10,I,12,8).scale.set(1,1,1.4),U(6,1,6,s,0,0,-4,I)}let q=It(a,8,c(.4)+2,l(.4));for(let R=0;R<3;R++){let I=It(q,0,R*5,0),G=new xe(1,1,1,1,1,20),B=G.attributes.position;for(let J=0;J<B.count;J++){let O=B.getZ(J)+.5,V=O<.08?5:5.8-O*5,et=O<.08?5:Math.max(.5,3.2-O*3.2);B.setXYZ(J,B.getX(J)*V,B.getY(J)*et,O*110-55)}G.computeVertexNormals(),jt(G,"#f8f8f6",0,0,0,I)}for(let R of[-40,0,40])for(let I of[-1,1])U(.8,15,1.5,"#3a4150",I*4,-2,R,q);return hi(i,R=>{M.rotation.y=Math.sin(R*.1)*.5,a.updateMatrixWorld(!0),v.localToWorld(T.set(0,130,0)),a.worldToLocal(T);let I=c(.3)+30+Math.sin(R*.3)*6;H.position.set(T.x,I,T.z);let G=T.y-I;W.scale.y=Math.max(.1,G),W.position.set(T.x,I+G/2,T.z)}),i}function Tp(n,t,e="#3a4150"){let i=It(n);for(let[s,r]of t)jt(new bt(.06,.06,1,5),e,s,0,r,i).geometry.translate(0,-.5,0);return i}function rM(n={}){let t=new N,e=It(t),i=n.color||"#2f5fb3",s="#e9eef4",r="#f2c04b",o=30.48/2,a=9,c=56,l=-o-26,f=o+2,h=o+69.5+6;for(let v of[-1,1])for(let T of[-1,1]){U(2.4,c-2,2.4,i,v*a,2,T*o,e),U(3.2,2,8,"#3a4150",v*a,0,T*o,e);for(let H of[-2.6,0,2.6])jt(new bt(.55,.55,1,10),"#26282d",v*a,.55,T*o+H,e).rotation.z=Lt/2}for(let v of[-1,1])U(2,2.6,2*o,i,v*a,14,0,e),Ae(e,Pt(v*a,16.6,-o),Pt(v*a,c-3,o),1.3,i),Ae(e,Pt(v*a,16.6,o),Pt(v*a,c-3,-o),1.3,i);for(let v of[-1,1])U(2*a+2.4,3,2.6,i,0,c-3,v*o,e);for(let v of[-1,1])U(1.8,3.6,f-l,i,v*3.2,c,(l+f)/2,e);let d=It(e,0,c,f);for(let v of[-1,1])U(1.6,3.2,h-f,i,v*3.2,.2,(h-f)/2,d),U(.5,.25,h-f-.02,"#9aa3ad",v*3.2,3.4,(h-f)/2-.01,d);for(let v of[44,56,68])U(6.4,.8,.8,i,0,.2,v,d);U(8,3.4,1,i,0,.2,h-f-.5,d);let u=84,g=o-6;for(let v of[-1,1]){let T=v*4.5,H=Pt(T,u,g);Ae(e,Pt(v*a,c,o),H,1.7,i),Ae(e,Pt(v*a,c,-o),H,1.7,i),Ae(e,H,Pt(v*3.2,c+3.4,h-3),.45,i),Ae(e,H,Pt(v*3.2,c+3.4,o+36),.45,i),Ae(e,H,Pt(v*3.2,c+3.4,l+3),.45,i)}U(11,2.2,2.2,i,0,u-1.1,g,e),Fe(.5,Ne("#ff3b3b"),0,u+1.4,g,e,6,4),U(13,7,14,s,0,c+3.6,l+8,e),U(13.1,1,14.1,i,0,c+10.6,l+8,e),U(1.6,c-18,1.6,s,a+2,16,-o,e);let y=It(e,0,c,0);U(8.2,2.4,6.5,r,0,3.6,0,y);let p=It(y,-4.6,-3.2,2.6);U(2.4,2.6,2.8,s,0,0,0,p),U(2.45,1,2.85,"#26375e",0,.9,0,p);let m=It(e);U(12.2,.7,2.5,r,0,0,0,m);let x=rh(m,12.19,n.box||"#e2484d",0,-2.62,0),_=Tp(e,[[-1.1,-1],[1.1,-1],[-1.1,1],[1.1,1]]),E=-4,w=o+34,M=49,C=2.65,L=16;return hi(t,v=>{let T=v%16/16,H=I=>I*I*(3-2*I),W,q,R=!0;T<.22?(W=E+(w-E)*H(T/.22),q=M):T<.42?(W=w,q=M-(M-L)*Math.sin((T-.22)/.2*Lt),R=(T-.22)/.2<.5):T<.64?(W=w+(E-w)*H((T-.42)/.22),q=M,R=!1):(W=E,q=M-(M-C)*Math.sin((T-.64)/.36*Lt),R=(T-.64)/.36>.5),y.position.z=W,m.position.set(0,q+2.6,W),x.visible=R,_.position.set(0,c+3.6,W),_.scale.y=Math.max(.1,c+3.6-(q+3.3))}),t}function oM(n={}){let t=new N,e=It(t),i=n.color||"#2f5fb3",s="#f2c04b",r=15,o=6,a=22,c=oh(5);for(let p of[-1,1]){for(let m of[-1,1])U(1.4,a-1.6,1.4,i,m*o,1.6,p*r,e),Ae(e,Pt(m*o,2,p*r),Pt(0,a-.5,p*r),.7,i);U(2*o+3,1.6,1.8,i,0,0,p*r,e);for(let m of[-1,1])for(let x of[-1,1])jt(new bt(.45,.45,.8,10),"#26282d",m*o+x*1.2,.45,p*r,e).rotation.x=Lt/2;U(2*o+1.4,2.6,1.6,i,0,a,p*r,e)}for(let p of[-1,1])U(1.2,3,2*r+1.6,i,p*2.4,a+.2,0,e);U(5,3,3,"#e9eef4",0,a+2.6,-r,e),U(5.05,.3,3.05,"#2b3550",0,a+5.6,-r,e);let l=It(e,-o-1.4,3.2,-r);if(jt(new bt(2.4,2.4,.5,20),"#3a4150",0,0,0,l).rotation.z=Lt/2,n.stack!==!1)for(let p=0;p<9;p++){let m=-11+p*2.75,x=1+Math.floor(c()*4);for(let _=0;_<x;_++)rh(e,12.19,sh[Math.floor(c()*sh.length)],0,_*2.6,m)}let f=It(e,0,a+3.2,0);U(6.6,2.2,5,s,0,0,0,f),U(6.7,.3,5.1,"#3a4150",0,2.2,0,f);let h=It(e);U(12.2,.6,2.5,s,0,0,0,h);let d=rh(h,12.19,n.box||"#2f9e9a",0,-2.62,0),u=Tp(e,[[-1,-.8],[1,-.8],[-1,.8],[1,.8]]),g=-11+2.75,y=11-2.75;return hi(t,p=>{let m=p%12/12,x=M=>M*M*(3-2*M),_=6,E,w;m<.3?(E=g+(y-g)*x(m/.3),w=18):m<.5?(E=y,w=18-(18-_)*Math.sin((m-.3)/.2*Lt)):m<.8?(E=y+(g-y)*x((m-.5)/.3),w=18):(E=g,w=18-(18-_)*Math.sin((m-.8)/.2*Lt)),f.position.z=E,h.position.set(0,w+2.6,E),u.position.set(0,a+3.2,E),u.scale.y=Math.max(.1,a+3.2-(w+3.2)),l.rotation.x=p*.3}),t}function ch(n={}){let t=new N,e=It(t),i="#f6f7f9",s=n.tail||"#2f6fb8",r="#d5dbe3",o=1.98,a=-9.6,c=12.6;jt(new bt(o,o,c-a,22),i,0,0,(a+c)/2,e).rotation.x=Lt/2,Fe(o,i,0,0,c,e,22,14).scale.set(1,1,2.2);let f=new bt(.42,o,11,22,8);f.rotateX(-Lt/2),f.translate(0,0,a-5.5);let h=f.attributes.position;for(let _=0;_<h.count;_++){let E=h.getZ(_);E<a&&h.setY(_,h.getY(_)+(a-E)/11*1.5)}f.computeVertexNormals(),jt(f,i,0,0,0,e);let d=U(2.1,.34,.05,"#26375e",0,1.05,c+3.35,e);d.rotation.x=-1;for(let _ of[-1,1])U(.02,.3,21,"#26375e",_*1.93,.35,1.6,e),U(.02,.14,30,s,_*1.96,-.2,-1,e);let u=new ye;u.moveTo(1.2,-2.5),u.lineTo(17.9,5.3),u.lineTo(17.9,6.9),u.lineTo(1.2,4.6),u.closePath();let g=new $e(u,{depth:.38,bevelEnabled:!1});g.rotateX(-Lt/2);let y=new ye;y.moveTo(.6,15.8),y.lineTo(6.3,18.6),y.lineTo(6.3,19.9),y.lineTo(.6,19.4),y.closePath();let p=new $e(y,{depth:.2,bevelEnabled:!1});p.rotateX(-Lt/2);for(let _ of[-1,1]){let E=It(e);E.scale.x=_;let w=jt(g,r,0,-1.25,0,E);w.rotation.z=.08;let M=U(.15,1.6,1.4,s,17.85,-.4,-6.2,E);M.rotation.z=-.25;let C=It(E,5.75,-2.35,1.4);jt(new bt(1.05,.85,4.3,18),"#dfe3ea",0,0,0,C).rotation.x=Lt/2;let L=new gt(new wi(.92,18),En("#2b2f36"));L.position.z=2.16,C.add(L),U(.3,1.1,2.8,r,0,.8,-.6,C),jt(p,r,0,1,0,E).rotation.z=.05}let m=new ye;m.moveTo(-11.8,1.2),m.lineTo(-17.8,7.6),m.lineTo(-20.3,7.6),m.lineTo(-20.2,1.8),m.closePath();let x=new $e(m,{depth:.34,bevelEnabled:!1});if(x.rotateY(-Lt/2),x.translate(.17,0,0),jt(x,s,0,0,0,e),n.gear)for(let[_,E,w]of[[0,c+1.2,1],[-3.8,-1.2,2],[3.8,-1.2,2]]){he(.12,.12,1.4,"#9aa3ad",_,-o-1.2,E,e,6);for(let M=0;M<w;M++)nh(e,.55,.4,_+(M-(w-1)/2)*.5,-o-1.4,E)}return t}function aM(n={}){let t=new N,e=It(t),i="#ffffff",s="#ef7a32";for(let h of[-1,1])nh(e,.4,.28,h*.96,.4,1.95),nh(e,.4,.28,h*.96,.4,-1.75);U(2.08,.3,5.9,"#3a4150",0,.35,0,e),U(2.1,1,1.3,i,0,.55,2.35,e),U(2.1,.85,.95,i,0,1.55,2.2,e);let r=U(1.9,.8,.05,"#26375e",0,1.6,2.72,e);r.rotation.x=-.35;for(let h of[-1,1])U(.04,.5,.7,"#26375e",h*1.06,1.75,2.2,e),Fe(.1,Ne("#fff4d6"),h*.78,.85,3,e,8,6),U(.08,.25,.14,"#2b2f36",h*1.18,1.75,2.65,e);U(2.15,.25,.16,"#3a4150",0,.3,3.02,e),U(1.2,.25,.04,"#4a5160",0,.62,3.01,e),U(2.2,2.35,4.7,i,0,.6,-.65,e),U(2.22,.28,4.72,s,0,2.62,-.65,e),U(2.22,.22,4.72,s,0,.62,-.65,e),U(.04,1,2.4,"#2b3550",1.11,1.3,-.7,e),U(.4,.05,2.4,"#c9a77a",1.3,1.28,-.7,e);let o=_r((h,d,u)=>{for(let g=0;g<8;g++)h.fillStyle=g%2?"#ffffff":s,h.fillRect(g*d/8,0,d/8,u)},256,32),a=It(e,1.11,2.35,-.7),c=new gt(new xe(1.1,.05,2.6),[En(s),En(s),new Ie({map:o}),En(s),En(s),En(s)]);c.position.x=.55,a.add(c),a.rotation.z=.3;for(let h of[-1.25,1.25])Ae(e,Pt(1.11,1.5,-.7+h),Pt(2.15,2.6,-.7+h),.04,"#9aa3ad");let l=_r((h,d,u)=>{h.fillStyle="#1d2a44",h.fillRect(0,0,d,u),h.fillStyle="#f2c04b",h.font='900 30px "Noto Sans KR",sans-serif',h.textAlign="center",h.fillText("차림표",d/2,38),h.fillStyle="#ffffff",h.font='700 22px "Noto Sans KR",sans-serif',h.textAlign="left",["어묵꼬치","오징어구이","새우튀김","식혜"].forEach((g,y)=>h.fillText(g,14,78+y*32))},160,210),f=new gt(new Ee(.6,.8),new ee({map:l}));return f.position.set(1.115,1.5,-2.4),f.rotation.y=Lt/2,e.add(f),U(1.6,.45,.1,"#2b3550",0,2.95,.9,e),ah(e,"바다 간식",1.5,.38,0,3.17,.96,0,s,"#ffffff"),t}function cM(n,t,e){let i=[],s=[];for(let a=0;a<=e;a++){let c=a/e,l=n.getPointAt(c),f=n.getTangentAt(c).setY(0).normalize();s.push([l,Pt(-f.z,0,f.x)])}let r=(a,c)=>{let[l,f]=s[a],[h,d]=t[c];return[l.x+f.x*h,d,l.z+f.z*h]};for(let a=0;a<e;a++)for(let c=0;c<t.length-1;c++){let l=r(a,c),f=r(a+1,c),h=r(a+1,c+1),d=r(a,c+1);i.push(...l,...f,...h,...l,...h,...d)}let o=new ge;return o.setAttribute("position",new te(i,3)),o.computeVertexNormals(),{g:o,fr:s}}function lM(n=1){let t=[],e=[Pt(0,1,0)];for(let i=0;i<3;i++){let s=i*2*Lt/3;e.push(Pt(Math.sin(1.9106)*Math.cos(s),Math.cos(1.9106),Math.sin(1.9106)*Math.sin(s)))}for(let i of e){let s=new bt(.42*n,.72*n,1.5*n,8);s.translate(0,.75*n,0),s.applyQuaternion(new Fn().setFromUnitVectors(Pt(0,1,0),i)),t.push(s)}return ho(t)}function fM(n={}){let t=new N,e=n.L||200,i=oh(8),s=new Ge([[-e/2,0],[-e/6,10],[e/6,6],[e/2,-14]].map(([E,w])=>Pt(E,0,w))),r=[[-17,-3],[-12,0],[-7,4.2],[-5,4.5],[3,4.5],[3,7.6],[5,7.6],[5.5,6],[18,-3]],o=60,a=[[0,2,"#8f939b"],[2,4,"#c9ccd2"],[4,7,"#d8dade"],[7,8,"#7f858e"]],c;for(let[E,w,M]of a){let{g:C,fr:L}=cM(s,r.slice(E,w+1),o);c=L,jt(C,En(M,{side:de}),0,0,0,t)}for(let E of[0,o]){let[w,M]=c[E],C=new S().crossVectors(M,Pt(0,1,0)),L=new ye(r.map(([T,H])=>new ht(T,H))),v=new Hi(L);v.applyMatrix4(new We().makeBasis(M,Pt(0,1,0),C).setPosition(w)),jt(v,En("#b8bcc3",{side:de}),0,0,0,t)}let l=(E,w)=>{let M=s.getPointAt(E),C=s.getTangentAt(E).setY(0).normalize();return Pt(M.x-C.z*w,0,M.z+C.x*w)},f=lM(1.3),h=216,d=new zs(f,En("#d3d5d9"),h),u=new We,g=new Fn,y=new ki,p=0;for(let E=0;E<3;E++)for(let w=0;w<72;w++){let M=7.6+E*3.6+(i()-.5),C=(w+.5*(E%2)+i()*.3)/72,L=l(Math.min(.999,C),M);L.y=6-(M-5.5)*(9/12.5)+.9,g.setFromEuler(y.set(i()*6,i()*6,i()*6)),u.compose(L,g,Pt(1,1,1)),d.setMatrixAt(p++,u)}d.castShadow=!0,d.receiveShadow=!0,t.add(d);let m=new Wi(1.2,0),x=140,_=new zs(m,En("#7d8188"),x);p=0;for(let E=0;E<2;E++)for(let w=0;w<70;w++){let M=-8.5-E*2.6,C=(w+i()*.5)/70,L=l(Math.min(.999,C),M);L.y=(M>-12?(M+12)/5*4.2:0)+.4;let v=.7+i()*.6;g.setFromEuler(y.set(i()*6,i()*6,i()*6)),u.compose(L,g,Pt(v,v*.8,v)),_.setMatrixAt(p++,u)}if(_.castShadow=!0,t.add(_),n.light!==!1){let E=l(.985,-1),w=It(t,E.x,4.5,E.z);he(1.1,1.4,8,"#e2484d",0,0,0,w,12),he(1.15,1.15,1,"#ffffff",0,4,0,w,12),he(.7,.7,1.2,"#2b3550",0,8,0,w,10);let M=Fe(.45,Ne("#ff4b3b"),0,8.7,0,w,8,6);hi(t,C=>{M.visible=C%4<.6})}return t}function hM(n={}){let t=new N,e=It(t),i=n.jacket||"#f2c04b",s="#9aa3b0",r=-6,o=12,a=9.5,c=6.5,l=(m,x)=>{let _=a+(c-a)*(x-r)/(o-r),E=m===0||m===3?-1:1,w=m<2?-1:1;return Pt(E*_,x,w*_)},f=[];for(let m=0;m<4;m++)f.push(Ei(l(m,r),l(m,o),1.1));let h=[r,0,6,o];for(let m=0;m<h.length;m++)for(let x=0;x<4;x++){let _=(x+1)%4;f.push(Ei(l(x,h[m]),l(_,h[m]),.5)),m<h.length-1&&(f.push(Ei(l(x,h[m]),l(_,h[m+1]),.4)),f.push(Ei(l(_,h[m]),l(x,h[m+1]),.4)))}jt(ho(f),i,0,0,0,e),U(15,.6,15,s,0,o,0,e),U(16,.6,16,s,0,o+5.4,0,e);for(let[m,x]of[[-6.5,-6.5],[6.5,-6.5],[-6.5,6.5],[6.5,6.5]])he(.5,.5,4.8,i,m,o+.6,x,e,10);let d=o+6;U(8,4.5,6,"#e9eef4",-3,d,-4,e),U(7.9,.6,.05,"#26375e",-3,d+3,-.98,e),U(5,3.2,6,"#c9ced6",4,d,3.5,e),U(1,2.1,.05,"#4a5160",4,d,.48,e);for(let m of[-1,1])U(16,.08,.08,i,0,d+1.1,m*8,e),U(.08,.08,16,i,m*8,d+1.1,0,e);let u=It(e,5.2,d,-5.2);he(.9,1.1,3.4,"#ef7a32",0,0,0,u,12);let g=It(u,0,3.4,0);U(2,1.8,2.6,"#ef7a32",0,0,.4,g),U(1.2,.8,.05,"#26375e",.3,1,1.71,g);let y=It(g,0,.8,-.6);y.rotation.x=-.95,jt(ia(.9,.9,16,2,.16,.08,.45),"#ef7a32",0,0,0,y);let p=It(e,-a+1,-1,0);for(let m of[-1.2,1.2])U(.25,5,.25,i,-.6,0,m,p);for(let m of[0,1.6,3.2])U(.25,.25,2.6,i,-.6,m,0,p);return Fe(.3,Ne("#ffffff"),-3,d+4.9,-4,e,6,4),hi(t,m=>{g.rotation.y=Math.sin(m*.2)*1.2}),t}function uM(n={}){let t=new N,e=It(t),i="#f2c04b",s=.82;for(let u of[-1,1])jt(new bt(.55,.55,10,16),"#2b3550",u*4.2,0,0,e).rotation.x=Lt/2;for(let u of[-4.2,0,4.2])U(10,.3,.4,"#4a5160",0,.4,u,e);U(10,.12,10,"#b8bec6",0,.7,0,e);let r=[],o=4.85;for(let u=0;u<=5;u++){let g=-o+u*o*2/5;for(let[y,p]of[[g,-o],[g,o],[-o,g],[o,g]])p===o&&Math.abs(y-2)<1||r.push(Ei(Pt(y,s,p),Pt(y,s+1.05,p),.06))}for(let u of[s+.5,s+1.05])for(let[g,y]of[[[-o,-o],[o,-o]],[[-o,o],[1,o]],[[3,o],[o,o]],[[-o,-o],[-o,o]],[[o,-o],[o,o]]])r.push(Ei(Pt(g[0],u,g[1]),Pt(y[0],u,y[1]),.06));jt(ho(r),i,0,0,0,e);let a=-2.2,c=-2.5;U(4.6,2.6,3.6,"#f6f7f9",a,s,c,e),U(4.4,.8,.05,"#26375e",a,s+1.4,c+1.82,e),U(.05,.8,2.8,"#26375e",a+2.32,s+1.4,c,e),U(.9,2,.05,"#4a5160",a-1.4,s,c+1.83,e),U(5,.12,4,"#e3e6ea",a,s+2.6,c,e),na(e,4.2,3.2,a,s+2.85,c,3,2,-.12),U(.8,.5,.5,"#c9ced6",a+2.5,s+.3,c-1,e),he(.05,.06,3.4,"#9aa3ad",a-2,s+2.7,c-1.5,e,6),Fe(.1,Ne("#ff3b3b"),a-2,s+6.15,c-1.5,e,6,4);let l=2.6,f=-2.4;for(let[u,g]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])he(.07,.07,1.5,"#9aa3ad",l+u,s,f+g,e,6);jt(new ze(1.3,1.1,18),"#e9eef4",l,s+1.75,f,e).rotation.x=Lt,he(1.3,1.3,2.6,"#e9eef4",l,s+2.3,f,e,18),he(1.32,1.32,.35,"#2f9e9a",l,s+3.6,f,e,18),jt(new ze(1.3,.6,18),"#e9eef4",l,s+5.2,f,e),U(1.2,.9,1,"#3a4150",l,s,f+1.9,e);for(let[u,g]of[[-.3,"#2b2f36"],[.3,i]]){let y=new Ge([Pt(l+u,s+.7,f+2.4),Pt(l+u+.4,s+.4,3.8),Pt(l+u+1,s+.6,5.2),Pt(l+u+2,.2,7.5),Pt(l+u+3.5,-.05,11)]);jt(new Ke(y,24,.09,6),g,0,0,0,e)}he(.05,.05,1.6,"#4a5160",2.8,s,3.6,e,6),li.screen(e,1.8,1.1,2.8,s+2.1,3.62);let h=Xe({color:"#ef7a32",helmet:"#ffffff"});h.position.set(.4,s,1.6),h.rotation.y=Lt*.8,e.add(h);let d=jt(new je(.32,.07,6,14),"#ef7a32",-o-.02,s+.8,1.5,e);return d.rotation.y=Lt/2,hi(t,u=>{e.position.y=Math.sin(u*1.1)*.05,e.rotation.z=Math.sin(u*.8)*.008})}function dM(n={}){let t=new N,e=40,i=30,s="#8d99a6",r="#e9eef4";U(e,.2,i,"#b9bcc2",0,0,0,t);let o=[],a=e/2-.3,c=i/2-.3;for(let x=-a;x<=a+.01;x+=4)for(let _ of[-c,c])o.push(Ei(Pt(x,.2,_),Pt(x,2.6,_),.1));for(let x=-c;x<=c+.01;x+=4)for(let _ of[-a,a])o.push(Ei(Pt(_,.2,x),Pt(_,2.6,x),.1));for(let x of[.4,2.5])for(let[_,E]of[[[-a,-c],[a,-c]],[[-a,c],[-4,c]],[[4,c],[a,c]],[[-a,-c],[-a,c]],[[a,-c],[a,c]]])o.push(Ei(Pt(_[0],x,_[1]),Pt(E[0],x,E[1]),.06));jt(ho(o),"#9aa3ad",0,0,0,t);for(let[x,_]of[[[-a,-c],[a,-c]],[[-a,-c],[-a,c]],[[a,-c],[a,c]]]){let E=Math.hypot(_[0]-x[0],_[1]-x[1]),w=new gt(new Ee(E,2.1),En("#9aa3ad",{transparent:!0,opacity:.25,side:de}));w.position.set((x[0]+_[0])/2,1.45,(x[1]+_[1])/2),w.rotation.y=x[0]===_[0]?Lt/2:0,t.add(w)}let l=-11,f=-7;U(13,5,9,r,l,.2,f,t),U(12,.9,.05,"#26375e",l,3,f+4.52,t),U(1.6,2.3,.05,"#4a5160",l+4,.2,f+4.53,t),U(3,1,2.4,"#c9ced6",l-3,5.2,f,t),ah(t,"변환소",3.2,.8,l-2,4.4,f+4.56);let h=[];for(let x of[5,15]){let _=It(t,x,.2,-6);U(6.4,.3,5,"#c9ced6",0,0,0,_),U(4.8,3.6,3,s,0,.3,0,_);for(let E=0;E<7;E++)for(let w of[-1,1])U(.08,2.8,.9,"#7d8896",-2.1+E*.7,.6,w*1.95,_);jt(new bt(.5,.5,3,12),s,0,4.7,-1,_).rotation.z=Lt/2;for(let E of[-1,1])U(.12,.8,.12,s,E*1.2,3.9,-1,_);for(let E=0;E<3;E++){let w=-1.2+E*1.2;he(.11,.16,1.8,"#8b5a3c",w,3.9,.7,_,8);for(let M=0;M<5;M++)he(.22,.22,.06,"#8b5a3c",w,4.1+M*.3,.7,_,10);h.push(Pt(x+w,.2+5.7,-6+.7))}}let d=6,u=12,g=ia(1.2,1.2,u,1.5,.16,.08);for(let x of[-1,10,21])jt(g,"#9aa3ad",x,.2,d,t);let y=ia(1,1,22,1.5,.14,.07);y.rotateZ(-Lt/2),jt(y,"#9aa3ad",-1,.2+u,d,t);let p=[],m=0;for(let x of[5,15])for(let _=0;_<3;_++){let E=x-1.2+_*1.2,w=d;he(.12,.12,1.4,"#d9d2c3",E,.2+u-1.9,w,t,8);for(let M=0;M<5;M++)he(.25,.25,.05,"#d9d2c3",E,.2+u-1.85+M*.28,w,t,10);p.push(Ei(Pt(E,.2+u-1.9,w),h[m++],.06)),p.push(Ei(Pt(E,.2+u-.4,w),Pt(E+1,.2+u+3,w+12),.05))}return jt(ho(p),"#3a4150",0,0,0,t),t}function pM(n){let t=new xe(1,1,1,1,1,24),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getZ(i)+.5,r=s<.06?5.2:s<.22?5.2+(s-.06)/.16*.9:Math.max(.7,6.1-(s-.22)/.78*5.4),o=s<.06?5.2:Math.max(.35,5.2-(s-.06)*9);e.setXYZ(i,e.getX(i)*r,e.getY(i)*o,s*n)}return t.computeVertexNormals(),t}function mM(n={}){let t=new N,e="#f2c04b",i="#f4f4f2";U(160,2,130,"#c7ccd4",0,-2,0,t);for(let[r,o,a,c]of[[150,.4,0,62],[150,.4,0,-62],[.4,124,-72,0],[.4,124,72,0],[.4,124,-18,0]])U(r,.02,o,e,a,0,c,t);let s=pM(117);for(let r=0;r<3;r++){let o=-60+r*13,a=It(t,o,3.6,-58);jt(s,i,0,0,0,a),jt(new bt(2.7,2.7,1,20),"#9aa3ad",0,0,-.4,a).rotation.x=Lt/2,U(7,3.6,3,e,0,-3.6,2,a),U(5,2.2,2.5,e,0,-3.6,80,a)}for(let r=0;r<3;r++){let o=It(t,22+r*12,4.6,26);jt(new bt(4,4.4,30,22),i,0,0,0,o).rotation.z=Lt/2;for(let a of[-15,15])jt(new bt(4.5,4.5,.5,22),"#9aa3ad",a,0,0,o).rotation.z=Lt/2;for(let a of[-10,10])U(3,1.6,9,e,a,-4.6,0,o)}for(let r=0;r<2;r++){let o=It(t,26+r*16,0,-22);he(4.5,4.5,15,e,0,0,0,o,22),he(6.5,6.5,.6,"#9aa3ad",0,11,0,o,22),he(4.7,4.7,.5,"#9aa3ad",0,14.5,0,o,22)}for(let r=0;r<2;r++){let o=It(t,58+r*0,0,-36+r*30);U(9,1.2,22,e,0,0,0,o),U(8,8,20,i,0,1.2,0,o),U(8.05,.6,20.05,"#2f6fb8",0,6.4,0,o),Fe(3.2,i,0,5.2,12,o,14,10).scale.set(1,1,1.3)}return t}function gM(n={}){let t=new N,e=100,i=60,s="#f4f6f8",r=n.roof||"#d23b3b";U(e,4,i,s,0,0,0,t);for(let h of[-1,1])U(e-6,2.4,.1,"#9fd0f0",0,.8,h*(i/2+.02),t);let o=_r((h,d,u)=>{h.fillStyle="#7fb8de",h.fillRect(0,0,d,u),h.fillStyle="#a8d4ef",h.fillRect(0,0,d,u*.45),h.strokeStyle="#e9eef4",h.lineWidth=6,h.strokeRect(0,0,d,u),h.beginPath(),h.moveTo(0,u/2),h.lineTo(d,u/2),h.stroke()},64,64);o.wrapS=o.wrapT=Uo,o.repeat.set(24,4);let a=new Ie({map:o}),c=En(s);jt(new xe(e-6,10,i-6),[a,a,c,c,a,a],0,9,0,t);let l=new Ee(e+8,i+8,48,1);l.rotateX(-Lt/2);let f=l.attributes.position;for(let h=0;h<f.count;h++)f.setY(h,16.6+2.4*Math.sin((f.getX(h)/(e+8)+.25)*Lt*2));l.computeVertexNormals(),jt(l,En(r,{side:de}),0,0,0,t);for(let h of[-1,1]){let d=[];for(let u=0;u<=48;u++){let g=-(e+8)/2+u*(e+8)/48;d.push(Pt(g,16.6+2.4*Math.sin((g/(e+8)+.25)*Lt*2),h*(i+8)/2))}jt(new Ke(new Ge(d),60,.55,6),r,0,0,0,t);for(let u=-e/2;u<=e/2+.1;u+=12.5)he(.35,.35,16.6+2.4*Math.sin((u/(e+8)+.25)*Lt*2)-4,"#c9ced6",u,4,h*(i/2+2.5),t,8)}for(let h of[-25,25]){let d=i/2+13;U(3.4,3.4,26,s,h,7,d,t);for(let u of[-1,1])U(.05,1.1,24,"#26375e",h+u*1.72,8.6,d,t);for(let u of[-6,6])he(.45,.45,7,"#9aa3ad",h,0,d+u,t,8);U(4.4,4,3.4,"#c9ced6",h,6.8,i/2+27.5,t)}for(let[h,d]of[[-11,-i/2-7],[11,-i/2-7]])he(.35,.35,5,"#c9ced6",h,0,d,t,8);U(26,.5,9,"#e3e6ea",0,5,-i/2-4,t),ah(t,"크루즈 터미널",22,3,0,13,-i/2+2.95,Lt,"#ffffff","#1d2a44");for(let h=0;h<3;h++){let d=-40+h*5,u=-i/2-10;he(.1,.12,12,"#dfe3ea",d,0,u,t,6);let g=new gt(new Ee(2.4,1.5),En(sh[h*2],{side:de}));g.position.set(d+1.2,11,u),t.add(g)}return t}var tn="(다시 만듦 2026-12-12 재검토) ",mb={"nature.fish":{make:Vv,desc:tn+"방추형 몸통에 꼬리지느러미를 붙임 · 등 · 가슴 · 뒷지느러미 · 눈 · 꼬리 흔들기"},"office.sink":{make:Wv,desc:tn+"하부장 · 상판 · 개수대 · 수전 · 커피 머신 · 벽 타일 · 벽에 붙은 상부장과 밑 조명. 기본 3m",basis:"가정값: 길이 3m · 깊이 0.65m · 높이 2.4m(벽 포함)"},"office.rack":{make:Mp,desc:tn+"42U 표준 랙. 앞면 장치 칸과 표시등이 깜빡임 · 위 노란 띠 · 번호판",basis:"42U 표준 서버 랙: 높이 약 2.0m · 폭 0.6m · 깊이 1.2m"},"office.serverRoom":{make:Xv,desc:tn+"42U 랙 두 줄이 앞면을 마주 봄 · 가운데 냉복도(바닥판 · 빛줄) · 양 끝 유리문 · 위 케이블 선반(tray: 선반 색 · cap: 랙 윗면 색, 기본 노랑)",basis:"42U 랙(높이 2.0m · 폭 0.6m) 6대씩 두 줄, 냉복도 폭 1.2m(가정값)"},"office.desk":{make:qv,desc:tn+"상판 · 양옆 다리 틀 · 가림판 · 바퀴 달린 서랍장",basis:"1.4 × 0.75m, 높이 0.72m(일반 사무 책상)"},"office.chair":{make:Yv,desc:tn+"쌓는 의자: 좌판 · 등판 · 쇠 다리 넷. 색 네 가지",basis:"가정값: 좌판 높이 0.45m · 전체 높이 약 0.8m"},"office.meeting":{make:Zv,desc:tn+"나무 상판 · 판형 다리 둘 · 전원함 · 양쪽 회의 의자(바퀴 · 팔걸이)"},"office.lounge":{make:Jv,desc:tn+"둥근 탁자(기둥 다리) · 통 모양 1인 의자 셋",basis:"가정값: 탁자 지름 1.2m · 높이 0.72m"},"ship.small":{make:jv,desc:tn+"실제 선형 · 현장벽 · 뒤쪽 조타실 · 마스트(레이더 · 등) · 앞 해치 · 타이어 방현재 · 구명환. 선체 색을 고름"},"ship.eferry":{make:tM,desc:tn+"쌍동선 · 2층 객실(긴 창 띠) · 조타실 · 지붕 태양광 · 초록 띠 · 번개 표시 · 배터리실 · 충전 연결구"},"ship.seiner":{make:eM,desc:tn+"대형선망 본선: 앞쪽 상부구조 · 망루 마스트 · 우현 위로 기운 붐과 그물 끌어올림 도르래 · 바다에서 도르래를 거쳐 갑판 그물 더미로 이어지는 그물 · 우현 뱃전의 작업용 로봇팔(그물을 받아 펴 놓음) · 죔줄 드럼 · 선미 보조선",variants:[{label:"바다 그물 포함",o:{}},{label:"배만",o:{net:!1}}]},"ship.fisher":{make:nM,desc:tn+"높은 이물 · 조타실 · 돛대와 붐 · 깃발 · 어창 해치 · 양승기 · 어상자 · 선상 CCTV · 타이어 방현재"},"ship.eYacht":{make:iM,desc:tn+"날렵한 선형 · 초록 띠 · 선실 · 앞 유리 · 하드톱 태양광 · 배터리함 · 수영 발판 · 난간 · 번개 표시"},"ship.wtiv":{make:sM,desc:tn+"다리를 내려 선체를 물 위로 올린 상태 · 격자 다리 넷과 잭 하우스 · 다리를 감싸 도는 주 크레인(격자 붐 · 갈고리) · 거주구와 헬기갑판 · 갑판 위 타워 · 나셀 · 날개",basis:"한화오션이 2025년 카델라에 인도한 설치선: 길이 148m · 폭 56m · 최대 2,600톤 인양 · 15MW 터빈 5기 적재 · 수심 65m까지 설치. 다리 길이(140m) · 크레인 붐(130m) · 거주구는 가정값"},"equip.sts":{make:rM,desc:tn+"다리 넷(대차) · 옆 문형 보 · 거더 둘 · 바다 쪽 붐 · A자 틀과 당김줄 · 기계실 · 트롤리 · 운전실 · 스프레더. 컨테이너가 육지 쪽 차로와 배 위를 오감",basis:"Liebherr 메가맥스 안벽 크레인(미국 Maher 터미널): 레일 간격 30.48m · 뒤쪽 팔 22.9m · 바다 쪽 팔 69.5m · 레일 위 양정 53.34m. 다리 간격 18m · 옆 보 높이 14m · A자 틀 높이 84m는 가정값"},"equip.yard":{make:oM,desc:tn+"양쪽 다리 틀(대차) · 주 거더 둘 · 트롤리 · 스프레더 · 전기실 · 케이블 릴 · 아래 컨테이너 줄. 트롤리가 줄 사이를 오가며 내리고 올림",variants:[{label:"컨테이너 줄 포함",o:{}},{label:"크레인만",o:{stack:!1}}],basis:"레일 간격 30m · 양정 18m · 5단 위 1단. 근거: APM 마스플락테 II 자동화 장치장 크레인(레일 간격 27.8m · 양정 18.1m · 9열), 부산신항 BNCT 자동화 장치장 크레인(10열 · 5단 위 1단). 다리 · 거더 치수는 가정값"},"vehicle.plane":{make:ch,desc:tn+"원통 동체 · 기수와 조종석 창 · 올라간 꼬리 · 뒤로 젖힌 날개(상반각 · 날개 끝) · 엔진 둘 · 꼬리날개 · 객실 창 띠",variants:[{label:"나는 모습",o:{}},{label:"바퀴 내림",o:{gear:!0}}],basis:"중형 여객기(A320 급) 길이 37.6m · 날개 폭 35.8m. 높이 11.8m는 바퀴를 내리고 땅에 선 높이. 이 부품은 바퀴를 접으면 약 11m, 내리면 약 12m"},"vehicle.foodtruck":{make:aM,desc:tn+"앞 운전석(앞 유리 · 전조등 · 거울) · 판매칸 · 판매창과 줄무늬 차양 · 받침대 · 차림표 · 지붕 간판 · 바퀴"},"fac.breakwater":{make:fM,desc:tn+"경사제 단면(항내 쪽 사석 · 마루 도로 · 파라펫 벽 · 바다 쪽 경사면) · 바다 쪽 테트라포드 세 줄 · 항내 쪽 큰 돌 · 끝 등대(깜빡임)",variants:[{label:"등대 포함",o:{}},{label:"등대 없음",o:{light:!1}}],basis:"가정값: 길이 200m · 마루 폭 8m · 물 위 높이 4.5m(파라펫 7.6m) · 바닥 폭 약 35m"},"fac.rig":{make:hM,desc:tn+"소형 재킷 플랫폼: 기울어진 다리 넷과 X자 가새 · 갑판 둘 · 모듈 둘 · 회전 크레인 · 보트 접안대 · 난간 · 항해등",basis:"가정값: 상판 폭 15m · 수면 위 갑판 12m · 17.4m"},"fac.feedDeck":{make:uM,desc:tn+"떠 있는 사료 공급 바지: 부력관 · 노란 난간 · 관제실(지붕 태양광) · 사료 저장통 · 송풍기 · 가두리로 가는 사료관 · 상황판 · 작업자",basis:"가정값: 10 × 10m"},"fac.converter":{make:dM,desc:tn+"변전소 구역: 울타리 · 제어동 · 변압기 둘(방열판 · 애자) · 격자 철골 가대 · 애자 줄 · 전선",basis:"가정값: 구역 40 × 30m · 가대 높이 12m"},"fac.windStock":{make:mM,desc:tn+"구획선 · 날개 셋(운반 받침) · 누운 타워 마디 셋 · 선 전이부 둘 · 나셀 둘(허브)",basis:"날개 길이 117m(로터 240m 기준). 바닥 160 × 130m와 부재 크기는 가정값"},"fac.cruiseTerminal":{make:gM,desc:tn+"1층 기단 · 유리 커튼월 대합실 · 물결 지붕 · 바다 쪽 탑승교 둘 · 육지 쪽 입구 캐노피 · 간판 · 깃대",basis:"가정값: 건물 100 × 60m · 높이 20m(탑승교는 바다 쪽으로 약 30m 더 나옴)"},"person.splash":{make:$v,desc:tn+"머리 · 어깨 · 번갈아 물을 치는 두 팔 · 퍼지는 물결 · 튀는 물방울"},"nature.octopus":{make:Kv,desc:tn+"머리(몸통) · 눈 · 가늘어지며 끝이 말린 다리 여덟 · 구멍을 드나듦"},"nature.crab":{make:Qv,desc:tn+"등딱지 · 눈자루 · 벌렸다 닫는 집게발 둘 · 걷는 다리 넷씩 · 옆걸음"}};var{put:hh,B:Zn,C:xb,S:yM,G:Nc,addTick:_M}=li,fh=Math.PI,Xs=(n,t,e)=>new S(n,t,e),xM="#2f5fb3",lh="#f2c04b",Ap="#2b3550",wp="#f4f6f9",Sp="#26375e",Rp=n=>n*n*(3-2*n);function EM(n,t){let e=Nc(n);for(let[i,s]of t)hh(new bt(.025,.025,1,4),"#3a4150",i,0,s,e,!1).geometry.translate(0,-.5,0);return e}function vM(n,t,e,i=.9){Zn(.5,.3,i,Ap,t,0,e,n);for(let s of[-i/3,0,i/3]){let r=hh(new bt(.11,.11,.52,10),"#1d2230",t,.12,e+s,n);r.rotation.z=fh/2}}var MM=()=>new xe(2.05,.86,1.12);function Cp(n={}){let t=new N,e=n.color||xM,i=8;for(let u of[-1.4,1.4])for(let g of[-1.5,2])Zn(.34,i,.34,e,u,0,g,t),vM(t,u,g);for(let u of[-1.5,2])Zn(3.14,.4,.4,e,0,3.2,u,t),Zn(3.14,.5,.5,e,0,i-.1,u,t);for(let u of[-1.4,1.4])Zn(.3,.34,3.5,e,u,3.25,.25,t),Ae(t,Xs(u,3.6,-1.5),Xs(u,i-.2,2),.2,e);for(let u of[-1.2,1.2])Zn(.46,.5,11.4,e,u,i,-2.7,t);for(let u of[-8.1,2.8])Zn(2.4,.2,.3,e,0,i+.15,u,t);let s=i+2.8,r=1.2;for(let u of[-1.2,1.2]){let g=Xs(u*.7,s,r);Ae(t,Xs(u,i+.4,-1.5),g,.26,e),Ae(t,Xs(u,i+.4,2),g,.26,e),Ae(t,g,Xs(u,i+.5,-8.2),.07,e),Ae(t,g,Xs(u,i+.5,-4.2),.07,e),Ae(t,g,Xs(u,i+.5,2.9),.07,e)}Zn(2,.3,.3,e,0,s-.15,r,t),yM(.12,Ne("#ff3b3b"),0,s+.3,r,t,6,4),Zn(3,1,2.2,wp,0,i+.5,2.2,t),Zn(3.02,.28,2.22,Sp,0,i+.95,2.2,t),Zn(3.06,.08,2.26,e,0,i+1.5,2.2,t);let o=Nc(t,0,0,-.5);Zn(1.6,.5,1.2,lh,0,i-.4,0,o),Zn(1.62,.08,1.22,Ap,0,i+.1,0,o);let a=Nc(o,-.95,i-1.15,0);Zn(.6,.6,.7,wp,0,0,0,a),Zn(.62,.22,.72,Sp,0,.3,0,a);let c=Nc(t);Zn(2.1,.12,.5,lh,0,0,0,c);for(let u of[-1,1])Zn(.12,.14,1.14,lh,u*.98,-.02,0,c);let l=hh(MM(),n.box||"#e2484d",0,0,0,t),f=EM(t,[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]]),h=i-.4,d=(u,g)=>{o.position.z=u,l.position.set(0,g,u),c.position.set(0,g+.43,u),f.position.set(0,h,u),f.scale.y=Math.max(.05,h-(g+.55))};return t.userData.crane={tr:o,sp:c,box:l,set:d},d(-.5,6.6),n.auto!==!1&&_M(t,x=>{let _=x%14/14,E=-.5,w=6.6,M=!0;_<.2?(w=6.6+(.93-6.6)*Math.sin(_/.2*fh),M=_<.1):_<.45?(E=-.5+(-5.2- -.5)*Rp((_-.2)/.25),M=!1):_<.65?(E=-5.2,w=6.6+(5.15-6.6)*Math.sin((_-.45)/.2*fh),M=_>.55):_<.9&&(E=-5.2+(-.5- -5.2)*Rp((_-.65)/.25)),d(E,w),l.visible=M}),t}var Kn={from:"2026",to:"2027",oldC:["#fff3df","#fff3df","#ffcf5a","#ffcf5a"],newC:["#ff5a43","#ff5a43","#ffb400","#ffb400"],start:2.6,load:6},{B:Qe,G:Cn,C:vr}=li,Xn=Math.PI,ui=(n,t,e)=>new S(n,t,e),bh=matchMedia("(prefers-reduced-motion:reduce)").matches,Ri=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),Ai=(n,t,e)=>n+(t-n)*e,kp=(n,t,e={})=>n.find(i=>i.id===t).make(e),ii=document.getElementById("stage"),Es=new Vo({antialias:!0,powerPreference:"high-performance"});Es.setPixelRatio(Math.min(devicePixelRatio,2));Es.shadowMap.enabled=!0;Es.shadowMap.type=Pf;ii.appendChild(Es.domElement);var Ve=new cc,sn=new ci(50,1,1,1500),Vp=new Mc("#cfdcff","#4a6fae",1.2),vs=new Ko("#ffe9cf",1),Th=new Ko("#ffb066",1);vs.position.set(-26,34,46);vs.castShadow=!0;vs.shadow.mapSize.set(2048,2048);vs.shadow.bias=-6e-4;vs.shadow.normalBias=.03;Object.assign(vs.shadow.camera,{left:-32,right:32,top:26,bottom:-14,near:10,far:130});Th.position.set(12,14,-90);Ve.add(Vp,vs,Th);var _h={s:{value:0},sun:{value:ui(0,0,-1)}},Wp=new gt(new ln(900,32,24),new Vi({side:ei,depthWrite:!1,uniforms:_h,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float s;uniform vec3 sun;
 void main(){vec3 n=normalize(d);float h=max(n.y,0.);
 vec3 top=mix(vec3(.36,.30,.66),vec3(.10,.42,.86),s),mid=mix(vec3(.93,.50,.60),vec3(.42,.74,.96),s),low=mix(vec3(1.,.74,.46),vec3(.86,.95,.97),s);
 vec3 c=mix(low,mid,smoothstep(0.,.16,h));c=mix(c,top,smoothstep(.10,.46,h));
 float a=max(dot(n,normalize(sun)),0.);c+=vec3(1.,.55,.22)*pow(a,38.)*.55*s;c+=vec3(1.,.8,.5)*pow(a,260.)*.5*s;
 gl_FragColor=vec4(c,1.);}`}));Wp.renderOrder=-2;Ve.add(Wp);var Xc=new gt(new wi(23,64),new ee({color:"#fff3b0"}));Xc.position.set(-62,40,-420);Ve.add(Xc);var Xp=Cn(Ve);{let n=new Ie({color:"#ffffff",flatShading:!0,emissive:"#9fc4e6",emissiveIntensity:.4});for(let[t,e,i,s]of[[-95,62,-300,1.5],[80,84,-330,1.9],[-30,104,-360,1.3],[170,52,-320,1.6],[-190,80,-330,1.9]]){let r=Cn(Xp,t,e,i,0,s);for(let[o,a,c]of[[-13,0,6],[-4,3,9],[7,1.5,7.5],[15,-.5,5]]){let l=new gt(new Wi(c,1),n);l.position.set(o,a,0),l.scale.y=.62,r.add(l)}}}var Zc=new gt(new Ee(420,120),new Ie({color:"#dfe8ec"}));Zc.rotation.x=-Xn/2;Zc.position.z=26;Zc.receiveShadow=!0;Ve.add(Zc);var qp=new ee({color:"#4aa5dc"}),wh=new gt(new Ee(2400,900),qp);wh.rotation.x=-Xn/2;wh.position.set(0,-1,-484);Ve.add(wh);var Sh=(n,t,e)=>{let i=new gt(new Ee(420,t),new Ie({color:e}));i.rotation.x=-Xn/2,i.position.set(0,.03,n),i.receiveShadow=!0,Ve.add(i)};Sh(56,63,"#a9dc86");Sh(7.4,7.6,"#c6ecE6");Sh(18.6,8.4,"#5b6b86");for(let n=-120;n<120;n+=6)Qe(3,.04,.3,"#ffffff",n,.04,18.6,Ve);for(let n of[3.7,11.1])Qe(420,.05,.28,"#ffd034",0,.04,n,Ve);for(let n of[14.2,23])Qe(420,.05,.22,"#ffffff",0,.04,n,Ve);Qe(420,1.4,.8,"#b9c8d2",0,-1.2,-34,Ve);{let n=(t,e,i,s)=>{let r=Cn(Ve,t,-1,e,0,i);for(let[o,a,c]of[[0,19,20],[17,12,15],[-18,10,14]]){let l=new gt(new Wi(1,2),new Ie({color:s,flatShading:!0}));l.scale.set(c*1.15,a,c*.8),l.position.set(o,0,0),l.rotation.y=o,r.add(l)}};n(-95,-235,1.5,"#5fae8c"),n(120,-250,1.7,"#58a58f"),n(-190,-250,1.8,"#74b7a2"),n(215,-240,1.6,"#74b7a2"),n(20,-290,1.9,"#86c2b4")}var Yp=(n,t,e=0,i=Ve)=>{let s=Cn(i),r=Cn(s);r.add(n),r.rotation.y=e,r.updateWorldMatrix(!0,!0);let o=new Gi().setFromObject(r),a=o.getSize(ui()),c=t/Math.max(a.x,a.z);return r.scale.setScalar(c),r.position.y=-o.min.y*c,s.userData.len=t,s},Mr=17,ca=7,br=2,_o=1.5,Rh=-(Mr-1)*br/2,Jc=1.55,Ah=0,go=Jc+ca*_o,bM=.96,xo=Cn(Ve,0,0,-8,0,bM);Qe(Mr*br+1.4,.35,4.4,"#f4f8fa",0,0,.6,xo);for(let n=0;n<=ca;n++)for(let t of[-.75])Qe(Mr*br-3.9,.07,.07,"#ffffff",0,Jc+n*_o-_o/2-.06,Ah+t,xo);for(let n=1;n<Mr;n++)if(n%4<2)for(let t of[-.8,.8])Qe(.12,ca*_o+.3,.12,"#2f6fb8",Rh+(n-.5)*br,Jc-_o/2-.3,Ah+t,xo);var TM={0:["111","101","101","101","101","101","111"],1:["010","110","010","010","010","010","111"],2:["111","001","001","111","100","100","111"],3:["111","001","001","111","001","001","111"],4:["101","101","101","111","001","001","001"],5:["111","100","100","111","001","001","111"],6:["111","100","100","111","101","101","111"],7:["111","001","001","001","001","001","001"],8:["111","101","101","111","101","101","111"],9:["111","101","101","111","001","001","111"]},Pp=(n,t,e,i)=>{let s=n-1,r=Math.floor(s/4);return s>=0&&s%4<3&&r<4&&TM[e[r]][6-t][s%4]==="1"?i[r]:null},Ch=(()=>{let n=document.createElement("canvas");n.width=256,n.height=192;let t=n.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,256,192),t.fillStyle="#0000000d",t.fillRect(0,0,256,10),t.fillRect(0,182,256,10),t.fillStyle="#00000017",t.fillRect(106,0,44,192),t.fillStyle="#ffffffd0",t.fillRect(176,112,60,50),t.fillStyle="#00000055";for(let i=0;i<9;i++)t.fillRect(183+i*5.4,120,i%3?2:3.4,22);t.fillRect(183,148,40,4);let e=new Fs(n);return e.colorSpace=cn,e})(),wM=Mr*ca,Ys=new zs(new xe(1.74,1.26,1.5),new ee({map:Ch}),wM);Ys.castShadow=!0;Ys.frustumCulled=!1;xo.add(Ys);var Zp=[],Lp=new We,Ip=new Qt;for(let n=0;n<Mr;n++)for(let t=0;t<ca;t++)Zp.push({c:n,r:t,a:Pp(n,t,Kn.from,Kn.oldC),b:Pp(n,t,Kn.to,Kn.newC),x:Rh+n*br,y:Jc+t*_o});var SM=4,Jp=4*br,RM=Array.from({length:SM},(n,t)=>{let e=Cn(xo,0,0,2.1);Qe(2,.7,1.1,"#24324f",0,.1,0,e);for(let o of[-1,1])Qe(.2,go-.4,.3,"#ffffff",o*.9,.6,0,e);Qe(2,.4,.5,"#ff6b4a",0,go-.3,0,e);let i=Cn(e);Qe(1.7,.2,1.1,"#ff6b4a",0,-.72,0,i);let s=new gt(Ys.geometry,new Ie({map:Ch,color:"#ffd034"}));s.scale.set(.88,.95,.8),i.add(s);let r=Qe(.3,.3,.3,"#7dffea",0,go+.1,0,e);return{g:e,k:i,m:s,l:r,x0:Rh+t*Jp}});Qe(Mr*br+1,.12,.3,"#8fa3b5",0,.35,2.1,xo);var AM=n=>Math.min(1,Math.max(0,(n-Kn.start)/(Kn.load-Kn.start)));function CM(n){let t=AM(n),e=Ri(t)*.5+t*.5;RM.forEach((s,r)=>{let o=s.x0+e*Jp;s.g.position.x=o,s.k.position.y=t>0&&t<1?Ai(2,go-2,.5+.5*Math.sin(n*7+r*2)):Ai(2,go-2,.5+.5*Math.sin(n*.9+r*1.7)),s.m.material.color.set(r%2?"#ffffff":"#5cc8f0")});let i=n-Kn.load;Zp.forEach((s,r)=>{let o=s.c%4/4,a=e>=o&&t>0,c=a?t<1?(e-o)*(Kn.load-Kn.start):9:-1,l=(a?s.b:s.a)?1:0,f=Ah;if(a&&c<.45&&(l*=.35+.65*Ri(c/.3),f+=1.1*Math.sin(Math.min(1,c/.45)*Xn)),i>0&&i<2.4){let h=1-Math.abs(i*16-s.c-s.r*.5)/2.2;h>0&&(f+=h*.9)}Lp.makeScale(l,l,l).setPosition(s.x,s.y,f),Ys.setMatrixAt(r,Lp),Ip.set((a?s.b:s.a)||"#fff"),Ys.setColorAt(r,Ip)}),Ys.instanceMatrix.needsUpdate=!0,Ys.instanceColor.needsUpdate=!0}var qc=(n,t,e=1,i=0)=>{let s=new gt(new xe(1.5*e,1.1*e,1.3*e),new Ie({map:Ch,color:t}));return s.position.y=i,s.castShadow=!0,n.add(s),s},PM=Array.from({length:10},(n,t)=>{let e=Cn(Ve);Qe(2.3,.55,1.7,"#ffffff",0,.28,0,e),Qe(2.36,.16,1.76,"#12a89d",0,.42,0,e);for(let i of[-.7,.7])for(let s of[-.7,.7])vr(.27,.27,.2,"#24324f",i,.02,s,e,12);return Qe(.1,.16,1,"#7dffea",1.17,.56,0,e),qc(e,["#ffd034","#ff8a5c","#ffffff","#5cc8f0","#e9a7ff"][t%5],1,1.42),t%3===0&&qc(e,"#ffd9a0",.7,2.35),e}),Dp=[["#e2484d","#f4f8fa"],["#2f9e9a","#ef7a32"],["#ef7a32","#2f9e9a"],["#2f6fb8","#f2c04b"]].map(([n,t])=>Yp(kp(Yf,"vehicle.truck",{color:n,boxColor:t}),9.5)),xh=Cn(Ve);xh.add(ch({tail:"#ff6b4a"}));var Hp=[0,1,2,3].map(n=>{let t=Cn(Ve,0,0,0,0,1.25);return t.add(Ic(["#ffffff","#ffd034","#12a89d","#ffffff"][n])),qc(t,["#ff8a5c","#ffffff","#ffd034","#5cc8f0"][n],.62,-.62),t.traverse(e=>{e.castShadow=!1}),t}),Sb=[-1,1].map(n=>{let t=Cp({auto:!1,color:n<0?"#2f5fb3":"#e2562f"});return t.scale.setScalar(1.15),t.position.set(n*31,0,-28),t.rotation.y=Xn,Ve.add(t),t}),Up=Yp(kp(Yf,"ship.container",{kind:"초대형"}),40,0),$p=(n,t,e,i=Ve)=>{let s=Cn(i,n,0,t,0,e);vr(.18,.24,1.4,"#8b5a3c",0,0,0,s,8);for(let[r,o]of[[2.1,1.25],[3.1,.95]]){let a=new gt(new Wi(o,1),new Ie({color:r>3?"#6fcf72":"#4fb868",flatShading:!0}));a.position.y=r,a.castShadow=!0,s.add(a)}};for(let n of[-1,1])for(let t=0;t<6;t++)$p(n*(22.5+t*4.5),-3-t*7%5,1.2+t%3*.2);Qe(420,.9,.25,"#ffd034",0,.35,26.4,Ve);Qe(420,.9,.25,"#ffd034",0,.35,29.2,Ve);Qe(420,.5,2.6,"#44587c",0,.5,27.8,Ve);for(let n=-80;n<=80;n+=4)for(let t of[26.4,29.2])Qe(.3,.6,.3,"#e9a81c",n,0,t,Ve);var LM=Array.from({length:22},(n,t)=>{let e=Cn(Ve);return qc(e,["#ff8a5c","#ffffff","#5cc8f0","#ffd034","#e9a7ff"][t%5],[1.15,.9,1.3][t%3],1+[.63,.5,.72][t%3]),e}),la=Cn(Ve);for(let n of[-1,1])for(let t=0;t<9;t++)$p(n*(8.6+t*5.2),34+t*5%3*1.6,1.05+t%3*.15,la);{let n=new gt(new Ee(420,4.6),new Ie({color:"#f1e6cf"}));n.rotation.x=-Xn/2,n.position.set(0,.06,42.6),n.receiveShadow=!0,la.add(n)}var IM=[0,1,2,3].map(n=>{let t=Cn(la);Qe(1.7,1,1.1,"#ffffff",0,.35,0,t),Qe(1.72,.2,1.12,["#ff6b4a","#12a89d","#ffd034","#5cc8f0"][n],0,1.15,0,t),Qe(.06,.45,.8,"#24324f",.86,.65,0,t);for(let e of[-.2,.2])Qe(.05,.16,.16,"#7dffea",.9,.82,e,t);for(let e of[-.55,0,.55])for(let i of[-.55,.55])vr(.24,.24,.16,"#24324f",e,.1,i,t,12).rotation.x=Xn/2;return vr(.03,.03,1.1,"#8fa3b5",-.7,1.3,.4,t,6),Qe(.4,.26,.04,"#ff6b4a",-.5,2.15,.4,t),t});for(let n=0;n<70;n++){let t=n*7.31%1,e=n*13.7%90-45,i=31+n*5.3%30,s=new gt(new ln(.2,8,6),new Ie({color:["#ffffff","#ffd034","#ff8fa8"][n%3],emissive:"#554444"}));s.position.set(e,.22,i),Math.abs(i-42.6)>2.8&&la.add(s)}var $n=Cn(Ve);vr(3.5,3.7,.5,"#ffffff",0,-.5,0,$n,48);vr(3.56,3.56,.16,"#ffd034",0,-.3,0,$n,48);vr(3.7,3.9,6,"#12a89d",0,-6.5,0,$n,48);{let n=(t,e,i,s,r)=>{let o=Cn($n,t,0,e,.4*Math.sign(t),i);Qe(1,.8,1,s,0,0,0,o),Qe(1.02,.82,.18,r,0,0,0,o),Qe(.18,.82,1.02,r,0,0,0,o);for(let a of[-1,1]){let c=new gt(new je(.15,.05,8,16),new Ie({color:r}));c.position.set(a*.14,.93,0),c.rotation.y=.4*a,o.add(c)}};n(-2.55,-1,1.15,"#ff8a5c","#ffffff"),n(2.6,-1.1,1.25,"#5cc8f0","#ffd034"),n(2.35,.6,.75,"#ffffff","#ff5d73")}var Zs=kd();Zs.scale.setScalar(2.55);$n.add(Zs);var $c=Cn(Zs.userData.up),oa=Cn($c),Eh=["#ff5d73","#5cc8f0","#ffd034","#8fd66a"],Kp=new Ie({color:Eh[0]}),uh=new Ie({color:"#ffffff"});{let n=(t,e,i,s,r)=>{let o=new gt(new xe(t,e,i),s);return o.position.y=r,oa.add(o),o};n(.4,.32,.36,Kp,.16),n(.41,.33,.07,uh,.165),n(.07,.33,.37,uh,.165);for(let t of[-1,1]){let e=new gt(new je(.065,.022,8,16),uh);e.position.set(t*.06,.385,0),e.rotation.y=.4*t,oa.add(e)}}var aa=Cn($c,0,0,0,0,.3);aa.add(Ic("#ffffff"));var yo=new gt(new ge,new ee({color:"#ff5a5a",transparent:!0,opacity:.45,side:de,depthWrite:!1}));yo.geometry.setAttribute("position",new Mn(new Float32Array(9),3));yo.frustumCulled=!1;$c.add(yo);var dh=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.fillStyle="#19b36b",t.beginPath(),t.arc(64,64,58,0,7),t.fill(),t.strokeStyle="#fff",t.lineWidth=14,t.lineCap=t.lineJoin="round",t.beginPath(),t.moveTo(37,66),t.lineTo(57,86),t.lineTo(92,46),t.stroke();let e=new Fs(n);e.colorSpace=cn;let i=new io(new lr({map:e,depthWrite:!1}));return $c.add(i),i})();$n.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!1)});var Qp=17,mo=8.6,ph=3.2,uo=(n,t,e)=>new Fn().setFromEuler(new ki(n,t,e)),mh=new Fn,xr=ui(),Er=ui(),Jn=ui(),zc=ui(),Fc={scan:uo(0,0,0),palm:uo(-1.45,0,0),hold:uo(-1.2,0,0),v:uo(Xn,0,-.12).multiply(uo(0,Xn,0)),rest:uo(0,0,0)},Np=[ui(-.7,-1,-.5),ui(.7,-1,-.5)];function DM(n){let{up:t,head:e,eyes:i,reach:s,scanner:r,v:o,body:a}=Zs.userData,c=n-Kn.load-.5,l=c<0?99:c%Qp,f=l<mo?Math.min(1,l*3.2,(mo-l)*2.2):0,h=l>.35&&l<2.7?Math.sin((l-.35)/2.35*Xn):0,d=l>2.9&&l<mo-.3?Math.min(1,(l-2.9)*3,(mo-.3-l)*3):0,u=Ri(f),g=Ri(d),y=n%ph/ph,p=y<.34&&u<.05,m=Math.sin(n*2)*.012;xr.set(-.4+Math.sin(n*2.6)*.02,.66+Math.sin(n*3.1)*.015,.62),Er.set(.5,.52+m,.58),xr.lerp(zc.set(-.2,.42,.56),u),Er.lerp(zc.set(.2,.42,.56),u),xr.lerp(zc.set(-.76+Math.sin(n*5)*.015,1.32,.36),g),Er.lerp(zc.set(.44,.48+Math.sin(n*3)*.02,.66),g),mh.copy(Fc.scan).slerp(Fc.hold,u).slerp(Fc.v,g),s(0,xr,Np[0],mh),s(1,Er,Np[1],mh.copy(Fc.palm)),r.scale.setScalar(Math.max(.001,1-u*1.4)),r.visible=u<.7,o.visible=g>.4,Jn.set(Ai(Er.x,0,u*(1-g)),Er.y+.075,Er.z+.09);let x=u>.02?0:Ri((y-.5)/.34),_=u>.02?1:y>.86?Ri((y-.86)/.12):1;u<=.02&&y>.86?oa.position.copy(Jn):oa.position.set(Jn.x+x*1.1,Jn.y+x*x*2.6,Jn.z-x*.4),oa.scale.setScalar(Math.max(.001,y>.86||u>.02?_*Ai(1,1.08,u):1-.75*Ri((x-.55)/.45))),(y>.86||y<.05||u>.02)&&Kp.color.set(u>.02?Eh[0]:Eh[Math.floor(n/ph+(y>.86?1:0))%4]);let E=u>.02?1:Ri((y-.28)/.2),w=u>.02?Ai(1,1.12,Math.sin(n)*.5+.5):Jn.x+.75*(1-E)+x*1.1,M=u>.02?2.35+Math.sin(n*2)*.05:Jn.y+.56+(1-E)*1.7+x*x*2.6;if(aa.position.set(w,M,Jn.z-(1-E)*.3-x*.4),aa.scale.setScalar(u>.02?.3:Math.max(.001,.3*(y>.86||y<.2?0:1)*Math.min(1,E*4)*(1-Ri((x-.7)/.3)))),aa.visible=u<=.02||!mn&&!1,yo.visible=p&&Math.sin(n*22)>-.5,yo.visible){let T=yo.geometry.attributes.position,H=xr.y+.08;T.setXYZ(0,xr.x+.25,H,xr.z+.02),T.setXYZ(1,Jn.x-.2,Jn.y+.02,Jn.z+.12),T.setXYZ(2,Jn.x-.2,Jn.y+.32,Jn.z+.12),T.needsUpdate=!0}let C=y>.32&&y<.62&&u<.05?Math.min(1,(y-.32)*14):0;dh.visible=C>0,dh.position.set(Jn.x+.3,Jn.y+.42+C*.05,Jn.z+.2),dh.scale.setScalar(.24*C);let L=u>.05?0:.24+.1*Math.sin(n*.8);e.rotation.y+=(L*(Math.sin(n*.7)>-.2?1:-.3)-e.rotation.y)*.08,e.rotation.x=u>.05?0:.05,e.rotation.z=g*(.1+Math.sin(n*2.4)*.04),t.rotation.x=h*.6,t.rotation.y=(1-u)*Math.sin(n*1.1)*.04,a.position.y=g*Math.abs(Math.sin(n*3.4))*.05;let v=n%3.9;i.forEach(T=>T.scale.y=v<.13?.12:1)}var Kc=900,sa=["#ff6b3d","#ffc83d","#ffffff","#53d6cf","#ff5d73","#8fe06a","#7fc4ff"].map(n=>new Qt(n)),Yc=[],Oc=0,Js=new zs(new xe(.95,.6,.12),new ee,Kc);Js.frustumCulled=!1;Ve.add(Js);var _s=new Ln;_s.scale.setScalar(0);_s.updateMatrix();for(let n=0;n<Kc;n++)Js.setMatrixAt(n,_s.matrix),Js.setColorAt(n,sa[0]),Yc.push(null);function jp(n,t=75,e=1){let i=sa[Math.floor(Math.random()*sa.length)],s=sa[Math.floor(Math.random()*sa.length)];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*2.39996,l=(r%3?10.5:6)*e;Yc[Oc]={p:n.clone(),v:ui(Math.cos(c)*a*l,o*l+1.5,Math.sin(c)*a*l*.6),a:0,l:1.7+Math.random()*.7,s:e,q:c},Js.setColorAt(Oc,r%3?i:s),Oc=(Oc+1)%Kc}Js.instanceColor.needsUpdate=!0}function HM(n){for(let t=0;t<Kc;t++){let e=Yc[t];e&&(e.a+=n,e.a>e.l?(Yc[t]=null,_s.scale.setScalar(0)):(e.v.multiplyScalar(1-n*1.25),e.v.y-=n*3.4,e.p.addScaledVector(e.v,n),_s.position.copy(e.p),_s.rotation.set(e.q+e.a*3,e.q*2+e.a*2,0),_s.scale.setScalar(e.s*Math.min(1,(1-e.a/e.l)*1.8))),_s.updateMatrix(),Js.setMatrixAt(t,_s.matrix))}Js.instanceMatrix.needsUpdate=!0}function t0(n,t){let e=ra*t;sn.position.set(Math.sin(n)*e,mn?13:12.5,Math.cos(n)*e),sn.lookAt(0,mn?9.4:Ai(1,-.4,Math.min(1,sn.aspect/.46))-((ii.clientHeight||innerHeight)<720?1.6:0),0)}var zp=document.querySelector(".sky"),e0=()=>zp.offsetTop+zp.offsetHeight*(mn?1:.6),n0=document.querySelector(".sign"),xs=document.getElementById("say"),ra=95,mn=!1,Bc=0,Qc=0;function jc(){let n=ii.clientWidth||innerWidth,t=ii.clientHeight||innerHeight;Es.setSize(n,t,!1),sn.aspect=n/t,mn=n/t>1,sn.fov=mn?36:50;let e=Math.tan(sn.fov*Xn/360)*sn.aspect;ra=Math.max(21/e,mn?62:70)+4,sn.updateProjectionMatrix(),xs.classList.toggle("side",mn),xs.style.left="",xs.style.top=mn?"":e0()+Math.min(18,t*.02)+"px",t0(0,1),sn.updateMatrixWorld();let i=n0.getBoundingClientRect().top,s=i-t*(mn?.045:.04),r=mn?31:36,o=(u,g)=>(1-ui(0,u,g).project(sn).y)/2*t,a=o(.6,2.4),c=r,l=0,f=1;for(;c>14;c-=1){let u=ra-c,g=o(0,u);if(f=g-o(1,u),l=(g-s)/f,l>1.1)break}let h=ui(1,l+4,ra-c).project(sn).x*n/2,d=c/r*(mn?.7*Math.min(1,sn.aspect/1.7):1);$n.scale.setScalar(d),Zs.scale.setScalar(mn?2.55:Math.max(1.55,Math.min(3.3,(s-a)/f/3.95/d,(n/2-6)/h/2.35/d))),$n.userData.at=[mn?-10.4*Math.min(1.25,sn.aspect/1.6)*c/r:.35*d,l,ra-c]}addEventListener("resize",jc);jc();document.fonts?.ready.then(jc);var Fp=ii.clientWidth,Op=ii.clientHeight;function UM(){let n=ii.clientWidth,t=ii.clientHeight;n&&t&&(n!==Fp||t!==Op)&&(Fp=n,Op=t,jc())}var Qi=null;ii.addEventListener("pointerdown",n=>{Qi={x:n.clientX,y:n.clientY,yaw:Qc,m:!1},ii.setPointerCapture(n.pointerId)});ii.addEventListener("pointermove",n=>{if(!Qi)return;let t=n.clientX-Qi.x;Math.abs(t)>6&&(Qi.m=!0),Qi.m&&(Qc=Math.max(-.5,Math.min(.5,Qi.yaw-t/innerWidth*1.1)))});var Gc=new Tc;ii.addEventListener("pointerup",n=>{if(Qi&&!Qi.m){Gc.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},sn);let t=Gc.ray.direction,e=(-24-Gc.ray.origin.z)/t.z,i=Gc.ray.origin.clone().addScaledVector(t,e);i.y=Math.max(i.y,17),jp(i,80)}Qi=null,Qc*=.999});ii.addEventListener("pointercancel",()=>Qi=null);var qs,Vc=0;function NM(){Vc=.9;try{qs??=new(window.AudioContext||webkitAudioContext),qs.resume();let n=qs.currentTime,t=qs.createGain(),e=qs.createBiquadFilter();e.type="lowpass",e.frequency.value=1500,t.gain.value=0,t.connect(e).connect(qs.destination);for(let[i,s]of[[0,.22],[.34,.85]])t.gain.setValueAtTime(0,n+i),t.gain.linearRampToValueAtTime(.2,n+i+.02),t.gain.setValueAtTime(.2,n+s-.05),t.gain.linearRampToValueAtTime(0,n+s);for(let i of[311,392,494]){let s=qs.createOscillator();s.type="sawtooth",s.frequency.value=i;let r=qs.createGain();r.gain.value=.3,s.connect(r).connect(t),s.start(n),s.stop(n+1)}}catch{}}document.getElementById("horn").onclick=NM;var vh=0,gh=0,Mh=0,Wc=!1;function i0(n=0){vh=n,Wc=!1,Mh=0,document.body.classList.remove("done")}document.getElementById("again").onclick=()=>i0(0);var zM=new bc,po=(n,t)=>(n%t+t)%t-t/2,FM=new Qt("#7a6ba6"),OM=new Qt("#4aa5dc"),BM=new Qt("#ffc09a"),GM=new Qt("#fff6e6");function yh(n){UM(),vh+=n;let t=vh,e=Ri((t-Kn.start)/(Kn.load-Kn.start+.6));_h.s.value=e,Xc.position.y=Ai(6,96,e),_h.sun.value.copy(Xc.position).sub(sn.position),Vp.intensity=Ai(2.1,2.2,e),vs.intensity=Ai(1.7,2.2,e),vs.color.copy(BM).lerp(GM,e),Th.intensity=Ai(1.6,.6,e),qp.color.copy(FM).lerp(OM,e),CM(t),DM(t),PM.forEach((u,g)=>{let y=g%2?-1:1;u.position.set(po(t*(y>0?3.6:3)*y+Math.floor(g/2)*15,75),.02,y>0?5.6:9.2),u.rotation.y=y>0?0:Xn}),la.visible=!mn,IM.forEach((u,g)=>{let y=g%2?-1:1;u.position.set(po(t*2.1*y+Math.floor(g/2)*17+g*4,34),.06,y>0?43.6:41.6),u.rotation.y=y>0?0:Xn}),LM.forEach((u,g)=>u.position.set(po(t*2.6+g*4,88),0,27.8)),Dp.forEach((u,g)=>{let y=g%2?-1:1;u.position.set(po(t*(y>0?6:5)*y+Math.floor(g/2)*48+(y>0?40:52),96),.05+(Vc>0?Math.abs(Math.sin(t*30))*.12:0),y>0?20.8:16.4),u.rotation.y=y>0?Xn/2:-Xn/2}),Vc>0&&(Vc-=n);{let u=po(t*13+70,260);xh.position.set(u,Ai(40,52,(u+130)/260),-95),xh.rotation.set(-.1,Xn/2,0,"YXZ")}Hp.forEach((u,g)=>{let y=t*.4+g*Xn/2;u.position.set(Math.cos(y)*(13+g%2*3),go+7+g*1.3+Math.sin(t*1.7+g)*.5,5+Math.sin(y)*5),u.rotation.y=-y}),Up.position.set(po(t*1.1+60,190),0,-62),Xp.position.x=t*.6%40,!Wc&&t>Kn.load+.05&&(Wc=!0,document.body.classList.add("done"),gh=t),Wc&&t>gh&&!bh&&(jp(ui(Ai(-17,17,Math.random()),Ai(24,mn?28:38,Math.random()),-14),70,mn?.85:1.1),Mh++,gh=t+(Mh<7?.42:3.4)),HM(n),Dp.forEach(u=>Qo(u,t,n)),Hp.forEach(u=>Qo(u,t,n)),Qo(aa,t,n),Qo(Up,t,n),Bc+=(Qc+Math.sin(t*.22)*.05-Bc)*Math.min(1,n*4);let i=.985+.015*Ri(t/4);t0(Bc,i);let[s,r,o]=$n.userData.at,a=Bc*.93,c=Math.cos(a),l=Math.sin(a);$n.position.set(s*c+o*l,r,o*c-s*l),$n.rotation.y=a+(mn?.18:0);let f=t-Kn.load-.5,h=f<0?99:f%Qp,d=Ri(h/1.1)*(1-Ri((h-mo)/1.6));xs.classList.toggle("on",h>.6&&h<mo+.1),Zs.rotation.x=mn?0:-.85*(1-d)*Math.atan2(sn.position.y-r-1.7*$n.scale.x*Zs.scale.x,Math.hypot(sn.position.x-$n.position.x,sn.position.z-$n.position.z)),d>0&&kM(d,a,l,c,r)}var kc=ui(),Bp=ui(),Gp=ui();function kM(n,t,e,i,s){let r=ii.clientWidth,o=ii.clientHeight,a=$n.scale.x*Zs.scale.x,c=3.42,l=mn?e0()+o*.07:xs.offsetTop+xs.offsetHeight+30,f=n0.getBoundingClientRect().top-4,h=Math.min((f-l)/(mn?3.15:3.55),r/3.1),d=h/a,u=o/(2*Math.tan(sn.fov*Xn/360)*d),g=l+(c-2.2)*h,y=s+2.2*a+(g-o/2)/d,p=mn?r*.2/d:0,m=$n.position.x+i*p,x=$n.position.z-e*p;mn&&(xs.style.left=r*.3+h*1.28+"px",xs.style.top=l+(c-2.3)*h-xs.offsetHeight*.58+"px"),sn.getWorldDirection(kc),kc.multiplyScalar(u).add(sn.position),Bp.set(m,y,x),Gp.set(m+e*u,y,x+i*u),sn.position.lerp(Gp,n),kc.lerp(Bp,n),sn.lookAt(kc)}i0(bh?Kn.load+3:0);bh?(yh(.001),yh(2.4),Es.render(Ve,sn),addEventListener("resize",()=>Es.render(Ve,sn)),document.getElementById("again").hidden=!0,ii.style.pointerEvents="none"):Es.setAnimationLoop(()=>{yh(Math.min(zM.getDelta(),.05)),Es.render(Ve,sn)});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
