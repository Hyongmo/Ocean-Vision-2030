var kp=0,gf=1,Vp=2;var id=1,xh=2,$i=3,As=0,Jn=1,Ee=2;var Ss=0,Nr=1,_f=2,yf=3,xf=4,Wp=5,Ys=100,Xp=101,qp=102,vf=103,Ef=104,Yp=200,Zp=201,Jp=202,$p=203,Al=204,Cl=205,Kp=206,Qp=207,jp=208,t0=209,e0=210,n0=211,i0=212,s0=213,r0=214,o0=0,a0=1,c0=2,Ua=3,l0=4,h0=5,f0=6,u0=7,pc=0,d0=1,p0=2,Ts=0,m0=1,g0=2,_0=3,y0=4,x0=5,v0=6;var sd=300,zr=301,Br=302,Pl=303,Ll=304,mc=306,Il=1e3,Pi=1001,Ul=1002,ei=1003,Mf=1004;var qc=1005;var vi=1006,E0=1007;var Mo=1008;var ws=1009,M0=1010,b0=1011,vh=1012,rd=1013,Es=1014,Ms=1015,bo=1016,od=1017,ad=1018,Js=1020,S0=1021,Li=1023,T0=1024,w0=1025,$s=1026,Gr=1027,R0=1028,cd=1029,A0=1030,ld=1031,hd=1033,Yc=33776,Zc=33777,Jc=33778,$c=33779,bf=35840,Sf=35841,Tf=35842,wf=35843,fd=36196,Rf=37492,Af=37496,Cf=37808,Pf=37809,Lf=37810,If=37811,Uf=37812,Df=37813,Nf=37814,Hf=37815,Of=37816,Ff=37817,zf=37818,Bf=37819,Gf=37820,kf=37821,Kc=36492,Vf=36494,Wf=36495,C0=36283,Xf=36284,qf=36285,Yf=36286;var Da=2300,Na=2301,Qc=2302,Zf=2400,Jf=2401,$f=2402;var ud=3e3,Ks=3001,P0=3200,L0=3201,Eh=0,I0=1,Ei="",ke="srgb",ji="srgb-linear",Mh="display-p3",gc="display-p3-linear",Ha="linear",Ye="srgb",Oa="rec709",Fa="p3";var fr=7680;var Kf=519,U0=512,D0=513,N0=514,dd=515,H0=516,O0=517,F0=518,z0=519,Dl=35044;var Qf="300 es",Nl=1035,Qi=2e3,za=2001,Cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,Hr=Math.PI/180,So=180/Math.PI;function zi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function Cn(n,t,e){return Math.max(t,Math.min(e,n))}function bh(n,t){return(n%t+t)%t}function B0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function G0(n,t,e){return n!==t?(e-n)/(t-n):0}function _o(n,t,e){return(1-e)*n+e*t}function k0(n,t,e,i){return _o(n,t,1-Math.exp(-e*i))}function V0(n,t=1){return t-Math.abs(bh(n,t*2)-t)}function W0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function X0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function q0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Y0(n,t){return n+Math.random()*(t-n)}function Z0(n){return n*(.5-Math.random())}function J0(n){n!==void 0&&(jf=n);let t=jf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $0(n){return n*Hr}function K0(n){return n*So}function Hl(n){return(n&n-1)===0&&n!==0}function Q0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ba(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function j0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pd={DEG2RAD:Hr,RAD2DEG:So,generateUUID:zi,clamp:Cn,euclideanModulo:bh,mapLinear:B0,inverseLerp:G0,lerp:_o,damp:k0,pingpong:V0,smoothstep:W0,smootherstep:X0,randInt:q0,randFloat:Y0,randFloatSpread:Z0,seededRandom:J0,degToRad:$0,radToDeg:K0,isPowerOfTwo:Hl,ceilPowerOfTwo:Q0,floorPowerOfTwo:Ba,setQuaternionFromProperEuler:j0,normalize:Oe,denormalize:Fi},mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],x=s[1],y=s[4],E=s[7],A=s[2],w=s[5],C=s[8];return r[0]=o*_+a*x+c*A,r[3]=o*p+a*y+c*w,r[6]=o*m+a*E+c*C,r[1]=l*_+h*x+d*A,r[4]=l*p+h*y+d*w,r[7]=l*m+h*E+d*C,r[2]=u*_+f*x+g*A,r[5]=u*p+f*y+g*w,r[8]=u*m+f*E+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jc.makeScale(t,e)),this}rotate(t){return this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new ge;function md(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function To(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tm(){let n=To("canvas");return n.style.display="block",n}var tu={};function yo(n){n in tu||(tu[n]=!0,console.warn(n))}var eu=new ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nu=new ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ko={[ji]:{transfer:Ha,primaries:Oa,toReference:n=>n,fromReference:n=>n},[ke]:{transfer:Ye,primaries:Oa,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[gc]:{transfer:Ha,primaries:Fa,toReference:n=>n.applyMatrix3(nu),fromReference:n=>n.applyMatrix3(eu)},[Mh]:{transfer:Ye,primaries:Fa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(nu),fromReference:n=>n.applyMatrix3(eu).convertLinearToSRGB()}},em=new Set([ji,gc]),Fe={enabled:!0,_workingColorSpace:ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!em.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Ko[t].toReference,s=Ko[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Ko[n].primaries},getTransfer:function(n){return n===Ei?Ha:Ko[n].transfer}};function Or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ur,Ga=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ur===void 0&&(ur=To("canvas")),ur.width=t.width,ur.height=t.height;let i=ur.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ur}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=To("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Or(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Or(e[i]/255)*255):e[i]=Or(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=zi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function el(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ga.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var im=0,pi=class n extends Cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=vi,o=Mo,a=Li,c=ws,l=n.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=zi(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(yo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ks?ke:Ei),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Il:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Il:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return yo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ke?Ks:ud}set encoding(t){yo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ks?ke:Ei}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=sd;pi.DEFAULT_ANISOTROPY=1;var Pn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,E=(f+1)/2,A=(m+1)/2,w=(h+u)/4,C=(d+_)/4,I=(g+p)/4;return y>E&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=C/i):E>A?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=w/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=I/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Cs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pn(0,0,t,e),this.scissorTest=!1,this.viewport=new Pn(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(yo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ks?ke:Ei),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new pi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ka(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ts=class extends Ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Va=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fl=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let p=1-a,m=c*u+l*f+h*g+d*_,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),w=Math.atan2(A,m*x);p=Math.sin(p*w)/A,a=Math.sin(a*w)/A}let E=a*x;if(c=c*p+u*E,l=l*p+f*E,h=h*p+g*E,d=d*p+_*E,p===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Cn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new S,iu=new si,Mi=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ao),jo.subVectors(this.max,ao),dr.subVectors(t.a,ao),pr.subVectors(t.b,ao),mr.subVectors(t.c,ao),gs.subVectors(pr,dr),_s.subVectors(mr,pr),ks.subVectors(dr,mr);let e=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-ks.z,ks.y,gs.z,0,-gs.x,_s.z,0,-_s.x,ks.z,0,-ks.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-ks.y,ks.x,0];return!il(e,dr,pr,mr,jo)||(e=[1,0,0,0,1,0,0,0,1],!il(e,dr,pr,mr,jo))?!1:(ta.crossVectors(gs,_s),e=[ta.x,ta.y,ta.z],il(e,dr,pr,mr,jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xi=[new S,new S,new S,new S,new S,new S,new S,new S],Ri=new S,Qo=new Mi,dr=new S,pr=new S,mr=new S,gs=new S,_s=new S,ks=new S,ao=new S,jo=new S,ta=new S,Vs=new S;function il(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vs.fromArray(n,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=t.dot(Vs),l=e.dot(Vs),h=i.dot(Vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var sm=new Mi,co=new S,sl=new S,es=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let e=co.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(sl)),this.expandByPoint(co.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new S,rl=new S,ea=new S,ys=new S,ol=new S,na=new S,al=new S,kr=class{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rl.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),ys.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ea),a=ys.dot(this.direction),c=-ys.dot(ea),l=ys.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rl).addScaledVector(ea,u),f}intersectSphere(t,e){qi.subVectors(t.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,i,s,r){ol.subVectors(e,t),na.subVectors(i,t),al.crossVectors(ol,na);let o=this.direction.dot(al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,t);let c=a*this.direction.dot(na.crossVectors(ys,na));if(c<0)return null;let l=a*this.direction.dot(ol.cross(ys));if(l<0||c+l>o)return null;let h=-a*ys.dot(al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(t,e,i,s,r,o,a,c,l,h,d,u,f,g,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,u,f,g,_,p)}set(t,e,i,s,r,o,a,c,l,h,d,u,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),o=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,om)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),xs.crossVectors(i,ui),xs.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),xs.crossVectors(i,ui)),xs.normalize(),ia.crossVectors(ui,xs),s[0]=xs.x,s[4]=ia.x,s[8]=ui.x,s[1]=xs.y,s[5]=ia.y,s[9]=ui.y,s[2]=xs.z,s[6]=ia.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],x=i[3],y=i[7],E=i[11],A=i[15],w=s[0],C=s[4],I=s[8],M=s[12],T=s[1],O=s[5],Y=s[9],$=s[13],P=s[2],z=s[6],X=s[10],V=s[14],Q=s[3],G=s[7],q=s[11],j=s[15];return r[0]=o*w+a*T+c*P+l*Q,r[4]=o*C+a*O+c*z+l*G,r[8]=o*I+a*Y+c*X+l*q,r[12]=o*M+a*$+c*V+l*j,r[1]=h*w+d*T+u*P+f*Q,r[5]=h*C+d*O+u*z+f*G,r[9]=h*I+d*Y+u*X+f*q,r[13]=h*M+d*$+u*V+f*j,r[2]=g*w+_*T+p*P+m*Q,r[6]=g*C+_*O+p*z+m*G,r[10]=g*I+_*Y+p*X+m*q,r[14]=g*M+_*$+p*V+m*j,r[3]=x*w+y*T+E*P+A*Q,r[7]=x*C+y*O+E*z+A*G,r[11]=x*I+y*Y+E*X+A*q,r[15]=x*M+y*$+E*V+A*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*d-s*l*d-r*a*u+i*l*u+s*a*f-i*c*f)+_*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+p*(+e*l*d-e*a*f-r*o*d+i*o*f+r*a*h-i*l*h)+m*(-s*a*h-e*c*d+e*a*u+s*o*d-i*o*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],x=d*p*l-_*u*l+_*c*f-a*p*f-d*c*m+a*u*m,y=g*u*l-h*p*l-g*c*f+o*p*f+h*c*m-o*u*m,E=h*_*l-g*d*l+g*a*f-o*_*f-h*a*m+o*d*m,A=g*d*c-h*_*c-g*a*u+o*_*u+h*a*p-o*d*p,w=e*x+i*y+s*E+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=x*C,t[1]=(_*u*r-d*p*r-_*s*f+i*p*f+d*s*m-i*u*m)*C,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*m+i*c*m)*C,t[3]=(d*c*r-a*u*r-d*s*l+i*u*l+a*s*f-i*c*f)*C,t[4]=y*C,t[5]=(h*p*r-g*u*r+g*s*f-e*p*f-h*s*m+e*u*m)*C,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*C,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*C,t[8]=E*C,t[9]=(g*d*r-h*_*r-g*i*f+e*_*f+h*i*m-e*d*m)*C,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*d*r-h*i*l+e*d*l+o*i*f-e*a*f)*C,t[12]=A*C,t[13]=(h*_*s-g*d*s+g*i*u-e*_*u-h*i*p+e*d*p)*C,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*p-e*a*p)*C,t[15]=(o*d*s-h*a*s+h*i*c-e*d*c-o*i*u+e*a*u)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,p=o*d,m=a*d,x=c*l,y=c*h,E=c*d,A=i.x,w=i.y,C=i.z;return s[0]=(1-(_+m))*A,s[1]=(f+E)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(f-E)*w,s[5]=(1-(u+m))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(g+y)*C,s[9]=(p-x)*C,s[10]=(1-(u+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ai.copy(this);let l=1/r,h=1/o,d=1/a;return Ai.elements[0]*=l,Ai.elements[1]*=l,Ai.elements[2]*=l,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,e.setFromRotationMatrix(Ai),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Qi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,g;if(a===Qi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===za)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Qi){let c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(o-r),u=(e+t)*l,f=(i+s)*h,g,_;if(a===Qi)g=(o+r)*d,_=-2*d;else if(a===za)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gr=new S,Ai=new ze,rm=new S(0,0,0),om=new S(1,1,1),xs=new S,ia=new S,ui=new S,su=new ze,ru=new si,ns=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Cn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,ou=new S,_r=new si,Yi=new ze,sa=new S,lo=new S,cm=new S,lm=new si,au=new S(1,0,0),cu=new S(0,1,0),lu=new S(0,0,1),hm={type:"added"},fm={type:"removed"},_n=class n extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new S,e=new ns,i=new si,s=new S(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new ge}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(lo,sa,this.up):Yi.lookAt(sa,lo,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Yi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(hm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_n.DEFAULT_UP=new S(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new S,Zi=new S,cl=new S,Ji=new S,yr=new S,xr=new S,hu=new S,ll=new S,hl=new S,fl=new S,ra=!1,bs=class n{constructor(t=new S,e=new S,i=new S){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),Zi.subVectors(i,e),cl.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(Zi),c=Ci.dot(cl),l=Zi.dot(Zi),h=Zi.dot(cl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getUV(t,e,i,s,r,o,a,c){return ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ra=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ji.x),c.addScaledVector(o,Ji.y),c.addScaledVector(a,Ji.z),c)}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),Zi.subVectors(t,e),Ci.cross(Zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Ci.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ra=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,i),xr.subVectors(r,i),ll.subVectors(t,i);let c=yr.dot(ll),l=xr.dot(ll);if(c<=0&&l<=0)return e.copy(i);hl.subVectors(t,s);let h=yr.dot(hl),d=xr.dot(hl);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(yr,o);fl.subVectors(t,r);let f=yr.dot(fl),g=xr.dot(fl);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(xr,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return hu.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(hu,a);let m=1/(p+_+u);return o=_*m,a=u*m,e.copy(i).addScaledVector(yr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},oa={h:0,s:0,l:0};function ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=bh(t,1),e=Cn(e,0,1),i=Cn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ul(o,r,t+1/3),this.g=ul(o,r,t),this.b=ul(o,r,t-1/3)}return Fe.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=gd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}copyLinearToSRGB(t){return this.r=tl(t.r),this.g=tl(t.g),this.b=tl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Fe.fromWorkingColorSpace(Zn.copy(this),t),Math.round(Cn(Zn.r*255,0,255))*65536+Math.round(Cn(Zn.g*255,0,255))*256+Math.round(Cn(Zn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.fromWorkingColorSpace(Zn.copy(this),e);let i=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=ke){Fe.fromWorkingColorSpace(Zn.copy(this),t);let e=Zn.r,i=Zn.g,s=Zn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(oa);let i=_o(vs.h,oa.h,e),s=_o(vs.s,oa.s,e),r=_o(vs.l,oa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new jt;jt.NAMES=gd;var um=0,Ii=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Nr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Cl,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Nr&&(i.blending=this.blending),this.side!==As&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Al&&(i.blendSrc=this.blendSrc),this.blendDst!==Cl&&(i.blendDst=this.blendDst),this.blendEquation!==Ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ua&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pe=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var gn=new S,aa=new mt,Ln=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ms,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}};var Wa=class extends Ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xa=class extends Ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Ln{constructor(t,e,i){super(new Float32Array(t),e,i)}};var dm=0,xi=new ze,dl=new _n,vr=new S,di=new Mi,ho=new Mi,An=new S,he=class n extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Xa:Wa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new S,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(di.min,ho.min),di.expandByPoint(An),An.addVectors(di.max,ho.max),di.expandByPoint(An)):(di.expandByPoint(ho.min),di.expandByPoint(ho.max))}di.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)An.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(An));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)An.fromBufferAttribute(a,l),c&&(vr.fromBufferAttribute(t,l),An.add(vr)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new S,h[T]=new S;let d=new S,u=new S,f=new S,g=new mt,_=new mt,p=new mt,m=new S,x=new S;function y(T,O,Y){d.fromArray(s,T*3),u.fromArray(s,O*3),f.fromArray(s,Y*3),g.fromArray(o,T*2),_.fromArray(o,O*2),p.fromArray(o,Y*2),u.sub(d),f.sub(d),_.sub(g),p.sub(g);let $=1/(_.x*p.y-p.x*_.y);isFinite($)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(f,-_.y).multiplyScalar($),x.copy(f).multiplyScalar(_.x).addScaledVector(u,-p.x).multiplyScalar($),l[T].add(m),l[O].add(m),l[Y].add(m),h[T].add(x),h[O].add(x),h[Y].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let T=0,O=E.length;T<O;++T){let Y=E[T],$=Y.start,P=Y.count;for(let z=$,X=$+P;z<X;z+=3)y(i[z+0],i[z+1],i[z+2])}let A=new S,w=new S,C=new S,I=new S;function M(T){C.fromArray(r,T*3),I.copy(C);let O=l[T];A.copy(O),A.sub(C.multiplyScalar(C.dot(O))).normalize(),w.crossVectors(I,O);let $=w.dot(h[T])<0?-1:1;c[T*4]=A.x,c[T*4+1]=A.y,c[T*4+2]=A.z,c[T*4+3]=$}for(let T=0,O=E.length;T<O;++T){let Y=E[T],$=Y.start,P=Y.count;for(let z=$,X=$+P;z<X;z+=3)M(i[z+0]),M(i[z+1]),M(i[z+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new S,r=new S,o=new S,a=new S,c=new S,l=new S,h=new S,d=new S;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new Ln(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new ze,Ws=new kr,ca=new es,uu=new S,Er=new S,Mr=new S,br=new S,pl=new S,la=new S,ha=new mt,fa=new mt,ua=new mt,du=new S,pu=new S,mu=new S,da=new S,pa=new S,Ct=class extends _n{constructor(t=new he,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(pl.fromBufferAttribute(d,t),o?la.addScaledVector(pl,h):la.addScaledVector(pl.sub(e),h))}e.add(la)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(ca.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(ca,uu)===null||Ws.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(fu),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let E=x,A=y;E<A;E+=3){let w=a.getX(E),C=a.getX(E+1),I=a.getX(E+2);s=ma(this,m,t,i,l,h,d,w,C,I),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=a.getX(p),y=a.getX(p+1),E=a.getX(p+2);s=ma(this,o,t,i,l,h,d,x,y,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let E=x,A=y;E<A;E+=3){let w=E,C=E+1,I=E+2;s=ma(this,m,t,i,l,h,d,w,C,I),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=p,y=p+1,E=p+2;s=ma(this,o,t,i,l,h,d,x,y,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function pm(n,t,e,i,s,r,o,a){let c;if(t.side===Jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===As,a),c===null)return null;pa.copy(a),pa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(pa);return l<e.near||l>e.far?null:{distance:l,point:pa.clone(),object:n}}function ma(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Er),n.getVertexPosition(c,Mr),n.getVertexPosition(l,br);let h=pm(n,t,e,i,Er,Mr,br,da);if(h){s&&(ha.fromBufferAttribute(s,a),fa.fromBufferAttribute(s,c),ua.fromBufferAttribute(s,l),h.uv=bs.getInterpolation(da,Er,Mr,br,ha,fa,ua,new mt)),r&&(ha.fromBufferAttribute(r,a),fa.fromBufferAttribute(r,c),ua.fromBufferAttribute(r,l),h.uv1=bs.getInterpolation(da,Er,Mr,br,ha,fa,ua,new mt),h.uv2=h.uv1),o&&(du.fromBufferAttribute(o,a),pu.fromBufferAttribute(o,c),mu.fromBufferAttribute(o,l),h.normal=bs.getInterpolation(da,Er,Mr,br,du,pu,mu,new S),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new S,materialIndex:0};bs.getNormal(Er,Mr,br,d.normal),h.face=d}return h}var Se=class n extends he{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function g(_,p,m,x,y,E,A,w,C,I,M){let T=E/C,O=A/I,Y=E/2,$=A/2,P=w/2,z=C+1,X=I+1,V=0,Q=0,G=new S;for(let q=0;q<X;q++){let j=q*O-$;for(let ht=0;ht<z;ht++){let J=ht*T-Y;G[_]=J*x,G[p]=j*y,G[m]=P,l.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[m]=w>0?1:-1,h.push(G.x,G.y,G.z),d.push(ht/C),d.push(1-q/I),V+=1}}for(let q=0;q<I;q++)for(let j=0;j<C;j++){let ht=u+j+z*q,J=u+j+z*(q+1),st=u+(j+1)+z*(q+1),Et=u+(j+1)+z*q;c.push(ht,J,Et),c.push(J,st,Et),Q+=6}a.addGroup(f,Q,M),f+=Q,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ti(n){let t={};for(let e=0;e<n.length;e++){let i=Vr(n[e]);for(let s in i)t[s]=i[s]}return t}function mm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _d(n){return n.getRenderTarget()===null?n.outputColorSpace:Fe.workingColorSpace}var gm={clone:Vr,merge:ti},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qa=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=class extends qa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sr=-90,Tr=1,zl=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(Sr,Tr,t,e);s.layers=this.layers,this.add(s);let r=new ni(Sr,Tr,t,e);r.layers=this.layers,this.add(r);let o=new ni(Sr,Tr,t,e);o.layers=this.layers,this.add(o);let a=new ni(Sr,Tr,t,e);a.layers=this.layers,this.add(a);let c=new ni(Sr,Tr,t,e);c.layers=this.layers,this.add(c);let l=new ni(Sr,Tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ya=class extends pi{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:zr,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends ts{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(yo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ks?ke:Ei),this.texture=new Ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Se(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Ss});r.uniforms.tEquirect.value=e;let o=new Ct(s,r),a=e.minFilter;return e.minFilter===Mo&&(e.minFilter=vi),new zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ml=new S,xm=new S,vm=new ge,Ki=class{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ml.subVectors(i,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ml),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vm.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new es,ga=new S,Ro=class{constructor(t=new Ki,e=new Ki,i=new Ki,s=new Ki,r=new Ki,o=new Ki){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],x=s[13],y=s[14],E=s[15];if(i[0].setComponents(c-r,u-l,p-f,E-m).normalize(),i[1].setComponents(c+r,u+l,p+f,E+m).normalize(),i[2].setComponents(c+o,u+h,p+g,E+x).normalize(),i[3].setComponents(c-o,u-h,p-g,E-x).normalize(),i[4].setComponents(c-a,u-d,p-_,E-y).normalize(),e===Qi)i[5].setComponents(c+a,u+d,p+_,E+y).normalize();else if(e===za)i[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Em(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let d=l.array,u=l.usage,f=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,u),l.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,l),f.count===-1&&g.length===0&&n.bufferSubData(d,0,u),g.length!==0){for(let _=0,p=g.length;_<p;_++){let m=g[_];e?n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=i.get(l);(!u||u.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Re=class n extends he{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let x=m*u-o;for(let y=0;y<l;y++){let E=y*d-r;g.push(E,-x,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let y=x+l*m,E=x+l*(m+1),A=x+1+l*(m+1),w=x+1+l*m;f.push(y,E,w),f.push(E,A,w)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`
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
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Eg=`struct PhysicalMaterial {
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
}`,Mg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ag=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hg=`#ifdef USE_MORPHNORMALS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,Fg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,a1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
}`,C1=`#define DISTANCE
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
}`,P1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,H1=`uniform vec3 diffuse;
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
}`,O1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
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
}`,z1=`#define MATCAP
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
}`,B1=`#define MATCAP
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
}`,G1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,V1=`#define PHONG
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
}`,W1=`#define PHONG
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
}`,X1=`#define STANDARD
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
}`,q1=`#define STANDARD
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
}`,Y1=`#define TOON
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
}`,Z1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,$1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,t2=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Mm,alphahash_pars_fragment:bm,alphamap_fragment:Sm,alphamap_pars_fragment:Tm,alphatest_fragment:wm,alphatest_pars_fragment:Rm,aomap_fragment:Am,aomap_pars_fragment:Cm,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Im,beginnormal_vertex:Um,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Bm,color_fragment:Gm,color_pars_fragment:km,color_pars_vertex:Vm,color_vertex:Wm,common:Xm,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:$m,emissivemap_pars_fragment:Km,colorspace_fragment:Qm,colorspace_pars_fragment:jm,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:mg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:og,fog_fragment:ag,fog_pars_fragment:cg,gradientmap_pars_fragment:lg,lightmap_fragment:hg,lightmap_pars_fragment:fg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:_g,lights_phong_fragment:yg,lights_phong_pars_fragment:xg,lights_physical_fragment:vg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Mg,lights_fragment_maps:bg,lights_fragment_end:Sg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Ag,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Dg,morphcolor_vertex:Ng,morphnormal_vertex:Hg,morphtarget_pars_vertex:Og,morphtarget_vertex:Fg,normal_fragment_begin:zg,normal_fragment_maps:Bg,normal_pars_fragment:Gg,normal_pars_vertex:kg,normal_vertex:Vg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:$g,premultiplied_alpha_fragment:Kg,project_vertex:Qg,dithering_fragment:jg,dithering_pars_fragment:t1,roughnessmap_fragment:e1,roughnessmap_pars_fragment:n1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:s1,shadowmap_vertex:r1,shadowmask_pars_fragment:o1,skinbase_vertex:a1,skinning_pars_vertex:c1,skinning_vertex:l1,skinnormal_vertex:h1,specularmap_fragment:f1,specularmap_pars_fragment:u1,tonemapping_fragment:d1,tonemapping_pars_fragment:p1,transmission_fragment:m1,transmission_pars_fragment:g1,uv_pars_fragment:_1,uv_pars_vertex:y1,uv_vertex:x1,worldpos_vertex:v1,background_vert:E1,background_frag:M1,backgroundCube_vert:b1,backgroundCube_frag:S1,cube_vert:T1,cube_frag:w1,depth_vert:R1,depth_frag:A1,distanceRGBA_vert:C1,distanceRGBA_frag:P1,equirect_vert:L1,equirect_frag:I1,linedashed_vert:U1,linedashed_frag:D1,meshbasic_vert:N1,meshbasic_frag:H1,meshlambert_vert:O1,meshlambert_frag:F1,meshmatcap_vert:z1,meshmatcap_frag:B1,meshnormal_vert:G1,meshnormal_frag:k1,meshphong_vert:V1,meshphong_frag:W1,meshphysical_vert:X1,meshphysical_frag:q1,meshtoon_vert:Y1,meshtoon_frag:Z1,points_vert:J1,points_frag:$1,shadow_vert:K1,shadow_frag:Q1,sprite_vert:j1,sprite_frag:t2},wt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Oi={basic:{uniforms:ti([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:ti([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:ti([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:ti([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:ti([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:ti([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:ti([wt.points,wt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:ti([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:ti([wt.common,wt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:ti([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:ti([wt.sprite,wt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:ti([wt.common,wt.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:ti([wt.lights,wt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Oi.physical={uniforms:ti([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var _a={r:0,b:0,g:0};function e2(n,t,e,i,s,r,o){let a=new jt(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(p,m){let x=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?e:t).get(y)),y===null?_(a,c):y&&y.isColor&&(_(y,1),x=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===mc)?(h===void 0&&(h=new Ct(new Se(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:Vr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Fe.getTransfer(y.colorSpace)!==Ye,(d!==y||u!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ct(new Re(2,2),new Ui({name:"BackgroundMaterial",uniforms:Vr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(y.colorSpace)!==Ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,m){p.getRGB(_a,_d(n)),i.buffers.color.setClear(_a.r,_a.g,_a.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:g}}function n2(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function d(P,z,X,V,Q){let G=!1;if(o){let q=_(V,X,z);l!==q&&(l=q,f(l.object)),G=m(P,V,X,Q),G&&x(P,V,X,Q)}else{let q=z.wireframe===!0;(l.geometry!==V.id||l.program!==X.id||l.wireframe!==q)&&(l.geometry=V.id,l.program=X.id,l.wireframe=q,G=!0)}Q!==null&&e.update(Q,n.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,I(P,z,X,V),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function _(P,z,X){let V=X.wireframe===!0,Q=a[P.id];Q===void 0&&(Q={},a[P.id]=Q);let G=Q[z.id];G===void 0&&(G={},Q[z.id]=G);let q=G[V];return q===void 0&&(q=p(u()),G[V]=q),q}function p(P){let z=[],X=[],V=[];for(let Q=0;Q<s;Q++)z[Q]=0,X[Q]=0,V[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:V,object:P,attributes:{},index:null}}function m(P,z,X,V){let Q=l.attributes,G=z.attributes,q=0,j=X.getAttributes();for(let ht in j)if(j[ht].location>=0){let st=Q[ht],Et=G[ht];if(Et===void 0&&(ht==="instanceMatrix"&&P.instanceMatrix&&(Et=P.instanceMatrix),ht==="instanceColor"&&P.instanceColor&&(Et=P.instanceColor)),st===void 0||st.attribute!==Et||Et&&st.data!==Et.data)return!0;q++}return l.attributesNum!==q||l.index!==V}function x(P,z,X,V){let Q={},G=z.attributes,q=0,j=X.getAttributes();for(let ht in j)if(j[ht].location>=0){let st=G[ht];st===void 0&&(ht==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),ht==="instanceColor"&&P.instanceColor&&(st=P.instanceColor));let Et={};Et.attribute=st,st&&st.data&&(Et.data=st.data),Q[ht]=Et,q++}l.attributes=Q,l.attributesNum=q,l.index=V}function y(){let P=l.newAttributes;for(let z=0,X=P.length;z<X;z++)P[z]=0}function E(P){A(P,0)}function A(P,z){let X=l.newAttributes,V=l.enabledAttributes,Q=l.attributeDivisors;X[P]=1,V[P]===0&&(n.enableVertexAttribArray(P),V[P]=1),Q[P]!==z&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,z),Q[P]=z)}function w(){let P=l.newAttributes,z=l.enabledAttributes;for(let X=0,V=z.length;X<V;X++)z[X]!==P[X]&&(n.disableVertexAttribArray(X),z[X]=0)}function C(P,z,X,V,Q,G,q){q===!0?n.vertexAttribIPointer(P,z,X,Q,G):n.vertexAttribPointer(P,z,X,V,Q,G)}function I(P,z,X,V){if(i.isWebGL2===!1&&(P.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let Q=V.attributes,G=X.getAttributes(),q=z.defaultAttributeValues;for(let j in G){let ht=G[j];if(ht.location>=0){let J=Q[j];if(J===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let st=J.normalized,Et=J.itemSize,Lt=e.get(J);if(Lt===void 0)continue;let Rt=Lt.buffer,Vt=Lt.type,Zt=Lt.bytesPerElement,Nt=i.isWebGL2===!0&&(Vt===n.INT||Vt===n.UNSIGNED_INT||J.gpuType===rd);if(J.isInterleavedBufferAttribute){let Xt=J.data,U=Xt.stride,yt=J.offset;if(Xt.isInstancedInterleavedBuffer){for(let et=0;et<ht.locationSize;et++)A(ht.location+et,Xt.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let et=0;et<ht.locationSize;et++)E(ht.location+et);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let et=0;et<ht.locationSize;et++)C(ht.location+et,Et/ht.locationSize,Vt,st,U*Zt,(yt+Et/ht.locationSize*et)*Zt,Nt)}else{if(J.isInstancedBufferAttribute){for(let Xt=0;Xt<ht.locationSize;Xt++)A(ht.location+Xt,J.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Xt=0;Xt<ht.locationSize;Xt++)E(ht.location+Xt);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let Xt=0;Xt<ht.locationSize;Xt++)C(ht.location+Xt,Et/ht.locationSize,Vt,st,Et*Zt,Et/ht.locationSize*Xt*Zt,Nt)}}else if(q!==void 0){let st=q[j];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(ht.location,st);break;case 3:n.vertexAttrib3fv(ht.location,st);break;case 4:n.vertexAttrib4fv(ht.location,st);break;default:n.vertexAttrib1fv(ht.location,st)}}}}w()}function M(){Y();for(let P in a){let z=a[P];for(let X in z){let V=z[X];for(let Q in V)g(V[Q].object),delete V[Q];delete z[X]}delete a[P]}}function T(P){if(a[P.id]===void 0)return;let z=a[P.id];for(let X in z){let V=z[X];for(let Q in V)g(V[Q].object),delete V[Q];delete z[X]}delete a[P.id]}function O(P){for(let z in a){let X=a[z];if(X[P.id]===void 0)continue;let V=X[P.id];for(let Q in V)g(V[Q].object),delete V[Q];delete X[P.id]}}function Y(){$(),h=!0,l!==c&&(l=c,f(l.object))}function $(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:$,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:O,initAttributes:y,enableAttribute:E,disableUnusedAttributes:w}}function i2(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,d){n.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,u){if(u===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),e.update(d,r,u)}function l(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function s2(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,E=o||t.has("OES_texture_float"),A=y&&E,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:E,floatVertexTextures:A,maxSamples:w}}function r2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ki,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let x=r?0:i,y=x*4,E=m.clippingState||null;c.value=E,E=h(g,u,y,f);for(let A=0;A!==y;++A)E[A]=e[A];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,E=f;y!==_;++y,E+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function o2(n){let t=new WeakMap;function e(o,a){return a===Pl?o.mapping=zr:a===Ll&&(o.mapping=Br),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pl||a===Ll)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bl(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Za=class extends qa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ir=4,gu=[.125,.215,.35,.446,.526,.582],Zs=20,gl=new Za,_u=new jt,_l=null,yl=0,xl=0,qs=(1+Math.sqrt(5))/2,wr=1/qs,yu=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,qs,wr),new S(0,qs,-wr),new S(wr,0,qs),new S(-wr,0,qs),new S(qs,wr,0),new S(-qs,wr,0)],Ja=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){_l=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_l,yl,xl),t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zr||t.mapping===Br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_l=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:bo,format:Li,colorSpace:ji,depthBuffer:!1},s=xu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a2(r)),this._blurMaterial=c2(r,t,e)}return s}_compileMaterial(t){let e=new Ct(this._lodPlanes[0],t);this._renderer.compile(e,gl)}_sceneToCubeUV(t,e,i,s){let a=new ni(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(_u),h.toneMapping=Ts,h.autoClear=!1;let f=new pe({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),g=new Ct(new Se,f),_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(_u),_=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let y=this._cubeSize;ya(s,x*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===zr||t.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ya(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,gl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yu[(s-1)%yu.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ct(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Zs;p>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zs}`);let m=[],x=0;for(let C=0;C<Zs;++C){let I=C/_,M=Math.exp(-I*I/2);m.push(M),C===0?x+=M:C<p&&(x+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;let E=this._sizeLods[s],A=3*E*(s>y-Ir?s-y+Ir:0),w=4*(this._cubeSize-E);ya(e,A,w,3*E,2*E),c.setRenderTarget(e),c.render(d,gl)}};function a2(n){let t=[],e=[],i=[],s=n,r=n-Ir+1+gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Ir?c=gu[o-n+Ir-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,p=2,m=1,x=new Float32Array(_*g*f),y=new Float32Array(p*g*f),E=new Float32Array(m*g*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,I=w>2?0:-1,M=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];x.set(M,_*g*w),y.set(u,p*g*w);let T=[w,w,w,w,w,w];E.set(T,m*g*w)}let A=new he;A.setAttribute("position",new Ln(x,_)),A.setAttribute("uv",new Ln(y,p)),A.setAttribute("faceIndex",new Ln(E,m)),t.push(A),s>Ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function xu(n,t,e){let i=new ts(n,t,e);return i.texture.mapping=mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ya(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function c2(n,t,e){let i=new Float32Array(Zs),s=new S(0,1,0);return new Ui({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function vu(){return new Ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Eu(){return new Ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function l2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Pl||c===Ll,h=c===zr||c===Br;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new Ja(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new Ja(n));let u=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function h2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function f2(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],n.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(f!==null){let x=f.array;_=f.version;for(let y=0,E=x.length;y<E;y+=3){let A=x[y+0],w=x[y+1],C=x[y+2];u.push(A,w,w,C,C,A)}}else if(g!==void 0){let x=g.array;_=g.version;for(let y=0,E=x.length/3-1;y<E;y+=3){let A=y+0,w=y+1,C=y+2;u.push(A,w,w,C,C,A)}}else return;let p=new(md(u)?Xa:Wa)(u,1);p.version=_;let m=r.get(d);m&&t.remove(m),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function u2(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function h(f,g){n.drawElements(r,g,a,f*c),e.update(g,r,1)}function d(f,g,_){if(_===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,f*c,_),e.update(g,r,_)}function u(f,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(f[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let m=0;for(let x=0;x<_;x++)m+=g[x];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function d2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function p2(n,t){return n[0]-t[0]}function m2(n,t){return Math.abs(t[1])-Math.abs(n[1])}function g2(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Pn,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let P=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",P)};_!==void 0&&_.texture.dispose();let x=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],I=0;x===!0&&(I=1),y===!0&&(I=2),E===!0&&(I=3);let M=h.attributes.position.count*I,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let O=new Float32Array(M*T*4*g),Y=new Va(O,M,T,g);Y.type=Ms,Y.needsUpdate=!0;let $=I*4;for(let z=0;z<g;z++){let X=A[z],V=w[z],Q=C[z],G=M*T*4*z;for(let q=0;q<X.count;q++){let j=q*$;x===!0&&(o.fromBufferAttribute(X,q),O[G+j+0]=o.x,O[G+j+1]=o.y,O[G+j+2]=o.z,O[G+j+3]=0),y===!0&&(o.fromBufferAttribute(V,q),O[G+j+4]=o.x,O[G+j+5]=o.y,O[G+j+6]=o.z,O[G+j+7]=0),E===!0&&(o.fromBufferAttribute(Q,q),O[G+j+8]=o.x,O[G+j+9]=o.y,O[G+j+10]=o.z,O[G+j+11]=Q.itemSize===4?o.w:1)}}_={count:g,texture:Y,size:new mt(M,T)},r.set(h,_),h.addEventListener("dispose",P)}let p=0;for(let x=0;x<u.length;x++)p+=u[x];let m=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let f=u===void 0?0:u.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let y=0;y<f;y++)g[y]=[y,0];i[h.id]=g}for(let y=0;y<f;y++){let E=g[y];E[0]=y,E[1]=u[y]}g.sort(m2);for(let y=0;y<8;y++)y<f&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(p2);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let E=a[y],A=E[0],w=E[1];A!==Number.MAX_SAFE_INTEGER&&w?(_&&h.getAttribute("morphTarget"+y)!==_[A]&&h.setAttribute("morphTarget"+y,_[A]),p&&h.getAttribute("morphNormal"+y)!==p[A]&&h.setAttribute("morphNormal"+y,p[A]),s[y]=w,m+=w):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let x=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",x),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function _2(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var $a=class extends pi{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:$s,h!==$s&&h!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$s&&(i=Es),i===void 0&&h===Gr&&(i=Js),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ei,this.minFilter=c!==void 0?c:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xd=new pi,vd=new $a(1,1);vd.compareFunction=dd;var Ed=new Va,Md=new Fl,bd=new Ya,Mu=[],bu=[],Su=new Float32Array(16),Tu=new Float32Array(9),wu=new Float32Array(4);function Jr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _c(n,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function y2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function x2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function v2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function E2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function M2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;wu.set(i),n.uniformMatrix2fv(this.addr,!1,wu),bn(e,i)}}function b2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;Tu.set(i),n.uniformMatrix3fv(this.addr,!1,Tu),bn(e,i)}}function S2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;Su.set(i),n.uniformMatrix4fv(this.addr,!1,Su),bn(e,i)}}function T2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function R2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function A2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function C2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function P2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function L2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function I2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function U2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?vd:xd;e.setTexture2D(t||r,s)}function D2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Md,s)}function N2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bd,s)}function H2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ed,s)}function O2(n){switch(n){case 5126:return y2;case 35664:return x2;case 35665:return v2;case 35666:return E2;case 35674:return M2;case 35675:return b2;case 35676:return S2;case 5124:case 35670:return T2;case 35667:case 35671:return w2;case 35668:case 35672:return R2;case 35669:case 35673:return A2;case 5125:return C2;case 36294:return P2;case 36295:return L2;case 36296:return I2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return H2}}function F2(n,t){n.uniform1fv(this.addr,t)}function z2(n,t){let e=Jr(t,this.size,2);n.uniform2fv(this.addr,e)}function B2(n,t){let e=Jr(t,this.size,3);n.uniform3fv(this.addr,e)}function G2(n,t){let e=Jr(t,this.size,4);n.uniform4fv(this.addr,e)}function k2(n,t){let e=Jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function V2(n,t){let e=Jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function W2(n,t){let e=Jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function X2(n,t){n.uniform1iv(this.addr,t)}function q2(n,t){n.uniform2iv(this.addr,t)}function Y2(n,t){n.uniform3iv(this.addr,t)}function Z2(n,t){n.uniform4iv(this.addr,t)}function J2(n,t){n.uniform1uiv(this.addr,t)}function $2(n,t){n.uniform2uiv(this.addr,t)}function K2(n,t){n.uniform3uiv(this.addr,t)}function Q2(n,t){n.uniform4uiv(this.addr,t)}function j2(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xd,r[o])}function t_(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Md,r[o])}function e_(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bd,r[o])}function n_(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ed,r[o])}function i_(n){switch(n){case 5126:return F2;case 35664:return z2;case 35665:return B2;case 35666:return G2;case 35674:return k2;case 35675:return V2;case 35676:return W2;case 5124:case 35670:return X2;case 35667:case 35671:return q2;case 35668:case 35672:return Y2;case 35669:case 35673:return Z2;case 5125:return J2;case 36294:return $2;case 36295:return K2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}var Gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=O2(e.type)}},kl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i_(e.type)}},Vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},vl=/(\w+)(\])?(\[|\.)?/g;function Ru(n,t){n.seq.push(t),n.map[t.id]=t}function s_(n,t,e){let i=n.name,s=i.length;for(vl.lastIndex=0;;){let r=vl.exec(i),o=vl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ru(e,l===void 0?new Gl(a,n,t):new kl(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Vl(a),Ru(e,d)),e=d}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);s_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Au(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var r_=37297,o_=0;function a_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function c_(n){let t=Fe.getPrimaries(Fe.workingColorSpace),e=Fe.getPrimaries(n),i;switch(t===e?i="":t===Fa&&e===Oa?i="LinearDisplayP3ToLinearSRGB":t===Oa&&e===Fa&&(i="LinearSRGBToLinearDisplayP3"),n){case ji:case gc:return[i,"LinearTransferOETF"];case ke:case Mh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Cu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+a_(n.getShaderSource(t),o)}else return s}function l_(n,t){let e=c_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function h_(n,t){let e;switch(t){case m0:e="Linear";break;case g0:e="Reinhard";break;case _0:e="OptimizedCineon";break;case y0:e="ACESFilmic";break;case v0:e="AgX";break;case x0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function f_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ur).join(`
`)}function u_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ur).join(`
`)}function d_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function p_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ur(n){return n!==""}function Pu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(n){return n.replace(m_,__)}var g_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function __(n,t){let e=ue[t];if(e===void 0){let i=g_.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wl(e)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(n){return n.replace(y_,x_)}function x_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function v_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===xh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$i&&(t="SHADOWMAP_TYPE_VSM"),t}function E_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case Br:t="ENVMAP_TYPE_CUBE";break;case mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Br&&(t="ENVMAP_MODE_REFRACTION"),t}function b_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case d0:t="ENVMAP_BLENDING_MIX";break;case p0:t="ENVMAP_BLENDING_ADD";break}return t}function S_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function T_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=v_(e),l=E_(e),h=M_(e),d=b_(e),u=S_(e),f=e.isWebGL2?"":f_(e),g=u_(e),_=d_(r),p=s.createProgram(),m,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ur).join(`
`),m.length>0&&(m+=`
`),x=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ur).join(`
`),x.length>0&&(x+=`
`)):(m=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),x=[f,Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ts?"#define TONE_MAPPING":"",e.toneMapping!==Ts?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ts?h_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,l_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),o=Wl(o),o=Pu(o,e),o=Lu(o,e),a=Wl(a),a=Pu(a,e),a=Lu(a,e),o=Iu(o),a=Iu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let E=y+m+o,A=y+x+a,w=Au(s,s.VERTEX_SHADER,E),C=Au(s,s.FRAGMENT_SHADER,A);s.attachShader(p,w),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function I(Y){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(p).trim(),P=s.getShaderInfoLog(w).trim(),z=s.getShaderInfoLog(C).trim(),X=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,C);else{let Q=Cu(s,w,"vertex"),G=Cu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+Q+`
`+G)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(P===""||z==="")&&(V=!1);V&&(Y.diagnostics={runnable:X,programLog:$,vertexShader:{log:P,prefix:m},fragmentShader:{log:z,prefix:x}})}s.deleteShader(w),s.deleteShader(C),M=new Fr(s,p),T=p_(s,p)}let M;this.getUniforms=function(){return M===void 0&&I(this),M};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,r_)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=C,this}var w_=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ql(t),e.set(t,i)),i}},ql=class{constructor(t){this.id=w_++,this.code=t,this.usedTimes=0}};function R_(n,t,e,i,s,r,o){let a=new wo,c=new Xl,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,T,O,Y,$){let P=Y.fog,z=$.geometry,X=M.isMeshStandardMaterial?Y.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),Q=V&&V.mapping===mc?V.image.height:null,G=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=q!==void 0?q.length:0,ht=0;z.morphAttributes.position!==void 0&&(ht=1),z.morphAttributes.normal!==void 0&&(ht=2),z.morphAttributes.color!==void 0&&(ht=3);let J,st,Et,Lt;if(G){let Rn=Oi[G];J=Rn.vertexShader,st=Rn.fragmentShader}else J=M.vertexShader,st=M.fragmentShader,c.update(M),Et=c.getVertexShaderID(M),Lt=c.getFragmentShaderID(M);let Rt=n.getRenderTarget(),Vt=$.isInstancedMesh===!0,Zt=$.isBatchedMesh===!0,Nt=!!M.map,Xt=!!M.matcap,U=!!V,yt=!!M.aoMap,et=!!M.lightMap,_t=!!M.bumpMap,tt=!!M.normalMap,Ut=!!M.displacementMap,At=!!M.emissiveMap,R=!!M.metalnessMap,b=!!M.roughnessMap,W=M.anisotropy>0,dt=M.clearcoat>0,lt=M.iridescence>0,ct=M.sheen>0,Z=M.transmission>0,ft=W&&!!M.anisotropyMap,bt=dt&&!!M.clearcoatMap,Dt=dt&&!!M.clearcoatNormalMap,Ft=dt&&!!M.clearcoatRoughnessMap,at=lt&&!!M.iridescenceMap,oe=lt&&!!M.iridescenceThicknessMap,Yt=ct&&!!M.sheenColorMap,qt=ct&&!!M.sheenRoughnessMap,Wt=!!M.specularMap,Ht=!!M.specularColorMap,ae=!!M.specularIntensityMap,ve=Z&&!!M.transmissionMap,Ge=Z&&!!M.thicknessMap,ce=!!M.gradientMap,Mt=!!M.alphaMap,H=M.alphaTest>0,St=!!M.alphaHash,Tt=!!M.extensions,ee=!!z.attributes.uv1,Kt=!!z.attributes.uv2,Ie=!!z.attributes.uv3,He=Ts;return M.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(He=n.toneMapping),{isWebGL2:h,shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:st,defines:M.defines,customVertexShaderID:Et,customFragmentShaderID:Lt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Zt,instancing:Vt,instancingColor:Vt&&$.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Rt===null?n.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ji,map:Nt,matcap:Xt,envMap:U,envMapMode:U&&V.mapping,envMapCubeUVHeight:Q,aoMap:yt,lightMap:et,bumpMap:_t,normalMap:tt,displacementMap:u&&Ut,emissiveMap:At,normalMapObjectSpace:tt&&M.normalMapType===I0,normalMapTangentSpace:tt&&M.normalMapType===Eh,metalnessMap:R,roughnessMap:b,anisotropy:W,anisotropyMap:ft,clearcoat:dt,clearcoatMap:bt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Ft,iridescence:lt,iridescenceMap:at,iridescenceThicknessMap:oe,sheen:ct,sheenColorMap:Yt,sheenRoughnessMap:qt,specularMap:Wt,specularColorMap:Ht,specularIntensityMap:ae,transmission:Z,transmissionMap:ve,thicknessMap:Ge,gradientMap:ce,opaque:M.transparent===!1&&M.blending===Nr,alphaMap:Mt,alphaTest:H,alphaHash:St,combine:M.combine,mapUv:Nt&&_(M.map.channel),aoMapUv:yt&&_(M.aoMap.channel),lightMapUv:et&&_(M.lightMap.channel),bumpMapUv:_t&&_(M.bumpMap.channel),normalMapUv:tt&&_(M.normalMap.channel),displacementMapUv:Ut&&_(M.displacementMap.channel),emissiveMapUv:At&&_(M.emissiveMap.channel),metalnessMapUv:R&&_(M.metalnessMap.channel),roughnessMapUv:b&&_(M.roughnessMap.channel),anisotropyMapUv:ft&&_(M.anisotropyMap.channel),clearcoatMapUv:bt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&_(M.sheenRoughnessMap.channel),specularMapUv:Wt&&_(M.specularMap.channel),specularColorMapUv:Ht&&_(M.specularColorMap.channel),specularIntensityMapUv:ae&&_(M.specularIntensityMap.channel),transmissionMapUv:ve&&_(M.transmissionMap.channel),thicknessMapUv:Ge&&_(M.thicknessMap.channel),alphaMapUv:Mt&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(tt||W),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:ee,vertexUv2s:Kt,vertexUv3s:Ie,pointsUvs:$.isPoints===!0&&!!z.attributes.uv&&(Nt||Mt),fog:!!P,useFog:M.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:$.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ht,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Nt&&M.map.isVideoTexture===!0&&Fe.getTransfer(M.map.colorSpace)===Ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ee,flipSided:M.side===Jn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Tt&&M.extensions.derivatives===!0,extensionFragDepth:Tt&&M.extensions.fragDepth===!0,extensionDrawBuffers:Tt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Tt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Tt&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)T.push(O),T.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(x(T,M),y(T,M),T.push(n.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function x(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function y(M,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function E(M){let T=g[M.type],O;if(T){let Y=Oi[T];O=gm.clone(Y.uniforms)}else O=M.uniforms;return O}function A(M,T){let O;for(let Y=0,$=l.length;Y<$;Y++){let P=l[Y];if(P.cacheKey===T){O=P,++O.usedTimes;break}}return O===void 0&&(O=new T_(n,T,M,r),l.push(O)),O}function w(M){if(--M.usedTimes===0){let T=l.indexOf(M);l[T]=l[l.length-1],l.pop(),M.destroy()}}function C(M){c.remove(M)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:E,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:l,dispose:I}}function A_(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function C_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Du(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,g,_,p){let m=n[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},n[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),t++,m}function a(d,u,f,g,_,p){let m=o(d,u,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(d,u,f,g,_,p){let m=o(d,u,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||C_),i.length>1&&i.sort(u||Du),s.length>1&&s.sort(u||Du)}function h(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function P_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Nu,n.set(i,[o])):s>=r.length?(o=new Nu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function L_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new jt};break;case"SpotLight":e={position:new S,direction:new S,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new S,halfWidth:new S,halfHeight:new S};break}return n[t.id]=e,e}}}function I_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var U_=0;function D_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function N_(n,t){let e=new L_,i=I_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new S);let r=new S,o=new ze,a=new ze;function c(h,d){let u=0,f=0,g=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let _=0,p=0,m=0,x=0,y=0,E=0,A=0,w=0,C=0,I=0,M=0;h.sort(D_);let T=d===!0?Math.PI:1;for(let Y=0,$=h.length;Y<$;Y++){let P=h[Y],z=P.color,X=P.intensity,V=P.distance,Q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=z.r*X*T,f+=z.g*X*T,g+=z.b*X*T;else if(P.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(P.sh.coefficients[G],X);M++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*T),P.castShadow){let q=P.shadow,j=i.get(P);j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,s.directionalShadow[_]=j,s.directionalShadowMap[_]=Q,s.directionalShadowMatrix[_]=P.shadow.matrix,E++}s.directional[_]=G,_++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(z).multiplyScalar(X*T),G.distance=V,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,s.spot[m]=G;let q=P.shadow;if(P.map&&(s.spotLightMap[C]=P.map,C++,q.updateMatrices(P),P.castShadow&&I++),s.spotLightMatrix[m]=q.matrix,P.castShadow){let j=i.get(P);j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,s.spotShadow[m]=j,s.spotShadowMap[m]=Q,w++}m++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(z).multiplyScalar(X),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),s.rectArea[x]=G,x++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*T),G.distance=P.distance,G.decay=P.decay,P.castShadow){let q=P.shadow,j=i.get(P);j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,s.pointShadow[p]=j,s.pointShadowMap[p]=Q,s.pointShadowMatrix[p]=P.shadow.matrix,A++}s.point[p]=G,p++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(X*T),G.groundColor.copy(P.groundColor).multiplyScalar(X*T),s.hemi[y]=G,y++}}x>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_FLOAT_1,s.rectAreaLTC2=wt.LTC_FLOAT_2):(s.rectAreaLTC1=wt.LTC_HALF_1,s.rectAreaLTC2=wt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_FLOAT_1,s.rectAreaLTC2=wt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_HALF_1,s.rectAreaLTC2=wt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==_||O.pointLength!==p||O.spotLength!==m||O.rectAreaLength!==x||O.hemiLength!==y||O.numDirectionalShadows!==E||O.numPointShadows!==A||O.numSpotShadows!==w||O.numSpotMaps!==C||O.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=x,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=w+C-I,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=M,O.directionalLength=_,O.pointLength=p,O.spotLength=m,O.rectAreaLength=x,O.hemiLength=y,O.numDirectionalShadows=E,O.numPointShadows=A,O.numSpotShadows=w,O.numSpotMaps=C,O.numLightProbes=M,s.version=U_++)}function l(h,d){let u=0,f=0,g=0,_=0,p=0,m=d.matrixWorldInverse;for(let x=0,y=h.length;x<y;x++){let E=h[x];if(E.isDirectionalLight){let A=s.directional[u];A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),u++}else if(E.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let A=s.rectArea[_];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),a.identity(),o.copy(E.matrixWorld),o.premultiply(m),a.extractRotation(o),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let A=s.point[f];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function Hu(n,t){let e=new N_(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function c(d){e.setup(i,d)}function l(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function H_(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Hu(n,t),e.set(r,[c])):o>=a.length?(c=new Hu(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Yl=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`;function z_(n,t,e){let i=new Ro,s=new mt,r=new mt,o=new Pn,a=new Yl({depthPacking:L0}),c=new Zl,l={},h=e.maxTextureSize,d={[As]:Jn,[Jn]:As,[Ee]:Ee},u=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:O_,fragmentShader:F_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ct(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let m=this.type;this.render=function(w,C,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),T=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Ss),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let $=m!==$i&&this.type===$i,P=m===$i&&this.type!==$i;for(let z=0,X=w.length;z<X;z++){let V=w[z],Q=V.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let G=Q.getFrameExtents();if(s.multiply(G),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,Q.mapSize.y=r.y)),Q.map===null||$===!0||P===!0){let j=this.type!==$i?{minFilter:ei,magFilter:ei}:{};Q.map!==null&&Q.map.dispose(),Q.map=new ts(s.x,s.y,j),Q.map.texture.name=V.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let q=Q.getViewportCount();for(let j=0;j<q;j++){let ht=Q.getViewport(j);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),Y.viewport(o),Q.updateMatrices(V,j),i=Q.getFrustum(),E(C,I,Q.camera,V,this.type)}Q.isPointLightShadow!==!0&&this.type===$i&&x(Q,I),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(M,T,O)};function x(w,C){let I=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ts(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,I,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,I,f,_,null)}function y(w,C,I,M){let T=null,O=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)T=O;else if(T=I.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Y=T.uuid,$=C.uuid,P=l[Y];P===void 0&&(P={},l[Y]=P);let z=P[$];z===void 0&&(z=T.clone(),P[$]=z,C.addEventListener("dispose",A)),T=z}if(T.visible=C.visible,T.wireframe=C.wireframe,M===$i?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:d[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,I.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=n.properties.get(T);Y.light=I}return T}function E(w,C,I,M,T){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===$i)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let $=t.update(w),P=w.material;if(Array.isArray(P)){let z=$.groups;for(let X=0,V=z.length;X<V;X++){let Q=z[X],G=P[Q.materialIndex];if(G&&G.visible){let q=y(w,G,M,T);w.onBeforeShadow(n,w,C,I,$,q,Q),n.renderBufferDirect(I,null,$,q,w,Q),w.onAfterShadow(n,w,C,I,$,q,Q)}}}else if(P.visible){let z=y(w,P,M,T);w.onBeforeShadow(n,w,C,I,$,z,null),n.renderBufferDirect(I,null,$,z,w,null),w.onAfterShadow(n,w,C,I,$,z,null)}}let Y=w.children;for(let $=0,P=Y.length;$<P;$++)E(Y[$],C,I,M,T)}function A(w){w.target.removeEventListener("dispose",A);for(let I in l){let M=l[I],T=w.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}function B_(n,t,e){let i=e.isWebGL2;function s(){let H=!1,St=new Pn,Tt=null,ee=new Pn(0,0,0,0);return{setMask:function(Kt){Tt!==Kt&&!H&&(n.colorMask(Kt,Kt,Kt,Kt),Tt=Kt)},setLocked:function(Kt){H=Kt},setClear:function(Kt,Ie,He,ln,Rn){Rn===!0&&(Kt*=ln,Ie*=ln,He*=ln),St.set(Kt,Ie,He,ln),ee.equals(St)===!1&&(n.clearColor(Kt,Ie,He,ln),ee.copy(St))},reset:function(){H=!1,Tt=null,ee.set(-1,0,0,0)}}}function r(){let H=!1,St=null,Tt=null,ee=null;return{setTest:function(Kt){Kt?Zt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(Kt){St!==Kt&&!H&&(n.depthMask(Kt),St=Kt)},setFunc:function(Kt){if(Tt!==Kt){switch(Kt){case o0:n.depthFunc(n.NEVER);break;case a0:n.depthFunc(n.ALWAYS);break;case c0:n.depthFunc(n.LESS);break;case Ua:n.depthFunc(n.LEQUAL);break;case l0:n.depthFunc(n.EQUAL);break;case h0:n.depthFunc(n.GEQUAL);break;case f0:n.depthFunc(n.GREATER);break;case u0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=Kt}},setLocked:function(Kt){H=Kt},setClear:function(Kt){ee!==Kt&&(n.clearDepth(Kt),ee=Kt)},reset:function(){H=!1,St=null,Tt=null,ee=null}}}function o(){let H=!1,St=null,Tt=null,ee=null,Kt=null,Ie=null,He=null,ln=null,Rn=null;return{setTest:function(we){H||(we?Zt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(we){St!==we&&!H&&(n.stencilMask(we),St=we)},setFunc:function(we,hn,Xn){(Tt!==we||ee!==hn||Kt!==Xn)&&(n.stencilFunc(we,hn,Xn),Tt=we,ee=hn,Kt=Xn)},setOp:function(we,hn,Xn){(Ie!==we||He!==hn||ln!==Xn)&&(n.stencilOp(we,hn,Xn),Ie=we,He=hn,ln=Xn)},setLocked:function(we){H=we},setClear:function(we){Rn!==we&&(n.clearStencil(we),Rn=we)},reset:function(){H=!1,St=null,Tt=null,ee=null,Kt=null,Ie=null,He=null,ln=null,Rn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,_=[],p=null,m=!1,x=null,y=null,E=null,A=null,w=null,C=null,I=null,M=new jt(0,0,0),T=0,O=!1,Y=null,$=null,P=null,z=null,X=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,G=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(q)[1]),Q=G>=1):q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Q=G>=2);let j=null,ht={},J=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),Et=new Pn().fromArray(J),Lt=new Pn().fromArray(st);function Rt(H,St,Tt,ee){let Kt=new Uint8Array(4),Ie=n.createTexture();n.bindTexture(H,Ie),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<Tt;He++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(St,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,Kt):n.texImage2D(St+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Kt);return Ie}let Vt={};Vt[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Vt[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Vt[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Vt[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Zt(n.DEPTH_TEST),c.setFunc(Ua),At(!1),R(gf),Zt(n.CULL_FACE),tt(Ss);function Zt(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Nt(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function Xt(H,St){return f[H]!==St?(n.bindFramebuffer(H,St),f[H]=St,i&&(H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=St),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=St)),!0):!1}function U(H,St){let Tt=_,ee=!1;if(H)if(Tt=g.get(St),Tt===void 0&&(Tt=[],g.set(St,Tt)),H.isWebGLMultipleRenderTargets){let Kt=H.texture;if(Tt.length!==Kt.length||Tt[0]!==n.COLOR_ATTACHMENT0){for(let Ie=0,He=Kt.length;Ie<He;Ie++)Tt[Ie]=n.COLOR_ATTACHMENT0+Ie;Tt.length=Kt.length,ee=!0}}else Tt[0]!==n.COLOR_ATTACHMENT0&&(Tt[0]=n.COLOR_ATTACHMENT0,ee=!0);else Tt[0]!==n.BACK&&(Tt[0]=n.BACK,ee=!0);ee&&(e.isWebGL2?n.drawBuffers(Tt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Tt))}function yt(H){return p!==H?(n.useProgram(H),p=H,!0):!1}let et={[Ys]:n.FUNC_ADD,[Xp]:n.FUNC_SUBTRACT,[qp]:n.FUNC_REVERSE_SUBTRACT};if(i)et[vf]=n.MIN,et[Ef]=n.MAX;else{let H=t.get("EXT_blend_minmax");H!==null&&(et[vf]=H.MIN_EXT,et[Ef]=H.MAX_EXT)}let _t={[Yp]:n.ZERO,[Zp]:n.ONE,[Jp]:n.SRC_COLOR,[Al]:n.SRC_ALPHA,[e0]:n.SRC_ALPHA_SATURATE,[jp]:n.DST_COLOR,[Kp]:n.DST_ALPHA,[$p]:n.ONE_MINUS_SRC_COLOR,[Cl]:n.ONE_MINUS_SRC_ALPHA,[t0]:n.ONE_MINUS_DST_COLOR,[Qp]:n.ONE_MINUS_DST_ALPHA,[n0]:n.CONSTANT_COLOR,[i0]:n.ONE_MINUS_CONSTANT_COLOR,[s0]:n.CONSTANT_ALPHA,[r0]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(H,St,Tt,ee,Kt,Ie,He,ln,Rn,we){if(H===Ss){m===!0&&(Nt(n.BLEND),m=!1);return}if(m===!1&&(Zt(n.BLEND),m=!0),H!==Wp){if(H!==x||we!==O){if((y!==Ys||w!==Ys)&&(n.blendEquation(n.FUNC_ADD),y=Ys,w=Ys),we)switch(H){case Nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _f:n.blendFunc(n.ONE,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _f:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,A=null,C=null,I=null,M.set(0,0,0),T=0,x=H,O=we}return}Kt=Kt||St,Ie=Ie||Tt,He=He||ee,(St!==y||Kt!==w)&&(n.blendEquationSeparate(et[St],et[Kt]),y=St,w=Kt),(Tt!==E||ee!==A||Ie!==C||He!==I)&&(n.blendFuncSeparate(_t[Tt],_t[ee],_t[Ie],_t[He]),E=Tt,A=ee,C=Ie,I=He),(ln.equals(M)===!1||Rn!==T)&&(n.blendColor(ln.r,ln.g,ln.b,Rn),M.copy(ln),T=Rn),x=H,O=!1}function Ut(H,St){H.side===Ee?Nt(n.CULL_FACE):Zt(n.CULL_FACE);let Tt=H.side===Jn;St&&(Tt=!Tt),At(Tt),H.blending===Nr&&H.transparent===!1?tt(Ss):tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),a.setMask(H.colorWrite);let ee=H.stencilWrite;l.setTest(ee),ee&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),W(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Zt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(H){Y!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),Y=H)}function R(H){H!==kp?(Zt(n.CULL_FACE),H!==$&&(H===gf?n.cullFace(n.BACK):H===Vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),$=H}function b(H){H!==P&&(Q&&n.lineWidth(H),P=H)}function W(H,St,Tt){H?(Zt(n.POLYGON_OFFSET_FILL),(z!==St||X!==Tt)&&(n.polygonOffset(St,Tt),z=St,X=Tt)):Nt(n.POLYGON_OFFSET_FILL)}function dt(H){H?Zt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function lt(H){H===void 0&&(H=n.TEXTURE0+V-1),j!==H&&(n.activeTexture(H),j=H)}function ct(H,St,Tt){Tt===void 0&&(j===null?Tt=n.TEXTURE0+V-1:Tt=j);let ee=ht[Tt];ee===void 0&&(ee={type:void 0,texture:void 0},ht[Tt]=ee),(ee.type!==H||ee.texture!==St)&&(j!==Tt&&(n.activeTexture(Tt),j=Tt),n.bindTexture(H,St||Vt[H]),ee.type=H,ee.texture=St)}function Z(){let H=ht[j];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ft(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qt(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ht(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(H){Et.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Et.copy(H))}function ve(H){Lt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Lt.copy(H))}function Ge(H,St){let Tt=d.get(St);Tt===void 0&&(Tt=new WeakMap,d.set(St,Tt));let ee=Tt.get(H);ee===void 0&&(ee=n.getUniformBlockIndex(St,H.name),Tt.set(H,ee))}function ce(H,St){let ee=d.get(St).get(H);h.get(St)!==ee&&(n.uniformBlockBinding(St,ee,H.__bindingPointIndex),h.set(St,ee))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,ht={},f={},g=new WeakMap,_=[],p=null,m=!1,x=null,y=null,E=null,A=null,w=null,C=null,I=null,M=new jt(0,0,0),T=0,O=!1,Y=null,$=null,P=null,z=null,X=null,Et.set(0,0,n.canvas.width,n.canvas.height),Lt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Zt,disable:Nt,bindFramebuffer:Xt,drawBuffers:U,useProgram:yt,setBlending:tt,setMaterial:Ut,setFlipSided:At,setCullFace:R,setLineWidth:b,setPolygonOffset:W,setScissorTest:dt,activeTexture:lt,bindTexture:ct,unbindTexture:Z,compressedTexImage2D:ft,compressedTexImage3D:bt,texImage2D:Wt,texImage3D:Ht,updateUBOMapping:Ge,uniformBlockBinding:ce,texStorage2D:Yt,texStorage3D:qt,texSubImage2D:Dt,texSubImage3D:Ft,compressedTexSubImage2D:at,compressedTexSubImage3D:oe,scissor:ae,viewport:ve,reset:Mt}}function G_(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):To("canvas")}function _(R,b,W,dt){let lt=1;if((R.width>dt||R.height>dt)&&(lt=dt/Math.max(R.width,R.height)),lt<1||b===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let ct=b?Ba:Math.floor,Z=ct(lt*R.width),ft=ct(lt*R.height);d===void 0&&(d=g(Z,ft));let bt=W?g(Z,ft):d;return bt.width=Z,bt.height=ft,bt.getContext("2d").drawImage(R,0,0,Z,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Z+"x"+ft+")."),bt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function p(R){return Hl(R.width)&&Hl(R.height)}function m(R){return a?!1:R.wrapS!==Pi||R.wrapT!==Pi||R.minFilter!==ei&&R.minFilter!==vi}function x(R,b){return R.generateMipmaps&&b&&R.minFilter!==ei&&R.minFilter!==vi}function y(R){n.generateMipmap(R)}function E(R,b,W,dt,lt=!1){if(a===!1)return b;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct=b;if(b===n.RED&&(W===n.FLOAT&&(ct=n.R32F),W===n.HALF_FLOAT&&(ct=n.R16F),W===n.UNSIGNED_BYTE&&(ct=n.R8)),b===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ct=n.R8UI),W===n.UNSIGNED_SHORT&&(ct=n.R16UI),W===n.UNSIGNED_INT&&(ct=n.R32UI),W===n.BYTE&&(ct=n.R8I),W===n.SHORT&&(ct=n.R16I),W===n.INT&&(ct=n.R32I)),b===n.RG&&(W===n.FLOAT&&(ct=n.RG32F),W===n.HALF_FLOAT&&(ct=n.RG16F),W===n.UNSIGNED_BYTE&&(ct=n.RG8)),b===n.RGBA){let Z=lt?Ha:Fe.getTransfer(dt);W===n.FLOAT&&(ct=n.RGBA32F),W===n.HALF_FLOAT&&(ct=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ct=Z===Ye?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function A(R,b,W){return x(R,W)===!0||R.isFramebufferTexture&&R.minFilter!==ei&&R.minFilter!==vi?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){return R===ei||R===Mf||R===qc?n.NEAREST:n.LINEAR}function C(R){let b=R.target;b.removeEventListener("dispose",C),M(b),b.isVideoTexture&&h.delete(b)}function I(R){let b=R.target;b.removeEventListener("dispose",I),O(b)}function M(R){let b=i.get(R);if(b.__webglInit===void 0)return;let W=R.source,dt=u.get(W);if(dt){let lt=dt[b.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&T(R),Object.keys(dt).length===0&&u.delete(W)}i.remove(R)}function T(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let W=R.source,dt=u.get(W);delete dt[b.__cacheKey],o.memory.textures--}function O(R){let b=R.texture,W=i.get(R),dt=i.get(b);if(dt.__webglTexture!==void 0&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(W.__webglFramebuffer[lt]))for(let ct=0;ct<W.__webglFramebuffer[lt].length;ct++)n.deleteFramebuffer(W.__webglFramebuffer[lt][ct]);else n.deleteFramebuffer(W.__webglFramebuffer[lt]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[lt])}else{if(Array.isArray(W.__webglFramebuffer))for(let lt=0;lt<W.__webglFramebuffer.length;lt++)n.deleteFramebuffer(W.__webglFramebuffer[lt]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let lt=0;lt<W.__webglColorRenderbuffer.length;lt++)W.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[lt]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let lt=0,ct=b.length;lt<ct;lt++){let Z=i.get(b[lt]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(b[lt])}i.remove(b),i.remove(R)}let Y=0;function $(){Y=0}function P(){let R=Y;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function X(R,b){let W=i.get(R);if(R.isVideoTexture&&Ut(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let dt=R.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Et(W,R,b);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+b)}function V(R,b){let W=i.get(R);if(R.version>0&&W.__version!==R.version){Et(W,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+b)}function Q(R,b){let W=i.get(R);if(R.version>0&&W.__version!==R.version){Et(W,R,b);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+b)}function G(R,b){let W=i.get(R);if(R.version>0&&W.__version!==R.version){Lt(W,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+b)}let q={[Il]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Ul]:n.MIRRORED_REPEAT},j={[ei]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[qc]:n.NEAREST_MIPMAP_LINEAR,[vi]:n.LINEAR,[E0]:n.LINEAR_MIPMAP_NEAREST,[Mo]:n.LINEAR_MIPMAP_LINEAR},ht={[U0]:n.NEVER,[z0]:n.ALWAYS,[D0]:n.LESS,[dd]:n.LEQUAL,[N0]:n.EQUAL,[F0]:n.GEQUAL,[H0]:n.GREATER,[O0]:n.NOTEQUAL};function J(R,b,W){if(W?(n.texParameteri(R,n.TEXTURE_WRAP_S,q[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,q[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,q[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,j[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,j[b.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==Pi||b.wrapT!==Pi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,w(b.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==ei&&b.minFilter!==vi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let dt=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===ei||b.minFilter!==qc&&b.minFilter!==Mo||b.type===Ms&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===bo&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(R,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function st(R,b){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",C));let dt=b.source,lt=u.get(dt);lt===void 0&&(lt={},u.set(dt,lt));let ct=z(b);if(ct!==R.__cacheKey){lt[ct]===void 0&&(lt[ct]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),lt[ct].usedTimes++;let Z=lt[R.__cacheKey];Z!==void 0&&(lt[R.__cacheKey].usedTimes--,Z.usedTimes===0&&T(b)),R.__cacheKey=ct,R.__webglTexture=lt[ct].texture}return W}function Et(R,b,W){let dt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(dt=n.TEXTURE_3D);let lt=st(R,b),ct=b.source;e.bindTexture(dt,R.__webglTexture,n.TEXTURE0+W);let Z=i.get(ct);if(ct.version!==Z.__version||lt===!0){e.activeTexture(n.TEXTURE0+W);let ft=Fe.getPrimaries(Fe.workingColorSpace),bt=b.colorSpace===Ei?null:Fe.getPrimaries(b.colorSpace),Dt=b.colorSpace===Ei||ft===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Ft=m(b)&&p(b.image)===!1,at=_(b.image,Ft,!1,s.maxTextureSize);at=At(b,at);let oe=p(at)||a,Yt=r.convert(b.format,b.colorSpace),qt=r.convert(b.type),Wt=E(b.internalFormat,Yt,qt,b.colorSpace,b.isVideoTexture);J(dt,b,oe);let Ht,ae=b.mipmaps,ve=a&&b.isVideoTexture!==!0&&Wt!==fd,Ge=Z.__version===void 0||lt===!0,ce=A(b,at,oe);if(b.isDepthTexture)Wt=n.DEPTH_COMPONENT,a?b.type===Ms?Wt=n.DEPTH_COMPONENT32F:b.type===Es?Wt=n.DEPTH_COMPONENT24:b.type===Js?Wt=n.DEPTH24_STENCIL8:Wt=n.DEPTH_COMPONENT16:b.type===Ms&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===$s&&Wt===n.DEPTH_COMPONENT&&b.type!==vh&&b.type!==Es&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Es,qt=r.convert(b.type)),b.format===Gr&&Wt===n.DEPTH_COMPONENT&&(Wt=n.DEPTH_STENCIL,b.type!==Js&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Js,qt=r.convert(b.type))),Ge&&(ve?e.texStorage2D(n.TEXTURE_2D,1,Wt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Wt,at.width,at.height,0,Yt,qt,null));else if(b.isDataTexture)if(ae.length>0&&oe){ve&&Ge&&e.texStorage2D(n.TEXTURE_2D,ce,Wt,ae[0].width,ae[0].height);for(let Mt=0,H=ae.length;Mt<H;Mt++)Ht=ae[Mt],ve?e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ht.width,Ht.height,Yt,qt,Ht.data):e.texImage2D(n.TEXTURE_2D,Mt,Wt,Ht.width,Ht.height,0,Yt,qt,Ht.data);b.generateMipmaps=!1}else ve?(Ge&&e.texStorage2D(n.TEXTURE_2D,ce,Wt,at.width,at.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,Yt,qt,at.data)):e.texImage2D(n.TEXTURE_2D,0,Wt,at.width,at.height,0,Yt,qt,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ve&&Ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Wt,ae[0].width,ae[0].height,at.depth);for(let Mt=0,H=ae.length;Mt<H;Mt++)Ht=ae[Mt],b.format!==Li?Yt!==null?ve?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,Ht.width,Ht.height,at.depth,Yt,Ht.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,Wt,Ht.width,Ht.height,at.depth,0,Ht.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,Ht.width,Ht.height,at.depth,Yt,qt,Ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,Wt,Ht.width,Ht.height,at.depth,0,Yt,qt,Ht.data)}else{ve&&Ge&&e.texStorage2D(n.TEXTURE_2D,ce,Wt,ae[0].width,ae[0].height);for(let Mt=0,H=ae.length;Mt<H;Mt++)Ht=ae[Mt],b.format!==Li?Yt!==null?ve?e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,Ht.width,Ht.height,Yt,Ht.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,Wt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ht.width,Ht.height,Yt,qt,Ht.data):e.texImage2D(n.TEXTURE_2D,Mt,Wt,Ht.width,Ht.height,0,Yt,qt,Ht.data)}else if(b.isDataArrayTexture)ve?(Ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Wt,at.width,at.height,at.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Yt,qt,at.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Wt,at.width,at.height,at.depth,0,Yt,qt,at.data);else if(b.isData3DTexture)ve?(Ge&&e.texStorage3D(n.TEXTURE_3D,ce,Wt,at.width,at.height,at.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Yt,qt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Wt,at.width,at.height,at.depth,0,Yt,qt,at.data);else if(b.isFramebufferTexture){if(Ge)if(ve)e.texStorage2D(n.TEXTURE_2D,ce,Wt,at.width,at.height);else{let Mt=at.width,H=at.height;for(let St=0;St<ce;St++)e.texImage2D(n.TEXTURE_2D,St,Wt,Mt,H,0,Yt,qt,null),Mt>>=1,H>>=1}}else if(ae.length>0&&oe){ve&&Ge&&e.texStorage2D(n.TEXTURE_2D,ce,Wt,ae[0].width,ae[0].height);for(let Mt=0,H=ae.length;Mt<H;Mt++)Ht=ae[Mt],ve?e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Yt,qt,Ht):e.texImage2D(n.TEXTURE_2D,Mt,Wt,Yt,qt,Ht);b.generateMipmaps=!1}else ve?(Ge&&e.texStorage2D(n.TEXTURE_2D,ce,Wt,at.width,at.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Yt,qt,at)):e.texImage2D(n.TEXTURE_2D,0,Wt,Yt,qt,at);x(b,oe)&&y(dt),Z.__version=ct.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Lt(R,b,W){if(b.image.length!==6)return;let dt=st(R,b),lt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let ct=i.get(lt);if(lt.version!==ct.__version||dt===!0){e.activeTexture(n.TEXTURE0+W);let Z=Fe.getPrimaries(Fe.workingColorSpace),ft=b.colorSpace===Ei?null:Fe.getPrimaries(b.colorSpace),bt=b.colorSpace===Ei||Z===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ft=b.image[0]&&b.image[0].isDataTexture,at=[];for(let Mt=0;Mt<6;Mt++)!Dt&&!Ft?at[Mt]=_(b.image[Mt],!1,!0,s.maxCubemapSize):at[Mt]=Ft?b.image[Mt].image:b.image[Mt],at[Mt]=At(b,at[Mt]);let oe=at[0],Yt=p(oe)||a,qt=r.convert(b.format,b.colorSpace),Wt=r.convert(b.type),Ht=E(b.internalFormat,qt,Wt,b.colorSpace),ae=a&&b.isVideoTexture!==!0,ve=ct.__version===void 0||dt===!0,Ge=A(b,oe,Yt);J(n.TEXTURE_CUBE_MAP,b,Yt);let ce;if(Dt){ae&&ve&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,Ht,oe.width,oe.height);for(let Mt=0;Mt<6;Mt++){ce=at[Mt].mipmaps;for(let H=0;H<ce.length;H++){let St=ce[H];b.format!==Li?qt!==null?ae?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,0,0,St.width,St.height,qt,St.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,Ht,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,0,0,St.width,St.height,qt,Wt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,Ht,St.width,St.height,0,qt,Wt,St.data)}}}else{ce=b.mipmaps,ae&&ve&&(ce.length>0&&Ge++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,Ht,at[0].width,at[0].height));for(let Mt=0;Mt<6;Mt++)if(Ft){ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,at[Mt].width,at[Mt].height,qt,Wt,at[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Ht,at[Mt].width,at[Mt].height,0,qt,Wt,at[Mt].data);for(let H=0;H<ce.length;H++){let Tt=ce[H].image[Mt].image;ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,0,0,Tt.width,Tt.height,qt,Wt,Tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,Ht,Tt.width,Tt.height,0,qt,Wt,Tt.data)}}else{ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,qt,Wt,at[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Ht,qt,Wt,at[Mt]);for(let H=0;H<ce.length;H++){let St=ce[H];ae?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,0,0,qt,Wt,St.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,Ht,qt,Wt,St.image[Mt])}}}x(b,Yt)&&y(n.TEXTURE_CUBE_MAP),ct.__version=lt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Rt(R,b,W,dt,lt,ct){let Z=r.convert(W.format,W.colorSpace),ft=r.convert(W.type),bt=E(W.internalFormat,Z,ft,W.colorSpace);if(!i.get(b).__hasExternalTextures){let Ft=Math.max(1,b.width>>ct),at=Math.max(1,b.height>>ct);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,ct,bt,Ft,at,b.depth,0,Z,ft,null):e.texImage2D(lt,ct,bt,Ft,at,0,Z,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),tt(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,lt,i.get(W).__webglTexture,0,_t(b)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,lt,i.get(W).__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(R,b,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer&&!b.stencilBuffer){let dt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(W||tt(b)){let lt=b.depthTexture;lt&&lt.isDepthTexture&&(lt.type===Ms?dt=n.DEPTH_COMPONENT32F:lt.type===Es&&(dt=n.DEPTH_COMPONENT24));let ct=_t(b);tt(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,dt,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,dt,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,dt,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(b.depthBuffer&&b.stencilBuffer){let dt=_t(b);W&&tt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,n.DEPTH24_STENCIL8,b.width,b.height):tt(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let dt=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let lt=0;lt<dt.length;lt++){let ct=dt[lt],Z=r.convert(ct.format,ct.colorSpace),ft=r.convert(ct.type),bt=E(ct.internalFormat,Z,ft,ct.colorSpace),Dt=_t(b);W&&tt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,bt,b.width,b.height):tt(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,bt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,bt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let dt=i.get(b.depthTexture).__webglTexture,lt=_t(b);if(b.depthTexture.format===$s)tt(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(b.depthTexture.format===Gr)tt(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Nt(R){let b=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Zt(b.__webglFramebuffer,R)}else if(W){b.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[dt]),b.__webglDepthbuffer[dt]=n.createRenderbuffer(),Vt(b.__webglDepthbuffer[dt],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),Vt(b.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(R,b,W){let dt=i.get(R);b!==void 0&&Rt(dt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Nt(R)}function U(R){let b=R.texture,W=i.get(R),dt=i.get(b);R.addEventListener("dispose",I),R.isWebGLMultipleRenderTargets!==!0&&(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=b.version,o.memory.textures++);let lt=R.isWebGLCubeRenderTarget===!0,ct=R.isWebGLMultipleRenderTargets===!0,Z=p(R)||a;if(lt){W.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(a&&b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[ft]=[];for(let bt=0;bt<b.mipmaps.length;bt++)W.__webglFramebuffer[ft][bt]=n.createFramebuffer()}else W.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)W.__webglFramebuffer[ft]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ct)if(s.drawBuffers){let ft=R.texture;for(let bt=0,Dt=ft.length;bt<Dt;bt++){let Ft=i.get(ft[bt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&tt(R)===!1){let ft=ct?b:[b];W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let bt=0;bt<ft.length;bt++){let Dt=ft[bt];W.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[bt]);let Ft=r.convert(Dt.format,Dt.colorSpace),at=r.convert(Dt.type),oe=E(Dt.internalFormat,Ft,at,Dt.colorSpace,R.isXRRenderTarget===!0),Yt=_t(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,oe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,W.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),J(n.TEXTURE_CUBE_MAP,b,Z);for(let ft=0;ft<6;ft++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)Rt(W.__webglFramebuffer[ft][bt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else Rt(W.__webglFramebuffer[ft],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);x(b,Z)&&y(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ct){let ft=R.texture;for(let bt=0,Dt=ft.length;bt<Dt;bt++){let Ft=ft[bt],at=i.get(Ft);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),J(n.TEXTURE_2D,Ft,Z),Rt(W.__webglFramebuffer,R,Ft,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,0),x(Ft,Z)&&y(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?ft=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,dt.__webglTexture),J(ft,b,Z),a&&b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)Rt(W.__webglFramebuffer[bt],R,b,n.COLOR_ATTACHMENT0,ft,bt);else Rt(W.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,ft,0);x(b,Z)&&y(ft),e.unbindTexture()}R.depthBuffer&&Nt(R)}function yt(R){let b=p(R)||a,W=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let dt=0,lt=W.length;dt<lt;dt++){let ct=W[dt];if(x(ct,b)){let Z=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ft=i.get(ct).__webglTexture;e.bindTexture(Z,ft),y(Z),e.unbindTexture()}}}function et(R){if(a&&R.samples>0&&tt(R)===!1){let b=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],W=R.width,dt=R.height,lt=n.COLOR_BUFFER_BIT,ct=[],Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(R),bt=R.isWebGLMultipleRenderTargets===!0;if(bt)for(let Dt=0;Dt<b.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){ct.push(n.COLOR_ATTACHMENT0+Dt),R.depthBuffer&&ct.push(Z);let Ft=ft.__ignoreDepthValues!==void 0?ft.__ignoreDepthValues:!1;if(Ft===!1&&(R.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),bt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[Dt]),Ft===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Z]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Z])),bt){let at=i.get(b[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,W,dt,0,0,W,dt,lt,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Dt=0;Dt<b.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,ft.__webglColorRenderbuffer[Dt]);let Ft=i.get(b[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}}function _t(R){return Math.min(s.maxSamples,R.samples)}function tt(R){let b=i.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ut(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function At(R,b){let W=R.colorSpace,dt=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Nl||W!==ji&&W!==Ei&&(Fe.getTransfer(W)===Ye?a===!1?t.has("EXT_sRGB")===!0&&dt===Li?(R.format=Nl,R.minFilter=vi,R.generateMipmaps=!1):b=Ga.sRGBToLinear(b):(dt!==Li||lt!==ws)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}this.allocateTextureUnit=P,this.resetTextureUnits=$,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Xt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=tt}function k_(n,t,e){let i=e.isWebGL2;function s(r,o=Ei){let a,c=Fe.getTransfer(o);if(r===ws)return n.UNSIGNED_BYTE;if(r===od)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ad)return n.UNSIGNED_SHORT_5_5_5_1;if(r===M0)return n.BYTE;if(r===b0)return n.SHORT;if(r===vh)return n.UNSIGNED_SHORT;if(r===rd)return n.INT;if(r===Es)return n.UNSIGNED_INT;if(r===Ms)return n.FLOAT;if(r===bo)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===S0)return n.ALPHA;if(r===Li)return n.RGBA;if(r===T0)return n.LUMINANCE;if(r===w0)return n.LUMINANCE_ALPHA;if(r===$s)return n.DEPTH_COMPONENT;if(r===Gr)return n.DEPTH_STENCIL;if(r===Nl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===R0)return n.RED;if(r===cd)return n.RED_INTEGER;if(r===A0)return n.RG;if(r===ld)return n.RG_INTEGER;if(r===hd)return n.RGBA_INTEGER;if(r===Yc||r===Zc||r===Jc||r===$c)if(c===Ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Yc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Jc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$c)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Yc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Jc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$c)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bf||r===Sf||r===Tf||r===wf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===bf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Tf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Rf||r===Af)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Rf)return c===Ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Af)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Cf||r===Pf||r===Lf||r===If||r===Uf||r===Df||r===Nf||r===Hf||r===Of||r===Ff||r===zf||r===Bf||r===Gf||r===kf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Cf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Lf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===If)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Df)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Nf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Of)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ff)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kf)return c===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Kc||r===Vf||r===Wf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Kc)return c===Ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===C0||r===Xf||r===qf||r===Yf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Kc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Xf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===qf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Js?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Jl=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},k=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},V_={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new k,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new k,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new k,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new k;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$l=class extends Cs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,_=e.getContextAttributes(),p=null,m=null,x=[],y=[],E=new mt,A=null,w=new ni;w.layers.enable(1),w.viewport=new Pn;let C=new ni;C.layers.enable(2),C.viewport=new Pn;let I=[w,C],M=new Jl;M.layers.enable(1),M.layers.enable(2);let T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=x[J];return st===void 0&&(st=new xo,x[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=x[J];return st===void 0&&(st=new xo,x[J]=st),st.getGripSpace()},this.getHand=function(J){let st=x[J];return st===void 0&&(st=new xo,x[J]=st),st.getHandSpace()};function Y(J){let st=y.indexOf(J.inputSource);if(st===-1)return;let Et=x[st];Et!==void 0&&(Et.update(J.inputSource,J.frame,l||o),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",P);for(let J=0;J<x.length;J++){let st=y[J];st!==null&&(y[J]=null,x[J].disconnect(st))}T=null,O=null,t.setRenderTarget(p),f=null,u=null,d=null,s=null,m=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",$),s.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let st={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new ts(f.framebufferWidth,f.framebufferHeight,{format:Li,type:ws,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let st=null,Et=null,Lt=null;_.depth&&(Lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=_.stencil?Gr:$s,Et=_.stencil?Js:Es);let Rt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),m=new ts(u.textureWidth,u.textureHeight,{format:Li,type:ws,depthTexture:new $a(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let Vt=t.properties.get(m);Vt.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(J){for(let st=0;st<J.removed.length;st++){let Et=J.removed[st],Lt=y.indexOf(Et);Lt>=0&&(y[Lt]=null,x[Lt].disconnect(Et))}for(let st=0;st<J.added.length;st++){let Et=J.added[st],Lt=y.indexOf(Et);if(Lt===-1){for(let Vt=0;Vt<x.length;Vt++)if(Vt>=y.length){y.push(Et),Lt=Vt;break}else if(y[Vt]===null){y[Vt]=Et,Lt=Vt;break}if(Lt===-1)break}let Rt=x[Lt];Rt&&Rt.connect(Et)}}let z=new S,X=new S;function V(J,st,Et){z.setFromMatrixPosition(st.matrixWorld),X.setFromMatrixPosition(Et.matrixWorld);let Lt=z.distanceTo(X),Rt=st.projectionMatrix.elements,Vt=Et.projectionMatrix.elements,Zt=Rt[14]/(Rt[10]-1),Nt=Rt[14]/(Rt[10]+1),Xt=(Rt[9]+1)/Rt[5],U=(Rt[9]-1)/Rt[5],yt=(Rt[8]-1)/Rt[0],et=(Vt[8]+1)/Vt[0],_t=Zt*yt,tt=Zt*et,Ut=Lt/(-yt+et),At=Ut*-yt;st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(At),J.translateZ(Ut),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let R=Zt+Ut,b=Nt+Ut,W=_t-At,dt=tt+(Lt-At),lt=Xt*Nt/b*R,ct=U*Nt/b*R;J.projectionMatrix.makePerspective(W,dt,lt,ct,R,b),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function Q(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;M.near=C.near=w.near=J.near,M.far=C.far=w.far=J.far,(T!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,O=M.far);let st=J.parent,Et=M.cameras;Q(M,st);for(let Lt=0;Lt<Et.length;Lt++)Q(Et[Lt],st);Et.length===2?V(M,w,C):M.projectionMatrix.copy(w.projectionMatrix),G(J,M,st)};function G(J,st,Et){Et===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=So*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)};let q=null;function j(J,st){if(h=st.getViewerPose(l||o),g=st,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(m,f.framebuffer),t.setRenderTarget(m));let Lt=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,Lt=!0);for(let Rt=0;Rt<Et.length;Rt++){let Vt=Et[Rt],Zt=null;if(f!==null)Zt=f.getViewport(Vt);else{let Xt=d.getViewSubImage(u,Vt);Zt=Xt.viewport,Rt===0&&(t.setRenderTargetTextures(m,Xt.colorTexture,u.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(m))}let Nt=I[Rt];Nt===void 0&&(Nt=new ni,Nt.layers.enable(Rt),Nt.viewport=new Pn,I[Rt]=Nt),Nt.matrix.fromArray(Vt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Vt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Rt===0&&(M.matrix.copy(Nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Lt===!0&&M.cameras.push(Nt)}}for(let Et=0;Et<x.length;Et++){let Lt=y[Et],Rt=x[Et];Lt!==null&&Rt!==void 0&&Rt.update(Lt,st,l||o)}q&&q(J,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}let ht=new yd;ht.setAnimationLoop(j),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}};function W_(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,_d(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X_(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,y){let E=y.program;i.uniformBlockBinding(x,E)}function l(x,y){let E=s[x.id];E===void 0&&(g(x),E=h(x),s[x.id]=E,x.addEventListener("dispose",p));let A=y.program;i.updateUBOMapping(x,A);let w=t.render.frame;r[x.id]!==w&&(u(x),r[x.id]=w)}function h(x){let y=d();x.__bindingPointIndex=y;let E=n.createBuffer(),A=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,E),E}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let y=s[x.id],E=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,C=E.length;w<C;w++){let I=Array.isArray(E[w])?E[w]:[E[w]];for(let M=0,T=I.length;M<T;M++){let O=I[M];if(f(O,w,M,A)===!0){let Y=O.__offset,$=Array.isArray(O.value)?O.value:[O.value],P=0;for(let z=0;z<$.length;z++){let X=$[z],V=_(X);typeof X=="number"||typeof X=="boolean"?(O.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,Y+P,O.__data)):X.isMatrix3?(O.__data[0]=X.elements[0],O.__data[1]=X.elements[1],O.__data[2]=X.elements[2],O.__data[3]=0,O.__data[4]=X.elements[3],O.__data[5]=X.elements[4],O.__data[6]=X.elements[5],O.__data[7]=0,O.__data[8]=X.elements[6],O.__data[9]=X.elements[7],O.__data[10]=X.elements[8],O.__data[11]=0):(X.toArray(O.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,y,E,A){let w=x.value,C=y+"_"+E;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{let I=A[C];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return A[C]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(x){let y=x.uniforms,E=0,A=16;for(let C=0,I=y.length;C<I;C++){let M=Array.isArray(y[C])?y[C]:[y[C]];for(let T=0,O=M.length;T<O;T++){let Y=M[T],$=Array.isArray(Y.value)?Y.value:[Y.value];for(let P=0,z=$.length;P<z;P++){let X=$[P],V=_(X),Q=E%A;Q!==0&&A-Q<V.boundary&&(E+=A-Q),Y.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=E,E+=V.storage}}}let w=E%A;return w>0&&(E+=A-w),x.__size=E,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){let y=x.target;y.removeEventListener("dispose",p);let E=o.indexOf(y.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ao=class{constructor(t={}){let{canvas:e=tm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this._useLegacyLights=!1,this.toneMapping=Ts,this.toneMappingExposure=1;let y=this,E=!1,A=0,w=0,C=null,I=-1,M=null,T=new Pn,O=new Pn,Y=null,$=new jt(0),P=0,z=e.width,X=e.height,V=1,Q=null,G=null,q=new Pn(0,0,z,X),j=new Pn(0,0,z,X),ht=!1,J=new Ro,st=!1,Et=!1,Lt=null,Rt=new ze,Vt=new mt,Zt=new S,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Xt(){return C===null?V:1}let U=i;function yt(v,D){for(let N=0;N<v.length;N++){let B=v[N],F=e.getContext(B,D);if(F!==null)return F}return null}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let D=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&D.shift(),U=yt(D,v),U===null)throw yt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let et,_t,tt,Ut,At,R,b,W,dt,lt,ct,Z,ft,bt,Dt,Ft,at,oe,Yt,qt,Wt,Ht,ae,ve;function Ge(){et=new h2(U),_t=new s2(U,et,t),et.init(_t),Ht=new k_(U,et,_t),tt=new B_(U,et,_t),Ut=new d2(U),At=new A_,R=new G_(U,et,tt,At,_t,Ht,Ut),b=new o2(y),W=new l2(y),dt=new Em(U,_t),ae=new n2(U,et,dt,_t),lt=new f2(U,dt,Ut,ae),ct=new _2(U,lt,dt,Ut),Yt=new g2(U,_t,R),Ft=new r2(At),Z=new R_(y,b,W,et,_t,ae,Ft),ft=new W_(y,At),bt=new P_,Dt=new H_(et,_t),oe=new e2(y,b,W,tt,ct,u,c),at=new z_(y,ct,_t),ve=new X_(U,Ut,_t,tt),qt=new i2(U,et,Ut,_t),Wt=new u2(U,et,Ut,_t),Ut.programs=Z.programs,y.capabilities=_t,y.extensions=et,y.properties=At,y.renderLists=bt,y.shadowMap=at,y.state=tt,y.info=Ut}Ge();let ce=new $l(y,U);this.xr=ce,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=et.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=et.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(v){v!==void 0&&(V=v,this.setSize(z,X,!1))},this.getSize=function(v){return v.set(z,X)},this.setSize=function(v,D,N=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=v,X=D,e.width=Math.floor(v*V),e.height=Math.floor(D*V),N===!0&&(e.style.width=v+"px",e.style.height=D+"px"),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(z*V,X*V).floor()},this.setDrawingBufferSize=function(v,D,N){z=v,X=D,V=N,e.width=Math.floor(v*N),e.height=Math.floor(D*N),this.setViewport(0,0,v,D)},this.getCurrentViewport=function(v){return v.copy(T)},this.getViewport=function(v){return v.copy(q)},this.setViewport=function(v,D,N,B){v.isVector4?q.set(v.x,v.y,v.z,v.w):q.set(v,D,N,B),tt.viewport(T.copy(q).multiplyScalar(V).floor())},this.getScissor=function(v){return v.copy(j)},this.setScissor=function(v,D,N,B){v.isVector4?j.set(v.x,v.y,v.z,v.w):j.set(v,D,N,B),tt.scissor(O.copy(j).multiplyScalar(V).floor())},this.getScissorTest=function(){return ht},this.setScissorTest=function(v){tt.setScissorTest(ht=v)},this.setOpaqueSort=function(v){Q=v},this.setTransparentSort=function(v){G=v},this.getClearColor=function(v){return v.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(v=!0,D=!0,N=!0){let B=0;if(v){let F=!1;if(C!==null){let pt=C.texture.format;F=pt===hd||pt===ld||pt===cd}if(F){let pt=C.texture.type,xt=pt===ws||pt===Es||pt===vh||pt===Js||pt===od||pt===ad,Pt=oe.getClearColor(),Ot=oe.getClearAlpha(),Qt=Pt.r,Jt=Pt.g,ne=Pt.b;xt?(f[0]=Qt,f[1]=Jt,f[2]=ne,f[3]=Ot,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=Qt,g[1]=Jt,g[2]=ne,g[3]=Ot,U.clearBufferiv(U.COLOR,0,g))}else B|=U.COLOR_BUFFER_BIT}D&&(B|=U.DEPTH_BUFFER_BIT),N&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",St,!1),bt.dispose(),Dt.dispose(),At.dispose(),b.dispose(),W.dispose(),ct.dispose(),ae.dispose(),ve.dispose(),Z.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Rn),ce.removeEventListener("sessionend",we),Lt&&(Lt.dispose(),Lt=null),hn.stop()};function Mt(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let v=Ut.autoReset,D=at.enabled,N=at.autoUpdate,B=at.needsUpdate,F=at.type;Ge(),Ut.autoReset=v,at.enabled=D,at.autoUpdate=N,at.needsUpdate=B,at.type=F}function St(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Tt(v){let D=v.target;D.removeEventListener("dispose",Tt),ee(D)}function ee(v){Kt(v),At.remove(v)}function Kt(v){let D=At.get(v).programs;D!==void 0&&(D.forEach(function(N){Z.releaseProgram(N)}),v.isShaderMaterial&&Z.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,N,B,F,pt){D===null&&(D=Nt);let xt=F.isMesh&&F.matrixWorld.determinant()<0,Pt=it(v,D,N,B,F);tt.setMaterial(B,xt);let Ot=N.index,Qt=1;if(B.wireframe===!0){if(Ot=lt.getWireframeAttribute(N),Ot===void 0)return;Qt=2}let Jt=N.drawRange,ne=N.attributes.position,Xe=Jt.start*Qt,mn=(Jt.start+Jt.count)*Qt;pt!==null&&(Xe=Math.max(Xe,pt.start*Qt),mn=Math.min(mn,(pt.start+pt.count)*Qt)),Ot!==null?(Xe=Math.max(Xe,0),mn=Math.min(mn,Ot.count)):ne!=null&&(Xe=Math.max(Xe,0),mn=Math.min(mn,ne.count));let qe=mn-Xe;if(qe<0||qe===1/0)return;ae.setup(F,B,Pt,N,Ot);let qn,be=qt;if(Ot!==null&&(qn=dt.get(Ot),be=Wt,be.setIndex(qn)),F.isMesh)B.wireframe===!0?(tt.setLineWidth(B.wireframeLinewidth*Xt()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(F.isLine){let se=B.linewidth;se===void 0&&(se=1),tt.setLineWidth(se*Xt()),F.isLineSegments?be.setMode(U.LINES):F.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else F.isPoints?be.setMode(U.POINTS):F.isSprite&&be.setMode(U.TRIANGLES);if(F.isBatchedMesh)be.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)be.renderInstances(Xe,qe,F.count);else if(N.isInstancedBufferGeometry){let se=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,hi=Math.min(N.instanceCount,se);be.renderInstances(Xe,qe,hi)}else be.render(Xe,qe)};function Ie(v,D,N){v.transparent===!0&&v.side===Ee&&v.forceSinglePass===!1?(v.side=Jn,v.needsUpdate=!0,lr(v,D,N),v.side=As,v.needsUpdate=!0,lr(v,D,N),v.side=Ee):lr(v,D,N)}this.compile=function(v,D,N=null){N===null&&(N=v),p=Dt.get(N),p.init(),x.push(p),N.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),v!==N&&v.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights(y._useLegacyLights);let B=new Set;return v.traverse(function(F){let pt=F.material;if(pt)if(Array.isArray(pt))for(let xt=0;xt<pt.length;xt++){let Pt=pt[xt];Ie(Pt,N,F),B.add(Pt)}else Ie(pt,N,F),B.add(pt)}),x.pop(),p=null,B},this.compileAsync=function(v,D,N=null){let B=this.compile(v,D,N);return new Promise(F=>{function pt(){if(B.forEach(function(xt){At.get(xt).currentProgram.isReady()&&B.delete(xt)}),B.size===0){F(v);return}setTimeout(pt,10)}et.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let He=null;function ln(v){He&&He(v)}function Rn(){hn.stop()}function we(){hn.start()}let hn=new yd;hn.setAnimationLoop(ln),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(v){He=v,ce.setAnimationLoop(v),v===null?hn.stop():hn.start()},ce.addEventListener("sessionstart",Rn),ce.addEventListener("sessionend",we),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(D),D=ce.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,D,C),p=Dt.get(v,x.length),p.init(),x.push(p),Rt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),J.setFromProjectionMatrix(Rt),Et=this.localClippingEnabled,st=Ft.init(this.clippingPlanes,Et),_=bt.get(v,m.length),_.init(),m.push(_),Xn(v,D,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(Q,G),this.info.render.frame++,st===!0&&Ft.beginShadows();let N=p.state.shadowsArray;if(at.render(N,v,D),st===!0&&Ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),oe.render(_,v),p.setupLights(y._useLegacyLights),D.isArrayCamera){let B=D.cameras;for(let F=0,pt=B.length;F<pt;F++){let xt=B[F];Wc(_,v,xt,xt.viewport)}}else Wc(_,v,D);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),v.isScene===!0&&v.onAfterRender(y,v,D),ae.resetDefaultState(),I=-1,M=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Xn(v,D,N,B){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)N=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)p.pushLight(v),v.castShadow&&p.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||J.intersectsSprite(v)){B&&Zt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Rt);let xt=ct.update(v),Pt=v.material;Pt.visible&&_.push(v,xt,Pt,N,Zt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||J.intersectsObject(v))){let xt=ct.update(v),Pt=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Zt.copy(v.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Zt.copy(xt.boundingSphere.center)),Zt.applyMatrix4(v.matrixWorld).applyMatrix4(Rt)),Array.isArray(Pt)){let Ot=xt.groups;for(let Qt=0,Jt=Ot.length;Qt<Jt;Qt++){let ne=Ot[Qt],Xe=Pt[ne.materialIndex];Xe&&Xe.visible&&_.push(v,xt,Xe,N,Zt.z,ne)}}else Pt.visible&&_.push(v,xt,Pt,N,Zt.z,null)}}let pt=v.children;for(let xt=0,Pt=pt.length;xt<Pt;xt++)Xn(pt[xt],D,N,B)}function Wc(v,D,N,B){let F=v.opaque,pt=v.transmissive,xt=v.transparent;p.setupLightsView(N),st===!0&&Ft.setGlobalState(y.clippingPlanes,N),pt.length>0&&Jo(F,pt,D,N),B&&tt.viewport(T.copy(B)),F.length>0&&ms(F,D,N),pt.length>0&&ms(pt,D,N),xt.length>0&&ms(xt,D,N),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Jo(v,D,N,B){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;let pt=_t.isWebGL2;Lt===null&&(Lt=new ts(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")?bo:ws,minFilter:Mo,samples:pt?4:0})),y.getDrawingBufferSize(Vt),pt?Lt.setSize(Vt.x,Vt.y):Lt.setSize(Ba(Vt.x),Ba(Vt.y));let xt=y.getRenderTarget();y.setRenderTarget(Lt),y.getClearColor($),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear();let Pt=y.toneMapping;y.toneMapping=Ts,ms(v,N,B),R.updateMultisampleRenderTarget(Lt),R.updateRenderTargetMipmap(Lt);let Ot=!1;for(let Qt=0,Jt=D.length;Qt<Jt;Qt++){let ne=D[Qt],Xe=ne.object,mn=ne.geometry,qe=ne.material,qn=ne.group;if(qe.side===Ee&&Xe.layers.test(B.layers)){let be=qe.side;qe.side=Jn,qe.needsUpdate=!0,$o(Xe,N,B,mn,qe,qn),qe.side=be,qe.needsUpdate=!0,Ot=!0}}Ot===!0&&(R.updateMultisampleRenderTarget(Lt),R.updateRenderTargetMipmap(Lt)),y.setRenderTarget(xt),y.setClearColor($,P),y.toneMapping=Pt}function ms(v,D,N){let B=D.isScene===!0?D.overrideMaterial:null;for(let F=0,pt=v.length;F<pt;F++){let xt=v[F],Pt=xt.object,Ot=xt.geometry,Qt=B===null?xt.material:B,Jt=xt.group;Pt.layers.test(N.layers)&&$o(Pt,D,N,Ot,Qt,Jt)}}function $o(v,D,N,B,F,pt){v.onBeforeRender(y,D,N,B,F,pt),v.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(y,D,N,B,v,pt),F.transparent===!0&&F.side===Ee&&F.forceSinglePass===!1?(F.side=Jn,F.needsUpdate=!0,y.renderBufferDirect(N,D,B,F,v,pt),F.side=As,F.needsUpdate=!0,y.renderBufferDirect(N,D,B,F,v,pt),F.side=Ee):y.renderBufferDirect(N,D,B,F,v,pt),v.onAfterRender(y,D,N,B,F,pt)}function lr(v,D,N){D.isScene!==!0&&(D=Nt);let B=At.get(v),F=p.state.lights,pt=p.state.shadowsArray,xt=F.state.version,Pt=Z.getParameters(v,F.state,pt,D,N),Ot=Z.getProgramCacheKey(Pt),Qt=B.programs;B.environment=v.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(v.isMeshStandardMaterial?W:b).get(v.envMap||B.environment),Qt===void 0&&(v.addEventListener("dispose",Tt),Qt=new Map,B.programs=Qt);let Jt=Qt.get(Ot);if(Jt!==void 0){if(B.currentProgram===Jt&&B.lightsStateVersion===xt)return rt(v,Pt),Jt}else Pt.uniforms=Z.getUniforms(v),v.onBuild(N,Pt,y),v.onBeforeCompile(Pt,y),Jt=Z.acquireProgram(Pt,Ot),Qt.set(Ot,Jt),B.uniforms=Pt.uniforms;let ne=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(ne.clippingPlanes=Ft.uniform),rt(v,Pt),B.needsLights=ut(v),B.lightsStateVersion=xt,B.needsLights&&(ne.ambientLightColor.value=F.state.ambient,ne.lightProbe.value=F.state.probe,ne.directionalLights.value=F.state.directional,ne.directionalLightShadows.value=F.state.directionalShadow,ne.spotLights.value=F.state.spot,ne.spotLightShadows.value=F.state.spotShadow,ne.rectAreaLights.value=F.state.rectArea,ne.ltc_1.value=F.state.rectAreaLTC1,ne.ltc_2.value=F.state.rectAreaLTC2,ne.pointLights.value=F.state.point,ne.pointLightShadows.value=F.state.pointShadow,ne.hemisphereLights.value=F.state.hemi,ne.directionalShadowMap.value=F.state.directionalShadowMap,ne.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ne.spotShadowMap.value=F.state.spotShadowMap,ne.spotLightMatrix.value=F.state.spotLightMatrix,ne.spotLightMap.value=F.state.spotLightMap,ne.pointShadowMap.value=F.state.pointShadowMap,ne.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Jt,B.uniformsList=null,Jt}function L(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Fr.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function rt(v,D){let N=At.get(v);N.outputColorSpace=D.outputColorSpace,N.batching=D.batching,N.instancing=D.instancing,N.instancingColor=D.instancingColor,N.skinning=D.skinning,N.morphTargets=D.morphTargets,N.morphNormals=D.morphNormals,N.morphColors=D.morphColors,N.morphTargetsCount=D.morphTargetsCount,N.numClippingPlanes=D.numClippingPlanes,N.numIntersection=D.numClipIntersection,N.vertexAlphas=D.vertexAlphas,N.vertexTangents=D.vertexTangents,N.toneMapping=D.toneMapping}function it(v,D,N,B,F){D.isScene!==!0&&(D=Nt),R.resetTextureUnits();let pt=D.fog,xt=B.isMeshStandardMaterial?D.environment:null,Pt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ji,Ot=(B.isMeshStandardMaterial?W:b).get(B.envMap||xt),Qt=B.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Jt=!!N.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),ne=!!N.morphAttributes.position,Xe=!!N.morphAttributes.normal,mn=!!N.morphAttributes.color,qe=Ts;B.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(qe=y.toneMapping);let qn=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,be=qn!==void 0?qn.length:0,se=At.get(B),hi=p.state.lights;if(st===!0&&(Et===!0||v!==M)){let yi=v===M&&B.id===I;Ft.setState(B,v,yi)}let Ue=!1;B.version===se.__version?(se.needsLights&&se.lightsStateVersion!==hi.state.version||se.outputColorSpace!==Pt||F.isBatchedMesh&&se.batching===!1||!F.isBatchedMesh&&se.batching===!0||F.isInstancedMesh&&se.instancing===!1||!F.isInstancedMesh&&se.instancing===!0||F.isSkinnedMesh&&se.skinning===!1||!F.isSkinnedMesh&&se.skinning===!0||F.isInstancedMesh&&se.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&se.instancingColor===!1&&F.instanceColor!==null||se.envMap!==Ot||B.fog===!0&&se.fog!==pt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Ft.numPlanes||se.numIntersection!==Ft.numIntersection)||se.vertexAlphas!==Qt||se.vertexTangents!==Jt||se.morphTargets!==ne||se.morphNormals!==Xe||se.morphColors!==mn||se.toneMapping!==qe||_t.isWebGL2===!0&&se.morphTargetsCount!==be)&&(Ue=!0):(Ue=!0,se.__version=B.version);let fi=se.currentProgram;Ue===!0&&(fi=lr(B,D,F));let Vi=!1,Wi=!1,hr=!1,sn=fi.getUniforms(),wi=se.uniforms;if(tt.useProgram(fi.program)&&(Vi=!0,Wi=!0,hr=!0),B.id!==I&&(I=B.id,Wi=!0),Vi||M!==v){sn.setValue(U,"projectionMatrix",v.projectionMatrix),sn.setValue(U,"viewMatrix",v.matrixWorldInverse);let yi=sn.map.cameraPosition;yi!==void 0&&yi.setValue(U,Zt.setFromMatrixPosition(v.matrixWorld)),_t.logarithmicDepthBuffer&&sn.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&sn.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,Wi=!0,hr=!0)}if(F.isSkinnedMesh){sn.setOptional(U,F,"bindMatrix"),sn.setOptional(U,F,"bindMatrixInverse");let yi=F.skeleton;yi&&(_t.floatVertexTextures?(yi.boneTexture===null&&yi.computeBoneTexture(),sn.setValue(U,"boneTexture",yi.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}F.isBatchedMesh&&(sn.setOptional(U,F,"batchingTexture"),sn.setValue(U,"batchingTexture",F._matricesTexture,R));let Hi=N.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0&&_t.isWebGL2===!0)&&Yt.update(F,N,fi),(Wi||se.receiveShadow!==F.receiveShadow)&&(se.receiveShadow=F.receiveShadow,sn.setValue(U,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(wi.envMap.value=Ot,wi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Wi&&(sn.setValue(U,"toneMappingExposure",y.toneMappingExposure),se.needsLights&&nt(wi,hr),pt&&B.fog===!0&&ft.refreshFogUniforms(wi,pt),ft.refreshMaterialUniforms(wi,B,V,X,Lt),Fr.upload(U,L(se),wi,R)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Fr.upload(U,L(se),wi,R),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&sn.setValue(U,"center",F.center),sn.setValue(U,"modelViewMatrix",F.modelViewMatrix),sn.setValue(U,"normalMatrix",F.normalMatrix),sn.setValue(U,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let yi=B.uniformsGroups;for(let Xc=0,Gp=yi.length;Xc<Gp;Xc++)if(_t.isWebGL2){let mf=yi[Xc];ve.update(mf,fi),ve.bind(mf,fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return fi}function nt(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function ut(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(v,D,N){At.get(v.texture).__webglTexture=D,At.get(v.depthTexture).__webglTexture=N;let B=At.get(v);B.__hasExternalTextures=!0,B.__hasExternalTextures&&(B.__autoAllocateDepthBuffer=N===void 0,B.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(v,D){let N=At.get(v);N.__webglFramebuffer=D,N.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,N=0){C=v,A=D,w=N;let B=!0,F=null,pt=!1,xt=!1;if(v){let Ot=At.get(v);Ot.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(U.FRAMEBUFFER,null),B=!1):Ot.__webglFramebuffer===void 0?R.setupRenderTarget(v):Ot.__hasExternalTextures&&R.rebindTextures(v,At.get(v.texture).__webglTexture,At.get(v.depthTexture).__webglTexture);let Qt=v.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(xt=!0);let Jt=At.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Jt[D])?F=Jt[D][N]:F=Jt[D],pt=!0):_t.isWebGL2&&v.samples>0&&R.useMultisampledRTT(v)===!1?F=At.get(v).__webglMultisampledFramebuffer:Array.isArray(Jt)?F=Jt[N]:F=Jt,T.copy(v.viewport),O.copy(v.scissor),Y=v.scissorTest}else T.copy(q).multiplyScalar(V).floor(),O.copy(j).multiplyScalar(V).floor(),Y=ht;if(tt.bindFramebuffer(U.FRAMEBUFFER,F)&&_t.drawBuffers&&B&&tt.drawBuffers(v,F),tt.viewport(T),tt.scissor(O),tt.setScissorTest(Y),pt){let Ot=At.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ot.__webglTexture,N)}else if(xt){let Ot=At.get(v.texture),Qt=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,N||0,Qt)}I=-1},this.readRenderTargetPixels=function(v,D,N,B,F,pt,xt){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=At.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xt!==void 0&&(Pt=Pt[xt]),Pt){tt.bindFramebuffer(U.FRAMEBUFFER,Pt);try{let Ot=v.texture,Qt=Ot.format,Jt=Ot.type;if(Qt!==Li&&Ht.convert(Qt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ne=Jt===bo&&(et.has("EXT_color_buffer_half_float")||_t.isWebGL2&&et.has("EXT_color_buffer_float"));if(Jt!==ws&&Ht.convert(Jt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Jt===Ms&&(_t.isWebGL2||et.has("OES_texture_float")||et.has("WEBGL_color_buffer_float")))&&!ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-B&&N>=0&&N<=v.height-F&&U.readPixels(D,N,B,F,Ht.convert(Qt),Ht.convert(Jt),pt)}finally{let Ot=C!==null?At.get(C).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(v,D,N=0){let B=Math.pow(2,-N),F=Math.floor(D.image.width*B),pt=Math.floor(D.image.height*B);R.setTexture2D(D,0),U.copyTexSubImage2D(U.TEXTURE_2D,N,0,0,v.x,v.y,F,pt),tt.unbindTexture()},this.copyTextureToTexture=function(v,D,N,B=0){let F=D.image.width,pt=D.image.height,xt=Ht.convert(N.format),Pt=Ht.convert(N.type);R.setTexture2D(N,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment),D.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,B,v.x,v.y,F,pt,xt,Pt,D.image.data):D.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,B,v.x,v.y,D.mipmaps[0].width,D.mipmaps[0].height,xt,D.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,B,v.x,v.y,xt,Pt,D.image),B===0&&N.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(v,D,N,B,F=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let pt=v.max.x-v.min.x+1,xt=v.max.y-v.min.y+1,Pt=v.max.z-v.min.z+1,Ot=Ht.convert(B.format),Qt=Ht.convert(B.type),Jt;if(B.isData3DTexture)R.setTexture3D(B,0),Jt=U.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)R.setTexture2DArray(B,0),Jt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let ne=U.getParameter(U.UNPACK_ROW_LENGTH),Xe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),mn=U.getParameter(U.UNPACK_SKIP_PIXELS),qe=U.getParameter(U.UNPACK_SKIP_ROWS),qn=U.getParameter(U.UNPACK_SKIP_IMAGES),be=N.isCompressedTexture?N.mipmaps[F]:N.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,v.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,v.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,v.min.z),N.isDataTexture||N.isData3DTexture?U.texSubImage3D(Jt,F,D.x,D.y,D.z,pt,xt,Pt,Ot,Qt,be.data):N.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(Jt,F,D.x,D.y,D.z,pt,xt,Pt,Ot,be.data)):U.texSubImage3D(Jt,F,D.x,D.y,D.z,pt,xt,Pt,Ot,Qt,be),U.pixelStorei(U.UNPACK_ROW_LENGTH,ne),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,qe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qn),F===0&&B.generateMipmaps&&U.generateMipmap(Jt),tt.unbindTexture()},this.initTexture=function(v){v.isCubeTexture?R.setTextureCube(v,0):v.isData3DTexture?R.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?R.setTexture2DArray(v,0):R.setTexture2D(v,0),tt.unbindTexture()},this.resetState=function(){A=0,w=0,C=null,tt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Mh?"display-p3":"srgb",e.unpackColorSpace=Fe.workingColorSpace===gc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ke?Ks:ud}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ks?ke:ji}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Kl=class extends Ao{};Kl.prototype.isWebGL1Renderer=!0;var Ka=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Ql=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jn=new S,Qa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)jn.fromBufferAttribute(this,e),jn.applyMatrix4(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)jn.fromBufferAttribute(this,e),jn.applyNormalMatrix(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)jn.fromBufferAttribute(this,e),jn.transformDirection(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qs=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rr,fo=new S,Ar=new S,Cr=new S,Pr=new mt,uo=new mt,Sd=new ze,xa=new S,po=new S,va=new S,Ou=new mt,El=new mt,Fu=new mt,Wr=class extends _n{constructor(t=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ql(e,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new Qa(i,3,0,!1)),Rr.setAttribute("uv",new Qa(i,2,3,!1))}this.geometry=Rr,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),Sd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Cr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ea(xa.set(-.5,-.5,0),Cr,o,Ar,s,r),Ea(po.set(.5,-.5,0),Cr,o,Ar,s,r),Ea(va.set(.5,.5,0),Cr,o,Ar,s,r),Ou.set(0,0),El.set(1,0),Fu.set(1,1);let a=t.ray.intersectTriangle(xa,po,va,!1,fo);if(a===null&&(Ea(po.set(-.5,.5,0),Cr,o,Ar,s,r),El.set(0,1),a=t.ray.intersectTriangle(xa,va,po,!1,fo),a===null))return;let c=t.ray.origin.distanceTo(fo);c<t.near||c>t.far||e.push({distance:c,point:fo.clone(),uv:bs.getInterpolation(fo,xa,po,va,Ou,El,Fu,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ea(n,t,e,i,s,r){Pr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(uo.x=r*Pr.x-s*Pr.y,uo.y=s*Pr.x+r*Pr.y):uo.copy(Pr),n.copy(t),n.x+=uo.x,n.y+=uo.y,n.applyMatrix4(Sd)}var ja=class extends Ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new ze,zu=new ze,Ma=[],Bu=new Mi,q_=new ze,mo=new Ct,go=new es,Co=class extends Ct{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ja(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),Bu.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),go.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(i),t.ray.intersectsSphere(go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),zu.multiplyMatrices(i,Lr),mo.matrixWorld=zu,mo.raycast(t,Ma);for(let o=0,a=Ma.length;o<a;o++){let c=Ma[o];c.instanceId=r,c.object=this,e.push(c)}Ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ja(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var In=class extends Ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gu=new S,ku=new S,Vu=new ze,Ml=new kr,ba=new es,ri=class extends _n{constructor(t=new he,e=new In){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Gu.fromBufferAttribute(e,s-1),ku.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Gu.distanceTo(ku);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Vu.copy(s).invert(),Ml.copy(t.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new S,h=new S,d=new S,u=new S,f=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let y=m,E=x-1;y<E;y+=f){let A=g.getX(y),w=g.getX(y+1);if(l.fromBufferAttribute(p,A),h.fromBufferAttribute(p,w),Ml.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let I=t.ray.origin.distanceTo(u);I<t.near||I>t.far||e.push({distance:I,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let y=m,E=x-1;y<E;y+=f){if(l.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),Ml.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let w=t.ray.origin.distanceTo(u);w<t.near||w>t.far||e.push({distance:w,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Wu=new S,Xu=new S,is=class extends ri{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Wu.fromBufferAttribute(e,s),Xu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wu.distanceTo(Xu);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Po=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qu=new ze,jl=new kr,Sa=new es,Ta=new S,tc=class extends _n{constructor(t=new he,e=new Po){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;qu.copy(s).invert(),jl.copy(t.ray).applyMatrix4(qu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,_=f;g<_;g++){let p=l.getX(g);Ta.fromBufferAttribute(d,p),Yu(Ta,p,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)Ta.fromBufferAttribute(d,g),Yu(Ta,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yu(n,t,e,i,s,r,o){let a=jl.distanceSqToPoint(n);if(a<e){let c=new S;jl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Bi=class extends pi{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new mt:new S);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new S,s=[],r=[],o=[],a=new S,c=new ze;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new S)}r[0]=new S,o[0]=new S;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Cn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Cn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lo=class extends bi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},th=class extends Lo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var wa=new S,bl=new Th,Sl=new Th,Tl=new Th,Sn=class extends bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new S){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(wa.subVectors(s[0],s[1]).add(s[0]),l=wa);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),bl.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,p),Sl.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,p),Tl.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Sl.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Tl.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(bl.calc(c),Sl.calc(c),Tl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new S().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Y_(n,t){let e=1-n;return e*e*t}function Z_(n,t){return 2*(1-n)*n*t}function J_(n,t){return n*n*t}function vo(n,t,e,i){return Y_(n,t)+Z_(n,e)+J_(n,i)}function $_(n,t){let e=1-n;return e*e*e*t}function K_(n,t){let e=1-n;return 3*e*e*n*t}function Q_(n,t){return 3*(1-n)*n*n*t}function j_(n,t){return n*n*n*t}function Eo(n,t,e,i,s){return $_(n,t)+K_(n,e)+Q_(n,i)+j_(n,s)}var ec=class extends bi{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eh=class extends bi{constructor(t=new S,e=new S,i=new S,s=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new S){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y),Eo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nc=class extends bi{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends bi{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends bi{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends bi{constructor(t=new S,e=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new S){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y),vo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Zu(a,c.x,l.x,h.x,d.x),Zu(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:Sn,CubicBezierCurve:ec,CubicBezierCurve3:eh,EllipseCurve:Lo,LineCurve:nc,LineCurve3:nh,QuadraticBezierCurve:ic,QuadraticBezierCurve3:sc,SplineCurve:rc}),ih=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new oc[s.type]().fromJSON(s))}return this}},Io=class extends ih{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new nc(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ic(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ec(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new rc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Lo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},js=class n extends he{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Cn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new S,u=new mt,f=new S,g=new S,_=new S,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){let y=i+x*h*s,E=Math.sin(y),A=Math.cos(y);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*E,d.y=t[w].y,d.z=t[w].x*A,o.push(d.x,d.y,d.z),u.x=x/e,u.y=w/(t.length-1),a.push(u.x,u.y);let C=c[3*w+0]*E,I=c[3*w+1],M=c[3*w+0]*A;l.push(C,I,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let E=y+x*t.length,A=E,w=E+t.length,C=E+t.length+1,I=E+1;r.push(A,w,I),r.push(C,I,w)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},oi=class n extends js{constructor(t=1,e=1,i=4,s=8){let r=new Io;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},ss=class n extends he{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new S,h=new mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gt=class n extends he{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=i/2,m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function x(){let E=new S,A=new S,w=0,C=(e-t)/i;for(let I=0;I<=r;I++){let M=[],T=I/r,O=T*(e-t)+t;for(let Y=0;Y<=s;Y++){let $=Y/s,P=$*c+a,z=Math.sin(P),X=Math.cos(P);A.x=O*z,A.y=-T*i+p,A.z=O*X,d.push(A.x,A.y,A.z),E.set(z,C,X).normalize(),u.push(E.x,E.y,E.z),f.push($,1-T),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let T=_[M][I],O=_[M+1][I],Y=_[M+1][I+1],$=_[M][I+1];h.push(T,O,$),h.push(O,Y,$),w+=6}l.addGroup(m,w,0),m+=w}function y(E){let A=g,w=new mt,C=new S,I=0,M=E===!0?t:e,T=E===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,p*T,0),u.push(0,T,0),f.push(.5,.5),g++;let O=g;for(let Y=0;Y<=s;Y++){let P=Y/s*c+a,z=Math.cos(P),X=Math.sin(P);C.x=M*X,C.y=p*T,C.z=M*z,d.push(C.x,C.y,C.z),u.push(0,T,0),w.x=z*.5+.5,w.y=X*.5*T+.5,f.push(w.x,w.y),g++}for(let Y=0;Y<s;Y++){let $=A+Y,P=O+Y;E===!0?h.push(P,P+1,$):h.push(P+1,P,$),I+=3}l.addGroup(m,I,E===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},De=class n extends Gt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ac=class n extends he{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new S,E=new S,A=new S;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],E),f(e[w+2],A),c(y,E,A,x)}function c(x,y,E,A){let w=A+1,C=[];for(let I=0;I<=w;I++){C[I]=[];let M=x.clone().lerp(E,I/w),T=y.clone().lerp(E,I/w),O=w-I;for(let Y=0;Y<=O;Y++)Y===0&&I===w?C[I][Y]=M:C[I][Y]=M.clone().lerp(T,Y/O)}for(let I=0;I<w;I++)for(let M=0;M<2*(w-I)-1;M++){let T=Math.floor(M/2);M%2===0?(u(C[I][T+1]),u(C[I+1][T]),u(C[I][T])):(u(C[I][T+1]),u(C[I+1][T+1]),u(C[I+1][T]))}}function l(x){let y=new S;for(let E=0;E<r.length;E+=3)y.x=r[E+0],y.y=r[E+1],y.z=r[E+2],y.normalize().multiplyScalar(x),r[E+0]=y.x,r[E+1]=y.y,r[E+2]=y.z}function h(){let x=new S;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let E=p(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;o.push(E,1-A)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let y=o[x+0],E=o[x+2],A=o[x+4],w=Math.max(y,E,A),C=Math.min(y,E,A);w>.9&&C<.1&&(y<.2&&(o[x+0]+=1),E<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){let E=x*3;y.x=t[E+0],y.y=t[E+1],y.z=t[E+2]}function g(){let x=new S,y=new S,E=new S,A=new S,w=new mt,C=new mt,I=new mt;for(let M=0,T=0;M<r.length;M+=9,T+=6){x.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),E.set(r[M+6],r[M+7],r[M+8]),w.set(o[T+0],o[T+1]),C.set(o[T+2],o[T+3]),I.set(o[T+4],o[T+5]),A.copy(x).add(y).add(E).divideScalar(3);let O=p(A);_(w,T+0,x,O),_(C,T+2,y,O),_(I,T+4,E,O)}}function _(x,y,E,A){A<0&&x.x===1&&(o[y]=x.x-1),E.x===0&&E.z===0&&(o[y]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},cc=class n extends ac{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ra=new S,Aa=new S,wl=new S,Ca=new bs,Xr=class extends he{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Hr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:p,c:m}=Ca;if(_.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Ca.getNormal(wl),d[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){let y=(x+1)%3,E=d[x],A=d[y],w=Ca[h[x]],C=Ca[h[y]],I=`${E}_${A}`,M=`${A}_${E}`;M in u&&u[M]?(wl.dot(u[M].normal)<=r&&(f.push(w.x,w.y,w.z),f.push(C.x,C.y,C.z)),u[M]=null):I in u||(u[I]={index0:l[x],index1:l[y],normal:wl.clone()})}}for(let g in u)if(u[g]){let{index0:_,index1:p}=u[g];Ra.fromBufferAttribute(a,_),Aa.fromBufferAttribute(a,p),f.push(Ra.x,Ra.y,Ra.z),f.push(Aa.x,Aa.y,Aa.z)}this.setAttribute("position",new $t(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Pe=class extends Io{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Io().fromJSON(s))}return this}},ty={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Td(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,u,f;if(i&&(r=ry(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)d=n[g],u=n[g+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Uo(r,o,e,a,c,f,0),o}};function Td(n,t,e,i,s){let r,o;if(s===gy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Ju(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Ju(r,n[r],n[r+1],o);return o&&yc(o,o.next)&&(No(o),o=o.next),o}function tr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(yc(e,e.next)||je(e.prev,e,e.next)===0)){if(No(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Uo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&hy(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ny(n,i,s,r):ey(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),No(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=iy(tr(n),t,e),Uo(n,t,e,i,s,r,2)):o===2&&sy(n,t,e,i,s,r):Uo(tr(n),t,e,i,s,r,1);break}}}function ey(n){let t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Dr(s,a,r,c,o,l,g.x,g.y)&&je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ny(n,t,e,i){let s=n.prev,r=n,o=n.next;if(je(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,_=a>c?a>l?a:l:c>l?c:l,p=h>d?h>u?h:u:d>u?d:u,m=sh(f,g,t,e,i),x=sh(_,p,t,e,i),y=n.prevZ,E=n.nextZ;for(;y&&y.z>=m&&E&&E.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Dr(a,h,c,d,l,u,y.x,y.y)&&je(y.prev,y,y.next)>=0||(y=y.prevZ,E.x>=f&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Dr(a,h,c,d,l,u,E.x,E.y)&&je(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Dr(a,h,c,d,l,u,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;E&&E.z<=x;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Dr(a,h,c,d,l,u,E.x,E.y)&&je(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function iy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!yc(s,r)&&wd(s,i,i.next,r)&&Do(s,r)&&Do(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),No(i),No(i.next),i=n=r),i=i.next}while(i!==n);return tr(i)}function sy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dy(o,a)){let c=Rd(o,a);o=tr(o,o.next),c=tr(c,c.next),Uo(o,t,e,i,s,r,0),Uo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ry(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Td(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(uy(l));for(s.sort(oy),r=0;r<s.length;r++)e=ay(s[r],e);return e}function oy(n,t){return n.x-t.x}function ay(n,t){let e=cy(n,t);if(!e)return t;let i=Rd(e,n);return tr(i,i.next),tr(e,e.next)}function cy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Dr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Do(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&ly(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function ly(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function hy(n,t,e,i){let s=n;do s.z===0&&(s.z=sh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fy(s)}function fy(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function sh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function uy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Dr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function dy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!py(n,t)&&(Do(n,t)&&Do(t,n)&&my(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||yc(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function yc(n,t){return n.x===t.x&&n.y===t.y}function wd(n,t,e,i){let s=La(je(n,t,e)),r=La(je(n,t,i)),o=La(je(e,i,n)),a=La(je(e,i,t));return!!(s!==r&&o!==a||s===0&&Pa(n,e,t)||r===0&&Pa(n,i,t)||o===0&&Pa(e,n,i)||a===0&&Pa(e,t,i))}function Pa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function La(n){return n>0?1:n<0?-1:0}function py(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Do(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function my(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Rd(n,t){let e=new rh(n.i,n.x,n.y),i=new rh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ju(n,t,e,i){let s=new rh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function No(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Rs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];$u(t),Ku(i,t);let o=t.length;e.forEach($u);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ku(i,e[c]);let a=ty.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $u(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ku(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ke=class n extends he{constructor(t=new Pe([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:_y,y,E=!1,A,w,C,I;m&&(y=m.getSpacedPoints(h),E=!0,u=!1,A=m.computeFrenetFrames(h,!1),w=new S,C=new S,I=new S),u||(p=0,f=0,g=0,_=0);let M=a.extractPoints(l),T=M.shape,O=M.holes;if(!Rs.isClockWise(T)){T=T.reverse();for(let U=0,yt=O.length;U<yt;U++){let et=O[U];Rs.isClockWise(et)&&(O[U]=et.reverse())}}let $=Rs.triangulateShape(T,O),P=T;for(let U=0,yt=O.length;U<yt;U++){let et=O[U];T=T.concat(et)}function z(U,yt,et){return yt||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(yt,et)}let X=T.length,V=$.length;function Q(U,yt,et){let _t,tt,Ut,At=U.x-yt.x,R=U.y-yt.y,b=et.x-U.x,W=et.y-U.y,dt=At*At+R*R,lt=At*W-R*b;if(Math.abs(lt)>Number.EPSILON){let ct=Math.sqrt(dt),Z=Math.sqrt(b*b+W*W),ft=yt.x-R/ct,bt=yt.y+At/ct,Dt=et.x-W/Z,Ft=et.y+b/Z,at=((Dt-ft)*W-(Ft-bt)*b)/(At*W-R*b);_t=ft+At*at-U.x,tt=bt+R*at-U.y;let oe=_t*_t+tt*tt;if(oe<=2)return new mt(_t,tt);Ut=Math.sqrt(oe/2)}else{let ct=!1;At>Number.EPSILON?b>Number.EPSILON&&(ct=!0):At<-Number.EPSILON?b<-Number.EPSILON&&(ct=!0):Math.sign(R)===Math.sign(W)&&(ct=!0),ct?(_t=-R,tt=At,Ut=Math.sqrt(dt)):(_t=At,tt=R,Ut=Math.sqrt(dt/2))}return new mt(_t/Ut,tt/Ut)}let G=[];for(let U=0,yt=P.length,et=yt-1,_t=U+1;U<yt;U++,et++,_t++)et===yt&&(et=0),_t===yt&&(_t=0),G[U]=Q(P[U],P[et],P[_t]);let q=[],j,ht=G.concat();for(let U=0,yt=O.length;U<yt;U++){let et=O[U];j=[];for(let _t=0,tt=et.length,Ut=tt-1,At=_t+1;_t<tt;_t++,Ut++,At++)Ut===tt&&(Ut=0),At===tt&&(At=0),j[_t]=Q(et[_t],et[Ut],et[At]);q.push(j),ht=ht.concat(j)}for(let U=0;U<p;U++){let yt=U/p,et=f*Math.cos(yt*Math.PI/2),_t=g*Math.sin(yt*Math.PI/2)+_;for(let tt=0,Ut=P.length;tt<Ut;tt++){let At=z(P[tt],G[tt],_t);Rt(At.x,At.y,-et)}for(let tt=0,Ut=O.length;tt<Ut;tt++){let At=O[tt];j=q[tt];for(let R=0,b=At.length;R<b;R++){let W=z(At[R],j[R],_t);Rt(W.x,W.y,-et)}}}let J=g+_;for(let U=0;U<X;U++){let yt=u?z(T[U],ht[U],J):T[U];E?(C.copy(A.normals[0]).multiplyScalar(yt.x),w.copy(A.binormals[0]).multiplyScalar(yt.y),I.copy(y[0]).add(C).add(w),Rt(I.x,I.y,I.z)):Rt(yt.x,yt.y,0)}for(let U=1;U<=h;U++)for(let yt=0;yt<X;yt++){let et=u?z(T[yt],ht[yt],J):T[yt];E?(C.copy(A.normals[U]).multiplyScalar(et.x),w.copy(A.binormals[U]).multiplyScalar(et.y),I.copy(y[U]).add(C).add(w),Rt(I.x,I.y,I.z)):Rt(et.x,et.y,d/h*U)}for(let U=p-1;U>=0;U--){let yt=U/p,et=f*Math.cos(yt*Math.PI/2),_t=g*Math.sin(yt*Math.PI/2)+_;for(let tt=0,Ut=P.length;tt<Ut;tt++){let At=z(P[tt],G[tt],_t);Rt(At.x,At.y,d+et)}for(let tt=0,Ut=O.length;tt<Ut;tt++){let At=O[tt];j=q[tt];for(let R=0,b=At.length;R<b;R++){let W=z(At[R],j[R],_t);E?Rt(W.x,W.y+y[h-1].y,y[h-1].x+et):Rt(W.x,W.y,d+et)}}}st(),Et();function st(){let U=s.length/3;if(u){let yt=0,et=X*yt;for(let _t=0;_t<V;_t++){let tt=$[_t];Vt(tt[2]+et,tt[1]+et,tt[0]+et)}yt=h+p*2,et=X*yt;for(let _t=0;_t<V;_t++){let tt=$[_t];Vt(tt[0]+et,tt[1]+et,tt[2]+et)}}else{for(let yt=0;yt<V;yt++){let et=$[yt];Vt(et[2],et[1],et[0])}for(let yt=0;yt<V;yt++){let et=$[yt];Vt(et[0]+X*h,et[1]+X*h,et[2]+X*h)}}i.addGroup(U,s.length/3-U,0)}function Et(){let U=s.length/3,yt=0;Lt(P,yt),yt+=P.length;for(let et=0,_t=O.length;et<_t;et++){let tt=O[et];Lt(tt,yt),yt+=tt.length}i.addGroup(U,s.length/3-U,1)}function Lt(U,yt){let et=U.length;for(;--et>=0;){let _t=et,tt=et-1;tt<0&&(tt=U.length-1);for(let Ut=0,At=h+p*2;Ut<At;Ut++){let R=X*Ut,b=X*(Ut+1),W=yt+_t+R,dt=yt+tt+R,lt=yt+tt+b,ct=yt+_t+b;Zt(W,dt,lt,ct)}}}function Rt(U,yt,et){c.push(U),c.push(yt),c.push(et)}function Vt(U,yt,et){Nt(U),Nt(yt),Nt(et);let _t=s.length/3,tt=x.generateTopUV(i,s,_t-3,_t-2,_t-1);Xt(tt[0]),Xt(tt[1]),Xt(tt[2])}function Zt(U,yt,et,_t){Nt(U),Nt(yt),Nt(_t),Nt(yt),Nt(et),Nt(_t);let tt=s.length/3,Ut=x.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);Xt(Ut[0]),Xt(Ut[1]),Xt(Ut[3]),Xt(Ut[1]),Xt(Ut[2]),Xt(Ut[3])}function Nt(U){s.push(c[U*3+0]),s.push(c[U*3+1]),s.push(c[U*3+2])}function Xt(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yy(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oc[s.type]().fromJSON(s)),new n(i,t.options)}},_y={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,c),new mt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new mt(o,1-c),new mt(l,1-d),new mt(u,1-g),new mt(_,1-m)]:[new mt(a,1-c),new mt(h,1-d),new mt(f,1-g),new mt(p,1-m)]}};function yy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var rs=class n extends ac{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qr=class n extends he{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=t,u=(e-t)/s,f=new S,g=new mt;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let m=r+p/i*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){let p=_*(i+1);for(let m=0;m<i;m++){let x=m+p,y=x,E=x+i+1,A=x+i+2,w=x+1;a.push(y,E,w),a.push(E,A,w)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ps=class n extends he{constructor(t=new Pe([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function l(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;Rs.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Rs.isClockWise(x)===!0&&(g[p]=x.reverse())}let _=Rs.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=_.length;p<m;p++){let x=_[p],y=x[0]+d,E=x[1]+d,A=x[2]+d;i.push(y,E,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return xy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function xy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var tn=class n extends he{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new S,u=new S,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let x=[],y=m/i,E=0;m===0&&o===0?E=.5/e:m===i&&c===Math.PI&&(E=-.5/e);for(let A=0;A<=e;A++){let w=A/e;d.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(w+E,1-y),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let y=h[m][x+1],E=h[m][x],A=h[m+1][x],w=h[m+1][x+1];(m!==0||o>0)&&f.push(y,E,w),(m!==i-1||c<Math.PI)&&f.push(E,A,w)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fn=class n extends he{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new S,d=new S,u=new S;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,p=f/i*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(_,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Un=class n extends he{constructor(t=new sc(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new S,c=new S,l=new mt,h=new S,d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function _(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),x(),m()}function p(y){h=t.getPointAt(y/e,h);let E=o.normals[y],A=o.binormals[y];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,I=Math.sin(C),M=-Math.cos(C);c.x=M*E.x+I*A.x,c.y=M*E.y+I*A.y,c.z=M*E.z+I*A.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let E=1;E<=s;E++){let A=(s+1)*(y-1)+(E-1),w=(s+1)*y+(E-1),C=(s+1)*y+E,I=(s+1)*(y-1)+E;g.push(A,w,I),g.push(w,C,I)}}function x(){for(let y=0;y<=e;y++)for(let E=0;E<=s;E++)l.x=y/e,l.y=E/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new oc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Yr=class extends Ii{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new jt(16777215),this.specular=new jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Me=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ia(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function vy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oh=class extends Zr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jf:r=t,a=2*e-i;break;case $f:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Jf:o=t,c=2*i-e;break;case $f:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,x=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,y=(-1-f)*p+(1.5+f)*_+.5*g,E=f*p-f*_;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+x*o[l+A]+y*o[c+A]+E*o[d+A];return r}},ah=class extends Zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},ch=class extends Zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(e,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case Qc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&vy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Na;var er=class extends Di{};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Da;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends Di{};lh.prototype.ValueTypeName="color";var hh=class extends Di{};hh.prototype.ValueTypeName="number";var fh=class extends Zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)si.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ho=class extends Di{InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.DefaultInterpolation=Na;Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Di{};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Da;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends Di{};uh.prototype.ValueTypeName="vector";var Qu={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},dh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Ey=new dh,Oo=class{constructor(t){this.manager=t!==void 0?t:Ey,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ph=class extends Oo{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Qu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=To("img");function c(){h(),Qu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var lc=class extends Oo{constructor(t){super(t)}load(t,e,i,s){let r=new pi,o=new ph(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},hc=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},fc=class extends hc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rl=new ze,ju=new S,td=new S,mh=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gh=class extends mh{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ed(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ed();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ed(){return(typeof performance>"u"?Date:performance).now()}var wh="\\[\\]\\.:\\/",My=new RegExp("["+wh+"]","g"),Rh="[^"+wh+"]",by="[^"+wh.replace("\\.","")+"]",Sy=/((?:WC+[\/:])*)/.source.replace("WC",Rh),Ty=/(WCOD+)?/.source.replace("WCOD",by),wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Ay=new RegExp("^"+Sy+Ty+wy+Ry+"$"),Cy=["material","materials","bones","map"],_h=class{constructor(t,e,i){let s=i||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(My,"")}static parseTrackName(t){let e=Ay.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=_h;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XE=new Float32Array(1);var dc=class{constructor(t,e,i=0,s=1/0){this.ray=new kr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return yh(t,this,i,e),i.sort(nd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)yh(t[s],this,i,e);return i.sort(nd),i}};function nd(n,t){return n.distance-t.distance}function yh(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)yh(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Tn=Math.PI,rn=(n,t={})=>new Me({color:n,...t}),mi=(n,t,e)=>new S(n,t,e);function Ad(){let n=new k,t=new k;n.add(t);let e=rn("#fbd3bb",{emissive:"#fbcdb4",emissiveIntensity:.4}),i=rn("#f3c0a2",{emissive:"#f3c0a2",emissiveIntensity:.28}),s=rn("#f3e9d8",{emissive:"#f3e9d8",emissiveIntensity:.2}),r=rn("#d9ccb6"),o=rn("#fbf5ea",{side:Ee,emissive:"#fbf5ea",emissiveIntensity:.1}),a=rn("#d9a514",{side:Ee,emissive:"#d9a514",emissiveIntensity:.12}),c=rn("#3a4a72",{side:Ee,emissive:"#3a4a72",emissiveIntensity:.16}),l=rn("#333a55",{emissive:"#333a55",emissiveIntensity:.12}),h=rn("#7a4a35"),d=rn("#1d1716"),u=rn("#ffffff",{emissive:"#ffffff",emissiveIntensity:.35}),f=rn("#4b2c25",{side:Ee,emissive:"#4b2c25",emissiveIntensity:.18}),g=rn("#643c30",{emissive:"#643c30",emissiveIntensity:.12}),_=new Yr({color:"#cfd6de",shininess:90}),p=(L,rt,it,nt=0,ut=0,v=0,D=1,N=1,B=1)=>{let F=new Ct(rt,it);return F.position.set(nt,ut,v),F.scale.set(D,N,B),L.add(F),F},m=(L,rt=0,it=0,nt=0)=>{let ut=new k;return ut.position.set(rt,it,nt),L.add(ut),ut},x=L=>{let rt=new Pe;return L.forEach(([it,nt],ut)=>ut?rt.lineTo(it,nt):rt.moveTo(it,nt)),rt.closePath(),new Ps(rt)},y=new tn(1,24,16),E=(L,rt,it,nt=16)=>new Gt(L,rt,it,nt),A=(L,rt)=>{let it=0;for(;it<L.length-2&&rt>L[it+1][0];)it++;let[nt,ut]=[L[it],L[it+1]],v=Math.min(1,Math.max(0,(rt-nt[0])/(ut[0]-nt[0]))),D=L.length-1,N=xt=>{let Pt=L[Math.max(0,xt-1)],Ot=L[Math.min(D,xt+1)];return(Ot[1]-Pt[1])/(Ot[0]-Pt[0])},B=ut[0]-nt[0],F=v*v,pt=F*v;return nt[1]*(2*pt-3*F+1)+N(it)*B*(pt-2*F+v)+ut[1]*(3*F-2*pt)+N(it+1)*B*(pt-F)},w=[[-.3,.29],[-.1,.335],[.08,.315],[.3,.27],[.55,.305],[.74,.35],[.86,.345],[.95,.255],[1.02,.15]],C=[[-.3,.2],[-.1,.235],[.08,.215],[.3,.19],[.55,.235],[.74,.225],[.86,.185],[.95,.145],[1.02,.125]],I=(L,rt,it=0)=>{let nt=Math.cos(L),ut=Math.sin(L),v=D=>Math.sign(D)*Math.pow(Math.abs(D),.9);return mi((A(w,rt)+it)*v(ut),rt,(A(C,rt)+it)*v(nt))},M=(L,rt)=>Math.asin(Math.min(1,Math.pow(Math.min(1,Math.abs(L)/A(w,rt)),1/.9)))*Math.sign(L),T=(L,rt,it)=>{let nt=[],ut=[];for(let D=0;D<=rt;D++)for(let N=0;N<=L;N++){let B=it(N/L,D/rt);nt.push(B.x,B.y,B.z)}for(let D=0;D<rt;D++)for(let N=0;N<L;N++){let B=D*(L+1)+N,F=B+L+1;ut.push(B,B+1,F,F,B+1,F+1)}let v=new he;return v.setAttribute("position",new $t(nt,3)),v.setIndex(ut),v.computeVertexNormals(),v},O=(L,rt,it)=>L+(rt-L)*it,Y=.88,$=[[.3,.345],[.45,.336],[.62,.326],[.78,.312],[.98,.285]],P=[[.3,.25],[.45,.24],[.62,.228],[.78,.212],[.98,.185]],z=(L,rt,it=0)=>mi((A($,rt)+it)*Math.sin(L),rt,(A(P,rt)+it)*Math.cos(L)),X=p(t,T(72,34,(L,rt)=>z(L*Tn*2,O(.3,.98,rt))),c),V=X.geometry.attributes.position,Q=V.array.slice();X.frustumCulled=!1;let G=0,q=L=>{if(!(Math.abs(L-G)<1e-5)){G=L;for(let rt=0;rt<V.count;rt++){let it=Q[rt*3+1],nt=Q[rt*3+2],ut=Math.min(1,Math.max(0,(it-.3)/.42)),v=L*(ut*ut*(3-2*ut)*.5+ut*.5),D=Math.cos(v),N=Math.sin(v),B=it-Y;V.array[rt*3+1]=Y+B*D-nt*N,V.array[rt*3+2]=B*N+nt*D}V.needsUpdate=!0,X.geometry.computeVertexNormals()}};{let L=p(t,new Un(new Sn(Array.from({length:40},(it,nt)=>z(nt/40*Tn*2,.3,-.004)),!0),80,.012,8,!0),c);L.castShadow=!1;let rt=p(t,new ss(1,40),rn("#26304c",{side:Ee}),0,.33,0,.335,.24,1);rt.rotation.x=Tn/2}let j=new js([[.05,.05],[.047,.1],[.056,.17],[.071,.25],[.074,.32],[.07,.4]].map(([L,rt])=>new mt(L,rt)),24);for(let L of[-1,1])p(t,j,l,L*.125,0,-.01),p(t,y,h,L*.128,.05,.07,.07,.05,.155),p(t,E(.045,.036,.085),h,L*.127,.0425,-.05);let ht=m(t,0,Y,0);p(ht,T(48,30,(L,rt)=>I(L*Tn*2,O(-.02,1.02,rt),-.022)),a),p(ht,E(.08,.094,.26,24),e,0,1.11,0);{let L=p(ht,new fn(.128,.032,12,36),a,0,.995,.004);L.rotation.x=Tn/2-.1,L.scale.set(1.05,.95,1)}let J=-.13,st=.985,Et=.27,Lt=[[J,.045],[-.09,.012],[-.04,.003],[.1,.002],[Et,.004],[.45,.055],[.7,.115],[.86,.135],[st,.125]],Rt=rn("#f3e9d8",{side:Ee,emissive:"#f3e9d8",emissiveIntensity:.2}),Vt=rn("#e6d9c3",{side:Ee,emissive:"#e6d9c3",emissiveIntensity:.12}),Zt=L=>M(A(Lt,L),L);p(ht,T(72,40,(L,rt)=>{let it=O(J,st,rt),nt=Zt(it);return I(O(nt,Tn*2-nt,L),it,.022+.018*Math.max(0,(.1-it)/.23))}),Rt);let Nt=(L,rt,it,nt=ht)=>p(nt,new Un(new Sn(L),L.length*3,rt,8),it);Nt(Array.from({length:41},(L,rt)=>{let it=Zt(J);return I(O(it,Tn*2-it,rt/40),J,.034)}),.014,Rt);for(let L of[-1,1]){Nt(Array.from({length:21},(it,nt)=>{let ut=O(J,.4,nt/20);return I(L*Zt(ut),ut,.024+.016*Math.max(0,(.1-ut)/.23))}),.011,Rt);let rt=(it,nt,ut,v,D=20)=>{let N=(B,F)=>{let pt=O(it,nt,F),xt=A(Lt,pt)-.006+ut(F)*B;return I(L*M(xt,pt),pt+.03*B*F,v+.016*Math.sin(B*Tn*.9))};p(ht,T(8,D,(B,F)=>N(L>0?B:1-B,F)),Vt),Nt(Array.from({length:D+1},(B,F)=>N(1,F/D)),.007,Vt)};rt(Et+.03,.76,it=>.015+.125*Math.pow(it,.8),.036),rt(.775,.95,it=>O(.115,.07,it),.04,10),p(ht,T(10,3,(it,nt)=>{let ut=O(.13,.255,L>0?it:1-it),v=O(.045,.09,nt)+.12*(ut-.13);return I(L*M(ut,v),v,.04)}),Vt)}Nt(Array.from({length:25},(L,rt)=>{let it=O(1.45,Tn*2-1.45,rt/24);return I(it,.965,.03)}),.034,Vt);for(let L of[Et,.1]){let rt=I(.05,L,.036);p(ht,E(.024,.024,.018,20),rn("#b08d57"),rt.x,rt.y,rt.z).rotation.x=Tn/2}let Xt=.42,U=.42,yt=[-1,1].map(L=>{let rt=m(ht,L*.345,.845,0),it=m(rt,0,-Xt,0),nt=m(it,0,-U,0);p(rt,y,s,0,-.01,0,.122,.13,.122),p(rt,E(.12,.098,Xt,24),s,0,-Xt/2,0),p(it,y,s,0,0,0,.098,.098,.098),p(it,E(.098,.082,U-.11,24),s,0,-(U-.11)/2,0);{let D=p(it,new fn(.076,.014,8,24),s,0,-U+.115,0);D.rotation.x=Tn/2}p(it,E(.058,.055,.12),e,0,-U+.06,0),L<0&&(p(it,E(.066,.066,.045),_,0,-U+.075,0),p(it,E(.045,.045,.025),_,0,-U+.075,.068).rotation.x=Tn/2);let ut=p(nt,y,e,0,-.03,0,.1,.115,.075),v=p(nt,new oi(.033,.07,4,10),e,-L*.085,-.02,.035);return v.rotation.z=-L*.7,{s:L,sh:rt,el:it,ha:nt,palm:ut}}),et=m(yt[0].ha,0,-.1,0);for(let L of[-1,1]){let rt=m(et,L*.035,0,0);rt.rotation.z=L*.27,p(rt,new oi(.034,.17,4,10),e,0,-.1,0)}for(let L of[-1,1])p(et,y,i,L*.035,.045,.062,.036,.042,.03);et.visible=!1;let _t=mi(0,-1,0),tt=mi(),Ut=mi(),At=mi(),R=mi(),b=new si,W=new si;function dt(L,rt,it,nt){let ut=yt[L];tt.copy(rt).sub(ut.sh.position);let v=Math.min(tt.length(),Xt+U-.004);tt.setLength(v);let D=v/2,N=Math.sqrt(Math.max(0,Xt*Xt-D*D));Ut.copy(tt).normalize(),At.copy(it).addScaledVector(Ut,-it.dot(Ut)).normalize(),R.copy(tt).multiplyScalar(.5).addScaledVector(At,N),ut.sh.quaternion.setFromUnitVectors(_t,At.copy(R).normalize()),b.copy(ut.sh.quaternion).invert(),At.copy(tt).sub(R).normalize().applyQuaternion(b),ut.el.quaternion.setFromUnitVectors(_t,At),W.copy(ut.sh.quaternion).multiply(ut.el.quaternion).invert(),ut.ha.quaternion.copy(W).multiply(nt)}let lt=m(yt[0].ha,0,-.05,.02);{let L=rn("#12a89d"),rt=rn("#ffffff"),it=rn("#24324f"),nt=p(lt,new oi(.05,.17,4,12),it,0,-.02,0);nt.rotation.z=.12,p(lt,new Se(.32,.13,.15),L,.05,.13,0),p(lt,new Se(.05,.17,.19),rt,.22,.13,0),p(lt,new Re(.15,.1),rn("#ff4b4b",{emissive:"#ff4b4b",emissiveIntensity:.9}),.247,.13,0).rotation.y=Tn/2,p(lt,new Se(.16,.02,.1),rn("#ffd34d",{emissive:"#ffd34d",emissiveIntensity:.5}),0,.2,0)}let ct=m(ht,0,1.155,.02),Z=.53,ft=.428,bt=.54,Dt=.5,Ft=.45,at=L=>Math.sign(L)*Math.pow(Math.abs(L),.88),oe=(L,rt,it)=>L+(rt-L)*it,Yt=(L,rt,it)=>(it=Math.min(1,Math.max(0,(it-L)/(rt-L))),it*it*(3-2*it)),qt=L=>L<0?1+.01*Math.sin(Tn*Math.min(1,-L/.5))-.27*Math.pow(-L,2.1):1-.03*L*L,Wt=L=>L<0?1-.2*Math.pow(-L,2):1,Ht=L=>(L-Z)/(L<Z?Dt:bt),ae=new tn(1,56,40),ve=ae.attributes.position;for(let L=0;L<ve.count;L++){let rt=at(ve.getX(L)),it=ve.getY(L),nt=at(ve.getZ(L));ve.setXYZ(L,rt*ft*qt(it),it*(it<0?Dt:bt),nt*Ft*Wt(it))}ae.computeVertexNormals();{let L=e.clone();L.emissiveIntensity=.5,p(ct,ae,L,0,Z,0)}let Ge=(L,rt)=>{let it=Math.max(-.995,Math.min(.995,Ht(rt))),nt=Math.sqrt(1-it*it),ut=Math.pow(Math.min(1,Math.abs(L)/(ft*qt(it))),1/.88);return Math.pow(Math.sqrt(Math.max(0,nt*nt-ut*ut)),.88)*Ft*Wt(it)},ce=(L,rt,it)=>{let nt=document.createElement("canvas");nt.width=L,nt.height=rt,it(nt.getContext("2d"),L,rt);let ut=new Bi(nt);return ut.colorSpace=ke,ut.anisotropy=8,ut},Mt=(L,rt,it,nt,ut,v,D,N,B=0,F=0,pt=0)=>{let xt=new Re(nt,ut,32,32),Pt=xt.attributes.position;for(let Qt=0;Qt<Pt.count;Qt++){let Jt=Pt.getX(Qt)+rt,ne=Pt.getY(Qt)+it;Pt.setXYZ(Qt,Jt-B,ne-F,Ge(Jt,ne)+D-pt)}xt.computeVertexNormals();let Ot=p(L,xt,new Me({map:v,emissiveMap:v,emissive:"#ffffff",emissiveIntensity:.32,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2*N,polygonOffsetUnits:-4*N}));return Ot.renderOrder=N,Ot.castShadow=Ot.receiveShadow=!1,Ot},H=1100;Mt(ct,0,Z-.03,.86,.8,ce(946,880,(L,rt,it)=>{L.translate(rt/2,it/2-.03*H);let nt=N=>N*H,ut=N=>-N*H;L.lineCap="round",L.lineJoin="round";for(let N of[-1,1]){let B=L.createRadialGradient(0,0,0,0,0,1);B.addColorStop(0,"rgba(255,116,116,.4)"),B.addColorStop(.45,"rgba(255,122,118,.24)"),B.addColorStop(1,"rgba(255,130,120,0)"),L.save(),L.translate(nt(N*.245),ut(-.125)),L.scale(nt(.11),nt(.075)),L.fillStyle=B,L.beginPath(),L.arc(0,0,1,0,7),L.fill(),L.restore(),L.fillStyle="#4d342d",L.beginPath(),L.moveTo(nt(N*.082),ut(.152)),L.quadraticCurveTo(nt(N*.078),ut(.184),nt(N*.108),ut(.19)),L.bezierCurveTo(nt(N*.17),ut(.2),nt(N*.24),ut(.208),nt(N*.306),ut(.142)),L.bezierCurveTo(nt(N*.24),ut(.174),nt(N*.17),ut(.166),nt(N*.108),ut(.148)),L.quadraticCurveTo(nt(N*.09),ut(.144),nt(N*.082),ut(.152)),L.closePath(),L.fill()}L.strokeStyle="rgba(214,128,104,.75)",L.lineWidth=nt(.0085),L.beginPath(),L.moveTo(nt(-.056),ut(-.088)),L.quadraticCurveTo(nt(-.05),ut(-.106),nt(-.026),ut(-.104)),L.quadraticCurveTo(0,ut(-.122),nt(.026),ut(-.104)),L.quadraticCurveTo(nt(.05),ut(-.106),nt(.056),ut(-.088)),L.stroke();let v=-.178,D=(N,B,F)=>{L.beginPath(),L.moveTo(nt(-N),ut(v+B)),L.quadraticCurveTo(0,ut(v+B-.052),nt(N),ut(v+B)),L.bezierCurveTo(nt(N*.86),ut(v-F*.78),nt(N*.42),ut(v-F),0,ut(v-F)),L.bezierCurveTo(nt(-N*.42),ut(v-F),nt(-N*.86),ut(v-F*.78),nt(-N),ut(v+B)),L.closePath()};D(.14,.012,.128),L.fillStyle="#e0707a",L.strokeStyle="#e0707a",L.lineWidth=nt(.01),L.fill(),L.stroke(),D(.128,.006,.104),L.fillStyle="#84303a",L.fill(),L.save(),L.clip(),L.fillStyle="#f0838c",L.beginPath(),L.ellipse(0,ut(v-.128),nt(.07),nt(.036),0,0,7),L.fill(),L.fillStyle="#ffffff",L.beginPath(),L.moveTo(nt(-.14),ut(v+.022)),L.lineTo(nt(.14),ut(v+.02)),L.lineTo(nt(.122),ut(v-.022)),L.quadraticCurveTo(0,ut(v-.102),nt(-.122),ut(v-.026)),L.closePath(),L.fill(),L.restore(),L.strokeStyle="#c9525f",L.lineWidth=nt(.009),L.beginPath(),L.moveTo(nt(-.146),ut(v+.022)),L.quadraticCurveTo(0,ut(v-.044),nt(.146),ut(v+.022)),L.stroke(),L.strokeStyle="rgba(255,210,214,.75)",L.lineWidth=nt(.012),L.beginPath(),L.moveTo(nt(-.03),ut(v-.128)),L.quadraticCurveTo(0,ut(v-.131),nt(.03),ut(v-.128)),L.stroke()}),.004,1);{let L=p(ct,y,e,0,Z-.075,Ge(0,Z-.075)-.012,.05,.038,.04);L.castShadow=!1}let St=Z+.022,Tt=.178,ee=[];for(let L of[-1,1]){let rt=Ge(L*Tt,St),it=m(ct,L*Tt,St,rt);Mt(it,L*Tt,St,.338,.286,ce(520,440,(v,D,N)=>{v.translate(D/2,N/2+10),v.scale(L,1),v.lineCap="round",v.lineJoin="round";let F=()=>{v.beginPath(),v.moveTo(-.088*2e3,.022*2e3),v.bezierCurveTo(-.066*2e3,-.052*2e3,.046*2e3,-.094*2e3,.09*2e3,-.002*2e3),v.bezierCurveTo(.062*2e3,.042*2e3,-.042*2e3,.05*2e3,-.088*2e3,.022*2e3),v.closePath()};v.save(),F(),v.fillStyle="#fffdfb",v.fill(),v.clip();let pt=-.002*2e3,xt=-.012*2e3,Pt=v.createRadialGradient(pt,xt+.02*2e3,.008*2e3,pt,xt,.058*2e3);Pt.addColorStop(0,"#74432f"),Pt.addColorStop(.6,"#3f221a"),Pt.addColorStop(1,"#25130f"),v.fillStyle=Pt,v.beginPath(),v.arc(pt,xt,.057*2e3,0,7),v.fill(),v.fillStyle="#160b09",v.beginPath(),v.arc(pt,xt-.003*2e3,.028*2e3,0,7),v.fill(),v.fillStyle="rgba(70,35,30,.22)",v.beginPath(),v.moveTo(-.1*2e3,-.1*2e3),v.lineTo(.1*2e3,-.1*2e3),v.lineTo(.1*2e3,0),v.bezierCurveTo(.046*2e3,-.074*2e3,-.06*2e3,-.036*2e3,-.1*2e3,.03*2e3),v.fill(),v.fillStyle="#fff",v.save(),v.scale(L,1),v.beginPath(),v.arc(L*pt+.019*2e3,xt-.019*2e3,.0145*2e3,0,7),v.fill(),v.beginPath(),v.arc(L*pt-.02*2e3,xt+.02*2e3,.0075*2e3,0,7),v.fill(),v.restore(),v.restore(),v.fillStyle="#2a1613",v.beginPath(),v.moveTo(-.092*2e3,.026*2e3),v.bezierCurveTo(-.074*2e3,-.066*2e3,.05*2e3,-.112*2e3,.096*2e3,-.012*2e3),v.quadraticCurveTo(.1*2e3,-.012*2e3,.107*2e3,-.018*2e3),v.quadraticCurveTo(.104*2e3,.002*2e3,.09*2e3,.006*2e3),v.bezierCurveTo(.044*2e3,-.08*2e3,-.064*2e3,-.046*2e3,-.092*2e3,.026*2e3),v.fill(),v.strokeStyle="rgba(190,120,98,.6)",v.lineWidth=.005*2e3,v.beginPath(),v.moveTo(-.062*2e3,-.044*2e3),v.bezierCurveTo(-.03*2e3,-.088*2e3,.046*2e3,-.098*2e3,.09*2e3,-.044*2e3),v.stroke(),v.strokeStyle="rgba(120,62,50,.5)",v.lineWidth=.005*2e3,v.beginPath(),v.moveTo(-.06*2e3,.036*2e3),v.quadraticCurveTo(.03*2e3,.05*2e3,.084*2e3,.008*2e3),v.stroke()}),.006,2,L*Tt,St,rt);let nt=it.children[0],ut=Mt(it,L*Tt,St,.26,.2,ce(520,400,v=>{v.translate(260,200),v.lineCap="round",v.strokeStyle="#2a1613",v.lineWidth=.017*2e3,v.beginPath(),v.moveTo(-.078*2e3,.022*2e3),v.bezierCurveTo(-.045*2e3,-.04*2e3,.045*2e3,-.04*2e3,.078*2e3,.022*2e3),v.stroke()}),.006,2,L*Tt,St,rt);ut.visible=!1,ee.push({scale:{get y(){return nt.visible?1:.1},set y(v){nt.visible=v>.5,ut.visible=!nt.visible}}})}let Kt=Z+.64,Ie=-.36,He=.065,ln=ce(1024,512,(L,rt,it)=>{let nt=L.createLinearGradient(0,0,0,it);nt.addColorStop(0,"#2b1a17"),nt.addColorStop(.16,"#38221d"),nt.addColorStop(.27,"#6b4337"),nt.addColorStop(.38,"#3b241f"),nt.addColorStop(.7,"#331f1b"),nt.addColorStop(1,"#482c25"),L.fillStyle=nt,L.fillRect(0,0,rt,it);let ut=7,v=()=>(ut=ut*16807%2147483647)/2147483647;for(let D=0;D<420;D++){let N=v()*rt,B=v();L.strokeStyle=B<.55?`rgba(30,14,11,${.1+.2*v()})`:`rgba(168,112,88,${.05+.14*v()})`,L.lineWidth=1+v()*4,L.beginPath(),L.moveTo(N,0),L.bezierCurveTo(N+6*v(),it*.3,N-6*v(),it*.6,N+8*v()-4,it),L.stroke()}}),Rn=new Me({map:ln,emissiveMap:ln,emissive:"#ffffff",emissiveIntensity:.26,side:Ee}),we=[.512,.635,.545],hn=mi(),Xn=mi(),Wc=L=>Z-L,Jo=(L,rt)=>{let it=Ht(L.y);if(Math.abs(it)>.98)return L;let nt=Math.sqrt(1-it*it),ut=Math.hypot(Math.pow(Math.abs(L.x)/(ft*qt(it)),1/.88),Math.pow(Math.abs(L.z)/(Ft*Wt(it)),1/.88))/nt,v=Math.pow(ut,.88);if(v<1+rt&&v>.3){let D=(1+rt)/v;L.x*=D,L.z*=D}return L},ms=(L,rt,it,nt=0)=>{let v=Math.max(0,(it-.42)/.5800000000000001),D=Math.pow(1-rt,3),N=oe(1.04,Tn,Math.pow(rt,.9))-.36*D*Yt(0,.6,v),B=oe(.715,-.45,Math.pow(rt,.75));if(hn.set(He*1.6,Math.sqrt(1-B*B),B).normalize(),Xn.set(L*Math.sin(N),0,Math.cos(N)),it<.42){let Jt=it/.42,ne=Math.acos(Math.max(-1,Math.min(1,hn.dot(Xn)))),Xe=Math.sin(ne),mn=Math.sin((1-Jt)*ne)/Xe,qe=Math.sin(Jt*ne)/Xe,qn=1+.035*Math.sin(Tn*Math.min(1,Jt*1.6))+nt,be=mi(hn.x*mn+Xn.x*qe+L*.15*D*Math.sin(Tn*Jt),hn.y*mn+Xn.y*qe+.1*D*Math.sin(Tn*Jt),hn.z*mn+Xn.z*qe).normalize();return Jo(mi(be.x*we[0]*qn,Z+be.y*we[1]*qn,be.z*we[2]*qn-.02),.05+nt)}let F=(it-.42)/(1-.42),pt=.5+.5*Math.sin(rt*46+1),xt=Ie+.035*pt+.03*Math.pow(1-rt,2),Pt=oe(Z,xt,F),Ot=1+nt-.13*Yt(0,.6,F)*(1-.4*rt)+.17*Yt(.74,1,F)*(1-.35*rt)+.03*(pt-.5)*Yt(.1,.7,F)+.022*Math.sin(F*7+rt*5)*F,Qt=Math.cos(N)<0?1-.22*Yt(.1,.8,F):oe(1,.86,Yt(0,.6,F));return Jo(mi(Math.sin(N)*L*we[0]*Ot,Pt,Math.cos(N)*we[2]*Ot*Qt-.02+(rt<.35?.05*Yt(.45,1,F)*(1-rt/.35):0)),(.05+nt)*(1-Yt(.55,1,F)))};for(let L of[-1,1]){let nt=[],ut=[],v=[];for(let F=0;F<=54;F++)for(let pt=0;pt<=70;pt++){let xt=pt/70,Pt=F/54,Ot=ms(L,xt,Pt);nt.push(Ot.x,Ot.y,Ot.z),ut.push(L>0?xt*.5+.5:.5-xt*.5,1-Pt)}for(let F=0;F<54;F++)for(let pt=0;pt<70;pt++){let xt=F*71+pt,Pt=xt+70+1;L>0?v.push(xt,Pt,xt+1,Pt,Pt+1,xt+1):v.push(xt,xt+1,Pt,Pt,xt+1,Pt+1)}let D=new he;D.setAttribute("position",new $t(nt,3)),D.setAttribute("uv",new $t(ut,2)),D.setIndex(v),D.computeVertexNormals(),p(ct,D,Rn);let N=(F,pt,xt,Pt,Ot,Qt,Jt)=>{let mn=[],qe=[],qn=[];for(let se=0;se<=30;se++){let hi=se/30,Ue=oe(F,pt,hi),fi=oe(xt,Pt,hi),Vi=ms(L,Ue,fi,Jt),Wi=ms(L,Ue+.012,fi,Jt).sub(Vi).normalize(),hr=mi(Vi.x,0,Vi.z+.02).normalize(),sn=Math.min(1,.25+hi*5)*(hi>.7?Math.pow(Math.max(0,(1-hi)/.3),.7):1);for(let wi=0;wi<=8;wi++){let Hi=wi/8*Tn*2;mn.push(Vi.x+Wi.x*Math.cos(Hi)*Ot*sn+hr.x*Math.sin(Hi)*Qt*sn,Vi.y+Wi.y*Math.cos(Hi)*Ot*sn,Vi.z+Wi.z*Math.cos(Hi)*Ot*sn+hr.z*Math.sin(Hi)*Qt*sn),qe.push((.5+L*(Ue*.5+.06*Math.cos(Hi)))%1,1-fi)}}for(let se=0;se<30;se++)for(let hi=0;hi<8;hi++){let Ue=se*9+hi,fi=Ue+8+1;B(qn,Ue,fi)}let be=new he;be.setAttribute("position",new $t(mn,3)),be.setAttribute("uv",new $t(qe,2)),be.setIndex(qn),be.computeVertexNormals(),p(ct,be,Rn)},B=(F,pt,xt)=>F.push(pt,xt,pt+1,xt,xt+1,pt+1);N(0,.012,.02,1,.05,.03,0),N(.05,.045,.03,1.03,.055,.03,.012),N(.13,.12,.05,1,.06,.028,.014),N(.22,.21,.1,1.03,.06,.026,.012),N(.33,.32,.15,1,.06,.026,.01),N(.47,.46,.2,1.03,.06,.026,.01),N(.62,.62,.2,1,.06,.026,.01),N(.8,.8,.2,1.03,.06,.026,.01)}let $o=L=>{if(L.y<J||L.y>.95)return 0;let rt=Math.atan2(L.x/A(w,L.y),L.z/A(C,L.y)),it=I(rt,L.y,.036);return Math.hypot(it.x,it.z)-Math.hypot(L.x,L.z)},lr=L=>{if(L.y<Ie||L.y>Kt)return 0;let rt=Math.atan2(L.x,L.z+.02),it=L.y>Z?.56*Math.sqrt(Math.max(0,1-Math.pow((L.y-Z)/.62,2))):.52;return(Math.abs(rt)<1.05?Math.min(it,L.y>Z-.5?.44:.1):it)-Math.hypot(L.x,L.z+.02)};return n.userData={bend:q,skirt:X,inTorso:$o,inHair:lr,up:ht,head:ct,body:t,eyes:ee,arms:yt,reach:dt,scanner:lt,v:et},n}var xe=Math.PI,le={skin:"#f3c9a0",pants:"#3a4660",hairDark:"#2a2a33",hairBrown:"#5a3a2a",clothes:["#2f6fb8","#ef7a32","#2c3e8f","#1f8a99","#e2484d","#7fae3b","#ffffff"],orange:"#ef7a32",green:"#7fae3b",red:"#e2484d",blue:"#2f6fb8",yellow:"#f2c04b",teal:"#2f9e9a",navy:"#3b4f9a",ink:"#2b3550",leaf:["#5fae5a","#4f9e4c","#72bd62"],leafRound:["#4fb848","#7ccf52"],trunk:"#8a6a4a",trunkRound:"#8b5a3c",ground:"#a8d46f",sand:"#e3d5a3",seaA:"#7ea6d2",seaB:"#98b8de",sky:"#cfe6f6",chair:["#2c3e8f","#1f8a99","#ef7a32","#3fb4cf"],wood:"#e0a86c"},Cd={};function Nn(n,t){let e=n+(t?JSON.stringify(t):"");return Cd[e]||(Cd[e]=new Me({color:n,flatShading:!0,...t||{}}))}var xc=(n,t=.5)=>Nn(n,{transparent:!0,opacity:t});function Qe(n,t,e,i,s,r,o=!0){let a=new Ct(n,typeof t=="string"?Nn(t):t);return a.position.set(e,i,s),o&&(a.castShadow=!0,a.receiveShadow=!0),r.add(a),a}var gt=(n,t,e,i,s,r,o,a)=>Qe(new Se(n,t,e),i,s,r+t/2,o,a),en=(n,t,e,i,s,r,o,a,c=10)=>Qe(new Gt(n,t,e,c),i,s,r+e/2,o,a),dn=(n,t,e,i,s,r,o=10,a=8)=>Qe(new tn(n,o,a),t,e,i,s,r),Dn=(n,t=0,e=0,i=0,s=0,r=1)=>{let o=new k;return o.position.set(t,e,i),o.rotation.y=s,o.scale.setScalar(r),n&&n.add(o),o},un=(n,t,e=Math.random)=>n+e()*(t-n);function Us(n=7){let t=n;return()=>(t=t*16807%2147483647,t/2147483647)}function $r(n,t=256,e=160){let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new Bi(i);return s.colorSpace=ke,s.userData.canvas=i,s}var on=(n,t)=>{let e=n.userData.tick;return n.userData.tick=e?(i,s)=>{e(i,s),t(i,s)}:t,n};function Ph(n,t,e){n.traverse(i=>{i.userData.tick&&i.userData.tick(t,e)})}var Pd,Ld,Py=()=>Pd||(Pd=$r((n,t,e)=>{n.fillStyle="#14234a",n.fillRect(0,0,t,e),n.strokeStyle="#5fe0f5",n.lineWidth=5,n.beginPath(),n.moveTo(10,120),[50,90,130,70,170,95,210,40,250,60].forEach((i,s,r)=>{s%2===0&&n.lineTo(i,r[s+1])}),n.stroke(),n.fillStyle="#7fe08a",[40,70,55,95].forEach((i,s)=>n.fillRect(20+s*30,150-i,18,i))})),Ly=()=>Ld||(Ld=$r((n,t,e)=>{n.fillStyle="#0f1c3a",n.fillRect(0,0,t,e),n.strokeStyle="#5fe0f5",n.lineWidth=5,n.beginPath();for(let i=0;i<=10;i++){let s=110-Math.sin(i*.8)*35-i*4;i?n.lineTo(20+i*21,s):n.moveTo(20,s)}n.stroke(),n.fillStyle="#7fe08a";for(let i=0;i<5;i++)n.fillRect(24+i*44,128,26,14)}));function Lh(n,t,e,i,s,r,o=Py,a=0){let c=new Ct(new Re(t,e),new pe({map:o()}));c.position.set(i,s,r),c.rotation.x=a,n.add(c);let l=new Ct(new Se(t+.06,e+.06,.04),Nn("#2b3550"));return l.position.z=-.025,c.add(l),c}var Id=1.7/1.48;function Be(n={}){let t=new k,e=(n.height||1.7)/1.7,i=Dn(t,0,0,0,0,Id*e),s=n.color||le.clothes[0],r=n.pose||"stand",o=n.swim===1?le.skin:s,a=n.swim?le.skin:n.pants||le.pants,c=Dn(i),l=[],h;if(r==="sit"){let u=(n.seat??.45)/(Id*e);c.position.y=u,n.swim?(en(.22,.24,.22,s,0,0,0,c,7),en(.2,.22,.33,o,0,.22,0,c,7)):en(.2,.24,.55,s,0,0,0,c,7),h=.75;for(let f of[-.08,.08])gt(.11,.13,.42,a,f,u-.12,.19,i),gt(.11,u-.12,.13,a,f,0,.37,i)}else{for(let u of[-.08,.08]){let f=Dn(i,u,.52,0);gt(.11,.52,.13,a,0,-.52,0,f),l.push(f)}c.position.y=.52,n.swim?(en(.22,.24,.24,s,0,0,0,c,7),en(.2,.22,.38,o,0,.24,0,c,7)):en(.2,.24,.62,s,0,0,0,c,7),h=.8}if(dn(.18,le.skin,0,h,0,c,7,5),n.arms!==!1){let u=n.swim===1?le.skin:s,f=r==="sit"?.5:.56;t.userData.arms=[-1,1].map(g=>{let _=Dn(c,g*.265,f,0);return gt(.09,.44,.1,u,0,-.44,0,_),dn(.055,le.skin,0,-.48,0,_,6,5),_}),n.tablet&&t.userData.arms.forEach(g=>{g.rotation.x=-.9,g.rotation.z=g.position.x>0?-.35:.35})}if(n.hair&&(dn(.19,n.hair,0,h+.05,-.03,c,7,4).scale.y=.7),n.helmet&&(dn(.2,n.helmet,0,h+.08,0,c,7,4).scale.y=.55),n.tablet){let u=gt(.34,.26,.03,"#2b3550",0,.36,.27,c);u.rotation.x=-.6}if(r==="sit"&&n.chair){let u=n.seat??.45,f=Dn(t);if(n.chair==="벤치"){gt(1.3,.05,.4,"#c99a62",0,u-.05,.1,f);for(let g of[-.55,.55])gt(.07,u-.05,.34,"#6b5a45",g,0,.1,f)}else{let g=n.chairColor||le.chair[0];gt(.48,.07,.46,g,0,u-.07,.1,f),gt(.46,.46,.07,g,0,u+.1,-.33,f),gt(.07,.2,.05,"#3a3f4a",0,u-.06,-.3,f),gt(.07,.05,.2,"#3a3f4a",0,u-.06,-.2,f),en(.03,.03,u-.13,"#3a3f4a",0,.06,.1,f,8);for(let _=0;_<5;_++){let p=Dn(f,0,.03,.1);p.rotation.y=_*xe*2/5,gt(.05,.03,.3,"#3a3f4a",0,0,.15,p)}}}t.userData.legs=l,t.userData.up=c,t.userData.body=i;let d=Math.random()*6;if(r==="walk"||r==="run"){let u=r==="run",f=u?13:7,g=u?.8:.5,_=u?.06:.035;on(t,(p,m)=>{d+=m*f*(n.speed||1);let x=Math.sin(d)*g;l[0].rotation.x=x,l[1].rotation.x=-x;let y=t.userData.arms;y&&!n.tablet&&(y[0].rotation.x=-x*.8,y[1].rotation.x=x*.8),i.position.y=Math.abs(Math.sin(d))*_})}else if(r==="bow")on(t,u=>{let f=u%4-.5;c.rotation.x=f>0&&f<1.3?Math.sin(f/1.3*xe)*.62:0});else if(r==="sit"){let u=t.rotation.y;on(t,f=>{i.rotation.y=Math.sin(f*.6+d)*.12})}else n.look&&on(t,u=>{i.rotation.y=Math.sin(u*.5+d)*.45});return t}function Iy(n={}){let t=new k,e=Be({color:n.color||"#2b3550",swim:2});e.rotation.x=xe/2.2,e.position.set(0,0,-.85),t.add(e);let i=[];for(let s=0;s<4;s++)i.push(dn(.07,new pe({color:"#ffffff",transparent:!0,opacity:.7}),0,0,0,t,8,6));return on(t,s=>i.forEach((r,o)=>{let a=(s*.8+o/4)%1;r.position.set(.15,.2+a*1.3,.6-a*.1),r.material.opacity=.8*(1-a)}))}function Uy(n={}){let t=new k,e=Dn(t);gt(.55,.08,2.1,n.board||le.yellow,0,0,0,e);let i=Be({color:n.color||le.blue,swim:1});return i.rotation.y=xe/2,i.position.y=.08,e.add(i),on(t,s=>{e.rotation.z=Math.sin(s*1.6)*.12,e.position.y=Math.sin(s*1.3)*.05})}function Dy(n={}){let t=new k,e=n.s||1;return en(.22,.28,1,le.trunk,0,0,0,t,6),Qe(new De(1.3,3.2,7),Nn(n.leaf||le.leaf[0]),0,2.6,0,t),t.scale.setScalar(e),t}function Ny(n={}){let t=new k;return en(.18,.25,2.6,le.trunkRound,0,0,0,t,6),Qe(new rs(1.9,0),Nn(n.leaf||le.leafRound[0]),0,3.9,0,t).scale.set(1,1.15,1),t.scale.setScalar(n.s||1),t}function Hy(n={}){let t=n.w||30,e=n.d||30,i=new Re(t,e,Math.round(t),Math.round(e));i.rotateX(-xe/2);let s=i.attributes.position.array.slice(),r=i.attributes.position.count,o=new Float32Array(r*3),a=new jt(le.seaA),c=new jt(le.seaB),l=new jt;for(let g=0;g<r;g++)l.copy(a).lerp(c,(s[g*3+2]+e/2)/e),o.set([l.r,l.g,l.b],g*3);i.setAttribute("color",new Ln(o,3));let h=new Ct(i,new Me({vertexColors:!0,flatShading:!0}));h.receiveShadow=!0;let d=new k;d.add(h);let u=(g,_,p)=>.12*Math.sin(.32*g+.4*_+p*1.1)+.08*Math.cos(.27*_-p*.8+.2*g),f=-1;return on(d,g=>{if(g-f<.04)return;f=g;let _=i.attributes.position.array;for(let p=0;p<_.length;p+=3)_[p+1]=u(s[p],s[p+2],g);i.attributes.position.needsUpdate=!0,i.computeVertexNormals()})}function Oy(n={}){let t=n.r||10,e=n.seed||1,i=new Pe;for(let a=0;a<12;a++){let c=a/12*xe*2,l=.8+.2*Math.sin(a*2.3+e),h=Math.cos(c)*t*l*1.3,d=Math.sin(c)*t*l*.82;a?i.lineTo(h,-d):i.moveTo(h,-d)}let s=new Ke(i,{depth:1.3,bevelEnabled:!1});s.rotateX(-xe/2);let r=new Ct(s,[Nn(n.top||le.ground),Nn(le.sand)]);r.position.y=-.5,r.castShadow=r.receiveShadow=!0;let o=new k;return o.add(r),o}function Fy(n={}){let t=new k,e=n.r||28,i=n.h||36;return Qe(new De(e,i,7),"#b9cfe0",0,i/2,0,t),Qe(new De(e*.45,i*.45,7),"#ffffff",0,i*.775+.02,0,t),t}function zy(n={}){let t=n.r||2.5,e=Us(n.seed||3),i=new Pe,s=6+Math.floor(e()*5);for(let c=0;c<s;c++){let l=(c+un(-.25,.25,e))/s*xe*2,h=un(.6,1,e);c?i.lineTo(Math.cos(l)*h,Math.sin(l)*h):i.moveTo(Math.cos(l)*h,Math.sin(l)*h)}let r=new Ke(i,{depth:.28,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});r.rotateX(-xe/2);let o=new k,a=Qe(r,"#f7fbff",0,0,0,o);return a.scale.set(t,1,t),on(o,c=>{a.position.y=Math.sin(c*1.1+t)*.06-.04})}function By(n={}){let t=new k,e=Us(n.seed||5),i=new rs(1,1),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=un(.8,1.12,e);s.setXYZ(r,s.getX(r)*o,Math.max(s.getY(r)*o*1.3,-.3),s.getZ(r)*o)}return i.computeVertexNormals(),Qe(i,"#d9ecf7",0,0,0,t).scale.setScalar(n.s||5),t}function Gy(){let n=new k,t=Dn(n,0,0,0,-xe/2,.9),e="#f4efe1";dn(.62,e,0,.95,0,t).scale.set(1.45,.92,.92),dn(.36,e,.95,1.18,0,t),dn(.17,e,1.27,1.1,0,t),dn(.06,"#2a2a33",1.43,1.13,0,t);for(let i of[-.15,.15])dn(.045,"#2a2a33",1.18,1.3,i,t),dn(.09,e,.86,1.48,i*1.6,t);for(let[i,s]of[[.55,.3],[.55,-.3],[-.55,.3],[-.55,-.3]])en(.16,.18,.6,e,i,0,s,t,7);return n}function ky(n={}){let t=new k,e=Us(n.seed||11),i=new De(.07,1.5,3);i.translate(0,.75,0);let s=new De(.13,.55,5);s.translate(0,.27,0);let r=[];for(let o=0;o<9;o++){let a={a:un(0,6.3,e),lean:un(.12,.45,e),h:un(.7,1.15,e),ph:un(0,6.3,e)},c=Dn(t,Math.cos(a.a)*.08,0,Math.sin(a.a)*.08),l=new Ct(i,Nn(o%3?"#a9b85e":"#c9bb7c"));if(l.scale.y=a.h,l.castShadow=!0,c.add(l),o<4){let h=new Ct(s,Nn("#a5825a"));h.position.y=1.5*a.h,c.add(h)}a.piv=c,r.push(a)}return on(t,o=>r.forEach(a=>{let c=Math.sin(o*1.2+a.ph)*.06;a.piv.rotation.set(Math.sin(a.a)*a.lean+c,0,Math.cos(a.a)*a.lean+c*.5)}))}function Nd(n,t,e=1.3,i=.85){let s=[];for(let r=0;r<10;r++){let o=r/10*xe*2,a=n*un(.75,1.1,t);s.push([Math.cos(o)*a*e,Math.sin(o)*a*i])}return s}function Ah(n,t,e,i,s){let r=new Pe;n.forEach(([c,l],h)=>h?r.lineTo(c,-l):r.moveTo(c,-l));let o=new Ke(r,{depth:i,bevelEnabled:!1});o.rotateX(-xe/2);let a=new Ct(o,Array.isArray(t)?t.map(c=>Nn(c)):Nn(t));return a.position.y=e,a.receiveShadow=!0,s.add(a),a}function Vy(n={}){let t=new k;return Ah(Nd(n.r||3,Us(n.seed||2)),"#8fae5a",0,.05,t),t}function Wy(n={}){let t=new k,e=n.r||10,i=Us(n.seed||4);Ah(Nd(e,i,1.3,.9),["#a89a74","#8f8466"],-.3,.3,t);let s=[],r=[];for(let o=0;o<=12;o++){let a=-e*.8+o/12*e*1.5,c=Math.sin(o*.6)*e*.25,l=.5+o*.05;s.push([c-l,a]),r.unshift([c+l,a])}return Ah(s.concat(r),"#86a9d0",0,.02,t),t}function Xy(){let n=new k,t=Dn(n,0,0,0,-xe/2,.45);en(.025,.025,.9,"#3a3a3a",.08,0,0,t,4),en(.025,.025,.9,"#3a3a3a",-.08,0,0,t,4),dn(.34,"#ffffff",0,1.08,0,t,9,7).scale.set(1.55,.82,.78),Qe(new De(.16,.5,5),"#ffffff",-.6,1.1,0,t).rotation.z=xe/2+.3;let e=Qe(new Gt(.07,.09,.55,6),"#ffffff",.48,1.32,0,t);e.rotation.z=-.7;let i=Qe(new Gt(.06,.07,.55,6),"#ffffff",.62,1.72,0,t);return i.rotation.z=.35,dn(.12,"#ffffff",.56,2,0,t,7,5),Qe(new De(.045,.5,4),"#f2c04b",.86,1.98,0,t).rotation.z=-xe/2-.1,on(n,s=>{t.rotation.y=-xe/2+Math.sin(s*.35)*.35})}function qy(n={}){let t=new k,e=Dn(t,0,.08,0,-xe/2,.45),i=n.color||"#d9534a";dn(.17,i,0,0,0,e,8,5).scale.set(1.25,.5,1);for(let s of[-1,1]){dn(.07,i,.16,.04,s*.17,e,6,4).scale.set(1.2,.8,.8);for(let r=0;r<3;r++){let o=gt(.03,.03,.14,"#7a2a1e",-.05+r*.06,-.045,s*.2,e);o.rotation.x=s*.5}}return dn(.03,"#1d2230",.12,.09,.06,e,5,4),dn(.03,"#1d2230",.12,.09,-.06,e,5,4),on(t,s=>{let r=Math.sin(s*.7);e.position.x=r*.25,e.position.y=.08+Math.abs(Math.sin(s*9))*.01})}function Yy(){let n=new k,t=.8,e=new Ct(new ss(.16*t,12),new pe({color:"#3d2f22"}));e.rotation.x=-xe/2,e.position.y=.005,n.add(e);let i=Dn(n,0,0,0,0,t);dn(.16,"#b0604a",0,0,0,i,8,6).scale.set(1,1.3,1);for(let s=0;s<6;s++){let r=s/6*xe*2,o=gt(.04,.04,.42,"#c0705a",Math.cos(r)*.16,-.16,Math.sin(r)*.16,i);o.rotation.y=-r,o.rotation.x=.9}return on(n,s=>{let r=s*.25%1,o=r<.6?Math.sin(r/.6*xe):0;i.position.y=(-.25+o*.45)*t,i.visible=o>.05,i.rotation.y=s*.6})}var Ud={회색:["#b9c9d8","#a9b9c8"],주황:["#f08a5a","#e07a4a"],노랑:["#f2c04b","#d9a93a"],하늘:["#9fb8d0","#8fa8c0"]};function Hd(n="회색"){let[t,e]=Ud[n]||Ud.회색,i=new k,s=dn(.2,t,0,0,0,i,7,5);s.scale.set(1.9,.7,.55),Qe(new De(.14,.3,4),e,-.42,0,0,s,!1).rotation.z=xe/2;let r=new k;return i.rotation.y=-xe/2,r.add(i),r.scale.setScalar(.3),r}function Od(n={}){let t=new k,e=Hd(n.kind);return t.add(e),n.jump?on(t,i=>{let s=i*.55%2.6,r=s<1?Math.sin(s*xe):-1;e.visible=r>0,e.position.set(0,r*.6,-.5+s*.45),e.rotation.x=-(.5-Math.min(s,1))*1.5}):on(t,i=>{e.position.y=Math.sin(i*2)*.03,e.rotation.y=Math.sin(i*3)*.12}),t}function Fd(){let n=new k,t=Dn(n,0,0,0,-xe/2,.7),e=new tn(.5,14,10);Qe(e,"#24395f",0,0,0,t).scale.set(1.6,.5,.42),Qe(e,"#c9d3de",0,-.08,0,t).scale.set(1.45,.34,.38);let r=Qe(new De(.28,.5,4),"#24395f",-.92,0,0,t);r.rotation.z=xe/2,r.scale.set(1,1,.25),Qe(new De(.12,.34,3),"#24395f",.1,.26,0,t);for(let o=0;o<3;o++)gt(.06,.06,.06,"#f2c230",-.35-o*.15,.11,0,t);return on(n,o=>{r.rotation.x=Math.sin(o*6)*.3})}function Zy(n={}){let t=new k,e=n.n||(n.tuna?14:30),i=n.r||(n.tuna?4:2.5),s=n.h||2,r=[],o=Us(9);for(let a=0;a<e;a++){let c=n.tuna?Fd():Hd(a%3?"회색":"주황");n.tuna&&c.scale.setScalar(un(.85,1.25,o)),t.add(c),r.push({f:c,r:un(i*.3,i,o),y:un(.3,s,o),w:un(.35,.6,o)*(a%5?1:-1),ph:un(0,6.3,o)})}return on(t,a=>r.forEach(c=>{let l=c.ph+a*c.w;c.f.position.set(Math.cos(l)*c.r,c.y+Math.sin(a+c.ph)*.1,Math.sin(l)*c.r),c.f.rotation.y=Math.atan2(-Math.sin(l)*Math.sign(c.w),Math.cos(l)*Math.sign(c.w))}))}function Jy(n={}){let t=new k,e=n.r||10,i=Us(n.seed||6),s=new Ct(new ss(e,24),Nn("#e2cb8e"));s.rotation.x=-xe/2,s.receiveShadow=!0,t.add(s);for(let o=0;o<14;o++){let a=un(0,6.3,i),c=un(e*.45,e*.9,i);Qe(new cc(un(.35,.8,i),0),"#8f8a80",Math.cos(a)*c,.1,Math.sin(a)*c,t).scale.y=.6}let r=[];for(let o=0;o<16;o++){let a=un(0,6.3,i),c=un(e*.45,e*.9,i),l=un(1.6,3.2,i),h=Dn(t,Math.cos(a)*c,0,Math.sin(a)*c);en(.07,.12,l,o%2?"#4f9a5a":"#6fae4a",0,0,0,h,5),r.push({piv:h,ph:un(0,6,i)})}return on(t,o=>r.forEach(a=>{a.piv.rotation.z=Math.sin(o*.9+a.ph)*.08,a.piv.rotation.x=Math.cos(o*.7+a.ph)*.05}))}function $y(n={}){let t=new k,e=n.s||2,i=new Me({color:"#f4f6fa",transparent:!0,opacity:.55,depthWrite:!1});return[[0,1,0,2.4],[2.4,.9,.8,2],[-2.4,.8,-.4,2.1],[1,1.2,-1.6,1.8],[-1,1,1.5,1.9],[3.8,.7,-.8,1.5],[-3.8,.6,.8,1.6]].forEach(([s,r,o,a])=>{let c=new Ct(new tn(a*e,10,8),i);c.position.set(s*e,r*e,o*e),c.scale.y=.55,t.add(c)}),on(t,s=>{t.position.x=Math.sin(s*.15)*e*.6})}var Gi="#ffffff";function zd(){let n=new k;return gt(1.4,.72,.75,Gi,0,0,0,n),n}function Ky(n={}){let t=new k;return gt(.5,.5,.5,n.color||le.chair[0],0,0,0,t),t}function Bd(n={}){let t=zd();if(gt(.5,.5,.5,n.chairColor||le.chair[1],0,0,.75,t),n.monitor!==!1&&(Lh(t,.8,.5,0,1.05,-.18),gt(.08,.2,.08,"#9aa3b0",0,.72,-.2,t)),n.worker!==!1){let e=Be({pose:"sit",seat:.5,color:n.color||le.clothes[0]});e.position.z=.78,e.rotation.y=xe,t.add(e)}return t}function Qy(n={}){let t=new k,e=n.L||3.6,i=1.2;gt(e,.74,i,le.wood,0,0,0,t);for(let s=-e/2+.6;s<e/2-.3;s+=1)for(let r of[-i/2-.45,i/2+.45])gt(.48,.5,.48,"#2c3e8f",s,0,r,t);return t}function jy(){let n=new k;en(.6,.6,.72,le.wood,0,0,0,n,14);for(let t=0;t<3;t++)gt(.5,.45,.5,"#3fb4cf",Math.cos(t*2.1)*1.05,0,Math.sin(t*2.1)*1.05,n);return n}function Gd(n={}){let t=new k,e=n.color||"#e9dfc6";return gt(.85,.42,.85,e,0,0,0,t),gt(.85,.78,.18,e,0,0,-.34,t),t}function tx(){let n=new k;return["#9a9a9e","#f0b733","#e6dccb","#bdb8ae"].forEach((e,i)=>{let s=(i-1.5)*1.15;gt(1.1,.42,.9,e,s,0,0,n),gt(1.12,.8,.22,e==="#f0b733"?"#e6dccb":e,s,0,-.4,n)}),n}function ex(n={}){let t=new k,e=n.L||2.8,i="#c9955f",s="#c9cbcf";gt(e+1.4,1.1,.1,i,0,0,-.42,t);for(let r of[-(e/2+.35),e/2+.35])gt(.7,.55,.73,i,r,0,0,t);return gt(e,.4,.73,i,0,0,0,t),gt(e,.12,.7,s,0,.4,.015,t),gt(e,.38,.2,s,0,.62,-.27,t),n.table!==!1&&(gt(1.8,.42,.65,xc("#d6eef5",.55),0,0,1.15,t),Dd(t,-.7,2.1),Dd(t,.7,2.1)),t}function Dd(n,t,e){let i=Gd();i.position.set(t,0,e),i.rotation.y=xe,n.add(i)}function nx(n={}){let t=new k,e=n.L||4,i="#c9955f",s="#2b2f36";gt(e,.06,.7,i,0,1.02,0,t),gt(e,.3,.1,i,0,1.02,-.32,t);for(let r=-e/2+.1;r<e/2;r+=1.2)gt(.07,1.02,.07,s,r,0,-.3,t);gt(e,.05,.07,s,0,.3,-.3,t);for(let r=-e/2+.45;r<e/2-.2;r+=.85)en(.2,.2,.72,"#f7f7f5",r,0,.6,t,16);return t}function ix(n={}){let t=new k,e=n.w||2.2,i=n.d||2.2,s=Gi,r=1.6;gt(e,r,.14,s,0,0,-i/2,t),gt(.14,r,i,s,-e/2,0,0,t),gt(.14,r,i,s,e/2,0,0,t);let o=Bd({worker:n.worker!==!1});return o.position.z=-i/2+.45,t.add(o),t}function sx(){let n=new k;return gt(3,.95,.8,"#6f7681",0,0,-.2,n),gt(3,1.2,.4,"#5d6470",0,0,.4,n),gt(3.1,.05,1.3,"#f2f4f7",0,1.2,0,n),gt(.5,.32,.05,"#1d2430",0,1.29,-.2,n),n}function rx(){let n=new k,t="#efe6d6";en(.34,.34,.06,Gi,0,.7,0,n,16),en(.04,.04,.7,"#c9d1dc",0,0,0,n,6);for(let e of[-.75,.75]){let i=Dn(n,0,0,e,e>0?xe:0);gt(.62,.55,.6,t,0,0,0,i),gt(.62,.42,.1,t,0,.41,-.28,i)}return n}function ox(n={}){let t=new k,e=n.L||3;return gt(e,.88,.65,"#f6f7f8",0,0,0,t),gt(e,.04,.67,"#e4e1da",0,.88,0,t),gt(.8,.03,.4,Nn("#8d949c"),-e/2+1.4,.9,.05,t),gt(e,.05,.3,"#f6f7f8",0,1.9,-.17,t),t}function ax(){let n=new k;return gt(.8,1.8,.75,"#5f646b",0,0,0,n),gt(.04,.7,.04,"#c9d1dc",.3,.9,.39,n),n}function cx(){let n=new k;return gt(.4,1.25,.4,"#f6f7f8",0,0,0,n),gt(.2,.08,.05,"#2f6fb8",0,.95,.21,n),n}function lx(){let n=new k;en(.42,.42,.04,"#f6f7f8",0,.7,0,n,18),en(.06,.06,.7,"#f6f7f8",0,0,0,n,8);for(let[t,e]of[[.75,0],[-.75,0],[0,.75],[0,-.75]])gt(.44,.06,.44,"#9aa0a8",t,.4,e,n),gt(.4,.4,.4,"#d8b88c",t,0,e,n),gt(e?.44:.06,.32,t?.44:.06,"#f6f7f8",t*1.27,.46,e*1.27,n);return n}function hx(){let n=new k;gt(4.4,3.4,.5,"#eef0e2",0,0,0,n);let t=new Ct(new Re(3.4,2),new pe({color:"#c9b8f0"}));return t.position.set(0,2.1,.26),n.add(t),n}var Is="#2f3540",kd="#4a5160",Kr="#aeb6bf";function fx(){let n=new k;gt(.76,.22,1.9,Is,0,0,0,n),gt(.56,.03,1.6,kd,0,.22,.05,n);for(let t of[-.34,.34])gt(.08,1.25,.1,Kr,t,0,-.9,n);return gt(.8,.1,.35,Is,0,1.25,-.88,n),n}function ux(){let n=new k;gt(.24,.12,1.1,Is,0,0,0,n),gt(.12,.6,.12,Kr,0,.12,.3,n),gt(.36,.08,.45,Is,0,.72,.27,n),gt(.12,.85,.12,Kr,0,.12,-.4,n),gt(.6,.05,.18,Is,0,.97,-.45,n);let t=Qe(new Gt(.25,.25,.08,14),"#c94b4b",0,.35,-.1,n);return t.rotation.z=xe/2,n}function dx(){let n=new k;gt(.45,.1,1.8,Is,0,.4,0,n);for(let t of[-.7,.7])gt(.15,.4,.1,Kr,0,0,t,n);return n}function px(){let n=new k;for(let t of[-1.45,1.45])gt(.1,2.1,2.6,Kr,t,0,0,n);gt(2.9,.06,2.6,Kr,0,2.1,0,n),gt(2.3,1.1,.5,Is,0,0,-1,n),gt(1.2,.12,1.2,kd,0,.35,.2,n);for(let t of[-1.05,1.05])gt(.1,.05,1.8,Is,t,1.45,.1,n);return n}function mx(){let n=new k;gt(2.4,.86,.75,Gi,0,0,0,n),gt(2.5,.05,.82,"#2b3550",0,.86,0,n);let t=Dn(n,-.5,.91,0);gt(.2,.06,.2,"#2b3550",0,0,0,t),en(.03,.03,.28,"#d0d0d0",0,.06,0,t,6).rotation.z=.3,en(.05,.035,.15,"#2b3550",.05,.31,0,t,6),[["#e2484d",.2],["#2f9e9a",.45],["#f2c04b",.7]].forEach(([i,s])=>en(.05,.06,.18,xc(i,.85),s,.91,0,n,8));let e=Be({color:Gi,hair:le.hairDark});return e.position.z=.7,e.rotation.y=xe,n.add(e),n}function gx(){let n=new k;gt(1.6,.7,.8,"#5a6170",0,0,0,n),gt(1.5,.9,.7,xc("#9fd8f2",.5),0,.7,0,n);for(let e=0;e<3;e++)Qe(new De(.06,.6,4),"#4f9a6a",-.45+e*.45,1,-.1,n);let t=Od({kind:"주황"});return t.position.y=1.2,n.add(t),on(n,e=>{t.position.x=Math.sin(e*.8)*.5,t.rotation.y=Math.cos(e*.8)>0?xe/2:-xe/2})}function Vd(n={}){let t=new k,e=.9,i=2.4,s=1.25,r=$r((f,g,_)=>{},128,256),o=r.userData.canvas,a=o.getContext("2d"),c=()=>{a.fillStyle="#1d2740",a.fillRect(0,0,128,256);for(let f=0;f<14;f++){a.fillStyle="#2c3a5e",a.fillRect(10,8+f*17.5,108,12);for(let g=0;g<6;g++)a.fillStyle=Math.random()<.6?"#5fe0f5":"#7fe08a",a.fillRect(18+g*12,11+f*17.5,6,6)}r.needsUpdate=!0};c();let l=Nn("#1d2740"),h=Nn("#2b3550"),d=new pe({map:r});if(Qe(new Se(e,i,s),[l,l,h,l,d,l],0,i/2,0,t),gt(e+.04,.1,s+.06,"#2b3550",0,i,0,t),gt(e*.32,.1,s+.06,le.yellow,0,i+.08,0,t),n.no){let f=$r((_,p,m)=>{_.fillStyle="#fff",_.fillRect(0,0,p,m),_.fillStyle="#1d2740",_.font='900 62px "Noto Sans KR",sans-serif',_.textAlign="center",_.textBaseline="middle",_.fillText(String(n.no).padStart(2,"0"),64,52)},128,96),g=new Ct(new Re(.6,.45),new pe({map:f}));g.position.set(0,i-.35,s/2+.015),t.add(g)}let u=0;return on(t,f=>{f-u>.6&&(u=f,c())})}function _x(n={}){let t=new k,e=n.n||6,i=.5,s=0;for(let[r,o]of[[-1.9,0],[1.9,xe]])for(let a=0;a<e;a++){let c=Vd({no:++s});c.position.set((a-(e-1)/2)*(.9+i),0,r),c.rotation.y=o,t.add(c)}for(let r of[-.7,0,.7]){let o=new Ct(new Se(e*1.4,.03,.14),new pe({color:"#53d6ff"}));o.position.set(0,.02,r),t.add(o)}return t}function yx(){let n=new k;gt(4,.75,1,Gi,0,0,0,n);for(let e of[-1,1])Lh(n,1.5,.95,e,1.45,-.2,Ly),gt(.1,.5,.1,"#9aa3b0",e,.75,-.25,n);let t=Be({pose:"sit",seat:.5,color:Gi});return t.position.z=1.2,t.rotation.y=xe,n.add(t),n}function xx(n={}){let t=new k,e=Nn("#dfe4ea"),i=n.image?new lc().load(n.image):$r((s,r,o)=>{s.fillStyle="#ffffff",s.fillRect(0,0,r,o),s.fillStyle="#2c3e8f",s.fillRect(0,0,r,220),s.fillStyle="#fff",s.font='900 58px "Noto Sans KR",sans-serif',s.fillText("기업 이름",34,130),s.fillStyle="#2c3e8f",s.font='700 36px "Noto Sans KR",sans-serif',["주요 기술","제품·서비스","실증 사례"].forEach((a,c)=>s.fillText(a,34,330+c*230)),s.fillStyle="#e6ebf2";for(let a=0;a<3;a++)s.fillRect(34,360+a*230,r-68,140);s.fillStyle="#ef7a32",s.fillRect(0,o-40,r,40)},410,1120);return i.colorSpace=ke,Qe(new Se(.82,2.24,.05),[e,e,e,e,new pe({map:i}),e],0,1.3,0,t),gt(.7,.06,.36,"#9aa3b0",0,0,0,t),t}var Ch={스타트업:"#e0702a",입주기업:"#2c3e8f",입주가능:"#6fa82e",앵커기업:"#ef7a32",KMI:"#2f6fb8"};function vx(n={}){let t=new k,e=Ch[n.kind]||Ch.입주기업,i=Dn(t,-.55,0,0);gt(1.1,2.15,.26,e,.55,0,0,i);for(let c of[.16,-.16])dn(.06,"#e7e9ee",.98,1.05,c,i,8,6);let s=n.label||"000 기업명",r=document.createElement("canvas");r.width=512,r.height=128;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,128),o.fillStyle="#fff",o.font='900 56px "Noto Sans KR",sans-serif',o.textBaseline="middle",o.fillText(s,22,66);let a=new Bi(r);a.colorSpace=ke;for(let[c,l]of[[.1,0],[-.1,xe]]){let h=new Ct(new Re(2,.5),new pe({map:a}));h.position.set(.25,2.55,c),h.rotation.y=l,t.add(h)}return t.userData.open=0,on(t,(c,l)=>{let h=n.auto?c%6<3?1:0:t.userData.open;i.userData.a=(i.userData.a||0)+(h-(i.userData.a||0))*Math.min(1,l*4),i.rotation.y=-i.userData.a*1.45})}function Ex(){let n=new k,t=2.6,e=2.2;return gt(t,2.7,e,Gi,0,0,0,n),gt(t-.9,2.1,.08,"#5d6b82",0,0,e/2,n),gt(t-1.1,2,.05,Nn("#c9d1dc"),0,.05,e/2+.05,n),gt(.02,2,.06,"#9aa3b0",0,.05,e/2+.06,n),n}function Mx(n={}){let t=new k,e=n.L||5,i=2.7,s=7,r="#cfd6e0";gt(e,.3,i,r,0,0,0,t);for(let o=0;o<s;o++){let a=-e/2+e*(o+.5)/s;gt(e/s,.3+(o+1)*.18,i/2,r,a,0,-i/4,t),gt(e/s,.3+(s-o)*.18,i/2,r,a,0,i/4,t)}return t}function bx(){let n=new k;gt(2.6,2.6,.14,"#7d8596",0,0,0,n);for(let t=1;t<4;t++)gt(2.6,.05,.18,"#c3cad6",0,t*.62,0,n);return n}function Sx(){let n=new k;return gt(1.2,1.1,.5,"#c8a46a",0,0,0,n),gt(.02,.9,.02,"#8a6a3a",0,.1,.26,n),n}function Tx(n={}){let t=new k;return gt(n.L||4,n.h||2.4,.14,Gi,0,0,0,t),t}var zt=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),$n=le.clothes;var YE=[zt("person.stand","사람","서 있는 사람","미래상 · 층별 안내","키 1.7m. 옷 색을 바꿔 씀",Be,[{label:"파랑",o:{color:$n[0]}},{label:"주황",o:{color:$n[1]}},{label:"남색",o:{color:$n[2]}},{label:"청록",o:{color:$n[3]}},{label:"빨강",o:{color:$n[4]}},{label:"연두",o:{color:$n[5]}},{label:"흰색",o:{color:$n[6]}}]),zt("person.walk","사람","걷는 사람","층별 안내","다리를 번갈아 내딛음. 장면에서는 정해진 길을 따라 이동",n=>Be({...n,pose:"walk"}),[{label:"파랑",o:{color:$n[0]}},{label:"주황",o:{color:$n[1]}},{label:"연두",o:{color:$n[5]}}]),zt("person.run","사람","달리는 사람","층별 안내(체력단련실)","제자리 달리기",n=>Be({...n,pose:"run"}),[{label:"빨강",o:{color:$n[4]}}]),zt("person.sit","사람","앉은 사람","미래상 · 층별 안내","앉는 높이 0.45m 기준. 몸을 조금씩 돌림. o.chair로 의자(사무 의자) · 벤치를 함께 놓음",n=>Be({...n,pose:"sit"}),[{label:"파랑",o:{color:$n[0]}},{label:"흰색",o:{color:$n[6]}},{label:"의자에 앉음",o:{color:$n[0],chair:!0}},{label:"벤치에 앉음",o:{color:$n[1],chair:"벤치"}}]),zt("person.bow","사람","인사하는 사람","층별 안내(입주기업 문 앞)","허리 숙여 인사를 되풀이",n=>Be({...n,pose:"bow"}),[{label:"남색",o:{color:$n[2]}}]),zt("person.worker","사람","작업자(안전모)","미래상(부두·위판장)","안전모 색을 고름",n=>Be({color:le.orange,helmet:"#ffffff",...n}),[{label:"흰 안전모",o:{helmet:"#ffffff"}},{label:"노란 안전모",o:{helmet:le.yellow,color:le.yellow}}]),zt("person.inspector","사람","검수원(태블릿)","미래상(어획량 자원관리)","노란 안전모와 태블릿",n=>Be({color:le.navy,helmet:le.yellow,tablet:!0,...n})),zt("person.researcher","사람","연구원","미래상(해양바이오 연구동)","흰 옷과 머리카락",n=>Be({color:Gi,...n}),[{label:"검은 머리",o:{hair:le.hairDark}},{label:"갈색 머리",o:{hair:le.hairBrown}}]),zt("person.swim","사람","수영객","미래상(해양관광)","수영복 두 가지",n=>Be({color:le.red,...n}),[{label:"하의만",o:{swim:1}},{label:"전신",o:{swim:2,color:le.teal}}]),zt("person.surfer","사람","서퍼(보드 포함)","미래상(해양관광)","보드 길이 2.1m. 파도에 흔들림",Uy),zt("person.diver","사람","다이버","미래상(해양관광)","물속 자세와 올라가는 물방울",Iy),zt("nature.coneTree","자연","나무(원뿔형)","미래상 · 층별 안내 배경","높이 약 4.2m. 잎 색 세 가지",Dy,[{label:"초록",o:{leaf:le.leaf[0]}},{label:"짙은 초록",o:{leaf:le.leaf[1]}},{label:"연한 초록",o:{leaf:le.leaf[2]}}]),zt("nature.roundTree","자연","나무(둥근 잎)","층별 안내 조경","높이 약 6m",Ny,[{label:"초록",o:{leaf:le.leafRound[0]}},{label:"연두",o:{leaf:le.leafRound[1]}}]),zt("nature.sea","자연","바다(물결)","미래상 · 층별 안내","크기를 정해 깔고 물결이 움직임. 기본 30×30m",Hy),zt("nature.island","자연","섬","미래상","수면 위 0.8m, 옆면 모래색. 기본 반지름 10m",Oy,[{label:"작은 섬",o:{r:6,seed:1}},{label:"큰 섬",o:{r:12,seed:2}}]),zt("nature.tidalFlat","자연","갯벌과 갯골","미래상(습지·블루카본)","갯벌 바닥과 굽은 물길",Wy),zt("nature.saltMarsh","자연","염생식물 군락","미래상(습지)","갯벌 위 풀밭",Vy),zt("nature.reeds","자연","갈대 덤불","미래상(습지)","높이 1.5~2m. 바람에 흔들림",ky),zt("nature.egret","자연","백로","미래상(습지)","키 약 0.95m. 고개를 천천히 돌림",Xy),zt("nature.crab","자연","게","미래상(갯벌)","폭 약 0.25m. 옆걸음",qy,[{label:"빨강",o:{color:"#d9534a"}},{label:"주황",o:{color:"#e07a3c"}}]),zt("nature.octopus","자연","낙지","미래상(갯벌)","구멍을 드나듦",Yy),zt("nature.fish","자연","물고기","미래상(양식장·습지)","길이 약 0.4m",Od,[{label:"회색",o:{kind:"회색"}},{label:"주황",o:{kind:"주황"}},{label:"노랑",o:{kind:"노랑"}},{label:"뛰어오르기",o:{kind:"하늘",jump:!0}}]),zt("nature.school","자연","물고기 떼","미래상(양식장)","반지름 안에서 돎. 기본 30마리",Zy,[{label:"작은 물고기",o:{}},{label:"참다랑어",o:{tuna:!0}}]),zt("nature.tuna","자연","참다랑어","입주기업 장면(아가비타)","길이 약 1.4m",Fd),zt("nature.seabed","자연","해저면","미래상(양식장 물속)","모래 바닥 · 바위 · 흔들리는 해초",Jy),zt("nature.fog","자연","해무","미래상(AI 해양감시)","천천히 흘러감",$y),zt("nature.snowMountain","자연","설산","미래상(북극항로)","배경용. 기본 높이 36m",Fy),zt("nature.iceberg","자연","빙산","미래상(북극항로)","배경용. 기본 지름 약 10m",By),zt("nature.iceFloe","자연","유빙","미래상(북극항로)","물에 뜬 얼음 조각. 기본 지름 약 4m",zy,[{label:"모양 1",o:{seed:3}},{label:"모양 2",o:{seed:8,r:1.6}}]),zt("nature.polarBear","자연","북극곰","미래상(북극항로)","몸길이 약 2.3m",Gy),zt("office.desk","사무·실내","책상","층별 안내","1.4 × 0.75m, 높이 0.72m",zd),zt("office.chair","사무·실내","간이 의자","층별 안내","0.5m 상자형. 색 네 가지",Ky,le.chair.map((n,t)=>({label:["남색","청록","주황","하늘"][t],o:{color:n}}))),zt("office.workDesk","사무·실내","근무 자리","미래상 · 층별 안내","책상 · 의자 · 화면 · 근무자 한 벌",Bd,[{label:"근무자 있음",o:{}},{label:"빈자리",o:{worker:!1}}]),zt("office.cubicle","사무·실내","칸막이 자리","층별 안내(7층 KMI 셀)","높이 1.6m 칸막이, 앞쪽 트임",ix),zt("office.meeting","사무·실내","회의 탁자","층별 안내(회의실·704호)","나무 탁자와 양쪽 의자. 기본 길이 3.6m",Qy,[{label:"3.6m",o:{L:3.6}},{label:"6m",o:{L:6}}]),zt("office.lounge","사무·실내","라운지 탁자","층별 안내(휴게실)","둥근 탁자와 소파 의자 셋",jy),zt("office.armChair","사무·실내","1인 소파 의자","층별 안내(코지라운지)","등받이가 뒤(-Z)",Gd),zt("office.moduleSofa","사무·실내","모듈 소파","층별 안내(4층 코지라운지)","회색·노랑·베이지 네 칸",tx),zt("office.builtinSofa","사무·실내","붙박이 소파","층별 안내(4층 코지라운지)","나무 상자 사이 소파, 앞에 유리 탁자와 1인 의자",ex,[{label:"탁자 포함",o:{}},{label:"소파만",o:{table:!1}}]),zt("office.standingDesk","사무·실내","스탠딩 데스크","층별 안내(4층 창가)","상판 높이 1.02m, 높은 의자",nx),zt("office.infoDesk","사무·실내","안내데스크","층별 안내(1층 로비)","앞이 높은 2단 카운터",sx),zt("office.cafe","사무·실내","카페 탁자","층별 안내(1층 카페)","둥근 탁자와 의자 둘",rx),zt("office.sink","사무·실내","탕비실 싱크대","층별 안내(탕비실)","긴 싱크대와 위 선반. 기본 3m",ox),zt("office.fridge","사무·실내","냉장고","층별 안내(탕비실)","높이 1.8m",ax),zt("office.purifier","사무·실내","정수기","층별 안내(탕비실)","높이 1.25m",cx),zt("office.pantryTable","사무·실내","탕비실 탁자","층별 안내(탕비실)","둥근 탁자와 의자 넷",lx),zt("office.led","사무·실내","대형 화면 벽","층별 안내(1층 로비)","화면 3.4 × 2.0m",hx),zt("office.treadmill","사무·실내","러닝머신","층별 안내(체력단련실)","길이 1.9m",fx),zt("office.bike","사무·실내","실내 자전거","층별 안내(체력단련실)","",ux),zt("office.bench","사무·실내","운동 벤치","층별 안내(체력단련실)","",dx),zt("office.weight","사무·실내","웨이트 기구","층별 안내(체력단련실)","틀 높이 2.1m",px),zt("office.lab","사무·실내","실험대","미래상(해양바이오 연구동)","현미경 · 시약병 · 연구원",mx),zt("office.tank","사무·실내","연구용 수조","미래상(해양바이오 연구동)","받침 위 수조, 물고기가 오감",gx),zt("office.rack","사무·실내","서버 랙","미래상 · 층별 안내(전산실)","높이 2.4m. 표시등이 깜빡임",Vd,[{label:"번호 없음",o:{}},{label:"번호 01",o:{no:1}}]),zt("office.serverRoom","사무·실내","서버실(랙 12대)","층별 안내(1층 전산실)","두 줄 마주 보기, 가운데 냉복도",_x),zt("office.control","사무·실내","관제석","층별 안내(1층 전산실)","책상 · 화면 둘 · 근무자",yx),zt("office.banner","사무·실내","전시 배너","층별 안내(입주기업 문 옆)","높이 약 2.4m. 기업 배너 그림을 넣어 씀",xx),zt("office.door","사무·실내","방 문(문패)","층별 안내","문 색은 공간 종류에 따름",vx,Object.keys(Ch).map(n=>({label:n,o:{kind:n,label:n==="KMI"?"701 KMI":n==="입주가능"?"406 입주 가능":"000 "+n,auto:!0}}))),zt("office.elevator","사무·실내","엘리베이터","층별 안내","승강로와 문",Ex),zt("office.stairs","사무·실내","계단(꺾인 계단)","층별 안내(코어)","한쪽은 오르고 반대쪽은 내려옴",Mx),zt("office.shutter","사무·실내","고속 셔터 문","층별 안내(1층 연구실 복도)","2.6 × 2.6m",bx),zt("office.cabinet","사무·실내","나무 수납장","층별 안내(7층 KMI)","1.2 × 0.5m, 높이 1.1m",Sx),zt("office.partition","사무·실내","칸막이 벽","층별 안내","두께 0.14m, 높이 2.4m",Tx,[{label:"높이 2.4m",o:{}},{label:"높이 1.6m",o:{h:1.6}}])],Si={put:Qe,B:gt,C:en,S:dn,G:Dn,rnd:un,seeded:Us,addTick:on,glass:xc,tex:$r,mat:Nn,screen:Lh};var{put:Ae,B:K,C:fe,S:ci,G:Hn,seeded:vc,addTick:Ne,tex:zo}=Si,It=Math.PI,ii=n=>new pe({color:n});function Le(n,t,e,i=-It/2,s={}){let r=e/t,o=s.W?s.W/s.W0:r,a=s.H?s.H/s.H0:o*(s.k||1),c=new k;return n.rotation.y+=i,n.scale.multiply(new S(r,a,o)),c.add(n),c.userData.s={x:r,y:a,z:o},c.userData.scale=a,c}var Uh=(n,t)=>{let e=t.userData.s,i=Math.abs(Math.sin(n.rotation.y))>.5;return n.scale.multiply(new S(1/(i?e.z:e.x),1/e.y,1/(i?e.x:e.z))),n},ir=["#ef7a32","#2f9e9a","#3b4f9a","#f2c04b","#7fae3b","#c94c6a","#5aa7d9"],Wd={};function qd(n){return Wd[n]||(Wd[n]=new Me({map:zo((t,e,i)=>{t.fillStyle=n,t.fillRect(0,0,e,i),t.fillStyle="rgba(0,0,0,.13)";for(let s=4;s<128;s+=9)t.fillRect(s,0,3,64);t.fillStyle="rgba(255,255,255,.18)",t.fillRect(0,0,128,4)},128,64)}))}var wx={"20ft":[6.058,2.591,2.438],"40ft":[12.192,2.591,2.438]};function Dh(n={}){let[t,e,i]=wx[n.size||"20ft"],s=new k,r=new Ct(new Se(i,e,t),qd(n.color||ir[0]));return r.position.y=e/2,r.castShadow=r.receiveShadow=!0,s.add(r),s}var Nh=new Se(2.05,.86,1.12),Hh=n=>qd(ir[Math.floor(n()*ir.length)]),Rx=(()=>{let n=new Pe;return n.moveTo(-8.4,-2.3),n.lineTo(4.6,-2.3),n.quadraticCurveTo(7.6,-2.1,8.9,0),n.quadraticCurveTo(7.6,2.1,4.6,2.3),n.lineTo(-8.4,2.3),n.lineTo(-8.6,0),n.closePath(),n})();function Yd(n,t,e="#f5f5f2"){let i=(s,r,o,a=1)=>{let c=new Ke(Rx,{depth:s,bevelEnabled:!1});c.rotateX(-It/2),Ae(c,r,0,o,0,n).scale.set(a,1,a)};i(1.3,"#2f3b55",-1),i(1.75,t,.3),i(.32,e,2.05,.985)}function Ax(n,t=-6.6,e="#f7f7f3"){K(2.6,3,3.7,e,t,2.35,0,n),K(3.1,.95,4.6,e,t+.2,5.35,0,n),K(.06,.42,4.2,"#26375e",t+1.77,5.62,0,n);for(let i of[-2.31,2.31])K(2.6,.36,.06,"#26375e",t+.2,5.65,i,n);for(let i=0;i<3;i++)K(.06,.28,3.2,"#26375e",t+1.32,2.9+i*.8,0,n)}function Cx(n="#d23b3b",t={}){let e=new k,i=vc(t.seed||5);Yd(e,n,t.stripe),Ax(e),fe(.55,.65,1.7,t.funnel||n,-7.8,6.3,0,e),fe(.66,.66,.32,"#f2c04b",-7.8,6.3,0,e);for(let s of[-3.3,-1.15,1,3.15,5.3])for(let r of[-1.18,0,1.18]){let o=s>4.5?r===0?2:1:(t.low?1:2)+(i()<.5?1:0);for(let a=0;a<o;a++){let c=new Ct(Nh,Hh(i));c.position.set(s,2.8+a*.88,r),c.castShadow=!0,e.add(c)}}if(t.icebreaker){let s=Ae(new De(1.25,3.2,4),"#a92e31",8.4,.35,0,e);s.rotation.set(It/4,0,-It/2),s.scale.set(1,1,.55)}if(t.sensor){ci(.75,"#ffffff",-6.4,7.4,0,e),fe(.08,.08,1.2,"#d0d0d0",-5.2,6.3,0,e);let s=fe(.35,.35,.3,"#2f9e9a",-5.2,7.5,0,e);Ne(e,r=>{s.rotation.y=r*4})}else{fe(.06,.06,1.6,"#d0d0d0",-6.4,6.3,0,e);let s=K(1.1,.1,.16,"#f2c04b",-6.4,7.85,0,e);Ne(e,r=>{s.rotation.y=r*1.5})}return e}function yn(n,t=.03){let e=n.userData.scale||1;return Ne(n,i=>{n.children[0].position.y=Math.sin(i*1.3)*t*e,n.children[0].rotation.z=Math.sin(i*.9)*.01})}var Px=33.2/3.05/(61/4.6),Lx={초대형:{c:"#3b4f9a",opt:{},L:399.9,W:61},메탄올:{c:"#b04a8c",opt:{low:!0,funnel:"#7fae3b",stripe:"#7fae3b"},L:350,W:53.5},자율운항:{c:"#2f9e9a",opt:{sensor:!0,low:!0},L:170,W:27},쇄빙형:{c:"#d23b3b",opt:{icebreaker:!0},L:200,W:32}};function Ix(n={}){let t=Lx[n.kind||"초대형"];return yn(Le(Cx(t.c,t.opt),17.5,n.L||t.L,-It/2,{W0:4.6,W:n.W||t.W,k:Px}))}function sr(n="#2f6fb8",t="#ffffff",e=1){let i=new k,s=new Pe;s.moveTo(-2,-.8),s.lineTo(1.2,-.8),s.quadraticCurveTo(2.2,-.6,2.6,0),s.quadraticCurveTo(2.2,.6,1.2,.8),s.lineTo(-2,.8),s.closePath();let r=new Ke(s,{depth:1,bevelEnabled:!1});return r.rotateX(-It/2),Ae(r,n,0,-.4,0,i),K(3.6,.12,1.5,"#f4f4f0",0,.6,0,i),K(1.4,.9,1.2,t,-.8,.7,0,i),K(.05,.3,1,"#26375e",-.08,1.2,0,i),i.scale.setScalar(e),i}function Ux(n={}){return yn(Le(sr(n.hull||"#2f6fb8","#ffffff",1),4.6,n.L||10,-It/2,{W0:1.6,W:3}),.04)}function Dx(){let n=new k,t=sr("#2f6fb8","#ffffff",1.5);n.add(t),fe(.07,.07,3.2,"#ffffff",.6,.7,0,t,6),fe(.06,.06,2.4,"#ffffff",-1.6,.7,0,t,6);let e=fe(.04,.04,2.4,"#ffffff",.6,2.2,0,t,5);return e.rotation.z=1,K(.9,.5,.9,"#ef7a32",1.6,.7,0,t),K(1.6,.35,1.2,"#5aa7d9",1.9,.85,0,n),yn(Le(n,6.9,14.4,-It/2,{W0:2.4,W:4.2}),.04)}function Nx(){let n=sr("#2f6fb8","#ffffff",1.6);fe(.07,.07,3.4,"#ffffff",.5,.7,0,n,6),fe(.04,.04,2,"#ffffff",.5,2.6,0,n,5).rotation.x=It/2;let t=Hn(n,-1.55,1.05,.45);Ae(new Gt(.3,.3,.9,12),"#3a4660",0,0,0,t).rotation.x=It/2;for(let i of[-.47,.47])Ae(new Gt(.42,.42,.06,12),"#ef7a32",0,0,i,t).rotation.x=It/2;K(.9,.45,.8,"#5aa7d9",.2,.7,.45,n),K(.8,.3,.7,"#ffffff",.2,1.15,.45,n);let e=Hx(n,-1.5,.7,-.4);return Ne(n,i=>{t.rotation.z=i*.8,e.move(i)}),yn(Le(n,7.36,47,-It/2,{W0:2.56,W:9.34}),.04)}function Hx(n,t,e,i){let s=Hn(n,t,e,i);fe(.22,.26,.25,"#3a4660",0,0,0,s,10);let r=Hn(s,0,.25,0);fe(.18,.18,.2,"#ef7a32",0,0,0,r,10);let o=Hn(r,0,.2,0);K(.14,1.4,.14,"#ef7a32",0,0,0,o);let a=Hn(o,0,1.4,0);ci(.12,"#3a4660",0,0,0,a,8,6);let c=Hn(a);K(.12,1.4,.12,"#ef7a32",0,0,0,c);let l=Hn(c,0,1.4,0);K(.36,.08,.2,"#3a4660",0,0,0,l);for(let h of[-.08,.08])K(.05,.22,.05,"#3a4660",.12,-.22,h,l);return{move:h=>{r.rotation.y=Math.sin(h*.5)*.8,o.rotation.z=.35+Math.sin(h*.9)*.25,a.rotation.z=-1.1+Math.sin(h*.9+1)*.35}}}function Ox(){let n=sr("#ffffff","#e9eef4",1.35);return K(.05,.45,1.5,"#2f5fb3",1.2,.3,0,n),K(.05,.2,1.5,"#e2484d",1.2,.8,0,n),fe(.05,.05,1.3,"#999",-.9,1.6,0,n),K(.8,.08,.14,"#f2c04b",-.9,2.9,0,n),K(.06,.4,.4,"#2f5fb3",-1.95,.4,0,n),yn(Le(n,6.21,122.3,-It/2,{W0:2.16,W:15}))}function Fx(){let n=new k,t=new Pe;t.moveTo(-1.1,-.38),t.lineTo(.9,-.38),t.lineTo(1.45,0),t.lineTo(.9,.38),t.lineTo(-1.1,.38),t.closePath();let e=new Ke(t,{depth:.55,bevelEnabled:!1});e.rotateX(-It/2),Ae(e,"#ffffff",0,-.2,0,n),K(2.3,.1,.78,"#2f6fb8",.05,.12,0,n),K(.9,.55,.6,"#f4f6f9",-.25,.35,0,n);let i=ci(.09,ii("#ff3b3b"),-.35,1,-.12,n,8,6),s=ci(.09,ii("#3b7bff"),-.35,1,.12,n,8,6);return fe(.03,.03,.1,"#9aa3b0",-.35,.9,0,n,5),Ne(n,r=>{let o=Math.sin(r*8)>0;i.visible=o,s.visible=!o}),yn(Le(n,2.55,42.3,-It/2,{W0:.78,W:6.8}),.05)}function zx(){return yn(Le(sr("#ff8a1a","#ffffff",.9),4.14,15,-It/2,{W0:1.44,W:4.24}),.05)}function Bx(){let n=sr("#ffffff","#2f5fb3",1);return K(.05,.3,1.5,"#2f5fb3",1.3,.3,0,n),yn(Le(n,4.6,68,-It/2,{W0:1.6,W:12.4}))}function Gx(n="#ffffff",t="#2f6fb8",e=!0){let i=new k,s=new Pe;s.moveTo(-1.1,-.42),s.lineTo(.5,-.42),s.quadraticCurveTo(1.05,-.3,1.3,0),s.quadraticCurveTo(1.05,.3,.5,.42),s.lineTo(-1.1,.42),s.closePath();let r=new Ke(s,{depth:.4,bevelEnabled:!1});if(r.rotateX(-It/2),Ae(r,n,0,-.15,0,i),K(2.3,.07,.86,t,-.02,.08,0,i),K(.9,.3,.6,"#ffffff",-.35,.38,0,i),K(.6,.14,.62,"#26375e",-.25,.45,0,i),e){fe(.03,.03,2.6,"#dfe3ea",.1,1.5,0,i,5);let o=new Pe;o.moveTo(0,0),o.lineTo(0,2.3),o.lineTo(-1.1,0),o.closePath(),Ae(new Ps(o),new Me({color:"#fdfdfd",side:Ee}),.05,.3,0,i)}return i}function kx(n={}){return yn(Le(Gx("#ffffff",n.band||"#2f6fb8",n.sail!==!1),2.4,12,-It/2,{W0:.86,W:4}),.04)}function Vx(){let n=new k,t=new Pe;t.moveTo(-7,-1.35),t.lineTo(4.6,-1.35),t.quadraticCurveTo(7.4,-1.1,8.4,0),t.quadraticCurveTo(7.4,1.1,4.6,1.35),t.lineTo(-7,1.35),t.closePath();let e=new Ke(t,{depth:1.7,bevelEnabled:!1});e.rotateX(-It/2),Ae(e,"#ffffff",0,-.75,0,n),Ae(e,"#1f3a6e",0,-.78,0,n).scale.set(1.004,.2,1.01),K(15,.14,2.72,"#2f6fb8",-.3,.62,0,n),[[12.4,2.5,-.6],[11.4,2.36,-.9],[9.8,2.2,-1.3],[7.4,1.9,-1.8]].forEach(([s,r,o],a)=>{let c=.95+a*.62;K(s,.62,r,"#f6f8fb",o,c,0,n),K(s+.02,.16,r+.02,"#5aa7d9",o,c+.3,0,n)}),K(3.2,.08,1.3,"#7fd3f2",-2.6,3.44,0,n),K(1.6,.5,1.5,"#f6f8fb",2.4,3.42,0,n),K(1.62,.14,1.52,"#26375e",2.4,3.66,0,n),fe(.06,.06,1.2,"#d0d0d0",2.8,3.9,0,n,6),fe(.55,.68,1.4,"#d23b3b",-5.2,3.4,0,n,14),fe(.57,.57,.16,"#1f2d4d",-5.2,4.7,0,n,14);for(let s=0;s<7;s++)for(let r of[-1.3,1.3])K(.72,.34,.24,"#ef7a32",-4.6+s*1.25,1.25,r,n);return n}function Wx(){return yn(Le(Vx(),15.4,315.83,-It/2,{W0:2.72,W:43,H0:5.64,H:65}))}var Xd,Xx=()=>Xd||(Xd=zo((n,t,e)=>{n.fillStyle="#5fb84a",n.beginPath(),n.roundRect(4,4,t-8,e-8,22),n.fill(),n.fillStyle="#ffe34a",n.beginPath(),n.moveTo(70,12),n.lineTo(32,70),n.lineTo(60,70),n.lineTo(46,118),n.lineTo(98,52),n.lineTo(68,52),n.lineTo(84,12),n.closePath(),n.fill()},128,128));function Qr(n,t,e,i,s,r,o){let a=new Ct(new Re(t,t),new pe({map:Xx(),transparent:!0}));return a.position.set(e,i,s),a.rotation.set(r,o,0),n.add(a),a}function qx(n={}){let t=n.big!==!1,e=sr("#2f6fb8","#ffffff",t?1.1:.95);return K(3.2,.14,1.66,"#5fc25a",-.4,.02,0,e),t?(K(2.6,.6,1.3,"#ffffff",-.2,1.25,0,e),K(2.4,.18,.05,"#26375e",-.2,1.6,.66,e),K(2.4,.18,.05,"#26375e",-.2,1.6,-.66,e),K(2.5,.06,1.2,"#2c4f8a",-.2,1.88,0,e),Qr(e,.55,.75,1.55,.67,0,0),Qr(e,.55,.75,1.55,-.67,0,It)):(K(1.3,.06,1.1,"#2c4f8a",-.8,1.62,0,e),Qr(e,.45,-.15,1.15,.62,0,0),Qr(e,.45,-.15,1.15,-.62,0,It)),Qr(e,.6,t?-1.1:-.8,t?1.95:1.69,0,-It/2,0),K(.55,.42,1,"#3a4660",-1.75,.6,0,e),K(.57,.07,1.02,ii("#7fe08a"),-1.75,.78,0,e),K(.57,.07,1.02,ii("#7fe08a"),-1.75,.9,0,e),yn(Le(e,4.6*(t?1.1:.95),n.L||40,-It/2,{W0:1.66*(t?1.1:.95),W:n.W||11}),.04)}function Yx(n,t,e="#ffffff",i=512,s=160){return zo((r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.fillStyle=e;let c=a*.72;r.font="bold "+c+'px "Noto Sans KR",sans-serif';let l=r.measureText(n).width;l>o*.9&&(c*=o*.9/l),r.font="bold "+Math.floor(c)+'px "Noto Sans KR",sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(n,o/2,a/2+2)},i,s)}function Zx(){let n=new k,t=new Pe;t.moveTo(-2.4,-.85),t.lineTo(1.5,-.85),t.quadraticCurveTo(2.5,-.65,2.9,0),t.quadraticCurveTo(2.5,.65,1.5,.85),t.lineTo(-2.4,.85),t.closePath();let e=new Ke(t,{depth:.95,bevelEnabled:!1});e.rotateX(-It/2),Ae(e,"#2f7d6a",0,-.4,0,n),K(4.6,.1,1.6,"#e9eef2",.1,.55,0,n),K(4.7,.12,1.72,"#f4f6f8",.1,.42,0,n),K(1.1,1.05,1.3,"#ffffff",-1.75,.62,0,n),K(.05,.26,1.1,"#26375e",-1.18,1.32,0,n),fe(.04,.04,.9,"#d0d0d0",-1.9,1.67,0,n,5);for(let r of[-.42,.42])Ae(new Gt(.42,.42,2.5,12),"#f4f6f8",.75,.95,r,n).rotation.z=It/2,Ae(new Gt(.44,.44,.22,12),"#7fae3b",.75,.95,r,n).rotation.z=It/2;fe(.07,.07,1.5,"#f2c04b",-.55,.6,.62,n,6);let i=Hn(n,.75,1.55,0);fe(.04,.04,1.1,"#d0d0d0",0,0,0,i,5),K(2.5,.75,.06,"#2b3550",0,1,0,i);let s=Yx("메탄올 벙커링선","#2f7d6a");for(let r of[1,-1]){let o=new Ct(new Re(2.3,.55),new pe({map:s}));o.position.set(0,1.375,.04*r),o.rotation.y=r>0?0:It,i.add(o)}return yn(Le(n,5.3,90,-It/2,{W0:1.72,W:15}),.04)}function Jx(){let n=new k;Yd(n,"#c8302f","#ffffff"),K(6.2,3.2,4.2,"#f7f7f3",3.2,2.3,0,n),K(4.4,1.1,4.6,"#f7f7f3",3.6,5.5,0,n),K(.06,.45,4.2,"#26375e",5.83,5.8,0,n);for(let e=0;e<3;e++)K(.06,.3,3.6,"#26375e",6.32,2.9+e*.85,0,n);fe(.07,.07,2.2,"#d0d0d0",3.2,6.6,0,n,6),ci(.55,"#ffffff",3.2,9,0,n),K(4.2,.2,4.4,"#5a6170",-5.6,2.4,0,n);let t=new Ct(new qr(1,1.25,20),ii("#f2c04b"));t.rotation.x=-It/2,t.position.set(-5.6,2.62,0),n.add(t);for(let e of[-1.7,1.7])K(.3,2.6,.3,"#ef7a32",-8.2,2.3,e,n);return K(.3,.3,3.7,"#ef7a32",-8.2,4.9,0,n),fe(.5,.6,1.6,"#c8302f",.2,2.3,0,n,10),yn(Le(n,17.5,130,-It/2,{W0:4.6,W:24}))}function $x(){let n=new k;K(7,1.3,4.4,"#f2c04b",0,.6,0,n),K(2,1.6,4.4,"#ffffff",-2.6,1.9,0,n);for(let[s,r]of[[-3,-1.9],[3,-1.9],[-3,1.9],[3,1.9]])fe(.22,.22,5.3,"#d0d4da",s,-1.4,r,n,8);let t=Hn(n,-2.3,1.9,0);fe(.35,.45,1.2,"#e2484d",0,0,0,t,8);let e=Hn(t,0,1.1,0),i=K(.2,.2,8,"#e2484d",0,0,0,e);return i.geometry.translate(0,0,4),i.position.z=0,e.rotation.x=-.9,Ne(n,s=>{t.rotation.y=Math.sin(s*.15)*.6}),Le(n,7,148,-It/2,{W0:4.4,W:56})}function Kx(){let n=new k;return K(4.4,.7,1.9,"#3b4f9a",0,-.2,0,n),K(1.1,1.1,1.6,"#ffffff",-1.8,.5,0,n),Ae(new Gt(.5,.55,2.8,10),"#f4f4f4",.6,.85,0,n).rotation.z=It/2,yn(Le(n,4.4,80,-It/2,{W0:1.9,W:24}))}function Qx(){let n=new k;return K(4.2,.7,2.6,"#2f6fb8",0,-.35,0,n),K(1.8,1.3,1.6,"#f4f6f9",-.9,.35,0,n),K(1,1,1,"#ef7a32",.9,.35,0,n),yn(Le(n,4.2,30,-It/2,{W0:2.6,W:10}),.04)}function jx(){let n=new k,t=new Pe;t.moveTo(-1.6,-.5),t.lineTo(1.3,-.5),t.lineTo(1.9,0),t.lineTo(1.3,.5),t.lineTo(-1.6,.5),t.closePath();let e=new Ke(t,{depth:.7,bevelEnabled:!1});return e.rotateX(-It/2),Ae(e,"#2c3e8f",0,-.25,0,n),K(3.2,.12,.96,"#ffffff",-.15,.45,0,n),K(1.1,.75,.8,"#ffffff",-.8,.55,0,n),K(.5,.35,.62,"#f2c94c",-.8,1.3,0,n),K(1,.45,.75,"#d9434b",.5,.55,0,n),yn(Le(n,3.5,80,-It/2,{W0:1,W:13}))}function tv(){let n=new k;K(.9,.3,.45,"#e2484d",0,0,0,n);let t=(i,s,r)=>{let o=Be({pose:"sit",color:s,swim:r,seat:.3});o.scale.setScalar(.42),o.position.set(i,.05,0),o.rotation.y=It/2,n.add(o)};t(-.05,"#2b3550");let e=Ae(new oi(.22,2.2,4,8),"#ffd23f",-2.6,.12,0,n);return e.rotation.z=It/2,["#2f9e9a","#ff7fa8","#2f6fb8","#ef7a32"].forEach((i,s)=>t(-1.8-s*.55,i,1+s%2)),n.add(new ri(new he().setFromPoints([new S(-.45,.2,0),new S(-1.4,.2,0)]),new In({color:"#ffffff"}))),yn(Le(n,4.4,9,-It/2,{W0:.45,W:1.2}),.05)}function ev(n={}){let t=new k;K(1.4,.14,.36,n.color||"#ef7a32",0,0,0,t);let e=Be({pose:"sit",color:"#2f6fb8",seat:.1});e.scale.setScalar(.3),e.rotation.y=It/2,t.add(e);let i=K(.04,.04,1.3,"#2b3550",0,.32,0,t);return Ne(t,s=>{i.rotation.y=.5+Math.sin(s*2)*.4}),yn(Le(t,1.4,4,-It/2,{W0:.36,W:.7}),.04)}function nv(n={}){let t=new k,e=n.color||"#e2484d";K(3.6,.24,1.2,"#4a5568",-.7,.42,0,t);for(let r of[-2.1,-1.4,1.9])for(let o of[-.55,.55])Ae(new Gt(.3,.3,.2,10),"#1d2230",r,.3,o,t).rotation.x=It/2;K(1.15,1.2,1.3,e,1.85,.42,0,t),K(.05,.45,1.1,"#26375e",2.43,1.02,0,t);for(let r of[-.66,.66])K(.6,.35,.04,"#26375e",1.85,1.15,r,t);let i=Le(t,4.95,16,-It/2,{W0:1.3,W:2.5,H0:1.62,H:3.2}),s=Be({pose:"sit",color:"#3b4f9a"});if(s.rotation.y=It/2,Uh(s,i),s.position.set(1.75,.5,0),t.add(s),n.box!==!1){let r=Dh({size:"40ft",color:n.boxColor||ir[2]});r.rotation.y=It/2,Uh(r,i),r.position.set(-.7,.66,0),t.add(r)}return i}var Ih;function iv(n,t,e,i,s,r){Ih||(Ih=zo((l,h,d)=>{l.fillStyle="#2f86d0",l.fillRect(0,d*.72,h,d*.14),l.save(),l.translate(d*.36,d*.4),l.strokeStyle="#2f86d0",l.lineWidth=d*.06,l.lineCap="round";for(let u=0;u<3;u++){l.save(),l.rotate(u*Math.PI/3),l.beginPath(),l.moveTo(-d*.26,0),l.lineTo(d*.26,0),l.stroke();for(let f of[-1,1])l.beginPath(),l.moveTo(f*d*.15,0),l.lineTo(f*d*.22,-d*.07),l.moveTo(f*d*.15,0),l.lineTo(f*d*.22,d*.07),l.stroke();l.restore()}l.restore(),l.fillStyle="#1f5fa8",l.font="bold "+Math.round(d*.4)+'px "Noto Sans KR",sans-serif',l.textBaseline="middle",l.fillText("냉장",d*.74,d*.42)},512,200));let o=Math.min(t*.86,i*2.56),a=o/2.56,c=new pe({map:Ih,transparent:!0,depthWrite:!1});for(let l of[1,-1]){let h=new Ct(new Re(o,a),c);h.position.set(-t*.04,e+i*.5,l*(s/2+.012)),h.rotation.y=l>0?0:It,n.add(h)}K(.3,.42,s*.7,"#cfd6de",r+.15,e+i-.42,0,n);for(let l=0;l<3;l++)K(.02,.06,s*.6,"#7a8696",r+.31,e+i-.34+l*.11,0,n)}function sv(){let n=new k;K(3.4,1.8,1.5,"#f4f8fc",0,.3,0,n),K(1.1,1.3,1.5,"#2f6fb8",2.3,.3,0,n),iv(n,3.4,.3,1.8,1.5,1.7);for(let[t,e]of[[-1.2,.65],[-1.2,-.65],[2.2,.65],[2.2,-.65]])Ae(new Gt(.32,.32,.25,8),"#333",t,.32,e,n).rotation.x=It/2;return Le(n,4.55,9,-It/2,{W0:1.5,W:2.5,H0:2.1,H:3.6})}function rv(n={}){let t=new k;for(let s of[-1.3,-.45,.45,1.3])for(let r of[-.66,.66])Ae(new Gt(.22,.22,.16,10),"#1d2230",s,.22,r,t).rotation.x=It/2;K(3.9,.18,1.36,"#2b3550",0,.26,0,t),K(3.8,.3,1.5,"#e9eef2",0,.48,0,t),K(3.62,.07,1.53,"#2f9e8a",0,.42,0,t);for(let s of[-1,1]){K(.12,.3,1.3,"#ffd36b",s*1.96,.4,0,t),K(.04,.07,1,ii("#5fe0f5"),s*2.03,.5,0,t);for(let r of[-.6,.6])fe(.08,.08,.12,"#2b3550",s*1.78,.69,r,t,8)}let e=ci(.07,ii("#7fe08a"),0,.66,.76,t,6,4),i=Le(t,3.9,15,-It/2,{W0:1.53,W:3,H0:.78,H:1.7});if(n.box){let s=Dh({size:"40ft",color:ir[0]});s.rotation.y=It/2,Uh(s,i),s.position.y=.78,t.add(s)}return Ne(i,s=>{e.visible=Math.sin(s*4)>-.6})}function ov(){let n=new k;K(1.22,.12,.86,"#2b3550",0,0,0,n),K(1.2,.3,.84,"#f4f6f8",0,.12,0,n),K(1.24,.05,.88,ii("#5fe0f5"),0,.32,0,n),fe(.12,.12,.12,"#2f9e9a",.45,.37,0,n,8);let t=ci(.07,ii("#ffb347"),-.5,.45,0,n,6,4);return K(.7,.36,.62,"#5aa7d9",-.05,.37,0,n),K(.72,.06,.64,"#ffffff",-.05,.73,0,n),Ne(Le(n,1.24,1.5,-It/2,{W0:.88,W:1,H0:.79,H:.9}),e=>{t.visible=Math.sin(e*5)>0})}function av(){let n=new k;return K(2.2,.34,.34,"#ffffff",0,0,0,n),K(.5,.06,2.4,"#2f6fb8",.1,.12,0,n),K(.3,.5,.06,"#2f6fb8",-1,.25,0,n),K(.18,.04,.9,"#2f6fb8",-1,.25,0,n),Le(n,2.2,37.6,-It/2,{W0:2.4,W:35.8,H0:.75,H:11.8})}function cv(){let n=new k,t="#2f5fb3",e=vc(3);for(let[a,c]of[[-1.4,-1.5],[1.4,-1.5],[-1.4,2],[1.4,2]])K(.32,8,.32,t,a,0,c,n);K(3.2,.4,.4,t,0,3.2,-1.5,n),K(3.2,.4,.4,t,0,3.2,2,n),K(.5,.5,11.4,t,-1.2,8,-2.7,n),K(.5,.5,11.4,t,1.2,8,-2.7,n),K(3,.9,2.2,"#f2c04b",0,8.5,2.2,n);let i=K(2.8,.5,1.2,"#e8eef5",0,7.6,-.5,n),s=K(.06,1,.06,"#444",0,0,0,n),r=new Ct(Nh,Hh(e));r.rotation.y=It/2,r.castShadow=!0,n.add(r),Ne(n,a=>{let c=a%10/10,l=f=>f*f*(3-2*f),h,d;c<.25?(h=-.5-4.7*l(c/.25),d=6.6):c<.4?(h=-5.2,d=6.6-1.45*Math.sin((c-.25)/.15*It)):c<.65?(h=-5.2+4.7*l((c-.4)/.25),d=6.6):(h=-.5,d=6.6-5.67*Math.sin((c-.65)/.35*It)),i.position.z=h,r.position.set(0,d,h);let u=7.6-d;s.scale.y=Math.max(.05,u-.4),s.position.set(0,d+.43+(u-.4)/2,h)});let o=new k;return n.rotation.y=It,n.scale.setScalar(75/9.4),o.add(n),o}function lv(){let n=new k,t="#2f5fb3",e=vc(4);for(let a of[-1.3,1.3])for(let c of[-3.1,3.1])K(.3,4.2,.3,t,a,0,c,n);for(let a of[-3.1,3.1])K(2.9,.3,.4,t,0,0,a,n),K(2.9,.4,.4,t,0,3.9,a,n);for(let a of[-1.3,1.3])K(.3,.4,6.6,t,a,3.9,0,n);let i=K(2.4,.45,1.2,"#f2c04b",0,4.3,0,n),s=K(.06,1,.06,"#444",0,0,0,n),r=new Ct(Nh,Hh(e));r.castShadow=!0,n.add(r),Ne(n,a=>{let c=-2.3+(Math.sin(a*.7)+1)*2.3;i.position.z=c;let l=.2+Math.max(0,Math.sin(a*1.4))*2.4;r.position.set(0,4.3-l-.43,c),s.scale.y=l,s.position.set(0,4.3-l/2,c)});let o=new k;return n.scale.setScalar(30/6.5),o.add(n),o}function Oh(n="#f4f4f4"){let t=new k;K(.9,.3,.9,n,0,0,0,t);let e=[];for(let[i,s]of[[.8,.8],[-.8,.8],[.8,-.8],[-.8,-.8]])K(.9,.08,.12,"#555",i/2,.12,s/2,t).rotation.y=Math.atan2(s,i),e.push(Ae(new Gt(.45,.45,.03,12),new pe({color:"#dfe6ee",transparent:!0,opacity:.7}),i,.25,s,t,!1));return Ne(t,i=>{t.position.y=Math.sin(i*1.3)*.1,e.forEach(s=>s.rotation.y=i*30)})}function hv(){return Le(Oh(),2.5,1,0)}function fv(n={}){let t=new k;if(n.style==="오오아이"){K(1.1,.9,.9,"#e8ecf1",0,0,0,t);for(let e of[-1,1])K(1.9,.05,.9,"#2a4f9a",e*1.55,.42,0,t);Ae(new Gt(.18,.28,.3,12),"#c9d1db",0,-.1,0,t)}else{K(1,1.2,1,"#e9d9a6",0,-.6,0,t);for(let e of[-1,1])K(2.6,.08,1.1,"#3f62b8",e*1.9,-.04,0,t)}return Ne(t,e=>{t.rotation.y=e*.1}),Le(t,n.style==="오오아이"?5:6.4,n.style==="오오아이"?5:6,0)}function uv(){let n=new k,t=(r,o,a,c=0,l=0,h=0)=>Ae(r,o,c,l,h,a),e=(r,o,a,c,l,h,d,u)=>K(r,o,a,c,l,h,d,u);for(let r of[-.37,.37])t(new oi(.19,2.32,4,10),"#2b3038",n,0,.1,r).rotation.z=It/2;e(1.9,.3,.98,"#d7303a",.05,.18,0,n),e(.55,.24,.98,"#d7303a",1.1,.18,0,n).rotation.z=-.3,e(1,.08,.8,"#24282f",0,.48,0,n);let i=Hn(n,1.55,.18,0);t(new Gt(.19,.19,.94,12),"#1d2128",i).rotation.x=It/2;for(let r=0;r<6;r++){let o=e(.05,.14,.92,"#3a4150",0,0,0,i);o.position.set(Math.cos(r)*.2,Math.sin(r)*.2,0),o.rotation.z=r}let s=Hn(n,-1.1,.28,0);return e(.7,.34,.9,"#f2c94c",0,0,0,s),e(.24,.12,.28,"#ffffff",-.25,.56,0,n),t(new tn(.06,8,6),ii("#5fe0f5"),n,.15,.6,0),Ne(n,r=>{i.rotation.z=-r*3}),yn(Le(n,3.2,3.84),.03)}function dv(){let n=new k;for(let o of[-.78,.78])Ae(new Gt(.3,.3,3,10),"#ffffff",0,.05,o,n).rotation.z=It/2,Ae(new Gt(.31,.31,.4,10),"#ef7a32",1.3,.05,o,n).rotation.z=It/2;K(2.3,.18,1.9,"#f4f4f4",-.3,.32,0,n);let t=Hn(n,1.35,.35,0);K(1.5,.08,1.2,"#2b3550",.55,0,0,t);for(let o of[-.62,.62])K(1.5,.22,.06,"#ef7a32",.55,0,o,t);t.rotation.z=-.42;let e=Hn(n,-.55,.5,0),i=new is(new Xr(new Se(1.3,.9,1.3)),new In({color:"#3a4660"}));i.position.y=.45,e.add(i);let s=K(1.24,1,1.24,"#9fb0c0",0,0,0,e);s.scale.y=.4;for(let[o,a]of[[-1.25,-.75],[-1.25,.75],[.15,-.75],[.15,.75]])K(.06,1.1,.06,"#9aa3b0",o,.42,a,n);K(1.7,.06,1.7,"#2c4f8a",-.55,1.52,0,n),fe(.05,.05,.9,"#9aa3b0",.5,.42,0,n,6),K(.32,.22,.3,"#ffffff",.55,1.32,0,n);let r=fe(.14,.14,.14,"#2f9e9a",.5,1.55,0,n,10);return ci(.08,ii("#7fe08a"),-.2,1.62,0,n,6,4),Ne(n,o=>{r.rotation.y=o*4}),yn(Le(n,4.3,4),.04)}function pv(){let n=new k;K(.9,.55,1.2,"#f2c04b",0,-.28,0,n);for(let e of[-1,1])Ae(new Gt(.14,.14,.35,8),"#26375e",e*.55,.07,-.4,n).rotation.x=It/2;K(.3,.14,.06,"#26375e",0,.05,.61,n),Ne(n,e=>{n.position.y=Math.sin(e)*.05});let t=new k;return n.scale.setScalar(1.5/1.2),t.add(n),t}function mv(){let n=new k;K(.6,.3,.34,"#f2c04b",0,.32,0,n);let t=[];for(let[e,i]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14]])t.push(K(.06,.32,.06,"#3b4f9a",e,0,i,n));return K(.18,.16,.16,"#26375e",.32,.5,0,n),Ne(n,e=>t.forEach((i,s)=>{i.rotation.z=Math.sin(e*6+s%2*It)*.15})),Le(n,.68,1)}function gv(){let n=new k;fe(.35,.4,.6,"#ef7a32",0,0,0,n);let t=Hn(n,0,.6,0);K(.3,1.8,.3,"#ef7a32",0,0,0,t);let e=Hn(t,0,1.8,0);K(1.6,.26,.26,"#ef7a32",.8,0,0,e),K(.2,.4,.4,"#555",1.6,-.3,0,e),Ne(n,s=>{n.rotation.y=-It/2+Math.sin(s*.9)*.6,t.rotation.z=Math.sin(s*1.2)*.25,e.rotation.z=-.5+Math.sin(s*1.5)*.3});let i=new k;return n.scale.setScalar(2.5/2.66),i.add(n),i}function _v(){let n=new k;K(1,.5,5,"#4a5568",0,0,0,n);let t=[];for(let e=0;e<4;e++)t.push(K(.6,.35,.6,"#5aa7d9",0,.5,0,n));return Ne(n,e=>t.forEach((i,s)=>{i.position.z=-2.3+(e*.7+s*1.2)%4.6}))}function yv(n={}){let t=new k;fe(.07,.07,2.2,"#5a6170",0,0,0,t,6);let e=Hn(t,0,2.2,0);if(K(.45,.3,.7,"#f4f4f4",0,-.15,0,e),Ae(new Gt(.12,.12,.08,10),"#1d2740",0,-0,.38,e).rotation.x=It/2,ci(.06,ii("#ff4b4b"),.18,0,.3,e,6,4),n.cone){let r=new De(1.25,4.2,18,1,!0);r.translate(0,-4.2/2,0),r.rotateX(-It/2);let o=new Ct(r,new pe({color:"#7ff0c8",transparent:!0,opacity:.22,depthWrite:!1,side:Ee}));o.rotation.x=.35,e.add(o)}Ne(t,s=>{e.rotation.y=Math.sin(s*.4)*.6});let i=new k;return t.scale.setScalar(4/2.35),i.add(t),i}function xv(){let n=new k;fe(.06,.06,1.6,"#d0d0d0",0,0,0,n);let t=K(1.1,.1,.16,"#f2c04b",0,1.55,0,n);Ne(n,i=>{t.rotation.y=i*1.5});let e=new k;return n.scale.setScalar(2/1.1),e.add(n),e}function vv(){let n=new k;fe(.08,.08,1.2,"#d0d0d0",0,0,0,n);let t=fe(.35,.35,.3,"#2f9e9a",0,1.2,0,n);return Ne(n,e=>{t.rotation.y=e*4}),n}function Ev(){let n=new k;K(.5,.45,1,"#e8ecf1",0,-.22,0,n);for(let e of[-.3,.3])Ae(new Gt(.13,.13,.16,12),"#111a2c",-.3,0,e,n).rotation.z=It/2;K(.06,3,.06,"#9aa3ad",.1,.2,0,n);let t=new k;return n.rotation.y=It/2,n.scale.setScalar(.6),n.position.y=.22*.6,t.add(n),t}function Mv(){let n=new k;K(.1,1.8,.1,"#9aa3ad",0,0,0,n);let t=Hn(n,0,1.9,0);K(.45,.35,.35,"#f4f6f9",0,-.17,0,t),ci(.12,"#111a2c",.2,0,0,t,10,8),Ne(n,i=>{t.rotation.y=Math.sin(i*.5)*1.2});let e=new k;return n.scale.setScalar(2.5/2.08),e.add(n),e}function bv(){let n=new k;Ae(new Gt(.55,.7,.8,14),"#f2c230",0,0,0,n),K(.08,1.6,.08,"#555",0,.3,0,n);let t=K(1,.05,.7,"#24395f",0,1.5,0,n);return t.rotation.x=-.5,Ae(new Gt(.03,.03,.9,5),"#555",.35,2.2,0,n),Ne(n,e=>{n.position.y=Math.sin(e*1.2)*.06,n.rotation.z=Math.sin(e*.9)*.05}),n}function Sv(n={}){let t=new k,e=n.color||"#f2c04b";fe(.62,.82,.8,e,0,.12,0,t),fe(.86,.86,.12,"#2b3550",0,-.2,0,t),fe(.1,.1,2.2,"#999",0,1.2,0,t),K(.8,.06,.6,"#3f62b8",0,2.1,0,t).rotation.z=.4;let i=ci(.18,ii("#fff6a0"),0,3.35,0,t);Ne(t,r=>{i.visible=Math.sin(r*3)>0,t.position.y=Math.sin(r*1.1)*.08});let s=new k;return t.scale.setScalar(5/3.55),s.add(t),s}function Tv(){let n=new k;fe(.9,.7,.8,"#f2c04b",0,-.3,0,n,10),fe(.12,.12,1.6,"#d0d4da",0,.5,0,n,6),K(.5,.35,.5,"#26375e",0,2.1,0,n);for(let e=0;e<3;e++){let i=new Ct(new Gt(.03,.03,9,4),new pe({color:"#7fd3ff",transparent:!0,opacity:.6,depthWrite:!1}));i.geometry.translate(0,4.5,0),i.position.y=2.4,i.rotation.z=.25*Math.cos(e*2.1),i.rotation.x=.25*Math.sin(e*2.1),n.add(i)}Ne(n,e=>{n.position.y=Math.sin(e*1.1)*.06});let t=new k;return n.scale.setScalar(4/2.75),t.add(n),t}function wv(){let n=new k;fe(.12,.2,6.2,"#d6dce6",0,0,0,n);for(let e of[0,2.1,4.2])K(.18,.9,.45,"#ffffff",Math.cos(e)*.3,5.2,Math.sin(e)*.3,n).rotation.y=-e;let t=new k;return n.scale.setScalar(25/6.2),t.add(n),t}function Rv(){let n=new k;K(.5,1.4,.4,"#7fae3b",0,0,0,n),Qr(n,.42,0,1,.21,0,0);let t=ci(.1,ii("#b8ff7a"),0,1.52,0,n,6,4);Ne(n,i=>{t.visible=Math.sin(i*4)>-.3});let e=new k;return n.scale.setScalar(1.8/1.62),e.add(n),e}function Av(){let n=new k;K(1.3,1.7,.9,"#6b7382",0,0,0,n),K(1.4,.12,1,"#4a5160",0,1.7,0,n);let t=new Ct(new Re(.8,.8),new pe({map:zo((i,s,r)=>{i.fillStyle="#6b7382",i.fillRect(0,0,s,r),i.fillStyle="#ffffff",i.fillRect(46,18,10,26),i.fillRect(72,18,10,26),i.beginPath(),i.roundRect(32,42,64,40,10),i.fill(),i.fillRect(58,80,12,30)},128,128)}));t.position.set(0,1.05,.46),n.add(t),ci(.08,ii("#7fe08a"),.45,1.45,.46,n,6,4);let e=new k;return n.scale.setScalar(2/1.82),e.add(n),e}function Cv(){let n=new k;for(let s of[0,2.1,4.2])K(.12,3.6,.12,"#c9ced6",Math.cos(s),0,Math.sin(s),n).rotation.z=Math.cos(s)*-.2;Ae(new De(1.1,1.4,10),"#f2c04b",0,3.6,0,n).rotation.x=It,fe(1.1,1.1,.6,"#f2c04b",0,4.3,0,n);let t=vc(2),e=[];for(let s=0;s<18;s++)e.push({m:Ae(new tn(.07,5,4),"#c98a4a",0,0,0,n,!1),o:t(),a:t()*6.3,rr:t()*1.2});Ne(n,s=>e.forEach(r=>{let o=(s*.6+r.o)%1;r.m.position.set(Math.cos(r.a)*r.rr*o*2,2.9-o*2.9,Math.sin(r.a)*r.rr*o*2)}));let i=new k;return n.scale.setScalar(5/4.9),i.add(n),i}function Pv(){let n=new k;return Ae(new Gt(.32,.32,2.4,10),"#f2c04b",0,0,0,n).rotation.z=It/2,K(.06,.05,2.4,"#f2c04b",0,-.025,0,n),ci(.32,"#f2c04b",1.2,0,0,n,10,8),Ne(n,t=>{n.rotation.z=Math.cos(t*.9)*.25,n.position.y=Math.sin(t*.9)*.3}),Le(n,2.4,2)}var ai={hmm:"HMM 24,000TEU급(HMM Algeciras) 전장 399.9m",ane:"메탄올 추진 컨테이너선 Ane Mærsk(16,000TEU급) 전장 350m",msc:"MSC 벨리시마(부산 준모항 운영 크루즈) 전장 약 315.8m · 폭 43m · 높이 65m",kcg:"해경 3000톤급 경비함(부산 3001함, 2024 인도) 길이 122.3m · 폭 15m. 높이는 그림 단면 비율(가정)",kcgb:"해경 신형 경비정(2022) 길이 42.3m · 폭 6.8m. 높이는 그림 단면 비율(가정)",rescue:"해경 신형 연안구조정(창원 S-59, 2024) 길이 15m · 폭 4.24m. 높이는 그림 단면 비율(가정)",guide:"국가어업지도선 무궁화25호(1,149톤) 전장 68m · 전폭 12.4m. 높이는 그림 단면 비율(가정)",wtiv:"한화오션 인도 해상풍력 설치선(2025) 길이 148m · 폭 56m. 높이·다리 길이는 가정",ferry:"부산항만공사 전기 여객선 e-Green 길이 40m · 폭 11m. 높이는 그림 단면 비율(가정)",seiner:"대형선망 본선(총톤수 214톤 기준선) 수선 길이 46.76m · 폭 9.34m. 높이는 그림 단면 비율(가정)",fisher10:"연안·근해 어선 회귀식 기준 10톤급 평균 길이 약 14.4m. 폭 4.2m는 가정",fisher5:"같은 회귀식 기준 5톤급 평균 길이 약 10m. 폭 3m는 가정",koai:"코아이 제공 사양: 길이 3.84 × 폭 1.36 × 높이 0.93m",iso:"ISO 표준 컨테이너 치수"},_e=n=>"가정값: "+n,ie=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]});var Fh=[ie("ship.container","선박","컨테이너선","미래상(자율하역·녹색해운·자율운항·북극항로)","종류마다 색과 장비가 다름. 길이는 종류별 기준값",Ix,[{label:"초대형",o:{kind:"초대형"},basis:ai.hmm+", 폭 61m, 형깊이 33.2m"},{label:"메탄올 추진",o:{kind:"메탄올"},basis:ai.ane+", 폭 53.5m. 높이는 HMM과 같은 단면 비율(가정)"},{label:"자율운항(센서)",o:{kind:"자율운항"},basis:_e("170 × 27m(중형 컨테이너선 크기로 가정)")},{label:"북극항로(쇄빙형)",o:{kind:"쇄빙형"},basis:_e("200 × 32m(내빙 컨테이너선 크기로 가정)")}]),ie("ship.cruise","선박","크루즈선","미래상(크루즈 관광)","흰 선체, 층층 객실, 빨간 굴뚝",Wx,null,ai.msc),ie("ship.icebreaker","선박","쇄빙연구선","미래상(북극항로 상세)","빨간 선체, 앞 흰 상부구조, 뒤 헬기갑판과 A프레임",Jx,null,_e("130 × 24m. 차세대 쇄빙연구선은 총톤수 1만6,560톤(아라온호 7,507톤의 두 배 이상)으로 알려졌으나 길이는 찾지 못함")),ie("ship.bunker","선박","메탄올 벙커링선","미래상(녹색해운항로)","녹색 선체, 연료 탱크 둘, 이름판",Zx,null,_e("90 × 15m(소형 연료공급선 크기로 가정)")),ie("ship.eferry","선박","전기 여객선","미래상(섬 생활교통)","번개 표시, 초록 띠, 태양광 지붕, 배터리함",qx,[{label:"여객선",o:{}},{label:"작은 배",o:{big:!1,L:20,W:6},basis:_e("20 × 6m")}],ai.ferry),ie("ship.patrol","선박","해경 경비함","미래상(AI 해양감시)","흰 선체, 파랑·빨강 띠, 레이더 마스트",Ox,null,ai.kcg),ie("ship.patrolBoat","선박","해경 경비정","입주기업 장면(인터버드)","흰 선체, 파란 띠, 번갈아 켜지는 경광등",Fx,null,ai.kcgb),ie("ship.rescue","선박","구조정","미래상(AI 해양감시)","주황 선체",zx,null,ai.rescue),ie("ship.guidance","선박","어업지도선","미래상(AI 조업 안전)","흰 선체, 파란 조타실과 띠",Bx,null,ai.guide),ie("ship.seiner","선박","조업선(로봇팔)","미래상(어획량 자원관리)","그물 드럼과 로봇팔이 움직임",Nx,null,ai.seiner),ie("ship.fisher","선박","연안 어선","미래상(위판장)","돛대·붐·어창 상자",Dx,null,ai.fisher10),ie("ship.small","선박","소형선","미래상(여러 장면)","가장 기본이 되는 작은 배. 선체 색을 고름",Ux,[{label:"파랑",o:{}},{label:"청록",o:{hull:"#2f9e9a"}},{label:"보라",o:{hull:"#7a3fb0"}}],ai.fisher5),ie("ship.cargo","선박","연안 화물선","입주기업 장면(인터버드)","남색 선체, 흰 갑판, 빨간 화물",jx,null,_e("80 × 13m")),ie("ship.wtiv","선박","해상풍력 설치선","미래상(해상풍력 상세)","다리를 내리고 크레인이 돎. 다리 길이는 원래 장면보다 줄임",$x,null,ai.wtiv),ie("ship.barge","선박","운반선(풍력 기자재)","미래상(해상풍력 상세)","타워 부재를 싣고 지원항만과 설치선을 오감",Kx,null,_e("80 × 24m")),ie("ship.feed","선박","급이선","입주기업 장면(아가비타)","파란 선체, 주황 사료 탱크",Qx,null,_e("30 × 10m")),ie("ship.yacht","선박","요트","미래상(마리나)","돛 있음과 없음",kx,[{label:"돛 있음",o:{}},{label:"돛 없음",o:{sail:!1}},{label:"빨간 띠",o:{band:"#e2484d"}}],_e("12 × 4m")),ie("ship.banana","선박","바나나보트","미래상(해양레저 상세)","수상오토바이가 끌고 넷이 탐",tv,null,_e("전체 9m, 폭 1.2m")),ie("ship.kayak","선박","카약","미래상(해양레저 상세)","노를 저음",ev,[{label:"주황",o:{}},{label:"청록",o:{color:"#2f9e9a"}},{label:"노랑",o:{color:"#f2c04b"}}],_e("4 × 0.7m")),ie("vehicle.truck","차량","컨테이너 트럭","미래상(자율하역)","운전자와 40피트 컨테이너. 트럭 색을 고름",nv,[{label:"빨강",o:{}},{label:"주황",o:{color:"#ef7a32"}},{label:"청록",o:{color:"#2f9e9a"}},{label:"빈 트레일러",o:{box:!1}}],_e("길이 16m · 폭 2.5m · 운전석 높이 3.2m(컨테이너 포함 약 4m)")),ie("vehicle.reefer","차량","냉동탑차","미래상(수산물 유통)","눈송이와 「냉장」 표시",sv,null,_e("9 × 2.5 × 3.6m")),ie("vehicle.agv","차량","무인 이송장비(AGV)","미래상(자율하역)","운전석 없는 납작한 양방향 운반차",rv,[{label:"빈 차",o:{}},{label:"40피트 적재",o:{box:!0}}],_e("15 × 3 × 1.7m")),ie("vehicle.amr","차량","위판장 이송 로봇","미래상(부두 ↔ 위판장)","상자를 싣고 다니는 작은 로봇",ov,null,_e("1.5 × 1.0 × 0.9m")),ie("vehicle.plane","차량","비행기","미래상(크루즈 관광)","흰 동체와 파란 날개",av,null,_e("길이 37.6m · 날개 폭 35.8m · 높이 11.8m(중형 여객기 크기로 가정)")),ie("equip.container","장비","컨테이너","미래상(항만)","표준 치수. 색 일곱 가지",Dh,[{label:"20피트",o:{}},{label:"40피트",o:{size:"40ft",color:ir[2]}},...ir.slice(1).map((n,t)=>({label:["청록","남색","노랑","연두","자주","하늘"][t],o:{color:n}}))],ai.iso),ie("equip.sts","장비","안벽 크레인","미래상(자율하역)","붐이 정면(바다) 쪽. 트롤리가 하역을 되풀이",cv,null,_e("높이 75m")),ie("equip.yard","장비","장치장 크레인","미래상(자율하역)","레일식 자동화 크레인. 트롤리와 집게가 움직임",lv,null,_e("레일 간격 30m")),ie("equip.drone","장비","드론","미래상 · 오오아이 장면","프로펠러가 돌고 떠 있음",hv,null,_e("폭 1m")),ie("equip.satellite","장비","위성","미래상 · 오오아이 장면","두 가지 모양",fv,[{label:"미래상",o:{}},{label:"오오아이 장면",o:{style:"오오아이"}}],_e("태양전지판 포함 폭 5~6m")),ie("equip.koai","장비","수거로봇(코아이)","입주기업 장면(코아이)","붉은 선체, 쌍동 부력체, 앞쪽 드럼이 돎",uv,null,ai.koai),ie("equip.debrisBot","장비","수거로봇(미래상)","미래상(해양쓰레기 자율 수거)","경사 수거판, 적재함, 회전 카메라",dv,null,_e("4m")),ie("equip.rov","장비","수중 점검 로봇(ROV)","미래상(해상풍력 유지관리)","노란 몸체와 추진기 둘",pv,null,_e("1.5m")),ie("equip.patrolRobot","장비","순찰 로봇","미래상(자율운항 기관실)","네 다리로 걸음",mv,null,_e("1m")),ie("equip.arm","장비","로봇팔","미래상(수산물 가공)","돌고 굽히며 집는 동작",gv,null,_e("높이 2.5m")),ie("equip.conveyor","장비","컨베이어","미래상(위판장·가공)","상자가 흘러감",_v,null,_e("5m")),ie("equip.cctv","장비","CCTV","미래상(위판장)","좌우로 돌아봄. 시야 원뿔을 켤 수 있음",yv,[{label:"기본",o:{}},{label:"시야 원뿔",o:{cone:!0}}],_e("기둥 포함 4m")),ie("equip.radar","장비","레이더","미래상(선박 마스트)","노란 안테나가 돎",xv,null,_e("안테나 폭 2m")),ie("equip.lidar","장비","라이다","미래상(자율운항선)","센서 머리가 돎",vv,null,_e("높이 1.5m")),ie("equip.stereoCam","장비","수중 스테레오 카메라","입주기업 장면(아가비타)","렌즈 둘이 정면",Ev,null,_e("본체 0.6m")),ie("equip.ptz","장비","물 위 회전 카메라","입주기업 장면(아가비타)","머리가 좌우로 돎",Mv,null,_e("높이 2.5m")),ie("equip.controlBuoy","장비","관제 부이","입주기업 장면(아가비타)","태양광판과 안테나, 물결에 흔들림",bv,null,_e("높이 약 3m")),ie("equip.lightBuoy","장비","등부표","미래상(기후·해양 예측)","불빛이 깜빡이고 흔들림",Sv,null,_e("높이 5m")),ie("equip.floatLidar","장비","부유식 라이다","미래상(해상풍력 상세)","위로 쏘는 빔 셋",Tv,null,_e("높이 4m(빔 제외)")),ie("equip.tower5g","장비","5G 기지국","미래상(자율운항 상세)","안테나 판 셋",wv,null,_e("높이 25m")),ie("equip.charger","장비","전기선박 충전기","미래상(섬 생활교통)","번개 표시와 불빛",Rv,null,_e("높이 1.8m")),ie("equip.shorePower","장비","육상전원 공급 장치","미래상(녹색해운항로)","플러그 그림과 녹색 불빛",Av,null,_e("높이 2m")),ie("equip.feeder","장비","자동 사료 투입기","미래상(스마트양식)","깔때기에서 사료가 떨어짐",Cv,null,_e("높이 5m")),ie("equip.glider","장비","수중 글라이더","미래상(기후·해양 예측)","오르내리며 미끄러짐",Pv,null,_e("2m"))];var{put:an,B:te,C:li,S:Ns,G:Ti,seeded:Zd,addTick:os,tex:Jd,mat:rr}=Si,re=Math.PI,Lv=n=>rr(n,{side:Ee}),jr=(n,t=1)=>new pe({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:Ee}),nn='"Noto Sans KR",sans-serif';function Gh(n,t,e){let i=Jd(()=>{},n,t),s=i.userData.canvas.getContext("2d"),r=null;return{t:i,upd(o){let a=JSON.stringify(o);a!==r&&(r=a,e(s,n,t,o),i.needsUpdate=!0)}}}function Bo(n,t,e,i,s,r){n.beginPath(),n.roundRect(t,e,i,s,r)}function zh(n="#2b2b2b"){return new ri(new he().setFromPoints([new S,new S]),new In({color:n}))}var Bh=(n,t)=>{n.geometry.setFromPoints(t),n.geometry.computeBoundingSphere()};function as(n){let{L:t,Bm:e,T:i,deck:s,hw:r,top:o="#f4f5f2",bottom:a="#b3262c",deckC:c="#8a9096",rake:l=3,N:h=44,extra:d=[]}=n,u=[];for(let I=0;I<=h;I++)u.push(I/h);d.forEach(I=>u.push(I)),u.sort((I,M)=>I-M);let f=I=>{let M=r(I),T=Math.max(0,(I-.55)/.45),O=Math.pow(Math.max(0,1-T),.9),Y=-i+(I<.12?(.12-I)/.12*i*.55:0),$=s(I),P=M*(I>.55?O:1),z=[[M,$],[M*.985,0],[P*.93,Y*.5],[P*.72,Y*.88],[0,Y]],X=Math.max(0,(I-.8)/.2);return z.map(([V,Q])=>[V,Q,-l*X*($-Q)/($-Y+1e-6)])},g=[],_=[],p=(I,M,T,O,Y)=>I.push(...M,...T,...O,...M,...O,...Y);for(let I=0;I<u.length-1;I++){let M=u[I],T=u[I+1],O=-t/2+M*t,Y=-t/2+T*t,$=f(M),P=f(T);for(let z of[1,-1])for(let X=0;X<4;X++){let V=(Q,G,q)=>[z*Q[q][0],Q[q][1],G+Q[q][2]];p(X===0?g:_,V($,O,X),V(P,Y,X),V(P,Y,X+1),V($,O,X+1))}}let m=new k,x=(I,M)=>{let T=new he;T.setAttribute("position",new $t(I,3)),T.computeVertexNormals();let O=an(T,Lv(M),0,0,0,m);return O.castShadow=!1,O.userData.noCast=!0,O},y=f(0),E=-t/2,A=[],w=[];for(let I of[1,-1]){p(A,[0,y[0][1],E],[I*y[0][0],y[0][1],E],[I*y[1][0],0,E],[0,0,E]);for(let M=1;M<4;M++)p(w,[0,y[M][1],E],[I*y[M][0],y[M][1],E],[I*y[M+1][0],y[M+1][1],E],[0,y[M+1][1],E])}g.push(...A),_.push(...w);let C=[];for(let I=0;I<u.length-1;I++){let M=u[I],T=u[I+1],O=-t/2+M*t,Y=-t/2+T*t,$=f(M)[0],P=f(T)[0];p(C,[-$[0],$[1],O],[$[0],$[1],O],[P[0],P[1],Y+P[2]],[-P[0],P[1],Y+P[2]])}return x(g,o),x(_,a),x(C,c),m.userData.prof=f,m}function or(n,{L:t,hw:e,deck:i,s0:s,s1:r,h:o=1.1,out:a="#f4f5f2",inn:c="#3f8a55",rail:l="#ffffff",gaps:h=[],step:d=.02}){for(let u of[1,-1])for(let f=s;f<r-1e-6;f+=d){let g=f,_=Math.min(r,f+d);if(h.some(([I,M,T])=>T===u&&g<M&&_>I))continue;let p=-t/2+g*t,m=-t/2+_*t,x=u*(e(g)-.06),y=u*(e(_)-.06),E=Math.hypot(m-p,y-x),A=i((g+_)/2),w=[rr(u>0?a:c),rr(u>0?c:a),rr(l),rr(l),rr(a),rr(a)],C=new Ct(new Se(.1,o,E+.02),w);C.position.set((x+y)/2,A+o/2,(p+m)/2),C.rotation.y=Math.atan2(y-x,m-p),C.castShadow=C.receiveShadow=!0,n.add(C),te(.18,.06,E+.02,l,(x+y)/2,A+o,(p+m)/2,n).rotation.y=C.rotation.y}}function $d(n={}){let t=new k,e=n.color||"#2f6fb8";te(.55,.7,.55,"#5a6170",0,0,0,t),te(.7,.06,.7,"#3a4150",0,0,0,t);let i=Ti(t,0,.92,0),s=Ti(i),r=an(new Gt(.25,.25,.08,24),e,-.07,0,0,s);r.rotation.z=re/2;let o=an(new Gt(.25,.25,.08,24),e,.07,0,0,s);o.rotation.z=re/2,an(new Gt(.17,.17,.08,20),"#1d2230",0,0,0,s).rotation.z=re/2;for(let c=0;c<6;c++){let l=te(.02,.22,.03,"#dfe5ec",-.11,-.11,0,s);l.rotation.x=c*re/3,l.position.set(-.115,Math.cos(c*re/3)*0,0)}an(new Gt(.12,.12,.22,14),"#26303f",.22,.92,0,t).rotation.z=re/2,te(.08,.3,.08,"#5a6170",0,.65,-.3,t);let a=an(new Gt(.05,.05,.26,10),"#e9eef3",0,1,-.34,t);return a.rotation.z=re/2,t.userData.drum=s,t.userData.lineIn=new S(0,1,-.38),os(t,(c,l)=>{s.rotation.x-=l*(n.speed??6)})}function Kd(n={}){let t=new k;te(1.6,.8,.9,"#7f8a96",0,0,0,t),te(1.7,.05,1,"#5a6170",0,.8,0,t);let e=Ti(t,0,1.05,-.35);te(.5,.35,.45,"#2f6fb8",0,-.2,0,e);let i=an(new Gt(.13,.13,.32,16),"#e9eef3",0,.12,-.08,e),s=an(new Gt(.13,.13,.32,16),"#e9eef3",0,.12,.18,e);i.rotation.z=s.rotation.z=re/2,an(new Gt(.09,.09,.2,12),"#26303f",.3,0,.05,e).rotation.z=re/2;let r=Ti(t,.55,.85,.25);for(let o=0;o<3;o++)li(.09,.09,.5,"#f4f5f2",o*.2,0,0,r,8),li(.012,.012,.7,"#2b2b2b",o*.2,.5,0,r,4),Ns(.03,"#e2484d",o*.2,1.22,0,r,6,4);for(let o=0;o<4;o++)Ns(.18,"#ff7a1a",-.55+o%2*.38,1+Math.floor(o/2)*.3,.2,t,10,8);return t.userData.lineOut=new S(0,1.2,-.55),os(t,(o,a)=>{n.run!==!1&&(i.rotation.x-=a*9,s.rotation.x+=a*9)})}function Qd(n={}){let t=new k,e=n.kind||"고정형";te(.06,.25,.06,"#c9ced6",0,0,0,t);let i=Ti(t,0,.3,0);if(i.rotation.x=(n.tilt??25)*re/180,e==="광각"){Ns(.11,"#f4f5f2",0,0,0,i,14,10);let r=an(new tn(.1,16,10,0,re*2,0,re/2),new Me({color:"#1d2a44",transparent:!0,opacity:.75}),0,0,.04,i);r.rotation.x=re/2}else if(te(.13,.13,.3,"#f4f5f2",0,-.065,0,i),te(.17,.02,.34,"#e9edf2",0,.07,.02,i),an(new Gt(.045,.045,.02,16),"#1d2a44",0,0,.16,i).rotation.x=re/2,e==="줌"){let r=te(.012,.09,.012,"#2b3550",.02,-.04,.172,i);os(t,o=>{r.rotation.z=Math.sin(o*2)*.9})}let s=Ns(.012,jr("#ff3b3b"),.05,.05,.1,i,6,4);return os(t,r=>{s.visible=Math.sin(r*4)>0}),t.userData.head=i,t}function jd(n,t,e){let i=n*Math.tan(t*re/360),s=new De(i,n,20,1,!0);s.translate(0,-n/2,0),s.rotateX(-re/2);let r=new Ct(s,jr(e,.13));return r.castShadow=!1,r.userData.noShadow=!0,r.userData.fx=!0,r}function Go(n,t="#5fe0f5"){let e=Jd((s,r,o)=>{s.clearRect(0,0,r,o),s.fillStyle="rgba(15,28,58,.85)",Bo(s,0,0,r,o,18),s.fill(),s.strokeStyle=t,s.lineWidth=4,Bo(s,2,2,r-4,o-4,16),s.stroke(),s.fillStyle=t,s.font=`bold 40px ${nn}`,s.textAlign="center",s.textBaseline="middle",s.fillText(n,r/2,o/2+2)},220,64),i=new Wr(new Qs({map:e,transparent:!0,depthTest:!1}));return i.scale.set(1.4,.4,1),i.renderOrder=10,i.userData.fx=!0,i}function Ec(n={}){return Be({color:"#e2484d",pants:"#2b3550",helmet:"#ffffff",...n})}function Iv(n=1.3){let t=new k,e=Ti(t,0,0,0,-re/2,n/1.6),i=new tn(.5,14,10);an(i,"#24395f",0,0,0,e).scale.set(1.6,.5,.42),an(i,"#d5dde6",0,-.08,0,e).scale.set(1.45,.34,.38);let o=an(new De(.28,.5,4),"#24395f",-.92,0,0,e);o.rotation.z=re/2,o.scale.set(1,1,.25);let a=an(new De(.08,.45,3),"#f2c230",-.1,.38,0,e);a.rotation.z=-.3;let c=an(new De(.07,.4,3),"#f2c230",-.1,-.32,0,e);c.rotation.z=re+.3;for(let l=0;l<5;l++)te(.05,.05,.05,"#f2c230",-.3-l*.11,.13,0,e);return t}function Uv(n={}){let t=n.L||54,e=n.W||8.7,i=3.3,s=n.mode||"양승",r=n.hull||"#f4f5f2",o=n.bottom||"#b3262c",a=n.bulwark||"#3f8a55",c=.8,l=1.25,h=3.25,d=Z=>{let ft=e/2;if(Z<.06)return ft*(.84+.16*Z/.06);if(Z<=.6)return ft;let bt=(Z-.6)/.4;return ft*Math.pow(Math.max(0,1-bt*bt),.9)},u=Z=>Z<c?l+.25*Math.pow(Math.max(0,(Z-.55)/.25),2):h+.3*Math.pow((Z-c)/(1-c),2),f=Z=>-t/2+Z*t,g=Z=>d(Z),_=new k,p=Ti(_);p.add(as({L:t,Bm:e,T:i,deck:u,hw:d,top:r,bottom:o,extra:[c-1e-4,c]})),te(e-.3,h-l-.25,.12,r,0,l+.25,f(c)-.05,p);for(let Z=0;Z<2;Z++)te(.7,.05,.12,"#26375e",-1.4+Z*2.8,l+1.1,f(c)-.12,p);let m=.73,x=-1;or(p,{L:t,hw:d,deck:u,s0:.004,s1:c,out:r,inn:a,gaps:[[m-.013,m+.013,x]]}),or(p,{L:t,hw:d,deck:u,s0:c,s1:.995,h:.95,out:r,inn:r,step:.025});let y=f(.47),E=f(.655),A=e-1.8,w=2.3;te(A,w,E-y,"#f7f7f3",0,l,(y+E)/2,p);for(let Z of[1,-1])for(let ft=0;ft<6;ft++)an(new Gt(.16,.16,.04,12),"#26375e",Z*(A/2+.02),l+1.45,y+1.2+ft*(E-y-2.2)/5,p).rotation.z=re/2;let C=E-4.6,I=2.2,M=l+w;te(A-.5,I,4.6,"#f7f7f3",0,M,E-2.3,p),te(A-.3,.14,4.9,"#e3e6ea",0,M+I,E-2.3,p),te(A-.46,.75,.05,"#26375e",0,M+1.1,E+.01,p);for(let Z of[1,-1])te(.05,.75,4,"#26375e",Z*((A-.5)/2+.01),M+1.1,E-2.4,p);for(let Z of[1,-1])te(1,.06,1.6,"#e3e6ea",Z*(A/2+.2),M,E-1.6,p),te(.04,.9,1.6,"#ffffff",Z*(A/2+.71),M,E-1.6,p);te(1.3,1.3,1.1,"#f7f7f3",0,M,C-1,p),te(1.32,.3,1.12,"#1d2230",0,M+1.3,C-1,p);for(let Z of[1,-1])an(new Gt(.3,.3,1,12),"#f4f5f2",Z*(A/2-.5),M+.3,C-2.6,p).rotation.x=re/2;let T=E-2.2,O=M+I+.14;li(.07,.09,4.2,"#f4f5f2",0,O,T,p,8),te(2.4,.08,.08,"#f4f5f2",0,O+2.6,T,p);let Y=Ti(p,0,O+3,T);te(1.8,.1,.18,"#2b3550",0,0,0,Y),Ns(.18,"#ffffff",0,O+4.35,T,p,10,8);for(let Z of[1,-1])li(.015,.015,1.4,"#2b2b2b",Z*1,O+2.68,T,p,4);Ns(.07,jr("#ffffff"),0,O+4.2,T+.15,p,6,4),li(.07,.09,6.5,"#f4f5f2",0,u(.92),f(.92),p,8),te(1.6,.07,.07,"#f4f5f2",0,u(.92)+4.8,f(.92),p);let $=f(m),P=x*(g(m)-.1),z=u(m),X=an(new Gt(.07,.07,1,12),"#e9eef3",P,z+.75,$,p);X.rotation.x=re/2;let V=$d({speed:s==="양승"?6:0});V.position.set(P-x*1.25,z,$+.2),V.rotation.y=x*re/2,p.add(V),te(2.2,.9,1.3,"#9aa3ad",P-x*2,z,$-1.9,p),te(2.3,.05,1.4,"#c9ced6",P-x*2,z+.9,$-1.9,p);for(let Z=0;Z<2;Z++)an(new Gt(.08,.08,f(.36)-($-2.6),10),"#dfe3e8",P-x*(.55+Z*.2),z+1,(f(.36)+$-2.6)/2,p).rotation.x=re/2;let Q=Zd(21);for(let Z=0;Z<14;Z++)Ns(.19,"#ff7a1a",P-x*(3+Z%4*.38),z+.2+Math.floor(Z/8)*.33,$+.9+Math.floor(Z%8/4)*.38,p,10,8);for(let Z=0;Z<3;Z++)te(.6,.32,.42,"#f2c230",P-x*3.4,z+Z*.33,$-3.2,p);te(.9,.5,.6,"#2f8fd9",P-x*2.6,z,$-4.2,p),te(.55,.75,.45,"#26303f",P-x*1,z,$-3.5,p),te(.5,.04,.4,"#9aa3ad",P-x*1,z+.75,$-3.5,p);let G=P-x*1.6,q=z+4.3;for(let Z of[-2.4,2.4])for(let ft of[-1.3,1.3])li(.05,.05,4.3,"#c9ced6",G+ft,z,$+Z,p,6);te(2.7,.08,.08,"#c9ced6",G,q,$-2.4,p),te(2.7,.08,.08,"#c9ced6",G,q,$+2.4,p),te(.08,.08,4.9,"#c9ced6",G+1.3,q,$,p),te(.08,.08,4.9,"#c9ced6",G-1.3,q,$,p),te(.5,.1,.3,jr("#fff6d8"),G,q-.12,$,p);let j=f(.3);te(3.2,1.25,2.6,"#3f8a55",0,l,j,p),te(2.9,.02,2.3,"#2b2b2b",0,l+1.1,j,p);for(let Z=0;Z<3;Z++){let ft=an(new fn(.9-Z*.12,.1,6,24),"#7f8a96",0,l+1.12+Z*.02,j,p);ft.rotation.x=re/2}for(let Z=0;Z<2;Z++)for(let ft=0;ft<4;ft++){let bt=x*(-1.2-ft*0),Dt=-2.4+ft*1.6,Ft=f(.4)+Z*.9;te(.75,.45,.75,"#9aa3ad",Dt,l,Ft,p);let at=an(new fn(.25,.06,5,16),"#dfe3e8",Dt,l+.47,Ft,p);at.rotation.x=re/2}for(let Z=0;Z<10;Z++)Ns(.19,"#ff7a1a",2.6+Z%2*.38,l+.2+Math.floor(Z/2)%2*.33,f(.17)+Math.floor(Z/4)*.4,p,10,8);let ht=Kd({run:s==="투승"});ht.position.set(0,l,f(.03)),p.add(ht);let J=.6*g(.02),st=f(.012);li(.07,.1,7,"#f4f5f2",J,l,st,p,8);let Et=new S(J,l+7,st);for(let Z of[1,-1])li(.08,.08,4.2,"#f4f5f2",Z*2.2,l,f(.06),p,8);te(4.5,.14,.14,"#f4f5f2",0,l+4.2,f(.06),p),te(.5,.1,.3,jr("#fff6d8"),-1.2,l+4.05,f(.06),p);let Lt=Ti(p);Lt.visible=n.crew!==!1;let Rt=Ec();Rt.position.set(P-x*.7,z,$-.5),Rt.rotation.y=x*re/2,Lt.add(Rt);let Vt=Ec({pose:"walk",color:"#ff6a3c"});Vt.position.set(P-x*2.2,z,$-3),Lt.add(Vt);let Zt=Ec();Zt.position.set(P-x*2,z,$-1),Zt.rotation.y=re,Lt.add(Zt);let Nt=Ec({tablet:!0});Nt.position.set(.9,l,f(.055)),Nt.rotation.y=re,Lt.add(Nt),os(Lt,Z=>{Vt.position.z=$-3+Math.sin(Z*.4)*1.6,Vt.rotation.y=Math.cos(Z*.4)>0?0:re});let Xt=Ti(p),U=["#5fe0f5","#ffd36b","#7fe08a","#ff9ad5","#b197fc"],yt=(Z,ft,bt,Dt,Ft,at,oe)=>{let Yt=Qd({kind:ft,tilt:Ft});Yt.position.copy(bt),Yt.rotation.y=Dt,p.add(Yt);let qt=Ti(Xt);qt.position.copy(bt).add(new S(0,.3,0)),qt.rotation.order="YXZ",qt.rotation.y=Dt,qt.rotation.x=Ft*re/180,qt.add(jd(at,oe,U[Z-1]));let Wt=Go("CAM "+Z,U[Z-1]);Wt.position.copy(bt).add(new S(0,.95,0)),Xt.add(Wt)};yt(1,"고정형",new S(0,M+I+.14,E-.05),0,35,7,60),yt(2,"줌",new S(G,q-.3,$),x*re/2,75,4.2,70),yt(3,"광각",new S(P-x*.25,z+1.15,$+1),x*re/2,35,5,100),yt(4,"고정형",new S(0,l+w,y-.05),re,25,7,70),yt(5,"고정형",new S(0,l+4.2,f(.06)-.1),re,20,8,60),Xt.visible=n.cams!==!1;let et=new S(P+x*9,0,$+7),_t=new S(P,z+.82,$),tt=zh("#2b2b2b");p.add(tt);let Ut=Iv(1.3);p.add(Ut),Ut.visible=!1,tt.userData.fx=Ut.userData.fx=!0,_.userData.cams=Xt,_.userData.fish=Ut,_.userData.crew=Lt;let At=new S(0,l+1.2,f(.03)-.55),R=new S(0,0,f(0)-14),b=zh("#2b2b2b");p.add(b),b.userData.fx=!0;let W=zh("#e2484d");p.add(W),W.userData.fx=!0;let dt=[];for(let Z=0;Z<9;Z++){let ft=new Ct(new Re(.06,1),jr(Z%2?"#ff7a1a":"#e2484d"));ft.userData.fx=!0,p.add(ft),dt.push(ft)}let lt=new S,ct=(Z,ft,bt)=>{let Dt=[];for(let Ft=0;Ft<=24;Ft++){let at=Ft/24;lt.lerpVectors(Z,ft,at),Dt.push(new S(lt.x,lt.y-Math.sin(at*re)*bt,lt.z))}return Dt};return os(_,Z=>{let ft=s==="양승",bt=s==="투승";if(tt.visible=ft,b.visible=bt,W.visible=bt,dt.forEach(Dt=>Dt.visible=bt),ft){Bh(tt,[et,_t,V.position.clone().add(new S(0,.95,0))]);let Dt=Z%16/16;if(Ut.visible=Dt<.45,Ut.visible){let Ft=Dt/.45;Ut.position.lerpVectors(et,_t,Ft),Ut.position.y+=-1.2*(1-Ft)*(Ft<.3?1:0),Ut.rotation.set(0,x>0?re/2:-re/2,-.9+Ft*.4),Ut.rotation.z+=Math.sin(Z*9)*.15}}else Ut.visible=!1;if(bt){Bh(b,ct(At,R,-.4));let Dt=new S(J*.3,0,f(0)-60),Ft=ct(Et,Dt,2.5);Bh(W,Ft),dt.forEach((at,oe)=>{let Yt=Ft[2+oe*2],qt=Math.max(.4,Yt.y*.95);at.scale.y=qt,at.position.set(Yt.x+Math.sin(Z*6+oe)*.08,Yt.y-qt/2,Yt.z),at.rotation.y=Math.sin(Z*5+oe)*.6})}p.rotation.z=Math.sin(Z*.7)*.025,p.rotation.x=Math.sin(Z*.5+1)*.012,p.position.y=Math.sin(Z*.9)*.08,Y.rotation.y=Z*2.2}),_.userData.cams=Xt,_}function Dv(n={}){return $d(n)}function Nv(n={}){return Kd(n)}function Hv(n={}){let t=new k,e=Qd(n);if(t.add(e),n.cone!==!1){let i=Ti(t,0,.3,0);i.rotation.x=(n.tilt??25)*re/180,i.add(jd(n.len||3,n.kind==="광각"?100:n.kind==="줌"?30:60,n.color||"#5fe0f5"))}return t}function tp(n,t,e,i,s){let r=s.scene||"양승 갑판";if(n.fillStyle="#0b0f17",n.fillRect(0,0,t,e),r==="바다"){let a=n.createLinearGradient(0,0,0,e);a.addColorStop(0,"#1f4f8f"),a.addColorStop(1,"#0d2a55"),n.fillStyle=a,n.fillRect(0,0,t,e),n.strokeStyle="rgba(255,255,255,.25)";for(let c=0;c<18;c++){n.beginPath();let l=(c*37+i*20)%e;n.moveTo(0,l),n.bezierCurveTo(t*.3,l-10,t*.6,l+10,t,l),n.stroke()}n.strokeStyle="#e8e8e8",n.lineWidth=3,n.beginPath(),n.moveTo(t*.1,e),n.quadraticCurveTo(t*.4,e*.4,t*.95,e*.25),n.stroke(),n.fillStyle="#ff7a1a",n.beginPath(),n.arc(t*(.55+.05*Math.sin(i)),e*.45,9,0,7),n.fill();return}if(n.fillStyle="#5d6470",n.fillRect(0,0,t*.78,e),n.fillStyle="#060a12",n.fillRect(t*.82,0,t*.18,e),n.fillStyle="#2f7a4a",n.fillRect(t*.74,0,t*.05,e),n.fillStyle="#e8edf2",n.fillRect(t*.79,0,t*.03,e),n.fillStyle="rgba(255,255,230,.18)",n.beginPath(),n.ellipse(t*.5,e*.45,t*.32,e*.42,0,0,7),n.fill(),r==="양승 갑판"){for(let a=0;a<4;a++)n.fillStyle="#e9b52a",n.fillRect(t*.12,e*(.12+a*.1),t*.1,e*.08);n.fillStyle="#2f8fd9",n.fillRect(t*.03,e*.72,t*.12,e*.2),n.fillStyle="#3f9a55",n.fillRect(t*.3,e*.4,t*.05,e*.5);for(let a=0;a<9;a++)n.fillStyle="#ff7a1a",n.beginPath(),n.arc(t*(.05+a%3*.05),e*(.05+Math.floor(a/3)*.07),9,0,7),n.fill();n.fillStyle="#b98a3a",n.fillRect(t*.4,e*.7,t*.22,e*.28)}else for(let a=0;a<3;a++)for(let c=0;c<4;c++)n.fillStyle="#9aa3ad",n.fillRect(t*(.08+c*.15),e*(.12+a*.27),t*.12,e*.2),n.strokeStyle="#dfe3e8",n.lineWidth=3,n.beginPath(),n.arc(t*(.14+c*.15),e*(.22+a*.27),14,0,7),n.stroke();if([[.55+.03*Math.sin(i*.7),.35],[.62,.62+.04*Math.sin(i)],[.45,.2]].forEach(([a,c])=>{n.fillStyle="#e2484d",n.beginPath(),n.ellipse(t*a,e*c,16,12,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(t*a,e*c-2,7,0,7),n.fill()}),s.detect!==!1){let a=t*(.5+.02*Math.sin(i)),c=e*.5;n.fillStyle="#c7d0db",n.beginPath(),n.ellipse(a,c,46,12,.1,0,7),n.fill(),n.fillStyle="#24395f",n.beginPath(),n.ellipse(a,c-4,44,7,.1,0,7),n.fill();let l=s.label||"황다랑어 0.93 · 129cm",h=/상어|보호/.test(l),d=h?"#ff5a4a":"#ffd23f";n.strokeStyle=d,n.lineWidth=3,n.strokeRect(a-60,c-26,120,52),n.font=`bold 18px ${nn}`;let u=n.measureText(l).width+14;n.fillStyle=d,n.fillRect(a-60,c-50,u,24),n.fillStyle="#0b0f17",n.fillText(l,a-53,c-32),h&&(n.fillStyle="#ff5a4a",n.fillRect(10,40,170,26),n.fillStyle="#fff",n.font=`bold 16px ${nn}`,n.fillText("보호종 · 즉시 확인",18,59))}}function ep(n,t,e,i,s){tp(n,t,e,i,s),n.fillStyle="rgba(0,0,0,.55)",n.fillRect(0,0,t,32),n.fillStyle="#ffffff",n.font=`bold 18px ${nn}`,n.fillText(s.title||"CAM 2 · 양승 갑판",12,22),n.fillStyle=Math.floor(i*2)%2?"#ff3b3b":"#7a1a1a",n.beginPath(),n.arc(t-70,16,7,0,7),n.fill(),n.fillStyle="#ffffff",n.fillText("녹화",t-58,22),n.fillStyle="rgba(255,255,255,.7)",n.font=`14px ${nn}`,n.fillText("2026-07-22 06:"+String(17+Math.floor(i/60)%40).padStart(2,"0")+":"+String(Math.floor(i)%60).padStart(2,"0")+" · 35°03′N 129°07′E",12,e-10)}function Ov(n={}){let t=new k,e=n.w||3.2,i=e*9/16,s=Gh(640,360,(o,a,c,l)=>ep(o,a,c,l,n)),r=new Ct(new Re(e,i),new pe({map:s.t}));return r.position.y=(n.y??1.2)+i/2,t.add(r),te(e+.1,i+.1,.06,"#1d2230",0,(n.y??1.2)-.05,-.04,t),n.stand!==!1&&(li(.05,.05,n.y??1.2,"#9aa3b0",0,0,-.06,t,8),li(.4,.4,.05,"#9aa3b0",0,0,-.06,t,16)),os(t,o=>s.upd(Math.floor(o*6)/6))}function Fv(n,t,e,i,s){n.fillStyle="#0b1220",n.fillRect(0,0,t,e);let r=(u,f,g,_,p=12)=>{n.fillStyle="#121c2e",Bo(n,u,f,g,_,p),n.fill()};r(14,14,230,150),n.fillStyle="#e8f0ff",n.font=`900 40px ${nn}`,n.fillText("EM",30,60),n.font=`bold 20px ${nn}`,n.fillText(s.vessel||"제55 원양호",30,145),n.fillStyle="#f4f5f2",n.fillRect(120,90,70,16),n.fillStyle="#b3262c",n.fillRect(120,106,70,8),r(14,176,230,260),n.fillStyle="#e8f0ff",n.font=`bold 20px ${nn}`,n.fillText("항해",30,206),n.strokeStyle="#3a4d75",n.lineWidth=8,n.beginPath(),n.arc(129,318,78,0,7),n.stroke();let o=(102+Math.sin(i*.3)*6)*re/180;n.strokeStyle="#43d17a",n.lineWidth=4,n.beginPath(),n.moveTo(129,318),n.lineTo(129+Math.sin(o)*70,318-Math.cos(o)*70),n.stroke(),n.fillStyle="#e8f0ff",n.font=`bold 22px ${nn}`,n.textAlign="center",n.fillText(Math.round(o*180/re)+"°",129,326),n.textAlign="left",r(14,448,230,98),n.fillStyle="#e8f0ff",n.font=`bold 20px ${nn}`,n.fillText("저장 공간",30,478),[0,1].forEach(u=>{n.fillStyle="#26344d",n.fillRect(30,494+u*26,196,10),n.fillStyle="#43d17a",n.fillRect(30,494+u*26,172,10)}),r(256,14,600,100),[["속력","9.5 kn"],["투승",s.mode==="투승"?"진행 중":"대기"],["선원","4명 감지"],["양승",s.mode==="투승"?"대기":"진행 중"]].forEach(([u,f],g)=>{let _=300+g*140;n.strokeStyle="#26344d",n.lineWidth=7,n.beginPath(),n.arc(_+30,56,24,re*.8,re*2.2),n.stroke(),n.strokeStyle=/진행|감지|kn/.test(f)?"#43d17a":"#ffd36b",n.beginPath(),n.arc(_+30,56,24,re*.8,re*(.8+1.4*(.5+.5*Math.sin(i*.5+g)))),n.stroke(),n.fillStyle="#9aa8c4",n.font=`16px ${nn}`,n.fillText(u,_+14,30),n.fillStyle="#e8f0ff",n.font=`bold 16px ${nn}`,n.fillText(f,_,104)});let c=Math.floor(i*2)%2;n.fillStyle=c?"#e2484d":"#a8343a",Bo(n,868,14,158,100,12),n.fill(),n.fillStyle="#fff",n.font=`bold 18px ${nn}`,n.fillText("● 녹화",884,42),n.font=`bold 34px ${nn}`;let l=Math.floor(i);n.fillText("00:"+String(Math.floor(l/60)%60).padStart(2,"0")+":"+String(l%60).padStart(2,"0"),884,92),r(256,126,600,420),n.strokeStyle="rgba(95,224,245,.15)",n.lineWidth=1;for(let u=0;u<12;u++)n.beginPath(),n.moveTo(256,300+u*20),n.lineTo(856,260+u*26),n.stroke();n.save(),n.translate(556,340),n.rotate(-.18),n.fillStyle="#b3262c",n.beginPath(),n.moveTo(-200,20),n.lineTo(150,20),n.lineTo(210,0),n.lineTo(150,36),n.lineTo(-200,36),n.closePath(),n.fill(),n.fillStyle="#f4f5f2",n.beginPath(),n.moveTo(-200,-20),n.lineTo(170,-20),n.lineTo(215,-2),n.lineTo(150,20),n.lineTo(-200,20),n.closePath(),n.fill(),n.fillStyle="#e3e6ea",n.fillRect(-20,-70,110,50),n.fillStyle="#26375e",n.fillRect(-14,-60,98,14),n.fillStyle="#f4f5f2",n.fillRect(30,-130,6,60),[[70,-74,1],[140,-24,2],[120,18,3],[-26,-66,4],[-190,-40,5]].forEach(([u,f,g])=>{n.fillStyle="#5fe0f5",n.beginPath(),n.arc(u,f,7,0,7),n.fill(),n.font=`bold 14px ${nn}`,n.fillText("CAM "+g,u+8,f-8)}),n.restore(),["CAM 1 · 갑판","CAM 2 · 양승 갑판","CAM 3 · 어구","CAM 4 · 저장 구역","CAM 5 · 투승"].forEach((u,f)=>{let g=126+f*86;r(868,g,158,78,8),n.save(),n.beginPath(),n.rect(872,g+4,150,70),n.clip(),n.translate(872,g+4),n.scale(150/640,70/360),tp(n,640,360,i+f,{scene:f===2||f===4?"바다":f===3?"저장":"양승 갑판",detect:f===1}),n.restore(),n.fillStyle="rgba(0,0,0,.6)",n.fillRect(872,g+54,150,20),n.fillStyle="#fff",n.font=`bold 13px ${nn}`,n.fillText(u,878,g+69)})}function zv(n={}){let t=new k,e=n.w||3.6,i=e*560/1040,s=Gh(1040,560,(o,a,c,l)=>Fv(o,a,c,l,n)),r=new Ct(new Re(e,i),new pe({map:s.t}));return r.position.y=(n.y??1.1)+i/2,t.add(r),te(e+.12,i+.12,.07,"#1d2230",0,(n.y??1.1)-.06,-.05,t),n.stand!==!1&&(li(.06,.06,n.y??1.1,"#9aa3b0",0,0,-.07,t,8),li(.45,.45,.05,"#9aa3b0",0,0,-.07,t,16)),os(t,o=>s.upd(Math.floor(o*4)/4))}function Bv(n,t,e,i,s,r){n.fillStyle="#0b1220",n.fillRect(0,0,t,e),n.fillStyle="#5fe0f5",n.font=`bold 26px ${nn}`;let o={지도:"선박 위치 감시(VMS)",표:"조업 선박 현황",경보:"경보 · 확인 요청",카메라:"선상 영상"};if(n.fillText(r.title||o[s],20,38),s==="지도"){n.fillStyle="#163a6b",n.fillRect(20,56,t-40,e-76),n.strokeStyle="rgba(127,211,255,.15)";for(let c=20;c<t-20;c+=40)n.beginPath(),n.moveTo(c,56),n.lineTo(c,e-20),n.stroke();n.fillStyle="#3c6b4a",n.beginPath(),n.moveTo(20,e-20),n.lineTo(20,e-150),n.bezierCurveTo(90,e-160,130,e-90,200,e-20),n.fill(),n.strokeStyle="#ffd36b",n.setLineDash([10,8]),n.lineWidth=3,n.beginPath(),n.moveTo(300,56),n.bezierCurveTo(330,200,420,300,560,e-20),n.stroke(),n.setLineDash([]),n.fillStyle="#ffd36b",n.font=`16px ${nn}`,n.fillText("배타적경제수역 경계",330,90);let a=Zd(3);for(let c=0;c<26;c++){let l=60+a()*(t-120),h=80+a()*(e-120),d=c===7;if(n.fillStyle=d?"#ff5a4a":"#43d17a",n.beginPath(),n.moveTo(l+9,h),n.lineTo(l-6,h-6),n.lineTo(l-6,h+6),n.fill(),d){let u=14+i*12%26;n.strokeStyle="rgba(255,90,74,"+(1-u/40)+")",n.lineWidth=3,n.beginPath(),n.arc(l,h,u,0,7),n.stroke(),n.fillStyle="#ff5a4a",n.font=`bold 16px ${nn}`,n.fillText("항적 끊김 · 확인 필요",l+14,h-12)}}}else if(s==="표"){let a=["선명","위치","속력","조업","EM"],c=[["제55 원양호","태평양 중부","9.5","양승","정상"],["제7 대양호","인도양","0.0","대기","정상"],["제12 동양호","대서양","8.1","투승","정상"],["제3 해성호","태평양 서부","2.3","양승","확인"],["제21 금양호","태평양 남부","10.4","이동","정상"],["제9 신양호","인도양","1.1","양승","정상"]],l=[190,160,80,90,80],h=20;n.font=`bold 18px ${nn}`,a.forEach((d,u)=>{n.fillStyle="#9aa8c4",n.fillText(d,h,82),h+=l[u]}),c.forEach((d,u)=>{let f=118+u*42,g=Math.floor(i/2)%c.length===u;n.fillStyle=g?"#1d3358":u%2?"#111b2c":"#0e1726",n.fillRect(14,f-28,t-28,38),h=20,d.forEach((_,p)=>{n.fillStyle=p===4&&_==="확인"?"#ff9a3c":p===3&&_!=="대기"&&_!=="이동"?"#43d17a":"#e8f0ff",n.font=`${p?500:700} 18px ${nn}`,n.fillText(_,h,f),h+=l[p]})})}else s==="경보"?[["보호종(상어) 어획 의심","제55 원양호 · CAM 2","#ff5a4a"],["항적 신호 끊김 2시간","제3 해성호","#ff9a3c"],["투승 중 새 쫓는 줄 미사용","제12 동양호 · CAM 5","#ff9a3c"],["어획 보고와 영상 불일치","제9 신양호","#ffd36b"]].forEach(([c,l,h],d)=>{let u=62+d*92,f=d===0&&Math.floor(i*2)%2;n.fillStyle=f?"#3a1a22":"#121c2e",Bo(n,16,u,t-32,80,10),n.fill(),n.fillStyle=h,n.fillRect(16,u,8,80),n.font=`bold 22px ${nn}`,n.fillText("⚠ "+c,40,u+34),n.fillStyle="#9aa8c4",n.font=`18px ${nn}`,n.fillText(l,40,u+64)}):(n.save(),n.translate(20,56),n.scale((t-40)/640,(e-76)/360),ep(n,640,360,i,{label:"상어 · 보호종 147cm",title:"CAM 2 · 양승 갑판"}),n.restore())}function np(n={}){let t=new k,e=n.kind||"지도",i=n.w||3.2,s=i*9/16,r=Gh(640,360,(a,c,l,h)=>Bv(a,c,l,h,e,n)),o=new Ct(new Re(i,s),new pe({map:r.t}));return o.position.y=(n.y??1.2)+s/2,t.add(o),te(i+.1,s+.1,.06,"#1d2230",0,(n.y??1.2)-.05,-.04,t),n.stand!==!1&&(li(.05,.05,n.y??1.2,"#9aa3b0",0,0,-.06,t,8),li(.4,.4,.05,"#9aa3b0",0,0,-.06,t,16)),os(t,a=>r.upd(Math.floor(a*4)/4))}function Gv(n={}){let t=new k,e=2.4,i=e*9/16,s=[["지도","경보","카메라"],["표","지도","카메라"]];if(te(3*e+.4,2*i+.4,.2,"#1d2230",0,.8,-.15,t),s.forEach((r,o)=>r.forEach((a,c)=>{let l=np({kind:a,w:e,y:0,stand:!1,title:a==="지도"&&o?"어장 · 조업 구역":void 0});l.position.set((c-1)*(e+.04),.8+.2+(1-o)*(i+.04),0),t.add(l)})),n.desk!==!1){te(5.2,.75,1,"#e3e6ea",0,0,2.6,t);for(let r of[-1.6,0,1.6]){te(.9,.55,.05,"#1d2230",r,.78,2.4,t);let o=Be({pose:"sit",color:"#2c3e8f",hair:"#2a2a33",seat:.5});o.position.set(r,0,3.4),o.rotation.y=re,t.add(o),te(.5,.5,.5,"#4a5568",r,0,3.4,t)}}return t}var Ds=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),Mc="썬컴 발표자료 · 시연 영상(One Ocean Week 2026)",tM=[Ds("ship.longliner","선박","원양 참치 연승어선","입주기업 장면(썬컴) — "+Mc,"우현 앞 양승 구역(양승기 · 롤러 · 작업대 · 부이), 뒤 갑판 주낙줄 통 · 투승기 · 새 쫓는 줄 기둥, EM 카메라 5대와 보는 범위",Uv,[{label:"양승 중",o:{}},{label:"투승 중",o:{mode:"투승"}},{label:"카메라 범위 끄기",o:{cams:!1}}],"전장 54m · 폭 8.7m · 선원 22명(미국 해양대기청 관찰 보고서의 공해 참치 연승어선). 흘수 3.3m · 갑판 높이 · 상부구조 크기는 가정값. 카메라 배치는 썬컴 발표자료"),Ds("equip.lineHauler","장비","양승기(주낙 끌어올리는 기계)","입주기업 장면(썬컴)","받침 · 유압 모터 · V자 홈 드럼 · 안내 롤러. 드럼이 돎",Dv,null,"가정값: 높이 약 1.15m · 드럼 지름 0.5m"),Ds("equip.lineShooter","장비","투승대(투승기 · 작업대 · 무선 부표)","입주기업 장면(썬컴)","주낙줄을 내보내는 롤러 둘 · 부이 · 무선 부표",Nv,null,"가정값: 작업대 1.6 × 0.9m"),Ds("equip.emCamera","장비","선상 전자모니터링(EM) 카메라","입주기업 장면(썬컴) — "+Mc,"햇빛 가리개 달린 하우징 · 받침 · 보는 범위. 고정형 / 줌(렌즈 와이퍼) / 광각(돔)",Hv,[{label:"고정형",o:{}},{label:"줌(와이퍼)",o:{kind:"줌"}},{label:"광각(돔)",o:{kind:"광각"}}],"가정값: 하우징 약 0.3m. 종류는 썬컴 발표자료(광각 최대 180도 · 광학 줌 · 렌즈 와이퍼)"),Ds("info.emScreen","정보 표현","선상 EM 화면","입주기업 장면(썬컴) — "+Mc,"항해 나침반 · 저장 공간 · 배 모형과 카메라 위치 · 카메라 5개 · 속력 · 투승 · 선원 · 양승 · 녹화 시간",zv,[{label:"양승 중",o:{}},{label:"투승 중",o:{mode:"투승"}}],"표시용: 폭 3.6m — 장면에서 크기를 다시 정함. 화면 구성은 썬컴 EM 플랫폼 시연 화면을 따름"),Ds("info.camFeed","정보 표현","선상 카메라 화면","입주기업 장면(썬컴) — "+Mc,"위에서 내려다본 양승 갑판 · 탐지 상자와 이름 · 녹화 표시 · 시각과 위치",Ov,[{label:"황다랑어 탐지",o:{}},{label:"보호종(상어) 경보",o:{label:"상어 · 보호종 147cm"}},{label:"저장 구역",o:{scene:"저장",detect:!1,title:"CAM 4 · 저장 구역"}},{label:"바다(투승)",o:{scene:"바다",detect:!1,title:"CAM 5 · 투승"}}],"표시용: 폭 3.2m. 장면 구성은 썬컴 시연 영상(양승 갑판 카메라)을 따름"),Ds("info.fmcPanel","정보 표현","조업감시센터 화면","입주기업 장면(썬컴)","선박 위치 지도 · 선박 표 · 경보 목록 · 선상 영상 중 하나",np,[{label:"지도",o:{}},{label:"선박 표",o:{kind:"표"}},{label:"경보",o:{kind:"경보"}},{label:"카메라",o:{kind:"카메라"}}],"표시용: 폭 3.2m. 지도는 실제 지형이 아닌 그림"),Ds("info.fmcWall","정보 표현","조업감시센터 상황판","입주기업 장면(썬컴)","화면 3 × 2(지도 · 경보 · 카메라 · 선박 표) · 관제 책상 · 근무자 셋",Gv,[{label:"책상 포함",o:{}},{label:"화면만",o:{desk:!1}}],"표시용: 폭 약 7.6m")];var{put:Gn,B:vt,C:kh,S:gi,G:de,seeded:kv,addTick:Os,tex:Vv,mat:Wv}=Si,me=Math.PI,cs=(n,t=1)=>new pe({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:Ee}),pn=(n,t,e,i,s,r,o,a="y",c=16)=>{let l=Gn(new Gt(n,n,t,c),e,i,s,r,o);return a==="x"&&(l.rotation.z=me/2),a==="z"&&(l.rotation.x=me/2),l};function Vh(n,t,e,i,s,r,o,a,c="rgba(0,0,0,0)",l="#ffffff"){let h=Vv((u,f,g)=>{u.clearRect(0,0,f,g),u.fillStyle=c,u.fillRect(0,0,f,g),u.fillStyle=l,u.font=`bold ${g*.7}px "Noto Sans KR",sans-serif`,u.textAlign="center",u.textBaseline="middle",u.fillText(t,f/2,g/2+2)},512,96),d=new Ct(new Re(e,i),new pe({map:h,transparent:!0,side:Ee}));return d.position.set(s,r,o),d.rotation.y=a,n.add(d),d}function Xv(n,t,e,i,s=1,r="#8a8f98"){let o=de(n,t,e,i),a=[];o.userData.fx=!0;for(let c=0;c<10;c++){let l=gi(1,new Me({color:r,transparent:!0,opacity:.5,depthWrite:!1}),0,0,0,o,8,6);l.castShadow=!1,a.push({m:l,o:c/10})}return Os(o,c=>a.forEach(l=>{let h=(c*.12+l.o)%1;l.m.position.set(-h*6*s,h*14*s,-h*10*s),l.m.scale.setScalar((1.2+h*4)*s),l.m.material.opacity=.45*(1-h)})),o}function qv(n={}){let t=n.L||199.98,e=n.W||32.24,i=19.3,s=n.draft??11,r=i-s,o=V=>{let Q=e/2;if(V<.05)return Q*(.8+.2*V/.05);if(V<=.82)return Q;let G=(V-.82)/.18;return Q*Math.pow(Math.max(0,1-G*G),.75)},a=V=>r+(V>.93?2.6:0)+.8*Math.pow(Math.max(0,(V-.7)/.3),2),c=V=>-t/2+V*t,l=new k,h=de(l);h.add(as({L:t,Bm:e,T:s,deck:a,hw:o,top:n.hull||"#1f2a44",bottom:n.bottom||"#a3282d",deckC:"#7a4e3e",rake:6,extra:[.93-1e-4,.93]})),or(h,{L:t,hw:o,deck:a,s0:.93,s1:.995,h:1.2,out:n.hull||"#1f2a44",inn:"#dfe3e8",step:.01});let d=[],u=.2,f=.9,g=5,_=(f-u)*t/g;for(let V=0;V<g;V++){let Q=c(u)+_*(V+.5);vt(e*.62,1.6,_-6,"#2f3a33",0,r,Q,h);let G=vt(e*.6,.9,_-6.4,n.hatch||"#4f6b4a",0,r+1.6,Q,h);d.push(G);for(let q=-2;q<=2;q++)vt(e*.6,.12,.25,"#3f5a3b",0,r+2.5,Q+q*(_-7)/4,h)}let p=[];for(let V=0;V<4;V++){let Q=c(u)+_*(V+1),G=de(h,0,r,Q);pn(1.4,8,"#f4f5f2",0,4,0,G);let q=de(G,0,8,0);vt(4.2,4,4.4,"#f4f5f2",0,0,0,q),vt(1.6,1.2,.1,"#26375e",1,2.2,2.25,q);let j=de(q,0,1.5,1.6),ht=vt(1.2,1.2,28,n.crane||"#f2c04b",0,-.6,14,j);j.rotation.x=-.18,p.push({hs:q,jb:j});let J=new ri(new he().setFromPoints([new S(0,0,28),new S(0,-6,28)]),new In({color:"#333"}));j.add(J)}let m=c(.03),x=c(.15),y=2.8,E=6,A=e-5;for(let V=0;V<E;V++){let Q=A-V*.4;vt(Q,y,x-m-V*.3,"#f4f5f2",0,r+V*y,(m+x)/2+V*.15,h);for(let G of[1,-1])vt(.05,.9,x-m-3,"#26375e",G*(Q/2+.02),r+V*y+1.2,(m+x)/2,h);vt(Q-1,.9,.05,"#26375e",0,r+V*y+1.2,x+V*.15-V*.3/2+.02,h)}let w=r+E*y;vt(e,3.2,9,"#f4f5f2",0,w,x-4.5,h),vt(e-1,1.3,.06,"#26375e",0,w+1.4,x+.02,h),vt(e+.4,.3,9.4,"#e3e6ea",0,w+3.2,x-4.5,h);let C=m+5,I=w,M=8.5,T=n.funnel||"#f4f5f2",O=de(h,0,I,C);vt(7,M,8,T,0,0,0,O),vt(7.05,1.6,8.05,n.band||"#2f6fb8",0,M-3.2,0,O),vt(7.1,1.2,8.1,"#1d2230",0,M,0,O);for(let V of[-1.6,1.6])pn(.7,3,"#3a4150",V,M+1.2+1.5,-.5,O);kh(.25,.3,12,"#f4f5f2",0,w+3.5,x-3,h,8),vt(6,.25,.25,"#f4f5f2",0,w+11,x-3,h);let Y=de(h,0,w+12.2,x-3);vt(4,.3,.5,"#2b3550",0,0,0,Y);let $=de(h);$.userData.fx=!0,$.visible=n.highlight!==!1;let P=new is(new Xr(new Se(7.8,M+5.5,8.8)),new In({color:"#ffd23f"}));P.position.set(0,I+(M+5.5)/2,C),$.add(P);let z=Go(n.label||"굴뚝(연돌)","#ffd23f");z.scale.set(14,4,1),z.position.set(0,I+M+10,C),$.add(z);let X=Xv(h,0,I+M+4,C-.5,1.4);if(X.visible=n.smoke!==!1,l.userData.funnel=de(h,0,I+M,C),n.name)for(let V of[1,-1])Vh(h,n.name,34,4,V*(e/2+.05),r-3,c(.86),V*me/2);return Os(l,V=>{h.position.y=Math.sin(V*.4)*.15,h.rotation.z=Math.sin(V*.3)*.006,P.material.color.setHSL(.13,1,.5+.2*Math.sin(V*4)),Y.rotation.y=V*1.5}),l}function Yv(n={}){let t=new k,e=12,i=9,s=10,r=1.8,o=2.4,a=n.hull||"#a3282d",c=n.top||"#1f2a44",l="#c9ced6",h=[];for(let G=0;G<=10;G++)h.push(new mt(G/10*(i-o),0));for(let G=1;G<=10;G++){let q=-me/2+G/10*me/2;h.push(new mt(i-o+Math.cos(q)*o,o+Math.sin(q)*o))}h.push(new mt(i,s));let d=new Pe;d.moveTo(0,-.25),h.forEach((G,q)=>{let j=q<10?[0,-1]:q<21?[Math.cos(-me/2+(q-10)/10*me/2),Math.sin(-me/2+(q-10)/10*me/2)]:[1,0];d.lineTo(G.x+j[0]*.25,G.y+j[1]*.25)});for(let G=h.length-1;G>=0;G--)d.lineTo(h[G].x,h[G].y);d.closePath();let u=new Ke(d,{depth:e,bevelEnabled:!1});u.translate(0,0,-e/2);let f=Gn(u,Wv(a,{side:Ee}),0,0,0,t),g=n.wl??7,_=new Ct(new Re(e,.5),cs("#1d2230"));_.rotation.y=me/2,_.position.set(i+.26,g,0),t.add(_),vt(.26,s-g,e,c,i+.12,g,0,t),vt(i-.3,.15,e/2,l,(i-.3)/2,r,e/4,t);for(let G=0;G<4;G++){let q=1.5+G*1.8;q>3.7&&q<6.3?(vt(.15,r,e/2-3.4,"#9aa3ad",q,0,(-e/2-3.4)/2,t),vt(.15,r,e/2-1.4,"#9aa3ad",q,0,(e/2-1.4)/2,t)):vt(.15,r,e,"#9aa3ad",q,0,0,t)}vt(i-1,.08,4,"#7f8a96",(i-1)/2,r+1.2,e/2-2,t);let p=(G,q,j,ht,J)=>{let st=de(t,...G),Et="#8e979f";if(J==="y"){for(let[Lt,Rt,Vt,Zt]of[[-q/2,0,.15,ht],[q/2,0,.15,ht],[0,-ht/2,q,.15],[0,ht/2,q,.15]])n.open&&(Lt<0||Rt<0)||vt(Vt,j,Zt,Et,Lt,0,Rt,st);n.open||vt(q,.15,ht,Et,0,j,0,st)}else{for(let[Lt,Rt,Vt,Zt]of[[0,-ht/2,j,.15],[0,ht/2,j,.15]])vt(q,Vt,Zt,Et,0,Lt,Rt,st);vt(q,.15,ht,Et,0,0,0,st),vt(q,.15,ht,Et,0,j,0,st),vt(.15,j,ht,Et,-q/2,0,0,st)}return st},m=p([5,0,-2.4],2.4,r-.1,2,"y"),x=p([i-1.1,2.6,2.8],2,1.4,2.2,"x"),y=(G,q,j,ht)=>{let J=de(G);for(let st=0;st<=8;st++)vt(.06,.08,j,"#5a6170",-q/2+st*q/8,0,0,J);return J.rotation.copy(ht),J};y(t,2.4,2,new ns(0,0,0)).position.set(5,-.3,-2.4),y(t,1.4,2.2,new ns(0,0,me/2)).position.set(i+.32,2.6+.7,2.8);let w="#2f8f6a",C=new Sn([new S(5,r-.1,-2.4),new S(5,r+1,-2.4),new S(5,r+2,-1.2),new S(4.2,r+2.2,0),new S(3,r+2.2,.6)]);Gn(new Un(C,30,.22,10),w,0,0,0,t);let I=new Sn([new S(i-1.1,3.3,2.8),new S(6.5,3.3,2),new S(4.2,r+2.2,.8),new S(3,r+2.2,.6)]);Gn(new Un(I,30,.18,10),w,0,0,0,t);let M=(G,q,j)=>{pn(.32,.5,"#3a4150",G,q,j,t,"x"),pn(.05,.6,"#c9ced6",G,q+.4,j,t);let ht=Gn(new fn(.28,.04,6,20),"#e2484d",G,q+.72,j,t);ht.rotation.x=me/2};M(5,r+.9,-2.4),M(7.6,3.3,2.6),pn(.55,1.4,"#4a6b8a",3,r+1.6,.6,t),pn(.6,.15,"#2b3550",3,r+2.35,.6,t);let T=de(t,1.3,r+.1,1.6);vt(1.2,.9,1,"#2f6fb8",0,0,0,T),pn(.38,1,"#2b3550",0,1.4,0,T),Gn(new Un(new Sn([new S(3,r+1,.6),new S(2,r+.5,1.2),new S(1.3,r+.5,1.6)]),12,.16,8),w,0,0,0,t);let O=de(t);O.visible=!!n.fouling;let Y=kv(5);for(let G=0;G<70;G++){let q=G<40,j=q?5+(Y()-.5)*2.2:i-.2,ht=q?.1+Y()*(r-.3):2.7+Y()*1.2,J=q?-2.4+(Y()-.5)*1.8:2.8+(Y()-.5)*2;Gn(new De(.07+Y()*.06,.1,6),Y()<.5?"#d8cfb8":"#7f9a5a",j,ht,J,O).rotation.set(Y()*3,Y()*3,0)}let $=de(t);$.userData.fx=!0,$.visible=n.flow!==!1;let P=[];for(let G=0;G<18;G++){let q=gi(.09,cs("#5fe0f5"),0,0,0,$,8,6);q.castShadow=!1,P.push({m:q,o:G/18,c:G%2?I:C})}let z=[new S(5,-1.6,-2.4),new S(i+1.6,3.3,2.8)],X=new S;Os($,G=>P.forEach(q=>{let j=(G*.25+q.o)%1;if(j<.3){let ht=z[q.c===C?0:1],J=q.c.getPointAt(0);X.lerpVectors(ht,J,j/.3)}else q.c.getPointAt((j-.3)/.7,X);q.m.position.copy(X)}));let V=de(t);V.userData.fx=!0,V.visible=n.labels!==!1,[["아래 시체스트",5,-2.2,-2.4],["옆 시체스트",i+2.2,4.6,2.8],["해수 밸브",5,r+1.9,-3.6],["여과기",3,r+3,.6],["냉각수 펌프",1.3,r+2.8,1.6]].forEach(([G,q,j,ht])=>{let J=Go(G,"#5fe0f5");J.scale.set(2.6,.75,1),J.position.set(q,j,ht),V.add(J)});let Q=new k;return t.rotation.y=me,t.position.x=i/2,Q.add(t),Q}function Wh(n={}){let t=n.L||63.8,e=n.W||12,i=4.5,s=2.4,r=.62,o=P=>{let z=e/2;if(P<.05)return z*(.9+.1*P/.05);if(P<=.6)return z;let X=(P-.6)/.4;return z*Math.pow(Math.max(0,1-X*X),.8)},a=P=>P<r?s:s+2.6+.5*Math.pow((P-r)/(1-r),2),c=P=>-t/2+P*t,l=new k,h=de(l),d=n.hull||"#f4f5f2",u=n.band||"#2c4f8a";h.add(as({L:t,Bm:e,T:i,deck:a,hw:o,top:d,bottom:n.bottom||"#a3282d",deckC:"#8a9096",rake:4,extra:[r-1e-4,r]})),or(h,{L:t,hw:o,deck:a,s0:.004,s1:r,h:1,out:d,inn:"#dfe3e8",step:.03});for(let P of[1,-1]){let z=[];for(let X=0;X<=30;X++){let V=X/30;z.push(new S(P*(o(V)+.02),s-.9,c(V)))}Gn(new Un(new Sn(z),40,.35,4),u,0,0,0,h)}let f=c(.5),g=c(.8);for(let P=0;P<3;P++){let z=e-1.6-P*.8,X=f+P*1.5;vt(z,2.6,g-X-P*.5,"#f7f7f3",0,a(.7)+P*2.6-(P?0:2.6),(X+g-P*.5)/2,h)}let _=a(.7)+2*2.6;vt(e-3,2.4,6,"#f7f7f3",0,_,g-4,h),vt(e-3.1,.9,.05,"#26375e",0,_+1.2,g-1+.02,h);for(let P of[1,-1])vt(.05,.9,5,"#26375e",P*((e-3)/2+.02),_+1.2,g-4,h);kh(.15,.2,7,"#f4f5f2",0,_+2.4,g-4.5,h,8),vt(3,.15,.15,"#f4f5f2",0,_+6.5,g-4.5,h),gi(.6,"#ffffff",-1.2,_+7.2,g-4.5,h,12,8),gi(.6,"#ffffff",1.2,_+7.2,g-4.5,h,12,8);let p=de(h,0,_+8.6,g-4.5);vt(3,.2,.3,"#2b3550",0,0,0,p),vt(2.2,3.5,2.5,"#f7f7f3",0,_,f+1.5,h),vt(2.25,.6,2.55,"#1d2230",0,_+3.5,f+1.5,h);let m=de(h,0,s,c(.02)),x=8;for(let P of[1,-1]){let z=vt(.5,x,.5,"#ef7a32",P*3.2,0,0,m)}vt(6.9,.6,.6,"#ef7a32",0,x,0,m),m.rotation.x=-.35;let y=gi(.35,"#26303f",0,x-.5,0,m,8,6),E=-1,A=E*(e/2-.8),w=c(.36),C=de(h,A,s,w);vt(.4,5,.4,"#ef7a32",0,0,-1,C),vt(.4,5,.4,"#ef7a32",0,0,1,C),vt(2.8,.4,2.4,"#ef7a32",E*1,5,0,C),C.rotation.z=E*.15;let I=de(h,A+E*2.6,s+2.2,w);for(let P=0;P<12;P++){let z=P/12*me*2;pn(.09,.9,"#9aa3ad",Math.cos(z)*.55,.45,Math.sin(z)*.55,I)}Gn(new fn(.65,.05,6,20),"#5a6170",0,0,0,I).rotation.x=me/2,Gn(new fn(.65,.05,6,20),"#5a6170",0,1,0,I).rotation.x=me/2,pn(.15,.5,"#e2484d",0,.1,0,I);let M=new ri(new he().setFromPoints([new S(A+E*2.6,s+5.2,w),new S(A+E*2.6,s+3.2,w)]),new In({color:"#333"}));h.add(M);for(let[P,z]of[[1.6,c(.22)],[-1,c(.12)]]){let X=de(h,P,s,z);vt(1.8,1.2,1.4,"#3a4150",0,0,0,X),pn(.6,1.6,n.winch||"#2f6fb8",0,1.6,0,X,"x")}vt(2.44,2.59,6.06,"#f4f5f2",3.2,s,c(.3),h),vt(2.5,.42,6.12,"#2c4f8a",3.2,s+2.2,c(.3),h);let T=de(h,3.5,s,c(.45));pn(.5,3,"#f4f5f2",0,1.5,0,T);let O=vt(.5,.5,9,"#ef7a32",0,3,4.5,T);O.rotation.x=-.35,vt(1.2,.8,4,"#5a6170",0,-i-.8,c(.62),h);let Y=de(h);Y.userData.fx=!0,Y.visible=n.sonar!==!1;let $=new Ct(new Gt(0,25,30,32,1,!0,-me/3,me*2/3),cs("#5fe0f5",.12));if($.rotation.x=me,$.rotation.y=me/2,$.position.set(0,-i-16,c(.62)),$.scale.z=.08,Y.add($),n.name)for(let P of[1,-1])Vh(h,n.name,14,1.8,P*(e/2+.05),s-2.4,c(.85),P*me/2);return Os(l,P=>{h.position.y=Math.sin(P*.7)*.1,h.rotation.z=Math.sin(P*.5)*.015,p.rotation.y=P*2,I.position.y=s+2.2-(Math.sin(P*.3)>.5?2.5:0),$.material.opacity=.08+.08*Math.max(0,Math.sin(P*3))}),l}function Xh(n={}){let t=n.L||8,e=n.W||2.2,i=.7,s=.9,r=m=>{let x=e/2;if(m<.05)return x*.92;if(m<=.55)return x;let y=(m-.55)/.45;return x*Math.pow(Math.max(0,1-y*y),.8)},o=m=>s+.25*Math.pow(Math.max(0,(m-.5)/.5),2),a=new k,c=de(a),l=m=>-t/2+m*t,h=n.hull||"#ff7a1a";c.add(as({L:t,Bm:e,T:i,deck:o,hw:r,top:h,bottom:"#2b3550",deckC:"#e9edf2",rake:.8,N:30})),vt(e-.5,.35,t*.45,"#f4f5f2",0,s,l(.42),c);for(let m=0;m<3;m++)vt(.6,.04,.5,"#9aa3ad",-.4+m%2*.8,s+.35,l(.3+m*.1),c);let d=n.mast!==!1,u=l(.62),f=de(c,0,s+.35,u);f.rotation.x=d?0:-1.35,vt(.12,2.2,.12,"#f4f5f2",-.35,0,0,f),vt(.12,2.2,.12,"#f4f5f2",.35,0,0,f),vt(.9,.1,.3,"#f4f5f2",0,2.2,0,f),gi(.12,"#ffffff",-.35,2.4,0,f,10,8),gi(.12,"#ffffff",.35,2.4,0,f,10,8),vt(.9,.12,.2,"#2b3550",0,1.8,0,f);let g=gi(.06,cs("#ffffff"),0,2.55,0,f,6,4);kh(.15,.15,.2,"#26303f",0,1.4,.18,f,10),vt(.5,.3,.5,"#26303f",0,-i-.25,l(.5),c);let _=new Ct(new Gt(0,8,10,24,1,!0,-me/3,me*2/3),cs("#5fe0f5",.14));_.rotation.x=me,_.rotation.y=me/2,_.position.set(0,-i-5.4,l(.5)),_.scale.z=.08;let p=de(c);p.userData.fx=!0,p.add(_),p.visible=n.sonar!==!1;for(let m of[1,-1])pn(.18,.5,"#26303f",m*.5,-.35,l(0)-.1,c,"z");return Os(a,m=>{c.position.y=Math.sin(m*1.3)*.05,c.rotation.z=Math.sin(m*1.1)*.03,g.visible=Math.sin(m*3)>0,_.material.opacity=.08+.1*Math.max(0,Math.sin(m*4))}),a}function qh(n={}){let t=new k,e=de(t,0,.25,0),i=n.frame||"#2b2f36",s=n.foam||"#f2c04b";for(let d of[-.28,.28]){vt(.04,.04,1,i,d,-.25,0,e),vt(.04,.04,1,i,d,.08,0,e);for(let u of[-.48,.48])vt(.04,.37,.04,i,d,-.25,u,e)}for(let d of[-.48,.48,0])vt(.6,.04,.04,i,0,-.25,d,e);vt(.6,.17,.92,s,0,.1,0,e),vt(.4,.02,.4,"#ffffff",0,.27,-.1,e),pn(.11,.55,"#9aa3ad",0,-.08,-.05,e,"z");let r=Gn(new tn(.1,16,10,0,me*2,0,me/2),new Me({color:"#1d2a44",transparent:!0,opacity:.8}),0,-.08,.23,e);r.rotation.x=me/2;let o=de(e,0,.05,.44);pn(.05,.08,"#dfe3e8",-.18,0,0,o,"z"),pn(.05,.08,"#dfe3e8",.18,0,0,o,"z");let a=new Ct(new De(.9,3,20,1,!0),cs("#fff6d8",.12));a.rotation.x=-me/2,a.position.set(0,0,1.55),a.userData.fx=!0,o.add(a),a.visible=n.lights!==!1;let c=[];for(let[d,u,f]of[[-.33,.36,-me/4],[.33,.36,me/4],[-.33,-.36,me/4],[.33,-.36,-me/4]]){let g=de(e,d,-.08,u,f);pn(.07,.16,"#26303f",0,0,0,g,"z");let _=vt(.13,.01,.03,"#9aa3ad",0,0,.09,g);c.push(_)}let l=de(e,0,-.06,-.2);pn(.07,.14,"#26303f",0,0,0,l);let h=vt(.13,.01,.03,"#9aa3ad",0,.08,0,l);return c.push(h),n.tether!==!1&&(Gn(new Un(new Sn([new S(0,.3,-.4),new S(0,.9,-1),new S(0,1.8,-1.4),new S(0,3,-1.6)]),20,.015,6),"#ffcc33",0,.25,0,t).userData.fx=!0),Os(t,(d,u)=>{e.position.y=.25+Math.sin(d*1.4)*.04,c.forEach((f,g)=>{g<4?f.rotation.z+=u*25:f.rotation.y+=u*25})})}function ip(n={}){let t=new k,e=n.kind||"이중저",i=n.w||16,s=n.l||20,r=n.h||2.5,o=n.color||"#9c4a35",a="#8a3f2d";if(e==="이중저"){vt(i,.2,s,o,0,0,0,t);for(let c=0;c<=5;c++)vt(.18,r-.04,s,a,-i/2+.1+c*(i-.2)/5,.2,0,t);for(let c=0;c<=6;c++){let l=-s/2+.1+c*(s-.2)/6;vt(i,r,.16,o,0,.2,l,t);for(let h=0;h<5;h++)Gn(new Gt(.45,.45,.2,14),"#5a2a1e",-i/2+(h+.5)*i/5,.2+r/2,l,t).rotation.x=me/2}for(let c=0;c<14;c++)vt(.12,.35,s,"#7a3626",-i/2+.6+c*(i-1.2)/13,.2,0,t);n.top!==!1&&vt(i,.18,s*.5,o,0,.2+r,-s/4,t)}else{let c=i*.7,l=new Pe;l.moveTo(0,0),l.absarc(0,c,c,-me/2,0,!1),l.lineTo(c+.2,c),l.absarc(0,c,c+.2,0,-me/2,!0),l.closePath();let h=new Ke(l,{depth:s,bevelEnabled:!1});h.translate(-c/2,0,-s/2),Gn(h,o,0,0,0,t);for(let d=0;d<=5;d++){let u=-s/2+d*s/5,f=new Pe;f.absarc(0,c,c-.05,-me/2,0,!1),f.absarc(0,c,c-.9,0,-me/2,!0);let g=new Ke(f,{depth:.15,bevelEnabled:!1});g.translate(-c/2,0,u),Gn(g,a,0,0,0,t)}}for(let[c,l]of[[-i/3,-s/3],[i/3,-s/3],[-i/3,s/3],[i/3,s/3]]){let h=Gn(new fn(.25,.08,6,14,me),"#e2b34a",c,e==="이중저"?r+.4:i*.7+.25,l,t)}return n.label!==""&&Vh(t,n.label||"B21P",3.6,1.1,0,e==="이중저"?1.3:i*.35,s/2+.2,0,"#ffffff","#1d2230"),t}function Zv(n,t,e,i,s){let r=new S().subVectors(e,t),o=Gn(new Se(i,r.length(),i),s,0,0,0,n);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),o}function Jv(n={}){let t=new k,e=n.span||180,i=n.h||90,s=n.girder||"#f4f5f2",r=n.leg||"#f2c04b",o=12,a=10,c=i-a;for(let p of[-o/2+1.5,o/2-1.5])vt(e+20,a,3,s,0,c,p,t);for(let p=0;p<=20;p++)vt(1,1,o-2,s,-e/2-10+p*(e+20)/20,c+a-1,0,t);vt(e+20.4,1.4,o+.4,n.stripe||"#2f6fb8",0,c+a*.45,0,t);for(let[p,m]of[[-e/2,!1],[e/2,!0]]){let x=de(t,p,0,0);for(let y of[-1,1])Zv(x,new S(0,3,y*12),new S(0,c,y*(o/2-1.5)),m?2.8:4.2,r);vt(6,4,26,"#5a6170",0,0,0,x);for(let y of[-11,-6,6,11])pn(1.2,3,"#2b2f36",0,1.2,y,x,"x");m||(vt(5,6,5,r,0,c-6,0,x),vt(4,3,3,"#f4f5f2",2.5,18,0,x))}let l=[-30,25].map(p=>{let m=de(t,p,c+a,0);return vt(14,4,o+2,"#e3e6ea",0,0,0,m),vt(4,3,4,"#2f6fb8",-4,4,0,m),m}),h=de(t),d=vt(4,2.5,3,"#e2484d",0,0,0,h),u=[0,1,2,3].map(()=>{let p=new ri(new he().setFromPoints([new S,new S]),new In({color:"#333"}));return t.add(p),p}),f=ip({kind:"이중저",w:14,l:18,h:2.5,label:n.label||"B21P"});f.visible=n.load!==!1,t.add(f);let g=Go("최고 인양 높이 78m","#ffd23f");g.scale.set(24,7,1),g.position.set(e/2-20,i+12,0),g.visible=n.labels!==!1,g.userData.fx=!0,t.add(g);let _=n.lo??5;return Os(t,p=>{let m=Math.sin(p*.08)*50,x=_+(55-_)*(1+Math.sin(p*.15))/2;l[0].position.x=m-8,l[1].position.x=m+8,h.position.set(m,x,0),f.position.set(m,x-9,0),u.forEach((y,E)=>{let A=E<2?-8:8,w=E%2?2:-2;y.geometry.setFromPoints([new S(m+A,c+a,w),new S(m+A*.2,x+2.5,w*.5)])})})}function $v(n={}){let t=new k,e=n.color||"#ef7a32";vt(3,.08,.3,"#5a6170",0,0,-.25,t),vt(3,.08,.3,"#5a6170",0,0,.25,t);let i=de(t);vt(.7,.25,.7,"#3a4150",0,.08,0,i);for(let[p,m]of[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])pn(.06,.05,"#1d2230",p,.12,m,i,"z");let s=de(i,0,.33,0);pn(.17,.18,e,0,.09,0,s);let r=de(s,0,.2,0);vt(.2,.2,.2,e,0,0,0,r);let o=de(r,0,.15,0);vt(.12,.55,.14,e,0,0,0,o);let a=de(o,0,.55,0);gi(.08,"#3a4150",0,0,0,a,10,8),vt(.1,.1,.5,e,0,0,.25,a);let c=de(a,0,0,.5);gi(.06,"#3a4150",0,0,0,c,10,8);let l=de(c);pn(.025,.28,"#c9ced6",0,-.1,.08,l).rotation.x=.9;let h=new S(0,-.2,.2),d=gi(.05,cs("#e8f6ff"),h.x,h.y,h.z,l,8,6),u=gi(.22,cs("#9fd8ff",.35),h.x,h.y,h.z,l,10,8),f=[];for(let p=0;p<14;p++){let m=gi(.012,cs("#ffd36b"),0,0,0,t,4,3);f.push({m,o:p/14,a:p*2.4})}vt(.4,.45,.3,"#26303f",-.9,.08,.45,t);let g=new ri(new he().setFromPoints([new S(-.9,.5,.45),new S(-.3,.7,.2),new S(0,.9,0)]),new In({color:"#1d2230"}));t.add(g),n.plate!==!1&&(vt(1.6,.02,.8,"#9c4a35",.9,0,.85,t),vt(1.6,.5,.02,"#9c4a35",.9,.02,.5,t));let _=new S;return Os(t,p=>{let m=n.weld!==!1&&Math.sin(p*.6)>-.3;i.position.x=Math.sin(p*.2)*.8,r.rotation.y=.6+Math.sin(p*.5)*.2,o.rotation.x=.35+Math.sin(p*.7)*.1,a.rotation.x=.6+Math.sin(p*.7+1)*.15,d.visible=u.visible=m;let x=.7+Math.random()*.6;u.scale.setScalar(x),l.updateMatrixWorld(),d.getWorldPosition(_),t.worldToLocal(_),f.forEach(y=>{y.m.visible=m;let E=(p*2+y.o)%1;y.m.position.set(_.x+Math.cos(y.a)*E*.35,_.y+E*.15-E*E*.6,_.z+Math.sin(y.a)*E*.35)})})}var Hs=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),rM=[Hs("ship.bulk","선박","벌크선(울트라막스) · 굴뚝 강조","입주기업 장면(마린소프트 · 데이터플레어)","화물창 덮개 5개 · 데크 크레인 4대 · 선미 거주구 · 굴뚝(빛나는 테두리 · 이름표 · 연기)",qv,[{label:"굴뚝 강조",o:{}},{label:"강조 끄기",o:{highlight:!1}},{label:"연기 끄기",o:{smoke:!1}}],"전장 199.98m · 폭 32.24m · 형깊이 19.3m · 화물창 5 · 30톤 크레인 4대 · 용골~마스트 끝 46.7m(울트라막스 벌크선 공개 제원). 흘수 11m · 거주구 층수 · 굴뚝 크기는 가정값"),Hs("ship.seaChest","선박","선체 단면(시체스트 · 해수 취입구)","입주기업 장면(프록시헬스케어)","선체를 길이 12m만큼 잘라 낸 단면. 아래 · 옆 시체스트와 격자, 해수 밸브 · 여과기 · 냉각수 펌프, 바닷물 흐름",Yv,[{label:"깨끗한 상태",o:{}},{label:"부착생물 낌",o:{fouling:!0}},{label:"이름표 끄기",o:{labels:!1}}],"가정값: 단면 반폭 9m · 높이 10m · 이중저 1.8m · 시체스트 약 2.4 × 2.0m(일반 구조를 따른 그림)"),Hs("ship.survey","선박","해양조사선(온누리호 크기)","입주기업 장면(유에스티21)","앞쪽 상부구조 · 선미 A프레임 · 우현 측면 갠트리와 CTD 채수기 · 윈치 · 실험실 컨테이너 · 선저 다중빔과 해저 스캔",Wh,[{label:"기본",o:{}},{label:"해저 스캔 끄기",o:{sonar:!1}}],"전장 63.8m · 폭 12.0m(한국해양과학기술원 온누리호). 장비 배치 · 상부구조 크기는 가정값"),Hs("ship.usvSurvey","선박","무인 조사선(USV)","입주기업 장면(유에스티21)","선실 없는 선체 · 접는 마스트(GNSS 안테나 · 레이더 · 카메라 · 등) · 선저 다중빔 · 해저 스캔",Xh,[{label:"마스트 폄",o:{}},{label:"마스트 접음",o:{mast:!1}}],"길이 8m · 폭 2.2m · 높이 2.3/4.4m · 흘수 0.7m(Kongsberg 사운더 USV)"),Hs("equip.rovFalcon","장비","ROV(소형 관측급)","입주기업 장면(유에스티21)","틀 · 노란 부력재 · 카메라 돔 · 조명 · 수평 추진기 4개와 수직 추진기 · 케이블",qh,[{label:"기본",o:{}},{label:"조명 끄기",o:{lights:!1}}],"길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)"),Hs("equip.shipBlock","장비","조선소 블록","입주기업 장면(늘푸른정보기술)","이중저 블록(거더 · 늑판 · 보강재 · 인양 고리 · 블록 번호) / 곡블록(빌지 곡면)",ip,[{label:"이중저 블록",o:{}},{label:"곡블록",o:{kind:"곡블록",w:8,l:14}}],"가정값: 이중저 블록 20 × 16 × 2.5m"),Hs("equip.goliath","장비","골리앗 크레인","입주기업 장면(늘푸른정보기술)","주 거더 · 고정 다리와 유연 다리 · 트롤리 둘 · 블록을 들어 옮김 · lo(훅 최저 높이, 기본 5)",Jv,[{label:"블록 인양",o:{}},{label:"크레인만",o:{load:!1}}],"폭 180m · 높이 90m · 최고 인양 높이 78m(대우조선해양 900톤급). 거더 단면 · 다리 형태는 가정값"),Hs("equip.weldRobot","장비","용접 로봇(이동식 6축)","입주기업 장면(늘푸른정보기술)","레일 대차 위 6축 팔 · 용접 토치와 아크 빛 · 불티 · 용접할 판",$v,null,"가정값: 팔 길이 약 1m · 레일 3m")];var{put:Ce,B:ot,C:Fn,S:xn,G:kt,seeded:fM,addTick:zn,tex:Kv,mat:Qv}=Si,Bt=Math.PI,wn=(n,t=1)=>new pe({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:Ee}),ye=(n,t,e,i,s,r,o,a="y",c=14)=>{let l=Ce(new Gt(n,n,t,c),e,i,s,r,o);return a==="x"&&(l.rotation.z=Bt/2),a==="z"&&(l.rotation.x=Bt/2),l};function On(n,t,e,i,s){let r=new S().subVectors(e,t),o=Ce(new Se(i,r.length(),i),s,0,0,0,n);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),o}function ls(n,t,e,i,s,r,o,a="#1f3f8f"){let c=Kv((h,d,u)=>{h.clearRect(0,0,d,u),h.fillStyle=a,h.font=`900 ${u*.72}px "Noto Sans KR",sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillText(t,d/2,u/2+3)},512,110),l=new Ct(new Re(e*512/110,e),new pe({map:c,transparent:!0,depthWrite:!1}));return l.position.set(i,s,r),l.rotation.y=o,n.add(l),l}var Yh=(n,t,e=.06,i=.02)=>zn(n,s=>{t.position.y=Math.sin(s*1.1)*e,t.rotation.z=Math.sin(s*.8)*i});function to(n,{L:t,W:e,T:i,D0:s,top:r,bottom:o,deckC:a="#8a9096",fs:c=.6,fine:l=.8,raise:h=0,rs:d=.8,rake:u=2,bw:f=!0,bwh:g=1,inn:_="#dfe3e8"}){let p=x=>{let y=e/2;if(x<.05)return y*(.88+.12*x/.05);if(x<=c)return y;let E=(x-c)/(1-c);return y*Math.pow(Math.max(0,1-E*E),l)},m=x=>s+(x>d?h:0)+.4*Math.pow(Math.max(0,(x-.6)/.4),2);return n.add(as({L:t,Bm:e,T:i,deck:m,hw:p,top:r,bottom:o,deckC:a,rake:u,extra:h?[d-1e-4,d]:[]})),f&&or(n,{L:t,hw:p,deck:m,s0:.004,s1:.99,h:g,out:r,inn:_,step:.03}),{hw:p,deck:m,Z:x=>-t/2+x*t}}function sp(n,t,e,i,s,r){for(let o of[1,-1]){let c=o*(e(.78)+.03),l=i(.78),h=t*.035,d=(u,f,g)=>{let _=new Ct(new Re(g,l*1.6),wn(f));_.position.set(o*(e(.78-u/t)+.04),l*.45,s(.78)-u),_.rotation.y=o*Bt/2,_.rotation.z=o*.5,n.add(_)};d(0,"#1f4fb0",h),d(h*.9,"#e2484d",h*.25),ls(n,"해양경찰",l*.32,o*(e(.55)+.05),l*.55,s(.55),o*Bt/2),r&&ls(n,r,l*.35,o*(e(.88)+.05),l*.62,s(.88),o*Bt/2,"#1d2230")}}function jv(n={}){let t=n.L||42.3,e=n.W||6.8,i=new k,s=kt(i),{hw:r,deck:o,Z:a}=to(s,{L:t,W:e,T:1.4,D0:2.2,top:"#f6f7f9",bottom:"#a3282d",fs:.5,fine:.7,rake:3,bwh:.8});sp(s,t,r,o,a,n.num||"1007");let c=a(.4),l=a(.68);ot(e-1.6,2.4,l-c,"#f6f7f9",0,2.2,(c+l)/2,s);let h=4.6;ot(e-2,2.2,6,"#f6f7f9",0,h,l-3,s);let d=ot(e-2.1,.9,.06,"#1d2a44",0,h+1.1,l+.02,s);d.rotation.x=-.25;for(let x of[1,-1])ot(.05,.8,5,"#1d2a44",x*((e-2)/2+.02),h+1.2,l-3,s);let u=l-3.5;Fn(.12,.15,4,"#f6f7f9",0,h+2.2,u,s,8),ot(2.4,.12,.12,"#f6f7f9",0,h+5.2,u,s);let f=kt(s,0,h+6.4,u);ot(1.8,.14,.26,"#2b3550",0,0,0,f);let g=xn(.13,wn("#ff3b3b"),-.6,h+5.45,u,s,8,6),_=xn(.13,wn("#3b7bff"),.6,h+5.45,u,s,8,6),p=kt(s,0,o(.86),a(.86));ye(.25,.5,"#5a6170",0,.25,0,p),ye(.05,1.3,"#3a4150",0,.7,.6,p,"z");let m=kt(s,0,2.2,a(.1));return ye(.32,5,"#26303f",-.75,.35,0,m,"z"),ye(.32,5,"#26303f",.75,.35,0,m,"z"),ot(1.3,.3,4.6,"#f6f7f9",0,.2,0,m),ye(.06,1.6,"#c9ced6",0,1.2,-1.6,m),zn(i,x=>{s.position.y=Math.sin(x*1.2)*.08,s.rotation.z=Math.sin(x*.9)*.015,f.rotation.y=x*2.5;let y=Math.sin(x*8)>0;g.visible=y,_.visible=!y}),i}function tE(n={}){let t=n.L||80,e=n.W||13,i=new k,s=kt(i),r=n.hull||"#2c3e8f",{deck:o,Z:a}=to(s,{L:t,W:e,T:4.5,D0:2.2,top:r,bottom:"#a3282d",deckC:"#7a4e3e",raise:2.2,rs:.88,rake:3.5,bwh:1,inn:r});for(let[u,f]of[[.22,.5],[.53,.84]]){let g=(a(u)+a(f))/2,_=(f-u)*t;ot(e*.7,1.2,_,"#3a4150",0,2.2,g,s),ot(e*.68,.5,_-.3,n.hatch||"#d9434b",0,3.4,g,s);for(let p=1;p<6;p++)ot(e*.68,.08,.2,"#a8343a",0,3.9,g-_/2+p*_/6,s)}let c=[],l=[];for(let[u,f]of[[.22,.5],[.53,.84]])l.push(kt(s,0,3.9,(a(u)+a(f))/2));for(let u of[.36,.69]){let f=a(u),g=kt(s,0,2.2,f+5);Fn(.35,.4,7,"#f2c94c",0,0,0,g,10),ot(.9,.5,.9,"#c9a64a",0,6.8,0,g);let _=kt(g,0,1.5,0);ot(.8,.6,.8,"#3a4150",0,-.3,0,_);let p=kt(_);ot(.35,.35,12,"#f2c94c",0,-.17,-6,p),p.rotation.x=.45,ot(.45,.4,.4,"#3a4150",0,-.2,-12,p);let m=Ce(new Gt(.04,.04,1,5),"#2b2f36",0,0,0,s),x=kt(s);ot(.45,.35,.3,"#f2c94c",0,0,0,x),Fn(.06,.06,.25,"#3a4150",0,-.25,0,x,6);let y={kp:g,sl:_,jb:p,hook:x,Lb:12,drop:2.5},E=new S(0,0,0),A=new S(1,1,1);y.update=()=>{p.updateMatrixWorld(!0);let w=s.worldToLocal(p.localToWorld(new S(0,0,-12)));x.position.set(w.x,w.y-y.drop-.35,w.z),m.position.set(w.x,w.y-y.drop/2,w.z),m.scale.set(1,y.drop,1)},y.aim=(w,C)=>{g.updateMatrixWorld(!0);let I=_.parent.worldToLocal(w.clone());_.rotation.y=Math.atan2(-I.x,-I.z);let M=Math.hypot(I.x,I.z);p.rotation.x=Math.acos(Math.min(.985,M/y.Lb)),p.updateMatrixWorld(!0);let T=p.localToWorld(new S(0,0,-12));return s.getWorldScale(A),y.drop=Math.max(.5,(T.y-C)/A.y-.6),y.update(),y.hook},y.update(),c.push(y)}i.userData.cranes=c,i.userData.hatchTops=l;let h=a(.02),d=a(.17);for(let u=0;u<3;u++)ot(e-2-u*.5,2.6,d-h-u*.8,"#f7f7f3",0,2.2+u*2.6,(h+d)/2-u*.3,s);if(ot(e-1,.8,.06,"#26375e",0,2.2+2*2.6+1.2,d-1.6+.03,s),ot(e,.2,4,"#e3e6ea",0,2.2+3*2.6,d-3,s),ot(2,3.6,2.4,"#f7f7f3",0,2.2+3*2.6,h+2.5,s),ot(2.05,.8,2.45,"#1d2230",0,2.2+3*2.6+3.6,h+2.5,s),Fn(.12,.15,5,"#f7f7f3",0,2.2+3*2.6,d-3,s,8),Fn(.1,.12,7,"#f7f7f3",0,o(.95),a(.95),s,8),n.name)for(let u of[1,-1])ls(s,n.name,1.4,u*(e/2+.05),1.2,a(.86),u*Bt/2,"#ffffff");return Yh(i,s,.1,.01)}function eE(n={}){let t=n.L||30,e=n.W||10,i=new k,s=kt(i),r=n.hull||"#2f6fb8",o=p=>{let m=e/2,x=Math.min(p,1-p);return x>.12?m:m*Math.sqrt(1-Math.pow(1-x/.12,2))*.5+m*.5};s.add(as({L:t,Bm:e,T:1.6,deck:()=>1.4,hw:o,top:r,bottom:"#26303f",deckC:"#9aa3ad",rake:.5}));let a=5.2;ot(e-1.2,a,t*.62,n.house||"#f4f6f9",0,1.4,-t*.06,s);let c=e/2-.4,l=new Pe;l.moveTo(c,0),l.absarc(0,0,c,0,Bt,!1),l.lineTo(c,0);let h=new Ke(l,{depth:t*.62,bevelEnabled:!1,curveSegments:16});h.translate(0,0,-t*.31);let d=Ce(h,n.roof||"#ef7a32",0,1.4+a,-t*.06,s);d.scale.y=.35;for(let p=0;p<3;p++)ye(.35,.6,"#c9ced6",0,1.4+a+c*.35+.2,-t*.06-t*.2+p*t*.2,s);for(let p=0;p<5;p++)ot(.06,1.2,1.6,"#26375e",e/2-.58,3.2,-t*.3+p*3.2,s);let u=kt(s,0,1.4,t*.36);ot(e-1.6,3,4,"#f4f6f9",0,0,0,u),ot(e-2,2.4,3.4,"#f4f6f9",0,3,-.2,u),ot(e-2.1,.8,.06,"#1d2a44",0,4.1,1.52,u),Fn(.1,.1,3,"#c9ced6",1.5,5.4,0,u,6),xn(.25,"#ffffff",1.5,8.5,0,u,8,6),ot(1.6,.1,.2,"#2b3550",-1.2,5.6,0,u);let f=kt(s,-e/2+1.2,1.4,t*.2);Fn(.3,.35,2,"#f2c04b",0,0,0,f,8);let g=kt(f,0,2,0);ot(.3,.3,6,"#f2c04b",0,0,3,g),g.rotation.x=-.5;let _=kt(s);for(let p=0;p<4;p++){let m=[];for(let x=0;x<=12;x++){let y=x/12;m.push(new S(e/2+y*22,Math.sin(y*Bt)*.2+(y>.05?-.1:1.6),-t*.25+p*4+y*(p-1.5)*10))}Ce(new Un(new Sn(m),30,.12,6),"#1d2230",0,0,0,_)}if(_.userData.fx=!0,_.visible=n.pipes!==!1,n.name)for(let p of[1,-1])ls(s,n.name,1,p*(e/2+.05),.7,0,p*Bt/2,"#ffffff");return Yh(i,s,.05,.006)}function nE(n={}){let t=new k,e=n.base||.5,i=kt(t,0,.45,0);ot(e+.3,.05,.05,"#c9ced6",0,0,0,i);for(let r of[-(e+.3)/2,(e+.3)/2])ot(.05,.4,.05,"#c9ced6",r,-.4,0,i);ot(e+.3,.05,.05,"#c9ced6",0,-.4,0,i);for(let r of[-e/2,e/2]){ye(.07,.3,"#2b3550",r,.1,0,i,"z");let o=Ce(new tn(.068,14,10,0,Bt*2,0,Bt/2),new Me({color:"#9fd8ff",transparent:!0,opacity:.55}),r,.1,.15,i);o.rotation.x=Bt/2}ye(.05,.18,"#3a4150",0,-.15,.02,i,"z");let s=xn(.04,wn("#fff6d8"),0,-.15,.12,i,8,6);if(Ce(new Un(new Sn([new S(0,.5,-.1),new S(.1,.9,-.3),new S(.3,1.6,-.4)]),12,.012,6),"#1d2230",0,0,0,t).userData.fx=!0,n.view!==!1)for(let r of[-e/2,e/2]){let o=new De(.9,2.4,16,1,!0);o.translate(0,-1.2,0),o.rotateX(-Bt/2);let a=new Ct(o,wn("#7fe3ff",.1));a.position.set(r,.55,.15),a.userData.fx=!0,t.add(a)}return zn(t,r=>{s.visible=Math.sin(r*2)>-.5})}function iE(n={}){let t=new k,e=n.h||3;ye(.07,e,"#c9ced6",0,e/2,0,t),ot(.5,.05,.5,"#9aa3ad",0,0,0,t),ot(.35,.45,.2,"#e9edf2",0,1.2,.12,t),ye(.03,.12,"#9aa3ad",0,e+.06,0,t);let i=kt(t,0,e+.12,0);i.rotation.x=-.5,ot(.8,.04,.55,"#1d3f8f",0,-.02,0,i),ot(.4,.06,.06,"#e9edf2",.2,e-.2,0,t);let s=kt(t,.4,e-.23,0);ye(.12,.1,"#f4f5f2",0,-.05,0,s);let r=kt(s,0,-.15,0);xn(.12,"#f4f5f2",0,0,0,r,14,10);let o=Ce(new tn(.1,14,10,0,Bt*2,Bt/2,Bt/2),new Me({color:"#1d2a44",transparent:!0,opacity:.75}),0,-.02,0,r);Ce(new Gt(.03,.03,.03,10),"#0b0f17",0,-.02,.1,r).rotation.x=Bt/2;let a=xn(.03,wn("#ff5a4a"),.06,.03,.1,r,6,4);return zn(t,c=>{s.rotation.y=Math.sin(c*.35)*1.6,r.rotation.x=.3+Math.sin(c*.5)*.2,a.visible=Math.sin(c*3)>0})}function sE(n={}){let t=new k,e=kt(t),i=n.color||"#f2c04b";Ce(new Gt(1.2,.9,.9,24),i,0,0,0,e),Ce(new fn(1.18,.08,6,24),"#2b2f36",0,.2,0,e).rotation.x=Bt/2,Ce(new Gt(.9,.6,.6,20),"#2b2f36",0,-.75,0,e);let s=kt(e,0,.45,0);for(let l=0;l<3;l++){let h=l*Bt*2/3;On(s,new S(Math.cos(h)*.7,0,Math.sin(h)*.7),new S(Math.cos(h)*.25,2.2,Math.sin(h)*.25),.07,i);let d=ot(.62,.7,.04,"#1d3f8f",0,0,0,s);d.position.set(Math.cos(h+Bt/3)*.5,.7,Math.sin(h+Bt/3)*.5),d.rotation.y=-(h+Bt/3)+Bt/2,d.rotation.x=-.2}let r=xn(.12,wn("#ffd36b"),0,2.45,0,s,10,8);Fn(.13,.13,.12,"#2b2f36",0,2.25,0,s,10);for(let l of[0,Bt/2])ot(.5,.08,.08,i,0,2.75,0,s).rotation.set(0,l,.78);Fn(.015,.015,.9,"#2b2b2b",.2,2.2,0,s,4);let o=kt(s,-.2,2.6,0);for(let l=0;l<3;l++){let h=Ce(new tn(.05,6,4,0,Bt*2,0,Bt/2),"#f4f5f2",Math.cos(l*2.1)*.14,0,Math.sin(l*2.1)*.14,o)}let a=[];for(let l=0;l<10;l++)a.push(new S(Math.sin(l*.5)*.3,-1.05-l*.5,l*.2));let c=Ce(new Un(new Sn(a),20,.03,5),"#5a6170",0,0,0,e);return c.userData.fx=!0,zn(t,l=>{e.position.y=Math.sin(l*1.2)*.08,e.rotation.z=Math.sin(l*.9)*.05,e.rotation.x=Math.sin(l*.7)*.04,r.visible=l%4<.5,o.rotation.y=l*4}),t}function rE(n={}){let t=new k,e=.6,i=.8,s=n.h||1.2,r="#1d2230";ot(e-.02,.08,i-.02,r,0,0,0,t),ot(e-.02,.04,i-.02,r,0,s-.04,0,t);for(let h of[-e/2+.02,e/2-.02])ot(.04,s,i,"#262c38",h,0,0,t);ot(e,s,.03,"#262c38",0,0,-i/2+.015,t);let o=[],a=.12;[[.09,"#cfd5de",4],[.09,"#cfd5de",4],[.045,"#2b3550",24],[.135,"#9aa3ad",6],[.09,"#cfd5de",4],[.045,"#2b3550",24]].forEach(([h,d,u])=>{ot(e-.08,h-.006,i-.12,d,0,a,0,t),ot(e-.1,h-.02,.01,"#1d2230",0,a+.007,i/2-.06,t);for(let f=0;f<Math.min(u,12);f++){let g=xn(.006,wn(f%3?"#43d17a":"#5fe0f5"),-e/2+.07+f*.035,a+h/2,i/2-.05,t,4,3);o.push(g)}a+=h});let l=ot(e-.02,s-.14,.02,new Me({color:"#9fb8d8",transparent:!0,opacity:.25}),0,.1,i/2+.01,t);return l.castShadow=!1,ot(.02,.3,.03,"#c9ced6",e/2-.06,s/2,i/2+.03,t),zn(t,h=>o.forEach((d,u)=>{d.visible=Math.sin(h*(4+u%5)+u)>-.2}))}function oE(n={}){let t=new k,e=n.color||"#ef7a32",i=kt(t);ot(.8,.28,1,"#f4f5f2",0,.12,0,i),ot(.82,.06,1.02,e,0,.38,0,i);for(let[a,c]of[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]])ye(.12,.08,"#26303f",a,.12,c,i,"x",16);ye(.07,.08,"#26303f",0,.48,.4,i);let s=ye(.06,.05,"#5fe0f5",0,.55,.4,i);Fn(.025,.025,.7,"#c9ced6",-.3,.44,.4,i,6),ot(.12,.08,.1,"#26303f",-.3,1.12,.4,i);let r=xn(.03,wn("#43d17a"),.3,.5,.45,i,6,4);ot(.7,.1,.55,"#3a4150",0,.44,-.15,i);let o=ot(.4,.3,.35,n.box||"#9b8ff5",0,.54,-.15,i);return zn(t,a=>{s.rotation.y=a*8,r.visible=Math.sin(a*3)>0,i.position.y=Math.abs(Math.sin(a*6))*.006})}function aE(n={}){let t=new k,e=kt(t),i="#d9312b",s="#1d1f24",r=n.kind!=="구형";if(ot(1.5,.08,2.2,i,0,.05,-.2,e),r){let p=new Pe;p.absarc(0,0,1.45,Bt*.08,Bt*.92,!0),p.absarc(0,0,1.05,Bt*.92,Bt*.08,!1);let m=new Ke(p,{depth:.38,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});m.rotateX(-Bt/2);let x=Ce(m,s,0,.02,-.25,e);x.rotation.y=Bt,x.scale.set(1,1,1.25)}else for(let p of[-.85,.85])Ce(new oi(.22,2.6,4,10),s,p,.2,0,e).rotation.x=Bt/2;let o=kt(e,0,.13,.45);ot(1.2,.5,.9,s,0,0,0,o);for(let p=0;p<5;p++)ot(.14,.12,.5,"#2b2f36",-.4+p*.2,.5,0,o);let a=kt(o,0,.5,-.75),c=new Pe;c.moveTo(-.4,0),c.lineTo(.4,0),c.lineTo(.4,.3),c.lineTo(-.2,.75),c.lineTo(-.4,.75),c.closePath();let l=new Ke(c,{depth:.9,bevelEnabled:!1});l.translate(0,0,-.45);let h=Ce(l,i,0,0,0,a);h.rotation.y=Bt/2;let d=Ce(new fn(.12,.035,6,14,Bt*1.3),i,0,1.1,-.55,o);d.rotation.y=Bt/2,Fn(.035,.035,.45,i,0,.55,-.55,o,6),Ce(new fn(.18,.025,6,14,Bt),s,0,.5,.3,o).rotation.y=Bt/2;let u=ye(.22,1.1,"#f2efe8",0,.2,1.15,e,"x",18),f=kt(o,0,.5,.4);ot(.16,.1,.1,"#26303f",0,.05,0,f);let g=ye(.06,.07,"#26303f",.3,.06,0,f);if(!r||n.bag){let p=Ce(new oi(.3,1.2,4,10),"#f2d23f",0,.1,-1.9,e);p.rotation.x=Bt/2,p.userData.fx=!1}let _=kt(t);_.userData.fx=!0;for(let p=0;p<6;p++){let m=xn(.2,wn("#ffffff",.5),p%2?.6:-.6,.02,1.3+p*.1,_,6,4);m.scale.y=.2}return zn(t,p=>{e.position.y=Math.sin(p*1.3)*.03,e.rotation.z=Math.sin(p*1.1)*.02,u.rotation.x=p*3,g.rotation.y=p*6}),t}function cE(n={}){let t=new k,e=Be({color:n.color||"#2c3e8f",hair:n.hair??le.hairDark,pants:n.pants,height:n.height,arms:!0});t.add(e);let[i,s]=e.userData.arms;s.rotation.z=1.1,s.rotation.x=-.3;let r=ye(.012,1,"#333333",0,-.95,0,s);if(i.rotation.x=-.5,n.screen!==!1){let o=kt(t,1.6,0,.6);o.rotation.y=-Bt/2+.5,ot(1.8,1.05,.05,"#1f2d4d",0,1,0,o),ot(1.7,.95,.02,wn("#5fe0f5",.9),0,1.05,.03,o),Fn(.04,.04,1,"#9aa3b0",0,0,-.05,o,6)}return zn(t,o=>{s.rotation.z=1+Math.sin(o*1.4)*.2,e.rotation.y=Math.sin(o*.4)*.25})}function lE(n={}){let t=n.len||1.4,e=new k,i=kt(e,0,t*.25,0),s=n.back||"#1d2f5a",r=[];for(let x=0;x<=24;x++){let y=x/24,E=.135*Math.pow(Math.sin(Math.min(1,y*1.15)*Bt*.5+(y>.87,0)),.7)*(y<.9?Math.pow(1-Math.max(0,y-.6)/.4,1.4):.12)+.004;r.push(new mt(E,y))}let o=new js(r,20);o.rotateX(-Bt/2),o.scale(t,t,t),o.translate(0,0,t*.55);let a=o.attributes.position,c=[],l=new jt(s),h=new jt("#d8dee6");for(let x=0;x<a.count;x++){a.setX(x,a.getX(x)*.78);let y=pd.smoothstep(a.getY(x),-.02*t,.03*t);c.push(...h.clone().lerp(l,y).toArray())}o.setAttribute("color",new $t(c,3)),o.computeVertexNormals();let d=new Ct(o,new Me({vertexColors:!0,side:Ee}));i.add(d);let u=(x,y)=>{let E=new Pe;E.moveTo(...x[0]),x.slice(1).forEach(w=>E.lineTo(...w));let A=new Ct(new Ps(E),Qv(y,{side:Ee}));return A.rotation.y=-Bt/2,A},f=kt(i,0,0,-t*.5),g=u([[0,0],[-.05,.17],[-.13,.2],[-.05,0],[-.13,-.2],[-.05,-.17]].map(([x,y])=>[x*t,y*t]),s);f.add(g);let _=u([[0,0],[-.08,.13],[-.1,.12],[-.06,0]].map(([x,y])=>[x*t,y*t]),"#c9a23a");_.position.set(0,.11*t,-t*.08),i.add(_);let p=u([[0,0],[-.08,-.12],[-.1,-.11],[-.06,0]].map(([x,y])=>[x*t,y*t]),"#c9a23a");p.position.set(0,-.1*t,-t*.08),i.add(p);let m=u([[0,0],[.02,.07],[-.12,.02],[-.12,0]].map(([x,y])=>[x*t,y*t]),s);m.position.set(0,.12*t,t*.12),i.add(m);for(let x of[1,-1]){let y=u([[0,0],[-.1,.02],[-.12,-.01]].map(([E,A])=>[E*t,A*t]),s);y.rotation.set(0,-Bt/2+x*.35,0),y.position.set(x*.09*t,-.01*t,t*.2),i.add(y)}for(let x=0;x<7;x++)for(let y of[1,-1])ot(.012*t,.02*t,.02*t,"#f2c230",0,y*(.055-x*.006)*t-.01*t,-t*(.2+x*.035),i);return zn(e,x=>{f.rotation.y=Math.sin(x*5)*.35,i.rotation.y=Math.sin(x*5)*.05}),e}function hE(n={}){let t=n.L||122.3,e=n.W||15,i=new k,s=kt(i),{hw:r,deck:o,Z:a}=to(s,{L:t,W:e,T:4.8,D0:6.5,top:"#f6f7f9",bottom:"#a3282d",fs:.45,fine:.65,rake:7,raise:1.5,rs:.7,bwh:1.1});sp(s,t,r,o,a,n.num||"3009");let c=kt(s,0,o(.82),a(.82));Ce(new Gt(1.1,1.4,1.4,10),"#c9ced6",0,.7,0,c),ye(.12,3.5,"#9aa3ad",0,1,2,c,"z");let l=a(.38),h=a(.68);ot(e-3,3,h-l,"#f6f7f9",0,6.5,(l+h)/2,s),ot(e-4,3,(h-l)*.7,"#f6f7f9",0,9.5,h-(h-l)*.35,s);let d=12.5;ot(e-4,3,9,"#f6f7f9",0,d,h-4.5,s);let u=ot(e-4.1,1.2,.08,"#1d2a44",0,d+1.4,h+.04,s);for(let E of[1,-1])ot(.08,1.1,8,"#1d2a44",E*((e-4)/2+.04),d+1.4,h-4.5,s),ot(2.2,.12,2,"#e3e6ea",E*(e/2-.5),d,h-2,s);let f=h-6,g=kt(s,0,d+3,f);On(g,new S(-1.5,0,1),new S(0,10,0),.35,"#f6f7f9"),On(g,new S(1.5,0,1),new S(0,10,0),.35,"#f6f7f9"),On(g,new S(0,0,-1.5),new S(0,10,0),.35,"#f6f7f9"),ot(4,.2,.2,"#f6f7f9",0,7,0,g);let _=kt(g,0,10.6,0);ot(3.5,.2,.4,"#2b3550",0,0,0,_),xn(.7,"#ffffff",0,12,0,g,12,8);let p=xn(.2,wn("#ff3b3b"),-1.6,7.3,0,g,8,6),m=xn(.2,wn("#3b7bff"),1.6,7.3,0,g,8,6);ot(3.5,5,4.5,"#f6f7f9",0,9.5,l+3.5,s),ot(3.55,1,4.55,"#1d2230",0,14.5,l+3.5,s);for(let E of[1,-1]){let A=kt(s,E*(e/2-1.2),8.5,l+9);ye(.4,6,"#ef7a32",-.4,.4,0,A,"z"),ye(.4,6,"#ef7a32",.4,.4,0,A,"z"),ot(.9,.3,5.6,"#f6f7f9",0,.4,0,A)}ot(e-4,5,14,"#f6f7f9",0,6.5,a(.27),s),ot(e-4.2,4.2,.1,"#c9ced6",0,6.5,a(.27)-7.05,s);let x=kt(s,0,o(.1)+.05,a(.1));ot(e-1,.1,22,"#5a6170",0,0,0,x);let y=new Ct(new qr(4,4.4,32),wn("#f2c04b"));return y.rotation.x=-Bt/2,y.position.y=.12,x.add(y),ls(x,"H",3,0,.13,0,0,"#ffffff").rotation.x=-Bt/2,zn(i,E=>{s.position.y=Math.sin(E*.6)*.15,s.rotation.z=Math.sin(E*.45)*.012,_.rotation.y=E*1.8;let A=Math.sin(E*6)>0;p.visible=A,m.visible=!A}),i}function fE(n={}){let t=n.L||15,e=n.W||4.24,i=new k,s=kt(i),{hw:r,deck:o,Z:a}=to(s,{L:t,W:e,T:.9,D0:1.3,top:n.hull||"#ff7a1a",bottom:"#2b3550",fs:.45,fine:.7,rake:1.2,bwh:.6});for(let d of[1,-1]){let u=[];for(let f=0;f<=20;f++){let g=.03+f/20*.9;u.push(new S(d*(r(g)+.1),1,a(g)))}Ce(new Un(new Sn(u),30,.14,6),"#26303f",0,0,0,s)}let c=a(.55);ot(e-1.2,1.9,4.5,"#f6f7f9",0,1.3,c,s),ot(e-1.3,.7,.06,"#1d2a44",0,2.3,c+2.26,s).rotation.x=-.3;for(let d of[1,-1])ot(.06,.6,3.6,"#1d2a44",d*((e-1.2)/2+.03),2.35,c,s);let l=kt(s,0,3.2,c-1.5);for(let d of[1,-1])On(l,new S(d*(e/2-.7),0,0),new S(d*(e/2-1.1),1.4,0),.12,"#f6f7f9");ot(e-2.1,.12,.12,"#f6f7f9",0,1.4,0,l);let h=xn(.12,wn("#3b7bff"),0,1.6,0,l,8,6);return ye(.15,.25,"#26303f",.6,1.6,.1,l,"z"),xn(.06,"#ffffff",-.7,1.7,0,l,6,4),Fn(.15,.18,.7,"#26303f",0,o(.08),a(.08),s,10),ot(.6,.9,.06,"#c9ced6",e/2-.2,.3,a(.2),s),ls(s,"해양경찰",.4,-(r(.5)+.05),.75,a(.5),-Bt/2,"#ffffff"),ls(s,"해양경찰",.4,r(.5)+.05,.75,a(.5),Bt/2,"#ffffff"),zn(i,d=>{s.position.y=Math.sin(d*1.3)*.06,s.rotation.z=Math.sin(d*1)*.03,h.visible=Math.sin(d*7)>0}),i}function uE(n={}){let t=n.L||68,e=n.W||12.4,i=new k,s=kt(i),r=n.band||"#1f4fb0",{hw:o,deck:a,Z:c}=to(s,{L:t,W:e,T:4,D0:3.6,top:"#f6f7f9",bottom:"#a3282d",fs:.5,fine:.75,rake:4,raise:2.4,rs:.78,bwh:1});for(let g of[1,-1]){let _=[];for(let p=0;p<=30;p++){let m=.02+p/30*.95;_.push(new S(g*(o(m)+.03),a(m)-1.3,c(m)))}Ce(new Un(new Sn(_),40,.45,4),r,0,0,0,s),ls(s,n.name||"무궁화 25",1.3,g*(o(.8)+.06),a(.8)-.1,c(.8),g*Bt/2,"#1d2a44"),ls(s,"해양수산부",1,g*(o(.45)+.06),1.8,c(.45),g*Bt/2,r)}let l=c(.45),h=c(.74);for(let g=0;g<3;g++)ot(e-2-g,2.6,h-l-g*2.5,"#f6f7f9",0,3.6+g*2.6,(l+h)/2+g*1.25,s);let d=3.6+3*2.6;ot(e-4,2.5,6,"#f6f7f9",0,d,h-3,s),ot(e-4.1,1,.06,"#1d2a44",0,d+1.2,h+.03,s);for(let g of[1,-1])ot(.06,.9,5,"#1d2a44",g*((e-4)/2+.03),d+1.2,h-3,s);ot(e-3,.5,6.6,r,0,d+2.5,h-3,s),Fn(.15,.2,6,"#f6f7f9",0,d+3,h-3.5,s,8),ot(3,.15,.15,"#f6f7f9",0,d+7,h-3.5,s);let u=kt(s,0,d+8.2,h-3.5);ot(2.6,.18,.3,"#2b3550",0,0,0,u),ot(2.2,4,3,"#f6f7f9",0,3.6+2.6,l+2,s),ot(2.25,.8,3.05,"#1d2230",0,3.6+6.6,l+2,s);let f=kt(s,e/2-1.5,3.6+2.6,c(.4));return ye(.35,5.5,"#ef7a32",-.4,.35,0,f,"z"),ye(.35,5.5,"#ef7a32",.4,.35,0,f,"z"),zn(i,g=>{s.position.y=Math.sin(g*.8)*.1,s.rotation.z=Math.sin(g*.6)*.015,u.rotation.y=g*2}),i}function dE(n={}){let t=n.L||80,e=n.W||24,i=new k,s=kt(i),{Z:r}=to(s,{L:t,W:e,T:3.5,D0:2.5,top:n.hull||"#3b4f9a",bottom:"#a3282d",deckC:"#6d7682",fs:.78,fine:1.1,rake:2,bwh:.8}),o=r(.92);ot(e-4,3,7,"#f6f7f9",0,2.5,o-3.5,s),ot(e-6,3,5,"#f6f7f9",0,5.5,o-2.5,s),ot(e-6.1,1,.06,"#1d2a44",0,6.6,o+.03,s),Fn(.15,.2,5,"#f6f7f9",0,8.5,o-3,s,8);for(let a=0;a<3;a++){let c=kt(s,-6+a*4,3.7,r(.42)),l=new Pe;l.moveTo(0,-1.6),l.quadraticCurveTo(1.2,-1.6,1.8,0),l.lineTo(.4,50),l.lineTo(-.1,50),l.quadraticCurveTo(-.6,0,0,-1.6);let h=new Ke(l,{depth:.5,bevelEnabled:!1});h.rotateX(-Bt/2),h.translate(0,0,25);let d=Ce(h,"#f4f5f2",0,0,0,c);d.rotation.y=Bt;for(let u of[-20,0,18])ot(1.6,1.2,.6,"#ef7a32",0,-1.2,u,c)}for(let[a,c]of[[7.5,26],[-7.5+0,0]])c&&(ye(3,c,"#f4f5f2",a,2.5+3.4,r(.32),s,"z",20),ye(3.05,.4,"#c9ced6",a,2.5+3.4,r(.32)-c/2,s,"z",20),ot(5,1,1,"#ef7a32",a,2.5,r(.32)-8,s),ot(5,1,1,"#ef7a32",a,2.5,r(.32)+8,s));return ye(2.6,22,"#f4f5f2",7.5,2.5+2.6,r(.12),s,"z",18),Yh(i,s,.1,.008)}function pE(n={}){let t=new k,e=kt(t,0,.6,0),i=Be({color:n.color||"#1d2230",pants:n.color||"#1d2230",swim:2,arms:!0});i.rotation.x=Bt/2.15,i.position.set(0,0,-.85),e.add(i);let s=i.userData.up,[r,o]=i.userData.arms;r.rotation.x=o.rotation.x=.2,ye(.11,.62,"#f2c04b",0,.45,-.2,s),xn(.06,"#9aa3ad",0,.78,-.2,s,6,4),ot(.42,.4,.18,n.bcd||"#2f6fb8",0,.28,.02,s),ot(.2,.08,.06,"#1d2a44",0,.82,.15,s);for(let c of i.userData.legs){let l=ot(.15,.03,.45,n.fin||"#f2c04b",0,-.55,.15,c)}let a=[];for(let c=0;c<5;c++){let l=xn(.05,wn("#ffffff",.7),0,0,0,t,8,6);l.userData.fx=!0,a.push(l)}return zn(t,c=>{e.position.y=.6+Math.sin(c*.8)*.05,i.userData.legs.forEach((l,h)=>{l.rotation.x=Math.sin(c*3+h*Bt)*.35}),a.forEach((l,h)=>{let d=(c*.7+h/5)%1;l.position.set(.05,.85+d*1.4,.2),l.material.opacity=.8*(1-d)})})}function mE(){let n=new k,t="#26303f",e=1.2,i=1.2,s=2.3;for(let[o,a]of[[-e/2,-i/2],[e/2,-i/2],[-e/2,i/2],[e/2,i/2]])ot(.07,s,.07,t,o,0,a,n);for(let o of[-i/2,i/2])ot(e,.07,.07,t,0,s-.07,o,n),ot(e,.06,.06,t,0,.05,o,n);for(let o of[-e/2,e/2])ot(.07,.07,i,t,o,s-.07,0,n);for(let o of[-e/2,e/2])ot(.05,.05,i,"#c9ced6",o,.75,0,n);let r=kt(n,0,1.4,-i/2+.1);ye(.015,2.2,"#c9ced6",0,0,0,r,"x");for(let o of[1,-1])ye(.22,.05,"#1d2230",o*.8,0,0,r,"x",20),ye(.17,.04,"#e2484d",o*.86,0,0,r,"x",20);return ot(.3,.45,1.2,"#1d2230",0,0,.1,n),ot(.32,.08,1.2,"#2c3e8f",0,.45,.1,n),n}function gE(n={}){let t=new k,e=n.h||60,i="#9aa3ad",s=7,r=1.6,o=12,a=[],c=d=>s+(r-s)*Math.min(1,d/(e*.85));for(let d=0;d<o;d++){let u=d*e*.85/o,f=(d+1)*e*.85/o,g=c(u),_=c(f);for(let[p,m]of[[1,1],[1,-1],[-1,-1],[-1,1]])On(t,new S(p*g,u,m*g),new S(p*_,f,m*_),.35,i);for(let p of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]]){let[m,x]=p;a.push(new S(m[0]*g,u,m[1]*g),new S(x[0]*_,f,x[1]*_),new S(x[0]*g,u,x[1]*g),new S(m[0]*_,f,m[1]*_))}}let l=e*.85;On(t,new S(-r,l,0),new S(0,e,0),.3,i),On(t,new S(r,l,0),new S(0,e,0),.3,i);let h=new is(new he().setFromPoints(a),new In({color:"#7f8a96"}));if(t.add(h),[[.55,9],[.68,8],[.8,7]].forEach(([d,u])=>{let f=e*d;On(t,new S(-u,f,0),new S(u,f,0),.5,i),On(t,new S(-u,f,0),new S(-c(f-3),f-3,0),.3,i),On(t,new S(u,f,0),new S(c(f-3),f-3,0),.3,i);for(let g of[1,-1]){let _=kt(t,g*(u-.3),f,0);for(let p=0;p<8;p++)Ce(new Gt(.22,.22,.06,10),"#6b8fb8",0,-.25-p*.3,0,_);Fn(.04,.04,2.6,"#5a6170",0,-2.6,0,_,5)}}),n.wires!==!1){let d=[];[[.55,9],[.68,8],[.8,7]].forEach(([f,g])=>{for(let _ of[1,-1])for(let p of[-1,1]){let m=e*f-2.7;for(let x=0;x<12;x++){let y=p*x*4,E=p*(x+1)*4;d.push(new S(_*(g-.3),m-Math.pow(x/12,2)*4,y),new S(_*(g-.3),m-Math.pow((x+1)/12,2)*4,E))}}});let u=new is(new he().setFromPoints(d),new In({color:"#1d2230"}));u.userData.fx=!0,t.add(u)}return t}function _E(n={}){let t=new k,e=n.color||"#f2c04b",i="#f4f5f2";ot(1.8,.5,1.8,"#5a6170",0,0,0,t),ye(.35,6,i,0,3.25,0,t),ye(.5,.4,"#5a6170",0,6.4,0,t);let s=kt(t,0,6.6,0),r=kt(s);r.rotation.x=.6,ye(.3,7,e,0,3.5,0,r);let o=kt(r,0,-.6,0);ot(1.2,1.2,1.4,"#3a4150",0,-1.2,0,o);let a=kt(r,0,7,0);xn(.45,"#5a6170",0,0,0,a,10,8);let c=kt(a);c.rotation.x=2,ye(.26,7,e,0,3.5,0,c);let l=kt(c,0,7,0);xn(.35,"#5a6170",0,0,0,l,10,8),ye(.24,.6,"#5a6170",0,.4,0,l),ot(.7,.35,.7,"#e2484d",0,.7,0,l);for(let[d,u]of[[s,r],[a,c]]);let h=Ce(new Un(new Sn([new S(.5,.5,0),new S(.5,4,0),new S(.5,6.6,0)]),8,.08,6),"#3a4150",0,0,0,t);return zn(t,d=>{s.rotation.y=Math.sin(d*.2)*.3,r.rotation.x=.6+Math.sin(d*.3)*.1,c.rotation.x=2-Math.sin(d*.3)*.15})}function yE(n={}){let t=new k,e=n.color||"#f2c04b",i=kt(t,0,.55,0);ot(.42,.2,1,e,0,-.1,0,i),ot(.36,.08,.9,"#26303f",0,.1,0,i);for(let o of[.52,-.52])ot(.3,.14,.06,"#26303f",0,-.06,o,i),ot(.2,.06,.02,wn("#5fe0f5"),0,-.03,o+(o>0?.035:-.035),i);ot(.12,.12,.16,"#26303f",0,.16,.3,i);let s=ye(.06,.06,"#5fe0f5",0,.26,.3,i),r=[];for(let[o,a,c]of[[-.24,.38,0],[.24,.38,Bt],[-.24,-.38,Bt],[.24,-.38,0]]){let l=kt(i,o,-.12,a);ot(.08,.3,.08,"#26303f",0,-.3,0,l);let h=kt(l,0,-.3,0);ot(.06,.3,.06,e,0,-.3,0,h),xn(.04,"#1d2230",0,-.3,0,h,6,4),r.push({hip:l,kn:h,ph:c})}return zn(t,o=>{r.forEach(a=>{let c=Math.sin(o*5+a.ph);a.hip.rotation.x=.5+c*.3,a.kn.rotation.x=-1+Math.max(0,c)*.4}),i.position.y=.52+Math.abs(Math.sin(o*5))*.015,s.rotation.y=o*6})}function xE(){let n=new k,t=kt(n),e=kt(t,0,0,2.6),i=new Pe;i.moveTo(-.55,-1.6),i.lineTo(.55,-1.6),i.quadraticCurveTo(.6,.6,0,1.7),i.quadraticCurveTo(-.6,.6,-.55,-1.6);let s=new Ke(i,{depth:.55,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});s.rotateX(-Bt/2),Ce(s,"#e2484d",0,-.25,0,e),ot(.42,.2,1.1,"#1d2230",0,.36,-.4,e),ot(.7,.05,.08,"#1d2230",0,.85,.5,e),Fn(.04,.04,.4,"#1d2230",0,.45,.5,e,6),ot(.5,.1,.3,"#f4f5f2",0,.3,.95,e);let r=Be({pose:"sit",color:"#2b3550",seat:.35,arms:!0});r.position.set(0,.2,-.5),r.userData.arms.forEach(h=>h.rotation.x=-1.1),e.add(r);let o=kt(t,0,.15,-3.2),a=Ce(new oi(.27,4.2,6,12),"#ffd23f",0,0,0,o);a.rotation.x=Bt/2;let c=Ce(new De(.27,.8,12),"#ffd23f",0,.25,2.6,o);c.rotation.x=-1.1;for(let h of[1,-1])Ce(new oi(.12,3.2,4,8),"#ffd23f",h*.38,-.1,0,o).rotation.x=Bt/2;["#2f9e9a","#ff7fa8","#2f6fb8","#ef7a32"].forEach((h,d)=>{let u=Be({pose:"sit",color:h,swim:1+d%2,seat:.25,arms:!0});u.position.set(0,.2,1.4-d*.95),u.userData.arms.forEach(f=>f.rotation.x=-.8),o.add(u),Fn(.025,.025,.25,"#1d2230",0,.25,1.7-d*.95,o,6)});let l=new ri(new he().setFromPoints([new S(0,.25,1),new S(0,.3,-.6)]),new In({color:"#ffffff"}));return t.add(l),zn(n,h=>{e.rotation.z=Math.sin(h*2)*.05,o.rotation.z=Math.sin(h*2+1)*.08,o.position.y=.15+Math.sin(h*2.4)*.05}),n}function vE(n={}){let t=new k,e=kt(t),i=4,s=.7,r=l=>s/2*Math.pow(Math.max(0,Math.sin(l*Bt)),.7);e.add(as({L:i,Bm:s,T:.18,deck:l=>.2+.06*Math.sin(l*Bt),hw:r,top:n.color||"#ef7a32",bottom:n.color||"#ef7a32",deckC:n.color||"#ef7a32",rake:.25,N:24}));let o=Ce(new fn(.26,.04,6,20),"#1d2230",0,.3,0,e);o.rotation.x=Bt/2,o.scale.y=1.6;let a=Be({pose:"sit",color:"#2f6fb8",seat:.05,arms:!0});a.position.y=.02,e.add(a),a.userData.arms.forEach(l=>{l.rotation.x=-1});let c=kt(e,0,.95,.38);ye(.015,2.2,"#2b3550",0,0,0,c,"x");for(let l of[1,-1]){let h=ot(.04,.4,.15,"#f2c04b",l*1.05,-.2,0,c);h.rotation.x=l*.6}return zn(t,l=>{c.rotation.z=Math.sin(l*2)*.45,c.rotation.y=Math.sin(l*2)*.2,e.position.y=Math.sin(l*1.4)*.03,e.rotation.z=Math.sin(l*2)*.04}),t}var Ze="(다시 만듦 2026-12-12) ",uM={"ship.patrolBoat":{make:jv,desc:Ze+"고속 선형 · 높은 조타실 · 레이더 마스트 · 경광등 · 선수 기관총 · 선미 고속단정 · 해경 도색",variants:[{label:"기본",o:{}}]},"ship.cargo":{make:tE,desc:Ze+"선수루 · 화물창 덮개 둘 · 데릭 크레인 둘 · 선미 거주구와 굴뚝",variants:[{label:"기본",o:{}}]},"ship.feed":{make:eE,desc:Ze+"둥근 끝 바지 · 사료 저장고 6개(지붕 안) · 관제실 · 크레인 · 가두리로 가는 사료관",variants:[{label:"사료관 포함",o:{}},{label:"바지선만",o:{pipes:!1}}],basis:"가정값: 30 × 10m. 해상 사료 바지선의 일반 구조(저장고 · 송풍기 · 관제실 · 사료관)를 따름. 아가비타 자료는 찾지 못함"},"equip.stereoCam":{make:nE,desc:Ze+"가로대 양 끝 하우징 둘(돔 창) · 가운데 조명 · 틀 · 케이블 · 보는 범위",variants:[{label:"기본",o:{}},{label:"보는 범위 끄기",o:{view:!1}}],basis:"가정값: 두 렌즈 간격 0.5m(수중 스테레오 측정 카메라의 일반 구조)"},"equip.ptz":{make:iE,desc:Ze+"기둥 · 함 · 태양광판 · 팔 끝에서 좌우로 도는 돔 카메라 · 적외선 등",variants:[{label:"기본",o:{}}],basis:"가정값: 기둥 3m · 돔 지름 0.24m"},"equip.controlBuoy":{make:sE,desc:Ze+"원반형 노란 부체 · 세 면 태양광판 탑 · 등명기 · 풍향풍속계 · 안테나 · X자 표지 · 계류 사슬",variants:[{label:"기본",o:{}}],basis:"가정값: 지름 2.4m · 탑 높이 2.9m(해양 관측 부이의 일반 구조)"},"equip.miniServer":{make:rE,desc:Ze+"24U 짧은 랙 · 유리문 · 서버 · 스위치 · 표시등",variants:[{label:"기본",o:{}}],basis:"가정값: 0.6 × 0.8 × 1.2m(19인치 24U 랙)"},"equip.collectorBot":{make:oE,desc:Ze+"바퀴 넷 이동 로봇 · 라이다 · 카메라 기둥 · 짐칸의 자료 상자",variants:[{label:"기본",o:{}}],basis:"가정값: 0.8 × 1.0m"},"equip.koai":{make:aE,desc:Ze+"빨간 몸체 · 고리 · 검은 전지함 · 앞 흰 롤러 · 검은 말굽형 부력 띠(신형) / 양옆 부력체와 노란 수거망(구형)",variants:[{label:"신형(말굽 띠)",o:{}},{label:"구형(수거망)",o:{kind:"구형"}}],basis:"길이 3.84m(코아이 제원). 모양은 코아이 One Ocean Week 2026 발표자료 사진"},"person.teacher":{make:cE,desc:Ze+"팔 있는 사람 · 지시봉을 든 팔 · 작은 발표 화면",variants:[{label:"화면 포함",o:{}},{label:"사람만",o:{screen:!1}}]},"nature.tuna":{make:lE,desc:Ze+"방추형 몸통 · 낫 모양 꼬리 · 낫 모양 등 · 뒷지느러미 · 노란 토막지느러미 · 꼬리 움직임",variants:[{label:"1.4m",o:{}},{label:"2m(큰 개체)",o:{len:2}}],basis:"길이 1.4m(양식 참다랑어 크기, 가정값). 모양은 참다랑어 일반 형태"},"ship.patrol":{make:hE,desc:Ze+"날카로운 함수 · 함포 · 높은 함교 · 레이더 마스트 · 굴뚝 · 고속단정 둘 · 격납고와 헬기갑판 · 해경 도색",variants:[{label:"기본",o:{}}]},"ship.rescue":{make:fE,desc:Ze+"주황 선체 · 흰 조타실 · 롤바(경광등 · 탐조등) · 방현재 · 견인 기둥 · 사다리",variants:[{label:"기본",o:{}}]},"ship.guidance":{make:uE,desc:Ze+"흰 선체 · 파란 띠 · 앞쪽 상부구조 · 마스트 · 고속단정 · 「무궁화」 글자",variants:[{label:"기본",o:{}}]},"ship.barge":{make:dE,desc:Ze+"앞쪽 선교 · 넓은 평갑판 · 날개 세 장과 받침대 · 타워 마디 둘",variants:[{label:"기본",o:{}}]},"ship.research":{make:n=>Wh({L:50,W:10,band:"#a77bc9",...n}),desc:Ze+"정밀 해양조사선 부품을 50 × 10m · 보라 띠로 씀",variants:[{label:"기본",o:{}}]},"ship.usv":{make:n=>Xh({L:8,W:2.6,hull:"#f2c04b",...n}),desc:Ze+"정밀 무인 조사선 부품을 노란 선체로 씀",variants:[{label:"기본",o:{}}]},"person.diver":{make:pE,desc:Ze+"팔 있는 사람 · 공기통 · 부력조끼 · 마스크 · 오리발 · 발차기 · 물방울",variants:[{label:"기본",o:{}}]},"office.weight":{make:mE,desc:Ze+"파워랙 · 안전봉 · 바벨과 원판 · 벤치",variants:[{label:"기본",o:{}}],basis:"가정값: 1.2 × 1.2 × 2.3m"},"fac.pylon":{make:gE,desc:Ze+"격자 철골 네 다리 · 팔 세 단 · 애자 · 전선",variants:[{label:"전선 포함",o:{}},{label:"탑만",o:{wires:!1}}]},"equip.loadingArm":{make:_E,desc:Ze+"기둥 · 안쪽 팔 · 균형추 · 바깥 팔 · 회전 관절 · 연결구",variants:[{label:"기본",o:{}}]},"equip.rov":{make:n=>qh(n),desc:Ze+"정밀 ROV 부품(소형 관측급)을 씀",variants:[{label:"기본",o:{}}],basis:"길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)"},"equip.patrolRobot":{make:yE,desc:Ze+"몸통 · 앞뒤 센서 · 엉덩이와 무릎이 있는 다리 넷 · 걸음",variants:[{label:"기본",o:{}}],basis:"가정값: 길이 1.1m · 높이 약 0.7m(산업용 네 다리 로봇 크기)"},"ship.banana":{make:xE,desc:Ze+"수상오토바이(좌석 · 손잡이 · 운전자) · 줄 · 노란 바나나 튜브 · 탑승자 넷",variants:[{label:"기본",o:{}}]},"ship.kayak":{make:vE,desc:Ze+"양 끝이 뾰족한 선체 · 조종석 · 실제 크기 사람 · 2.2m 양날 노",variants:[{label:"기본",o:{}}]}};var{put:$h,B:kn,C:gM,S:EE,G:bc,addTick:ME}=Si,Jh=Math.PI,Fs=(n,t,e)=>new S(n,t,e),bE="#2f5fb3",Zh="#f2c04b",cp="#2b3550",rp="#f4f6f9",op="#26375e",ap=n=>n*n*(3-2*n);function SE(n,t){let e=bc(n);for(let[i,s]of t)$h(new Gt(.025,.025,1,4),"#3a4150",i,0,s,e,!1).geometry.translate(0,-.5,0);return e}function TE(n,t,e,i=.9){kn(.5,.3,i,cp,t,0,e,n);for(let s of[-i/3,0,i/3]){let r=$h(new Gt(.11,.11,.52,10),"#1d2230",t,.12,e+s,n);r.rotation.z=Jh/2}}var wE=()=>new Se(2.05,.86,1.12);function lp(n={}){let t=new k,e=n.color||bE,i=8;for(let f of[-1.4,1.4])for(let g of[-1.5,2])kn(.34,i,.34,e,f,0,g,t),TE(t,f,g);for(let f of[-1.5,2])kn(3.14,.4,.4,e,0,3.2,f,t),kn(3.14,.5,.5,e,0,i-.1,f,t);for(let f of[-1.4,1.4])kn(.3,.34,3.5,e,f,3.25,.25,t),On(t,Fs(f,3.6,-1.5),Fs(f,i-.2,2),.2,e);for(let f of[-1.2,1.2])kn(.46,.5,11.4,e,f,i,-2.7,t);for(let f of[-8.1,2.8])kn(2.4,.2,.3,e,0,i+.15,f,t);let s=i+2.8,r=1.2;for(let f of[-1.2,1.2]){let g=Fs(f*.7,s,r);On(t,Fs(f,i+.4,-1.5),g,.26,e),On(t,Fs(f,i+.4,2),g,.26,e),On(t,g,Fs(f,i+.5,-8.2),.07,e),On(t,g,Fs(f,i+.5,-4.2),.07,e),On(t,g,Fs(f,i+.5,2.9),.07,e)}kn(2,.3,.3,e,0,s-.15,r,t),EE(.12,wn("#ff3b3b"),0,s+.3,r,t,6,4),kn(3,1,2.2,rp,0,i+.5,2.2,t),kn(3.02,.28,2.22,op,0,i+.95,2.2,t),kn(3.06,.08,2.26,e,0,i+1.5,2.2,t);let o=bc(t,0,0,-.5);kn(1.6,.5,1.2,Zh,0,i-.4,0,o),kn(1.62,.08,1.22,cp,0,i+.1,0,o);let a=bc(o,-.95,i-1.15,0);kn(.6,.6,.7,rp,0,0,0,a),kn(.62,.22,.72,op,0,.3,0,a);let c=bc(t);kn(2.1,.12,.5,Zh,0,0,0,c);for(let f of[-1,1])kn(.12,.14,1.14,Zh,f*.98,-.02,0,c);let l=$h(wE(),n.box||"#e2484d",0,0,0,t),h=SE(t,[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]]),d=i-.4,u=(f,g)=>{o.position.z=f,l.position.set(0,g,f),c.position.set(0,g+.43,f),h.position.set(0,d,f),h.scale.y=Math.max(.05,d-(g+.55))};return t.userData.crane={tr:o,sp:c,box:l,set:u},u(-.5,6.6),n.auto!==!1&&ME(t,x=>{let y=x%14/14,E=-.5,A=6.6,w=!0;y<.2?(A=6.6+(.93-6.6)*Math.sin(y/.2*Jh),w=y<.1):y<.45?(E=-.5+(-5.2- -.5)*ap((y-.2)/.25),w=!1):y<.65?(E=-5.2,A=6.6+(5.15-6.6)*Math.sin((y-.45)/.2*Jh),w=y>.55):y<.9&&(E=-5.2+(-.5- -5.2)*ap((y-.65)/.25)),u(E,A),l.visible=w}),t}var cn={from:"2026",to:"2027",oldC:["#d3c6f2","#d3c6f2","#ffae94","#ffae94"],newC:["#ffffff","#ffffff","#ffc83d","#ffc83d"],start:2.4,load:6,bye:[.1,3.6],hi:[4.4,1.5]},{B:Te,G:En,C:Uc}=Si,_i=Math.PI,Wn=(n,t,e)=>new S(n,t,e),cf=matchMedia("(prefers-reduced-motion:reduce)").matches,Kn=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),vn=(n,t,e)=>n+(t-n)*e,Mp=(n,t,e={})=>n.find(i=>i.id===t).make(e),Qn=document.getElementById("stage"),fs=new Ao({antialias:!0,powerPreference:"high-performance"});fs.setPixelRatio(Math.min(devicePixelRatio,2));fs.shadowMap.enabled=!0;fs.shadowMap.type=xh;Qn.appendChild(fs.domElement);var We=new Ka,Ve=new ni(50,1,1,1500),bp=new fc("#cfdcff","#4a6fae",1.2),Gs=new Fo("#ffe9cf",1),lf=new Fo("#ffb066",1);Gs.position.set(-26,34,46);Gs.castShadow=!0;Gs.shadow.mapSize.set(2048,2048);Gs.shadow.bias=-6e-4;Gs.shadow.normalBias=.03;Object.assign(Gs.shadow.camera,{left:-32,right:32,top:26,bottom:-14,near:10,far:130});lf.position.set(12,14,-90);We.add(bp,Gs,lf);var sf={s:{value:0},sun:{value:Wn(0,0,-1)}},Sp=new Ct(new tn(900,32,24),new Ui({side:Jn,depthWrite:!1,uniforms:sf,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float s;uniform vec3 sun;
 void main(){vec3 n=normalize(d);float h=max(n.y,0.);
 vec3 top=mix(vec3(.05,.08,.27),vec3(.10,.26,.62),s),mid=mix(vec3(.20,.17,.45),vec3(.80,.42,.56),s),low=mix(vec3(.72,.38,.42),vec3(1.,.74,.42),s);
 vec3 c=mix(low,mid,smoothstep(0.,.16,h));c=mix(c,top,smoothstep(.10,.46,h));
 float a=max(dot(n,normalize(sun)),0.);c+=vec3(1.,.55,.22)*pow(a,38.)*.55*s;c+=vec3(1.,.8,.5)*pow(a,260.)*.5*s;
 gl_FragColor=vec4(c,1.);}`}));Sp.renderOrder=-2;We.add(Sp);var Dc=new Ct(new ss(23,64),new pe({color:"#fff0b8"}));Dc.position.set(20,-30,-420);We.add(Dc);var Tp=new he,wp=[];for(let n=0;n<160;n++){let t=vn(-1.1,1.1,Math.random()),e=vn(.28,1.1,Math.random());wp.push(Math.sin(t)*Math.cos(e)*800,Math.sin(e)*800,-Math.cos(t)*Math.cos(e)*800)}Tp.setAttribute("position",new $t(wp,3));var Rp=new tc(Tp,new Po({color:"#fff",size:2.2,sizeAttenuation:!1,transparent:!0}));We.add(Rp);var hf=new Re(420,330,84,66);hf.rotateX(-_i/2);var Hc=new Ct(hf,new Yr({color:"#2f6db4",flatShading:!0,shininess:70,specular:"#ff9a5c"}));Hc.position.set(0,0,-55);Hc.receiveShadow=!0;We.add(Hc);var Oc=new Ct(new Re(2400,700),new pe({color:"#5277b8"}));Oc.rotation.x=-_i/2;Oc.position.set(0,-.6,-565);We.add(Oc);var Lc=hf.attributes.position,hp=Lc.array.slice();function RE(n){for(let t=0;t<Lc.count;t++){let e=hp[t*3],i=hp[t*3+2];Lc.array[t*3+1]=Math.sin(e*.21+n*1.1)*.22+Math.sin(i*.33-n*1.4+e*.08)*.24+Math.sin((e+i)*.61+n*1.9)*.1}Lc.needsUpdate=!0}var Ap=En(We);{let n=new Me({color:"#ffd9d2",flatShading:!0,emissive:"#7a4a6a",emissiveIntensity:.45});for(let[t,e,i,s]of[[-95,62,-300,1.5],[80,84,-330,1.9],[-30,104,-360,1.3],[170,52,-320,1.6],[-190,80,-330,1.9]]){let r=En(Ap,t,e,i,0,s);for(let[o,a,c]of[[-13,0,6],[-4,3,9],[7,1.5,7.5],[15,-.5,5]]){let l=new Ct(new rs(c,1),n);l.position.set(o,a,0),l.scale.y=.62,r.add(l)}}}var Fc=En(We);Te(150,2.6,15,"#c9d2de",0,-.9,-10.6,Fc);Te(150,.5,.5,"#f2c04b",0,1.45,-3.2,Fc);for(let n=-70;n<=70;n+=5)Te(.9,1.3,.5,"#2b3550",n,0,-2.95,Fc);for(let n of[-3.9,-9.4])Te(150,.08,.3,"#7b8798",0,1.7,n,Fc);{let n=(t,e,i,s)=>{let r=En(We,t,-1,e,0,i);for(let[o,a,c]of[[0,16,20],[17,10,15],[-18,8,14]]){let l=new Ct(new rs(1,2),new Me({color:s,flatShading:!0}));l.scale.set(c*1.15,a,c*.8),l.position.set(o,0,0),l.rotation.y=o,r.add(l)}};n(-95,-235,1.5,"#5a7fae"),n(120,-250,1.7,"#5f82b2"),n(-190,-250,1.8,"#6b86b8"),n(215,-240,1.6,"#6b86b8")}var ro=17,Yo=7,oo=2.45,qo=1.12,ff=-(ro-1)*oo/2,zc=3.5,Zo=1.18,zs=2.36,Cp=zc+Yo*qo,AE=(n,t,e=0,i=We)=>{let s=En(i),r=En(s);r.add(n),r.rotation.y=e,r.updateWorldMatrix(!0,!0);let o=new Mi().setFromObject(r),a=o.getSize(Wn()),c=t/Math.max(a.x,a.z);return r.scale.setScalar(c),r.position.y=-o.min.y*c,s};Te(46,2.9,7.4,"#e9eef4",0,zs-2.9,.2,We);Te(47.2,.34,.3,"#ffc83d",0,zs-.36,3.95,We);Te(47.1,.5,.2,"#12a89d",0,zs-1.3,3.95,We);for(let n=0;n<=Yo;n++)Te(ro*oo-4.2,.07,1.3,"#e8f0fa",0,zc+n*qo-qo/2-.035,Zo,We);for(let n=1;n<ro;n++)if(n%4<2)for(let t of[-.62,.62])Te(.12,Yo*qo+.9,.12,"#2f5fb3",ff+(n-.5)*oo,zs,Zo+t,We);var CE={0:["111","101","101","101","101","101","111"],1:["010","110","010","010","010","010","111"],2:["111","001","001","111","100","100","111"],3:["111","001","001","111","001","001","111"],4:["101","101","101","111","001","001","001"],5:["111","100","100","111","001","001","111"],6:["111","100","100","111","101","101","111"],7:["111","001","001","001","001","001","001"],8:["111","101","101","111","101","101","111"],9:["111","101","101","111","001","001","111"]},fp=(n,t,e,i)=>{let s=n-1,r=Math.floor(s/4);return s>=0&&s%4<3&&r<4&&CE[e[r]][6-t][s%4]==="1"?i[r]:null},uf=(()=>{let n=document.createElement("canvas");n.width=256,n.height=128;let t=n.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,256,128),t.fillStyle="#00000014",t.fillRect(0,0,256,6),t.fillRect(0,122,256,6),t.fillRect(0,0,5,128),t.fillRect(251,0,5,128),t.fillStyle="#00000015",t.fillRect(110,0,36,128),t.fillStyle="#00000040";for(let i=0;i<9;i++)t.fillRect(186+i*5.4,80,i%3?2:3.4,20);t.fillRect(186,104,40,4);let e=new Bi(n);return e.colorSpace=ke,e})(),Pp=new Me({map:uf}),Lp={value:.3};Pp.onBeforeCompile=n=>{n.uniforms.glow=Lp,n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform float glow;
void main() {`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*glow;")};var us=new Co(new Se(2.36,1.07,1.12),Pp,ro*Yo);us.castShadow=us.receiveShadow=!0;us.frustumCulled=!1;We.add(us);var Ip=[],up=new ze,dp=new jt;for(let n=0;n<ro;n++)for(let t=0;t<Yo;t++)Ip.push({c:n,r:t,a:fp(n,t,cn.from,cn.oldC),b:fp(n,t,cn.to,cn.newC),x:ff+n*oo,y:zc+t*qo});var PE=4,Up=4*oo,pp=Cp+1.1,LE=Array.from({length:PE},(n,t)=>{let e=En(We,0,0,Zo+1.25);Te(1.9,.5,.9,"#24324f",0,zs,0,e);for(let r of[-1,1])Te(.18,pp-zs,.26,"#ffffff",r*.84,zs,0,e);Te(1.9,.36,.44,"#8fa6d8",0,pp-.2,0,e);let i=En(e);Te(1.5,.16,.9,"#8fa6d8",0,-.62,0,i);let s=new Ct(us.geometry,new Me({map:uf,color:"#a9c4ee"}));return s.scale.set(.7,1,.7),i.add(s),{g:e,k:i,x0:ff+t*Up}});Te(ro*oo+1,.1,.26,"#8fa3b5",0,zs,Zo+1.25,We);function IE(n,t){let e=Math.min(1,Math.max(0,(n-cn.start)/(cn.load-cn.start))),i=Kn(e)*.5+e*.5,s=n-cn.load;Lp.value=vn(.62,.42,t)+(s>0?.08*Math.sin(n*2.4):0),LE.forEach((r,o)=>{r.g.position.x=r.x0+i*Up,r.k.position.y=vn(zc,Cp-.6,.5+.5*Math.sin(e>0&&e<1?(n-cn.start)*5+o*2:e>0?(cn.load-cn.start)*5+o*2:o*2))}),Ip.forEach((r,o)=>{let a=r.c%4/4,c=i>=a&&e>0,l=c?e<1?(i-a)*(cn.load-cn.start):9:-1,h=(c?r.b:r.a)?1:0,d=Zo;if(c&&l<.45&&(h*=.35+.65*Kn(l/.3),d+=.7*Math.sin(Math.min(1,l/.45)*_i)),s>0&&s<2.4){let u=1-Math.abs(s*16-r.c-r.r*.5)/2.2;u>0&&(d+=u*.6)}up.makeScale(h,h,h).setPosition(r.x,r.y,d),us.setMatrixAt(o,up),dp.set((c?r.b:r.a)||"#fff"),us.setColorAt(o,dp)}),us.instanceMatrix.needsUpdate=!0,us.instanceColor.needsUpdate=!0}var UE=.55,Ni=En(We,0,UE,0),df=En(Ni);{let n=(e,i,s,r,o=300)=>{let a=new Ct(new Re(o,i),new Me({color:s}));a.rotation.x=-_i/2,a.position.set(0,r,e),a.receiveShadow=!0,Ni.add(a)};n(63,118,"#b9c6da",0),n(8,4.6,"#a5dcd6",.03),n(21.5,10.4,"#46536f",.03),n(75.5,95,"#79b187",.03),n(33.4,4.2,"#e6d9c2",.06);for(let e=-117;e<120;e+=6)Te(3,.04,.28,"#ffffff",e,.04,21.5,Ni);for(let e of[16.6,26.4])Te(300,.04,.2,"#ffffff",0,.04,e,Ni);for(let e of[5.6,10.4])Te(300,.04,.22,"#ffc83d",0,.04,e,Ni);for(let e of[12.2,14.6])Te(300,.7,.22,"#ffc83d",0,.35,e,Ni);Te(300,.4,2.2,"#3f5077",0,.45,13.4,Ni);for(let e=-60;e<=60;e+=4)for(let i of[12.2,14.6])Te(.28,.6,.28,"#dca62c",e,0,i,Ni);let t=(e,i,s)=>{let r=En(df,e,0,i,0,s);Uc(.18,.24,1.4,"#8b5a3c",0,0,0,r,8);for(let[o,a]of[[2.1,1.25],[3.1,.95]]){let c=new Ct(new rs(a,1),new Me({color:o>3?"#6cb585":"#4f9d78",flatShading:!0}));c.position.y=o,c.castShadow=!0,r.add(c)}};for(let e of[-1,1])for(let i=0;i<8;i++)t(e*(10.5+i*5.4),29.6+i%2*7.4,1+i%3*.15)}var Dp=(n,t,e=1,i=0)=>{let s=new Ct(new Se(1.5*e,1.1*e,1.3*e),new Me({map:uf,color:t}));return s.position.y=i,s.castShadow=!0,n.add(s),s},DE=[0,1,2,3,4,5,6,7,8].map(n=>{let t=En(Ni);Te(2.3,.55,1.7,"#ffffff",0,.28,0,t),Te(2.36,.16,1.76,"#12a89d",0,.42,0,t);for(let e of[-.7,.7])for(let i of[-.7,.7])Uc(.27,.27,.2,"#24324f",e,.02,i,t,12);return Dp(t,["#ffd9a0","#c9b7ee","#ffffff"][n%3],1,1.42),t}),NE=[["#e2484d","#f4f8fa"],["#2f6fb8","#ffc83d"],["#2f9e9a","#f4f8fa"],["#ef7a32","#7fc4e8"],["#2f9e9a","#ffb58f"],["#e2484d","#dfe6f2"]].map(([n,t])=>AE(Mp(Fh,"vehicle.truck",{color:n,boxColor:t}),9.5,0,Ni)),HE=Array.from({length:22},(n,t)=>{let e=En(Ni);return Dp(e,["#ffb58f","#ffffff","#9fd0ee","#ffd977"][t%4],[1.1,.9,1.2][t%3],.85+[.6,.5,.66][t%3]),e}),OE=[0,1].map(n=>{let t=En(df);Te(1.7,1,1.1,"#ffffff",0,.35,0,t),Te(1.72,.2,1.12,["#ff6b4a","#12a89d"][n],0,1.15,0,t),Te(.06,.45,.8,"#24324f",.86,.65,0,t);for(let e of[-.2,.2])Te(.05,.16,.16,"#7dffea",.9,.82,e,t);for(let e of[-.55,0,.55])for(let i of[-.55,.55])Uc(.24,.24,.16,"#24324f",e,.1,i,t,12).rotation.x=_i/2;return Uc(.03,.03,1.1,"#8fa3b5",-.7,1.3,.4,t,6),Te(.4,.26,.04,"#ff6b4a",-.5,2.15,.4,t),t});for(let n of[-1,1]){let t=lp({auto:!1,color:"#34508f"});t.scale.setScalar(1.72),t.rotation.y=_i,t.position.set(n*17,1.6,-11.5),t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),We.add(t)}var Sc=(n,t)=>(n%t+t)%t-t/2,io=En(We,0,0,-34,0,1.7);io.add(Mp(Fh,"ship.container",{kind:"초대형"}));{let n=new Mi().setFromObject(io),t=n.getSize(Wn());io.scale.multiplyScalar(17/Math.max(t.x,t.z))}var Bn=En(We);Te(9,1,4.4,"#dfe5ec",0,-1,0,Bn);Te(9,.16,.3,"#f2c04b",0,0,-2,Bn);Te(8.4,5,3.8,"#8d9bb0",0,-6,0,Bn);var ps=Ad();ps.scale.setScalar(2.55);Bn.add(ps);Bn.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!1)});{let n=(t,e,i,s,r)=>{let o=En(Bn,t,0,e,.35*Math.sign(t),i);Te(1,.8,1,s,0,0,0,o),Te(1.02,.82,.18,r,0,0,0,o),Te(.18,.82,1.02,r,0,0,0,o);for(let a of[-1,1]){let c=new Ct(new fn(.15,.05,8,16),new Me({color:r}));c.position.set(a*.14,.93,0),c.rotation.y=.4*a,o.add(c)}};n(-2.6,.1,1.2,"#7f9be0","#ffffff"),n(2.6,.1,1.2,"#ffc83d","#ffffff")}var Bc=En(ps.userData.up),Wo=En(Bc),rf=["#ff5d73","#5cc8f0","#ffd034","#8fd66a"],Np=new Me({color:rf[0]}),Kh=new Me({color:"#ffffff"});{let n=(t,e,i,s,r)=>{let o=new Ct(new Se(t,e,i),s);return o.position.y=r,Wo.add(o),o};n(.4,.32,.36,Np,.16),n(.41,.33,.07,Kh,.165),n(.07,.33,.37,Kh,.165);for(let t of[-1,1]){let e=new Ct(new fn(.065,.022,8,16),Kh);e.position.set(t*.06,.385,0),e.rotation.y=.4*t,Wo.add(e)}}var Xo=En(Bc,0,0,0,0,.25);Xo.add(Oh("#ffffff"));var so=new Ct(new he,new pe({color:"#ff5a5a",transparent:!0,opacity:.45,side:Ee,depthWrite:!1}));so.geometry.setAttribute("position",new Ln(new Float32Array(9),3));so.frustumCulled=!1;Bc.add(so);var Qh=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.fillStyle="#19b36b",t.beginPath(),t.arc(64,64,58,0,7),t.fill(),t.strokeStyle="#fff",t.lineWidth=14,t.lineCap=t.lineJoin="round",t.beginPath(),t.moveTo(37,66),t.lineTo(57,86),t.lineTo(92,46),t.stroke();let e=new Bi(n);e.colorSpace=ke;let i=new Wr(new Qs({map:e,depthWrite:!1}));return Bc.add(i),i})();Bn.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!1)});var Hp=17,no=8.6,jh=4.6,eo=(n,t,e)=>new si().setFromEuler(new ns(n,t,e)),tf=new si,ar=Wn(),cr=Wn(),Vn=Wn(),Tc=Wn(),wc={scan:eo(0,0,0),palm:eo(-1.45,0,0),hold:eo(-1.2,0,0),v:eo(_i,0,-.12).multiply(eo(0,_i,0)),rest:eo(0,0,0)},mp=[Wn(-.7,-1,-.5),Wn(.7,-1,-.5)];function FE(n){let{up:t,head:e,eyes:i,reach:s,scanner:r,v:o,body:a}=ps.userData,c=n-(cn.load+.5),l=c<0?99:c%Hp,h=l<no?Math.min(1,l*3.2,(no-l)*2.2):0,d=l>.35&&l<2.7?Math.sin((l-.35)/2.35*_i):0,u=l>2.9&&l<no-.3?Math.min(1,(l-2.9)*3,(no-.3-l)*3):0,f=Kn(h),g=Kn(u),_=c<0?.99:n%jh/jh,p=_<.34&&f<.05,m=Math.sin(n*2)*.012;ar.set(-.4+Math.sin(n*2.6)*.02,.66+Math.sin(n*3.1)*.015,.62),cr.set(.56,.49+m,.63),ar.lerp(Tc.set(-.325,.44,.57),f),cr.lerp(Tc.set(.325,.44,.57),f),ar.lerp(Tc.set(-.76+Math.sin(n*5)*.015,1.32,.36),g),cr.lerp(Tc.set(.44,.48+Math.sin(n*3)*.02,.66),g),tf.copy(wc.scan).slerp(wc.hold,f).slerp(wc.v,g),s(0,ar,mp[0],tf),s(1,cr,mp[1],tf.copy(wc.palm)),r.scale.setScalar(Math.max(.001,1-f*1.4)),r.visible=f<.7,o.visible=g>.4,Vn.set(vn(cr.x,0,f*(1-g)),cr.y+.096,cr.z+.09);let x=f>.02?0:Kn((_-.5)/.34),y=f>.02?1:_>.86?Kn((_-.86)/.12):1;f<=.02&&_>.86?Wo.position.copy(Vn):Wo.position.set(Vn.x+x*1.1,Vn.y+x*x*2.6,Vn.z-x*.4),Wo.scale.setScalar(Math.max(.001,_>.86||f>.02?y*vn(1,1.08,f):1-.75*Kn((x-.55)/.45))),(_>.86||_<.05||f>.02)&&Np.color.set(f>.02?rf[0]:rf[Math.floor(n/jh+(_>.86?1:0))%4]);let E=f>.02?1:Kn((_-.28)/.2),A=f>.02?vn(1,1.12,Math.sin(n)*.5+.5):Vn.x+.75*(1-E)+x*1.1,w=f>.02?2.35+Math.sin(n*2)*.05:Vn.y+.53+(1-E)*1.7+x*x*2.6;if(Xo.position.set(A,w,Vn.z-(1-E)*.3-x*.4),Xo.scale.setScalar(f>.02?.3:Math.max(.001,.25*(_>.86||_<.2?0:1)*Math.min(1,E*4)*(1-Kn((x-.7)/.3)))),Xo.visible=f<=.02||!Je&&!1,so.visible=p&&Math.sin(n*22)>-.5,so.visible){let T=so.geometry.attributes.position,O=ar.y+.08;T.setXYZ(0,ar.x+.25,O,ar.z+.02),T.setXYZ(1,Vn.x-.2,Vn.y+.02,Vn.z+.12),T.setXYZ(2,Vn.x-.2,Vn.y+.32,Vn.z+.12),T.needsUpdate=!0}let C=_>.32&&_<.62&&f<.05?Math.min(1,(_-.32)*14):0;Qh.visible=C>0,Qh.position.set(Vn.x+.3,Vn.y+.42+C*.05,Vn.z+.2),Qh.scale.setScalar(.24*C);let I=f>.05?0:.24+.1*Math.sin(n*.8);e.rotation.y+=(I*(Math.sin(n*.7)>-.2?1:-.3)-e.rotation.y)*.08,e.rotation.x=f>.05?0:.05,e.rotation.z=g*(.1+Math.sin(n*2.4)*.04),t.rotation.x=d*.44,ps.userData.bend(t.rotation.x),t.rotation.y=(1-f)*Math.sin(n*1.1)*.04,a.position.y=g*Math.abs(Math.sin(n*3.4))*.05;let M=(n+2)%3.9;i.forEach(T=>T.scale.y=M<.13||t.rotation.x>.14?.12:1)}function zE(n){let t=Kn((n-cn.bye[0])/1.1),e=Kn((n-cn.bye[1])/1.2),i=Kn((n-cn.hi[0])/cn.hi[1]);gp.style.opacity=t*(1-e),gp.style.transform=`translateY(${(1-t)*26-e*36}px)`,_p.style.opacity=i,_p.style.transform=`translateY(${(1-i)*70}px) scale(${.78+.22*i})`}var Gc=900,ko=["#ff6b3d","#ffc83d","#ffffff","#53d6cf","#ff5d73","#8fe06a","#7fc4ff"].map(n=>new jt(n)),Nc=[],Rc=0,Bs=new Co(new Se(1.15,.5,.6),new pe,Gc);Bs.frustumCulled=!1;We.add(Bs);var hs=new _n;hs.scale.setScalar(0);hs.updateMatrix();for(let n=0;n<Gc;n++)Bs.setMatrixAt(n,hs.matrix),Bs.setColorAt(n,ko[0]),Nc.push(null);function pf(n,t=75,e=1){let i=ko[Math.floor(Math.random()*ko.length)],s=ko[Math.floor(Math.random()*ko.length)];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*2.39996,l=(r%3?10.5:6)*e;Nc[Rc]={p:n.clone(),v:Wn(Math.cos(c)*a*l,o*l+1.5,Math.sin(c)*a*l*.6),a:0,l:1.7+Math.random()*.7,s:e,q:c},Bs.setColorAt(Rc,r%3?i:s),Rc=(Rc+1)%Gc}Bs.instanceColor.needsUpdate=!0}function BE(n){for(let t=0;t<Gc;t++){let e=Nc[t];e&&(e.a+=n,e.a>e.l?(Nc[t]=null,hs.scale.setScalar(0)):(e.v.multiplyScalar(1-n*1.25),e.v.y-=n*3.4,e.p.addScaledVector(e.v,n),hs.position.copy(e.p),hs.rotation.set(e.q+e.a*3,e.q*2+e.a*2,0),hs.scale.setScalar(e.s*Math.min(1,(1-e.a/e.l)*1.8))),hs.updateMatrix(),Bs.setMatrixAt(t,hs.matrix))}Bs.instanceMatrix.needsUpdate=!0}function Op(n,t){let e=Vo*t;Ve.position.set(Math.sin(n)*e,Je?13:12.5,Math.cos(n)*e),Ve.lookAt(0,Je?9.4:vn(1,-.4,Math.min(1,Ve.aspect/.46))-((Qn.clientHeight||innerHeight)<720?1.6:0),0)}var Fp=document.querySelector(".sky"),zp=document.querySelector(".sign"),gp=document.querySelector(".old"),_p=document.querySelector(".new"),ds=document.getElementById("say"),Vo=95,Je=!1,Ac=0,kc=0;function Vc(){let n=Qn.clientWidth||innerWidth,t=Qn.clientHeight||innerHeight;fs.setSize(n,t,!1),Ve.aspect=n/t,Je=n/t>1,Ve.fov=Je?36:50;let e=Math.tan(Ve.fov*_i/360)*Ve.aspect;Vo=Math.max(21/e,Je?62:70)+4,Ve.updateProjectionMatrix(),ds.classList.toggle("side",Je),ds.style.left="",ds.style.top=Je?"":Fp.getBoundingClientRect().bottom+Math.min(18,t*.02)+"px",Op(0,1),Ve.updateMatrixWorld();let i=zp.getBoundingClientRect().top,s=i-t*(Je?.045:.04),r=Je?31:36,o=(f,g)=>(1-Wn(0,f,g).project(Ve).y)/2*t,a=o(2.2,2.4),c=r,l=0,h=1;for(;c>14;c-=1){let f=Vo-c,g=o(0,f);if(h=g-o(1,f),l=(g-s)/h,l>1.1)break}let d=Wn(1,l+4,Vo-c).project(Ve).x*n/2,u=c/r*(Je?.7*Math.min(1,Ve.aspect/1.7):1);Bn.scale.setScalar(u),ps.scale.setScalar(Je?2.55:Math.max(1.55,Math.min(3.3,(s-a)/h/3.95/u,(n/2-6)/d/2.72/u))),Bn.userData.at=[Je?-10.4*Math.min(1.25,Ve.aspect/1.6)*c/r:.35*u,l,Vo-c]}addEventListener("resize",Vc);Vc();document.fonts?.ready.then(Vc);var yp=Qn.clientWidth,xp=Qn.clientHeight;function GE(){let n=Qn.clientWidth,t=Qn.clientHeight;n&&t&&(n!==yp||t!==xp)&&(yp=n,xp=t,Vc())}var ki=null;Qn.addEventListener("pointerdown",n=>{ki={x:n.clientX,y:n.clientY,yaw:kc,m:!1},Qn.setPointerCapture(n.pointerId)});Qn.addEventListener("pointermove",n=>{if(!ki)return;let t=n.clientX-ki.x;Math.abs(t)>6&&(ki.m=!0),ki.m&&(kc=Math.max(-.5,Math.min(.5,ki.yaw-t/innerWidth*1.1)))});var Cc=new dc;Qn.addEventListener("pointerup",n=>{if(ki&&!ki.m){Cc.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},Ve);let t=Cc.ray.direction,e=(-24-Cc.ray.origin.z)/t.z,i=Cc.ray.origin.clone().addScaledVector(t,e);i.y=Math.max(i.y,17),pf(i,80)}ki=null,kc*=.999});Qn.addEventListener("pointercancel",()=>ki=null);document.getElementById("pop").onclick=()=>[-12,0,12].forEach((n,t)=>setTimeout(()=>pf(Wn(n,(Je?22:27)+t%2*4,-24),80,Je?.85:1.1),t*160));var of=0,ef=0,af=0,Ic=!1;function Bp(n=0){of=n,Ic=!1,af=0,document.body.classList.remove("done")}document.getElementById("again").onclick=()=>Bp(0);var kE=new uc;function nf(n){GE(),of+=n;let t=of,e=Kn((t-1)/(cn.load+1));if(sf.s.value=e,Dc.position.y=vn(-14,41,e),sf.sun.value.copy(Dc.position).sub(Ve.position),Rp.material.opacity=1-e*1.2,bp.intensity=vn(1,1.9,e),Gs.intensity=vn(.7,2.3,e),lf.intensity=vn(.4,2.6,e),Hc.material.color.setRGB(vn(.035,.07,e),vn(.1,.27,e),vn(.3,.6,e)),Oc.material.color.setRGB(vn(.07,.24,e),vn(.11,.36,e),vn(.32,.64,e)),RE(t),IE(t,e),FE(t),DE.forEach((f,g)=>f.position.set(Sc(t*1.1+g*10+3,90),0,8)),NE.forEach((f,g)=>{let _=g%2?-1:1;f.position.x=_*Sc(t*2.2+[24,30,54,60,84,0][g],90),f.position.z=_>0?24:19,f.rotation.y=_*_i/2}),HE.forEach((f,g)=>f.position.set(-Sc(t*.9+g*4.4,96.8),0,13.4)),OE.forEach((f,g)=>f.position.set(Sc(t*1+g*21+8,42),0,33.4)),df.visible=!Je,io.position.set(46-(t*.9+20)%110,0,-40),io.rotation.y=_i,Ap.position.x=t*.6%40,!Ic&&t>cn.load+.25&&(Ic=!0,document.body.classList.add("done"),ef=t),Ic&&t>ef&&!cf){let f=Je?26:34;pf(Wn(vn(-17,17,Math.random()),vn(24,f+6,Math.random()),-24),70,Je?.85:1.1),af++,ef=t+(af<7?.42:3.4)}BE(n),Ph(Xo,t,n),Ph(io,t,n),Ac+=(kc+Math.sin(t*.22)*.05-Ac)*Math.min(1,n*4);let i=.925+.075*Kn(t/4);Op(Ac,i);let[s,r,o]=Bn.userData.at,a=Ac*.93,c=Math.cos(a),l=Math.sin(a);Bn.position.set(s*c+o*l,r,o*c-s*l),Bn.rotation.y=a+(Je?.18:0);let h=t-cn.load-.5,d=h<0?99:h%Hp,u=Kn(d/1.1)*(1-Kn((d-no)/1.6));zE(t),ds.classList.toggle("on",d>.7&&d<no+.1),ps.rotation.x=Je?0:-.85*(1-u)*Math.atan2(Ve.position.y-r-1.7*Bn.scale.x*ps.scale.x,Math.hypot(Ve.position.x-Bn.position.x,Ve.position.z-Bn.position.z)),u>0&&WE(u,a,l,c,r)}var VE=()=>ds.offsetHeight*(Je?1:1.17),Pc=Wn(),vp=Wn(),Ep=Wn();function WE(n,t,e,i,s){let r=Qn.clientWidth,o=Qn.clientHeight,a=Bn.scale.x*ps.scale.x,c=3.42,l=Je?Fp.getBoundingClientRect().bottom+o*.07:ds.offsetTop+VE()+30,h=zp.getBoundingClientRect().top-4,d=Math.min((h-l)/(Je?3.15:3.55),r/3.1),u=d/a,f=o/(2*Math.tan(Ve.fov*_i/360)*u),g=l+(c-2.2)*d,_=s+2.2*a+(g-o/2)/u,p=Je?r*.2/u:0,m=Bn.position.x+i*p,x=Bn.position.z-e*p;Je&&(ds.style.left=r*.3+d*1.28+"px",ds.style.top=l+(c-2.3)*d-ds.offsetHeight*.58+"px"),Ve.getWorldDirection(Pc),Pc.multiplyScalar(f).add(Ve.position),vp.set(m,_,x),Ep.set(m+e*f,_,x+i*f),Ve.position.lerp(Ep,n),Pc.lerp(vp,n),Ve.lookAt(Pc)}Bp(cf?cn.load+3:0);cf?(nf(.001),nf(2.4),fs.render(We,Ve),addEventListener("resize",()=>fs.render(We,Ve)),document.getElementById("again").hidden=!0,Qn.style.pointerEvents="none"):fs.setAnimationLoop(()=>{nf(Math.min(kE.getDelta(),.05)),fs.render(We,Ve)});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
