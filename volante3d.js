(()=>{var sd=0,Ic=1,rd=2;var Lh=1,ad=2,oi=3,Kn=0,Wt=1,Jt=2,Jn=0,Es=1,Lc=2,Dc=3,Uc=4,Ol=5,Wi=100,od=101,ld=102,cd=103,hd=104,ud=200,zl=201,dd=202,fd=203,bo=204,yr=205,pd=206,md=207,gd=208,vd=209,xd=210,_d=211,yd=212,Md=213,bd=214,So=0,To=1,wo=2,Is=3,Ao=4,Eo=5,Co=6,Ro=7,Dh=0,Sd=1,Td=2,wi=0,wd=1,Ad=2,Ed=3,Cd=4,Rd=5,Pd=6,Id=7;var Uh=300,Ls=301,Ds=302,Po=303,Io=304,Aa=306,Lo=1e3,qi=1001,Do=1002,rn=1003,Ld=1004;var Or=1005;var pn=1006,Xa=1007;var Zn=1008;var di=1009,Nh=1010,Fh=1011,Mr=1012,Bl=1013,Yi=1014,ci=1015,Ri=1016,kl=1017,Vl=1018,Us=1020,Oh=35902,zh=1021,Bh=1022,Hn=1023,kh=1024,Vh=1025,Cs=1026,Ns=1027,Hh=1028,Hl=1029,Gh=1030,Gl=1031;var Wl=1033,ra=33776,aa=33777,oa=33778,la=33779,Uo=35840,No=35841,Fo=35842,Oo=35843,zo=36196,Bo=37492,ko=37496,Vo=37808,Ho=37809,Go=37810,Wo=37811,Xo=37812,$o=37813,qo=37814,Yo=37815,Zo=37816,Jo=37817,Ko=37818,Qo=37819,jo=37820,el=37821,ca=36492,tl=36494,nl=36495,Wh=36283,il=36284,sl=36285,rl=36286;var ha=2300,al=2301,$a=2302,Nc=2400,Fc=2401,Oc=2402;var Dd=3200,Ud=3201;var Xh=0,Nd=1,Vn="",wn="srgb",Pi="srgb-linear",Ea="linear",gt="srgb";var ds=7680;var zc=519,Fd=512,Od=513,zd=514,$h=515,Bd=516,kd=517,Vd=518,Hd=519,Bc=35044;var Ai="300 es",hi=2e3,ua=2001,Ei=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qa=Math.PI/180,ol=180/Math.PI;function wr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[t&255]+Ht[t>>8&255]+Ht[t>>16&255]+Ht[t>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[n&63|128]+Ht[n>>8&255]+"-"+Ht[n>>16&255]+Ht[n>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function Yt(t,e,n){return Math.max(e,Math.min(n,t))}function Gd(t,e){return(t%e+e)%e}function Ya(t,e,n){return(1-n)*t+n*e}function dr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function sn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var ot=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class t{constructor(e,n,i,s,r,a,o,l,h){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h)}set(e,n,i,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=n,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],g=i[8],v=s[0],m=s[3],f=s[6],C=s[1],b=s[4],y=s[7],I=s[2],L=s[5],R=s[8];return r[0]=a*v+o*C+l*I,r[3]=a*m+o*b+l*L,r[6]=a*f+o*y+l*R,r[1]=h*v+c*C+u*I,r[4]=h*m+c*b+u*L,r[7]=h*f+c*y+u*R,r[2]=d*v+p*C+g*I,r[5]=d*m+p*b+g*L,r[8]=d*f+p*y+g*R,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return n*a*c-n*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,d=o*l-c*r,p=h*r-a*l,g=n*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*h-c*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(c*n-s*l)*v,e[5]=(s*r-o*n)*v,e[6]=p*v,e[7]=(i*l-h*n)*v,e[8]=(a*n-i*r)*v,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Za.makeScale(e,n)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,n){return this.premultiply(Za.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Za=new qe;function qh(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function da(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Wd(){let t=da("canvas");return t.style.display="block",t}var kc={};function vr(t){t in kc||(kc[t]=!0,console.warn(t))}function Xd(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function $d(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qd(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var at={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===gt&&(t.r=ui(t.r),t.g=ui(t.g),t.b=ui(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===gt&&(t.r=Rs(t.r),t.g=Rs(t.g),t.b=Rs(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Vn?Ea:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function ui(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Rs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Vc=[.64,.33,.3,.6,.15,.06],Hc=[.2126,.7152,.0722],Gc=[.3127,.329],Wc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[Pi]:{primaries:Vc,whitePoint:Gc,transfer:Ea,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:Hc,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:Vc,whitePoint:Gc,transfer:gt,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:Hc,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});var fs,ll=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=da("canvas")),fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=da("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ui(n[i]/255)*255):n[i]=ui(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ja(s[a].image)):r.push(Ja(s[a]))}else r=Ja(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Ja(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ll.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,mn=class t extends Ei{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=qi,s=qi,r=pn,a=Zn,o=Hn,l=di,h=t.DEFAULT_ANISOTROPY,c=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=wr(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lo:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lo:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Uh;mn.DEFAULT_ANISOTROPY=1;var Tt=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let b=(h+1)/2,y=(p+1)/2,I=(f+1)/2,L=(c+d)/4,R=(u+v)/4,w=(g+m)/4;return b>y&&b>I?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=L/i,r=R/i):y>I?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=L/s,r=w/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=w/r),this.set(i,s,r,n),this}let C=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(C)<.001&&(C=1),this.x=(m-g)/C,this.y=(u-v)/C,this.z=(d-c)/C,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Ei{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Tt(0,0,e,n),this.scissorTest=!1,this.viewport=new Tt(0,0,e,n);let s={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new fa(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends cl{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},pa=class extends mn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends mn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[n+0]=l,e[n+1]=h,e[n+2]=c,e[n+3]=u;return}if(o===1){e[n+0]=d,e[n+1]=p,e[n+2]=g,e[n+3]=v;return}if(u!==v||l!==d||h!==p||c!==g){let m=1-o,f=l*d+h*p+c*g+u*v,C=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let I=Math.sqrt(b),L=Math.atan2(I,f*C);m=Math.sin(m*L)/I,o=Math.sin(o*L)/I}let y=o*C;if(l=l*m+d*y,h=h*m+p*y,c=c*m+g*y,u=u*m+v*y,m===1-o){let I=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=I,h*=I,c*=I,u*=I}}e[n]=l,e[n+1]=h,e[n+2]=c,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[n]=o*g+c*u+l*p-h*d,e[n+1]=l*g+c*d+h*u-o*p,e[n+2]=h*g+c*p+o*d-l*u,e[n+3]=c*g-o*u-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"YXZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"ZXY":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"ZYX":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"YZX":this._x=d*c*u+h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u-d*p*g;break;case"XZY":this._x=d*c*u-h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],h=n[2],c=n[6],u=n[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,h=n._z,c=n._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-n)*c)/h,d=Math.sin(n*c)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion($c.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),c=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ka.copy(this).projectOnVector(e),this.sub(Ka)}reflect(e){return this.sub(Ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new J,$c=new on,Zi=class{constructor(e=new J(1/0,1/0,1/0),n=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(zn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(zn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=zn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zr.copy(i.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),Br.subVectors(this.max,fr),ps.subVectors(e.a,fr),ms.subVectors(e.b,fr),gs.subVectors(e.c,fr),_i.subVectors(ms,ps),yi.subVectors(gs,ms),Oi.subVectors(ps,gs);let n=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-Oi.z,Oi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,Oi.z,0,-Oi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-Oi.y,Oi.x,0];return!Qa(n,ps,ms,gs,Br)||(n=[1,0,0,0,1,0,0,0,1],!Qa(n,ps,ms,gs,Br))?!1:(kr.crossVectors(_i,yi),n=[kr.x,kr.y,kr.z],Qa(n,ps,ms,gs,Br))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ni=[new J,new J,new J,new J,new J,new J,new J,new J],zn=new J,zr=new Zi,ps=new J,ms=new J,gs=new J,_i=new J,yi=new J,Oi=new J,fr=new J,Br=new J,kr=new J,zi=new J;function Qa(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){zi.fromArray(t,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=e.dot(zi),h=n.dot(zi),c=i.dot(zi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Jd=new Zi,pr=new J,ja=new J,Ji=class{constructor(e=new J,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Jd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let n=pr.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(ja)),this.expandByPoint(pr.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new J,eo=new J,Vr=new J,Mi=new J,to=new J,Hr=new J,no=new J,ma=class{constructor(e=new J,n=new J(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ii.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,n),ii.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){eo.copy(e).add(n).multiplyScalar(.5),Vr.copy(n).sub(e).normalize(),Mi.copy(this.origin).sub(eo);let r=e.distanceTo(n)*.5,a=-this.direction.dot(Vr),o=Mi.dot(this.direction),l=-Mi.dot(Vr),h=Mi.lengthSq(),c=Math.abs(1-a*a),u,d,p,g;if(c>0)if(u=a*l-o,d=a*o-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let v=1/c;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eo).addScaledVector(Vr,d),p}intersectSphere(e,n){ii.subVectors(e.center,this.origin);let i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,n,i,s,r){to.subVectors(n,e),Hr.subVectors(i,e),no.crossVectors(to,Hr);let a=this.direction.dot(no),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,e);let l=o*this.direction.dot(Hr.crossVectors(Mi,Hr));if(l<0)return null;let h=o*this.direction.dot(to.cross(Mi));if(h<0||l+h>a)return null;let c=-o*Mi.dot(no);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class t{constructor(e,n,i,s,r,a,o,l,h,c,u,d,p,g,v,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h,c,u,d,p,g,v,m)}set(e,n,i,s,r,a,o,l,h,c,u,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*c,p=a*u,g=o*c,v=o*u;n[0]=l*c,n[4]=-l*u,n[8]=h,n[1]=p+g*h,n[5]=d-v*h,n[9]=-o*l,n[2]=v-d*h,n[6]=g+p*h,n[10]=a*l}else if(e.order==="YXZ"){let d=l*c,p=l*u,g=h*c,v=h*u;n[0]=d+v*o,n[4]=g*o-p,n[8]=a*h,n[1]=a*u,n[5]=a*c,n[9]=-o,n[2]=p*o-g,n[6]=v+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*c,p=l*u,g=h*c,v=h*u;n[0]=d-v*o,n[4]=-a*u,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*c,n[9]=v-d*o,n[2]=-a*h,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*c,p=a*u,g=o*c,v=o*u;n[0]=l*c,n[4]=g*h-p,n[8]=d*h+v,n[1]=l*u,n[5]=v*h+d,n[9]=p*h-g,n[2]=-h,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*h,g=o*l,v=o*h;n[0]=l*c,n[4]=v-d*u,n[8]=g*u+p,n[1]=u,n[5]=a*c,n[9]=-o*c,n[2]=-h*c,n[6]=p*u+g,n[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*h,g=o*l,v=o*h;n[0]=l*c,n[4]=-u,n[8]=h*c,n[1]=d*u+v,n[5]=a*c,n[9]=p*u-g,n[2]=g*u-p,n[6]=o*c,n[10]=v*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Qd)}lookAt(e,n,i){let s=this.elements;return dn.subVectors(e,n),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),bi.crossVectors(i,dn),bi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),bi.crossVectors(i,dn)),bi.normalize(),Gr.crossVectors(dn,bi),s[0]=bi.x,s[4]=Gr.x,s[8]=dn.x,s[1]=bi.y,s[5]=Gr.y,s[9]=dn.y,s[2]=bi.z,s[6]=Gr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],C=i[3],b=i[7],y=i[11],I=i[15],L=s[0],R=s[4],w=s[8],_=s[12],x=s[1],M=s[5],O=s[9],T=s[13],N=s[2],P=s[6],E=s[10],z=s[14],U=s[3],$=s[7],K=s[11],ae=s[15];return r[0]=a*L+o*x+l*N+h*U,r[4]=a*R+o*M+l*P+h*$,r[8]=a*w+o*O+l*E+h*K,r[12]=a*_+o*T+l*z+h*ae,r[1]=c*L+u*x+d*N+p*U,r[5]=c*R+u*M+d*P+p*$,r[9]=c*w+u*O+d*E+p*K,r[13]=c*_+u*T+d*z+p*ae,r[2]=g*L+v*x+m*N+f*U,r[6]=g*R+v*M+m*P+f*$,r[10]=g*w+v*O+m*E+f*K,r[14]=g*_+v*T+m*z+f*ae,r[3]=C*L+b*x+y*N+I*U,r[7]=C*R+b*M+y*P+I*$,r[11]=C*w+b*O+y*E+I*K,r[15]=C*_+b*T+y*z+I*ae,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*h*u-r*o*d+i*h*d+s*o*p-i*l*p)+v*(+n*l*p-n*h*d+r*a*d-s*a*p+s*h*c-r*l*c)+m*(+n*h*u-n*o*p-r*a*u+i*a*p+r*o*c-i*h*c)+f*(-s*o*c-n*l*u+n*o*d+s*a*u-i*a*d+i*l*c)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],C=u*m*h-v*d*h+v*l*p-o*m*p-u*l*f+o*d*f,b=g*d*h-c*m*h-g*l*p+a*m*p+c*l*f-a*d*f,y=c*v*h-g*u*h+g*o*p-a*v*p-c*o*f+a*u*f,I=g*u*l-c*v*l-g*o*d+a*v*d+c*o*m-a*u*m,L=n*C+i*b+s*y+r*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/L;return e[0]=C*R,e[1]=(v*d*r-u*m*r-v*s*p+i*m*p+u*s*f-i*d*f)*R,e[2]=(o*m*r-v*l*r+v*s*h-i*m*h-o*s*f+i*l*f)*R,e[3]=(u*l*r-o*d*r-u*s*h+i*d*h+o*s*p-i*l*p)*R,e[4]=b*R,e[5]=(c*m*r-g*d*r+g*s*p-n*m*p-c*s*f+n*d*f)*R,e[6]=(g*l*r-a*m*r-g*s*h+n*m*h+a*s*f-n*l*f)*R,e[7]=(a*d*r-c*l*r+c*s*h-n*d*h-a*s*p+n*l*p)*R,e[8]=y*R,e[9]=(g*u*r-c*v*r-g*i*p+n*v*p+c*i*f-n*u*f)*R,e[10]=(a*v*r-g*o*r+g*i*h-n*v*h-a*i*f+n*o*f)*R,e[11]=(c*o*r-a*u*r-c*i*h+n*u*h+a*i*p-n*o*p)*R,e[12]=I*R,e[13]=(c*v*s-g*u*s+g*i*d-n*v*d-c*i*m+n*u*m)*R,e[14]=(g*o*s-a*v*s-g*i*l+n*v*l+a*i*m-n*o*m)*R,e[15]=(a*u*s-c*o*s+c*i*l-n*u*l-a*i*d+n*o*d)*R,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,h=r+r,c=a+a,u=o+o,d=r*h,p=r*c,g=r*u,v=a*c,m=a*u,f=o*u,C=l*h,b=l*c,y=l*u,I=i.x,L=i.y,R=i.z;return s[0]=(1-(v+f))*I,s[1]=(p+y)*I,s[2]=(g-b)*I,s[3]=0,s[4]=(p-y)*L,s[5]=(1-(d+f))*L,s[6]=(m+C)*L,s[7]=0,s[8]=(g+b)*R,s[9]=(m-C)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),a=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);let h=1/r,c=1/a,u=1/o;return Bn.elements[0]*=h,Bn.elements[1]*=h,Bn.elements[2]*=h,Bn.elements[4]*=c,Bn.elements[5]*=c,Bn.elements[6]*=c,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,n.setFromRotationMatrix(Bn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=hi){let l=this.elements,h=2*r/(n-e),c=2*r/(i-s),u=(n+e)/(n-e),d=(i+s)/(i-s),p,g;if(o===hi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ua)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=hi){let l=this.elements,h=1/(n-e),c=1/(i-s),u=1/(a-r),d=(n+e)*h,p=(i+s)*c,g,v;if(o===hi)g=(a+r)*u,v=-2*u;else if(o===ua)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},vs=new J,Bn=new Ct,Kd=new J(0,0,0),Qd=new J(1,1,1),bi=new J,Gr=new J,dn=new J,qc=new Ct,Yc=new on,Qn=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jd=0,Zc=new J,xs=new on,si=new Ct,Wr=new J,mr=new J,ef=new J,tf=new on,Jc=new J(1,0,0),Kc=new J(0,1,0),Qc=new J(0,0,1),jc={type:"added"},nf={type:"removed"},_s={type:"childadded",child:null},io={type:"childremoved",child:null},Gn=class t extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new J,n=new Qn,i=new on,s=new J(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new qe}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return xs.setFromAxisAngle(e,n),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,n){return xs.setFromAxisAngle(e,n),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,n){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Wr.copy(e):Wr.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(mr,Wr,this.up):si.lookAt(Wr,mr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(si),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(nf),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new J(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new J,ri=new J,so=new J,ai=new J,ys=new J,Ms=new J,eh=new J,ro=new J,ao=new J,oo=new J,lo=new Tt,co=new Tt,ho=new Tt,Xi=class t{constructor(e=new J,n=new J,i=new J){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),kn.subVectors(e,n),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){kn.subVectors(s,n),ri.subVectors(i,n),so.subVectors(e,n);let a=kn.dot(kn),o=kn.dot(ri),l=kn.dot(so),h=ri.dot(ri),c=ri.dot(so),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,g=(a*c-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return lo.setScalar(0),co.setScalar(0),ho.setScalar(0),lo.fromBufferAttribute(e,n),co.fromBufferAttribute(e,i),ho.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lo,r.x),a.addScaledVector(co,r.y),a.addScaledVector(ho,r.z),a}static isFrontFacing(e,n,i,s){return kn.subVectors(i,n),ri.subVectors(e,n),kn.cross(ri).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),kn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),Ms.subVectors(r,i),ro.subVectors(e,i);let l=ys.dot(ro),h=Ms.dot(ro);if(l<=0&&h<=0)return n.copy(i);ao.subVectors(e,s);let c=ys.dot(ao),u=Ms.dot(ao);if(c>=0&&u<=c)return n.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),n.copy(i).addScaledVector(ys,a);oo.subVectors(e,r);let p=ys.dot(oo),g=Ms.dot(oo);if(g>=0&&p<=g)return n.copy(r);let v=p*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),n.copy(i).addScaledVector(Ms,o);let m=c*g-p*u;if(m<=0&&u-c>=0&&p-g>=0)return eh.subVectors(r,s),o=(u-c)/(u-c+(p-g)),n.copy(s).addScaledVector(eh,o);let f=1/(m+v+d);return a=v*f,o=d*f,n.copy(i).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function uo(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var et=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=at.workingColorSpace){return this.r=e,this.g=n,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=at.workingColorSpace){if(e=Gd(e,1),n=Yt(n,0,1),i=Yt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=uo(a,r,e+1/3),this.g=uo(a,r,e),this.b=uo(a,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,n=wn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=wn){let i=Yh[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return at.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Yt(Gt.r*255,0,255))*65536+Math.round(Yt(Gt.g*255,0,255))*256+Math.round(Yt(Gt.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=at.workingColorSpace){at.fromWorkingColorSpace(Gt.copy(this),n);let i=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,n=at.workingColorSpace){return at.fromWorkingColorSpace(Gt.copy(this),n),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=wn){at.fromWorkingColorSpace(Gt.copy(this),e);let n=Gt.r,i=Gt.g,s=Gt.b;return e!==wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+n,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Si),e.getHSL(Xr);let i=Ya(Si.h,Xr.h,n),s=Ya(Si.s,Xr.s,n),r=Ya(Si.l,Xr.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new et;et.NAMES=Yh;var sf=0,Ki=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=wr(),this.name="",this.blending=Es,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=yr,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bo&&(i.blendSrc=this.blendSrc),this.blendDst!==yr&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fs=class extends Ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new J,$r=new ot,an=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Bc,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)$r.fromBufferAttribute(this,n),$r.applyMatrix3(e),this.setXY(n,$r.x,$r.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)At.fromBufferAttribute(this,n),At.applyMatrix3(e),this.setXYZ(n,At.x,At.y,At.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)At.fromBufferAttribute(this,n),At.applyMatrix4(e),this.setXYZ(n,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)At.fromBufferAttribute(this,n),At.applyNormalMatrix(e),this.setXYZ(n,At.x,At.y,At.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)At.fromBufferAttribute(this,n),At.transformDirection(e),this.setXYZ(n,At.x,At.y,At.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=dr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=sn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=dr(n,this.array)),n}setX(e,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=dr(n,this.array)),n}setY(e,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=dr(n,this.array)),n}setZ(e,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=dr(n,this.array)),n}setW(e,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bc&&(e.usage=this.usage),e}};var ga=class extends an{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var va=class extends an{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var zt=class extends an{constructor(e,n,i){super(new Float32Array(e),n,i)}},rf=0,Tn=new Ct,fo=new Gn,bs=new J,fn=new Zi,gr=new Zi,Nt=new J,Cn=class t extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?va:ga)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,n,i){return Tn.makeTranslation(e,n,i),this.applyMatrix4(Tn),this}scale(e,n,i){return Tn.makeScale(e,n,i),this.applyMatrix4(Tn),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{for(let i=0,s=n.count;i<s;i++){let r=e[i];n.setXYZ(i,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(fn.min,gr.min),fn.expandByPoint(Nt),Nt.addVectors(fn.max,gr.max),fn.expandByPoint(Nt)):(fn.expandByPoint(gr.min),fn.expandByPoint(gr.max))}fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Nt));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Nt.fromBufferAttribute(o,h),l&&(bs.fromBufferAttribute(e,h),Nt.add(bs)),s=Math.max(s,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new J,l[w]=new J;let h=new J,c=new J,u=new J,d=new ot,p=new ot,g=new ot,v=new J,m=new J;function f(w,_,x){h.fromBufferAttribute(i,w),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),c.sub(h),u.sub(h),p.sub(d),g.sub(d);let M=1/(p.x*g.y-g.x*p.y);isFinite(M)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(M),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(M),o[w].add(v),o[_].add(v),o[x].add(v),l[w].add(m),l[_].add(m),l[x].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let w=0,_=C.length;w<_;++w){let x=C[w],M=x.start,O=x.count;for(let T=M,N=M+O;T<N;T+=3)f(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let b=new J,y=new J,I=new J,L=new J;function R(w){I.fromBufferAttribute(s,w),L.copy(I);let _=o[w];b.copy(_),b.sub(I.multiplyScalar(I.dot(_))).normalize(),y.crossVectors(L,_);let M=y.dot(l[w])<0?-1:1;a.setXYZW(w,b.x,b.y,b.z,M)}for(let w=0,_=C.length;w<_;++w){let x=C[w],M=x.start,O=x.count;for(let T=M,N=M+O;T<N;T+=3)R(e.getX(T+0)),R(e.getX(T+1)),R(e.getX(T+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,h=new J,c=new J,u=new J;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,v),a.fromBufferAttribute(n,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Nt.fromBufferAttribute(e,n),Nt.normalize(),e.setXYZ(n,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let f=0;f<c;f++)d[g++]=h[p++]}return new an(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);n.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=e(d,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(n))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(n));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new Ct,Bi=new ma,qr=new Ji,nh=new J,Yr=new J,Zr=new J,Jr=new J,po=new J,Kr=new J,ih=new J,Qr=new J,Et=class extends Gn{constructor(e=new Cn,n=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(po.fromBufferAttribute(u,e),a?Kr.addScaledVector(po,c):Kr.addScaledVector(po.sub(n),c))}n.add(Kr)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(qr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(qr,nh)===null||Bi.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(th),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Bi)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],C=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=C,I=b;y<I;y+=3){let L=o.getX(y),R=o.getX(y+1),w=o.getX(y+2);s=jr(this,f,e,i,h,c,u,L,R,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let C=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=jr(this,a,e,i,h,c,u,C,b,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],C=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=C,I=b;y<I;y+=3){let L=y,R=y+1,w=y+2;s=jr(this,f,e,i,h,c,u,L,R,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let C=m,b=m+1,y=m+2;s=jr(this,a,e,i,h,c,u,C,b,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function af(t,e,n,i,s,r,a,o){let l;if(e.side===Wt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Kn,o),l===null)return null;Qr.copy(o),Qr.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(Qr);return h<n.near||h>n.far?null:{distance:h,point:Qr.clone(),object:t}}function jr(t,e,n,i,s,r,a,o,l,h){t.getVertexPosition(o,Yr),t.getVertexPosition(l,Zr),t.getVertexPosition(h,Jr);let c=af(t,e,n,i,Yr,Zr,Jr,ih);if(c){let u=new J;Xi.getBarycoord(ih,Yr,Zr,Jr,u),s&&(c.uv=Xi.getInterpolatedAttribute(s,o,l,h,u,new ot)),r&&(c.uv1=Xi.getInterpolatedAttribute(r,o,l,h,u,new ot)),a&&(c.normal=Xi.getInterpolatedAttribute(a,o,l,h,u,new J),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new J,materialIndex:0};Xi.getNormal(Yr,Zr,Jr,d.normal),c.face=d,c.barycoord=u}return c}var Sr=class t extends Cn{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,n,e,a,r,0),g("z","y","x",1,-1,i,n,-e,a,r,1),g("x","z","y",1,1,e,i,n,s,a,2),g("x","z","y",1,-1,e,i,-n,s,a,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(u,2));function g(v,m,f,C,b,y,I,L,R,w,_){let x=y/R,M=I/w,O=y/2,T=I/2,N=L/2,P=R+1,E=w+1,z=0,U=0,$=new J;for(let K=0;K<E;K++){let ae=K*M-T;for(let me=0;me<P;me++){let Q=me*x-O;$[v]=Q*C,$[m]=ae*b,$[f]=N,h.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[f]=L>0?1:-1,c.push($.x,$.y,$.z),u.push(me/R),u.push(1-K/w),z+=1}}for(let K=0;K<w;K++)for(let ae=0;ae<R;ae++){let me=d+ae+P*K,Q=d+ae+P*(K+1),F=d+(ae+1)+P*(K+1),W=d+(ae+1)+P*K;l.push(me,Q,W),l.push(Q,F,W),U+=6}o.addGroup(p,U,_),p+=U,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function qt(t){let e={};for(let n=0;n<t.length;n++){let i=Os(t[n]);for(let s in i)e[s]=i[s]}return e}function of(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Zh(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var lf={clone:Os,merge:qt},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},zs=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=hi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new J,sh=new ot,rh=new ot,Zt=class extends zs{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=ol*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,n){return this.getViewBounds(e,sh,rh),n.subVectors(rh,sh)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(qa*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ss=-90,Ts=1,ul=class extends Gn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Ss,Ts,e,n);s.layers=this.layers,this.add(s);let r=new Zt(Ss,Ts,e,n);r.layers=this.layers,this.add(r);let a=new Zt(Ss,Ts,e,n);a.layers=this.layers,this.add(a);let o=new Zt(Ss,Ts,e,n);o.layers=this.layers,this.add(o);let l=new Zt(Ss,Ts,e,n);l.layers=this.layers,this.add(l);let h=new Zt(Ss,Ts,e,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let h of n)this.remove(h);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of n)this.add(h),h.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(n,c),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xa=class extends mn{constructor(e,n,i,s,r,a,o,l,h,c){e=e!==void 0?e:[],n=n!==void 0?n:Ls,super(e,n,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dl=class extends En{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xa(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:pn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sr(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Jn});r.uniforms.tEquirect.value=n;let a=new Et(s,r),o=n.minFilter;return n.minFilter===Zn&&(n.minFilter=pn),new ul(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},mo=new J,uf=new J,df=new qe,li=class{constructor(e=new J(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=mo.subVectors(i,n).cross(uf.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(mo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||df.getNormalMatrix(e),s=this.coplanarPoint(mo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Ji,ea=new J,_a=class{constructor(e=new li,n=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=hi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],C=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-r,d-h,m-p,y-f).normalize(),i[1].setComponents(l+r,d+h,m+p,y+f).normalize(),i[2].setComponents(l+a,d+c,m+g,y+C).normalize(),i[3].setComponents(l-a,d-c,m-g,y-C).normalize(),i[4].setComponents(l-o,d-u,m-v,y-b).normalize(),n===hi)i[5].setComponents(l+o,d+u,m+v,y+b).normalize();else if(n===ua)i[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ki.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jh(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function ff(t){let e=new WeakMap;function n(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=t.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=t.SHORT;else if(h instanceof Uint32Array)p=t.UNSIGNED_INT;else if(h instanceof Int32Array)p=t.INT;else if(h instanceof Int8Array)p=t.BYTE;else if(h instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let c=l.array,u=l.updateRanges;if(t.bindBuffer(h,o),u.length===0)t.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];t.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Qi=class t extends Cn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,u=e/o,d=n/l,p=[],g=[],v=[],m=[];for(let f=0;f<c;f++){let C=f*d-a;for(let b=0;b<h;b++){let y=b*u-r;g.push(y,-C,0),v.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let C=0;C<o;C++){let b=C+h*f,y=C+h*(f+1),I=C+1+h*(f+1),L=C+1+h*f;p.push(b,y,L),p.push(y,I,L)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mf=`#ifdef USE_ALPHAHASH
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
#endif`,gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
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
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bf=`#ifdef USE_BATCHING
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
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Cf=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Of=`#define PI 3.141592653589793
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
} // validated`,zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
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
#endif`,dp=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mm=`#define DISTANCE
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
}`,bm=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Pm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,Om=`#define STANDARD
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
}`,zm=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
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
}`,Vm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Wm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:pf,alphahash_pars_fragment:mf,alphamap_fragment:gf,alphamap_pars_fragment:vf,alphatest_fragment:xf,alphatest_pars_fragment:_f,aomap_fragment:yf,aomap_pars_fragment:Mf,batching_pars_vertex:bf,batching_vertex:Sf,begin_vertex:Tf,beginnormal_vertex:wf,bsdfs:Af,iridescence_fragment:Ef,bumpmap_pars_fragment:Cf,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Pf,clipping_planes_pars_vertex:If,clipping_planes_vertex:Lf,color_fragment:Df,color_pars_fragment:Uf,color_pars_vertex:Nf,color_vertex:Ff,common:Of,cube_uv_reflection_fragment:zf,defaultnormal_vertex:Bf,displacementmap_pars_vertex:kf,displacementmap_vertex:Vf,emissivemap_fragment:Hf,emissivemap_pars_fragment:Gf,colorspace_fragment:Wf,colorspace_pars_fragment:Xf,envmap_fragment:$f,envmap_common_pars_fragment:qf,envmap_pars_fragment:Yf,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:ap,envmap_vertex:Jf,fog_vertex:Kf,fog_pars_vertex:Qf,fog_fragment:jf,fog_pars_fragment:ep,gradientmap_pars_fragment:tp,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:op,lights_toon_pars_fragment:lp,lights_phong_fragment:cp,lights_phong_pars_fragment:hp,lights_physical_fragment:up,lights_physical_pars_fragment:dp,lights_fragment_begin:fp,lights_fragment_maps:pp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:vp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:_p,map_fragment:yp,map_pars_fragment:Mp,map_particle_fragment:bp,map_particle_pars_fragment:Sp,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Ap,morphcolor_vertex:Ep,morphnormal_vertex:Cp,morphtarget_pars_vertex:Rp,morphtarget_vertex:Pp,normal_fragment_begin:Ip,normal_fragment_maps:Lp,normal_pars_fragment:Dp,normal_pars_vertex:Up,normal_vertex:Np,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:zp,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:kp,opaque_fragment:Vp,packing:Hp,premultiplied_alpha_fragment:Gp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:$p,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Jp,shadowmap_vertex:Kp,shadowmask_pars_fragment:Qp,skinbase_vertex:jp,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:hm,uv_vertex:um,worldpos_vertex:dm,background_vert:fm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:vm,cube_frag:xm,depth_vert:_m,depth_frag:ym,distanceRGBA_vert:Mm,distanceRGBA_frag:bm,equirect_vert:Sm,equirect_frag:Tm,linedashed_vert:wm,linedashed_frag:Am,meshbasic_vert:Em,meshbasic_frag:Cm,meshlambert_vert:Rm,meshlambert_frag:Pm,meshmatcap_vert:Im,meshmatcap_frag:Lm,meshnormal_vert:Dm,meshnormal_frag:Um,meshphong_vert:Nm,meshphong_frag:Fm,meshphysical_vert:Om,meshphysical_frag:zm,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:Vm,points_frag:Hm,shadow_vert:Gm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:$m},we={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Yn={basic:{uniforms:qt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:qt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:qt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:qt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:qt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:qt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:qt([we.points,we.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:qt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:qt([we.common,we.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:qt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:qt([we.sprite,we.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:qt([we.common,we.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:qt([we.lights,we.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Yn.physical={uniforms:qt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var ta={r:0,b:0,g:0},Vi=new Qn,qm=new Ct;function Ym(t,e,n,i,s,r,a){let o=new et(0),l=r===!0?0:1,h,c,u=null,d=0,p=null;function g(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?n:e).get(b)),b}function v(C){let b=!1,y=g(C);y===null?f(o,l):y&&y.isColor&&(f(y,1),b=!0);let I=t.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(C,b){let y=g(b);y&&(y.isCubeTexture||y.mapping===Aa)?(c===void 0&&(c=new Et(new Sr(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Os(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Vi.copy(b.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Vi)),c.material.toneMapped=at.getTransfer(y.colorSpace)!==gt,(u!==y||d!==y.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=t.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Et(new Qi(2,2),new gn({name:"BackgroundMaterial",uniforms:Os(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=at.getTransfer(y.colorSpace)!==gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==t.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=t.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null))}function f(C,b){C.getRGB(ta,Zh(t)),i.buffers.color.setClear(ta.r,ta.g,ta.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),l=b,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,f(o,l)},render:v,addToRenderList:m}}function Zm(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(x,M,O,T,N){let P=!1,E=u(T,O,M);r!==E&&(r=E,h(r.object)),P=p(x,T,O,N),P&&g(x,T,O,N),N!==null&&e.update(N,t.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,y(x,M,O,T),N!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return t.createVertexArray()}function h(x){return t.bindVertexArray(x)}function c(x){return t.deleteVertexArray(x)}function u(x,M,O){let T=O.wireframe===!0,N=i[x.id];N===void 0&&(N={},i[x.id]=N);let P=N[M.id];P===void 0&&(P={},N[M.id]=P);let E=P[T];return E===void 0&&(E=d(l()),P[T]=E),E}function d(x){let M=[],O=[],T=[];for(let N=0;N<n;N++)M[N]=0,O[N]=0,T[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:O,attributeDivisors:T,object:x,attributes:{},index:null}}function p(x,M,O,T){let N=r.attributes,P=M.attributes,E=0,z=O.getAttributes();for(let U in z)if(z[U].location>=0){let K=N[U],ae=P[U];if(ae===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor)),K===void 0||K.attribute!==ae||ae&&K.data!==ae.data)return!0;E++}return r.attributesNum!==E||r.index!==T}function g(x,M,O,T){let N={},P=M.attributes,E=0,z=O.getAttributes();for(let U in z)if(z[U].location>=0){let K=P[U];K===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(K=x.instanceColor));let ae={};ae.attribute=K,K&&K.data&&(ae.data=K.data),N[U]=ae,E++}r.attributes=N,r.attributesNum=E,r.index=T}function v(){let x=r.newAttributes;for(let M=0,O=x.length;M<O;M++)x[M]=0}function m(x){f(x,0)}function f(x,M){let O=r.newAttributes,T=r.enabledAttributes,N=r.attributeDivisors;O[x]=1,T[x]===0&&(t.enableVertexAttribArray(x),T[x]=1),N[x]!==M&&(t.vertexAttribDivisor(x,M),N[x]=M)}function C(){let x=r.newAttributes,M=r.enabledAttributes;for(let O=0,T=M.length;O<T;O++)M[O]!==x[O]&&(t.disableVertexAttribArray(O),M[O]=0)}function b(x,M,O,T,N,P,E){E===!0?t.vertexAttribIPointer(x,M,O,N,P):t.vertexAttribPointer(x,M,O,T,N,P)}function y(x,M,O,T){v();let N=T.attributes,P=O.getAttributes(),E=M.defaultAttributeValues;for(let z in P){let U=P[z];if(U.location>=0){let $=N[z];if($===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),$!==void 0){let K=$.normalized,ae=$.itemSize,me=e.get($);if(me===void 0)continue;let Q=me.buffer,F=me.type,W=me.bytesPerElement,re=F===t.INT||F===t.UNSIGNED_INT||$.gpuType===Bl;if($.isInterleavedBufferAttribute){let oe=$.data,ve=oe.stride,V=$.offset;if(oe.isInstancedInterleavedBuffer){for(let ee=0;ee<U.locationSize;ee++)f(U.location+ee,oe.meshPerAttribute);x.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ee=0;ee<U.locationSize;ee++)m(U.location+ee);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let ee=0;ee<U.locationSize;ee++)b(U.location+ee,ae/U.locationSize,F,K,ve*W,(V+ae/U.locationSize*ee)*W,re)}else{if($.isInstancedBufferAttribute){for(let oe=0;oe<U.locationSize;oe++)f(U.location+oe,$.meshPerAttribute);x.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let oe=0;oe<U.locationSize;oe++)m(U.location+oe);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let oe=0;oe<U.locationSize;oe++)b(U.location+oe,ae/U.locationSize,F,K,ae*W,ae/U.locationSize*oe*W,re)}}else if(E!==void 0){let K=E[z];if(K!==void 0)switch(K.length){case 2:t.vertexAttrib2fv(U.location,K);break;case 3:t.vertexAttrib3fv(U.location,K);break;case 4:t.vertexAttrib4fv(U.location,K);break;default:t.vertexAttrib1fv(U.location,K)}}}}C()}function I(){w();for(let x in i){let M=i[x];for(let O in M){let T=M[O];for(let N in T)c(T[N].object),delete T[N];delete M[O]}delete i[x]}}function L(x){if(i[x.id]===void 0)return;let M=i[x.id];for(let O in M){let T=M[O];for(let N in T)c(T[N].object),delete T[N];delete M[O]}delete i[x.id]}function R(x){for(let M in i){let O=i[M];if(O[x.id]===void 0)continue;let T=O[x.id];for(let N in T)c(T[N].object),delete T[N];delete O[x.id]}}function w(){_(),a=!0,r!==s&&(r=s,h(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:C}}function Jm(t,e,n){let i;function s(h){i=h}function r(h,c){t.drawArrays(i,h,c),n.update(c,i,1)}function a(h,c,u){u!==0&&(t.drawArraysInstanced(i,h,c,u),n.update(c,i,u))}function o(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let p=0;for(let g=0;g<u;g++)p+=c[g];n.update(p,i,1)}function l(h,c,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)a(h[g],c[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*d[v];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Km(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Hn&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let w=R===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==di&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ci&&!w)}function l(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),C=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,L=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:C,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:I,maxSamples:L}}function Qm(t){let e=this,n=null,i=0,s=!1,r=!1,a=new li,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=c(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=t.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let C=r?0:i,b=C*4,y=f.clippingState||null;l.value=y,y=c(g,d,b,p);for(let I=0;I!==b;++I)y[I]=n[I];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,C=d.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,y=p;b!==v;++b,y+=4)a.copy(u[b]).applyMatrix4(C,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function jm(t){let e=new WeakMap;function n(a,o){return o===Po?a.mapping=Ls:o===Io&&(a.mapping=Ds),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Po||o===Io)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new dl(l.height);return h.fromEquirectangularTexture(t,a),e.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var fl=class extends zs{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},As=4,ah=[.125,.215,.35,.446,.526,.582],$i=20,go=new fl,oh=new et,vo=null,xo=0,_o=0,yo=!1,Gi=(1+Math.sqrt(5))/2,ws=1/Gi,lh=[new J(-Gi,ws,0),new J(Gi,ws,0),new J(-ws,0,Gi),new J(ws,0,Gi),new J(0,Gi,-ws),new J(0,Gi,ws),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],Bs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100){vo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vo,xo,_o),this._renderer.xr.enabled=yo,e.scissorTest=!1,na(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ls||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Ri,format:Hn,colorSpace:Pi,depthBuffer:!1},s=ch(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e0(r)),this._blurMaterial=t0(r,e,n)}return s}_compileMaterial(e){let n=new Et(this._lodPlanes[0],e);this._renderer.compile(n,go)}_sceneToCubeUV(e,n,i,s){let o=new Zt(90,1,n,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(oh),c.toneMapping=wi,c.autoClear=!1;let p=new Fs({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new Et(new Sr,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(oh),v=!0);for(let f=0;f<6;f++){let C=f%3;C===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):C===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));let b=this._cubeSize;na(s,C*b,f>2?b:0,b,b),c.setRenderTarget(s),v&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,e.background=m}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===Ls||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;na(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,go)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lh[(s-r-1)%lh.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Et(this._lodPlanes[s],h),d=h.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$i-1),v=r/g,m=isFinite(r)?1+Math.floor(c*v):$i;m>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);let f=[],C=0;for(let R=0;R<$i;++R){let w=R/v,_=Math.exp(-w*w/2);f.push(_),R===0?C+=_:R<m&&(C+=2*_)}for(let R=0;R<f.length;R++)f[R]=f[R]/C;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;let y=this._sizeLods[s],I=3*y*(s>b-As?s-b+As:0),L=4*(this._cubeSize-y);na(n,I,L,3*y,2*y),l.setRenderTarget(n),l.render(u,go)}};function e0(t){let e=[],n=[],i=[],s=t,r=t-As+1+ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-As?l=ah[a-t+As-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,v=3,m=2,f=1,C=new Float32Array(v*g*p),b=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let L=0;L<p;L++){let R=L%3*2/3-1,w=L>2?0:-1,_=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];C.set(_,v*g*L),b.set(d,m*g*L);let x=[L,L,L,L,L,L];y.set(x,f*g*L)}let I=new Cn;I.setAttribute("position",new an(C,v)),I.setAttribute("uv",new an(b,m)),I.setAttribute("faceIndex",new an(y,f)),e.push(I),s>As&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function ch(t,e,n){let i=new En(t,e,n);return i.texture.mapping=Aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function na(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function t0(t,e,n){let i=new Float32Array($i),s=new J(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function hh(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function uh(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function n0(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Po||l===Io,c=l===Ls||l===Ds;if(h||c){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new Bs(t)),u=h?n.fromEquirectangular(o,u):n.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&s(p)?(n===null&&(n=new Bs(t)),u=h?n.fromEquirectangular(o):n.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function i0(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&vr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function s0(t,e,n,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],t.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)e.update(v[m],t.ARRAY_BUFFER)}}function h(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let C=p.array;v=p.version;for(let b=0,y=C.length;b<y;b+=3){let I=C[b+0],L=C[b+1],R=C[b+2];d.push(I,L,L,R,R,I)}}else if(g!==void 0){let C=g.array;v=g.version;for(let b=0,y=C.length/3-1;b<y;b+=3){let I=b+0,L=b+1,R=b+2;d.push(I,L,L,R,R,I)}}else return;let m=new(qh(d)?va:ga)(d,1);m.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function c(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function r0(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){t.drawElements(i,p,r,d*a),n.update(p,i,1)}function h(d,p,g){g!==0&&(t.drawElementsInstanced(i,p,r,d*a,g),n.update(p,i,g))}function c(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];n.update(m,i,1)}function u(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let f=0;for(let C=0;C<g;C++)f+=p[C]*v[C];n.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function a0(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function o0(t,e,n){let i=new WeakMap,s=new Tt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let _=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let L=new Float32Array(y*I*4*u),R=new pa(L,y,I,u);R.type=ci,R.needsUpdate=!0;let w=b*4;for(let x=0;x<u;x++){let M=m[x],O=f[x],T=C[x],N=y*I*4*x;for(let P=0;P<M.count;P++){let E=P*w;p===!0&&(s.fromBufferAttribute(M,P),L[N+E+0]=s.x,L[N+E+1]=s.y,L[N+E+2]=s.z,L[N+E+3]=0),g===!0&&(s.fromBufferAttribute(O,P),L[N+E+4]=s.x,L[N+E+5]=s.y,L[N+E+6]=s.z,L[N+E+7]=0),v===!0&&(s.fromBufferAttribute(T,P),L[N+E+8]=s.x,L[N+E+9]=s.y,L[N+E+10]=s.z,L[N+E+11]=T.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ot(y,I)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",h)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function l0(t,e,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,u=e.get(l,c);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:a}}var ya=class extends mn{constructor(e,n,i,s,r,a,o,l,h,c=Cs){if(c!==Cs&&c!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Cs&&(i=Yi),i===void 0&&c===Ns&&(i=Us),super(null,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Kh=new mn,dh=new ya(1,1),Qh=new pa,jh=new hl,eu=new xa,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),vh=new Float32Array(4);function Vs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Pt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function It(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ca(t,e){let n=ph[e];n===void 0&&(n=new Int32Array(e),ph[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function c0(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function h0(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Pt(n,e))return;t.uniform2fv(this.addr,e),It(n,e)}}function u0(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Pt(n,e))return;t.uniform3fv(this.addr,e),It(n,e)}}function d0(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Pt(n,e))return;t.uniform4fv(this.addr,e),It(n,e)}}function f0(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),It(n,e)}else{if(Pt(n,i))return;vh.set(i),t.uniformMatrix2fv(this.addr,!1,vh),It(n,i)}}function p0(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),It(n,e)}else{if(Pt(n,i))return;gh.set(i),t.uniformMatrix3fv(this.addr,!1,gh),It(n,i)}}function m0(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),It(n,e)}else{if(Pt(n,i))return;mh.set(i),t.uniformMatrix4fv(this.addr,!1,mh),It(n,i)}}function g0(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function v0(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Pt(n,e))return;t.uniform2iv(this.addr,e),It(n,e)}}function x0(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Pt(n,e))return;t.uniform3iv(this.addr,e),It(n,e)}}function _0(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Pt(n,e))return;t.uniform4iv(this.addr,e),It(n,e)}}function y0(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function M0(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Pt(n,e))return;t.uniform2uiv(this.addr,e),It(n,e)}}function b0(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Pt(n,e))return;t.uniform3uiv(this.addr,e),It(n,e)}}function S0(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Pt(n,e))return;t.uniform4uiv(this.addr,e),It(n,e)}}function T0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(dh.compareFunction=$h,r=dh):r=Kh,n.setTexture2D(e||r,s)}function w0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||jh,s)}function A0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||eu,s)}function E0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Qh,s)}function C0(t){switch(t){case 5126:return c0;case 35664:return h0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return v0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return y0;case 36294:return M0;case 36295:return b0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return E0}}function R0(t,e){t.uniform1fv(this.addr,e)}function P0(t,e){let n=Vs(e,this.size,2);t.uniform2fv(this.addr,n)}function I0(t,e){let n=Vs(e,this.size,3);t.uniform3fv(this.addr,n)}function L0(t,e){let n=Vs(e,this.size,4);t.uniform4fv(this.addr,n)}function D0(t,e){let n=Vs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function U0(t,e){let n=Vs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function N0(t,e){let n=Vs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function F0(t,e){t.uniform1iv(this.addr,e)}function O0(t,e){t.uniform2iv(this.addr,e)}function z0(t,e){t.uniform3iv(this.addr,e)}function B0(t,e){t.uniform4iv(this.addr,e)}function k0(t,e){t.uniform1uiv(this.addr,e)}function V0(t,e){t.uniform2uiv(this.addr,e)}function H0(t,e){t.uniform3uiv(this.addr,e)}function G0(t,e){t.uniform4uiv(this.addr,e)}function W0(t,e,n){let i=this.cache,s=e.length,r=Ca(n,s);Pt(i,r)||(t.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||Kh,r[a])}function X0(t,e,n){let i=this.cache,s=e.length,r=Ca(n,s);Pt(i,r)||(t.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||jh,r[a])}function $0(t,e,n){let i=this.cache,s=e.length,r=Ca(n,s);Pt(i,r)||(t.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||eu,r[a])}function q0(t,e,n){let i=this.cache,s=e.length,r=Ca(n,s);Pt(i,r)||(t.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Qh,r[a])}function Y0(t){switch(t){case 5126:return R0;case 35664:return P0;case 35665:return I0;case 35666:return L0;case 35674:return D0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return z0;case 35669:case 35673:return B0;case 5125:return k0;case 36294:return V0;case 36295:return H0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return q0}}var pl=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=C0(n.type)}},ml=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Y0(n.type)}},gl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Mo=/(\w+)(\])?(\[|\.)?/g;function xh(t,e){t.seq.push(e),t.map[e.id]=e}function Z0(t,e,n){let i=t.name,s=i.length;for(Mo.lastIndex=0;;){let r=Mo.exec(i),a=Mo.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){xh(n,h===void 0?new pl(o,t,e):new ml(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new gl(o),xh(n,u)),n=u}}}var Ps=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);Z0(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function _h(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var J0=37297,K0=0;function Q0(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var yh=new qe;function j0(t){at._getMatrix(yh,at.workingColorSpace,t);let e=`mat3( ${yh.elements.map(n=>n.toFixed(4))} )`;switch(at.getTransfer(t)){case Ea:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Mh(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+Q0(t.getShaderSource(e),a)}else return s}function eg(t,e){let n=j0(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function tg(t,e){let n;switch(e){case wd:n="Linear";break;case Ad:n="Reinhard";break;case Ed:n="Cineon";break;case Cd:n="ACESFilmic";break;case Pd:n="AgX";break;case Id:n="Neutral";break;case Rd:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ia=new J;function ng(){at.getLuminanceCoefficients(ia);let t=ia.x.toFixed(4),e=ia.y.toFixed(4),n=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function sg(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function rg(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function xr(t){return t!==""}function bh(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sh(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(t){return t.replace(ag,lg)}var og=new Map;function lg(t,e){let n=Ze[e];if(n===void 0){let i=og.get(e);if(i!==void 0)n=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vl(n)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(t){return t.replace(cg,hg)}function hg(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wh(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ug(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===ad?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function dg(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ls:case Ds:e="ENVMAP_TYPE_CUBE";break;case Aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fg(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function pg(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Sd:e="ENVMAP_BLENDING_MIX";break;case Td:e="ENVMAP_BLENDING_ADD";break}return e}function mg(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function gg(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=ug(n),h=dg(n),c=fg(n),u=pg(n),d=mg(n),p=ig(n),g=sg(r),v=s.createProgram(),m,f,C=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(xr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(xr).join(`
`),f.length>0&&(f+=`
`)):(m=[wh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),f=[wh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wi?"#define TONE_MAPPING":"",n.toneMapping!==wi?Ze.tonemapping_pars_fragment:"",n.toneMapping!==wi?tg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,eg("linearToOutputTexel",n.outputColorSpace),ng(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xr).join(`
`)),a=vl(a),a=bh(a,n),a=Sh(a,n),o=vl(o),o=bh(o,n),o=Sh(o,n),a=Th(a),o=Th(o),n.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",n.glslVersion===Ai?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ai?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=C+m+a,y=C+f+o,I=_h(s,s.VERTEX_SHADER,b),L=_h(s,s.FRAGMENT_SHADER,y);s.attachShader(v,I),s.attachShader(v,L),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(M){if(t.debug.checkShaderErrors){let O=s.getProgramInfoLog(v).trim(),T=s.getShaderInfoLog(I).trim(),N=s.getShaderInfoLog(L).trim(),P=!0,E=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(P=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,v,I,L);else{let z=Mh(s,I,"vertex"),U=Mh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+O+`
`+z+`
`+U)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(T===""||N==="")&&(E=!1);E&&(M.diagnostics={runnable:P,programLog:O,vertexShader:{log:T,prefix:m},fragmentShader:{log:N,prefix:f}})}s.deleteShader(I),s.deleteShader(L),w=new Ps(s,v),_=rg(s,v)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,J0)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=K0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=L,this}var vg=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new _l(e),n.set(e,i)),i}},_l=class{constructor(e){this.id=vg++,this.code=e,this.usedTimes=0}};function xg(t,e,n,i,s,r,a){let o=new br,l=new xl,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return h.add(_),_===0?"uv":`uv${_}`}function m(_,x,M,O,T){let N=O.fog,P=T.geometry,E=_.isMeshStandardMaterial?O.environment:null,z=(_.isMeshStandardMaterial?n:e).get(_.envMap||E),U=z&&z.mapping===Aa?z.image.height:null,$=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ae=K!==void 0?K.length:0,me=0;P.morphAttributes.position!==void 0&&(me=1),P.morphAttributes.normal!==void 0&&(me=2),P.morphAttributes.color!==void 0&&(me=3);let Q,F,W,re;if($){let ut=Yn[$];Q=ut.vertexShader,F=ut.fragmentShader}else Q=_.vertexShader,F=_.fragmentShader,l.update(_),W=l.getVertexShaderID(_),re=l.getFragmentShaderID(_);let oe=t.getRenderTarget(),ve=t.state.buffers.depth.getReversed(),V=T.isInstancedMesh===!0,ee=T.isBatchedMesh===!0,pe=!!_.map,xe=!!_.matcap,Te=!!z,k=!!_.aoMap,Qe=!!_.lightMap,Ne=!!_.bumpMap,Be=!!_.normalMap,Pe=!!_.displacementMap,lt=!!_.emissiveMap,se=!!_.metalnessMap,D=!!_.roughnessMap,S=_.anisotropy>0,q=_.clearcoat>0,ie=_.dispersion>0,de=_.iridescence>0,ne=_.sheen>0,Fe=_.transmission>0,be=S&&!!_.anisotropyMap,Re=q&&!!_.clearcoatMap,it=q&&!!_.clearcoatNormalMap,ge=q&&!!_.clearcoatRoughnessMap,Le=de&&!!_.iridescenceMap,Ve=de&&!!_.iridescenceThicknessMap,Ue=ne&&!!_.sheenColorMap,Ce=ne&&!!_.sheenRoughnessMap,tt=!!_.specularMap,Xe=!!_.specularColorMap,pt=!!_.specularIntensityMap,H=Fe&&!!_.transmissionMap,Se=Fe&&!!_.thicknessMap,te=!!_.gradientMap,ce=!!_.alphaMap,Ae=_.alphaTest>0,Ee=!!_.alphaHash,We=!!_.extensions,vt=wi;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(vt=t.toneMapping);let Rt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Q,fragmentShader:F,defines:_.defines,customVertexShaderID:W,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ee,batchingColor:ee&&T._colorsTexture!==null,instancing:V,instancingColor:V&&T.instanceColor!==null,instancingMorph:V&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Pi,alphaToCoverage:!!_.alphaToCoverage,map:pe,matcap:xe,envMap:Te,envMapMode:Te&&z.mapping,envMapCubeUVHeight:U,aoMap:k,lightMap:Qe,bumpMap:Ne,normalMap:Be,displacementMap:d&&Pe,emissiveMap:lt,normalMapObjectSpace:Be&&_.normalMapType===Nd,normalMapTangentSpace:Be&&_.normalMapType===Xh,metalnessMap:se,roughnessMap:D,anisotropy:S,anisotropyMap:be,clearcoat:q,clearcoatMap:Re,clearcoatNormalMap:it,clearcoatRoughnessMap:ge,dispersion:ie,iridescence:de,iridescenceMap:Le,iridescenceThicknessMap:Ve,sheen:ne,sheenColorMap:Ue,sheenRoughnessMap:Ce,specularMap:tt,specularColorMap:Xe,specularIntensityMap:pt,transmission:Fe,transmissionMap:H,thicknessMap:Se,gradientMap:te,opaque:_.transparent===!1&&_.blending===Es&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ae,alphaHash:Ee,combine:_.combine,mapUv:pe&&v(_.map.channel),aoMapUv:k&&v(_.aoMap.channel),lightMapUv:Qe&&v(_.lightMap.channel),bumpMapUv:Ne&&v(_.bumpMap.channel),normalMapUv:Be&&v(_.normalMap.channel),displacementMapUv:Pe&&v(_.displacementMap.channel),emissiveMapUv:lt&&v(_.emissiveMap.channel),metalnessMapUv:se&&v(_.metalnessMap.channel),roughnessMapUv:D&&v(_.roughnessMap.channel),anisotropyMapUv:be&&v(_.anisotropyMap.channel),clearcoatMapUv:Re&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:it&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&v(_.sheenRoughnessMap.channel),specularMapUv:tt&&v(_.specularMap.channel),specularColorMapUv:Xe&&v(_.specularColorMap.channel),specularIntensityMapUv:pt&&v(_.specularIntensityMap.channel),transmissionMapUv:H&&v(_.transmissionMap.channel),thicknessMapUv:Se&&v(_.thicknessMap.channel),alphaMapUv:ce&&v(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Be||S),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(pe||ce),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ve,skinning:T.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:me,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&M.length>0,shadowMapType:t.shadowMap.type,toneMapping:vt,decodeVideoTexture:pe&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===gt,decodeVideoTextureEmissive:lt&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===gt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Jt,flipSided:_.side===Wt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=h.has(1),Rt.vertexUv2s=h.has(2),Rt.vertexUv3s=h.has(3),h.clear(),Rt}function f(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let M in _.defines)x.push(M),x.push(_.defines[M]);return _.isRawShaderMaterial===!1&&(C(x,_),b(x,_),x.push(t.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function C(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function b(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let x=g[_.type],M;if(x){let O=Yn[x];M=lf.clone(O.uniforms)}else M=_.uniforms;return M}function I(_,x){let M;for(let O=0,T=c.length;O<T;O++){let N=c[O];if(N.cacheKey===x){M=N,++M.usedTimes;break}}return M===void 0&&(M=new gg(t,x,_,r),c.push(M)),M}function L(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),_.destroy()}}function R(_){l.remove(_)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:I,releaseProgram:L,releaseShaderCache:R,programs:c,dispose:w}}function _g(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function yg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ah(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Eh(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u,d,p,g,v,m){let f=t[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},t[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function o(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):n.push(f)}function l(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):n.unshift(f)}function h(u,d){n.length>1&&n.sort(u||yg),i.length>1&&i.sort(d||Ah),s.length>1&&s.sort(d||Ah)}function c(){for(let u=e,d=t.length;u<d;u++){let p=t[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Mg(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new Eh,t.set(i,[a])):s>=r.length?(a=new Eh,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function bg(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new J,color:new et};break;case"SpotLight":n={position:new J,direction:new J,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new et,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new et,groundColor:new et};break;case"RectAreaLight":n={color:new et,position:new J,halfWidth:new J,halfHeight:new J};break}return t[e.id]=n,n}}}function Sg(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Tg=0;function wg(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ag(t){let e=new bg,n=Sg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new J);let s=new J,r=new Ct,a=new Ct;function o(h){let c=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,C=0,b=0,y=0,I=0,L=0,R=0;h.sort(wg);for(let _=0,x=h.length;_<x;_++){let M=h[_],O=M.color,T=M.intensity,N=M.distance,P=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)c+=O.r*T,u+=O.g*T,d+=O.b*T;else if(M.isLightProbe){for(let E=0;E<9;E++)i.probe[E].addScaledVector(M.sh.coefficients[E],T);R++}else if(M.isDirectionalLight){let E=e.get(M);if(E.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let z=M.shadow,U=n.get(M);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=M.shadow.matrix,C++}i.directional[p]=E,p++}else if(M.isSpotLight){let E=e.get(M);E.position.setFromMatrixPosition(M.matrixWorld),E.color.copy(O).multiplyScalar(T),E.distance=N,E.coneCos=Math.cos(M.angle),E.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),E.decay=M.decay,i.spot[v]=E;let z=M.shadow;if(M.map&&(i.spotLightMap[I]=M.map,I++,z.updateMatrices(M),M.castShadow&&L++),i.spotLightMatrix[v]=z.matrix,M.castShadow){let U=n.get(M);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=P,y++}v++}else if(M.isRectAreaLight){let E=e.get(M);E.color.copy(O).multiplyScalar(T),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=E,m++}else if(M.isPointLight){let E=e.get(M);if(E.color.copy(M.color).multiplyScalar(M.intensity),E.distance=M.distance,E.decay=M.decay,M.castShadow){let z=M.shadow,U=n.get(M);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=P,i.pointShadowMatrix[g]=M.shadow.matrix,b++}i.point[g]=E,g++}else if(M.isHemisphereLight){let E=e.get(M);E.skyColor.copy(M.color).multiplyScalar(T),E.groundColor.copy(M.groundColor).multiplyScalar(T),i.hemi[f]=E,f++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let w=i.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==C||w.numPointShadows!==b||w.numSpotShadows!==y||w.numSpotMaps!==I||w.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+I-L,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,w.directionalLength=p,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=C,w.numPointShadows=b,w.numSpotShadows=y,w.numSpotMaps=I,w.numLightProbes=R,i.version=Tg++)}function l(h,c){let u=0,d=0,p=0,g=0,v=0,m=c.matrixWorldInverse;for(let f=0,C=h.length;f<C;f++){let b=h[f];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Ch(t){let e=new Ag(t),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function a(c){i.push(c)}function o(){e.setup(n)}function l(c){e.setupView(n,c)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Eg(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ch(t),e.set(s,[o])):r>=a.length?(o=new Ch(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var yl=class extends Ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Pg(t,e,n){let i=new _a,s=new ot,r=new ot,a=new Tt,o=new yl({depthPacking:Ud}),l=new Ml,h={},c=n.maxTextureSize,u={[Kn]:Wt,[Wt]:Kn,[Jt]:Jt},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Cg,fragmentShader:Rg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Cn;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let f=this.type;this.render=function(L,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let _=t.getRenderTarget(),x=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),O=t.state;O.setBlending(Jn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let T=f!==oi&&this.type===oi,N=f===oi&&this.type!==oi;for(let P=0,E=L.length;P<E;P++){let z=L[P],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();if(s.multiply($),r.copy(U.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/$.y),s.y=r.y*$.y,U.mapSize.y=r.y)),U.map===null||T===!0||N===!0){let ae=this.type!==oi?{minFilter:rn,magFilter:rn}:{};U.map!==null&&U.map.dispose(),U.map=new En(s.x,s.y,ae),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}t.setRenderTarget(U.map),t.clear();let K=U.getViewportCount();for(let ae=0;ae<K;ae++){let me=U.getViewport(ae);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),O.viewport(a),U.updateMatrices(z,ae),i=U.getFrustum(),y(R,w,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===oi&&C(U,w),U.needsUpdate=!1}f=this.type,m.needsUpdate=!1,t.setRenderTarget(_,x,M)};function C(L,R){let w=e.update(v);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new En(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,t.setRenderTarget(L.mapPass),t.clear(),t.renderBufferDirect(R,null,w,d,v,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,t.setRenderTarget(L.map),t.clear(),t.renderBufferDirect(R,null,w,p,v,null)}function b(L,R,w,_){let x=null,M=w.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(M!==void 0)x=M;else if(x=w.isPointLight===!0?l:o,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=x.uuid,T=R.uuid,N=h[O];N===void 0&&(N={},h[O]=N);let P=N[T];P===void 0&&(P=x.clone(),N[T]=P,R.addEventListener("dispose",I)),x=P}if(x.visible=R.visible,x.wireframe=R.wireframe,_===oi?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let O=t.properties.get(x);O.light=w}return x}function y(L,R,w,_,x){if(L.visible===!1)return;if(L.layers.test(R.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&x===oi)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,L.matrixWorld);let T=e.update(L),N=L.material;if(Array.isArray(N)){let P=T.groups;for(let E=0,z=P.length;E<z;E++){let U=P[E],$=N[U.materialIndex];if($&&$.visible){let K=b(L,$,_,x);L.onBeforeShadow(t,L,R,w,T,K,U),t.renderBufferDirect(w,null,T,K,L,U),L.onAfterShadow(t,L,R,w,T,K,U)}}}else if(N.visible){let P=b(L,N,_,x);L.onBeforeShadow(t,L,R,w,T,P,null),t.renderBufferDirect(w,null,T,P,L,null),L.onAfterShadow(t,L,R,w,T,P,null)}}let O=L.children;for(let T=0,N=O.length;T<N;T++)y(O[T],R,w,_,x)}function I(L){L.target.removeEventListener("dispose",I);for(let w in h){let _=h[w],x=L.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}var Ig={[So]:To,[wo]:Co,[Ao]:Ro,[Is]:Eo,[To]:So,[Co]:wo,[Ro]:Ao,[Eo]:Is};function Lg(t,e){function n(){let H=!1,Se=new Tt,te=null,ce=new Tt(0,0,0,0);return{setMask:function(Ae){te!==Ae&&!H&&(t.colorMask(Ae,Ae,Ae,Ae),te=Ae)},setLocked:function(Ae){H=Ae},setClear:function(Ae,Ee,We,vt,Rt){Rt===!0&&(Ae*=vt,Ee*=vt,We*=vt),Se.set(Ae,Ee,We,vt),ce.equals(Se)===!1&&(t.clearColor(Ae,Ee,We,vt),ce.copy(Se))},reset:function(){H=!1,te=null,ce.set(-1,0,0,0)}}}function i(){let H=!1,Se=!1,te=null,ce=null,Ae=null;return{setReversed:function(Ee){if(Se!==Ee){let We=e.get("EXT_clip_control");Se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let vt=Ae;Ae=null,this.setClear(vt)}Se=Ee},getReversed:function(){return Se},setTest:function(Ee){Ee?oe(t.DEPTH_TEST):ve(t.DEPTH_TEST)},setMask:function(Ee){te!==Ee&&!H&&(t.depthMask(Ee),te=Ee)},setFunc:function(Ee){if(Se&&(Ee=Ig[Ee]),ce!==Ee){switch(Ee){case So:t.depthFunc(t.NEVER);break;case To:t.depthFunc(t.ALWAYS);break;case wo:t.depthFunc(t.LESS);break;case Is:t.depthFunc(t.LEQUAL);break;case Ao:t.depthFunc(t.EQUAL);break;case Eo:t.depthFunc(t.GEQUAL);break;case Co:t.depthFunc(t.GREATER);break;case Ro:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ce=Ee}},setLocked:function(Ee){H=Ee},setClear:function(Ee){Ae!==Ee&&(Se&&(Ee=1-Ee),t.clearDepth(Ee),Ae=Ee)},reset:function(){H=!1,te=null,ce=null,Ae=null,Se=!1}}}function s(){let H=!1,Se=null,te=null,ce=null,Ae=null,Ee=null,We=null,vt=null,Rt=null;return{setTest:function(ut){H||(ut?oe(t.STENCIL_TEST):ve(t.STENCIL_TEST))},setMask:function(ut){Se!==ut&&!H&&(t.stencilMask(ut),Se=ut)},setFunc:function(ut,nn,Fn){(te!==ut||ce!==nn||Ae!==Fn)&&(t.stencilFunc(ut,nn,Fn),te=ut,ce=nn,Ae=Fn)},setOp:function(ut,nn,Fn){(Ee!==ut||We!==nn||vt!==Fn)&&(t.stencilOp(ut,nn,Fn),Ee=ut,We=nn,vt=Fn)},setLocked:function(ut){H=ut},setClear:function(ut){Rt!==ut&&(t.clearStencil(ut),Rt=ut)},reset:function(){H=!1,Se=null,te=null,ce=null,Ae=null,Ee=null,We=null,vt=null,Rt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,C=null,b=null,y=null,I=null,L=null,R=new et(0,0,0),w=0,_=!1,x=null,M=null,O=null,T=null,N=null,P=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,z=0,U=t.getParameter(t.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),E=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),E=z>=2);let $=null,K={},ae=t.getParameter(t.SCISSOR_BOX),me=t.getParameter(t.VIEWPORT),Q=new Tt().fromArray(ae),F=new Tt().fromArray(me);function W(H,Se,te,ce){let Ae=new Uint8Array(4),Ee=t.createTexture();t.bindTexture(H,Ee),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let We=0;We<te;We++)H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY?t.texImage3D(Se,0,t.RGBA,1,1,ce,0,t.RGBA,t.UNSIGNED_BYTE,Ae):t.texImage2D(Se+We,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ae);return Ee}let re={};re[t.TEXTURE_2D]=W(t.TEXTURE_2D,t.TEXTURE_2D,1),re[t.TEXTURE_CUBE_MAP]=W(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[t.TEXTURE_2D_ARRAY]=W(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),re[t.TEXTURE_3D]=W(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(t.DEPTH_TEST),a.setFunc(Is),Ne(!1),Be(Ic),oe(t.CULL_FACE),k(Jn);function oe(H){c[H]!==!0&&(t.enable(H),c[H]=!0)}function ve(H){c[H]!==!1&&(t.disable(H),c[H]=!1)}function V(H,Se){return u[H]!==Se?(t.bindFramebuffer(H,Se),u[H]=Se,H===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=Se),H===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=Se),!0):!1}function ee(H,Se){let te=p,ce=!1;if(H){te=d.get(Se),te===void 0&&(te=[],d.set(Se,te));let Ae=H.textures;if(te.length!==Ae.length||te[0]!==t.COLOR_ATTACHMENT0){for(let Ee=0,We=Ae.length;Ee<We;Ee++)te[Ee]=t.COLOR_ATTACHMENT0+Ee;te.length=Ae.length,ce=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,ce=!0);ce&&t.drawBuffers(te)}function pe(H){return g!==H?(t.useProgram(H),g=H,!0):!1}let xe={[Wi]:t.FUNC_ADD,[od]:t.FUNC_SUBTRACT,[ld]:t.FUNC_REVERSE_SUBTRACT};xe[cd]=t.MIN,xe[hd]=t.MAX;let Te={[ud]:t.ZERO,[zl]:t.ONE,[dd]:t.SRC_COLOR,[bo]:t.SRC_ALPHA,[xd]:t.SRC_ALPHA_SATURATE,[gd]:t.DST_COLOR,[pd]:t.DST_ALPHA,[fd]:t.ONE_MINUS_SRC_COLOR,[yr]:t.ONE_MINUS_SRC_ALPHA,[vd]:t.ONE_MINUS_DST_COLOR,[md]:t.ONE_MINUS_DST_ALPHA,[_d]:t.CONSTANT_COLOR,[yd]:t.ONE_MINUS_CONSTANT_COLOR,[Md]:t.CONSTANT_ALPHA,[bd]:t.ONE_MINUS_CONSTANT_ALPHA};function k(H,Se,te,ce,Ae,Ee,We,vt,Rt,ut){if(H===Jn){v===!0&&(ve(t.BLEND),v=!1);return}if(v===!1&&(oe(t.BLEND),v=!0),H!==Ol){if(H!==m||ut!==_){if((f!==Wi||y!==Wi)&&(t.blendEquation(t.FUNC_ADD),f=Wi,y=Wi),ut)switch(H){case Es:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lc:t.blendFunc(t.ONE,t.ONE);break;case Dc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Uc:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Es:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lc:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Dc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Uc:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}C=null,b=null,I=null,L=null,R.set(0,0,0),w=0,m=H,_=ut}return}Ae=Ae||Se,Ee=Ee||te,We=We||ce,(Se!==f||Ae!==y)&&(t.blendEquationSeparate(xe[Se],xe[Ae]),f=Se,y=Ae),(te!==C||ce!==b||Ee!==I||We!==L)&&(t.blendFuncSeparate(Te[te],Te[ce],Te[Ee],Te[We]),C=te,b=ce,I=Ee,L=We),(vt.equals(R)===!1||Rt!==w)&&(t.blendColor(vt.r,vt.g,vt.b,Rt),R.copy(vt),w=Rt),m=H,_=!1}function Qe(H,Se){H.side===Jt?ve(t.CULL_FACE):oe(t.CULL_FACE);let te=H.side===Wt;Se&&(te=!te),Ne(te),H.blending===Es&&H.transparent===!1?k(Jn):k(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let ce=H.stencilWrite;o.setTest(ce),ce&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):ve(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(H){x!==H&&(H?t.frontFace(t.CW):t.frontFace(t.CCW),x=H)}function Be(H){H!==sd?(oe(t.CULL_FACE),H!==M&&(H===Ic?t.cullFace(t.BACK):H===rd?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ve(t.CULL_FACE),M=H}function Pe(H){H!==O&&(E&&t.lineWidth(H),O=H)}function lt(H,Se,te){H?(oe(t.POLYGON_OFFSET_FILL),(T!==Se||N!==te)&&(t.polygonOffset(Se,te),T=Se,N=te)):ve(t.POLYGON_OFFSET_FILL)}function se(H){H?oe(t.SCISSOR_TEST):ve(t.SCISSOR_TEST)}function D(H){H===void 0&&(H=t.TEXTURE0+P-1),$!==H&&(t.activeTexture(H),$=H)}function S(H,Se,te){te===void 0&&($===null?te=t.TEXTURE0+P-1:te=$);let ce=K[te];ce===void 0&&(ce={type:void 0,texture:void 0},K[te]=ce),(ce.type!==H||ce.texture!==Se)&&($!==te&&(t.activeTexture(te),$=te),t.bindTexture(H,Se||re[H]),ce.type=H,ce.texture=Se)}function q(){let H=K[$];H!==void 0&&H.type!==void 0&&(t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ie(){try{t.compressedTexImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{t.compressedTexImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{t.texSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{t.texSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{t.texStorage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{t.texStorage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{t.texImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(){try{t.texImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(H){Q.equals(H)===!1&&(t.scissor(H.x,H.y,H.z,H.w),Q.copy(H))}function Ce(H){F.equals(H)===!1&&(t.viewport(H.x,H.y,H.z,H.w),F.copy(H))}function tt(H,Se){let te=h.get(Se);te===void 0&&(te=new WeakMap,h.set(Se,te));let ce=te.get(H);ce===void 0&&(ce=t.getUniformBlockIndex(Se,H.name),te.set(H,ce))}function Xe(H,Se){let ce=h.get(Se).get(H);l.get(Se)!==ce&&(t.uniformBlockBinding(Se,ce,H.__bindingPointIndex),l.set(Se,ce))}function pt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),c={},$=null,K={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,C=null,b=null,y=null,I=null,L=null,R=new et(0,0,0),w=0,_=!1,x=null,M=null,O=null,T=null,N=null,Q.set(0,0,t.canvas.width,t.canvas.height),F.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:ve,bindFramebuffer:V,drawBuffers:ee,useProgram:pe,setBlending:k,setMaterial:Qe,setFlipSided:Ne,setCullFace:Be,setLineWidth:Pe,setPolygonOffset:lt,setScissorTest:se,activeTexture:D,bindTexture:S,unbindTexture:q,compressedTexImage2D:ie,compressedTexImage3D:de,texImage2D:Le,texImage3D:Ve,updateUBOMapping:tt,uniformBlockBinding:Xe,texStorage2D:it,texStorage3D:ge,texSubImage2D:ne,texSubImage3D:Fe,compressedTexSubImage2D:be,compressedTexSubImage3D:Re,scissor:Ue,viewport:Ce,reset:pt}}function Rh(t,e,n,i){let s=Dg(i);switch(n){case zh:return t*e;case kh:return t*e;case Vh:return t*e*2;case Hh:return t*e/s.components*s.byteLength;case Hl:return t*e/s.components*s.byteLength;case Gh:return t*e*2/s.components*s.byteLength;case Gl:return t*e*2/s.components*s.byteLength;case Bh:return t*e*3/s.components*s.byteLength;case Hn:return t*e*4/s.components*s.byteLength;case Wl:return t*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case No:case Oo:return Math.max(t,16)*Math.max(e,8)/4;case Uo:case Fo:return Math.max(t,8)*Math.max(e,8)/2;case zo:case Bo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ko:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case qo:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ca:case tl:case nl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Wh:case il:return Math.ceil(t/4)*Math.ceil(e/4)*8;case sl:case rl:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Dg(t){switch(t){case di:case Nh:return{byteLength:1,components:1};case Mr:case Fh:case Ri:return{byteLength:2,components:1};case kl:case Vl:return{byteLength:2,components:4};case Yi:case Bl:case ci:return{byteLength:4,components:1};case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function Ug(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ot,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return p?new OffscreenCanvas(D,S):da("canvas")}function v(D,S,q){let ie=1,de=se(D);if((de.width>q||de.height>q)&&(ie=q/Math.max(de.width,de.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ne=Math.floor(ie*de.width),Fe=Math.floor(ie*de.height);u===void 0&&(u=g(ne,Fe));let be=S?g(ne,Fe):u;return be.width=ne,be.height=Fe,be.getContext("2d").drawImage(D,0,0,ne,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ne+"x"+Fe+")."),be}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){t.generateMipmap(D)}function C(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(D,S,q,ie,de=!1){if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ne=S;if(S===t.RED&&(q===t.FLOAT&&(ne=t.R32F),q===t.HALF_FLOAT&&(ne=t.R16F),q===t.UNSIGNED_BYTE&&(ne=t.R8)),S===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.R8UI),q===t.UNSIGNED_SHORT&&(ne=t.R16UI),q===t.UNSIGNED_INT&&(ne=t.R32UI),q===t.BYTE&&(ne=t.R8I),q===t.SHORT&&(ne=t.R16I),q===t.INT&&(ne=t.R32I)),S===t.RG&&(q===t.FLOAT&&(ne=t.RG32F),q===t.HALF_FLOAT&&(ne=t.RG16F),q===t.UNSIGNED_BYTE&&(ne=t.RG8)),S===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.RG8UI),q===t.UNSIGNED_SHORT&&(ne=t.RG16UI),q===t.UNSIGNED_INT&&(ne=t.RG32UI),q===t.BYTE&&(ne=t.RG8I),q===t.SHORT&&(ne=t.RG16I),q===t.INT&&(ne=t.RG32I)),S===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.RGB8UI),q===t.UNSIGNED_SHORT&&(ne=t.RGB16UI),q===t.UNSIGNED_INT&&(ne=t.RGB32UI),q===t.BYTE&&(ne=t.RGB8I),q===t.SHORT&&(ne=t.RGB16I),q===t.INT&&(ne=t.RGB32I)),S===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(ne=t.RGBA16UI),q===t.UNSIGNED_INT&&(ne=t.RGBA32UI),q===t.BYTE&&(ne=t.RGBA8I),q===t.SHORT&&(ne=t.RGBA16I),q===t.INT&&(ne=t.RGBA32I)),S===t.RGB&&q===t.UNSIGNED_INT_5_9_9_9_REV&&(ne=t.RGB9_E5),S===t.RGBA){let Fe=de?Ea:at.getTransfer(ie);q===t.FLOAT&&(ne=t.RGBA32F),q===t.HALF_FLOAT&&(ne=t.RGBA16F),q===t.UNSIGNED_BYTE&&(ne=Fe===gt?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(D,S){let q;return D?S===null||S===Yi||S===Us?q=t.DEPTH24_STENCIL8:S===ci?q=t.DEPTH32F_STENCIL8:S===Mr&&(q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yi||S===Us?q=t.DEPTH_COMPONENT24:S===ci?q=t.DEPTH_COMPONENT32F:S===Mr&&(q=t.DEPTH_COMPONENT16),q}function I(D,S){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==rn&&D.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function L(D){let S=D.target;S.removeEventListener("dispose",L),w(S),S.isVideoTexture&&c.delete(S)}function R(D){let S=D.target;S.removeEventListener("dispose",R),x(S)}function w(D){let S=i.get(D);if(S.__webglInit===void 0)return;let q=D.source,ie=d.get(q);if(ie){let de=ie[S.__cacheKey];de.usedTimes--,de.usedTimes===0&&_(D),Object.keys(ie).length===0&&d.delete(q)}i.remove(D)}function _(D){let S=i.get(D);t.deleteTexture(S.__webglTexture);let q=D.source,ie=d.get(q);delete ie[S.__cacheKey],a.memory.textures--}function x(D){let S=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let de=0;de<S.__webglFramebuffer[ie].length;de++)t.deleteFramebuffer(S.__webglFramebuffer[ie][de]);else t.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)t.deleteFramebuffer(S.__webglFramebuffer[ie]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=D.textures;for(let ie=0,de=q.length;ie<de;ie++){let ne=i.get(q[ie]);ne.__webglTexture&&(t.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove(q[ie])}i.remove(D)}let M=0;function O(){M=0}function T(){let D=M;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),M+=1,D}function N(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function P(D,S){let q=i.get(D);if(D.isVideoTexture&&Pe(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){let ie=D.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(q,D,S);return}}n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+S)}function E(D,S){let q=i.get(D);if(D.version>0&&q.__version!==D.version){F(q,D,S);return}n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+S)}function z(D,S){let q=i.get(D);if(D.version>0&&q.__version!==D.version){F(q,D,S);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+S)}function U(D,S){let q=i.get(D);if(D.version>0&&q.__version!==D.version){W(q,D,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+S)}let $={[Lo]:t.REPEAT,[qi]:t.CLAMP_TO_EDGE,[Do]:t.MIRRORED_REPEAT},K={[rn]:t.NEAREST,[Ld]:t.NEAREST_MIPMAP_NEAREST,[Or]:t.NEAREST_MIPMAP_LINEAR,[pn]:t.LINEAR,[Xa]:t.LINEAR_MIPMAP_NEAREST,[Zn]:t.LINEAR_MIPMAP_LINEAR},ae={[Fd]:t.NEVER,[Hd]:t.ALWAYS,[Od]:t.LESS,[$h]:t.LEQUAL,[zd]:t.EQUAL,[Vd]:t.GEQUAL,[Bd]:t.GREATER,[kd]:t.NOTEQUAL};function me(D,S){if(S.type===ci&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===Xa||S.magFilter===Or||S.magFilter===Zn||S.minFilter===pn||S.minFilter===Xa||S.minFilter===Or||S.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,$[S.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,$[S.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,$[S.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,K[S.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,K[S.minFilter]),S.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==Or&&S.minFilter!==Zn||S.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Q(D,S){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",L));let ie=S.source,de=d.get(ie);de===void 0&&(de={},d.set(ie,de));let ne=N(S);if(ne!==D.__cacheKey){de[ne]===void 0&&(de[ne]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,q=!0),de[ne].usedTimes++;let Fe=de[D.__cacheKey];Fe!==void 0&&(de[D.__cacheKey].usedTimes--,Fe.usedTimes===0&&_(S)),D.__cacheKey=ne,D.__webglTexture=de[ne].texture}return q}function F(D,S,q){let ie=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=t.TEXTURE_3D);let de=Q(D,S),ne=S.source;n.bindTexture(ie,D.__webglTexture,t.TEXTURE0+q);let Fe=i.get(ne);if(ne.version!==Fe.__version||de===!0){n.activeTexture(t.TEXTURE0+q);let be=at.getPrimaries(at.workingColorSpace),Re=S.colorSpace===Vn?null:at.getPrimaries(S.colorSpace),it=S.colorSpace===Vn||be===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ge=v(S.image,!1,s.maxTextureSize);ge=lt(S,ge);let Le=r.convert(S.format,S.colorSpace),Ve=r.convert(S.type),Ue=b(S.internalFormat,Le,Ve,S.colorSpace,S.isVideoTexture);me(ie,S);let Ce,tt=S.mipmaps,Xe=S.isVideoTexture!==!0,pt=Fe.__version===void 0||de===!0,H=ne.dataReady,Se=I(S,ge);if(S.isDepthTexture)Ue=y(S.format===Ns,S.type),pt&&(Xe?n.texStorage2D(t.TEXTURE_2D,1,Ue,ge.width,ge.height):n.texImage2D(t.TEXTURE_2D,0,Ue,ge.width,ge.height,0,Le,Ve,null));else if(S.isDataTexture)if(tt.length>0){Xe&&pt&&n.texStorage2D(t.TEXTURE_2D,Se,Ue,tt[0].width,tt[0].height);for(let te=0,ce=tt.length;te<ce;te++)Ce=tt[te],Xe?H&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,Ce.width,Ce.height,Le,Ve,Ce.data):n.texImage2D(t.TEXTURE_2D,te,Ue,Ce.width,Ce.height,0,Le,Ve,Ce.data);S.generateMipmaps=!1}else Xe?(pt&&n.texStorage2D(t.TEXTURE_2D,Se,Ue,ge.width,ge.height),H&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ge.width,ge.height,Le,Ve,ge.data)):n.texImage2D(t.TEXTURE_2D,0,Ue,ge.width,ge.height,0,Le,Ve,ge.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&pt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,Ue,tt[0].width,tt[0].height,ge.depth);for(let te=0,ce=tt.length;te<ce;te++)if(Ce=tt[te],S.format!==Hn)if(Le!==null)if(Xe){if(H)if(S.layerUpdates.size>0){let Ae=Rh(Ce.width,Ce.height,S.format,S.type);for(let Ee of S.layerUpdates){let We=Ce.data.subarray(Ee*Ae/Ce.data.BYTES_PER_ELEMENT,(Ee+1)*Ae/Ce.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,Ee,Ce.width,Ce.height,1,Le,We)}S.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,Ce.width,Ce.height,ge.depth,Le,Ce.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,te,Ue,Ce.width,Ce.height,ge.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?H&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,Ce.width,Ce.height,ge.depth,Le,Ve,Ce.data):n.texImage3D(t.TEXTURE_2D_ARRAY,te,Ue,Ce.width,Ce.height,ge.depth,0,Le,Ve,Ce.data)}else{Xe&&pt&&n.texStorage2D(t.TEXTURE_2D,Se,Ue,tt[0].width,tt[0].height);for(let te=0,ce=tt.length;te<ce;te++)Ce=tt[te],S.format!==Hn?Le!==null?Xe?H&&n.compressedTexSubImage2D(t.TEXTURE_2D,te,0,0,Ce.width,Ce.height,Le,Ce.data):n.compressedTexImage2D(t.TEXTURE_2D,te,Ue,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?H&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,Ce.width,Ce.height,Le,Ve,Ce.data):n.texImage2D(t.TEXTURE_2D,te,Ue,Ce.width,Ce.height,0,Le,Ve,Ce.data)}else if(S.isDataArrayTexture)if(Xe){if(pt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,Ue,ge.width,ge.height,ge.depth),H)if(S.layerUpdates.size>0){let te=Rh(ge.width,ge.height,S.format,S.type);for(let ce of S.layerUpdates){let Ae=ge.data.subarray(ce*te/ge.data.BYTES_PER_ELEMENT,(ce+1)*te/ge.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ce,ge.width,ge.height,1,Le,Ve,Ae)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Le,Ve,ge.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ue,ge.width,ge.height,ge.depth,0,Le,Ve,ge.data);else if(S.isData3DTexture)Xe?(pt&&n.texStorage3D(t.TEXTURE_3D,Se,Ue,ge.width,ge.height,ge.depth),H&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Le,Ve,ge.data)):n.texImage3D(t.TEXTURE_3D,0,Ue,ge.width,ge.height,ge.depth,0,Le,Ve,ge.data);else if(S.isFramebufferTexture){if(pt)if(Xe)n.texStorage2D(t.TEXTURE_2D,Se,Ue,ge.width,ge.height);else{let te=ge.width,ce=ge.height;for(let Ae=0;Ae<Se;Ae++)n.texImage2D(t.TEXTURE_2D,Ae,Ue,te,ce,0,Le,Ve,null),te>>=1,ce>>=1}}else if(tt.length>0){if(Xe&&pt){let te=se(tt[0]);n.texStorage2D(t.TEXTURE_2D,Se,Ue,te.width,te.height)}for(let te=0,ce=tt.length;te<ce;te++)Ce=tt[te],Xe?H&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,Le,Ve,Ce):n.texImage2D(t.TEXTURE_2D,te,Ue,Le,Ve,Ce);S.generateMipmaps=!1}else if(Xe){if(pt){let te=se(ge);n.texStorage2D(t.TEXTURE_2D,Se,Ue,te.width,te.height)}H&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Le,Ve,ge)}else n.texImage2D(t.TEXTURE_2D,0,Ue,Le,Ve,ge);m(S)&&f(ie),Fe.__version=ne.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function W(D,S,q){if(S.image.length!==6)return;let ie=Q(D,S),de=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+q);let ne=i.get(de);if(de.version!==ne.__version||ie===!0){n.activeTexture(t.TEXTURE0+q);let Fe=at.getPrimaries(at.workingColorSpace),be=S.colorSpace===Vn?null:at.getPrimaries(S.colorSpace),Re=S.colorSpace===Vn||Fe===be?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let it=S.isCompressedTexture||S.image[0].isCompressedTexture,ge=S.image[0]&&S.image[0].isDataTexture,Le=[];for(let ce=0;ce<6;ce++)!it&&!ge?Le[ce]=v(S.image[ce],!0,s.maxCubemapSize):Le[ce]=ge?S.image[ce].image:S.image[ce],Le[ce]=lt(S,Le[ce]);let Ve=Le[0],Ue=r.convert(S.format,S.colorSpace),Ce=r.convert(S.type),tt=b(S.internalFormat,Ue,Ce,S.colorSpace),Xe=S.isVideoTexture!==!0,pt=ne.__version===void 0||ie===!0,H=de.dataReady,Se=I(S,Ve);me(t.TEXTURE_CUBE_MAP,S);let te;if(it){Xe&&pt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,tt,Ve.width,Ve.height);for(let ce=0;ce<6;ce++){te=Le[ce].mipmaps;for(let Ae=0;Ae<te.length;Ae++){let Ee=te[Ae];S.format!==Hn?Ue!==null?Xe?H&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,0,0,Ee.width,Ee.height,Ue,Ee.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,tt,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,0,0,Ee.width,Ee.height,Ue,Ce,Ee.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,tt,Ee.width,Ee.height,0,Ue,Ce,Ee.data)}}}else{if(te=S.mipmaps,Xe&&pt){te.length>0&&Se++;let ce=se(Le[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,tt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(ge){Xe?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Le[ce].width,Le[ce].height,Ue,Ce,Le[ce].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,tt,Le[ce].width,Le[ce].height,0,Ue,Ce,Le[ce].data);for(let Ae=0;Ae<te.length;Ae++){let We=te[Ae].image[ce].image;Xe?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,0,0,We.width,We.height,Ue,Ce,We.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,tt,We.width,We.height,0,Ue,Ce,We.data)}}else{Xe?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ue,Ce,Le[ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,tt,Ue,Ce,Le[ce]);for(let Ae=0;Ae<te.length;Ae++){let Ee=te[Ae];Xe?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,0,0,Ue,Ce,Ee.image[ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,tt,Ue,Ce,Ee.image[ce])}}}m(S)&&f(t.TEXTURE_CUBE_MAP),ne.__version=de.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function re(D,S,q,ie,de,ne){let Fe=r.convert(q.format,q.colorSpace),be=r.convert(q.type),Re=b(q.internalFormat,Fe,be,q.colorSpace),it=i.get(S),ge=i.get(q);if(ge.__renderTarget=S,!it.__hasExternalTextures){let Le=Math.max(1,S.width>>ne),Ve=Math.max(1,S.height>>ne);de===t.TEXTURE_3D||de===t.TEXTURE_2D_ARRAY?n.texImage3D(de,ne,Re,Le,Ve,S.depth,0,Fe,be,null):n.texImage2D(de,ne,Re,Le,Ve,0,Fe,be,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),Be(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,de,ge.__webglTexture,0,Ne(S)):(de===t.TEXTURE_2D||de>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,de,ge.__webglTexture,ne),n.bindFramebuffer(t.FRAMEBUFFER,null)}function oe(D,S,q){if(t.bindRenderbuffer(t.RENDERBUFFER,D),S.depthBuffer){let ie=S.depthTexture,de=ie&&ie.isDepthTexture?ie.type:null,ne=y(S.stencilBuffer,de),Fe=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,be=Ne(S);Be(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,be,ne,S.width,S.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,be,ne,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,ne,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Fe,t.RENDERBUFFER,D)}else{let ie=S.textures;for(let de=0;de<ie.length;de++){let ne=ie[de],Fe=r.convert(ne.format,ne.colorSpace),be=r.convert(ne.type),Re=b(ne.internalFormat,Fe,be,ne.colorSpace),it=Ne(S);q&&Be(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,it,Re,S.width,S.height):Be(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,it,Re,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,Re,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ve(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(S.depthTexture);ie.__renderTarget=S,(!ie.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),P(S.depthTexture,0);let de=ie.__webglTexture,ne=Ne(S);if(S.depthTexture.format===Cs)Be(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,de,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,de,0);else if(S.depthTexture.format===Ns)Be(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,de,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function V(D){let S=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let ie=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let de=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",de)};ie.addEventListener("dispose",de),S.__depthDisposeCallback=de}S.__boundDepthTexture=ie}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ve(S.__webglFramebuffer,D)}else if(q){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=t.createRenderbuffer(),oe(S.__webglDepthbuffer[ie],D,!1);else{let de=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,ne),t.framebufferRenderbuffer(t.FRAMEBUFFER,de,t.RENDERBUFFER,ne)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),oe(S.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,de)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ee(D,S,q){let ie=i.get(D);S!==void 0&&re(ie.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&V(D)}function pe(D){let S=D.texture,q=i.get(D),ie=i.get(S);D.addEventListener("dispose",R);let de=D.textures,ne=D.isWebGLCubeRenderTarget===!0,Fe=de.length>1;if(Fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=S.version,a.memory.textures++),ne){q.__webglFramebuffer=[];for(let be=0;be<6;be++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[be]=[];for(let Re=0;Re<S.mipmaps.length;Re++)q.__webglFramebuffer[be][Re]=t.createFramebuffer()}else q.__webglFramebuffer[be]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let be=0;be<S.mipmaps.length;be++)q.__webglFramebuffer[be]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(Fe)for(let be=0,Re=de.length;be<Re;be++){let it=i.get(de[be]);it.__webglTexture===void 0&&(it.__webglTexture=t.createTexture(),a.memory.textures++)}if(D.samples>0&&Be(D)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let be=0;be<de.length;be++){let Re=de[be];q.__webglColorRenderbuffer[be]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[be]);let it=r.convert(Re.format,Re.colorSpace),ge=r.convert(Re.type),Le=b(Re.internalFormat,it,ge,Re.colorSpace,D.isXRRenderTarget===!0),Ve=Ne(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,Le,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+be,t.RENDERBUFFER,q.__webglColorRenderbuffer[be])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),oe(q.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ne){n.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),me(t.TEXTURE_CUBE_MAP,S);for(let be=0;be<6;be++)if(S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)re(q.__webglFramebuffer[be][Re],D,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re);else re(q.__webglFramebuffer[be],D,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(S)&&f(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Fe){for(let be=0,Re=de.length;be<Re;be++){let it=de[be],ge=i.get(it);n.bindTexture(t.TEXTURE_2D,ge.__webglTexture),me(t.TEXTURE_2D,it),re(q.__webglFramebuffer,D,it,t.COLOR_ATTACHMENT0+be,t.TEXTURE_2D,0),m(it)&&f(t.TEXTURE_2D)}n.unbindTexture()}else{let be=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(be=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(be,ie.__webglTexture),me(be,S),S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)re(q.__webglFramebuffer[Re],D,S,t.COLOR_ATTACHMENT0,be,Re);else re(q.__webglFramebuffer,D,S,t.COLOR_ATTACHMENT0,be,0);m(S)&&f(be),n.unbindTexture()}D.depthBuffer&&V(D)}function xe(D){let S=D.textures;for(let q=0,ie=S.length;q<ie;q++){let de=S[q];if(m(de)){let ne=C(D),Fe=i.get(de).__webglTexture;n.bindTexture(ne,Fe),f(ne),n.unbindTexture()}}}let Te=[],k=[];function Qe(D){if(D.samples>0){if(Be(D)===!1){let S=D.textures,q=D.width,ie=D.height,de=t.COLOR_BUFFER_BIT,ne=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Fe=i.get(D),be=S.length>1;if(be)for(let Re=0;Re<S.length;Re++)n.bindFramebuffer(t.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=t.STENCIL_BUFFER_BIT)),be){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Fe.__webglColorRenderbuffer[Re]);let it=i.get(S[Re]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,it,0)}t.blitFramebuffer(0,0,q,ie,0,0,q,ie,de,t.NEAREST),l===!0&&(Te.length=0,k.length=0,Te.push(t.COLOR_ATTACHMENT0+Re),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Te.push(ne),k.push(ne),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,k)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),be)for(let Re=0;Re<S.length;Re++){n.bindFramebuffer(t.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.RENDERBUFFER,Fe.__webglColorRenderbuffer[Re]);let it=i.get(S[Re]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.TEXTURE_2D,it,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let S=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Ne(D){return Math.min(s.maxSamples,D.samples)}function Be(D){let S=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pe(D){let S=a.render.frame;c.get(D)!==S&&(c.set(D,S),D.update())}function lt(D,S){let q=D.colorSpace,ie=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Pi&&q!==Vn&&(at.getTransfer(q)===gt?(ie!==Hn||de!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function se(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=T,this.resetTextureUnits=O,this.setTexture2D=P,this.setTexture2DArray=E,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=ee,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Be}function Ng(t,e){function n(i,s=Vn){let r,a=at.getTransfer(s);if(i===di)return t.UNSIGNED_BYTE;if(i===kl)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Vl)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return t.BYTE;if(i===Fh)return t.SHORT;if(i===Mr)return t.UNSIGNED_SHORT;if(i===Bl)return t.INT;if(i===Yi)return t.UNSIGNED_INT;if(i===ci)return t.FLOAT;if(i===Ri)return t.HALF_FLOAT;if(i===zh)return t.ALPHA;if(i===Bh)return t.RGB;if(i===Hn)return t.RGBA;if(i===kh)return t.LUMINANCE;if(i===Vh)return t.LUMINANCE_ALPHA;if(i===Cs)return t.DEPTH_COMPONENT;if(i===Ns)return t.DEPTH_STENCIL;if(i===Hh)return t.RED;if(i===Hl)return t.RED_INTEGER;if(i===Gh)return t.RG;if(i===Gl)return t.RG_INTEGER;if(i===Wl)return t.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===la)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===No||i===Fo||i===Oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zo||i===Bo||i===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zo||i===Bo)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ko)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vo||i===Ho||i===Go||i===Wo||i===Xo||i===$o||i===qo||i===Yo||i===Zo||i===Jo||i===Ko||i===Qo||i===jo||i===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Go)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ko)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===el)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===tl||i===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ca)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wh||i===il||i===sl||i===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ca)return r.COMPRESSED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var bl=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},An=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let v of e.hand.values()){let m=n.getJointPose(v,i),f=this._getHandJoint(h,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,g=.005;h.inputState.pinching&&d>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`,Sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let s=new mn,r=e.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new gn({vertexShader:Og,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Et(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends Ei{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,g=null,v=new Sl,m=n.getContextAttributes(),f=null,C=null,b=[],y=[],I=new ot,L=null,R=new Zt;R.viewport=new Tt;let w=new Zt;w.viewport=new Tt;let _=[R,w],x=new bl,M=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let W=b[F];return W===void 0&&(W=new _r,b[F]=W),W.getTargetRaySpace()},this.getControllerGrip=function(F){let W=b[F];return W===void 0&&(W=new _r,b[F]=W),W.getGripSpace()},this.getHand=function(F){let W=b[F];return W===void 0&&(W=new _r,b[F]=W),W.getHandSpace()};function T(F){let W=y.indexOf(F.inputSource);if(W===-1)return;let re=b[W];re!==void 0&&(re.update(F.inputSource,F.frame,h||a),re.dispatchEvent({type:F.type,data:F.inputSource}))}function N(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",P);for(let F=0;F<b.length;F++){let W=y[F];W!==null&&(y[F]=null,b[F].disconnect(W))}M=null,O=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,C=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(F){h=F},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",N),s.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await n.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,W),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new En(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,re=null,oe=null;m.depth&&(oe=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,W=m.stencil?Ns:Cs,re=m.stencil?Us:Yi);let ve={colorFormat:n.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new En(d.textureWidth,d.textureHeight,{format:Hn,type:di,depthTexture:new ya(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function P(F){for(let W=0;W<F.removed.length;W++){let re=F.removed[W],oe=y.indexOf(re);oe>=0&&(y[oe]=null,b[oe].disconnect(re))}for(let W=0;W<F.added.length;W++){let re=F.added[W],oe=y.indexOf(re);if(oe===-1){for(let V=0;V<b.length;V++)if(V>=y.length){y.push(re),oe=V;break}else if(y[V]===null){y[V]=re,oe=V;break}if(oe===-1)break}let ve=b[oe];ve&&ve.connect(re)}}let E=new J,z=new J;function U(F,W,re){E.setFromMatrixPosition(W.matrixWorld),z.setFromMatrixPosition(re.matrixWorld);let oe=E.distanceTo(z),ve=W.projectionMatrix.elements,V=re.projectionMatrix.elements,ee=ve[14]/(ve[10]-1),pe=ve[14]/(ve[10]+1),xe=(ve[9]+1)/ve[5],Te=(ve[9]-1)/ve[5],k=(ve[8]-1)/ve[0],Qe=(V[8]+1)/V[0],Ne=ee*k,Be=ee*Qe,Pe=oe/(-k+Qe),lt=Pe*-k;if(W.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(lt),F.translateZ(Pe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ve[10]===-1)F.projectionMatrix.copy(W.projectionMatrix),F.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let se=ee+Pe,D=pe+Pe,S=Ne-lt,q=Be+(oe-lt),ie=xe*pe/D*se,de=Te*pe/D*se;F.projectionMatrix.makePerspective(S,q,ie,de,se,D),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function $(F,W){W===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(W.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let W=F.near,re=F.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(re=v.depthFar)),x.near=w.near=R.near=W,x.far=w.far=R.far=re,(M!==x.near||O!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),M=x.near,O=x.far),R.layers.mask=F.layers.mask|2,w.layers.mask=F.layers.mask|4,x.layers.mask=R.layers.mask|w.layers.mask;let oe=F.parent,ve=x.cameras;$(x,oe);for(let V=0;V<ve.length;V++)$(ve[V],oe);ve.length===2?U(x,R,w):x.projectionMatrix.copy(R.projectionMatrix),K(F,x,oe)};function K(F,W,re){re===null?F.matrix.copy(W.matrixWorld):(F.matrix.copy(re.matrixWorld),F.matrix.invert(),F.matrix.multiply(W.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(W.projectionMatrix),F.projectionMatrixInverse.copy(W.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ol*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(F){l=F,d!==null&&(d.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let ae=null;function me(F,W){if(c=W.getViewerPose(h||a),g=W,c!==null){let re=c.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let oe=!1;re.length!==x.cameras.length&&(x.cameras.length=0,oe=!0);for(let V=0;V<re.length;V++){let ee=re[V],pe=null;if(p!==null)pe=p.getViewport(ee);else{let Te=u.getViewSubImage(d,ee);pe=Te.viewport,V===0&&(e.setRenderTargetTextures(C,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(C))}let xe=_[V];xe===void 0&&(xe=new Zt,xe.layers.enable(V),xe.viewport=new Tt,_[V]=xe),xe.matrix.fromArray(ee.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ee.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(pe.x,pe.y,pe.width,pe.height),V===0&&(x.matrix.copy(xe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),oe===!0&&x.cameras.push(xe)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")){let V=u.getDepthInformation(re[0]);V&&V.isValid&&V.texture&&v.init(e,V,s.renderState)}}for(let re=0;re<b.length;re++){let oe=y[re],ve=b[re];oe!==null&&ve!==void 0&&ve.update(oe,W,h||a)}ae&&ae(F,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}let Q=new Jh;Q.setAnimationLoop(me),this.setAnimationLoop=function(F){ae=F},this.dispose=function(){}}},Hi=new Qn,Bg=new Ct;function kg(t,e){function n(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Zh(t)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,C,b,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),c(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,C,b):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Wt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Wt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let C=e.get(f),b=C.envMap,y=C.envMapRotation;b&&(m.envMap.value=b,Hi.copy(y),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Hi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,C,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*C,m.scale.value=b*.5,f.map&&(m.map.value=f.map,n(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,C){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Wt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let C=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vg(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,b){let y=b.program;i.uniformBlockBinding(C,y)}function h(C,b){let y=s[C.id];y===void 0&&(g(C),y=c(C),s[C.id]=y,C.addEventListener("dispose",m));let I=b.program;i.updateUBOMapping(C,I);let L=e.render.frame;r[C.id]!==L&&(d(C),r[C.id]=L)}function c(C){let b=u();C.__bindingPointIndex=b;let y=t.createBuffer(),I=C.__size,L=C.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,I,L),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,y),y}function u(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){let b=s[C.id],y=C.uniforms,I=C.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let L=0,R=y.length;L<R;L++){let w=Array.isArray(y[L])?y[L]:[y[L]];for(let _=0,x=w.length;_<x;_++){let M=w[_];if(p(M,L,_,I)===!0){let O=M.__offset,T=Array.isArray(M.value)?M.value:[M.value],N=0;for(let P=0;P<T.length;P++){let E=T[P],z=v(E);typeof E=="number"||typeof E=="boolean"?(M.__data[0]=E,t.bufferSubData(t.UNIFORM_BUFFER,O+N,M.__data)):E.isMatrix3?(M.__data[0]=E.elements[0],M.__data[1]=E.elements[1],M.__data[2]=E.elements[2],M.__data[3]=0,M.__data[4]=E.elements[3],M.__data[5]=E.elements[4],M.__data[6]=E.elements[5],M.__data[7]=0,M.__data[8]=E.elements[6],M.__data[9]=E.elements[7],M.__data[10]=E.elements[8],M.__data[11]=0):(E.toArray(M.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,O,M.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(C,b,y,I){let L=C.value,R=b+"_"+y;if(I[R]===void 0)return typeof L=="number"||typeof L=="boolean"?I[R]=L:I[R]=L.clone(),!0;{let w=I[R];if(typeof L=="number"||typeof L=="boolean"){if(w!==L)return I[R]=L,!0}else if(w.equals(L)===!1)return w.copy(L),!0}return!1}function g(C){let b=C.uniforms,y=0,I=16;for(let R=0,w=b.length;R<w;R++){let _=Array.isArray(b[R])?b[R]:[b[R]];for(let x=0,M=_.length;x<M;x++){let O=_[x],T=Array.isArray(O.value)?O.value:[O.value];for(let N=0,P=T.length;N<P;N++){let E=T[N],z=v(E),U=y%I,$=U%z.boundary,K=U+$;y+=$,K!==0&&I-K<z.storage&&(y+=I-K),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=z.storage}}}let L=y%I;return L>0&&(y+=I-L),C.__size=y,C.__cache={},this}function v(C){let b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),b}function m(C){let b=C.target;b.removeEventListener("dispose",m);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),t.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let C in s)t.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:l,update:h,dispose:f}}var Ma=class{constructor(e={}){let{canvas:n=Wd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,C=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=wi,this.toneMappingExposure=1;let y=this,I=!1,L=0,R=0,w=null,_=-1,x=null,M=new Tt,O=new Tt,T=null,N=new et(0),P=0,E=n.width,z=n.height,U=1,$=null,K=null,ae=new Tt(0,0,E,z),me=new Tt(0,0,E,z),Q=!1,F=new _a,W=!1,re=!1,oe=new Ct,ve=new Ct,V=new J,ee=new Tt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Te(){return w===null?U:1}let k=i;function Qe(A,B){return n.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r170"),n.addEventListener("webglcontextlost",ce,!1),n.addEventListener("webglcontextrestored",Ae,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),k===null){let B="webgl2";if(k=Qe(B,A),k===null)throw Qe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ne,Be,Pe,lt,se,D,S,q,ie,de,ne,Fe,be,Re,it,ge,Le,Ve,Ue,Ce,tt,Xe,pt,H;function Se(){Ne=new i0(k),Ne.init(),Xe=new Ng(k,Ne),Be=new Km(k,Ne,e,Xe),Pe=new Lg(k,Ne),Be.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),lt=new a0(k),se=new _g,D=new Ug(k,Ne,Pe,se,Be,Xe,lt),S=new jm(y),q=new n0(y),ie=new ff(k),pt=new Zm(k,ie),de=new s0(k,ie,lt,pt),ne=new l0(k,de,ie,lt),Ue=new o0(k,Be,D),ge=new Qm(se),Fe=new xg(y,S,q,Ne,Be,pt,ge),be=new kg(y,se),Re=new Mg,it=new Eg(Ne),Ve=new Ym(y,S,q,Pe,ne,p,l),Le=new Pg(y,ne,Be),H=new Vg(k,lt,Be,Pe),Ce=new Jm(k,Ne,lt),tt=new r0(k,Ne,lt),lt.programs=Fe.programs,y.capabilities=Be,y.extensions=Ne,y.properties=se,y.renderLists=Re,y.shadowMap=Le,y.state=Pe,y.info=lt}Se();let te=new Tl(y,k);this.xr=te,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Ne.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ne.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(E,z,!1))},this.getSize=function(A){return A.set(E,z)},this.setSize=function(A,B,Y=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=A,z=B,n.width=Math.floor(A*U),n.height=Math.floor(B*U),Y===!0&&(n.style.width=A+"px",n.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(E*U,z*U).floor()},this.setDrawingBufferSize=function(A,B,Y){E=A,z=B,U=Y,n.width=Math.floor(A*Y),n.height=Math.floor(B*Y),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(M)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,B,Y,Z){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,B,Y,Z),Pe.viewport(M.copy(ae).multiplyScalar(U).round())},this.getScissor=function(A){return A.copy(me)},this.setScissor=function(A,B,Y,Z){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,B,Y,Z),Pe.scissor(O.copy(me).multiplyScalar(U).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(A){Pe.setScissorTest(Q=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){K=A},this.getClearColor=function(A){return A.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(A=!0,B=!0,Y=!0){let Z=0;if(A){let G=!1;if(w!==null){let ue=w.texture.format;G=ue===Wl||ue===Gl||ue===Hl}if(G){let ue=w.texture.type,j=ue===di||ue===Yi||ue===Mr||ue===Us||ue===kl||ue===Vl,ye=Ve.getClearColor(),_e=Ve.getClearAlpha(),ze=ye.r,ke=ye.g,Ie=ye.b;j?(g[0]=ze,g[1]=ke,g[2]=Ie,g[3]=_e,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=ze,v[1]=ke,v[2]=Ie,v[3]=_e,k.clearBufferiv(k.COLOR,0,v))}else Z|=k.COLOR_BUFFER_BIT}B&&(Z|=k.DEPTH_BUFFER_BIT),Y&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ce,!1),n.removeEventListener("webglcontextrestored",Ae,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),Re.dispose(),it.dispose(),se.dispose(),S.dispose(),q.dispose(),ne.dispose(),pt.dispose(),H.dispose(),Fe.dispose(),te.dispose(),te.removeEventListener("sessionstart",Nr),te.removeEventListener("sessionend",Ga),$t.stop()};function ce(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let A=lt.autoReset,B=Le.enabled,Y=Le.autoUpdate,Z=Le.needsUpdate,G=Le.type;Se(),lt.autoReset=A,Le.enabled=B,Le.autoUpdate=Y,Le.needsUpdate=Z,Le.type=G}function Ee(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){let B=A.target;B.removeEventListener("dispose",We),vt(B)}function vt(A){Rt(A),se.remove(A)}function Rt(A){let B=se.get(A).programs;B!==void 0&&(B.forEach(function(Y){Fe.releaseProgram(Y)}),A.isShaderMaterial&&Fe.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Y,Z,G,ue){B===null&&(B=pe);let j=G.isMesh&&G.matrixWorld.determinant()<0,ye=ct(A,B,Y,Z,G);Pe.setMaterial(Z,j);let _e=Y.index,ze=1;if(Z.wireframe===!0){if(_e=de.getWireframeAttribute(Y),_e===void 0)return;ze=2}let ke=Y.drawRange,Ie=Y.attributes.position,$e=ke.start*ze,je=(ke.start+ke.count)*ze;ue!==null&&($e=Math.max($e,ue.start*ze),je=Math.min(je,(ue.start+ue.count)*ze)),_e!==null?($e=Math.max($e,0),je=Math.min(je,_e.count)):Ie!=null&&($e=Math.max($e,0),je=Math.min(je,Ie.count));let st=je-$e;if(st<0||st===1/0)return;pt.setup(G,Z,ye,Y,_e);let Vt,He=Ce;if(_e!==null&&(Vt=ie.get(_e),He=tt,He.setIndex(Vt)),G.isMesh)Z.wireframe===!0?(Pe.setLineWidth(Z.wireframeLinewidth*Te()),He.setMode(k.LINES)):He.setMode(k.TRIANGLES);else if(G.isLine){let De=Z.linewidth;De===void 0&&(De=1),Pe.setLineWidth(De*Te()),G.isLineSegments?He.setMode(k.LINES):G.isLineLoop?He.setMode(k.LINE_LOOP):He.setMode(k.LINE_STRIP)}else G.isPoints?He.setMode(k.POINTS):G.isSprite&&He.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)He.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))He.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let De=G._multiDrawStarts,hn=G._multiDrawCounts,ft=G._multiDrawCount,On=_e?ie.get(_e).bytesPerElement:1,us=se.get(Z).currentProgram.getUniforms();for(let un=0;un<ft;un++)us.setValue(k,"_gl_DrawID",un),He.render(De[un]/On,hn[un])}else if(G.isInstancedMesh)He.renderInstances($e,st,G.count);else if(Y.isInstancedBufferGeometry){let De=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,hn=Math.min(Y.instanceCount,De);He.renderInstances($e,st,hn)}else He.render($e,st)};function ut(A,B,Y){A.transparent===!0&&A.side===Jt&&A.forceSinglePass===!1?(A.side=Wt,A.needsUpdate=!0,le(A,B,Y),A.side=Kn,A.needsUpdate=!0,le(A,B,Y),A.side=Jt):le(A,B,Y)}this.compile=function(A,B,Y=null){Y===null&&(Y=A),f=it.get(Y),f.init(B),b.push(f),Y.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),A!==Y&&A.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();let Z=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let j=0;j<ue.length;j++){let ye=ue[j];ut(ye,Y,G),Z.add(ye)}else ut(ue,Y,G),Z.add(ue)}),b.pop(),f=null,Z},this.compileAsync=function(A,B,Y=null){let Z=this.compile(A,B,Y);return new Promise(G=>{function ue(){if(Z.forEach(function(j){se.get(j).currentProgram.isReady()&&Z.delete(j)}),Z.size===0){G(A);return}setTimeout(ue,10)}Ne.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let nn=null;function Fn(A){nn&&nn(A)}function Nr(){$t.stop()}function Ga(){$t.start()}let $t=new Jh;$t.setAnimationLoop(Fn),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(A){nn=A,te.setAnimationLoop(A),A===null?$t.stop():$t.start()},te.addEventListener("sessionstart",Nr),te.addEventListener("sessionend",Ga),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(B),B=te.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,B,w),f=it.get(A,b.length),f.init(B),b.push(f),ve.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),F.setFromProjectionMatrix(ve),re=this.localClippingEnabled,W=ge.init(this.clippingPlanes,re),m=Re.get(A,C.length),m.init(),C.push(m),te.enabled===!0&&te.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&lr(ue,B,-1/0,y.sortObjects)}lr(A,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort($,K),xe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,xe&&Ve.addToRenderList(m,A),this.info.render.frame++,W===!0&&ge.beginShadows();let Y=f.state.shadowsArray;Le.render(Y,A,B),W===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,G=m.transmissive;if(f.setupLights(),B.isArrayCamera){let ue=B.cameras;if(G.length>0)for(let j=0,ye=ue.length;j<ye;j++){let _e=ue[j];Fr(Z,G,A,_e)}xe&&Ve.render(A);for(let j=0,ye=ue.length;j<ye;j++){let _e=ue[j];cr(m,A,_e,_e.viewport)}}else G.length>0&&Fr(Z,G,A,B),xe&&Ve.render(A),cr(m,A,B);w!==null&&(D.updateMultisampleRenderTarget(w),D.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(y,A,B),pt.resetDefaultState(),_=-1,x=null,b.pop(),b.length>0?(f=b[b.length-1],W===!0&&ge.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function lr(A,B,Y,Z){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||F.intersectsSprite(A)){Z&&ee.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ve);let j=ne.update(A),ye=A.material;ye.visible&&m.push(A,j,ye,Y,ee.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||F.intersectsObject(A))){let j=ne.update(A),ye=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ee.copy(A.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),ee.copy(j.boundingSphere.center)),ee.applyMatrix4(A.matrixWorld).applyMatrix4(ve)),Array.isArray(ye)){let _e=j.groups;for(let ze=0,ke=_e.length;ze<ke;ze++){let Ie=_e[ze],$e=ye[Ie.materialIndex];$e&&$e.visible&&m.push(A,j,$e,Y,ee.z,Ie)}}else ye.visible&&m.push(A,j,ye,Y,ee.z,null)}}let ue=A.children;for(let j=0,ye=ue.length;j<ye;j++)lr(ue[j],B,Y,Z)}function cr(A,B,Y,Z){let G=A.opaque,ue=A.transmissive,j=A.transparent;f.setupLightsView(Y),W===!0&&ge.setGlobalState(y.clippingPlanes,Y),Z&&Pe.viewport(M.copy(Z)),G.length>0&&ti(G,B,Y),ue.length>0&&ti(ue,B,Y),j.length>0&&ti(j,B,Y),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Fr(A,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new En(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Ri:di,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ue=f.state.transmissionRenderTarget[Z.id],j=Z.viewport||M;ue.setSize(j.z,j.w);let ye=y.getRenderTarget();y.setRenderTarget(ue),y.getClearColor(N),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear(),xe&&Ve.render(Y);let _e=y.toneMapping;y.toneMapping=wi;let ze=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),W===!0&&ge.setGlobalState(y.clippingPlanes,Z),ti(A,Y,Z),D.updateMultisampleRenderTarget(ue),D.updateRenderTargetMipmap(ue),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ie=0,$e=B.length;Ie<$e;Ie++){let je=B[Ie],st=je.object,Vt=je.geometry,He=je.material,De=je.group;if(He.side===Jt&&st.layers.test(Z.layers)){let hn=He.side;He.side=Wt,He.needsUpdate=!0,Wa(st,Y,Z,Vt,He,De),He.side=hn,He.needsUpdate=!0,ke=!0}}ke===!0&&(D.updateMultisampleRenderTarget(ue),D.updateRenderTargetMipmap(ue))}y.setRenderTarget(ye),y.setClearColor(N,P),ze!==void 0&&(Z.viewport=ze),y.toneMapping=_e}function ti(A,B,Y){let Z=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ue=A.length;G<ue;G++){let j=A[G],ye=j.object,_e=j.geometry,ze=Z===null?j.material:Z,ke=j.group;ye.layers.test(Y.layers)&&Wa(ye,B,Y,_e,ze,ke)}}function Wa(A,B,Y,Z,G,ue){A.onBeforeRender(y,B,Y,Z,G,ue),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(y,B,Y,Z,A,ue),G.transparent===!0&&G.side===Jt&&G.forceSinglePass===!1?(G.side=Wt,G.needsUpdate=!0,y.renderBufferDirect(Y,B,Z,G,A,ue),G.side=Kn,G.needsUpdate=!0,y.renderBufferDirect(Y,B,Z,G,A,ue),G.side=Jt):y.renderBufferDirect(Y,B,Z,G,A,ue),A.onAfterRender(y,B,Y,Z,G,ue)}function le(A,B,Y){B.isScene!==!0&&(B=pe);let Z=se.get(A),G=f.state.lights,ue=f.state.shadowsArray,j=G.state.version,ye=Fe.getParameters(A,G.state,ue,B,Y),_e=Fe.getProgramCacheKey(ye),ze=Z.programs;Z.environment=A.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(A.isMeshStandardMaterial?q:S).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",We),ze=new Map,Z.programs=ze);let ke=ze.get(_e);if(ke!==void 0){if(Z.currentProgram===ke&&Z.lightsStateVersion===j)return Oe(A,ye),ke}else ye.uniforms=Fe.getUniforms(A),A.onBeforeCompile(ye,y),ke=Fe.acquireProgram(ye,_e),ze.set(_e,ke),Z.uniforms=ye.uniforms;let Ie=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=ge.uniform),Oe(A,ye),Z.needsLights=wt(A),Z.lightsStateVersion=j,Z.needsLights&&(Ie.ambientLightColor.value=G.state.ambient,Ie.lightProbe.value=G.state.probe,Ie.directionalLights.value=G.state.directional,Ie.directionalLightShadows.value=G.state.directionalShadow,Ie.spotLights.value=G.state.spot,Ie.spotLightShadows.value=G.state.spotShadow,Ie.rectAreaLights.value=G.state.rectArea,Ie.ltc_1.value=G.state.rectAreaLTC1,Ie.ltc_2.value=G.state.rectAreaLTC2,Ie.pointLights.value=G.state.point,Ie.pointLightShadows.value=G.state.pointShadow,Ie.hemisphereLights.value=G.state.hemi,Ie.directionalShadowMap.value=G.state.directionalShadowMap,Ie.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ie.spotShadowMap.value=G.state.spotShadowMap,Ie.spotLightMatrix.value=G.state.spotLightMatrix,Ie.spotLightMap.value=G.state.spotLightMap,Ie.pointShadowMap.value=G.state.pointShadowMap,Ie.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=ke,Z.uniformsList=null,ke}function Me(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Ps.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Oe(A,B){let Y=se.get(A);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function ct(A,B,Y,Z,G){B.isScene!==!0&&(B=pe),D.resetTextureUnits();let ue=B.fog,j=Z.isMeshStandardMaterial?B.environment:null,ye=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Pi,_e=(Z.isMeshStandardMaterial?q:S).get(Z.envMap||j),ze=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ke=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ie=!!Y.morphAttributes.position,$e=!!Y.morphAttributes.normal,je=!!Y.morphAttributes.color,st=wi;Z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(st=y.toneMapping);let Vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,He=Vt!==void 0?Vt.length:0,De=se.get(Z),hn=f.state.lights;if(W===!0&&(re===!0||A!==x)){let Sn=A===x&&Z.id===_;ge.setState(Z,A,Sn)}let ft=!1;Z.version===De.__version?(De.needsLights&&De.lightsStateVersion!==hn.state.version||De.outputColorSpace!==ye||G.isBatchedMesh&&De.batching===!1||!G.isBatchedMesh&&De.batching===!0||G.isBatchedMesh&&De.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&De.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&De.instancing===!1||!G.isInstancedMesh&&De.instancing===!0||G.isSkinnedMesh&&De.skinning===!1||!G.isSkinnedMesh&&De.skinning===!0||G.isInstancedMesh&&De.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&De.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&De.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&De.instancingMorph===!1&&G.morphTexture!==null||De.envMap!==_e||Z.fog===!0&&De.fog!==ue||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ge.numPlanes||De.numIntersection!==ge.numIntersection)||De.vertexAlphas!==ze||De.vertexTangents!==ke||De.morphTargets!==Ie||De.morphNormals!==$e||De.morphColors!==je||De.toneMapping!==st||De.morphTargetsCount!==He)&&(ft=!0):(ft=!0,De.__version=Z.version);let On=De.currentProgram;ft===!0&&(On=le(Z,B,G));let us=!1,un=!1,hr=!1,yt=On.getUniforms(),qn=De.uniforms;if(Pe.useProgram(On.program)&&(us=!0,un=!0,hr=!0),Z.id!==_&&(_=Z.id,un=!0),us||x!==A){Pe.buffers.depth.getReversed()?(oe.copy(A.projectionMatrix),$d(oe),qd(oe),yt.setValue(k,"projectionMatrix",oe)):yt.setValue(k,"projectionMatrix",A.projectionMatrix),yt.setValue(k,"viewMatrix",A.matrixWorldInverse);let vi=yt.map.cameraPosition;vi!==void 0&&vi.setValue(k,V.setFromMatrixPosition(A.matrixWorld)),Be.logarithmicDepthBuffer&&yt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&yt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,un=!0,hr=!0)}if(G.isSkinnedMesh){yt.setOptional(k,G,"bindMatrix"),yt.setOptional(k,G,"bindMatrixInverse");let Sn=G.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),yt.setValue(k,"boneTexture",Sn.boneTexture,D))}G.isBatchedMesh&&(yt.setOptional(k,G,"batchingTexture"),yt.setValue(k,"batchingTexture",G._matricesTexture,D),yt.setOptional(k,G,"batchingIdTexture"),yt.setValue(k,"batchingIdTexture",G._indirectTexture,D),yt.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&yt.setValue(k,"batchingColorTexture",G._colorsTexture,D));let ur=Y.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&Ue.update(G,Y,On),(un||De.receiveShadow!==G.receiveShadow)&&(De.receiveShadow=G.receiveShadow,yt.setValue(k,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(qn.envMap.value=_e,qn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(qn.envMapIntensity.value=B.environmentIntensity),un&&(yt.setValue(k,"toneMappingExposure",y.toneMappingExposure),De.needsLights&&_t(qn,hr),ue&&Z.fog===!0&&be.refreshFogUniforms(qn,ue),be.refreshMaterialUniforms(qn,Z,U,z,f.state.transmissionRenderTarget[A.id]),Ps.upload(k,Me(De),qn,D)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ps.upload(k,Me(De),qn,D),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&yt.setValue(k,"center",G.center),yt.setValue(k,"modelViewMatrix",G.modelViewMatrix),yt.setValue(k,"normalMatrix",G.normalMatrix),yt.setValue(k,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Sn=Z.uniformsGroups;for(let vi=0,xi=Sn.length;vi<xi;vi++){let Pc=Sn[vi];H.update(Pc,On),H.bind(Pc,On)}}return On}function _t(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function wt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,B,Y){se.get(A.texture).__webglTexture=B,se.get(A.depthTexture).__webglTexture=Y;let Z=se.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||Ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){let Y=se.get(A);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Y=0){w=A,L=B,R=Y;let Z=!0,G=null,ue=!1,j=!1;if(A){let _e=se.get(A);if(_e.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(k.FRAMEBUFFER,null),Z=!1;else if(_e.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(_e.__hasExternalTextures)D.rebindTextures(A,se.get(A.texture).__webglTexture,se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ie=A.depthTexture;if(_e.__boundDepthTexture!==Ie){if(Ie!==null&&se.has(Ie)&&(A.width!==Ie.image.width||A.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(j=!0);let ke=se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[B])?G=ke[B][Y]:G=ke[B],ue=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?G=se.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?G=ke[Y]:G=ke,M.copy(A.viewport),O.copy(A.scissor),T=A.scissorTest}else M.copy(ae).multiplyScalar(U).floor(),O.copy(me).multiplyScalar(U).floor(),T=Q;if(Pe.bindFramebuffer(k.FRAMEBUFFER,G)&&Z&&Pe.drawBuffers(A,G),Pe.viewport(M),Pe.scissor(O),Pe.setScissorTest(T),ue){let _e=se.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,Y)}else if(j){let _e=se.get(A.texture),ze=B||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.__webglTexture,Y||0,ze)}_=-1},this.readRenderTargetPixels=function(A,B,Y,Z,G,ue,j){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&j!==void 0&&(ye=ye[j]),ye){Pe.bindFramebuffer(k.FRAMEBUFFER,ye);try{let _e=A.texture,ze=_e.format,ke=_e.type;if(!Be.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Z&&Y>=0&&Y<=A.height-G&&k.readPixels(B,Y,Z,G,Xe.convert(ze),Xe.convert(ke),ue)}finally{let _e=w!==null?se.get(w).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(A,B,Y,Z,G,ue,j){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&j!==void 0&&(ye=ye[j]),ye){let _e=A.texture,ze=_e.format,ke=_e.type;if(!Be.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-Z&&Y>=0&&Y<=A.height-G){Pe.bindFramebuffer(k.FRAMEBUFFER,ye);let Ie=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ie),k.bufferData(k.PIXEL_PACK_BUFFER,ue.byteLength,k.STREAM_READ),k.readPixels(B,Y,Z,G,Xe.convert(ze),Xe.convert(ke),0);let $e=w!==null?se.get(w).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,$e);let je=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Xd(k,je,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ie),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ue),k.deleteBuffer(Ie),k.deleteSync(je),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,Y=0){A.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);let Z=Math.pow(2,-Y),G=Math.floor(A.image.width*Z),ue=Math.floor(A.image.height*Z),j=B!==null?B.x:0,ye=B!==null?B.y:0;D.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,j,ye,G,ue),Pe.unbindTexture()},this.copyTextureToTexture=function(A,B,Y=null,Z=null,G=0){A.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],B=arguments[2],G=arguments[3]||0,Y=null);let ue,j,ye,_e,ze,ke,Ie,$e,je,st=A.isCompressedTexture?A.mipmaps[G]:A.image;Y!==null?(ue=Y.max.x-Y.min.x,j=Y.max.y-Y.min.y,ye=Y.isBox3?Y.max.z-Y.min.z:1,_e=Y.min.x,ze=Y.min.y,ke=Y.isBox3?Y.min.z:0):(ue=st.width,j=st.height,ye=st.depth||1,_e=0,ze=0,ke=0),Z!==null?(Ie=Z.x,$e=Z.y,je=Z.z):(Ie=0,$e=0,je=0);let Vt=Xe.convert(B.format),He=Xe.convert(B.type),De;B.isData3DTexture?(D.setTexture3D(B,0),De=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(D.setTexture2DArray(B,0),De=k.TEXTURE_2D_ARRAY):(D.setTexture2D(B,0),De=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let hn=k.getParameter(k.UNPACK_ROW_LENGTH),ft=k.getParameter(k.UNPACK_IMAGE_HEIGHT),On=k.getParameter(k.UNPACK_SKIP_PIXELS),us=k.getParameter(k.UNPACK_SKIP_ROWS),un=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,st.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,st.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,_e),k.pixelStorei(k.UNPACK_SKIP_ROWS,ze),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ke);let hr=A.isDataArrayTexture||A.isData3DTexture,yt=B.isDataArrayTexture||B.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let qn=se.get(A),ur=se.get(B),Sn=se.get(qn.__renderTarget),vi=se.get(ur.__renderTarget);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let xi=0;xi<ye;xi++)hr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,se.get(A).__webglTexture,G,ke+xi),A.isDepthTexture?(yt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,se.get(B).__webglTexture,G,je+xi),k.blitFramebuffer(_e,ze,ue,j,Ie,$e,ue,j,k.DEPTH_BUFFER_BIT,k.NEAREST)):yt?k.copyTexSubImage3D(De,G,Ie,$e,je+xi,_e,ze,ue,j):k.copyTexSubImage2D(De,G,Ie,$e,je+xi,_e,ze,ue,j);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else yt?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(De,G,Ie,$e,je,ue,j,ye,Vt,He,st.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(De,G,Ie,$e,je,ue,j,ye,Vt,st.data):k.texSubImage3D(De,G,Ie,$e,je,ue,j,ye,Vt,He,st):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,G,Ie,$e,ue,j,Vt,He,st.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,G,Ie,$e,st.width,st.height,Vt,st.data):k.texSubImage2D(k.TEXTURE_2D,G,Ie,$e,ue,j,Vt,He,st);k.pixelStorei(k.UNPACK_ROW_LENGTH,hn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft),k.pixelStorei(k.UNPACK_SKIP_PIXELS,On),k.pixelStorei(k.UNPACK_SKIP_ROWS,us),k.pixelStorei(k.UNPACK_SKIP_IMAGES,un),G===0&&B.generateMipmaps&&k.generateMipmap(De),Pe.unbindTexture()},this.copyTextureToTexture3D=function(A,B,Y=null,Z=null,G=0){return A.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],B=arguments[3],G=arguments[4]||0),vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,Y,Z,G)},this.initRenderTarget=function(A){se.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),Pe.unbindTexture()},this.resetState=function(){L=0,R=0,w=null,Pe.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),n.unpackColorSpace=at._getUnpackColorSpace()}};var ji=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Tr=class extends mn{constructor(e,n,i,s,r,a,o,l,h){super(e,n,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ba=class t extends Cn{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new J,d=new J,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){let C=[],b=f/i,y=0;f===0&&a===0?y=.5/n:f===i&&l===Math.PI&&(y=-.5/n);for(let I=0;I<=n;I++){let L=I/n;u.x=-e*Math.cos(s+L*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+L*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(L+y,1-b),C.push(h++)}c.push(C)}for(let f=0;f<i;f++)for(let C=0;C<n;C++){let b=c[f][C+1],y=c[f][C],I=c[f+1][C],L=c[f+1][C+1];(f!==0||a>0)&&p.push(b,y,L),(f!==i-1||l<Math.PI)&&p.push(y,I,L)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ci=class extends gn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},wl=class extends Ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends wl{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function sa(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Hg(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var ks=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends ks{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*n-i;break;case Oc:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,l=2*i-n;break;case Oc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let h=(i-n)*.5,c=this.valueSize;this._weightPrev=h/(n-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,C=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let I=0;I!==o;++I)r[I]=f*a[c+I]+C*a[h+I]+b*a[l+I]+y*a[u+I];return r}},El=class extends ks{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-n)/(s-n),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},Cl=class extends ks{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(n,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case ha:n=this.InterpolantFactoryMethodDiscrete;break;case al:n=this.InterpolantFactoryMethodLinear;break;case $a:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Hg(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let v=n[u+g];if(v!==n[d+g]||v!==n[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)n[d+p]=n[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)n[l+h]=n[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=al;var es=class extends Wn{constructor(e,n,i){super(e,n,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ha;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Wn{};Rl.prototype.ValueTypeName="color";var Pl=class extends Wn{};Pl.prototype.ValueTypeName="number";var Il=class extends ks{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),h=e*o;for(let c=h+o;h!==c;h+=4)on.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ta=class extends Wn{InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Wn{constructor(e,n,i){super(e,n,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=ha;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Wn{};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],g=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null}}},Gg=new Dl,Ul=class{constructor(e){this.manager=e!==void 0?e:Gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var $l="\\[\\]\\.:\\/",Wg=new RegExp("["+$l+"]","g"),ql="[^"+$l+"]",Xg="[^"+$l.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",ql),qg=/(WCOD+)?/.source.replace("WCOD",Xg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),Jg=new RegExp("^"+$g+qg+Yg+Zg+"$"),Kg=["material","materials","bones","map"],Nl=class{constructor(e,n,i){let s=i||Mt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Mt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(e){let n=Jg.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Nl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);var Ph=new Ct,wa=class{constructor(e,n,i=0,s=1/0){this.ray=new ma(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(e,n=!0,i=[]){return Fl(e,this,i,n),i.sort(Ih),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Fl(e[s],this,i,n);return i.sort(Ih),i}};function Ih(t,e){return t.distance-e.distance}function Fl(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)Fl(r[a],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Yl=(t,e,n,i)=>{t.save(),t.translate(e,n),t.scale(i/30,i/30),t.strokeStyle="#3d7bff",t.lineWidth=5,t.lineCap="butt",t.lineJoin="round",t.beginPath();for(let s=-2;s<3;s++)t.moveTo(-36,s*10.5),t.lineTo(-6,s*10.5);t.stroke(),t.beginPath(),t.moveTo(4,-25),t.bezierCurveTo(46,-25,46,25,4,25),t.closePath(),t.stroke(),t.restore()},su=(t,e,n,i,s)=>{if(s.abb)return Yl(t,e,n,i);t.save();let r=t.globalAlpha;t.globalAlpha=r*.5,Yl(t,e,n,i*.66),t.globalAlpha=r,t.lineWidth=7,t.strokeStyle="#26303a",t.beginPath(),t.arc(e,n,i*1.16,0,6.2832),t.stroke(),t.strokeStyle="#3d7bff",t.beginPath(),t.arc(e,n,i*1.16,-1.5708,-1.5708+6.2832*Math.min(1,s.abp)),t.stroke(),t.restore()},bt=Math.PI,xt="#4d7dff",Je="#8d949c",he="#fff",mt="#ffb400",Pn="#ff4438",Kt="#35d07f",X=(t,e)=>`${t>500?500:400} ${e}px Geist,Helvetica,Arial,sans-serif`,Ft=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),vn=t=>(t=Ft(t),t*t*(3-2*t)),Lt=(t,e,n)=>t+(e-t)*n,xn={it:{telm:"Telefono",chi:"Chi vuoi chiamare?",asc:"Ti ascolto",asc2:"Di\u2019 il nome",fr_:"\xABChiama Marco\xBB",cht:"Chiamo ",uf:["Studio","Casa"],men:"Menu",pk:"Parcheggio",avv:"Avvisi",av1:"Da controllare",av2:"Anabbagliante destro",av3:"Si pu\xF2 guidare. Cambialo appena puoi.",av0:"Nessun avviso",ter:"Tergicristalli",tl:["Automatico","Intermittente","Lento","Veloce"],tp:"Segue la pioggia",lv:["Lava il vetro","Lava i fari"],ok_:"OK",ta:"Auto",giu:"Anna",sta0:"Ti sta chiamando",rf1:"Chiamata rifiutata",rf2:"Messaggio inviato:",rf3:"\xABSto guidando,",rf4:"ti richiamo\xBB",riu:"Riunione",ri0:"Studio, ore 10:30",ris:"Rispondi",rif:"Rifiuta",par:"Partecipa a voce",poi:"Pi\xF9 tardi",mic:"Microfono acceso",mi0:"Microfono spento",chiu:"Riattacca",esc:"Esci",voc:"In marcia solo voce",sos:"SOS",so1:"Tieni premuto",so2:"Chiamata ai soccorsi",so3:"Posizione inviata",km:"km",res:"di autonomia",lim:"km/h",pag:["Viaggio","Radio","Clima","Luci","Guida","Vetri"],modi:["City","Comfort","Sport","Neve","Off-road"],mno:["Recupera di pi\xF9","Dolce e silenziosa","Risposta pronta","Poca spinta","Tutta la presa"],sta:"Fai una pausa",sta2:"Area di sosta tra 6 km",sta3:"Sembri stanco",mal:"Stai bene?",mal2:"Premi OK per rispondere",mal3:"L\u2019auto accosta",mal4:"Chiamata al 112 in corso",gui:"Guidatore",pas:"Passeggero",aria:"Aria",tuc:"Tutta la cabina",spe:"Spenta",onda:"In ascolto",radio:"Radio",arr:"Arrivo",mu:["Radio Citt\xE0","Onda Sud","Jazz Notte","Classica","Notizie 24"],ora:"Ora",cen:"Centro",por:"Porto",aer:"Aeroporto",tieni:"Tieni la destra",dist:"Colonnine sul percorso",dev:"sul percorso",dv2:"2 min in pi\xF9",dv5:"5 min in pi\xF9",sosta:"Sosta aggiunta",lamp:"Anabbagliante destro spento",lamp2:"Cambialo alla prossima sosta",dopo:"Fino all\u2019arrivo ne mancano",vol:"Volume",eme:"Quattro frecce attive",cla:"Clacson",tutto:"Tutto a posto",ok:"Destinazione",casa:"Casa"},en:{telm:"Phone",chi:"Who to call?",asc:"I\u2019m listening",asc2:"Say the name",fr_:"\u201CCall Marco\u201D",cht:"Calling ",uf:["Studio","Home"],men:"Menu",pk:"Parking",avv:"Warnings",av1:"To be checked",av2:"Right dipped headlight",av3:"Safe to drive. Change it soon.",av0:"No warnings",ter:"Wipers",tl:["Automatic","Intermittent","Slow","Fast"],tp:"Follows the rain",lv:["Wash the glass","Wash the headlights"],ok_:"OK",ta:"Auto",giu:"Anna",rf1:"Call declined",rf2:"Message sent:",rf3:"\u201CI\u2019m driving,",rf4:"I\u2019ll call you back\u201D",sta0:"Is calling you",riu:"Meeting",ri0:"Studio, 10:30",ris:"Answer",rif:"Decline",par:"Join by voice",poi:"Later",mic:"Microphone on",mi0:"Microphone off",chiu:"Hang up",esc:"Leave",voc:"Voice only while moving",sos:"SOS",so1:"Keep holding",so2:"Calling emergency services",so3:"Position sent",km:"km",res:"range left",lim:"km/h",pag:["Trip","Radio","Climate","Lights","Drive","Glass"],modi:["City","Comfort","Sport","Snow","Off-road"],mno:["More recovery","Smooth and quiet","Quick response","Gentle push","Full grip"],sta:"Take a break",sta2:"Rest area in 6 km",sta3:"You seem tired",mal:"Are you all right?",mal2:"Press OK to answer",mal3:"The car is pulling over",mal4:"Calling 112",gui:"Driver",pas:"Passenger",aria:"Fan",tuc:"Whole cabin",spe:"Off",onda:"Now playing",radio:"Radio",arr:"Arrival",mu:["City Radio","South Wave","Late Jazz","Classical","News 24"],ora:"Now",cen:"Centre",por:"Harbour",aer:"Airport",tieni:"Keep right",dist:"Charging points on the way",dev:"on the way",dv2:"2 min longer",dv5:"5 min longer",sosta:"Stop added",lamp:"Right low beam is out",lamp2:"Replace it at the next stop",dopo:"Distance to destination",vol:"Volume",eme:"Hazard lights on",cla:"Horn",tutto:"All fine",ok:"Destination",casa:"Home"}},Gs=!0,tu=468,Ra=[502,816,34],Xn=(t,e,n,i,s)=>{t.save(),t.translate(e,n),t.scale(i,i),t.strokeStyle=t.fillStyle=s,t.lineWidth=.15,t.lineJoin="round",t.beginPath(),t.moveTo(0,-.85),t.lineTo(.98,.8),t.lineTo(-.98,.8),t.closePath(),t.stroke(),t.fillRect(-.085,-.3,.17,.58),t.fillRect(-.085,.42,.17,.17),t.restore()},ru=(t,e,n,i,s,r)=>{t.font=X(500,i*.56);let a=i*1.34+t.measureText(s).width+i*.34;t.fillStyle=r?xt:"rgba(5,6,7,.72)",t.fillRect(e-a,n,a,i),t.strokeStyle=r?he:"#dfe4e8",t.lineWidth=i*.045,t.beginPath(),t.arc(e-a+i*.62,n+i/2,i*.36,0,7),t.stroke(),t.fillStyle=he,t.textBaseline="middle",t.textAlign="center",t.font=X(700,i*.31),t.fillText("OK",e-a+i*.62,n+i*.525),t.textAlign="left",t.font=X(500,i*.56),t.fillText(s,e-a+i*1.16,n+i*.53),t.textBaseline="alphabetic"};var fi=(t,e=12)=>{let n=[];for(let i=0;i<t.length-1;i++){let s=t[Math.max(0,i-1)],r=t[i],a=t[i+1],o=t[Math.min(t.length-1,i+2)],l=Math.max(2,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/e));for(let h=0;h<l;h++){let c=h/l,u=c*c,d=u*c;n.push([0,1].map(p=>.5*(2*r[p]+(a[p]-s[p])*c+(2*s[p]-5*r[p]+4*a[p]-o[p])*u+(3*r[p]-s[p]-3*a[p]+o[p])*d)))}}return n.push(t[t.length-1]),Cr(n)},Cr=t=>{let e=[0];for(let n=1;n<t.length;n++)e.push(e[n-1]+Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]));return t.s=e,t.L=e[e.length-1],t.n=t.map((n,i)=>{let s=t[Math.max(0,i-1)],r=t[Math.min(t.length-1,i+1)],a=Math.hypot(r[0]-s[0],r[1]-s[1])||1;return[(r[1]-s[1])/a,-(r[0]-s[0])/a]}),t},Ii=(t,e)=>{e=Ft(e,0,t.L-.01);let n=0,i=t.s.length-1;for(;i-n>1;){let a=n+i>>1;t.s[a]<=e?n=a:i=a}let s=(e-t.s[n])/(t.s[i]-t.s[n]||1),r=[Lt(t.n[n][0],t.n[i][0],s),Lt(t.n[n][1],t.n[i][1],s)];return{x:Lt(t[n][0],t[i][0],s),y:Lt(t[n][1],t[i][1],s),h:Math.atan2(-r[1],r[0]),n:r}},au=(t,e)=>Cr(t.map((n,i)=>{let s=e(t.s[i]);return[n[0]+t.n[i][0]*s,n[1]+t.n[i][1]*s]})),jg=(t,e,n)=>{let i=[];return t.forEach((s,r)=>{t.s[r]>=e&&t.s[r]<=n&&i.push(s)}),Cr(i)},ou=t=>()=>(t=t*16807%2147483647)/2147483647,Ws=fi([[-900,-4200],[-700,-2600],[-120,-1500],[0,-500],[0,600],[-120,1700],[-700,2900],[-1100,4600],[-900,7e3]]),Ia=Ws.s[Ws.findIndex(t=>t[1]>=0)],Pa=Ia,Ql=t=>t.map(([e,n])=>{let i=Ii(Ws,Ia+e);return[i.x+i.n[0]*n,i.y+i.n[1]*n]}),lu=fi(Ql([[-190,7.6],[-110,9.6],[-30,17],[50,31],[120,50]]),5),jl=fi([...Ql([[120,50],[185,80],[250,134],[330,240],[470,490]]),[1e3,900],[1700,1900],[2300,3600]],7),cu=fi([...Ql([[120,50],[190,64],[270,72],[420,96]]),[150,1e3],[420,1900],[700,3300],[600,5200]],7),ev=jg(au(Ws,t=>4.2+3.4*vn((t-Ia+1e3)/320)),0,Ia-196),tv=(...t)=>{let e=[];return t.forEach(n=>n.forEach(i=>{let s=e[e.length-1];(!s||Math.hypot(s[0]-i[0],s[1]-i[1])>1.5)&&e.push(i)})),Cr(e)},Zl=tv(ev,lu,jl),ln=(()=>{let t=0,e=1e9;return Zl.forEach((n,i)=>{let s=Math.hypot(n[0]-14,n[1]);s<e&&(e=s,t=i)}),Zl.s[t]})(),hu=(t,e,n)=>{let i=ou(t),s=[];for(let r=0;r<34;r++){let a=e+(i()-.5)*9e3,o=n+(i()-.5)*12e3,l=i()*6.28,h=[[a,o]];for(let c=0;c<4;c++)l+=(i()-.5)*1.1,a+=Math.cos(l)*900,o+=Math.sin(l)*900,h.push([a,o]);s.push(fi(h,60))}return s},Rn=(t,e,n,i)=>{let s=ou(i),r=[];for(let a=0;a<11;a++){let o=a/11*6.283,l=n*(.65+.6*s());r.push([t+Math.cos(o)*l,e+Math.sin(o)*l*1.2])}return r.push(r[0]),fi(r,n/8)},uu=[{perc:Zl,strade:[[Ws,22]],rampe:[[lu,7.5],[jl,7.5],[cu,7.5]],minori:hu(77,0,600),fiume:fi([[-5200,-3e3],[-2600,-1900],[-1500,-300],[-1700,1500],[-2900,3200],[-3e3,7200]],50),parchi:[Rn(1500,-900,620,5),Rn(-3300,300,800,9),Rn(1500,4100,900,31)],case:[Rn(1500,1400,900,12),Rn(900,2900,700,3),Rn(-900,-3400,900,44)],nomi:[[2300,1500,"por"],[1250,3600,"aer"],[-1900,3900,"cen"]]}];{let t=fi([[1200,-6e3],[700,-4e3],[900,-2300],[300,-600],[-300,1200],[0,3e3],[900,4700],[1e3,7200]],20);uu.push({perc:au(t,()=>5),strade:[[t,22]],rampe:[],minori:hu(913,300,600),fiume:fi([[5200,-5e3],[3200,-3100],[2500,-900],[2900,1600],[2300,3700],[3e3,7600]],50),parchi:[Rn(-1700,-1800,800,15),Rn(-2300,2700,900,6),Rn(1700,1500,560,8)],case:[Rn(2100,-2700,600,21),Rn(-1500,700,600,24),Rn(1900,5e3,800,9)],nomi:[],staz:[2700,4900,7e3]})}var t1=(()=>{let t=[];for(let e=0;e<=220;e+=10)t.push(e);return t})();var nv=(t,e,n,i,s,r=he)=>{t.save(),t.translate(e,n),t.scale(i,i),t.lineWidth=.1,t.strokeStyle=t.fillStyle=r,t.lineJoin="miter",t.beginPath(),s==="dr"?(t.moveTo(0,.5),t.lineTo(0,-.28)):s==="sv"&&(t.moveTo(-.22,.5),t.lineTo(-.22,.14),t.lineTo(.2,-.28)),t.stroke(),t.beginPath(),s==="dr"?(t.moveTo(-.3,-.16),t.lineTo(0,-.55),t.lineTo(.3,-.16)):(t.translate(.2,-.28),t.rotate(bt/4),t.moveTo(-.29,.08),t.lineTo(0,-.32),t.lineTo(.29,.08)),t.fill(),t.restore()},du=(t,e,n,i,s,r)=>{t.save(),t.translate(e,n),t.strokeStyle=t.fillStyle=r,t.lineWidth=i*.035,t.beginPath(),t.rect(0,-i*.25,i,i*.5),t.stroke(),t.fillRect(i*1.03,-i*.09,i*.045,i*.18),t.fillRect(i*.07,-i*.18,i*.86*Math.max(.05,s),i*.36),t.restore()};var iv=(t,e,n,i,s)=>{t.save(),t.translate(e,n),t.scale(i,i),t.lineJoin="round",t.lineWidth=.0085,t.strokeStyle="#cfd4d9",t.beginPath(),t.moveTo(-.56,.12),t.bezierCurveTo(-.56,-.06,-.5,-.1,-.42,-.12),t.lineTo(-.3,-.36),t.bezierCurveTo(-.27,-.42,.27,-.42,.3,-.36),t.lineTo(.42,-.12),t.bezierCurveTo(.5,-.1,.56,-.06,.56,.12),t.lineTo(.56,.3),t.lineTo(-.56,.3),t.closePath(),t.stroke(),t.beginPath(),t.moveTo(-.36,-.12),t.lineTo(-.26,-.31),t.lineTo(.26,-.31),t.lineTo(.36,-.12),t.closePath(),t.stroke(),t.beginPath(),t.moveTo(-.28,.2),t.lineTo(.28,.2),t.stroke();let r=t.createRadialGradient(.4,.05,0,.4,.05,.36);r.addColorStop(0,"rgba(255,244,205,.75)"),r.addColorStop(1,"rgba(255,244,205,0)"),t.fillStyle=r,t.fillRect(-.02,-.4,.9,.9),t.fillStyle="#fff6d8",t.beginPath(),t.arc(.4,.05,.075,0,7),t.fill(),t.lineWidth=.012,t.strokeStyle=mt,t.beginPath(),t.arc(-.4,.05,.085,0,7),t.stroke(),t.lineWidth=.009,t.beginPath(),t.arc(-.4,.05,.085+.1*s,0,7),t.globalAlpha=1-s,t.stroke(),t.restore()},Jl=(t,e,n,i,s,r)=>{if(t.save(),t.globalAlpha*=r,e===5){nc(t,n,i,19,s,0),t.restore();return}t.translate(n,i),t.strokeStyle=t.fillStyle=s,t.lineWidth=2.4,t.lineCap="butt",t.lineJoin="miter";let a=(...l)=>{t.beginPath(),l.forEach((h,c)=>c?t.lineTo(...h):t.moveTo(...h)),t.stroke()},o=(l,h,c,u=0,d=7,p)=>{t.beginPath(),t.arc(l,h,c,u,d),p?t.fill():t.stroke()};if(e===0)a([-12,19],[-12,4],[12,-4],[12,-10]),o(12,-15,5),o(-12,19,2.6,0,7,1);else if(e===1){o(0,-2,3,0,7,1),a([0,1],[0,20]);for(let l of[10,18])o(0,-2,l,-.8,.8),o(0,-2,l,bt-.8,bt+.8)}else if(e===2){a([-5,6],[-5,-16]),a([5,6],[5,-16]),o(0,-16,5,bt,0),o(0,12,8,-.9,bt+.9),o(0,12,3.6,0,7,1),a([0,9],[0,-8]);for(let l of[-12,-5,2])a([10,l],[16,l])}else e===3?(t.beginPath(),t.moveTo(-10,2),t.arc(0,-6,12,2.3,.84),t.lineTo(5,11),t.lineTo(-5,11),t.closePath(),t.stroke(),a([-5,16],[5,16])):(o(0,0,19),o(0,0,5),a([-19,0],[-5,0]),a([5,0],[19,0]),a([0,5],[0,19]));t.restore()},ns={radio:0,vol:10,clima:{i:0,v:[21,20.5,3]},luci:{i:0,v:[0,0,0]},luce:[0,0],modo:1},nu=["89,3","94,7","98,1","101,5","105,2"],Hs=(t,e,n,i,s)=>{s&&(t.fillStyle=xt,t.fillRect(-20,e,i+54,n))},sv=(t,e,n,i,s)=>{t.save(),t.translate(e,n),t.scale(i,i),t.lineWidth=.0095,t.lineJoin="round";let r=(a,o,l,h,c)=>{t.beginPath(),t.roundRect(a,o,l,h,c)};for(let[a,o]of[[0,-.2],[1,.2]]){let l=s[a];if(l>0){let h=t.createRadialGradient(o,-.02,0,o,-.02,.46);h.addColorStop(0,`rgba(255,214,150,${.95*l})`),h.addColorStop(.55,`rgba(255,196,120,${.35*l})`),h.addColorStop(1,"rgba(255,190,110,0)"),t.save(),r(-.42,-.62,.84,1.24,.2),t.clip(),t.fillStyle=h,t.fillRect(-.5,-.7,1,1.4),t.restore()}}t.strokeStyle="#cfd4d9",r(-.42,-.62,.84,1.24,.2),t.stroke(),t.beginPath(),t.moveTo(-.36,-.33),t.quadraticCurveTo(0,-.47,.36,-.33),t.stroke();for(let a of[-.2,.2])r(a-.12,-.12,.24,.25,.05),t.stroke(),r(a-.12,.13,.24,.075,.035),t.stroke();r(-.32,.34,.64,.18,.05),t.stroke(),t.beginPath(),t.arc(-.2,-.235,.07,0,7),t.stroke(),t.restore()},rv=[(t,e,n,i,s,r)=>{r(n.ok,0,152,X(400,36),Je),r(n.por,0,226,X(700,76)),r(i.arrivo||"12:10",0,308,X(400,62)),r(i.mancano+" km",e,308,X(400,62),he,"right"),t.fillStyle="#2a3036",t.fillRect(0,350,e,3),r(n.onda,0,412,X(400,36),Je),r(n.mu[s.radio],0,474,X(700,52)),r("FM "+nu[s.radio],0,528,X(400,36),"#c4cad0")},(t,e,n,i,s,r)=>{n.mu.forEach((a,o)=>{let l=108+o*72,h=o===s.radio;Hs(t,l,68,e,h),r(a,0,l+49,X(h?700:400,44),h?he:"#b5bcc3"),r(nu[o],e,l+48,X(400,36),h?he:Je,"right")}),r(n.vol,0,516,X(400,34),Je),t.fillStyle="#2a3036",t.fillRect(150,496,e-230,16),t.fillStyle=he,t.fillRect(150,496,(e-230)*s.vol/30,16),r(Math.round(s.vol),e,518,X(700,42),he,"right")},(t,e,n,i,s,r,a)=>{let{i:o,v:l}=s.clima;[[n.gui,0],[n.pas,1]].forEach(([h,c])=>{let u=112+c*152;Hs(t,u,144,e,o===c),r(h,0,u+88,X(400,42),o===c?he:"#b5bcc3"),r(a(l[c],1)+"\xB0",e,u+106,X(700,104),he,"right")}),Hs(t,416,124,e,o===2),r(n.aria,0,492,X(400,42),o===2?he:"#b5bcc3");for(let h=0;h<7;h++){t.fillStyle=h<l[2]?he:o===2?"rgba(255,255,255,.28)":"#2a3036";let c=22+h*7;t.fillRect(e-268+h*39,506-c,28,c)}},(t,e,n,i,s,r)=>{let{i:a,v:o}=s.luci;sv(t,92,326,262,s.luce),[n.tuc,n.gui,n.pas].forEach((l,h)=>{let c=112+h*146,u=a===h;t.save(),t.beginPath(),t.rect(226,0,900,700),t.clip(),Hs(t,c,138,e,u),t.restore(),r(l,250,c+58,X(u?700:500,40),u?he:"#b5bcc3");for(let d=0;d<5;d++)t.fillStyle=d<o[h]?u?he:"#ffd696":u?"rgba(255,255,255,.28)":"#2a3036",t.fillRect(250+d*80,c+84,70,18)})},(t,e,n,i,s,r)=>{n.modi.forEach((a,o)=>{let l=108+o*89,h=o===s.modo;Hs(t,l,84,e,h),tc(t,o,34,l+42,23,h?he:Je),r(a,84,l+57,X(h?700:500,44),h?he:"#b5bcc3"),h&&r(n.mno[o],e,l+55,X(400,30),he,"right")})},(t,e,n,i,s,r)=>{let a=s.terg||i.terg||ec;[3,2,1,0,4,5].forEach((o,l)=>{let h=l===a.i,c=(l>3?122:106)+l*72,u=l>3,d=u&&a.lava>0&&a.che===(l===4?"vetro":"fari");if(Hs(t,c,68,e,h),d&&(t.fillStyle=Kt,t.fillRect(-20,c,(e+54)*(1-a.lava/2.6),68)),r(u?n.lv[l-4]:n.tl[o],0,c+48,X(h||!u&&o===a.liv?700:400,42),h||!u&&o===a.liv?he:"#b5bcc3"),u)r("OK",e,c+47,X(700,34),h?he:Je,"right");else if(o)for(let p=0;p<3;p++)t.fillStyle=p<o?he:h?"rgba(255,255,255,.28)":"#2a3036",t.fillRect(e-(3-p)*40,c+42-p*8,31,14+p*8);else o===a.liv&&r(n.tp,e,c+46,X(400,28),h?he:Je,"right")}),t.fillStyle="#2a3036",t.fillRect(0,401,e,3)}],ec={i:3,liv:0,fP:0,fase:0,lava:0,che:""},tc=(t,e,n,i,s,r)=>{if(t.save(),t.translate(n,i),t.scale(s,s),t.strokeStyle=t.fillStyle=r,t.lineWidth=.085,t.lineJoin="miter",t.lineCap="butt",t.beginPath(),e===0)t.rect(-.9,-.2,.55,1.1),t.rect(-.25,-.9,.6,1.8),t.rect(.45,.1,.5,.8),t.stroke();else if(e===1){for(let a of[-.45,.05,.55])t.moveTo(-.95,a),t.bezierCurveTo(-.5,a-.5,-.35,a-.5,0,a),t.bezierCurveTo(.35,a+.5,.5,a+.5,.95,a);t.stroke()}else if(e===2){for(let a of[-.75,-.1,.55])t.moveTo(a-.2,-.75),t.lineTo(a+.42,0),t.lineTo(a-.2,.75);t.stroke()}else if(e===3){for(let a=0;a<6;a++)t.save(),t.rotate(a*bt/3),t.moveTo(0,0),t.lineTo(0,-.95),t.moveTo(-.25,-.85),t.lineTo(0,-.58),t.lineTo(.25,-.85),t.restore();t.stroke()}else t.moveTo(-1,.75),t.lineTo(-.3,-.55),t.lineTo(.12,.2),t.lineTo(.42,-.25),t.lineTo(1,.75),t.closePath(),t.stroke();t.restore()},nc=(t,e,n,i,s,r)=>{t.save(),t.translate(e,n),t.scale(i,i),t.strokeStyle=t.fillStyle=s,t.lineWidth=.095,t.lineCap="butt",t.lineJoin="miter",t.beginPath(),t.moveTo(-1.05,-.42),t.quadraticCurveTo(0,-.95,1.05,-.42),t.lineTo(.72,.62),t.quadraticCurveTo(0,.36,-.72,.62),t.closePath(),t.stroke();let a=-bt/2+.95*Math.sin(r*2*bt);t.beginPath(),t.moveTo(0,.46),t.lineTo(Math.cos(a)*.98,.46+Math.sin(a)*.98),t.stroke(),t.beginPath(),t.arc(0,.46,.09,0,7),t.fill(),t.restore()},Er=(t,e,n,i,s,r=.095)=>{t.save(),t.translate(e,n),t.scale(i,i),t.rotate(-.75),t.strokeStyle=s,t.lineWidth=r,t.lineJoin="miter",t.beginPath(),t.moveTo(-1,.05),t.bezierCurveTo(-.85,-.5,.85,-.5,1,.05),t.lineTo(1,.36),t.lineTo(.54,.36),t.lineTo(.46,0),t.lineTo(-.46,0),t.lineTo(-.54,.36),t.lineTo(-1,.36),t.closePath(),t.stroke(),t.restore()},fu=(t,e)=>{let n=s=>s.split(":").reduce((r,a)=>r*60+ +a,0),i=n(e)-n(t||e);return i<60?i+" min":Math.floor(i/60)+" h "+String(i%60).padStart(2,"0")+" min"},iu=(t,e)=>t.chi===void 0?e.giu:typeof t.chi=="number"?e.uf[t.chi]:t.chi,pu=(t,e)=>t.t<0?e.cht+iu(t,e):iu(t,e)+" "+Kl(t.t),Kl=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0"),Ar=t=>2002-t,ic=(t,e,n,i,s)=>{t.save(),t.translate(e,n),t.scale(i,i),t.strokeStyle=s,t.lineWidth=.055,t.lineJoin=t.lineCap="round",t.beginPath(),t.moveTo(-.75,-.25),t.lineTo(.5,-.25),t.lineTo(.5,.35),t.quadraticCurveTo(.5,.8,.05,.8),t.lineTo(-.3,.8),t.quadraticCurveTo(-.75,.8,-.75,.35),t.closePath(),t.moveTo(.5,-.08),t.quadraticCurveTo(1,-.1,.95,.2),t.quadraticCurveTo(.9,.45,.5,.42);for(let r of[-.45,-.12,.2])t.moveTo(r,-.5),t.bezierCurveTo(r-.15,-.68,r+.15,-.75,r,-.95);t.stroke(),t.restore()},sc=(t,e,n,i,s,r,a,o=1)=>{t.save(),t.beginPath(),t.rect(e,n-s,i,s*2),t.clip(),t.strokeStyle=a,t.lineWidth=4,t.lineJoin="round",t.beginPath();let l=[[0,0],[.3,0],[.38,-.18],[.46,0],[.52,.12],[.58,-.9],[.65,.55],[.71,0],[.84,-.22],[.94,0],[1,0]],h=-(r*.9%1)*170-170,c=Math.floor(r*.9)-1;for(;h<i;){let u=170*(o?[1,.62,1.3,.8][(c%4+4)%4]:1);l.forEach(([d,p],g)=>t.lineTo(e+h+d*u,n+p*s*.6)),h+=u,c++}t.stroke(),t.restore()};function av(t,e,n,i,s,r,a){let o=uu[r.leg],l=vn(r.zoom),h=Ii(o.perc,r.s),c=r.leg?1:vn(1-(ln-r.s-20)/380),u=l<.02?r.alto||5200:Math.exp(Lt(Math.log(r.alto||5200),Math.log(Lt(330,125,c)),l)),d=Lt(bt/2,.56,vn((l-.25)/.75)),p=h.h*vn(l*1.6),g=s*Lt(1.55,1.25,l),v=e+i*(r.cx??.5),m=n+s*Lt(.52,.5,l),f=[Math.sin(p),Math.cos(p)],C=[Math.cos(p),-Math.sin(p)],b=Lt(r.av??900,Lt(140,54,c),l),y=h.x+Math.sin(h.h)*b*l+(1-l)*f[0]*b,I=h.y+Math.cos(h.h)*b*l+(1-l)*f[1]*b,L=-u*Math.cos(d),R=u*Math.sin(d),w=Math.sin(d),_=Math.cos(d),x=(P,E)=>{let z=P-y,U=E-I,$=z*C[0]+U*C[1],K=z*f[0]+U*f[1]-L,ae=K*_+R*w;return[$,ae,K*w-R*_]},M=P=>[v+g*P[0]/P[1],m-g*P[2]/P[1]],O=6;t.save(),t.beginPath(),t.rect(e,n,i,s),t.clip(),t.fillStyle="#12181d",t.fillRect(e,n,i,s);let T=(P,E)=>{let z=P.map(U=>x(...U)).filter(U=>U[1]>O).map(M);z.length<3||(t.fillStyle=E,t.beginPath(),z.forEach((U,$)=>$?t.lineTo(...U):t.moveTo(...U)),t.fill())},N=(P,E,z,U=1,$=0,K=0,ae=1e9)=>{t.fillStyle=z;let me=[],Q=[],F=()=>{me.length>1&&(t.beginPath(),me.forEach((W,re)=>re?t.lineTo(...W):t.moveTo(...W)),Q.reverse().forEach(W=>t.lineTo(...W)),t.fill()),me=[],Q=[]};for(let W=0;W<P.length;W++){if(P.s[W]<K||P.s[W]>ae){F();continue}let re=P.n[W],oe=P[W][0]+re[0]*$,ve=P[W][1]+re[1]*$,V=x(oe,ve);if(V[1]<O||V[1]>u*9){F();continue}let ee=Math.max(E/2,U/2*V[1]/g),pe=x(oe+re[0]*ee,ve+re[1]*ee),xe=x(oe-re[0]*ee,ve-re[1]*ee);if(pe[1]<O||xe[1]<O){F();continue}me.push(M(pe)),Q.push(M(xe))}F()};if(o.parchi.forEach(P=>T(P,"#15261d")),o.case.forEach(P=>T(P,"#1a1f25")),N(o.fiume,150,"#14304c",5),t.globalAlpha=1-.6*l,o.minori.forEach((P,E)=>N(P,E%5?7:12,E%5?"#36404a":"#4a5560",E%5?2:3.6)),t.globalAlpha=1,o.rampe.forEach(([P,E])=>N(P,E+3,"#0a0d10",7)),o.strade.forEach(([P,E])=>N(P,E+4,"#0a0d10",11)),o.rampe.forEach(([P,E])=>N(P,E,"#66727e",5)),o.strade.forEach(([P,E])=>N(P,E,"#66727e",9)),l>.35){let P=Ft((l-.35)/.3);t.globalAlpha=P;let E=o.strade[0][0],z=r.leg?r.s:r.s+(Pa-ln);for(let U of[-3.7,3.7])for(let $=Math.floor((z-60)/18)*18;$<z+520;$+=18){let K=Ii(E,$),ae=Ii(E,$+7);N(Cr([[K.x,K.y],[ae.x,ae.y]]),.42,"#e6eaee",.8,U)}N(E,.4,"#e6eaee",.8,-10.2,z-100,z+700),r.leg||(N(E,.4,"#e6eaee",.8,10.2,z-100,Pa-190),N(E,.4,"#e6eaee",.8,10.2,Pa+30,z+700)),t.globalAlpha=1}N(o.perc,Lt(3,3.4,l),r.rosa||xt,9,0,r.s,r.fine||1e9),l<.6&&o.staz&&r.staz>0&&(t.globalAlpha=Ft(r.staz)*(1-l),o.staz.forEach((P,E)=>{let z=Ii(o.perc,P),[U,$]=M(x(z.x,z.y)),K=r.scelta===E;t.fillStyle=K?he:"#2a3036",t.beginPath(),t.arc(U,$,K?31:25,0,7),t.fill(),t.lineWidth=4,t.strokeStyle="#0a0d10",t.stroke(),t.fillStyle=K?"#000":he,t.font=X(700,K?36:30),t.textAlign="center",t.textBaseline="middle",t.fillText(E+1,U,$+2)}),t.globalAlpha=1),l<.5&&o.nomi.length&&r.nomi&&(t.globalAlpha=1-l*2,t.font=X(500,30),t.fillStyle="#c4cad0",t.textAlign="center",o.nomi.forEach(([P,E,z])=>{let[U,$]=M(x(P,E));U>e+70&&U<e+i-90&&$>n+34&&$<n+s-20&&t.fillText(a[z],U,$)}),t.globalAlpha=1);{let P=Lt(13,2.6,l)*Math.max(1,u/(l<.5?430:105)*(l<.5,1)),E=[[0,1.5],[1,-1],[0,-.45],[-1,-1]].map(([z,U])=>{let $=Math.sin(h.h),K=Math.cos(h.h);return x(h.x+(z*K+U*$)*P,h.y+(-z*$+U*K)*P)});E.every(z=>z[1]>1)&&(t.beginPath(),E.map(M).forEach((z,U)=>U?t.lineTo(...z):t.moveTo(...z)),t.closePath(),t.lineWidth=7,t.strokeStyle="#0a0d10",t.stroke(),t.fillStyle=he,t.fill())}if(l>.3){let P=m-g*Math.tan(d)*-1*-1,E=t.createLinearGradient(0,n,0,n+s*.34);E.addColorStop(0,`rgba(6,8,10,${l})`),E.addColorStop(1,"rgba(6,8,10,0)"),t.fillStyle=E,t.fillRect(e,n,i,s*.34)}if(l>.6&&r.cart){t.globalAlpha=Ft((l-.6)/.3)*r.cart;let P=[[Ii(Ws,Pa+130),"cen",0,-6],[Ii(cu,95),"aer",0,0],[Ii(jl,62),"por",1,5]].map(([E,z,U,$])=>{let K=x(E.x+E.n[0]*$,E.y+E.n[1]*$);if(K[1]<40)return;let[ae,me]=M(K),Q=Ft(130/K[1],.8,1.05);t.font=X(700,42*Q);let F=t.measureText(a[z]).width+40*Q;return{n:z,on:U,x:ae,y:me,z:Q,ww:F,lx:ae,yy:Math.max(n+s*.1,me-120*Q)}}).filter(Boolean);for(let E=0;E<12;E++)for(let z=0;z<P.length-1;z++){let U=P[z],$=P[z+1],K=(U.ww+$.ww)/2+12-($.lx-U.lx);K>0&&Math.abs(U.yy-$.yy)<80&&(U.lx-=K/2,$.lx+=K/2)}P.forEach(({on:E,x:z,y:U,lx:$,yy:K})=>{t.strokeStyle=E?xt:"#aab2ba",t.lineWidth=4,t.beginPath(),t.moveTo(z,U),t.lineTo($,K),t.stroke()}),P.forEach(({n:E,on:z,z:U,ww:$,lx:K,yy:ae})=>{let me=64*U;t.fillStyle=z?xt:"#2a3036",t.fillRect(K-$/2,ae-me/2,$,me),t.font=X(700,42*U),t.fillStyle=he,t.textAlign="center",t.textBaseline="middle",t.fillText(a[E],K,ae+2)}),t.globalAlpha=1}t.restore()}function mu(t,e,n,i,s){let r=i.dist>0?58+105*(1-Math.exp(-i.dist/330)):Math.max(-40,58-(i.oltre||0)*.32),a=52,o=1e3,l=14,h=3.7,c=o*l/(n+40-a),u=430,d=[-5.55,1.85,5.55],p=[2,1,1],g=[[-1,120],[.16,260],[1,92]],v=(T,N)=>{let P=N-r;if(P<=0)return 0;let[E,z]=g[T],U=z*.75;return E*(P<U?P*P/(2*z):U*U/(2*z)+(P-U)*U/z)},m=c+12-r>0?v(2,c+12)*.75:0,f=(T,N)=>[e/2+o*(T-m)/N,a+o*l/N],C=[];for(let T=c;T<u;T*=1.045)C.push(T);t.save(),t.beginPath(),t.rect(0,0,e,n),t.clip();let b=t.createLinearGradient(0,0,0,n);b.addColorStop(0,"#050607"),b.addColorStop(.4,"#10161a"),b.addColorStop(1,"#12181d"),t.fillStyle=b,t.fillRect(0,0,e,n);let y=(T,N,P,E=c,z=u)=>{let U=[],$=[];for(let K of C)K>=E&&K<=z&&(U.push(f(T(K),K)),$.push(f(N(K),K)));U.length<2||(t.fillStyle=P,t.beginPath(),U.forEach((K,ae)=>ae?t.lineTo(...K):t.moveTo(...K)),$.reverse().forEach(K=>t.lineTo(...K)),t.fill())},I=(T,N)=>P=>d[T]+N*p[T]*h/2+v(T,P);for(let T of[0,1,2])y(N=>I(T,-1)(N)-.5,N=>I(T,1)(N)+.5,T===2?"#4b5560":"#3a434c");let L=(T,N,P,E,z)=>y(U=>T(U)-N/2,U=>T(U)+N/2,P,E,z);y(T=>I(2,-1)(T)+.18,T=>I(2,1)(T)-.18,xt),L(I(0,-1),.3,"#dfe4e8"),L(I(2,1),.3,"#fff"),L(I(0,1),.3,"#dfe4e8",r+2),L(I(1,-1),.3,"#dfe4e8",r+2),L(I(1,1),.3,"#dfe4e8",r+2),L(I(2,-1),.3,"#fff",r+2);let R=(i.s||0)*.9%12;for(let[T,N]of[[P=>d[0]+v(0,P),u],[I(0,1),r],[I(1,1),r]])for(let P=c-12+(12-R);P<Math.min(N,300);P+=12){let E=Math.max(c,P),z=Math.min(N,P+5);if(z<=E)continue;let U=[f(T(E)-.13,E),f(T(E)+.13,E),f(T(z)+.13,z),f(T(z)-.13,z)];t.fillStyle="#dfe4e8",t.beginPath(),U.forEach(($,K)=>K?t.lineTo(...$):t.moveTo(...$)),t.fill()}let w=(i.s||0)*.55%22;for(let T=c+4-w+22;T<230;T+=22){let N=I(2,0),P=2.6,E=[[0,P],[1,0],[.45,0],[.45,-P],[-.45,-P],[-.45,0],[-1,0]].map(([z,U])=>f(N(T+U)+z,Math.max(c*.8,T+U)));t.globalAlpha*=1,t.fillStyle="rgba(255,255,255,.85)",t.beginPath(),E.forEach((z,U)=>U?t.lineTo(...z):t.moveTo(...z)),t.fill()}let _=Math.max(r+46,c+22),x=t.globalAlpha,M=[["cen",0],["aer",1],["por",2]].map(([T,N])=>{let[P,E]=f(I(N,0)(_),_),z=N===2;t.font=X(700,z?66:46);let U=t.measureText(s[T]).width+(z?56:40);return{n:T,on:z,x:P,y:E,ww:U,hh:z?96:70,lx:P}});for(let T=0;T<14;T++)for(let N=0;N<2;N++){let P=M[N],E=M[N+1],z=(P.ww+E.ww)/2+26-(E.lx-P.lx);z>0&&(P.lx-=z/2,E.lx+=z/2)}M.forEach(T=>{T.lx=Ft(T.lx,T.ww/2+30,e-T.ww/2-30),T.ly=Math.max(T.hh/2+18,T.y-128),t.strokeStyle=T.on?he:"#7b858e",t.lineWidth=4,t.beginPath(),t.moveTo(T.x,T.y),t.lineTo(T.lx,T.ly),t.stroke()}),M.forEach(({n:T,on:N,ww:P,hh:E,lx:z,ly:U})=>{t.fillStyle=N?xt:"#262d33",t.fillRect(z-P/2,U-E/2,P,E),N&&(t.strokeStyle=he,t.lineWidth=4,t.strokeRect(z-P/2,U-E/2,P,E)),t.font=X(700,N?66:46),t.fillStyle=N?he:"#aab2ba",t.textAlign="center",t.textBaseline="middle",t.fillText(s[T],z,U+3)});{let T=c+7,N=I(2,0),P=[[0,4.2],[1.5,-2.4],[0,-1.2],[-1.5,-2.4]].map(([E,z])=>f(N(T+z)+E,T+z));t.beginPath(),P.forEach((E,z)=>z?t.lineTo(...E):t.moveTo(...E)),t.closePath(),t.lineWidth=10,t.strokeStyle="#0a0d10",t.stroke(),t.fillStyle=he,t.fill()}let O=t.createLinearGradient(0,n-60,0,n);O.addColorStop(0,"rgba(5,6,7,0)"),O.addColorStop(1,"rgba(5,6,7,1)"),t.fillStyle=O,t.fillRect(0,n-60,e,60),t.restore()}var gu=t=>{let e=t.cr||ns,n=t.pag||0,i=Math.abs(((n+3)%6+6)%6-3);return Math.max(Math.min(1,i),e.ch?e.fC:0,e.fA||0,e.fT||0,t.sosf||0,t.benz||0,t.lamp||0,t.sta||0,t.mal||0,t.volk||0)};function Li(t,e,n="it"){let i=xn[n],s=(w,_,x,M,O=he,T="left")=>{t.font=M,t.fillStyle=O,t.textAlign=T,t.textBaseline="alphabetic",t.fillText(w,_,x)},r=568,a=(w,_)=>w.toFixed(_).replace(".",n==="it"?",":".");if(t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.fillStyle="#050607",t.fillRect(0,0,2036,992),e.on<=0)return;let o=r-14,l=vn(e.largo||0),h=1248;t.globalAlpha=e.on;let c=612,u=vn(gu(e)),d=Math.max(0,1-Math.abs(((e.pag||0)+3)%6-3));if(e.nav!==0&&l<1){av(t,0,0,2036,c,{...e,cx:Lt(.5,e.tel?.563:.31,u)},i);let w=t.createLinearGradient(0,c-90,0,c);w.addColorStop(0,"rgba(5,6,7,0)"),w.addColorStop(1,"rgba(5,6,7,1)"),t.fillStyle=w,t.fillRect(0,c-90,2036,92)}e.taglio>0&&(t.globalAlpha=e.taglio,t.fillStyle="#050607",t.fillRect(0,0,2036,c)),t.globalAlpha=e.on;let p=h+40,g=(w,_)=>{w>0&&l<1&&(t.save(),t.beginPath(),t.rect(h+14,0,2036,c),t.clip(),t.globalAlpha=w*e.on*(1-l),t.fillStyle="#050607",t.fillRect(h+14,0,2036,c),_(),t.restore())},v=e.cr||ns,m=v.terg||e.terg||ec,f=v.ch,C=f?v.fC:0;if(g((1-d)*(1-Math.max(C,v.fM||0,v.fA||0,v.fT||0,e.sosf||0,e.benz||0,e.lamp||0,e.sta||0,e.mal||0)),()=>{let w=e.pag||0,_=2002-p,x=O=>((O-w+3)%6+6)%6-3,M=e.cr||ns;for(let O=1;O<6;O++){let T=x(O);Math.abs(T)<.999&&(t.save(),t.beginPath(),t.rect(h+14,100,2036,o),t.clip(),t.translate(p+T*760,0),rv[O](t,_,i,e,M,s,a),t.restore())}for(let O=0;O<6;O++){let T=Math.max(0,1-Math.abs(x(O))),N=p+O*_/6,P=_/6;Jl(t,O,N+P/2,44,he,.42+.58*T),t.fillStyle=T>.5?xt:"#20262c",t.fillRect(N+4,84,P-8,6)}}),g(e.sta,()=>{ic(t,p+92,190,92,mt),s(i.sta3,p,372,X(400,42),"#c4cad0"),s(i.sta,p,444,X(700,70)),s(i.sta2,p,510,X(400,42),"#c4cad0")}),g(e.mal,()=>{let w=e.accosta>.5;t.fillStyle=Pn,t.fillRect(h+14,0,2036,c),sc(t,p,150,Ar(p),120,e.tb||0,he),s(w?i.mal3:i.mal,p,346,X(700,w?62:70)),s(w?i.mal4:i.mal2,p,420,X(500,44)),w||(t.fillStyle="rgba(255,255,255,.3)",t.fillRect(p,470,Ar(p),16),t.fillStyle=he,t.fillRect(p,470,Ar(p)*(1-(e.conta||0)),16))}),g(e.benz,()=>{s(i.dist,p,62,X(400,38),Je),[["1","12 km",i.dv2],["2","26 km",i.dev],["3","41 km",i.dv5]].forEach(([w,_,x],M)=>{let O=e.scelta===M,T=96+M*132;O&&(t.fillStyle=xt,t.fillRect(p-20,T,2036-p+20,116)),t.fillStyle=O?he:"#2a3036",t.beginPath(),t.arc(p+32,T+58,30,0,7),t.fill(),s(w,p+32,T+71,X(700,36),O?"#000":he,"center"),s(_,p+88,T+78,X(700,64)),s(x,2002,T+74,X(400,38),O?he:Je,"right")}),e.scelto>0&&(t.globalAlpha*=e.scelto,s(i.sosta,p,544,X(700,44),Kt))}),g(e.lamp,()=>{iv(t,(p+2036-34)/2,218,430,e.batt||0),s(i.lamp,p,446,X(700,41),he),s(i.lamp2,p,512,X(400,40),"#c4cad0")}),g((e.pag||0)>.5&&(e.pag||0)<1.5?0:e.volk,()=>{s(i.vol,p,62,X(400,38),Je),s(Math.round(e.cr?e.cr.vol:e.vol),p,330,X(700,250)),t.fillStyle="#2a3036",t.fillRect(p,410,2036-p-40,18),t.fillStyle=xt,t.fillRect(p,410,(2036-p-40)*(e.cr?e.cr.vol:e.vol)/30,18)}),g(v.fA||0,()=>{let w=e.guasto||e.spia>0;s(i.avv,p,76,X(400,42),Je),Xn(t,p+66,210,62,w?mt:"#3a4249"),w?(s(i.av1,p,366,X(400,42),"#c4cad0"),s(i.av2,p,432,X(700,54)),s(i.av3,p,496,X(400,n==="it"?33:38),Je)):s(i.av0,p,380,X(700,60))}),v.fM>0&&l<1){t.save(),t.globalAlpha=v.fM*e.on*(1-l),t.fillStyle="#050607",t.fillRect(0,0,2036,c);let w=1944/4;[i.telm,...i.pag.slice(1),i.pk,i.avv].forEach((_,x)=>{let M=28+x%4*(w+12),O=136+Math.floor(x/4)*240,T=x===(v.menu||v.um||{i:-1}).i,N=T?he:"#c4cad0";t.fillStyle=T?xt:"#171c20",t.fillRect(M,O,w,228);let P=M+74,E=O+78;x?x<6?(t.save(),t.translate(P,E),t.scale(2,2),Jl(t,x,0,0,N,1),t.restore()):x===6?(t.strokeStyle=N,t.lineWidth=5,t.beginPath(),t.rect(P-36,E-36,72,72),t.stroke(),s("P",P,E+21,X(700,60),N,"center")):Xn(t,P,E,40,e.guasto||e.spia>0?T?he:mt:N):Er(t,P,E,40,N,.12),s(_,M+36,O+180,X(T?700:500,52),N)}),t.restore()}g(v.fT||0,()=>{let w=v.tel||v.ut,_=2002-p;if(w)if(w.m==="lista")s(i.chi,p,76,X(400,42),Je),["Anna","Marco","Luca",...i.uf].forEach((x,M)=>{let O=108+M*98,T=M===w.i;t.fillStyle=T?xt:"#171c20",t.fillRect(p,O,_,88),s(x,p+28,O+62,X(T?700:500,54),T?he:"#c4cad0"),T&&Er(t,p+_-58,O+46,27,he,.12)});else{let x=w.t>1.5;s(x?i.fr_:i.asc,p,x?330:130,X(700,x&&n==="it"?64:76)),x?s(i.asc,p,130,X(400,46),Je):s(i.asc2,p,200,X(400,46),"#c4cad0");for(let M=0;M<15;M++){let O=w.t>1.3&&w.t<2.9?1:.16,T=(14+58*Math.abs(Math.sin(M*1.7+w.t*8)*Math.cos(M*.6-w.t*3)))*O+6;t.fillStyle=x?he:xt,t.fillRect(p+M*25,440-T,11,T*2)}}}),g(C,()=>{if(f.rif>0){s(i.rf1,p,150,X(700,62)),s(i.rf2,p,250,X(400,44),"#c4cad0"),s(i.rf3,p,330,X(500,62)),s(i.rf4,p,404,X(500,62));return}let w=f.tipo==="riu",_=2002-p,x=(O,T,N,P)=>{t.fillStyle="#20262c",t.beginPath(),t.rect(p,O,_,92),t.fill(),t.fillStyle=P,t.beginPath(),t.rect(p,O,104,92),t.fill(),T==="OK"?s("OK",p+52,O+61,X(700,42),"#000","center"):(t.fillStyle=he,t.beginPath(),t.moveTo(p+28,O+36),t.lineTo(p+76,O+36),t.lineTo(p+52,O+64),t.fill()),s(N,p+134,O+61,X(600,44))};w?(s(i.riu,p,92,X(700,76)),s(f.st?Kl(f.t):i.ri0,p,156,X(400,44),"#c4cad0"),["G","M","L"].forEach((O,T)=>{let N=p+62+T*146;f.st&&Math.floor((f.w||0)/1.9)%3===T&&(t.strokeStyle=Kt,t.lineWidth=4,t.beginPath(),t.arc(N,246,62+3*Math.sin((f.w||0)*9),0,7),t.stroke()),t.strokeStyle="#5b636b",t.lineWidth=3,t.beginPath(),t.arc(N,246,52,0,7),t.stroke(),s(O,N,264,X(700,52),he,"center")})):(s(i.giu,p,128,X(700,112)),s(f.st?Kl(f.t):i.sta0,p,200,X(400,46),"#c4cad0"),Er(t,1946,98,44,Kt));let M=336;x(M,"OK",f.st?f.mic?i.mic:i.mi0:w?i.par:i.ris,f.st?f.mic?he:"#8d949c":Kt),x(M+104,"giu",f.st?w?i.esc:i.chiu:w?i.poi:i.rif,Pn),w&&f.st&&s(i.voc,2002,154,X(400,32),Je,"right")}),g(e.sosf,()=>{let w=e.sos||0;t.fillStyle=Pn,t.fillRect(h+14,0,2036,c),s(i.sos,p,230,X(700,210)),w<1?(s(i.so1,p,360,X(500,54)),t.fillStyle="rgba(255,255,255,.3)",t.fillRect(p,420,Ar(p),24),t.fillStyle=he,t.fillRect(p,420,Ar(p)*w,24)):(s(i.so2,p,360,X(700,n==="it"?52:42)),s(i.so3,p,430,X(400,46)))});let b=r;t.globalAlpha=e.on,t.fillStyle="#050607",t.fillRect(0,c,2036,992-c),l>0&&(t.globalAlpha=l*e.on,mu(t,2036,622,e,i),t.globalAlpha=e.on);let y=2036/2,I=b+268,L=1-l;t.globalAlpha=e.on,s(Math.round(e.vel),y,I+52,X(700,170),he,"center"),s("km/h",y,I+112,X(400,36),Je,"center");{let w=(v.fM||0)>.5;t.globalAlpha=e.on*L,t.globalAlpha*=w?1:1-u,ru(t,2014,20,104,!w&&f&&f.st&&f.nas&&!f.fine?i.chiu:i.men,w),t.globalAlpha=e.on}l>0&&(t.globalAlpha=l*e.on,s(e.dist>=1e3?a(e.dist/1e3,1)+" km":e.dist<40?"":Math.round(e.dist/50)*50+" m",842,I+40,X(700,84),he,"right"),nv(t,1288,I-4,112,"sv",he),s(i.por,1352,I+14,X(700,92)),s(i.tieni,1352,I+78,X(400,40),"#c4cad0")),t.globalAlpha=e.on*(1-l);{let w=e.riserva?1:0;t.globalAlpha=e.on*L,du(t,tu,b+166,78,e.serb,w?mt:"#aab2ba"),s(Math.round(e.auton)+" km",tu+100,b+186,X(w?700:500,w?66:54),w?mt:"#dfe4e8")}t.globalAlpha=e.on*L,s(i.por,1288,b+118,X(500,54),"#dfe4e8"),s(fu(e.ora,e.arrivo||"12:10"),1288,b+178,X(500,48),he),s(i.arr+" "+(e.arrivo||"12:10"),1288,b+230,X(400,38),"#aab2ba"),s(e.mancano+" km",1288,b+278,X(400,38),"#aab2ba"),t.globalAlpha=e.on*L*(Gs?1:1-u),e.ora&&s(e.ora,Gs?40:1990,86,X(500,66),"#dfe4e8",Gs?"left":"right");let R=(w,_)=>{_&&(t.save(),t.globalAlpha=e.on,t.translate(y+w*205,b+100),t.scale(w<0?-1.25:1.25,1.25),t.beginPath(),t.moveTo(34,0),t.lineTo(4,-25),t.lineTo(4,-10),t.lineTo(-32,-10),t.lineTo(-32,10),t.lineTo(4,10),t.lineTo(4,25),t.closePath(),t.fillStyle=Kt,t.fill(),t.restore())};R(-1,e.fs),R(1,e.fd);{let w=e.guasto||e.spia||0;w>0&&(t.globalAlpha=w*e.on*L,Xn(t,...Ra,mt)),(e.abb||e.abp>0)&&(t.globalAlpha=e.on*L,e.eme?Yl(t,Ra[0]+(w>0?92:10),Ra[1],Ra[2]*.95):su(t,y,b+98,46,e))}if(t.globalAlpha=e.on,e.eme){t.strokeStyle=Pn,t.lineWidth=3,t.lineJoin="miter";for(let[w,_]of[[27,31],[13,15]])t.beginPath(),t.moveTo(y,b+96-w*1.15),t.lineTo(y+_,b+96+w*.72),t.lineTo(y-_,b+96+w*.72),t.closePath(),t.stroke()}if(f&&f.st&&f.nas&&!e.eme&&(Er(t,1312,b+330,24,Kt),s(pu(f,i),1352,b+345,X(500,44),Kt)),m.fP>0||m.lava>0){let w=m.lava>0;if(t.globalAlpha=(w?1:m.fP)*e.on,t.fillStyle="#171c20",t.beginPath(),t.rect(1288,b+296,366,84),t.fill(),nc(t,1334,b+342,28,he,m.fase),s(w?i.lv[m.che==="vetro"?0:1]:m.liv?i.tl[m.liv]:i.ta,1382,b+352,X(600,w||m.liv===1?32:40),w?Kt:he),!w)for(let _=0;_<3;_++)t.fillStyle=_<(m.liv||2)?he:"#3a4249",t.fillRect(1578+_*22,b+352-_*7,16,10+_*7);t.globalAlpha=e.on}t.globalAlpha=1}var Ke=1074,pi=876,Xt=648,ov=(t,e,n="it")=>{let i=xn[n],s=(d,p,g,v,m=he,f="left")=>{t.font=v,t.fillStyle=m,t.textAlign=f,t.textBaseline="alphabetic",t.fillText(d,p,g)},r=vn(e.largo||0),a=Xt,o=e.cr||ns,l=o.ch,h=o.terg||e.terg||ec,c=e.guasto||e.spia||0;t.fillStyle="#050607",t.fillRect(0,a,Ke,pi-a),s(Math.round(e.vel),Ke/2,a+136,X(700,152),he,"center"),s("km/h",Ke/2,a+190,X(400,38),Je,"center");let u=(d,p)=>{p&&(t.save(),t.translate(Ke/2+d*170,a+84),t.scale(d*1.25,1.25),t.beginPath(),t.moveTo(30,0),t.lineTo(0,-25),t.lineTo(0,-10),t.lineTo(-22,-10),t.lineTo(-22,10),t.lineTo(0,10),t.lineTo(0,25),t.closePath(),t.fillStyle=Kt,t.fill(),t.restore())};if(r>.5)t.globalAlpha=(r-.5)*2,s(e.dist>=1e3?(e.dist/1e3).toFixed(1).replace(".",n==="it"?",":".")+" km":e.dist<40?"":Math.round(e.dist/50)*50+" m",28,a+104,X(700,66)),s(i.por,Ke-28,a+96,X(700,66),he,"right"),s(i.tieni,Ke-28,a+152,X(400,38),"#c4cad0","right");else{t.globalAlpha=1-r*2;let d=e.riserva;du(t,28,a+66,66,e.serb,d?mt:"#aab2ba"),s(Math.round(e.auton)+" km",112,a+84,X(d?700:500,d?56:50),d?mt:"#dfe4e8"),c>0&&(t.save(),t.globalAlpha*=c,Xn(t,62,a+162,32,mt),t.restore()),s(i.por,Ke-28,a+66,X(500,52),"#dfe4e8","right"),s(fu(e.ora,e.arrivo||"12:10"),Ke-28,a+134,X(500,48),he,"right"),l&&l.st&&l.nas?s(pu(l,i),Ke-28,a+194,X(500,42),Kt,"right"):h.fP>.3?(s(h.liv?i.tl[h.liv]:i.ta,Ke-28,a+194,X(500,40),he,"right"),t.font=X(500,40),nc(t,Ke-62-t.measureText(h.liv?i.tl[h.liv]:i.ta).width,a+184,26,he,h.fase)):s(i.arr+" "+(e.arrivo||"12:10"),Ke-28,a+194,X(400,40),"#aab2ba","right")}t.globalAlpha=1,u(-1,e.fs),u(1,e.fd),(e.abb||e.abp>0)&&(t.fillStyle="rgba(5,6,7,.82)",t.beginPath(),t.arc(Ke/2,a-62,76,0,6.3),t.fill(),su(t,Ke/2,a-62,48,e))},La=(t,e,n,i)=>{let s=xn[n],r=e.cr||ns,a=vn(e.largo||0),o=vn(gu(e)),l=(r.fM||0)*(1-a);t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.fillStyle="#050607",t.fillRect(0,0,Ke,pi);let h=Ke/1005,c=(u,d,p,g,v=he,m="left")=>{t.font=g,t.fillStyle=v,t.textAlign=m,t.textBaseline="alphabetic",t.fillText(u,d,p)};if(a<1&&t.drawImage(i,Lt(516,1031,o),0,1005,Xt/h,0,0,Ke,Xt),a>0&&(t.globalAlpha=a,mu(t,Ke,Xt,e,s),t.globalAlpha=1),l>0){t.globalAlpha=l,t.fillStyle="#050607",t.fillRect(0,0,Ke,Xt);let u=(Ke-50)/4,d=Xt/2-20;[s.telm,...s.pag.slice(1),s.pk,s.avv].forEach((p,g)=>{let v=14+g%4*(u+7),m=14+Math.floor(g/4)*(d+10),f=g===(r.menu||r.um||{i:-1}).i,C=f?he:"#c4cad0",b=v+u/2,y=m+d*.4;t.fillStyle=f?xt:"#171c20",t.fillRect(v,m,u,d),g?g<6?(t.save(),t.translate(b,y),t.scale(2.6,2.6),Jl(t,g,0,0,C,1),t.restore()):g===6?(t.strokeStyle=C,t.lineWidth=5,t.strokeRect(b-42,y-42,84,84),c("P",b,y+24,X(700,68),C,"center")):Xn(t,b,y,46,e.guasto||e.spia>0?f?he:mt:C):Er(t,b,y,52,C,.12),c(p,b,m+d-38,X(f?700:500,42),C,"center")}),t.globalAlpha=1}else a<.3&&(o<.5&&ru(t,Ke-16,16,92,r.ch&&r.ch.st&&r.ch.nas&&!r.ch.fine?s.chiu:s.men,0),e.ora&&(o<.5||Gs)&&c(e.ora,Gs?28:Ke-28,82,X(500,60),"#dfe4e8",Gs?"left":"right"));ov(t,e,n)};var Xs=new J(0,.9396926,-.3420201),_n=new J(0,-306,312),vu=new Set(["passa","passaV","passaS"]),is=new J(560,-97.8,409.7),lv=new J(0,0,1),cv=new Set(["plancia","sedili","passa","passaV","passaS","colonna","scocca","vetro","emergenza","schermo","telecamera"]),hv={volSu:"volume",volGiu:"volume",cSu:"comandi",cDx:"comandi",cGiu:"comandi",cSx:"comandi"},xu={cSu:[0,1,1],cDx:[1,0,1],cGiu:[0,-1,1],cSx:[-1,0,1],ok:[0,0,2]},_u=new Set(["bianco","freccia","fessura"]),yu={fessura:[[.3,.3,.32],[.003,.003,.003],0,.9,0],tratto:[[.1,.1,.1],[.004,.004,.004],0,1,0],plancia:[[.9,.9,.91],[.011,.011,.012],0,.62,0],tessuto:[[.9,.9,.91],[.026,.026,.028],0,.95,0],alluminio:[[.8,.8,.81],[.4,.4,.405],.45,.46,0],grafite:[[.84,.84,.85],[.045,.046,.05],.35,.38,.15],acciaio:[[.8,.8,.81],[.34,.34,.35],1,.3,0],sensore:[[.74,.74,.76],[.075,.077,.082],.7,.34,.1],"nero satinato":[[.88,.88,.89],[.02,.02,.021],0,.4,.1],freccia:[[1,1,1],[.85,.85,.86],0,.4,0],"nero sfumato":[[.88,.88,.89],[.02,.02,.021],0,.4,.1],"nero lucido":[[.93,.93,.94],[.014,.014,.015],0,.44,.15],plastica:[[.97,.97,.975],[.024,.024,.026],0,.42,0],vetro:[[.9,.9,.91],[.004,.004,.005],0,.07,1],pelle:[[.86,.86,.87],[.017,.0165,.016],0,.55,0],blu:[[.4,.5,.9],[.022,.055,.42],.55,.3,.4],gomma:[[.72,.72,.74],[.013,.013,.014],0,.6,0],bianco:[[1,1,1],[.85,.85,.86],0,.4,0],rosso:[[.93,.3,.27],[.55,.006,.004],0,.12,1],luce:[[.96,.95,.7],[.7,.55,.1],0,.3,0]},Mu=null;async function bu(t,{base:e="",scuro:n=!1,schermo:i=null,secondo:s=null,scritta:r=null}={}){let a=async le=>{let Me=await fetch(e+le);return new Response(Me.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},[o,l]=await(Mu||(Mu=Promise.all([a("volante.bin"),fetch(e+"volante.json").then(le=>le.json())]))),h=l.nv,c=l.sc,u=new Int16Array(o,0,h*4),d=new Int8Array(o,h*8,h*4),p=new Uint8Array(o,h*12,h*4),g=new Uint32Array(o,h*16),v=new Ma({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});v.outputColorSpace=Pi,v.setPixelRatio(1),v.getContext().getExtension("EXT_color_buffer_float")||v.getContext().getExtension("EXT_color_buffer_half_float");let m=(()=>{let le=new ji,Me=(_t,wt,A,B,Y,Z,G=[1,1,1])=>{let ue=new Et(new Qi(B,Y),new Fs({color:new et(G[0]*Z,G[1]*Z,G[2]*Z),side:Jt}));ue.position.set(_t,wt,A),ue.lookAt(0,0,0),le.add(ue)},Oe=n?.22:1;return le.add(new Et(new ba(50,32,16),new gn({side:Wt,uniforms:{k:{value:Oe}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float k;void main(){float z=p.z;vec3 c=mix(vec3(.55),vec3(.25),smoothstep(-.05,.6,z));c=mix(vec3(.7),c,smoothstep(-.42,.06,z));gl_FragColor=vec4(c*k,1.);}"}))),n?(Me(0,6,22,30,4,13,[.88,.94,1]),Me(-24,-6,9,4,22,13,[.82,.91,1]),Me(24,-6,9,4,22,13,[.82,.91,1]),Me(0,-22,16,20,5,4)):(Me(0,-6,22,24,7,9),Me(-22,-10,8,8,20,3.4),Me(20,-16,8,5,20,3.8),Me(16,20,4,16,4,2),Me(-10,22,10,8,10,2)),new Bs(v).fromScene(le,.015).texture})(),f=le=>new En(4,4,{count:le,type:Ri,minFilter:rn,magFilter:rn}),C=f(3),b=new En(4,4,{type:Ri,samples:4,minFilter:pn,magFilter:pn}),y={value:new ot},I="uniform float sf;float svan(vec3 p){return sf>.5?1.-smoothstep(165.,295.,dot(p-vec3(0.,-306.,312.),vec3(0.,.9396926,-.3420201))):1.;}",L=(le,Me=0)=>new Ci({glslVersion:Ai,side:Jt,uniforms:{sf:{value:le==="nero sfumato"?1:0},col:{value:new J},gia:{value:0},d0:{value:1},sc:{value:1/c}},vertexShader:"in vec4 position;in vec4 normal;in vec4 dato;uniform mat4 modelViewMatrix,projectionMatrix;uniform mat3 normalMatrix;uniform float d0,sc;out vec3 n,w;flat out vec2 f;out float d;void main(){vec4 q=modelViewMatrix*vec4(position.xyz,1.);w=position.xyz*sc;n=normalMatrix*normal.xyz;f=vec2(dato.y+1.,dato.x+1.);d=-q.z-d0;gl_Position=projectionMatrix*q;}",fragmentShader:`precision highp float;layout(location=0)out vec4 A;layout(location=1)out vec4 B;layout(location=2)out vec4 C;in vec3 n,w;flat in vec2 f;in float d;uniform float gia;uniform vec3 col;${I}void main(){float s=svan(w);if(s<.02)discard;${Me?`if((w.y*.3420201+w.z*.9396926-188.)*${Me.toFixed(1)}<0.)discard;`:""}vec3 m=normalize(n);if(m.z<0.)m=-m;float l=mix(.80,.97,gia)+mix(.20,.03,gia)*clamp(dot(m,normalize(vec3(-.35,.75,.6))),0.,1.);A=vec4(m,${_u.has(le)?"252.":"f.x"});B=vec4(f.y,d,0,1);C=vec4(mix(vec3(1),col*l,s),s);}`}),R=(le,Me=0)=>{let[,Oe,ct,_t,wt]=yu[le],A=new Sa({color:new et(...Oe),metalness:ct,roughness:_t,envMap:m,envMapIntensity:1,side:Jt,clearcoat:wt,clearcoatRoughness:le==="vetro"?.02:.12,transparent:le==="nero sfumato"});return A.gia={value:0},A.zona={value:new J},A.customProgramCacheKey=()=>le+Me,A.onBeforeCompile=B=>{B.uniforms.gia=A.gia,B.uniforms.sf={value:le==="nero sfumato"?1:0},B.uniforms.pelle={value:le==="pelle"?1:le==="gomma"?.4:0},B.uniforms.bluu={value:le==="blu"&&n?1:0},B.uniforms.zona=A.zona,B.uniforms.segno={value:le==="bianco"?1:le==="freccia"?2:0},B.uniforms.cab=y,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 dato;varying float vA;varying vec3 vP;varying vec3 vO;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal.xyz;").replace("#include <begin_vertex>",`#include <begin_vertex>
vA=dato.z/255.;vO=normal.xyz;vP=position.xyz/${c.toFixed(1)};`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying float vA;varying vec3 vP;uniform float gia,pelle,segno,bluu;uniform vec3 zona;uniform vec2 cab;varying vec3 vO;${I}
    float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}float ru3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);if(dot(normal,vViewPosition)<0.)normal=-normal;vec3 nonPerturbedNormal=normal;if(pelle>0.){float g=ru3(vP*1.7)+.5*ru3(vP*3.9);vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float fw=length(dx)/60.;float k=pelle*.10*(1.-smoothstep(.25,.9,fw*60./60.));vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);vec3 gr=sign(dt)*(dFdx(g)*r1+dFdy(g)*r2);normal=normalize(abs(dt)*normal-k*60.*gr/60.);}").replace("#include <color_fragment>",(Me?`if((dot(vP,vec3(0.,.3420201,.9396926))-188.)*${Me.toFixed(1)}<0.)discard;diffuseColor.rgb*=mix(.12,1.,smoothstep(.25,.5,abs(dot(vP,vec3(0.,.3420201,.9396926))-188.)));`:"")+"float ao=mix(.12,1.,vA),gq=gia;if(zona.z>2.5){float u=dot(vP,vec3(0.,.3420201,.9396926))-188.,w=max(.02,fwidth(u)*1.2);gq=u>0.?zona.x*clamp((u-.4)/w+.5,0.,1.):zona.y*clamp((-u-.4)/w+.5,0.,1.);}else if(zona.z>.5){vec2 k=vec2(vP.x-121.55,dot(vP,vec3(0.,.3420201,.9396926))-188.);float w=max(.02,length(fwidth(k))*.7),l=length(k),c=clamp((l-7.6)/w+.5,0.,1.);gq*=zona.z>1.5?1.-c:c*clamp((dot(k,zona.xy)-abs(k.x*zona.y-k.y*zona.x))*.7071/w+.5,0.,1.);}diffuseColor.rgb=mix(diffuseColor.rgb*ao,segno>.5&&segno<1.5||gq<0.?vec3(.01):vec3(.95,.76,0.),abs(gq));diffuseColor.a=svan(vP);if(diffuseColor.a<.02)discard;").replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=vec3(.012,.035,.32)*bluu;{vec3 o=normalize(vO);if(dot(normalize(vNormal),vViewPosition)<0.)o=-o;float s1=max(0.,dot(o,normalize(vec3(-330.,-420.,900.)-vP))),s2=max(0.,dot(o,normalize(vec3(330.,-420.,900.)-vP)));float q=smoothstep(170.,-170.,vP.x);totalEmissiveRadiance+=vec3(1.,.80,.56)*(diffuseColor.rgb*4.+.017)*ao*(cab.x*s1*mix(.18,1.,q)+cab.y*s2*mix(1.,.18,q));}
 totalEmissiveRadiance+=segno>.5&&(segno<1.5||gq<=0.)?vec3(${n?".5":"0."})*(1.-abs(gq)):vec3(${n?".75,.6,0.":".32,.25,0."})*gq;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectSpecular*=ao;`)},A},w=new ji,_=new ji,x=(le,Me,Oe)=>new an(le,Me,Oe),M=x(u,4,!1),O=x(d,4,!0),T=x(p,4,!1),N={},P=[new An,new An],E=[new An,new An];w.add(E[0]),_.add(E[1]),E.forEach(le=>le.position.copy(is)),w.add(P[0]),_.add(P[1]),P.forEach(le=>le.position.copy(_n));let z=le=>l.p.find(Me=>Me.g===le&&Me.f==="gomma"),[U,$]=[z("volSu"),z("volGiu")],K=new Uint32Array([...g.subarray(U.s,U.s+U.n),...g.subarray($.s,$.s+$.n)]),ae={volSu:1,volGiu:-1},me=l.p.map(le=>{let Me=le.f==="gomma"&&ae[le.g]||0,Oe=new Cn;Oe.setAttribute("position",M),Oe.setAttribute("normal",O),Oe.setAttribute("dato",T),Oe.setIndex(x(Me?K:g.subarray(le.s,le.s+le.n),1)),Oe.boundingSphere=new Ji(new J,1e9);let ct=new Et(Oe,L(le.f,Me)),_t=new Et(Oe,R(le.f,Me)),wt=!cv.has(le.g);return[ct,_t].forEach((A,B)=>{A.scale.setScalar(1/c),A.frustumCulled=!1,A.gr=le.g,(wt?P[B]:vu.has(le.g)?E[B]:B?_:w).add(A)}),{g:le.g,f:le.f,L:ct,V:_t,gira:wt,pa:vu.has(le.g),as:!1}}),Q=document.createElement("canvas");Q.width=2036,Q.height=992;let F=Q.getContext("2d",{alpha:!1}),W=new Tr(Q);W.colorSpace=Vn,W.generateMipmaps=!0,W.minFilter=Zn,W.anisotropy=8;let re=new Cn;{let le=[-155,-136.58,343.42],Me=[155,-136.58,343.42],Oe=[155,-84.9,485.41],ct=[-155,-84.9,485.41],_t=[0,-.42,.15];re.setAttribute("position",new zt([le,Me,Oe,le,Oe,ct].flatMap(wt=>wt.map((A,B)=>A+_t[B])),3)),re.setAttribute("uv",new zt([0,0,1,0,1,1,0,0,1,1,0,1],2))}let oe={value:0},ve="in vec3 position;in vec2 uv;uniform mat4 modelViewMatrix,projectionMatrix;out vec2 u;out float d;uniform float d0;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);d=-q.z-d0;gl_Position=projectionMatrix*q;}",V="vec2 q=abs(u-.5)*vec2(310.,151.1)-vec2(149.,69.5);float an=length(max(q,0.))-6.;if(an>0.)discard;",ee=new Et(re,new Ci({glslVersion:Ai,side:Jt,uniforms:{t:{value:W},on:oe,d0:{value:1}},vertexShader:ve,fragmentShader:`precision highp float;layout(location=0)out vec4 A;layout(location=1)out vec4 B;layout(location=2)out vec4 C;in vec2 u;in float d;uniform sampler2D t;uniform float on;void main(){${V}A=vec4(0,0,1,250.);B=vec4(1.,d,0,1);C=vec4(mix(vec3(.985),texture(t,u).rgb,on),1.);}`})),pe=new Et(re,new Ci({glslVersion:Ai,side:Jt,uniforms:{t:{value:W},on:oe,d0:{value:1}},vertexShader:ve,fragmentShader:`precision highp float;out vec4 o;in vec2 u;in float d;uniform sampler2D t;uniform float on;void main(){${V}vec3 y=pow(texture(t,u).rgb*on,vec3(2.2))*.93+.0022;vec3 a=2.43*y-2.51,b=.59*y-.03,c=.14*y;o=vec4((-b-sqrt(max(b*b-4.*a*c,0.)))/(2.*a)/1.02,1.);}`}));[ee,pe].forEach(le=>{le.gr="schermo",le.frustumCulled=!1}),w.add(ee),_.add(pe),me.push({g:"schermo",f:"",L:ee,V:pe,gira:!1,sch:!0});let xe=(le,Me,Oe,ct,_t,wt,A,B,Y,Z,G)=>{let ue=new Cn,j=($e,je)=>[0,1,2].map(st=>Oe[st]+ct[st]*$e+_t[st]*je);ue.setAttribute("position",new zt([j(-le/2,-Me/2),j(le/2,-Me/2),j(le/2,Me/2),j(-le/2,-Me/2),j(le/2,Me/2),j(-le/2,Me/2)].flat(),3)),ue.setAttribute("uv",new zt([0,0,1,0,1,1,0,0,1,1,0,1],2));let ye=new Tr(A);ye.colorSpace=Vn,ye.generateMipmaps=!0,ye.minFilter=Zn,ye.anisotropy=8;let _e={t:{value:ye},on:{value:1},vede:{value:1},d0:{value:1}},ze=$e=>{let je=new Et(ue,new Ci({glslVersion:Ai,side:Kn,transparent:Z,uniforms:_e,vertexShader:ve,fragmentShader:$e}));return je.frustumCulled=!1,je.gr=G,je.renderOrder=Z?5:0,je},ke=ze(B[0]),Ie=ze(B[1]);return Y[0].add(ke),Y[1].add(Ie),{L:ke,V:Ie,U:_e,t:ye}},Te="vec3 y=pow(k,vec3(2.2))*.93+.0022;vec3 a=2.43*y-2.51,b=.59*y-.03,c=.14*y;vec3 z=(-b-sqrt(max(b*b-4.*a*c,0.)))/(2.*a)/1.02;",k=document.createElement("canvas");k.width=1320,k.height=780;let Qe=k.getContext("2d",{alpha:!1}),Ne=[0,.34202,.93969],Be=[0,-.93969,.34202],Pe=[0,-97.8-is.y-.4,409.7-is.z+.15],lt="vec2 q=abs(u-.5)*vec2(226.,133.5)-vec2(108.,61.7);if(length(max(q,0.))>5.)discard;",se=s?xe(226,133.5,Pe,[1,0,0],Ne,Be,k,[`precision highp float;layout(location=0)out vec4 A;layout(location=1)out vec4 B;layout(location=2)out vec4 C;in vec2 u;in float d;uniform sampler2D t;uniform float on;void main(){${lt}A=vec4(0,0,1,251.);B=vec4(1.,d,0,1);C=vec4(mix(vec3(.985),texture(t,u).rgb,on),1.);}`,`precision highp float;out vec4 o;in vec2 u;in float d;uniform sampler2D t;uniform float on,vede;void main(){${lt}vec3 k=texture(t,u).rgb*on*vede;${Te}o=vec4(z,1.);}`],E,!1,"passaS"):null,D=(le,Me,Oe)=>[le-_n.x,.34202*Me-.93969*Oe-_n.y,.93969*Me+.34202*Oe-_n.z],S=document.createElement("canvas");S.width=S.height=768;let q=document.createElement("canvas");q.width=q.height=128;let ie=["precision highp float;layout(location=0)out vec4 A;layout(location=1)out vec4 B;layout(location=2)out vec4 C;in vec2 u;in float d;uniform sampler2D t;void main(){float a=texture(t,u).a;if(a<.25)discard;A=vec4(0,0,1,252.);B=vec4(1.,d,0,1);C=vec4(vec3(.1),1.);}",`precision highp float;out vec4 o;in vec2 u;in float d;uniform sampler2D t;uniform float vede;void main(){float a=min(1.,texture(t,u).a*(1.+1.4*(1.-vede)));if(a<.01)discard;o=vec4(vec3(${n?".62":".85"}*vede+.004),1.)*a;}`],de=xe(92,92,D(0,187.9,396.65),[1,0,0],Ne,Be,S,ie,P,!0,"marchio"),ne=xe(15,15,D(121.55,188,371.4),[1,0,0],Ne,Be,q,ie,P,!0,"comandi");[de,ne].forEach(le=>{le.L.material.transparent=!1,le.L.material.blending=Jn,le.V.material.premultipliedAlpha=!0,le.V.material.blending=Ol,le.V.material.blendSrc=zl,le.V.material.blendDst=yr,le.V.material.depthWrite=!1});let Fe=(le,Me)=>{let Oe=S.getContext("2d");Oe.clearRect(0,0,768,768),Oe.fillStyle="rgba(255,255,255,.5)",Oe.textAlign="center",Oe.textBaseline="alphabetic",Oe.font="500 56px Geist,Helvetica,Arial,sans-serif",Oe.fillText(le,384,402),de.t.needsUpdate=!0;let ct=q.getContext("2d");ct.clearRect(0,0,128,128),ct.fillStyle="#fff",ct.textAlign="center",ct.textBaseline="middle",ct.font="500 52px Geist,Helvetica,Arial,sans-serif",ct.fillText("OK",64,68),ne.t.needsUpdate=!0},be=[w,_].map(le=>{let Me=new An;return[...le.children].forEach(Oe=>Me.add(Oe)),le.add(Me),Me}),Re=new J(0,.4,200),it=new J(1,0,0),ge=new J(0,0,1),Le=new on,Ve=(le,Me,Oe=0,ct=0)=>be.forEach(_t=>{_t.quaternion.setFromAxisAngle(it,-le*Math.PI/180).premultiply(Le.setFromAxisAngle(ge,Oe*Math.PI/180)),_t.position.copy(Re).sub(Re.clone().applyQuaternion(_t.quaternion)).add(new J(0,-.9397,.342).multiplyScalar(Me)).add(new J(0,0,ct))}),Ue=new Zt(18,1,10,2e4);Ue.up.set(0,0,1);let Ce={a:{value:C.textures[0]},b:{value:C.textures[1]},c:{value:C.textures[2]},m:{value:b.texture},w:{value:-1},r:{value:new ot},cab:y,fo:{value:new J(...n?[.0275,.031,.035]:[1,1,1])},sp:{value:1},solo:{value:0}},tt=new ji,Xe=new zs,pt=new Et(new Qi(2,2),new Ci({glslVersion:Ai,depthTest:!1,uniforms:Ce,vertexShader:"in vec3 position;void main(){gl_Position=vec4(position.xy,0,1);}",fragmentShader:`precision highp float;precision highp sampler2D;uniform sampler2D a,b,c,m;uniform float w,sp,solo;uniform vec2 r;uniform vec3 fo;uniform vec2 cab;out vec4 o;
  float bordo(ivec2 p){vec4 A=texelFetch(a,p,0),B=texelFetch(b,p,0);float e=0.;ivec2 D[4]=ivec2[4](ivec2(1,0),ivec2(0,1),ivec2(1,1),ivec2(1,-1));for(int i=0;i<4;i++){vec4 u=texelFetch(a,p+D[i],0),v=texelFetch(a,p-D[i],0),x=texelFetch(b,p+D[i],0),y=texelFetch(b,p-D[i],0);if(u.w==252.||v.w==252.||A.w==252.)continue;if(u.w!=A.w||v.w!=A.w)e=1.;else if(A.w>.5){float s=abs(x.y+y.y-2.*B.y);if(s>3.5)e=1.;if((x.x!=B.x&&dot(u.xyz,A.xyz)<.9)||(y.x!=B.x&&dot(v.xyz,A.xyz)<.9))e=max(e,.8);}}return e;}
  vec3 tono(vec3 x){x*=1.02;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){ivec2 p=clamp(ivec2(gl_FragCoord.xy),ivec2(1),ivec2(r)-2);float x=gl_FragCoord.x/r.x;vec3 k;if(x<w){vec4 M=texture(m,gl_FragCoord.xy/r);k=min(vec3(1),pow(tono(M.rgb),vec3(1./2.2))+(fo+vec3(.34,.245,.15)*smoothstep(1.,.72,gl_FragCoord.y/r.y)*smoothstep(0.,.25,gl_FragCoord.y/r.y)*(cab.x*exp(-3.2*length((gl_FragCoord.xy/r-vec2(.14,.82))*vec2(1.,1.15)))+cab.y*exp(-3.2*length((gl_FragCoord.xy/r-vec2(.86,.82))*vec2(1.,1.15)))))*(1.-M.a));}
   else{vec4 A=texelFetch(a,p,0),C=texelFetch(c,p,0);float e=bordo(p),sv=1.;for(int i=-2;i<3;i++)for(int j=-2;j<3;j++){ivec2 z=p+ivec2(i,j);if(texelFetch(a,z,0).w>.5)sv=min(sv,texelFetch(c,z,0).a);}k=A.w>.5?C.rgb:vec3(1);if(solo<.5)k=mix(k,vec3(.05),e*sv);else if(solo<1.5)k=vec3(1.-e*step(.5,sv));}
   if(w>0.&&w<1.&&abs(x-w)<2.5/r.x*max(1.,r.x/900.))k=vec3(1.,.933,0.);k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)/170.*step(x,w)*step(fo.x,.5);o=vec4(k,1);}`}));pt.frustumCulled=!1,tt.add(pt);let H={az:0,el:0,z:1,x:0,y:0},Se=t,te=0,ce=0,Ae=[30,16,0,-200,330,560,4200],Ee=(le,Me)=>{le===te&&Me===ce||(te=le,ce=Me,v.setSize(te,ce,!1),[C,b].forEach(Oe=>Oe.setSize(te,ce)),Ce.r.value.set(te,ce))},We=()=>{let[le,Me,Oe,ct,_t,wt,A]=Ae,B=(le+H.az)*Math.PI/180,Y=Math.max(-60,Math.min(90,Me+H.el))*Math.PI/180;Ue.position.set(Oe+Math.sin(B)*Math.cos(Y)*A,ct-Math.cos(B)*Math.cos(Y)*A,_t+Math.sin(Y)*A);let Z=wt/H.z,G=Math.min(te,ce*1.35),ue=Z/2*te/G,j=Z/2*ce/G,ye=A*.12,_e=ye/A;Ue.near=ye,Ue.far=A+3e3,Y>1.5?Ue.up.set(0,1,0):Ue.up.set(0,0,1),Ue.lookAt(Oe,ct,_t),Ue.updateMatrixWorld();let ze=H.x*Z,ke=H.y*Z;return Ue.projectionMatrix.makePerspective((ze-ue)*_e,(ze+ue)*_e,(ke+j)*_e,(ke-j)*_e,ye,Ue.far),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),A},vt=(...le)=>new J(...le),Rt=vt(0,.3420201,.9396926),ut=vt(1,0,0),nn=Math.PI/180,Fn=(le,Me,Oe)=>vt(le,.3420201*Me-.9396926*Oe,.9396926*Me+.3420201*Oe),Nr=Fn(121.55,188,358),Ga=vt(0,0,0),$t=new on,lr=new on,cr=(le,Me)=>{let Oe=ct=>Me[ct]||0;return le==="comandi"||/^c(Su|Dx|Giu|Sx)$/.test(le)?($t.setFromAxisAngle(ut,(Oe("cGiu")-Oe("cSu"))*16*nn).multiply(lr.setFromAxisAngle(Rt,(Oe("cDx")-Oe("cSx"))*16*nn)),[$t,Nr,Xs.clone().multiplyScalar(Oe("ok")*2.8)]):le==="volSu"||le==="volGiu"?[$t.identity(),_n,Xs.clone().multiplyScalar(Oe(le)*3.4)]:le==="clacsonS"||le==="clacsonD"?[$t.identity(),_n,Xs.clone().multiplyScalar(Oe(le)*.13)]:le==="frecciaS"||le==="frecciaD"?[$t.identity(),_n,Xs.clone().multiplyScalar(-Oe(le)*5)]:le==="abbaS"||le==="abbaD"?[$t.identity(),_n,Xs.clone().multiplyScalar(Oe(le)*.13)]:le==="emergenza"?[$t.identity(),_n,Rt.clone().multiplyScalar(-Oe(le)*3.6)]:null},Fr=({pos:le={},luce:Me={},cabina:Oe=[0,0],ruota:ct=0,w:_t=2,cam:wt,on:A=1,passeggero:B=null,assetto:Y=[0,0],solo:Z=0,moto:G={}})=>{Ce.solo.value=Z,Ve(...Y),wt&&(Ae=wt);let ue=We();if(oe.value=A,y.value.set(...Oe),i&&(i(F),W.needsUpdate=!0),se){let j=B!==null;if(se.L.visible=se.V.visible=j,j){let[ye,_e,ze]=B.p||is.toArray(),ke=new on().setFromAxisAngle(lv,(B.giro||0)*Math.PI/180).multiply(new on().setFromAxisAngle(it,(B.alza||0)*Math.PI/180));E.forEach(st=>{st.quaternion.copy(ke),st.position.set(ye,_e,ze)}),s(Qe),se.t.needsUpdate=!0,se.U.on.value=B.on??1;let Ie=new J(0,-.93969,.34202).applyQuaternion(ke),$e=Ue.position.clone().sub(new J(ye,_e,ze)).normalize(),je=B.libero||0;se.U.vede.value=Math.max(je,Math.max(0,Math.min(1,(Ie.dot($e)-.915)/.04))*.99+.01)}}[de,ne].concat(se||[]).forEach(j=>j.U.d0.value=ue),P.forEach(j=>j.quaternion.setFromAxisAngle(Xs,ct*Math.PI/180));for(let j of me){let ye=hv[j.g],_e=le[j.sch?"vetro":ye||j.g]||[0,0,0,0],ze=(j.f==="freccia"?-(Me[j.g]||0):Me[j.g])||(ye&&Me[ye]?Me[ye]*(j.f==="freccia"?-1:1):0),ke=_e!==null&&(j.f!=="fessura"||_t<1)&&_e[4]!==0&&(B!==null||!(j.pa||j.g==="plancia"||j.g==="sedili"));for(let He of[j.L,j.V])He.visible=ke,j.pa?He.position.set(-is.x,-is.y,-is.z):j.gira?He.position.set(_e[0]-_n.x,_e[1]-_n.y,_e[2]-_n.z):He.position.set(_e[0],_e[1],_e[2]);if(!j.sch&&j.f!=="alluminio"){let He=cr(j.g,G);if(He)for(let De of[j.L,j.V])De.quaternion.copy(He[0]),De.position.add(He[1]).sub(He[1].clone().applyQuaternion(He[0])).add(He[2])}if(j.sch){j.L.material.uniforms.d0.value=ue;continue}let Ie=j.f==="fessura"||j.f==="alluminio"&&(j.g==="comandi"||j.g==="volume"),$e=j.L.material.uniforms,je=Ie?0:Math.max(Math.abs(ze),_e[3]||0),st=Z&&_u.has(j.f)?[.12,.12,.13]:yu[j.f][0],Vt=j.f==="bianco"||j.f==="freccia"&&ze<=0?[0,0,0]:[1,.93,0];if($e.gia.value=je,$e.d0.value=ue,$e.col.value.set(...st.map((He,De)=>He+(Vt[De]-He)*je)),j.V.material.gia.value=Ie?0:ze,/^vol/.test(j.g)&&j.f==="gomma"&&(j.V.material.gia.value=1,j.V.material.zona.value.set(Me.volSu||Me.volume||0,Me.volGiu||Me.volume||0,3)),j.g==="comandi"&&j.f==="gomma"){let He=null,De=0;for(let hn in xu)(Me[hn]||0)>De&&(De=Me[hn],He=hn);He?j.V.material.zona.value.set(...xu[He]):j.V.material.zona.value.set(0,0,0),He&&(j.V.material.gia.value=De)}}ne.U.vede.value=1-Math.min(1,Math.abs(Me.ok||Me.comandi||0));{let j=cr("comandi",G);[ne.L,ne.V].forEach(ye=>{let _e=j[1].clone().sub(_n);ye.quaternion.copy(j[0]),ye.position.copy(_e).sub(_e.clone().applyQuaternion(j[0])).add(j[2])})}Ce.w.value=_t,_t<1.01&&(v.setRenderTarget(C),v.setClearColor(0,0),v.clear(),v.render(w,Ue)),_t>0&&(v.setRenderTarget(b),v.setClearColor(0,0),v.clear(),v.render(_,Ue)),v.setRenderTarget(null),v.render(tt,Xe)},ti=new wa;return{usa:(le,Me)=>{H=le,Se=Me},scrivi:Fe,tela2:k,tela:Q,tela3:t,disegna:Fr,misura:Ee,colpito:(le,Me,Oe)=>{let ct=Se.clientWidth,_t=Se.clientHeight,wt=null;for(let[A,B]of[[0,0],[12,0],[-12,0],[0,12],[0,-12]]){let Y=new ot((le+A)/ct*2-1,1-(Me+B)/_t*2),Z=new J(Y.x,Y.y,-1).unproject(Ue),G=new J(Y.x,Y.y,.5).unproject(Ue);ti.set(Z,G.sub(Z).normalize()),ti.near=0,ti.far=1e5;let ue=ti.intersectObjects([...me.map(j=>j.V),...se?[se.V]:[]].filter(j=>j.visible),!1)[0];if(ue&&(wt||(wt=ue.object.gr),Oe.has(ue.object.gr)))return{g:ue.object.gr,uv:ue.uv,x:ue.point.x,y:ue.point.y,z:ue.point.z}}return{g:wt}},punto:(le,Me,Oe)=>{let ct=new J(le,Me,Oe).project(Ue);return[(ct.x+1)/2,(1-ct.y)/2]},lascia:()=>{try{v.dispose()}catch{}}}}var Dt=null,Rr=null,mi=null,Su=0,rc=new Set,ac=t=>Rr||(Rr=bu(document.createElement("canvas"),{base:t,schermo:e=>mi&&mi.o.schermo&&mi.o.schermo(e),secondo:e=>mi&&mi.o.secondo&&mi.o.secondo(e)}).then(e=>{e.scrivi("logo/brand");let n=!1;return e.tela3.addEventListener("webglcontextlost",i=>{if(i.preventDefault(),n)return;n=!0,Dt===e&&(Dt=Rr=mi=null),e.lascia();let s=()=>{Dt||Rr||document.hidden||ac(t).catch(()=>{++Su<6&&setTimeout(s,1500)})};setTimeout(s,300),document.addEventListener("visibilitychange",s)}),Dt=e,Su=0,rc.forEach(i=>i.sporca&&i.sporca()),e},e=>{throw Rr=null,e})),ss=async(t,e)=>{await ac(e.base);let n=t.getContext("2d",{alpha:!1}),i={az:0,el:0,z:1,x:0,y:0},s=0,r=0,a=null,o={o:e},l=()=>{Dt.usa(i,t),mi=o},h=()=>{let d=t.clientWidth,p=t.clientHeight,g=window.PIX||Math.min(2,Math.sqrt(36e5/Math.max(1,d*p)),Math.max(1.5,(window.devicePixelRatio||1)*1.1)),v=Math.max(2,Math.round(d*g)),m=Math.max(2,Math.round(p*g));(v!==s||m!==r)&&(s=t.width=v,r=t.height=m)},c=d=>{if(a=d,s||h(),!Dt){ac(e.base).catch(()=>{});return}l(),Dt.misura(s,r),Dt.disegna(d),n.drawImage(Dt.tela3,0,0)},u=()=>Dt?(mi!==o&&a?(l(),Dt.misura(s||2,r||2),Dt.disegna(a)):l(),!0):!1;return Object.assign(o,{S:i,scrivi(){},misura:h,disegna:c,riposa:()=>{s=r=0,t.width=t.height=8},colpito:(d,p,g)=>u()?Dt.colpito(d,p,g):{g:null},punto:(...d)=>u()?Dt.punto(...d):[0,0],chiudi:()=>rc.delete(o),get tela(){return Dt?Dt.tela:t},get tela2(){return Dt?Dt.tela2:t}}),rc.add(o),o};window.volanteMotore=()=>Dt;var uv=t=>Math.max(0,Math.min(1,t)),$s=t=>(t=uv(t),t*t*(3-2*t)),rs=(t,e)=>{if(t<=e[0][0])return e[0][1];for(let n=0;n<e.length-1;n++)if(t<e[n+1][0])return e[n][1]+(e[n+1][1]-e[n][1])*$s((t-e[n][0])/(e[n+1][0]-e[n][0]));return e[e.length-1][1]},Bt=(t,e,n,i=.7)=>$s((t-e)/i)*(1-$s((t-n+i)/i)),Tu=(t,e)=>{if(t<=e[0][0])return e[0][1];for(let n=0;n<e.length-1;n++)if(t<e[n+1][0])return e[n][1]+(e[n+1][1]-e[n][1])*(t-e[n][0])/(e[n+1][0]-e[n][0]);return e[e.length-1][1]},as=(t,e,n=.14)=>$s((t-e+.1)/.1)*(1-$s((t-e-n)/.2)),wu=74;var Ui=t=>{let e=t>=35.5?1:0,n=Bt(t,16.8,35,3.4),i=Bt(t,16.8,34,1.3),s=t>21.6&&t<30.6&&t*1.45%1<.55,r=e?Tu(t,[[35.5,900],[47,1700],[48,5e3],[74,6671]]):Tu(t,[[0,ln-3600],[9,ln-2900],[17,ln-820],[29.5,ln],[34,ln+230],[36,ln+300]]),a=rs(t,[[0,0],[3,47],[8,50],[10.8,130],[17,130],[21,110],[25,80],[31,72],[35,112],[37,130],[57,130],[60,110],[68,110],[71,130],[74,130]]),o=t<9?50:t<20?130:t<35.5?80:130;return{schermo:{on:1,marcia:"D",leg:e,s:r,zoom:0,largo:i,istr:Bt(t,18,33,.8),cx:.64,cart:1,dist:Math.max(0,ln-r),oltre:Math.max(0,r-ln),batti:s,fd:s,alto:e?9e3:6200,av:e?3300:1600,nomi:1,vel:a,limite:o,auton:e?t<47.6?64-(t-36)*.2:338-(t-48)*.2:212-t*.12,serb:e?t<47.6?.15:.83:.52,riserva:e&&t<47.6,ora:e?t<47.6?"10:48":"11:27":t<17?"9:12":"9:31",mancano:e?t<47.6?142:104:290-Math.round(t*.25),arrivo:t<47.6?"12:10":"12:28",vol:8+Math.max(0,Math.min(6,Math.floor((t-5)*3))),volk:Bt(t,4.8,8.4,.4),benz:Bt(t,37.2,47.2,.6),staz:Bt(t,37.4,47.4,.8),scelta:t<41.7?0:1,scelto:Bt(t,43.4,48,.4),lamp:Bt(t,49.2,56.6,.6),spia:$s((t-56)/.6),batt:t*.8%1,pag:(6-Bt(t,57.8,66.6,.45))%6,terg:{i:t<61.8||t>69?3:t<62.6?2:t<63.4?1:0,liv:t<61.8||t>69?0:t<62.6?1:t<63.4?2:3,lava:0,che:"",fP:Bt(t,57.8,69.8,.6),fase:t<64?t*.75:48+(t-64)*1.3},taglio:Math.max(Bt(t,35,36,.5),Bt(t,47.1,48.1,.5))},ruota:rs(t,[[0,0],[1.5,-7],[4,5],[7,-3],[10,0],[21,0],[23,4],[25,0],[27.5,3],[29.4,12],[31.4,14],[33.4,6],[35,0],[40,-3],[44,2],[52,3],[58,-2],[66,2],[74,0]]),luce:{volSu:Bt(t,4.9,7.7,.25),frecciaD:Bt(t,20.9,22.5,.3),cGiu:Bt(t,41.3,42.5,.2),ok:Bt(t,43,44.2,.2),cSu:Bt(t,61.5,64.1,.2)},moto:{volSu:Math.max(...[1,2,3,4,5,6].map(l=>as(t,5+l/3,.06))),frecciaD:as(t,21.4),cGiu:as(t,41.7),ok:as(t,43.4),cSu:Math.max(as(t,61.8),as(t,62.6),as(t,63.4))},cam:[rs(t,[[0,-9],[9,0],[74,0]]),rs(t,[[0,24],[17,26],[74,26]]),0,rs(t,[[0,-185],[17,-150],[21,-132],[32,-132],[36.5,-140],[39,-180],[66,-180],[69,-165],[74,-150]]),rs(t,[[0,350],[14,362],[18,402],[34,402],[36.5,400],[39,374],[66,374],[69,384],[74,358]]),rs(t,[[0,460],[14,430],[18,330],[34,330],[36.5,335],[39,392],[68,392],[74,440]]),900]}};var jn=(t,e,n)=>Math.max(e,Math.min(n,t)),Pr=()=>{let t={pag:0,p:0,radio:0,vol:10,clima:{i:0,v:[21,20.5,3]},luci:{i:0,v:[0,0,0]},luce:[0,0],modo:1,terg:{i:3,liv:0,piove:!1,torna:0,da:0,fP:0,fase:0,lava:0,che:""},ch:null,fC:0,menu:null,fM:0,avv:0,fA:0,park:!1,ozio:0,tel:null,fT:0,nuovo:""},e=()=>{let[c,u,d]=t.luci.v;return[Math.max(c,u)/5,Math.max(c,d)/5]},n=t.terg,i=()=>{t.ch&&(t.ch.fine=!0)},s=()=>{t.ch&&(t.ch.fine=!0,t.ch.rif=3)},r=["Anna","Marco","Luca",0,1],a=()=>{t.menu=null,t.avv=0,t.pag=0,n.torna=0,t.tel={i:0,m:"lista",t:9}},o=()=>{t.menu=null,t.avv=0,t.pag=0,n.torna=0,t.ozio=0,t.ch&&(t.ch=null),t.tel={i:1,m:"voce",t:0}},l=c=>{t.tel=null,t.ch={tipo:"tel",st:1,mic:!0,t:-3.2,nas:!0,chi:r[c],esce:!0},t.fC=0},h=c=>{if(t.menu=null,c===0)return a();c===6?t.park=!0:c===7?t.avv=6:(t.avv=0,t.pag=c,n.torna=0)};return{S:t,ascolta:o,rubrica:a,menu:()=>{t.avv=0,t.tel=null,t.menu={i:t.pag,t:7},t.ch&&(t.ch.st?t.ch.nas=!0:i())},vai:c=>{t.ozio=0,t.menu=null,t.tel=null,t.avv=0,t.pag=c,n.torna=0,t.ch&&(t.ch.st?t.ch.nas=!0:i())},piove:c=>{c&&!n.piove&&(t.pag!==5&&(n.da=t.pag),t.pag=5,n.torna=6,n.i=3,n.liv=0),c||(n.liv=0,n.i=3,n.torna>0&&(t.pag=n.da),n.torna=0),n.piove=c},chiama:c=>{t.tel=null,t.ch={tipo:c,st:0,mic:!0,t:0,nas:!1}},chiudi:i,ok:()=>{let c=t.ch;if(t.tel)return t.tel.m==="lista"?l(t.tel.i):0;if(t.menu)return h(t.menu.i);if(t.avv>0){t.avv=0;return}if(c&&!c.fine&&c.nas)return i();if(!c||c.fine||c.nas){t.pag===5&&n.i>3&&!(n.lava>0)?(n.lava=2.6,n.che=n.i===4?"vetro":"fari",n.torna>0&&(n.torna=5)):(!c||c.fine||c.nas)&&(t.menu={i:t.pag,t:7},n.torna=0);return}c.st=1,c.nas=!0},dir:c=>{t.ozio=0;let u=t.ch,d=t.menu,p=t.tel;if(p){c==="cSx"||c==="cDx"||p.m==="voce"?t.tel=null:(p.t=9,p.i=jn(p.i+(c==="cSu"?-1:1),0,4));return}if(d){d.t=7;let g=d.i+({cSx:-1,cDx:1,cSu:-4,cGiu:4}[c]||0);g>=0&&g<8&&(d.i=g);return}if(t.avv=0,u&&!u.fine&&!u.nas){c==="cGiu"&&s();return}if(u&&!u.fine&&u.nas&&t.pag===0&&c==="cGiu"){i();return}if(t.pag===5&&(c==="cSu"||c==="cGiu")){n.i=jn(n.i+(c==="cSu"?-1:1),0,5),n.i<4&&(n.liv=3-n.i),n.torna>0&&(n.torna=5);return}if(n.torna=0,c==="cSx"||c==="cDx")t.pag=(t.pag+(c==="cDx"?1:5))%6;else{let g=c==="cSu"?-1:1;(t.pag===1||t.pag===0)&&(t.radio=(t.radio+g+5)%5),t.pag===2&&(t.clima.i=jn(t.clima.i+g,0,2)),t.pag===3&&(t.luci.i=jn(t.luci.i+g,0,2)),t.pag===4&&(t.modo=jn(t.modo+g,0,4))}},piu:c=>{if(t.ozio=0,t.pag<2)return t.vol=jn(t.vol+c*2,0,30),t.pag===0;if(t.pag===2){let u=t.clima.i;t.clima.v[u]=u<2?jn(t.clima.v[u]+c*.5,16,28):jn(t.clima.v[2]+c,0,7)}if(t.pag===4&&(t.modo=jn(t.modo-c,0,4)),t.pag===3){let u=t.luci,d=u.i;u.v[d]=jn(u.v[d]+c,0,5)}return!1},passo:c=>{let u=!1;if(t.tel){let v=t.tel;u=!0,t.ut=v,v.m==="lista"?(v.t-=c)<=0&&(t.tel=null):(v.t+=c)>4.2&&(l(v.i),t.nuovo="voce")}t.pag&&!t.menu&&!(t.ch&&!t.ch.fine&&!t.ch.nas)?(t.ozio+=c,u=!0,t.ozio>12&&(t.pag=0,t.ozio=0)):t.ozio=0,t.menu&&(t.menu.t-=c)<=0&&(t.menu=null),t.avv>0&&(t.avv=Math.max(0,t.avv-c)),(t.menu||t.avv>0)&&(u=!0),t.menu&&(t.um=t.menu);let d=(v,m,f)=>{let C=f-v[m];Math.abs(C)>.004?(v[m]+=C*Math.min(1,c*9),u=!0):v[m]=f};if(n.torna>0&&(n.torna-=c,u=!0,n.torna<=0&&(n.torna=0,t.pag===5&&(t.pag=n.da))),n.lava>0&&(n.lava=Math.max(0,n.lava-c),u=!0),(t.menu||t.fM>0)&&(!t.menu&&t.fM<.02?t.fM=0:d(t,"fM",t.menu?1:0)),d(t,"fA",t.avv>0?1:0),(t.tel||t.fT>0)&&(d(t,"fT",t.tel?1:0),u=!0),d(n,"fP",n.piove||n.liv?1:0),(n.piove||n.liv||n.lava>0)&&(n.fase+=c*[.75,.35,.75,1.3][n.liv],u=!0),t.ch){let v=t.ch;v.t+=v.st?c:0,v.w=(v.w||0)+c,u=!0,v.rif>0&&(v.rif-=c),d(t,"fC",v.rif>0?1:v.fine||v.nas?0:1),v.fine&&t.fC===0&&!(v.rif>0)&&(t.ch=null)}else t.fC=0;let p=((t.pag-t.p+3)%6+6)%6-3;return Math.abs(p)>.002?(t.p=((t.p+p*Math.min(1,c*9))%6+6)%6,u=!0):t.p=t.pag,e().forEach((v,m)=>{Math.abs(v-t.luce[m])>.003?(t.luce[m]+=(v-t.luce[m])*Math.min(1,c*7),u=!0):t.luce[m]=v}),u}}},Ni=t=>{let e=/^c(Su|Dx|Giu|Sx)$/,n=.342*t.y+.9397*t.z;if(e.test(t.g)||t.g==="volSu"||t.g==="volGiu")return t.g;if(t.g==="volume")return n>188?"volSu":"volGiu";if(t.g==="comandi"){let i=t.x-121,s=n-188;return Math.hypot(i,s)<7?"ok":Math.abs(i)>Math.abs(s)?i>0?"cDx":"cSx":s>0?"cSu":"cGiu"}return null};var Eu={it:{con:"Controllo iniziale",con2:"Si accendono tutte: cos\xEC sai che funzionano",spe:"Si spengono, se \xE8 tutto a posto",ric:"Ricordati di controllare",gua:"l\u2019anabbagliante destro",pur:"Puoi partire. Resta accesa una spia gialla.",N:["Freni","Batteria","Airbag","Cinture","Sterzo","Temperatura","Porte","ABS","Stabilit\xE0","Gomme","Luci","Lavavetri","Impianto","Pastiglie","Frecce","Posizione","Abbaglianti","Avviso"],par:"Come l\u2019ultima volta",par2:"Vuoi cambiare qualcosa?",R1:"Guida",R2:"Volante",pos:["Bloccato, posizione 1","Bloccato, posizione 2","Bloccato, posizione 3"],sc:"Va bene cos\xEC? Non fare niente",sc2:"Su e gi\xF9 scelgono, destra e sinistra cambiano",usc:"Esci dal parcheggio",usc2:"Da che parte \xE8 libero?",uD:"Avanti",uD2:"Strada libera: si parte subito",uR:"Retromarcia",uR2:"Si accendono le telecamere",uo:"OK per confermare",die:"Dietro",sin:"Parafango sinistro",dav:"Davanti",des:"Parafango destro",P:"Scegli D o R",R:"Retromarcia",D:"Avanti",via:"Premi OK per muoverti",mov:"In movimento",fer:"Fermo. Ora scegli D",osta:"Muro davanti. Scegli R",ost:"Ostacolo sul percorso",lib:"Via libera",pk:"Parcheggio",pk2:"Premi OK per entrare",fat:"Parcheggiata",fa2:"OK per finire"},en:{con:"Start-up check",con2:"They all light up, so you know they work",spe:"They go off if everything is fine",ric:"Remember to check",gua:"the right dipped headlight",pur:"You can set off. A yellow light stays on.",N:["Brakes","Battery","Airbag","Seat belts","Steering","Temperature","Doors","ABS","Stability","Tyres","Lights","Washer","Electrics","Brake pads","Indicators","Side lights","Main beam","Warning"],par:"Same as last time",par2:"Anything to change?",R1:"Drive",R2:"Wheel",pos:["Locked, position 1","Locked, position 2","Locked, position 3"],sc:"Happy with it? Do nothing",sc2:"Up and down choose, left and right change",usc:"Leave the parking space",usc2:"Which way is clear?",uD:"Forward",uD2:"Road clear: off you go",uR:"Reverse",uR2:"The cameras turn on",uo:"OK to confirm",die:"Rear",sin:"Left wing",dav:"Front",des:"Right wing",P:"Choose D or R",R:"Reverse",D:"Forward",via:"Press OK to move",mov:"Moving",fer:"Stopped. Now choose D",osta:"Wall ahead. Choose R",ost:"Obstacle on the path",lib:"All clear",pk:"Parking",pk2:"Press OK to go in",fat:"Parked",fa2:"OK to finish"}},Na=(t,e,n,i,s,r)=>{t.save(),t.translate(n,i),t.scale(s,s),t.strokeStyle=t.fillStyle=r,t.lineWidth=.1,t.lineJoin="round",t.lineCap="butt";let a=(...d)=>{t.beginPath(),d.forEach((p,g)=>g?t.lineTo(...p):t.moveTo(...p)),t.stroke()},o=(d,p,g,v=0,m=7,f)=>{t.beginPath(),t.arc(d,p,g,v,m),f?t.fill():t.stroke()},l=(d,p,g,v,m=0)=>{t.beginPath(),t.roundRect(d,p,g,v,m),t.stroke()},h=(d,p,g=.2)=>{t.font=`700 ${p}px Geist,Helvetica,Arial,sans-serif`,t.textAlign="center",t.textBaseline="alphabetic",t.fillText(d,0,g)},c=(d,p,g)=>{a([d,p-g],[d,p+g*.3]),o(d,p+g*.72,.07,0,7,1)},u=()=>{o(0,0,.62),o(0,0,.9,-.75,.75),o(0,0,.9,bt-.75,bt+.75)};if(e===0)u(),c(0,0,.38);else if(e===1)l(-.85,-.45,1.7,1.05,.06),a([-.6,-.45],[-.6,-.65],[-.3,-.65],[-.3,-.45]),a([.3,-.45],[.3,-.65],[.6,-.65],[.6,-.45]),a([-.62,.08],[-.26,.08]),a([.26,.08],[.62,.08]),a([.44,-.1],[.44,.26]);else if(e===2)o(-.25,-.62,.2),a([-.5,-.2],[-.3,.4],[.25,.4],[.55,.9]),a([-.35,-.1],[.05,.12]),o(.42,-.08,.36);else if(e===3)o(0,-.62,.24),t.beginPath(),t.moveTo(-.55,.85),t.quadraticCurveTo(-.6,-.2,0,-.24),t.quadraticCurveTo(.6,-.2,.55,.85),t.stroke(),a([-.4,-.02],[.5,.7]);else if(e===4)o(-.22,0,.68),o(-.22,0,.16),a([-.9,0],[-.38,0]),a([-.06,0],[.46,0]),a([-.22,.16],[-.22,.68]),c(.78,-.05,.5);else if(e===5){a([-.05,-.85],[-.05,.15]),o(-.05,.28,.15,0,7,1),a([-.05,-.7],[.25,-.7]),a([-.05,-.4],[.25,-.4]);for(let d of[.45,.8])t.beginPath(),t.moveTo(-.9,d),t.bezierCurveTo(-.6,d-.25,-.4,d+.25,d>.5?0:-.3,d),d<.5&&t.moveTo(.2,d),t.bezierCurveTo(.3,d-.25,.6,d+.25,.9,d),t.stroke()}else if(e===6)l(-.34,-.8,.68,1.6,.24),a([-.34,-.15],[-.85,-.4]),a([.34,-.15],[.85,-.4]),a([-.34,.3],[-.85,.1]),a([.34,.3],[.85,.1]);else if(e===7)u(),h("ABS",.5,.17);else if(e===8){t.beginPath(),t.moveTo(-.62,-.05),t.lineTo(-.4,-.55),t.lineTo(.4,-.55),t.lineTo(.62,-.05),t.lineTo(.62,.25),t.lineTo(-.62,.25),t.closePath(),t.stroke();for(let d of[-.4,.4])t.beginPath(),t.moveTo(d,.4),t.bezierCurveTo(d-.35,.55,d+.35,.7,d,.9),t.stroke()}else if(e===9){t.beginPath(),t.moveTo(-.5,-.8),t.bezierCurveTo(-1,-.1,-.75,.35,-.6,.62),t.lineTo(.6,.62),t.bezierCurveTo(.75,.35,1,-.1,.5,-.8),t.stroke();for(let d=-2;d<3;d++)a([d*.24,.62],[d*.24,.8]);c(0,-.05,.45)}else if(e===10){o(0,0,.4);for(let d=0;d<8;d++){let p=d*bt/4,g=Math.cos(p),v=Math.sin(p);a([g*.6,v*.6],[g*.92,v*.92])}}else if(e===15||e===16){t.beginPath(),t.moveTo(-.05,-.62),t.bezierCurveTo(.95,-.62,.95,.62,-.05,.62),t.bezierCurveTo(-.3,.3,-.3,-.3,-.05,-.62),t.stroke();for(let d=0;d<4;d++){let p=-.48+d*.32;a([-.4,p],[-.95,e===16?p:p+(e===15?0:.16)])}}else if(e===11){t.beginPath(),t.moveTo(-.85,-.1),t.quadraticCurveTo(0,-.6,.85,-.1),t.lineTo(.6,.75),t.quadraticCurveTo(0,.5,-.6,.75),t.closePath(),t.stroke(),a([0,.45],[0,-.55]);for(let d of[-1,1])t.beginPath(),t.moveTo(0,-.6),t.quadraticCurveTo(d*.25,-1,d*.5,-.62),t.stroke()}else if(e===12)t.beginPath(),t.moveTo(.2,-.9),t.lineTo(-.5,.15),t.lineTo(-.02,.15),t.lineTo(-.2,.9),t.lineTo(.5,-.18),t.lineTo(.02,-.18),t.closePath(),t.stroke();else if(e===13)o(0,0,.55),t.setLineDash([.2,.14]),o(0,0,.88,-.8,.8),o(0,0,.88,bt-.8,bt+.8),t.setLineDash([]);else if(e===14)for(let d of[-1,1])t.beginPath(),t.moveTo(d*.95,0),t.lineTo(d*.52,-.42),t.lineTo(d*.52,-.18),t.lineTo(d*.12,-.18),t.lineTo(d*.12,.18),t.lineTo(d*.52,.18),t.lineTo(d*.52,.42),t.closePath(),t.fill();t.restore(),e===17&&Xn(t,n,i,s*.92,r)},Cu=t=>t<7?Pn:t<14||t===17?mt:t===16?xt:Kt,Ln=[3,5.6,10.2,11.2],In=6.82,dv=11,Ru=(t,e)=>{let n=0,i=.95,s=0,r=Math.min(t,1.6);i-=r;let a=Math.max(0,t-1.6)/4.6;if(s=-a,n+=4.6*(1-Math.cos(a)),i-=4.6*Math.sin(a),e>0){let l=Math.min(e/5,bt/2-a),h=s-l;n+=5*(Math.cos(h)-Math.cos(s)),i+=5*(Math.sin(h)-Math.sin(s))*-1*-1;let c=Math.max(0,e-l*5);s=h,n+=Math.sin(s)*c,i+=Math.cos(s)*c}return{x:n,y:i,h:s}},Da=(t,e,n,i,s,r,a,o,l,h,c=0)=>{let u=(g,v,m,f=1,C=1,b=0)=>[e+g*r/2*f,n+v*a/2*C+b,m],d=[u(-1,-1,i),u(1,-1,i),u(1,1,i),u(-1,1,i)],p=[u(-1,-1,s,o,l,c),u(1,-1,s,o,l,c),u(1,1,s,o,l,c),u(-1,1,s,o,l,c)];[[d[0],d[1],p[1],p[0],.72],[d[1],d[2],p[2],p[1],.55],[d[2],d[3],p[3],p[2],.72],[d[3],d[0],p[0],p[3],.5],[p[0],p[1],p[2],p[3],1]].forEach(g=>t.push({p:g.slice(0,4),l:g[4],c:h}))},fv=(()=>{let t=[],e=(i,s,r,a)=>{let o=t.length;Da(t,i,s,.28,.92,1.82,4.3,.97,.97,a),Da(t,i,s-.15*r,.92,1.42,1.62,2.5,.82,.66,[26,31,36]);for(let l of[-1,1]){for(let h of[-1.35,1.35])Da(t,i+l*.84,s+h,0,.62,.2,.64,1,1,[14,15,17]);t.push({p:[[i+l*.5-.28,s-r*2.17,.62],[i+l*.5+.28,s-r*2.17,.62],[i+l*.5+.28,s-r*2.17,.78],[i+l*.5-.28,s-r*2.17,.78]],l:1,c:[200,40,34],pi:1},{p:[[i+l*.5-.28,s+r*2.17,.6],[i+l*.5+.28,s+r*2.17,.6],[i+l*.5+.28,s+r*2.17,.76],[i+l*.5-.28,s+r*2.17,.76]],l:1,c:[226,232,238],pi:1})}for(let l=o;l<t.length;l++)t[l].k=[i,s]},n=[[96,112,128],[168,172,176],[70,78,88],[150,60,48],[196,200,204],[58,84,110]];[-3,-2,-1,1,2,4].forEach((i,s)=>e(i*2.6,2.5,1,n[s])),[-4,-3,-1,0,2,3].forEach((i,s)=>e(i*2.6+.4,-10.2,s%2?1:-1,n[(s+3)%6]));for(let i of[-9.1,-3.9,6.5]){let s=t.length;Da(t,i,-7.3,0,3,.5,.5,1,1,[150,146,60]);for(let r=s;r<t.length;r++)t[r].k=[i,-7.3]}return t})(),pv=(()=>{let t=[];return[-3,-2,-1,1,2,4].forEach(e=>t.push([e*2.6,2.5,.91,2.15])),[-4,-3,-1,0,2,3].forEach(e=>t.push([e*2.6+.4,-10.2,.91,2.15])),t})(),Au=(t,e)=>{let n=[];for(let i=0;i<t.length;i++){let s=t[i],r=t[(i+1)%t.length];if(s[2]>e&&n.push(s),s[2]>e!=r[2]>e){let a=(e-s[2])/(r[2]-s[2]);n.push([s[0]+(r[0]-s[0])*a,s[1]+(r[1]-s[1])*a,e])}}return n},Ys=(t,e,n,i,s,r,a,o,l,h)=>{let c=Math.sin(a),u=Math.cos(a),d=Math.sin(o),p=Math.cos(o),g=i*l,v=([I,L,R])=>{let w=I-r[0],_=L-r[1],x=R-r[2],M=w*u-_*c,O=w*c+_*u;return[M,O*d+x*p,O*p-x*d]},m=I=>[e+i/2+g*I[0]/I[2],n+s/2-g*I[1]/I[2]];t.save(),t.beginPath(),t.rect(e,n,i,s),t.clip();let f=n+s/2-g*Math.tan(o),C=t.createLinearGradient(0,f-s*.5,0,f);C.addColorStop(0,"#1d2226"),C.addColorStop(1,"#3a4147"),t.fillStyle=C,t.fillRect(e,n,i,s),C=t.createLinearGradient(0,f,0,n+s),C.addColorStop(0,"#41484e"),C.addColorStop(1,"#5b636a"),t.fillStyle=C,t.fillRect(e,Math.max(n,f),i,s*2);let b=(I,L)=>{let R=Au(I.map(v),.08);R.length<3||(t.fillStyle=L,t.beginPath(),R.map(m).forEach((w,_)=>_?t.lineTo(...w):t.moveTo(...w)),t.closePath(),t.fill())},y=(I,L,R,w)=>b([[I,L,0],[R,L,0],[R,w,0],[I,w,0]],"#c9ced2");for(let I=-5;I<=6;I++){let L=I*2.6-1.3;y(L-.05,0,L+.05,5.2),y(L+.35,-7.9,L+.45,-13)}for(let I=-22;I<20;I+=3)y(I,-3.85,I+1.5,-3.75);[[[-30,5.7,0],[30,5.7,0],[30,5.7,3],[-30,5.7,3],"#6d7479"],[[-30,-13.4,0],[30,-13.4,0],[30,-13.4,3],[-30,-13.4,3],"#6d7479"],[[-30,5.69,.9],[30,5.69,.9],[30,5.69,1.15],[-30,5.69,1.15],"#9a8d2c"],[[-30,-13.39,.9],[30,-13.39,.9],[30,-13.39,1.15],[-30,-13.39,1.15],"#9a8d2c"]].forEach(I=>b(I.slice(0,4),I[4])),h&&h(I=>{let L=Au(I.map(v),.08);return L.length<3?null:L.map(m)}),fv.map(I=>{let L=v([I.p.reduce((w,_)=>w+_[0],0)/4,I.p.reduce((w,_)=>w+_[1],0)/4,I.p.reduce((w,_)=>w+_[2],0)/4]),R=v([...I.k,.6]);return[Math.hypot(...R)*10+Math.hypot(...L)*.35-(I.pi?.35:0),I,L]}).filter(I=>I[2][2]>-3).sort((I,L)=>L[0]-I[0]).forEach(([,I,L])=>{let R=Ft(1.12-Math.hypot(...L)/26,.35,1);b(I.p,`rgb(${I.c.map(w=>Math.round(w*I.l*R)).join()})`)}),t.restore()},Ua=()=>({t1:0,f:0,t:0,riga:0,marcia:"P",scelta:null,moto:!1,r:0,a:0,v:0,av:"",sterzo:0,uscita:null,ent:!1,fatto:!1,fine:!1}),Fa=()=>{let t={...Ua(),modo:1,pos:0};return{S:t,ricomincia:()=>Object.assign(t,Ua()),vai:e=>{Object.assign(t,Ua(),{t:e?99:0,f:Math.min(2,e)}),e===3&&Object.assign(t,{uscita:"R",scelta:"R"}),e===4&&Object.assign(t,{uscita:"R",r:In,marcia:"R",scelta:"D"}),e===5&&(t.f=3)},entra:()=>Object.assign(t,Ua(),{t:99,f:2,uscita:"P",ent:!0,r:In,scelta:"D"}),premi:e=>{if(t.f===0)e==="ok"&&(t.t<Ln[1]?t.t=Ln[1]-.02:t.f=1);else if(t.f===1){t.t1=0,e==="cSu"&&(t.riga=0),e==="cGiu"&&(t.riga=1);let n=e==="cDx"?1:e==="cSx"?-1:0;n&&(t.riga?t.pos=(t.pos+n+3)%3:t.modo=(t.modo+n+5)%5),e==="ok"&&(t.f=2)}else if(t.f===2&&!t.uscita)(e==="cSu"||e==="cGiu")&&(t.scelta=e==="cSu"?"D":"R"),e==="ok"&&t.scelta&&(t.scelta==="D"?(t.f=3,t.scelta=null):Object.assign(t,{uscita:"R",marcia:"R",moto:!0,scelta:null}));else if(t.f===2){if(t.fatto){e==="ok"&&(t.fine=!0);return}if(e==="ok"){if(!t.scelta)return;if(!t.ent&&t.scelta==="D"&&t.r<In-.1){t.av="muro";return}if(t.scelta==="P"){t.marcia="P",t.scelta=null;return}t.marcia=t.scelta,t.moto=!0,t.scelta=null}else{let n={cSu:"D",cGiu:"R",cSx:"P"}[e];if(!n)return;t.av="",t.moto&&(t.moto=!1),t.scelta=n}}},passo:e=>{if(t.f===0)return t.t+=e,t.t>=Ln[3]&&(t.f=1,t.t1=0),!0;if(t.f===1)return t.t1+=e,t.t1>=7&&(t.f=2,t.t1=0),!0;if(t.f!==2)return!1;let n=t.moto?t.marcia==="R"?Math.min(1.5,.35+Math.sqrt(Math.max(0,In-t.r))*.9):t.ent?Math.min(1.4,.28+Math.sqrt(Math.max(0,t.r-.3))*.8):1+t.a*.33:0,i=t.v;t.v+=(n-t.v)*Math.min(1,e*(n<t.v?5:2.2)),t.v<.02&&!t.moto&&(t.v=0),t.marcia==="R"&&t.v>0&&(t.r=Math.min(In,t.r+t.v*e),t.r>=In-.03&&(t.moto=!1,t.v=0,t.r=In)),t.marcia==="D"&&t.v>0&&(t.ent?(t.r=Math.max(.3,t.r-t.v*e),t.r<=.32&&Object.assign(t,{moto:!1,v:0,marcia:"P",fatto:!0})):(t.a+=t.v*e,t.a>dv&&(t.f=3,t.moto=!1)));let s=t.marcia==="R"?t.r>.9&&t.r<In-.2?26:0:t.marcia==="D"?t.ent?t.r>.9&&t.r<In-.2?26:0:t.a<2.4?-24:0:0,r=t.sterzo;return t.sterzo+=(s-t.sterzo)*Math.min(1,e*2.6),t.v!==i||Math.abs(t.sterzo-r)>.01||t.moto}}},qs=[446,836,30],Oa=(t,e,n)=>{let i=Eu[n],s=(w,_,x,M,O=he,T="left")=>{t.font=M,t.fillStyle=O,t.textAlign=T,t.textBaseline="alphabetic",t.fillText(w,_,x)};t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.fillStyle="#050607",t.fillRect(0,0,2036,992);let r=()=>Xn(t,qs[0],qs[1],qs[2],mt);if(e.f===0){let[w,_,x,M]=Ln,O=e.t,T=Ft((O-_)/.5);if(T<1){t.globalAlpha=1-T,s(i.con,90,98,X(700,62)),s(O<w?i.con2:i.spe,90,154,X(400,38),Je);for(let N=0;N<18;N++){let P=N<7?0:N<14?1:2,E=P<2?N%7:N-14,z=P<2?158+E*286:2036/2-429+E*286,U=262+P*196,$=Ft((O-w-N*.12)/.18),K=Ft((O-.1-N*.025)/.15)*(1-$),ae=t.globalAlpha;t.globalAlpha=ae*(1-K),Na(t,N,z,U,52,"#262d33"),t.globalAlpha=ae*K,Na(t,N,z,U,52,Cu(N)),t.globalAlpha=ae,s(i.N[N],z,U+98,X(400,34),K>.5?"#c4cad0":"#4a525a","center")}t.globalAlpha=1}if(T>0){let N=vn((O-x)/(M-x)),P=T*(1-Ft(N*3));t.globalAlpha=P,s(i.ric,2036/2,390,X(400,66),"#c4cad0","center"),s(i.gua,2036/2,500,X(700,100),he,"center"),s(i.pur,2036/2,610,X(400,44),Je,"center");let E=Lt(2036/2,qs[0],N),z=Lt(470,qs[1],N),U=Lt(110,qs[2],N);t.globalAlpha=Ft((N-.3)*6),Xn(t,E,z,U,mt),t.globalAlpha=1}return}if(e.f===1){let w=xn[n].modi,_=xn[n].mno;s(i.par,90,104,X(700,66)),s(i.par2,90,164,X(400,42),Je),[[i.R1,w[e.modo],_[e.modo]],[i.R2,i.pos[e.pos].split(", ")[1],i.pos[e.pos].split(", ")[0]]].forEach(([x,M,O],T)=>{let N=220+T*190,P=e.riga===T;if(t.fillStyle=P?xt:"#14191d",t.fillRect(70,N,1896,170),s(x,110,N+104,X(400,50),P?he:"#aab2ba"),T===0?tc(t,e.modo,470,N+85,50,he):(t.strokeStyle=he,t.lineWidth=5,t.beginPath(),t.arc(470,N+85,46,-.95,4.1),t.stroke(),t.beginPath(),t.arc(470,N+85,15,0,7),t.moveTo(424,N+85),t.lineTo(455,N+85),t.moveTo(485,N+85),t.lineTo(516,N+85),t.stroke()),s(M[0].toUpperCase()+M.slice(1),570,N+112,X(700,80)),s(O,1836,N+102,X(400,42),P?he:Je,"right"),P){t.fillStyle=he;for(let[E,z]of[[1876,-1],[1928,1]])t.beginPath(),t.moveTo(E+z*14,N+85),t.lineTo(E-z*12,N+63),t.lineTo(E-z*12,N+107),t.fill()}}),s(i.sc,2036/2,734,X(700,52),he,"center"),s(i.sc2,2036/2,790,X(400,38),Je,"center"),t.fillStyle="#20262c",t.fillRect(2036/2-420,826,840,8),t.fillStyle=xt,t.fillRect(2036/2-420,826,840*Math.min(1,e.t1/7),8),r();return}if(e.f===2&&!e.uscita){s(i.usc,90,104,X(700,66)),s(i.usc2,90,164,X(400,42),Je),[["D",i.uD,i.uD2],["R",i.uR,i.uR2]].forEach(([w,_,x],M)=>{let O=220+M*190,T=e.scelta===w;t.fillStyle=T?xt:"#14191d",t.fillRect(70,O,1896,170),t.fillStyle=T?he:"#20262c",t.fillRect(100,O+30,110,110),s(w,155,O+113,X(700,80),T?"#000":he,"center"),s(_,260,O+110,X(700,76)),s(x,1916,O+104,X(400,46),T?he:Je,"right")}),s(e.scelta?i.uo:i.P,2036/2,750,X(700,52),e.scelta?he:Je,"center"),r();return}let a=Ru(e.r,e.a),o=a.h,l=[Math.sin(o),Math.cos(o)],h=(w,_,x)=>[a.x+l[0]*w+l[1]*_,a.y+l[1]*w-l[0]*_,x],c=e.scelta||e.marcia,u=e.ent?c==="R":c!=="D",d=560,p=e.sterzo/26,g=(w,_)=>x=>{for(let M of[-.98,.98])for(let O=0;O<22;O++){let T=U=>{let $=_<0?p/4.6:p/5,K=_<0?-.95:3.55,ae=U,me=ae*$;return h(K+_*ae,M+(_<0?1:-1)*-(ae*ae)*$/2*1,.012)},N=T(.15+O*.16),P=T(.15+O*.16+.13),E=.05,z=x([[N[0]-l[1]*E,N[1]+l[0]*E,.012],[N[0]+l[1]*E,N[1]-l[0]*E,.012],[P[0]+l[1]*E,P[1]-l[0]*E,.012],[P[0]-l[1]*E,P[1]+l[0]*E,.012]]);z&&(t.fillStyle=O<5?Pn:O<12?mt:Kt,t.beginPath(),z.forEach((U,$)=>$?t.lineTo(...U):t.moveTo(...U)),t.fill())}};r();let v=(w,_)=>{t.font=X(500,36);let x=t.measureText(w).width;t.fillStyle="rgba(5,6,7,.72)",t.fillRect(_,d-64,x+36,50),s(w,_+18,d-27,X(500,36))};if(u)Ys(t,0,0,2036,d,h(-.98,0,1.05),o+bt,.235,.46,g(3,-1)),v(i.die,24);else{let _=936;Ys(t,0,0,540,d,h(3.3,-.95,.95),o-1.02,.24,.55),Ys(t,550,0,_,d,h(3.6,0,.95),o,.24,.62,g(3,1)),Ys(t,1496,0,540,d,h(3.3,.95,.95),o+1.02,.24,.55),v(i.sin,16),v(i.dav,566),v(i.des,1512)}let m=9;{let w=u?p/4.6:p/5;for(let _=0;_<6&&m>8;_+=.1)for(let x of[-.9,0,.9]){let M=u?h(-.98-_,x-_*_*-w/2,0):h(3.65+_,x-_*_*w/2,0);if(Math.abs(M[1])>40)continue;let O=M[1]>5.7||M[1]<-13.4;for(let[T,N,P,E]of pv)Math.abs(M[0]-T)<P&&Math.abs(M[1]-N)<E&&(O=!0);if(O){m=_;break}}}e.ent&&!u&&(m=Math.max(0,e.r-.3)+.5);let f=d+14,C=690,b=f+214,y=(w,_,x)=>{let M=c===w,O=e.marcia===w&&!e.scelta;t.fillStyle=M?e.scelta?he:xt:"#1a1f24",t.beginPath(),t.rect(_-54,x-54,108,108),t.fill(),s(w,_,x+27,X(700,76),M?e.scelta?"#000":he:"#aab2ba","center")};y("D",C,b-124),y("P",C-134,b),y("R",C,b+124);{let w=!!e.scelta;t.strokeStyle=w?mt:"#3a4249",t.lineWidth=3.5,t.beginPath(),t.arc(C,b,48,0,7),t.stroke(),s("OK",C,b+14,X(700,40),w?mt:"#5b636b","center")}s(Math.round(e.v*3.6),2036/2,f+274,X(700,170),he,"center"),s("km/h",2036/2,f+324,X(400,36),Je,"center");let I=1298,L=!e.moto&&e.r>=In-.1&&e.marcia==="R"&&!e.scelta,R=e.fatto?i.fat:e.ent&&e.scelta==="D"&&e.r>In-.1?i.pk:e.av==="muro"?i.osta:e.scelta?e.scelta==="P"?"P":i[e.scelta]:e.moto?i[e.marcia]:L?i.fer:e.marcia==="P"?i.P:i[e.marcia];s(R,I,f+124,X(700,48),e.av==="muro"?mt:he),s(e.fatto?i.fa2:e.av==="muro"?"":e.ent&&e.scelta==="D"&&e.r>In-.1?i.pk2:e.scelta?i.via:e.moto?i.mov:"",I,f+182,X(500,42),e.scelta?mt:"#c4cad0"),s(i.ost,I,f+292,X(400,34),Je),s(m>8?i.lib:(n==="it"?m.toFixed(1).replace(".",","):m.toFixed(1))+" m",I,f+356,X(700,58),m<.9?Pn:m<1.6?mt:he)},oc=(t,e,n)=>{let i=Eu[n],s=(f,C,b,y,I=he,L="left",R)=>{t.font=y,t.fillStyle=I,t.textAlign=L,t.textBaseline="alphabetic",R?t.fillText(f,C,b,R):t.fillText(f,C,b)};t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.fillStyle="#050607",t.fillRect(0,0,Ke,pi);let r=Ke/2,a=()=>Xn(t,62,Xt+162,32,mt),o=(f,C,b)=>{t.fillStyle=b?xt:"#14191d",t.fillRect(20,f,Ke-40,C)};if(e.f===0){let[f,C,b,y]=Ln,I=e.t,L=Ft((I-C)/.5);if(L<1){t.globalAlpha=1-L,s(i.con,30,84,X(700,62));for(let R=0;R<18;R++){let w=100+R%6*175,_=230+Math.floor(R/6)*205,x=Ft((I-f-R*.12)/.18),M=Ft((I-.1-R*.025)/.15)*(1-x),O=t.globalAlpha;t.globalAlpha=O*(1-M),Na(t,R,w,_,60,"#262d33"),t.globalAlpha=O*M,Na(t,R,w,_,60,Cu(R)),t.globalAlpha=O}s(I<f?n==="it"?"Si accendono tutte":"They all light up":n==="it"?"Se \xE8 tutto a posto, si spengono":"If all is fine, they go off",r,816,X(400,46),"#c4cad0","center"),t.globalAlpha=1}if(L>0){let R=vn((I-b)/(y-b));t.globalAlpha=L*(1-Ft(R*3)),Xn(t,r,210,110,mt),s(i.ric,r,430,X(400,56),"#c4cad0","center"),s(i.gua,r,520,X(700,70),he,"center",Ke-40),t.globalAlpha=1,R>.3&&a()}return}if(e.f===1){let f=xn[n].modi;s(i.par,30,90,X(700,66)),s(i.par2,30,154,X(400,46),Je),[[i.R1,f[e.modo]],[i.R2,i.pos[e.pos].split(", ")[1]]].forEach(([C,b],y)=>{let I=210+y*190,L=e.riga===y;o(I,170,L),s(C,56,I+104,X(400,46),L?he:"#aab2ba"),s(b[0].toUpperCase()+b.slice(1),Ke-56,I+108,X(700,68),he,"right")}),s(n==="it"?"Va bene cos\xEC?":"Happy with it?",r,700,X(700,58),he,"center"),s(n==="it"?"Non fare niente":"Do nothing",r,768,X(400,48),"#c4cad0","center"),t.fillStyle="#20262c",t.fillRect(r-330,816,660,12),t.fillStyle=xt,t.fillRect(r-330,816,660*Math.min(1,e.t1/7),12),a();return}if(e.f===2&&!e.uscita){s(i.usc,30,90,X(700,62),he,"left",Ke-60),s(i.usc2,30,154,X(400,46),Je),[["D",i.uD],["R",i.uR]].forEach(([f,C],b)=>{let y=210+b*190,I=e.scelta===f;o(y,170,I),t.fillStyle=I?he:"#20262c",t.fillRect(50,y+30,110,110),s(f,105,y+113,X(700,80),I?"#000":he,"center"),s(C,210,y+110,X(700,70))}),s(e.scelta?i.uo:i.P,r,740,X(700,54),e.scelta?he:Je,"center"),a();return}let l=Ru(e.r,e.a),h=l.h,c=[Math.sin(h),Math.cos(h)],u=(f,C,b)=>[l.x+c[0]*f+c[1]*C,l.y+c[1]*f-c[0]*C,b],d=e.scelta||e.marcia,p=e.ent?d==="R":d!=="D",g=e.sterzo/26,v=f=>C=>{for(let b of[-.98,.98])for(let y=0;y<22;y++){let I=x=>{let M=f<0?g/4.6:g/5,O=f<0?-.95:3.55;return u(O+f*x,b+(f<0?1:-1)*-(x*x)*M/2,.012)},L=I(.15+y*.16),R=I(.28+y*.16),w=.05,_=C([[L[0]-c[1]*w,L[1]+c[0]*w,.012],[L[0]+c[1]*w,L[1]-c[0]*w,.012],[R[0]+c[1]*w,R[1]-c[0]*w,.012],[R[0]-c[1]*w,R[1]+c[0]*w,.012]]);_&&(t.fillStyle=y<5?Pn:y<12?mt:Kt,t.beginPath(),_.forEach((x,M)=>M?t.lineTo(...x):t.moveTo(...x)),t.fill())}};p?Ys(t,0,0,Ke,Xt,u(-.98,0,1.05),h+bt,.235,.5,v(-1)):Ys(t,0,0,Ke,Xt,u(3.6,0,.95),h,.24,.62,v(1)),t.fillStyle="#050607",t.fillRect(0,Xt,Ke,pi),s(Math.round(e.v*3.6),r,Xt+136,X(700,152),he,"center"),s("km/h",r,Xt+190,X(400,38),Je,"center"),s(e.marcia,34,Xt+92,X(700,72),xt),a();let m=e.fatto?i.fat:e.ent&&e.scelta==="D"?i.pk:e.scelta?i[e.scelta]:i[e.marcia]||i.P;s(m,Ke-28,Xt+66,X(700,48),he,"right",330),s(e.fatto?i.fa2:e.scelta?n==="it"?"Premi OK":"Press OK":e.moto?i.mov:"",Ke-28,Xt+134,X(400,44),e.scelta?mt:"#c4cad0","right",330)};var nt=(t,e="")=>`<path d="${t}" ${e}/>`,$n='class="g"',os='class="f"',gi=`${nt("M0 118H320")}${nt("M132 118L26 212M188 118L294 212")}${nt("M160 128V138M160 150V166M160 182V206")}`,mv=(t,e)=>nt(`M${t} ${e}l-7 15`),gv={pioggia:`${gi}${[[40,26],[84,48],[128,22],[170,52],[214,28],[256,54],[290,24],[62,80],[110,92],[200,86],[244,96],[282,82],[20,62],[150,84]].map(t=>mv(...t)).join("")}${nt("M52 206L146 92M166 206L268 96",'class="s"')}${nt("M39 59A148 148 0 0 1 157 101M153 57A150 150 0 0 1 272 100",$n)}`,svincolo:`${gi}${nt("M214 118C236 124 268 138 312 158M200 118C226 130 262 152 300 182")}<rect x="196" y="30" width="92" height="46" ${os}/>${nt("M242 76V112")}${nt("M224 64C224 52 234 50 250 46M250 46l-10-4M250 46l-6 9",'class="k"')}`,musica:`${gi}${nt("M50 62H270")}${Array.from({length:23},(t,e)=>nt(`M${50+e*10} 62v${e%5===0?-18:-9}`)).join("")}${nt("M180 84V30",$n)}<text x="50" y="32" class="m">88</text><text x="270" y="32" class="m">108</text>`,caldo:`${gi}<text x="160" y="78" class="h">27\xB0</text>${nt("M92 94H228")}${nt("M92 94H204",$n)}`,notte:`<rect width="320" height="118" class="n"/>${gi}<path d="M132 118L40 212H280L188 118Z" ${os} opacity=".55"/>`,neve:`${gi}<text x="160" y="78" class="h">\u22121\xB0</text>${nt("M70 196C96 176 84 160 116 142M250 196C224 176 236 160 204 142",$n)}`,parcheggio:`${gi}<rect x="222" y="22" width="60" height="60" ${os}/><text x="252" y="66" class="h" style="font-size:40px">P</text>${nt("M252 82V116")}${nt("M196 150H262L292 206H212Z")}`,telefono:`${gi}<path transform="translate(160 62) scale(30) rotate(-43)" d="M-1 .1C-.9-.62 .9-.62 1 .1L.98 .38H.52L.44 0C.2-.12-.2-.12-.44 0L-.52 .38H-.98Z" ${os}/>${nt("M106 40Q94 62 106 84M214 40Q226 62 214 84")}`,riunione:`${gi}<circle cx="104" cy="62" r="20"/><circle cx="160" cy="62" r="20" ${os}/><circle cx="216" cy="62" r="20"/>${nt("M152 54Q148 62 152 70M160 50Q155 62 160 74M168 54Q172 62 168 70")}`},Ot=t=>`${gv[t]}${nt("M74 240A98 98 0 0 1 246 240",'class="v"')}`,ls=(t,e=2.2)=>["b","w"].map(n=>t.map(([i,s])=>`<path class="${n}" d="${i}" stroke-width="${s+(n==="b"?e:-e)}"/>`).join("")).join(""),mc=`<path class="r" d="M50 92Q46 84 55 82Q63 81 66 90L88 178Q89 184 96 184H168Q177 185 177 193Q177 201 168 201H84Q75 201 72 192Z"/>${ls([["M104 112L112 170",34],["M114 174L176 166",21],["M176 166L202 222",17],["M202 224L222 224",11],["M102 88V96",13]])}<circle class="r" cx="104" cy="66" r="22"/>${ls([["M104 114L134 146L174 124",13]])}${nt("M166 92L182 152",'class="v"')}${nt("M176 124L232 142",'class="v"')}${nt("M214 84L204 128",'class="v"')}`,Ut=`${mc}${nt("M132 62H300",'class="t"')}${nt("M290 54L304 62L290 70",$n)}${nt("M74 54Q66 66 74 78M62 46Q50 66 62 86",$n)}`,Pu=t=>`<path class="r" d="M50 92Q46 84 55 82Q63 81 66 90L88 178Q89 184 96 184H168Q177 185 177 193Q177 201 168 201H84Q75 201 72 192Z"/>${ls([["M104 112L112 170",34],["M114 174L176 166",21],["M176 166L202 222",17],["M202 224L222 224",11],["M102 88V96",13]])}<circle class="r" cx="104" cy="66" r="22"/>${t}`,lc=t=>`<path class="f" stroke="none" d="${t}"/>`,Iu=`${nt("M292 72V232")}<circle class="r" cx="292" cy="56" r="17"/>${nt("M283 56H301",'class="k"')}`,cc=nt("M20 232H306"),Du=[`${lc("M122 62L190 86L169 134Z")}${Pu(ls([["M104 114L140 154L172 124",13]])+'<rect class="r" x="176" y="84" width="11" height="52" rx="4" transform="rotate(24 181 110)"/>')}${cc}`,`${lc("M122 62L239 103L215 170Z")}${Iu}${nt("M166 92L182 152",'class="v"')}${Pu(ls([["M104 114L146 158L214 142",13]])+'<rect class="r" x="222" y="100" width="12" height="76" rx="3" transform="rotate(20 228 138)"/>')}${cc}`,`${lc("M124 60L320 24V194Z")}${Iu}${mc}${cc}`],yn=t=>{let e={su:[160,58,0],giu:[160,162,180],sx:[108,110,-90],dx:[212,110,90]},n=e[t];return`<circle cx="160" cy="110" r="88" class="v"/>${Object.entries(e).map(([i,[s,r,a]])=>`<path transform="translate(${s} ${r}) rotate(${a})" d="M-15 9L0-10L15 9Z" ${i===t||t==="sugiu"&&(i==="su"||i==="giu")?os:""}/>`).join("")}${t==="ok"?`<circle cx="160" cy="110" r="27" ${os}/>`:'<circle cx="160" cy="110" r="27"/>'}<text x="160" y="118">OK</text>`},Uu=t=>`<path class="${t?"f":"r"}" d="M112 26H208A18 18 0 0 1 226 44V110H94V44A18 18 0 0 1 112 26Z"/><path class="${t?"r":"f"}" d="M94 110H226V176A18 18 0 0 1 208 194H112A18 18 0 0 1 94 176Z"/><path d="M160 48V88M140 68H180" class="k"/><path d="M140 152H180" class="k"/>`,dc=Uu(1),Lu=Uu(0),fc=`${mc}${nt("M132 62H300",'class="t"')}${nt("M290 54L304 62L290 70",$n)}<circle cx="174" cy="124" r="12" class="g"/>`,vv={it:[[[Ot("svincolo"),"La strada cambia: arriva uno svincolo."],[Ut,"La voce lo dice una volta, con anticipo.","Tra un chilometro tieni la destra."],[fc,"Non devi premere niente. Le mani restano sul volante."]],[[Ot("musica"),"Vuoi cambiare musica."],[yn("su"),"Un tocco su o gi\xF9, senza guardare."],[Ut,"La voce dice il nome. Non serve controllare.","Jazz Notte."]],[[Ot("caldo"),"Hai caldo."],[Lu,"Meno, sotto il pollice sinistro."],[Ut,"La voce conferma il numero.","Ventuno gradi."]],[[Ot("notte"),"\xC8 buio e chi viaggia con te cerca qualcosa."],[dc,"Accendi solo la luce che serve, quanto basta."],[Ut,"Tu continui a vedere bene la strada.","Luce del passeggero accesa."]],[[Ot("neve"),"Comincia a nevicare."],[Ut,"L\u2019auto propone, tu decidi.","Fondo scivoloso. Passo alla guida Neve?"],[yn("ok"),"OK per accettare. Altrimenti non cambia niente."]],[[Ot("pioggia"),"Piove. L\u2019auto se ne accorge da sola."],[Ut,"Te lo dice una volta. Non devi controllare.","Piove. Ho acceso i tergicristalli."],[yn("su"),"Vuoi andare pi\xF9 veloce? Freccia su. Con OK lavi il vetro o i fari."]],[[Ot("telefono"),"Squilla il telefono."],[Ut,"La voce dice chi \xE8. Non serve leggere il nome.","Ti chiama Anna. Rispondi?"],[yn("ok"),"OK risponde, freccia gi\xF9 rifiuta."]],[[Ot("riunione"),"Sta per cominciare una riunione."],[Ut,"Si partecipa come a una telefonata.","La riunione delle dieci e mezza. Partecipi a voce?"],[yn("ok"),"OK spegne e riaccende il microfono."]],[[Ot("parcheggio"),"Hai trovato posto."],[yn("ok"),"OK apre il menu. Scegli Parcheggio e confermi."],[Ut,"Le telecamere si accendono davanti a te. La voce avvisa quando basta.","Fermo. Sei dentro."]]],en:[[[Ot("svincolo"),"The road changes: a junction is coming."],[Ut,"The voice says it once, in good time.","In one kilometre, keep right."],[fc,"Nothing to press. Your hands stay on the wheel."]],[[Ot("musica"),"You want different music."],[yn("su"),"One tap up or down, without looking."],[Ut,"The voice says the name. No need to check.","Late Jazz."]],[[Ot("caldo"),"You feel hot."],[Lu,"Less, under the left thumb."],[Ut,"The voice confirms the number.","Twenty-one degrees."]],[[Ot("notte"),"It is dark and your passenger is looking for something."],[dc,"Turn on only the light you need, just enough."],[Ut,"You still see the road well.","Passenger light on."]],[[Ot("neve"),"It starts to snow."],[Ut,"The car suggests, you decide.","Slippery road. Switch to Snow mode?"],[yn("ok"),"OK to accept. Otherwise nothing changes."]],[[Ot("pioggia"),"It rains. The car notices by itself."],[Ut,"It tells you once. No need to check.","It\u2019s raining. Wipers on."],[yn("su"),"Want them faster? Up arrow. OK washes the glass or the headlights."]],[[Ot("telefono"),"The phone rings."],[Ut,"The voice says who it is. No name to read.","Anna is calling. Answer?"],[yn("ok"),"OK answers, the down arrow declines."]],[[Ot("riunione"),"A meeting is about to start."],[Ut,"You join as on a phone call.","The ten thirty meeting. Join by voice?"],[yn("ok"),"OK turns the microphone off and on."]],[[Ot("parcheggio"),"You have found a space."],[yn("ok"),"OK opens the menu. Choose Parking and confirm."],[Ut,"The cameras turn on in front of you. The voice tells you when to stop.","Stop. You are in."]]]},pc={it:["Perch\xE9",["Decidere all\u2019ultimo momento mette in agitazione. Se sai prima che cosa fare, guidi con calma e la mappa serve solo da conferma.","Con un touchscreen bisogna cercare il punto, prendere la mira e poi controllare. Qui il pollice sa gi\xE0 dov\u2019\xE8 il tasto e la voce conferma. Agli occhi non resta niente da fare.","Il fastidio distrae quanto uno schermo. Il gesto \xE8 sempre lo stesso, sempre nello stesso punto: dopo qualche giorno lo fai senza pensarci.","Una luce forte in cabina fa vedere meno fuori. Poterla accendere solo da un lato evita di scegliere tra chi cerca qualcosa e chi guida.","Scegliere fra cinque possibilit\xE0 mentre la strada \xE8 difficile \xE8 troppo. Una domanda sola, con un s\xEC, si risolve in un attimo.","L\u2019avviso arriva una volta sola. Per due secondi disturba, ma ti toglie tre pensieri: accorgerti della pioggia, cercare il comando, controllare che funzioni. Poi resta un piccolo segno in basso, finch\xE9 piove.","Per decidere basta sapere chi chiama. Sentire il nome non ti fa abbassare gli occhi, e un tasto solo chiude la questione.","Parlare occupa gi\xE0 una parte della mente. Per questo in marcia non ci sono volti n\xE9 documenti da guardare. Il video si accende solo da fermi.","In manovra guardare lo schermo va bene: l\u2019auto \xE8 quasi ferma e le telecamere mostrano quello che dal posto di guida non si vede. Appena riparti si spengono da sole.","Chi guida ha bisogno di sentire la strada e gli avvisi. Chi siede accanto vuole il suo film. Con gli auricolari ognuno ha il suo suono e nessuno chiede all\u2019altro di abbassare."],"Ascolta la voce","Spegni la voce"],en:["Why",["Deciding at the last moment is stressful. If you know in advance what to do, you drive calmly and the map is only a confirmation.","With a touchscreen you look for the point, take aim and then check. Here the thumb already knows where the button is and the voice confirms. Nothing is left for the eyes to do.","Discomfort distracts as much as a screen. The gesture is always the same, always in the same place: after a few days you do it without thinking.","A strong light in the cabin makes it harder to see outside. Lighting one side only means not having to choose between who is searching and who is driving.","Choosing between five options while the road is difficult is too much. A single question, with a yes, is settled in a moment.","The message comes only once. It interrupts for two seconds, but saves you three thoughts: noticing the rain, looking for the control, checking that it works. Then a small sign stays at the bottom while it rains.","Knowing who is calling is enough to decide. Hearing the name does not make you look down, and a single button settles it.","Talking already takes up part of the mind. That is why there are no faces or documents to look at while moving. Video turns on only when parked.","While manoeuvring it is fine to look at the screen: the car is almost still and the cameras show what you cannot see from your seat. As soon as you set off they turn off by themselves.","The driver needs to hear the road and the messages. The person next to them wants their film. With earbuds each has their own sound and nobody has to ask for the volume to be turned down."],"Hear the voice","Turn the voice off"]};var xv='<g transform="translate(168 116) scale(1.5 1.5)"><ellipse cx="34" cy="0" rx="24" ry="29" transform="rotate(14 34 0)" class="r"/><path d="M14 -8Q-2 -16 -5 4Q-2 22 16 15" class="r"/><circle cx="41" cy="-3" r="6.5"/></g><g transform="translate(136 116) scale(-1.5 1.5)"><ellipse cx="34" cy="0" rx="24" ry="29" transform="rotate(14 34 0)" class="r"/><path d="M14 -8Q-2 -16 -5 4Q-2 22 16 15" class="r"/><circle cx="41" cy="-3" r="6.5"/></g><path d="M270 78Q288 114 270 150M290 62Q316 114 290 166" class="g"/><g transform="translate(360 0)"><rect x="106" y="18" width="108" height="204" rx="34"/><path d="M116 76Q160 58 204 76"/><rect x="120" y="94" width="32" height="34" rx="7" class="r"/><rect x="168" y="94" width="32" height="34" rx="7" class="f"/><rect x="120" y="156" width="32" height="34" rx="7" class="r"/><rect x="168" y="156" width="32" height="34" rx="7" class="r"/><path d="M90 96Q78 120 90 144M70 82Q50 120 70 158M230 96Q242 120 230 144M250 82Q270 120 250 158" class="g"/></g>',hc={it:["Con gli auricolari","In tutto l\u2019abitacolo","L\u2019audio si pu\xF2 ascoltare con gli auricolari oppure in tutto l\u2019abitacolo."],en:["With earbuds","In the whole cabin","The sound can be heard through earbuds or in the whole cabin."]};var Nu=(t,e)=>pc[t][e?3:2],uc=t=>t.replace(/(^|\s)(\S{1,2}) (?=\S)/g,"$1$2\xA0").replace(/(^|\s)(\S{1,2}) (?=\S)/g,"$1$2\xA0"),gc=(t,e)=>`<div class="as3-vg${e===9?" as3-v1":""}">${e===9?`<figure><div><svg viewBox="0 0 680 262" aria-hidden="true">${xv}<path d="M340 24V238" stroke-dasharray="3 9"/><text x="160" y="246">${hc[t][0]}</text><text x="520" y="246">${hc[t][1]}</text></svg></div><figcaption>${uc(hc[t][2],250)}</figcaption></figure>`:vv[t][e].map(([n,i,s],r)=>`<figure><div><svg viewBox="0 0 320 240" aria-hidden="true">${n}</svg>${s?`<q>${s}</q>`:""}</div><figcaption>${uc(i,250+r*320)}</figcaption></figure>`).join("")}</div><div class="as3-pq"><b>${pc[t][0]}</b><p>${uc(pc[t][1][e],1250)}</p></div>`,rt={it:{asc:"Ti ascolto.",chiamo:t=>`Chiamo ${t}.`,rub:"Chi vuoi chiamare?",gua:"Ricordati di controllare l\u2019anabbagliante destro.",svi:"Tra un chilometro tieni la destra, poi segui Porto.",bat:"La batteria non basta per arrivare. Scegli dove ricaricare.",lam:"L\u2019anabbagliante destro \xE8 spento. Cambialo alla prossima sosta.",park:"Parcheggio. Premi OK per entrare.",fatto:"Auto parcheggiata.",menu:"Menu aperto.",pag:t=>`Schermata ${t}.`,voce:t=>`${t}.`,radio:t=>`Stai ascoltando ${t}.`,vol:t=>t>=30?"Volume al massimo.":t<=0?"Volume a zero.":`Volume ${t}.`,ven:t=>t?`Aria a livello ${t}.`:"Aria spenta.",luc:t=>t?`Luce a livello ${t}.`:"Luce spenta.",cli:["Temperatura di chi guida.","Temperatura del passeggero.","Forza dell\u2019aria."],lci:["Luce di tutta la cabina.","Luce di chi guida.","Luce del passeggero."],risp:"Chiamata accettata.",fs:"Freccia accesa.",ab:["Abbaglianti spenti.","Abbaglianti accesi."],fo:"Svolta finita. La freccia si \xE8 spenta da sola.",eme:["Quattro frecce spente.","Quattro frecce accese."],sos:"Tieni premuto per chiamare i soccorsi.",sos2:"Sto chiamando i soccorsi. Ho inviato la posizione.",sta2:"Hai scelto la seconda colonnina, tra ventisei chilometri.",sosta:"Sosta aggiunta al percorso.",pref:"Guida e volante sono come l\u2019ultima volta. Vuoi cambiare qualcosa?",rig:["Modo di guida.","Posizione del volante."],pos:t=>`Posizione numero ${t}.`,usc:"Da che parte vuoi uscire?",sce:{D:"Marcia avanti. Confermi?",R:"Retromarcia. Confermi?",P:"Parcheggio. Confermi?"},va:{D:"Vado avanti.",R:"Vado indietro.",P:"Auto in parcheggio."},muro:"Davanti c\u2019\xE8 un muro. Scegli la retromarcia.",ferm:"L\u2019auto \xE8 ferma. Ora scegli la marcia avanti.",via2:"Buon viaggio.",sta:"Sembri stanco. C\u2019\xE8 un\u2019area di sosta tra sei chilometri.",mal:"Stai bene? Premi OK per rispondere.",acc:"Nessuna risposta. Accosto e chiamo i soccorsi.",aud:["Audio in tutto l\u2019abitacolo.","Audio nei tuoi auricolari.","Audio negli auricolari dell\u2019auto."],avv:"C\u2019\xE8 un avviso: controlla l\u2019anabbagliante destro.",piove:"Piove. Ho acceso i tergicristalli.",smette:"Ha smesso di piovere.",liv:["Tergicristalli automatici.","Tergicristalli intermittenti.","Tergicristalli lenti.","Tergicristalli veloci."],lav:["Lavaggio del vetro.","Lavaggio dei fari."],vetro:"Sto lavando il vetro.",fari:"Sto lavando i fari.",tel:"Chiamata da Anna.",rif:"Chiamata rifiutata. Ho risposto: sto guidando, ti richiamo.",riu:"Sta per iniziare la riunione delle dieci e mezza. Partecipi a voce?",torna:["Di nuovo in chiamata con Anna.","Di nuovo in riunione."],via:"Chiamata chiusa.",mic:["Microfono spento.","Microfono acceso."],gradi:t=>`${Math.floor(t)} gradi${t%1?" e mezzo":""}.`,modo:t=>`Modo di guida: ${t}.`},en:{asc:"I\u2019m listening.",chiamo:t=>`Calling ${t}.`,rub:"Who to call?",gua:"Remember to check the right dipped headlight.",svi:"In one kilometre keep right, then follow Porto.",bat:"The battery will not last to the destination. Choose where to charge.",lam:"Right dipped headlight off. Change it at the next stop.",park:"Parking. OK to go in.",fatto:"The car is parked.",menu:"Menu open.",pag:t=>`${t} screen.`,voce:t=>`${t}.`,radio:t=>`You are listening to ${t}.`,cli:["Driver temperature.","Passenger temperature.","Fan strength."],lci:["Whole cabin light.","Driver light.","Passenger light."],lav:["Wash the glass.","Wash the headlights."],vol:t=>t>=30?"Volume at maximum.":t<=0?"Volume at zero.":`Volume ${t}.`,ven:t=>t?`Fan at level ${t}.`:"Fan off.",luc:t=>t?`Light at level ${t}.`:"Light off.",risp:"Call answered.",fs:"Indicator on.",ab:["High beams off.","High beams on."],fo:"Turn completed. Indicator off.",eme:["Hazard lights off.","Hazard lights on."],sos:"Hold to call the emergency services.",sos2:"Calling for help. Position sent.",sta2:"Second charging point, in twenty-six kilometres.",sosta:"Stop added.",pref:"Same as last time. Anything to change?",rig:["Drive mode.","Wheel position."],pos:t=>`Position ${t}.`,usc:"Which way is clear?",sce:{D:"Forward. Confirm?",R:"Reverse. Confirm?",P:"Park. Confirm?"},va:{D:"Going forward.",R:"Going back.",P:"In park."},muro:"There is a wall ahead. Choose reverse.",ferm:"Stopped. Now choose forward.",via2:"Have a good trip.",sta:"You look tired. Rest area in six kilometres.",mal:"Are you all right? Press OK to answer.",acc:"No answer. Pulling over and calling for help.",aud:["Sound in the whole cabin.","Sound in your earbuds.","Sound in the car\u2019s earbuds."],avv:"To be checked: right dipped headlight.",piove:"It\u2019s raining. Wipers on.",smette:"The rain has stopped.",liv:["Automatic wipers.","Intermittent wipers.","Slow wipers.","Fast wipers."],vetro:"Washing the glass.",fari:"Washing the headlights.",tel:"Call from Anna.",rif:"Call declined. I replied: I\u2019m driving, I\u2019ll call you back.",riu:"The ten thirty meeting. Join by voice?",torna:["Back to the call with Anna.","Back to the meeting."],via:"Call ended.",mic:["Microphone off.","Microphone on."],gradi:t=>`${String(t)} degrees.`,modo:t=>`${t} mode.`}},f1={figura:Ut,mani:fc,tasto:dc,freccia:yn("su"),dito:`<path class="r" d="M70 20H190A18 18 0 0 1 208 38V104H52V38A18 18 0 0 1 70 20Z"/><path class="r" d="M52 104H208V170A18 18 0 0 1 190 188H70A18 18 0 0 1 52 170Z"/><path d="M130 42V82M110 62H150" class="k"/><path d="M110 146H150" class="k"/>${ls([["M150 76L196 150",17],["M206 140L214 168",18],["M222 146L226 170",17],["M236 154L238 172",15],["M176 176L196 164",15],["M214 176L226 236",42]])}`,due:`${ls([["M84 150V214",46],["M84 128V140",13],["M236 150V214",46],["M236 128V140",13]])}<circle class="r" cx="84" cy="106" r="24"/><circle class="r" cx="236" cy="106" r="24"/>${nt("M118 96Q160 64 200 96",$n)}${nt("M188 92L202 97L204 83",$n)}`,orecchio:`<circle class="r" cx="118" cy="122" r="58"/><path class="r" d="M104 108Q124 98 128 118Q128 134 112 140"/>${nt("M198 92Q216 122 198 152M222 76Q250 122 222 168",$n)}`,occhio:`<path class="r" d="M30 120Q84 66 138 120Q84 174 30 120Z"/><circle class="f" cx="84" cy="120" r="20"/>${nt("M150 120H290",'class="t"')}${nt("M280 111L296 120L280 129",$n)}`};var _v={it:{posto:"Il mio posto",R:["Temperatura","Luce di cortesia","Aria","Sedile caldo"],aud:"Audio",at_:"Dove vuoi sentirlo?",A:[["Abitacolo","Lo sentono tutti"],["I miei auricolari","Quelli che usi gi\xE0"],["In dotazione","Sono accanto allo schermo"]],an_:["Gli avvisi di guida passano sempre avanti","Chi guida continua a sentire la sua radio","Chi guida continua a sentire la sua radio"],cc:["In tutto l\u2019abitacolo","Nei tuoi auricolari","Negli auricolari in dotazione"],au0:"Gli avvisi di guida passano avanti",tk:"Solo per il passeggero",film:"Film",mus:"Musica",cu:"Audio negli auricolari",auto:"Nelle casse dell\u2019auto: Radio Citt\xE0",ti:"La luna sul mare",al:"Notturno",ar:"La tua musica",st:"Chi guida sembra stanco",st2:"Parlagli e proponi una pausa.",st3:"Area di sosta tra 6 km",ma:"Chi guida potrebbe stare male",m1:"Gli stiamo chiedendo se sta bene",m2:"L\u2019auto rallenta e accosta",m3:"Chiamata al 112, con la posizione",an:"Sta bene, annulla"},en:{posto:"My seat",R:["Temperature","Courtesy light","Air","Heated seat"],aud:"Audio",at_:"Where do you want to hear it?",A:[["Cabin","Everyone hears it"],["My earbuds","The ones you already use"],["Supplied","They sit next to the screen"]],an_:["Driving messages always come first","The driver still hears their own radio","The driver still hears their own radio"],cc:["In the whole cabin","In your earbuds","In the supplied earbuds"],au0:"Driving messages come first",tk:"For the passenger only",film:"Film",mus:"Music",cu:"Sound in the earbuds",auto:"On the car speakers: City Radio",ti:"Moon over the sea",al:"Nocturne",ar:"Your music",st:"The driver seems tired",st2:"Talk to them and suggest a break.",st3:"Rest area in 6 km",ma:"The driver may be unwell",m1:"We are asking if they are all right",m2:"The car slows down and pulls over",m3:"Calling 112, with the position",an:"They are fine, cancel"}},Qt=1320,ei=780,yv=(t,e,n,i,s)=>{t.save(),t.translate(e,n),t.scale(i,i),t.strokeStyle=t.fillStyle=s,t.lineWidth=.1,t.beginPath(),t.arc(0,.1,.8,bt,0),t.stroke(),t.beginPath(),t.roundRect(-1,.05,.42,.8,.15),t.roundRect(.58,.05,.42,.8,.15),t.fill(),t.restore()},Fu=(t,e,n,i,s,r)=>{t.save(),t.beginPath(),t.rect(n,i,s,r),t.clip();let a=t.createLinearGradient(0,i,0,i+r*.6);a.addColorStop(0,"#0b1d3c"),a.addColorStop(1,"#e08a5a"),t.fillStyle=a,t.fillRect(n,i,s,r);let o=n+s*(.62-6e-4*e*10),l=i+r*.3;t.fillStyle="#fff3d6",t.beginPath(),t.arc(o,l,r*.105,0,7),t.fill(),t.fillStyle="#5a4a66",t.beginPath(),t.moveTo(n,i+r*.6),[[0,.52],[.12,.44],[.22,.5],[.34,.38],[.48,.53],[.6,.56],[.78,.5],[.9,.54],[1,.49],[1,.62],[0,.62]].forEach(([u,d])=>t.lineTo(n+u*s,i+d*r)),t.fill(),a=t.createLinearGradient(0,i+r*.6,0,i+r),a.addColorStop(0,"#c9785a"),a.addColorStop(.25,"#3b4a6b"),a.addColorStop(1,"#0a1426"),t.fillStyle=a,t.fillRect(n,i+r*.6,s,r*.4),t.fillStyle="#ffe2b0";for(let u=0;u<16;u++){let d=u/16,p=i+r*(.615+.36*d*d+.01),g=s*(.03+.1*d)*(.7+.3*Math.sin(e*1.7+u*2.1));t.globalAlpha=.75-.5*d,t.fillRect(o-g/2+Math.sin(e*1.1+u)*s*.012,p,g,3+d*6)}t.globalAlpha=1;let h=n+s*(.24+.012*e%.6),c=i+r*.69+Math.sin(e*1.3)*4;t.fillStyle="#0a1020",t.beginPath(),t.moveTo(h-70,c),t.lineTo(h+78,c),t.lineTo(h+50,c+28),t.lineTo(h-52,c+28),t.fill(),t.fillStyle="#f1ead9",t.beginPath(),t.moveTo(h+2,c-190),t.quadraticCurveTo(h+80,c-80,h+72,c-12),t.lineTo(h+2,c-12),t.fill(),t.fillStyle="#d8cdb6",t.beginPath(),t.moveTo(h-6,c-160),t.quadraticCurveTo(h-54,c-70,h-58,c-12),t.lineTo(h-6,c-12),t.fill(),t.restore()},Ou=(t,e)=>{t.save(),t.scale(e,1),t.beginPath(),t.ellipse(.52,0,.36,.44,.25,0,7),t.stroke(),t.beginPath(),t.moveTo(.2,-.12),t.quadraticCurveTo(-.02,-.24,-.06,.06),t.quadraticCurveTo(-.02,.32,.24,.22),t.stroke(),t.beginPath(),t.arc(.62,-.04,.1,0,7),t.stroke(),t.restore()},vc=(t,e,n,i,s,r)=>{if(t.save(),t.translate(e,n),t.scale(i,i),t.strokeStyle=t.fillStyle=s,t.lineWidth=.055,t.lineJoin="round",r){t.beginPath(),t.roundRect(-.95,.1,1.9,.85,.34),t.stroke(),t.beginPath(),t.moveTo(-.82,.02),t.quadraticCurveTo(-.9,-.95,-.5,-.95),t.lineTo(.5,-.95),t.quadraticCurveTo(.9,-.95,.82,.02),t.stroke();for(let a of[-.42,.42])t.beginPath(),t.arc(a,.06,.24,bt,0),t.stroke(),t.beginPath(),t.arc(a,.02,.07,0,7),t.fill();t.beginPath(),t.arc(0,.56,.05,0,7),t.fill()}else t.save(),t.translate(-.12,-.18),Ou(t,-1),t.restore(),t.save(),t.translate(.12,.22),Ou(t,1),t.restore();t.restore()},xc=(t,e,n,i,s)=>{t.save(),t.translate(e,n),t.scale(i,i),t.strokeStyle=s,t.lineWidth=.055,t.beginPath(),t.roundRect(-.62,-.98,1.24,1.96,.34),t.stroke();for(let[r,a]of[[-.26,-.28],[.26,-.28],[-.26,.42],[.26,.42]])t.beginPath(),t.roundRect(r-.17,a-.17,.34,.34,.08),t.stroke();for(let r of[-1,1])for(let a of[.16,.3])t.beginPath(),t.arc(r*.95,0,a,r<0?-.9:bt-.9,r<0?.9:bt+.9),t.stroke();t.restore()},zu=[0,1,2,3].flatMap(t=>[[700,151+t*156,104,0,t,-1],[1130,151+t*156,104,0,t,1]]),Bu=[0,1,2].map(t=>[206+t*366,180,350,430]),ku=(t,e)=>{let n=t*1320,i=(1-e)*780;if(n<150)return{tab:["film","musica","audio","posto"][Math.min(3,Math.floor(i/195))]};let s=Bu.findIndex(([a,o,l,h])=>n>a&&n<a+l&&i>o&&i<o+h),r=zu.find(([a,o,l])=>n>a-8&&n<a+l+8&&i>o-8&&i<o+l+8);return{...r?{riga:r[4],d:r[5]}:{},carta:s}},Vu=(t,e,n)=>{let i=_v[n],s=(a,o,l,h,c=he,u="left")=>{t.font=h,t.fillStyle=c,t.textAlign=u,t.textBaseline="alphabetic",t.fillText(a,o,l)};if(t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.fillStyle="#08090b",t.fillRect(0,0,Qt,ei),t.save(),t.translate(170,45),t.scale(1150/Qt,1150/Qt),e.che==="film"){Fu(t,e.t,0,0,Qt,ei-150),s(i.ti,50,ei-74,X(700,52)),t.fillStyle="#2a3036",t.fillRect(50,ei-46,Qt-100,10),t.fillStyle=he,t.fillRect(50,ei-46,(Qt-100)*(.38+e.t*6e-4),10);{let a=e.aud||0;t.font=X(400,36);let o=t.measureText(i.cc[a]).width;a?vc(t,Qt-o-92,ei-90,26,he,a===2):xc(t,Qt-o-88,ei-90,23,he),s(i.cc[a],Qt-50,ei-76,X(400,36),"#c4cad0","right")}}else if(e.che==="musica"){Fu(t,40,50,60,440,440),s(i.al,550,250,X(700,96)),s(i.ar,550,320,X(400,48),"#aab2ba");for(let o=0;o<34;o++){let l=.2+.8*Math.abs(Math.sin(o*1.7+e.t*3.1)*Math.cos(o*.6+e.t*1.9));t.fillStyle=o<14?xt:"#2a3036",t.fillRect(550+o*21,470-l*100,12,l*100)}let a=e.aud||0;a?vc(t,84,602,32,he,a===2):xc(t,80,602,30,he),s(i.cc[a],134,616,X(500,44)),s(a?i.auto:i.au0,50,704,X(400,40),Je)}if(t.restore(),e.che==="audio"&&(s(i.aud,220,92,X(700,64)),s(i.at_,220,146,X(400,38),Je),Bu.forEach(([a,o,l,h],c)=>{let u=(e.aud||0)===c,d=a+l/2;t.fillStyle=u?xt:"#14181c",t.fillRect(a,o,l,h),c?vc(t,d,o+150,104,he,c===2):xc(t,d,o+150,104,he),s(i.A[c][0],d,o+336,X(700,40),he,"center"),s(i.A[c][1],d,o+386,X(400,n==="it"&&c===2?27:30),u?he:Je,"center")}),s(i.an_[e.aud||0],206,700,X(400,40),"#c4cad0")),e.che==="posto"){s(i.posto,220,108,X(700,64)),s(i.tk,Qt-50,106,X(400,36),Je,"right");let a=e.val;i.R.forEach((o,l)=>{let h=134+l*156;if(t.fillStyle="#14181c",t.fillRect(210,h,Qt-250,140),s(o,250,h+87,X(500,46)),zu.filter(c=>c[4]===l).forEach(([c,u,d,,,p])=>{let g=e.premuto===l*2+(p>0?1:0);t.fillStyle=g?"#fe0":"#2a3036",t.beginPath(),t.rect(c,u,d,d),t.fill(),s(p>0?"+":"\u2212",c+d/2,u+d/2+24,X(500,68),g?"#000":he,"center")}),l===0)s((n==="it"?a[0].toFixed(1).replace(".",","):a[0].toFixed(1))+"\xB0",967,h+98,X(700,78),he,"center");else for(let c=0;c<5;c++)t.fillStyle=c<a[l]?["","#ffd696","#8fc7ff","#ff8a5c"][l]:"#2a3036",t.fillRect(860+c*44,h+48,34,44)})}[["film",i.film],["musica",i.mus],["audio",i.aud],["posto",n==="it"?"Posto":"Seat"]].forEach(([a,o],l)=>{let h=e.che===a,c=l*195;t.fillStyle=h?"#1c2126":"#0c0e10",t.fillRect(0,c,150,193),h&&(t.fillStyle=xt,t.fillRect(0,c,8,193)),t.save(),t.translate(77,c+74),t.strokeStyle=t.fillStyle=h?he:Je,t.lineWidth=2.8,t.lineJoin="miter",t.lineCap="butt",t.beginPath(),l===0?(t.rect(-34,-25,68,50),t.stroke(),t.beginPath(),t.moveTo(-9,-13),t.lineTo(14,0),t.lineTo(-9,13),t.fill()):l===1?(t.moveTo(-14,20),t.lineTo(-14,-24),t.lineTo(20,-31),t.lineTo(20,12),t.stroke(),t.beginPath(),t.ellipse(-23,20,10,8,0,0,7),t.ellipse(11,12,10,8,0,0,7),t.fill()):l===2?yv(t,0,0,30,h?he:Je):(t.moveTo(-20,-34),t.lineTo(-10,10),t.lineTo(22,10),t.moveTo(-10,10),t.lineTo(-10,30),t.moveTo(22,10),t.lineTo(22,30),t.stroke()),t.restore(),s(o,77,c+148,X(h?700:500,34),h?he:Je,"center")});let r=(a,o)=>{a<=0||(t.globalAlpha=a,o(),t.globalAlpha=1)};r(e.sta||0,()=>{t.fillStyle="#08090b",t.fillRect(0,0,Qt,ei),t.fillStyle=mt,t.fillRect(0,0,Qt,18),ic(t,160,250,110,mt),s(i.st,60,480,X(700,84)),s(i.st2,60,566,X(400,54),"#d5d9dd"),s(i.st3,60,666,X(700,54),mt)}),r(e.mal||0,()=>{t.fillStyle=Pn,t.fillRect(0,0,Qt,ei),sc(t,60,128,Qt-120,110,e.t,he),s(i.ma,60,312,X(700,74)),[[i.m1,0],[i.m2,1],[i.m3,2]].forEach(([a,o])=>{let l=(e.passo||0)>=o;t.globalAlpha=(e.mal||0)*(l?1:.45),t.strokeStyle=he,t.lineWidth=5,t.beginPath(),t.arc(88,400+o*84,26,0,7),l?(t.fillStyle=he,t.fill()):t.stroke(),s(o+1,88,414+o*84,X(700,36),l?Pn:he,"center"),s(a,138,416+o*84,X(l?700:400,46))}),t.globalAlpha=e.mal,t.strokeStyle=he,t.lineWidth=4,t.strokeRect(60,648,560,88),s(i.an,340,706,X(500,44),he,"center")})};var Hu=[["q-fronte",720,660,[[87.9,672.6,632.1,672.6,"370",21],[57.9,650.6,57.9,19.7,"429"],[124.7,5.7,595.3,5.7,"320"]]],["q-lato",620,620,[[30.6,573.9,30.6,66.9,"365"]]],["q-alto",620,620,[[53.1,594.9,566.9,594.9,"370",21]]]];var Gu={P:{cam:[50,3.61],claS:[25.92,32.41],claD:[74.08,32.41],vol:[25.2,57.35],sce:[74.8,57.35],sen:[12.65,65.81],fre:[19.4,63.57],eme:[50,39.55],air:[50,65.82],senD:[87.35,65.81]},S:[[18.46,4.25],[81.54,4.25],[81.54,37.79],[18.46,37.79],[18.46,24.94],[81.54,24.94],[58.61,4.25],[58.61,24.94],[42.01,24.94],[42.01,37.79],[57.56,24.94],[57.56,37.79],[19.33,5],[80.11,6.82]]};var Ku=()=>xn[fe()].modi,bn=(document.currentScript&&document.currentScript.src||"").replace(/[^/]*$/,""),St=matchMedia("(prefers-reduced-motion:reduce)").matches;var fe=()=>(document.documentElement.lang||"it").startsWith("en")?"en":"it",Dr=t=>Math.max(0,Math.min(1,t)),cn=t=>(t=Dr(t),t*t*(3-2*t)),Ye={it:{piu:"Avvicina",meno:"Allontana",mig:"Ricentra",tut:"Ingrandisci a schermo intero",rid:"Riduci",ferma:"Ferma",vai:"Continua",rivedi:"Rivedi",prova:"Prova tu",guarda:"Guarda",premi:"Prova tu",ancora:"Riproduci di nuovo",intera:"Vista intera",no:"Questo browser non pu\xF2 mostrare il modello 3D.",modello:{h:"Tutto sotto controllo",p:"Volante, comandi e schermo sono un oggetto solo. Scegli un comando e il volante si mette da solo nella posizione giusta.",al:"Modello 3D del volante. Frecce per girarlo, pi\xF9 e meno per avvicinarsi.",d:[[0,"Ogni comando sta dove hai gi\xE0 le dita."]]},cmd:{clacson:["Clacson","Un tasto per lato, in cima al cerchio, sotto il pollice. \xC8 a filo e si preme di fronte. \xC8 rotondo, quello degli abbaglianti \xE8 ovale: le dita li distinguono senza guardare."],frecce:["Frecce","I due tasti stanno dietro le razze, dove hai gi\xE0 le dita. Sono bombati, cos\xEC si trovano al tatto. Premi il tasto dal lato in cui giri: \xE8 intuitivo ed ergonomicamente corretto."],abbaglianti:["Abbaglianti","Un tasto per lato, a filo sulla faccia del cerchio: stringendo il volante non si preme per sbaglio. Un tocco lampeggia. Tieni premuto un secondo per accenderli. Per spegnerli basta un tocco. Di notte si abbassano da soli quando arriva un\u2019altra auto."],volume:["Volume","Il pollice sinistro regola il volume: pi\xF9 in alto, meno in basso. Il tasto ha la stessa forma e la stessa misura del comando di destra. La conca di alluminio lo fa trovare senza guardare."],comandi:["Scelte","Il comando di destra \xE8 un pezzo solo e si usa come la rotella del mouse, ma si muove anche di lato. Si inclina per scegliere, si preme per confermare, senza staccare il dito."],emergenza:["Quattro frecce","Il tasto delle quattro frecce \xE8 rosso e sta al centro: si trova subito."],sos:["SOS","Lo stesso tasto rosso, tenuto premuto tre secondi, chiama i soccorsi e invia la posizione. Con un tocco breve restano le quattro frecce."],sensori:["Sensori","I sensori nella corona leggono il battito, la telecamera guarda gli occhi. Se sei stanco, l\u2019auto propone una sosta. Se il battito \xE8 anomalo chiede come stai. Dove la legge lo prevede, senza risposta accosta e chiama i soccorsi."],telecamera:["Telecamera","La telecamera \xE8 nel bordo dello schermo e guarda chi guida. Riconosce la stanchezza e, da fermi, serve per le videochiamate."],schermo:["Schermo","Lo schermo si guarda e basta. \xC8 una lastra sottile che scende fino al piantone."],corona:["Corona aperta","La corona \xE8 aperta in alto per vedere tutto lo schermo, e tonda in basso per avere sempre presa. Con lo sterzo elettronico basta mezzo giro: le mani non si incrociano mai."]},regola:{h:"Regolazione totale",p:"Altezza, distanza e inclinazione. Volante, comandi e schermo si muovono insieme: cambia la statura di chi guida, non la distanza fra occhi, mani e schermo. Di lato non serve, perch\xE9 il volante \xE8 gi\xE0 in asse con il sedile.",al:"Volante che si regola in altezza, distanza e inclinazione.",v:["Altezza","Distanza","","Inclinazione"],d:["Il volante sale e scende, secondo la statura di chi guida.","Si avvicina e si allontana, cos\xEC le braccia restano un po\u2019 piegate.","","Si inclina, per vedere tutto lo schermo attraverso l\u2019apertura della corona."],t:["Meno","Pi\xF9"]},parti:{h:"Le funzioni, una per una",g:["Lo schermo","Il volante"],p:"Lo schermo non \xE8 pi\xF9 largo del volante ed \xE8 diviso in zone fisse: ogni informazione ha il suo posto e non si sposta. I comandi stanno tutti sul volante.",z:{nav:"Navigazione",pan:["Menu e schermate","Solo quando servono."],aut:"Autonomia e avvisi",vel:"Velocit\xE0 istantanea",arr:"Arrivo e distanza"},v:{claS:["Clacson","Sulle due punte, sotto i pollici."],sen:["Sensori biomedici","L\u2019area gialla, dove si appoggiano le mani. Rileva il battito: se \xE8 anomalo, l\u2019auto chiede se stai bene."],vol:["Pi\xF9 e meno","Volume della radio, temperatura, luci."],abb:["Abbaglianti","A filo sul cerchio, uno per lato. Un tocco lampeggia. Un secondo li accende, un tocco li spegne."],fre:["Frecce","Dietro le razze, una per lato."],cam:["Telecamera","Guarda gli occhi di chi guida e riconosce la stanchezza."],eme:["Quattro frecce e SOS","Un tocco accende le quattro frecce. Tenuto premuto, chiama i soccorsi."],sce:["Scelte","Come la rotella del mouse, ma si muove anche di lato. Si inclina per scegliere, si preme per confermare."],air:["Airbag","\xC8 dietro il coperchio centrale, a filo con il volante."]}},viaggio:{h:"In viaggio vedi solo quello che ti serve",p:"Un viaggio intero, dalla partenza al parcheggio. Ogni informazione compare nel momento giusto e poi sparisce.",al:"Simulazione di un viaggio visto dal posto di guida.",t:[[-2,"Prima di partire"],[0,"Partenza"],[9,"Autostrada"],[16.8,"Svincolo"],[34.4,"Telefonata"],[45.5,"Ricarica"],[57.9,"Lampadina"],[66.7,"Pioggia"],[999,"Parcheggio"]],d:[[0,"Si parte. La strada occupa tutta la larghezza, la velocit\xE0 sta sotto, al centro."],[4.6,"Il volume si regola con il pollice sinistro."],[9,"In autostrada non c\u2019\xE8 niente da segnalare, e lo schermo resta tranquillo."],[16.8,"Arriva uno svincolo. La mappa generale sparisce e al centro resta solo la strada davanti a te."],[25.5,"Tre direzioni, una sola in blu: quella da seguire. Il resto si spegne, la velocit\xE0 non si sposta."],[32.6,"Passato lo svincolo, torna la vista d\u2019insieme."],[34.6,"La chiamata \xE8 arrivata durante lo svincolo. L\u2019auto l\u2019ha tenuta da parte e la mostra adesso: un nome e due scelte."],[38.4,"OK risponde. Resta solo una riga piccola, con il nome e la durata."],[42.6,"La freccia gi\xF9 chiude la chiamata."],[45.9,"Solo adesso i chilometri rimasti si fanno notare e compaiono le colonnine sul percorso."],[50.7,"Si sceglie con il pollice destro, senza lasciare il volante."],[57.9,"Una lampadina si \xE8 bruciata. Lo schermo mostra quale e la voce avvisa."],[64.9,"Poi resta soltanto una spia gialla: c\u2019\xE8 qualcosa da controllare. Il resto lo trovi nel menu, alla voce Avvisi."],[66.9,"In basso a destra compare la velocit\xE0 dei tergicristalli."],[70.7,"Per andare pi\xF9 veloce bastano le frecce. Dopo pochi secondi la schermata si chiude da sola."],[76.3,"Finch\xE9 piove, la velocit\xE0 resta in vista."],[79.5,"Tutto a posto. Si guarda la strada."]]},avvio:{h:"Prima di partire",p:"Le spie, le tue preferenze, l\u2019uscita dal parcheggio: una cosa alla volta. Se va tutto bene non fai niente. Altrimenti usa le frecce e OK, sul volante o qui sotto.",al:"Procedura di partenza vista dal posto di guida. Frecce per scegliere, Invio per confermare.",v:["Spie","Preferenze","Uscita","Retromarcia","Avanti","In viaggio"],t:["Sinistra, P","Su, D","Gi\xF9, R","Destra","Conferma"],d:["Le spie si accendono tutte, poi si spengono. Durante la guida restano nascoste: si vede solo quella che serve. Un guasto leggero si legge e si ascolta a parole, poi diventa una spia gialla.","Se le ultime scelte vanno bene, dopo pochi secondi si passa oltre. Altrimenti si cambiano con le frecce.","Se davanti \xE8 libero scegli D e parti. Se devi fare manovra scegli R e si accendono le telecamere.","Un\u2019auto elettrica non ha marce da cambiare: bastano P, R e D. Da fermi, le frecce servono a scegliere e OK d\xE0 il via.","Andando avanti si vede anche dai due parafanghi, per uscire senza sporgersi. Le immagini stanno solo qui, mai sull\u2019altro schermo.","Le telecamere si spengono. Restano la spia gialla, in basso, e il menu, in alto: OK lo apre, le frecce scelgono, OK conferma."]},passeggero:{h:"Un secondo schermo, per chi non guida",p:"\xC8 opzionale e sta nella plancia, davanti al passeggero. Si stacca e si usa in mano come un tablet, anche dai sedili dietro. Serve per film, musica, temperatura, luce e sedile. Mai per la guida. L\u2019audio va in tutto l\u2019abitacolo o solo negli auricolari.",al:"Plancia con lo schermo secondario che si stacca e passa ai sedili dietro.",v:["Da chi guida","Dal passeggero","Il mio posto","Si stacca","Sedili dietro","Stanchezza","Malore","Audio"],d:["Nella plancia lo schermo \xE8 nero per chi guida: un filtro lascia passare la luce solo verso il passeggero. Niente riflessi, niente tentazioni.","Il suono arriva negli auricolari. Nelle casse dell\u2019auto intanto si sente la musica di tutti. Tocca lo schermo per passare dal film alla musica.","Temperatura, luce di cortesia, aria e sedile caldo: ognuno regola il suo posto, con la cintura allacciata. Qui il tocco va bene: chi lo usa non guida.","Basta una leggera pressione e lo schermo si stacca dalla plancia. Si prende in mano come un tablet.","Lo schermo passa a chi siede dietro. Quando torna nella plancia, si aggancia e si ricarica.","I sensori nella corona leggono il battito, la telecamera sopra lo schermo guarda gli occhi. Se chi guida \xE8 stanco, l\u2019avviso arriva a tutti e due.","Se il battito \xE8 anomalo, l\u2019auto chiede una risposta e avvisa il passeggero. Dove la legge lo prevede, senza risposta accosta, accende le quattro frecce e chiama i soccorsi.","Si sceglie dove sentire: in tutto l\u2019abitacolo, negli auricolari che usi gi\xE0 o in quelli in dotazione. Chi guida non perde la sua radio n\xE9 gli avvisi."]},schermate:{h:"Sei schermate, due pollici",p:"OK apre il menu. Le frecce scelgono, i tasti + e \u2212 regolano. Le mani restano sul volante.",al:"Volante visto dal posto di guida. Frecce per cambiare schermata e scegliere, pi\xF9 e meno per regolare.",v:["Viaggio","Radio","Clima","Luci","Guida","Vetri"],ev:["Pioggia","Telefonata","Riunione","Menu","Parcheggio","Chiamare"],ed:["I tergicristalli partono da soli e la schermata dei vetri si apre per qualche secondo. Poi la velocit\xE0 resta in basso a destra, finch\xE9 piove.","OK risponde, la freccia gi\xF9 rifiuta. Chi chiama riceve un messaggio: \xABSto guidando, ti richiamo\xBB. Durante la chiamata resta una riga piccola: OK riattacca, + e \u2212 regolano il volume.","Si partecipa come a una telefonata: in marcia solo voce, niente volti da guardare. Da fermi, la telecamera sopra lo schermo serve anche per il video.","Il menu ha otto voci su tutto lo schermo, sempre nello stesso ordine: dopo qualche giorno non serve pi\xF9 leggerle. Se non scegli, si chiude da solo.","L\u2019auto rallenta e lo schermo passa alle telecamere. OK per entrare, le frecce per correggere.","Tieni premuto OK e di\u2019 il nome: l\u2019auto lo ripete e chiama. Oppure scegli Telefono nel menu: cinque nomi, frecce per scegliere, OK per chiamare e per riattaccare."],d:["A riposo c\u2019\xE8 solo la strada, con la velocit\xE0 al centro, l\u2019autonomia a sinistra e la destinazione a destra. Le altre schermate si aprono quando le chiedi e si chiudono da sole.","Le frecce su e gi\xF9 scelgono la stazione, + e \u2212 il volume. La strada resta sempre in vista.","Ci sono due temperature, una per chi guida e una per il passeggero, e la forza dell\u2019aria.","Le luci di cortesia si accendono in tutta la cabina, solo per chi guida o solo per il passeggero.","Il modo di guida scelto alla partenza si pu\xF2 cambiare anche in viaggio.","Le frecce su e gi\xF9 cambiano la velocit\xE0 dei tergicristalli. Su Lava il vetro o Lava i fari, OK fa partire il getto."],t:["Schermata a sinistra","Su","Gi\xF9","Schermata a destra","Conferma","Meno","Pi\xF9"]},due:{v:[["Tesla","Velocit\xE0 e navigatore sono nello schermo di lato."],["Il nostro progetto","Velocit\xE0 e navigatore sono davanti, sotto la strada."]],f:"Foto",h:"Non siamo distanti",p:"Gli strumenti davanti a chi guida, i comandi fisici sul volante, un secondo schermo a parte. Ferrari li ha presentati nel 2026, noi li avevamo proposti nel 2022.",l:[["Ferrari Luce, 2026","Strumenti davanti a chi guida. Comandi fisici sul volante."],["Il nostro progetto, dal 2022","Schermo davanti a chi guida. Comandi fisici sul volante."],["Ferrari Luce, 2026","Il secondo schermo \xE8 a parte e si orienta verso chi lo usa."],["Il nostro progetto, dal 2022","Il secondo schermo \xE8 a parte, si stacca e si usa in mano."],["Ferrari Luce, 2026","Lo schema: davanti si legge, sul volante si comanda."],["Il nostro progetto, dal 2022","Lo stesso schema: davanti si legge, sul volante si comanda."]],n:["SCHERMO","si legge","VOLANTE","si comanda","SECONDO SCHERMO","per il passeggero"]},confronto:{h:"Dove vanno gli occhi",p:"In giallo, quello che vedi in quel momento.",v:[["Telefono in mano","Lo guardi mentre lo tocchi. Va benissimo: non stai guidando."],["Grande schermo al centro","Per toccarlo devi cercarlo. Gli occhi lasciano la strada."],["Schermo davanti, tasti sotto i pollici","Non devi cercare niente. La strada resta nel campo visivo."]]},gesti:{h:"Lo sai gi\xE0 usare",p:"Nessun libretto di istruzioni. I gesti sono quelli che fai ogni giorno con il telefono: scorri, scegli, confermi, parli. Qui per\xF2 li fai con i pollici, senza staccare le mani dal volante e senza cercare niente con gli occhi.",a:["Sul telefono","Sul volante"],v:[["Scorri","Frecce su e gi\xF9"],["Passi alla schermata accanto","Frecce a destra e a sinistra"],["Tocchi","OK"],["Parli","Tieni premuto OK"],["Alzi e abbassi il volume","Pi\xF9 e meno"]]},storia:{h:"Dal 2022 a oggi",p:["Nel 2022 il riferimento per le auto elettriche era Tesla: un solo grande schermo al centro, da toccare, con dentro anche la velocit\xE0. La nostra proposta andava nella direzione opposta: schermo davanti, tasti sotto i pollici e una voce che risponde. Fu preferito il sistema Tesla.","La nostra idea non \xE8 cambiata. Chi guida deve sapere a che velocit\xE0 va e quale uscita prendere senza abbassare lo sguardo. Tutto il progetto nasce da qui.","Nel 2026 Ferrari ha presentato gli interni di Luce, la sua prima elettrica, disegnati con LoveFrom, lo studio di Jony Ive e Marc Newson: comandi fisici sul volante e strumenti fissati al piantone, che si muovono insieme a lui. Nello stesso anno Euro NCAP, l\u2019ente europeo che assegna le stelle alle auto, ha iniziato a premiare i tasti veri per frecce, tergicristalli, clacson, quattro frecce e chiamata di emergenza.","Ci eravamo arrivati anche noi, per un\u2019altra strada, quattro anni prima. Per questo abbiamo ripreso il progetto e costruito questa simulazione: per farlo provare, non solo guardare."]},capitoli:{siedi:["Ergonomia","Il volante si adatta a te, non il contrario. E ogni comando \xE8 dove te lo aspetti."],guidi:["Alla guida","Prima un controllo veloce, poi la strada. Sullo schermo resta poco, e ogni cosa ha il suo posto."],accanto:["Chi viaggia con te","Chi non guida ha uno schermo tutto suo, che si stacca, e regola il suo posto da solo."]},ordine:{h:"Che cosa vedi mentre guidi",p:"Solo l\u2019essenziale, sempre nello stesso punto. Quello che non serve non compare, cos\xEC non disturba.",v:[["La strada","Il navigatore occupa tutta la larghezza. Quando arriva uno svincolo si avvicina da solo."],["La velocit\xE0","Solo il numero, grande, al centro. Niente cerchio con le altre velocit\xE0: in quel momento non servono."],["Dove stai andando","La destinazione, quanto tempo manca e a che ora arrivi. \xC8 un promemoria, quindi \xE8 pi\xF9 piccolo."],["Quanta strada puoi fare","La batteria e i chilometri che restano. Diventano grandi e gialli solo se non bastano per arrivare."],["Che cosa non va","Una spia gialla, solo se c\u2019\xE8 un guasto. La voce ti ha gi\xE0 detto quale. Se vuoi rileggerlo, \xE8 nel menu alla voce Avvisi."]]},sguardo:{h:"Perch\xE9 non un touchscreen",p:"Molte case mettono tutto in un grande touchscreen, perch\xE9 \xE8 di moda e il mercato lo chiede. Noi abbiamo fatto un\u2019altra scelta. Per premere un punto sullo schermo bisogna prima cercarlo con gli occhi, poi portarci il dito, poi controllare. In quei secondi lo sguardo non \xE8 sulla strada, dove pu\xF2 succedere di tutto.",a:"La strada",b:"Schermo davanti",cw:"Uno schermo di lato, in alto o in basso, distoglie l\u2019attenzione: per guardarlo, gli occhi lasciano la strada.",c:`Schermo di lato,
in alto o in basso`,q:"Un tasto sotto il pollice si trova senza guardare.",cv:"La strada resta sempre nel tuo campo visivo, anche mentre navighi nel menu.",r:["Con il touchscreen","Con i tasti sul volante"],s:[["Cerco lo schermo","Cerco il punto","Lo premo","Controllo"],["Premo"]],g:"Nero: occhi sullo schermo. Giallo: occhi sulla strada.",k:"Quanta strada fa l\u2019auto mentre usi i comandi",kp:"Non \xE8 il tempo di reazione. \xC8 la strada percorsa nel tempo che serve per fare quattro cose semplici a 110 km/h: scaldare il sedile e l\u2019abitacolo, cercare una radio, azzerare il contachilometri parziale, abbassare le luci degli strumenti.",x:["Tasti tradizionali: 10 secondi","Touchscreen, il caso peggiore: 45 secondi"],f:"Prova in pista della rivista svedese Vi Bil\xE4gare, 2022: una Volvo del 2005 con i tasti e undici auto recenti."},misure:{h:"Le misure",p:"In millimetri. L\u2019area visibile dello schermo \xE8 di 310 \xD7 151. \xC8 abbastanza per avere sempre davanti tutte le informazioni che servono, senza essere pi\xF9 larga del volante.",v:["Davanti","Di lato","Dall\u2019alto"]}},en:{piu:"Closer",meno:"Further",mig:"Recentre",tut:"Full screen",rid:"Reduce",ferma:"Pause",vai:"Resume",rivedi:"Play again",prova:"Try it",guarda:"Watch",premi:"Try it",ancora:"Play again",intera:"Whole view",no:"This browser cannot show the 3D model.",modello:{h:"Everything under control",p:"Wheel, controls and screen are a single object. Choose a control and the wheel moves to the best position by itself.",al:"3D model of the steering wheel. Arrow keys to turn it, plus and minus to zoom.",d:[[0,"Every control is where your fingers already are."]]},cmd:{clacson:["Horn","One button on each side, at the top of the rim, under the thumb. It is flush and is pressed from the front. It is round, the high beam button is oval: your fingers tell them apart without looking."],frecce:["Indicators","The two buttons are behind the spokes, where your fingers already are. They are domed, so you find them by touch. Press the button on the side you are turning to: it is intuitive and ergonomically correct. Once the turn is over, the indicator goes off by itself."],abbaglianti:["High beams","One button on each side, flush with the face of the rim: gripping the wheel does not press it by mistake. A tap flashes. Hold for one second to turn them on. To turn them off, one tap is enough. At night they dip by themselves when another car comes."],volume:["Volume","Left thumb: up for more, down for less. Same shape and size as the control on the right. The aluminium recess lets you find it without looking."],comandi:["Choices","It is a single piece and works like a mouse wheel, but it also moves sideways. Tilt to choose, press to confirm, without lifting your finger."],emergenza:["Hazard lights","Red and in the middle. Found at once."],sos:["SOS","The same red button, held for three seconds, calls the emergency services and sends the position. A short tap is still the hazard lights."],sensori:["Sensors","The sensors in the rim read the heartbeat, the camera watches the eyes. If you are tired, the car suggests a stop. If the heartbeat is abnormal it asks how you are. Where the law allows, with no answer it pulls over and calls for help."],telecamera:["Camera","In the screen frame, facing the driver. It recognises tiredness and, when parked, is used for video calls."],schermo:["Screen","For looking only. A thin slab that runs down to the steering column, with no plate behind."],corona:["Open rim","Open at the top to see the whole screen, round at the bottom so there is always a grip. With electronic steering half a turn is enough: the hands never cross."]},regola:{h:"Total adjustment",p:"Height, distance and tilt. Wheel, controls and screen move together: the driver\u2019s height changes, the distance between eyes, hands and screen does not. Sideways is not needed, because the wheel is already in line with the seat.",al:"Steering wheel adjusting in height, distance and tilt.",v:["Height","Distance","","Tilt"],d:["Up and down, to suit the driver\u2019s height.","Closer or further away: the arms stay slightly bent.","","More upright or flatter, to see the whole screen through the opening of the rim."],t:["Less","More"]},parti:{h:"The functions, one by one",g:["The screen","The wheel"],p:"The screen is no wider than the wheel and is divided into fixed areas: each piece of information has its place and does not move. All the controls are on the wheel.",z:{nav:"Navigation",pan:["Menu and screens","Only when needed."],aut:"Range and warnings",vel:"Current speed",arr:"Arrival and distance"},v:{claS:["Horn","On the two tips, under the thumbs."],sen:["Biomedical sensors","The yellow area, where the hands rest. It reads the heartbeat: if it is abnormal, the car asks if you are all right."],vol:["Plus and minus","Radio volume, temperature, lights."],abb:["High beams","Flush with the rim, one on each side. A tap flashes. One second turns them on, a tap turns them off."],fre:["Indicators","Behind the spokes, one on each side."],cam:["Camera","It watches the driver\u2019s eyes and recognises tiredness."],eme:["Hazard lights and SOS","A tap turns on the hazard lights. Held down, it calls for help."],sce:["Choices","Like a mouse wheel, but it also moves sideways. Tilt to choose, press to confirm."],air:["Airbag","Behind the centre cover, flush with the wheel."]}},viaggio:{h:"On the road you see only what you need",p:"A whole journey, from setting off to parking. Each piece of information appears at the right moment and then disappears.",al:"Simulation of a journey seen from the driver\u2019s seat.",t:[[-2,"Before you go"],[0,"Departure"],[9,"Motorway"],[16.8,"Junction"],[34.4,"Phone call"],[45.5,"Charging"],[57.9,"Bulb"],[66.7,"Rain"],[999,"Parking"]],d:[[0,"Off we go. The road takes up the full width, the speed is below, in the middle."],[4.6,"The left thumb sets the volume."],[9,"Nothing happens on the motorway, and the screen says nothing."],[16.8,"A junction is coming. The overview map disappears and only the road ahead stays in the middle."],[25.5,"Three directions, only one in blue: the one to follow. Everything else goes off, the speed does not move."],[32.6,"After the junction, the overview comes back."],[34.6,"The call came during the junction. The car held it back and shows it now: one name and two choices."],[38.4,"OK answers. Only a small line stays, with the name and the time."],[42.6,"The down arrow ends the call."],[45.9,"The battery will not last to the destination. Only now does the range stand out, and the charging points on the way appear."],[50.7,"The right thumb makes the choice, without leaving the wheel."],[57.9,"A bulb has gone. The screen shows which one and the voice says it."],[64.9,"Then only a yellow light remains: something needs checking. The details are in the menu, under Warnings."],[66.9,"It rains. \u201CWipers on\u201D, says the voice, once. Their speed appears at the bottom right."],[70.7,"The arrows make them go faster. After a few seconds the screen closes by itself."],[76.3,"As long as it rains, the speed stays in view."],[79.5,"All fine. Eyes on the road."]]},avvio:{h:"Before setting off",p:"Warning lights, your settings, leaving the space: one thing at a time. If all is well, do nothing. Otherwise use the arrows and OK, on the wheel or below.",al:"Start procedure seen from the driver\u2019s seat. Arrow keys to choose, Enter to confirm.",v:["Warning lights","Settings","Way out","Reverse","Forward","On the road"],t:["Left, P","Up, D","Down, R","Right","Confirm"],d:["All the lights come on, then go off. While driving they stay hidden: you only see the one you need. A minor fault is written and spoken, then becomes a yellow light.","Driving mode and wheel position are the ones you last used. If they suit you, after a few seconds it moves on; otherwise change them with the arrows.","If the way ahead is clear, choose D and go. If you need to manoeuvre, choose R and the cameras turn on.","An electric car has no gears to change: P, R and D are enough. At a standstill the arrows choose and OK gives the go-ahead.","Going forward you also see from both wings, to pull out without leaning. The images appear only here, never on the other screen.","The cameras switch off. The yellow light stays at the bottom and the menu at the top: OK opens it, the arrows choose, OK confirms."]},passeggero:{h:"A second screen, for those not driving",p:"It is optional and sits in the dashboard, in front of the passenger. It comes off and is used by hand like a tablet, from the back seats too. For films, music and personal settings: temperature, courtesy light, air, seat. Never for driving. The sound goes to the whole cabin or only to the earbuds.",al:"Dashboard with the second screen coming off and passing to the back seats.",v:["From the driver","From the passenger","My seat","It comes off","Back seats","Tiredness","Illness","Audio"],d:["In the dashboard the screen is black for the driver: a filter lets light through only towards the passenger. No reflections, no temptation.","The sound goes to the earbuds. Meanwhile the car speakers play the music for everyone. Tap the screen to switch from film to music.","Temperature, courtesy light, air and heated seat: each person sets their own place, with the seat belt on. Here touch is fine: whoever uses it is not driving.","A light press and the screen comes out of the dashboard. It is held like a tablet.","It passes to those in the back. Put back in the dashboard, it clicks in and charges.","The sensors in the rim read the heartbeat, the camera above the screen watches the eyes. If the driver is tired, both people are told.","If the heartbeat is abnormal, the car asks for an answer and tells the passenger. Where the law allows it, with no answer it pulls over, turns on the hazard lights and calls for help.","You choose where to listen: in the whole cabin, in the earbuds you already use or in the supplied ones. The driver keeps their own radio and messages."]},schermate:{h:"Six screens, two thumbs",p:"OK opens the menu. The arrows choose, the + and \u2212 buttons adjust. Your hands stay on the wheel.",al:"Steering wheel seen from the driver\u2019s seat. Arrow keys to change screen and choose, plus and minus to adjust.",v:["Trip","Radio","Climate","Lights","Drive","Glass"],ev:["Rain","Phone call","Meeting","Menu","Parking","Make a call"],ed:["The wipers start by themselves and the glass screen opens for a few seconds. Then their speed stays at the bottom right while it rains.","OK answers, the down arrow declines. The caller gets a message: \u201CI\u2019m driving, I\u2019ll call you back\u201D. During the call only a small line stays: OK hangs up, + and \u2212 set the volume.","You join as on a phone call: voice only while moving, no faces to look at. When parked, the camera above the screen also works for video.","Eight items across the whole screen, always in the same order: after a few days you no longer need to read them. If you do not choose, it closes by itself.","The car slows down and the screen switches to the cameras. OK to go in, the arrows to correct.","Hold OK and say the name: the car repeats it and calls. Or choose Phone in the menu: five names, arrows to choose, OK to call and to hang up."],d:["At rest there is only the road, with the speed in the middle, the range on the left and the destination on the right. The other screens open when you ask and close by themselves.","The up and down arrows pick the station, + and \u2212 the volume. The road is always in view.","Two temperatures, one for the driver and one for the passenger, and the strength of the fan.","Courtesy lights: the whole cabin, the driver only or the passenger only.","The driving mode chosen at the start can also be changed on the road.","The up and down arrows change the wiper speed. On Wash the glass or Wash the headlights, OK starts the jet."],t:["Screen to the left","Up","Down","Screen to the right","Confirm","Less","More"]},due:{v:[["Tesla","Speed and navigation are on the screen to the side."],["Our project","Speed and navigation are in front, just below the road."]],f:"Photo",h:"Not far apart",p:"Instruments in front of the driver, physical controls on the wheel, a separate second screen. Ferrari presented them in 2026, we had proposed them in 2022.",l:[["Ferrari Luce, 2026","Instruments in front of the driver. Physical controls on the wheel."],["Our project, since 2022","Screen in front of the driver. Physical controls on the wheel."],["Ferrari Luce, 2026","The second screen is separate and turns towards the person using it."],["Our project, since 2022","The second screen is separate, comes off and can be held in the hand."],["Ferrari Luce, 2026","The layout: read in front, control on the wheel."],["Our project, since 2022","The same layout: read in front, control on the wheel."]],n:["SCREEN","read","WHEEL","control","SECOND SCREEN","for the passenger"]},confronto:{h:"Where your eyes go",p:"In yellow, what you see at that moment.",v:[["Phone in hand","You look at it while you touch it. That is fine: you are not driving."],["Large screen in the middle","To touch it you have to find it. Your eyes leave the road."],["Screen in front, buttons under the thumbs","Nothing to look for. The road stays in your field of view."]]},gesti:{h:"You already know how to use it",p:"No instruction manual. The gestures are the ones you make every day on your phone: scroll, choose, confirm, speak. Here you make them with your thumbs, without taking your hands off the wheel or searching for anything with your eyes.",a:["On the phone","On the wheel"],v:[["Scroll","Up and down arrows"],["Swipe to the next screen","Left and right arrows"],["Tap","OK"],["Speak","Hold OK"],["Turn the volume up or down","Plus and minus"]]},storia:{h:"From 2022 to today",p:["In 2022 the benchmark for electric cars was Tesla: one large screen in the middle, to be touched, with even the speed inside it. Our proposal went the opposite way: screen in front, buttons under the thumbs and a voice that answers. The Tesla system was preferred.","Our idea has not changed. A driver must know how fast they are going and which exit to take without looking down. The whole project starts here.","In 2026 Ferrari presented the interior of Luce, its first electric car, designed with LoveFrom, the studio of Jony Ive and Marc Newson: physical controls on the wheel and instruments fixed to the column, moving together with it. In the same year Euro NCAP, the European body that awards cars their stars, began to reward real buttons for indicators, wipers, horn, hazard lights and emergency call.","We had got there too, by another road, four years earlier. That is why we took the project up again and built this simulation: to let people try it, not just look at it."]},capitoli:{siedi:["Ergonomics","The wheel adapts to you, not the other way round. And every control is where you expect it."],guidi:["At the wheel","First a quick check, then the road. Little stays on the screen, and each thing has its place."],accanto:["Those travelling with you","Whoever is not driving has a screen of their own, which comes off, and sets their own place."]},ordine:{h:"What you see while driving",p:"Only the essentials, always in the same place. What you do not need does not appear, so it does not distract.",v:[["The road","The navigator takes up the full width. When a junction comes, it moves in by itself."],["The speed","Just the number, large, in the middle. No dial with the other speeds: you do not need them at that moment."],["Where you are going","The destination, how long is left and when you arrive. It is a reminder, so it is smaller."],["How far you can go","The battery and the range left. They become large and yellow only if they are not enough to arrive."],["What is wrong","A yellow light, only if there is a fault. The voice has already told you which one. To read it again, look in the menu under Warnings."]]},sguardo:{h:"Why not a touchscreen",p:"Many carmakers put everything into one large touchscreen, because it is fashionable and the market asks for it. We made a different choice. To press a point on a screen you first look for it, then guide your finger to it, then check. During those seconds your eyes are not on the road, where anything can happen.",a:"The road",b:"Screen in front",cw:"A screen to the side, high or low, takes your attention away: to look at it, your eyes leave the road.",c:`Screen to the side,
high or low`,cv:"The road always stays in your field of view, even while you move through the menu.",q:"A button under the thumb is found without looking.",r:["With a touchscreen","With buttons on the wheel"],s:[["Find the screen","Find the point","Press it","Check"],["Press"]],g:"Black: eyes on the screen. Yellow: eyes on the road.",k:"How far the car travels while you use the controls",kp:"This is not reaction time. It is the distance covered in the time it takes to do four simple things at 110 km/h: warm the seat and the cabin, find a radio station, reset the trip computer, dim the instrument lights.",x:["Traditional buttons: 10 seconds","Touchscreen, worst case: 45 seconds"],f:"Track test by the Swedish magazine Vi Bil\xE4gare, 2022: a 2005 Volvo with buttons and eleven recent cars."},misure:{h:"Dimensions",p:"In millimetres. The visible area of the screen is 310 \xD7 151. That is enough to keep all the information you need in view, without being wider than the wheel.",v:["Front","Side","Top"]}}},kt=(t,e)=>{e(),new MutationObserver(()=>t.isConnected&&e()).observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]})},bc=t=>t.replace(/(^|\s)(\S{1,2}) (?=\S)/g,"$1$2\xA0").replace(/(^|\s)(\S{1,2}) (?=\S)/g,"$1$2\xA0"),ht=(t,e)=>{if(t.dataset.t===e)return;let n=!!t.dataset.t;if(t.dataset.t=e,t.textContent=bc(e),n&&!St&&t.animate&&t.animate([{opacity:0},{opacity:1}],{duration:320,easing:"ease-out"}),t.classList.contains("as3-d")){let i=t.closest(".as3");i&&i.narra&&i.narra(e)}},Mv=t=>{new IntersectionObserver((e,n)=>{e[e.length-1].isIntersecting&&(t.classList.add("vis"),n.disconnect())},{threshold:.08}).observe(t)},nr=t=>new Promise(e=>new IntersectionObserver((n,i)=>{(n[n.length-1].isIntersecting||!t.isConnected)&&(i.disconnect(),e())},{rootMargin:"900px 0px"}).observe(t)),hs=()=>Promise.all(["400","500","700"].map(t=>document.fonts.load(t+" 40px Geist"))).catch(()=>{}),cs=t=>Math.abs(t.az)+Math.abs(t.el)+Math.abs(t.z-1)*40+(Math.abs(t.x)+Math.abs(t.y))*100>1,Dn=t=>{cs(t)&&(t.az=(t.az%360+540)%360-180,t.rit=1)},ir=(t,e,n,{clic:i,tocca:s,giri:r=!0})=>{let a=m=>{n.rit=0,s(m)},o=()=>{n.z=Math.max(.6,Math.min(6,n.z)),n.z<=1&&(n.x*=.8,n.y*=.8),n.x=Math.max(-.6*n.z,Math.min(.6*n.z,n.x)),n.y=Math.max(-.6*n.z,Math.min(.6*n.z,n.y))},l=(m,f,C)=>{let b=t.clientWidth,y=t.clientHeight,I=Math.min(b,y*1.35),L=n.z,R=(f-b/2)/I,w=(y/2-C)/I;n.z=Math.max(.6,Math.min(6,n.z*m));let _=n.z/L;n.x=(n.x+R)*_-R,n.y=(n.y+w)*_-w,o(),a(1)},h=new Map,c=null,u=0,dt=[0,0,1],d=!1,p=()=>{let m=[...h.values()];return m.length===2?{d:Math.hypot(m[0][0]-m[1][0],m[0][1]-m[1][1]),c:[(m[0][0]+m[1][0])/2,(m[0][1]+m[1][1])/2]}:null};t.addEventListener("pointerdown",m=>{t.setPointerCapture(m.pointerId),h.set(m.pointerId,[m.offsetX,m.offsetY]),c=p(),h.size===1?(u=0,dt=[0,0,m.pointerType!=="touch"]):d=!0}),t.addEventListener("pointermove",m=>{let f=h.get(m.pointerId);if(!f)return;let C=m.offsetX-f[0],b=m.offsetY-f[1],y=Math.min(t.clientWidth,t.clientHeight*1.35);if(h.set(m.pointerId,[m.offsetX,m.offsetY]),h.size===2){let L=p();c&&(l(L.d/c.d,L.c[0],L.c[1]),n.x-=(L.c[0]-c.c[0])/y,n.y+=(L.c[1]-c.c[1])/y,o()),c=L;return}if(u+=Math.abs(C)+Math.abs(b),u<4||!r)return;if(!dt[2]){dt[0]+=C,dt[1]+=b;let Q=Math.abs(dt[0]),Z=Math.abs(dt[1]);if(Q<8&&Z<8||!(Q>Z||n.z>1.05||t.closest(".as3").classList.contains("pieno")))return;dt[2]=1}if(a(),m.shiftKey||m.buttons===2){n.x-=C/y,n.y+=b/y,o();return}let I=.32/Math.sqrt(n.z);n.az-=C*I,n.el=Math.max(-70,Math.min(70,n.el+b*I))}),t.addEventListener("pointerup",m=>{h.size===1&&u<4&&m.button===0&&!d&&i(m.offsetX,m.offsetY)}),["pointerup","pointercancel"].forEach(m=>t.addEventListener(m,f=>{h.delete(f.pointerId),c=null,h.size||(d=!1)})),t.addEventListener("contextmenu",m=>m.preventDefault()),t.addEventListener("touchmove",m=>{(m.touches.length>1||n.z>1.05)&&m.preventDefault()},{passive:!1}),t.closest(".as3").addEventListener("wheel",m=>{let f=m.currentTarget.classList.contains("pieno"),C=m.target===t;if(!f&&!(m.ctrlKey&&C))return;m.preventDefault();let b=m.deltaY*(m.deltaMode===1?33:m.deltaMode===2?400:1),y=m.ctrlKey?Math.exp(-Math.max(-60,Math.min(60,b))*.009):Math.exp(-Math.max(-120,Math.min(120,b))*.0016);l(y,C?m.offsetX:t.clientWidth/2,C?m.offsetY:t.clientHeight/2)},{passive:!1});let g=0,v=m=>{let f=0;clearInterval(g),g=setInterval(()=>{l(Math.pow(m,1/14),t.clientWidth/2,t.clientHeight/2),++f>13&&clearInterval(g)},16)};e[0].onclick=()=>v(1.5),e[1].onclick=()=>v(1/1.5);{let m=t.closest(".as3");e[2].onclick=()=>{clearInterval(g),Dn(n),s()},Sv(m,e[3],()=>s()),n.ved=()=>{let f=!cs(n);e[2].hidden!==f&&(e[2].hidden=f)},kt(m,()=>{let f=Ye[fe()];e[2].innerHTML='<svg class="ic-m" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6"/><path d="M12 2V8M12 16V22M2 12H8M16 12H22"/></svg>',e[2].title=f.mig,e[2].setAttribute("aria-label",f.mig),e[3].dataset.e=f.tut,e[3].dataset.r=f.rid,e[3].nome()})}t.addEventListener("keydown",m=>{let f={ArrowLeft:()=>n.az-=6,ArrowRight:()=>n.az+=6,ArrowUp:()=>n.el+=5,ArrowDown:()=>n.el-=5,"+":()=>v(1.4),"=":()=>v(1.4),"-":()=>v(.7142857142857143)," ":()=>i(-1,-1),Enter:()=>i(-1,-1)}[m.key];f&&(m.preventDefault(),f(),a())})},bv='<button type="button" data-vista="m" hidden></button><button type="button" data-vista="f"><svg class="ic-a" viewBox="0 0 24 24"><path d="M13 11L21 3M14 3H21V10M11 13L3 21M10 21H3V14"/></svg><svg class="ic-c" viewBox="0 0 24 24"><path d="M21 3L13 11M20 11H13V4M3 21L11 13M4 13H11V20"/></svg></button>',Sv=(t,e,n)=>{let i=!1,s=null,r=()=>t.closest("dialog")||document.scrollingElement,a=0,o=c=>{if(c!==i){if(i=c,c){a=r().scrollTop,s=document.createElement("div"),s.style.height=t.offsetHeight+"px",t.before(s),t.classList.add("pieno");try{let u=t.requestFullscreen&&t.requestFullscreen();u&&u.catch(()=>{})}catch{}}else t.classList.remove("pieno"),s.remove(),document.fullscreenElement===t&&document.exitFullscreen().catch(()=>{}),r().scrollTop=a,requestAnimationFrame(()=>r().scrollTop=a);e.dataset.su=c?1:"",l(),n(c)}},l=()=>{let c=i?e.dataset.r:e.dataset.e;c&&(e.title=c,e.setAttribute("aria-label",c))};e.nome=l,e.onclick=()=>o(!i);let h=!1;document.addEventListener("fullscreenchange",()=>{let c=document.fullscreenElement===t;h&&!c&&o(!1),h=c}),addEventListener("keydown",c=>{i&&c.key==="Escape"&&(c.preventDefault(),c.stopPropagation(),o(!1))},!0)},Qu=`<canvas class="as3-l" width="${Ke}" height="${pi}" aria-hidden="true"></canvas>`,sr='<div class="as3-c"><canvas tabindex="0" role="img"></canvas></div><div class="as3-az"><button type="button" class="as3-ri"></button><div class="as3-me2"><div class="as3-fu" aria-live="polite"></div></div><div class="as3-z"><button type="button" class="as3-vo" aria-pressed="false"></button><button type="button">+</button><button type="button">\u2212</button>'+bv+"</div></div>",ju=(t,e,n)=>{let i=!0,s=!0;new IntersectionObserver((r,a)=>{if(!t.isConnected)return a.disconnect();let o=r[r.length-1];!o.isIntersecting||o.intersectionRatio<.04?i=!0:i&&o.intersectionRatio>=.49&&(i=!1,s?(s=!1,e()):n())},{threshold:[0,.04,.25,.5,.75]}).observe(t)},rr=(t,e,n)=>{ju(t,()=>{e.S.visto=!0},()=>{let o=t.closest(".as3");o&&o.ripeti&&o.ripeti()});let i=0,s=!1,r=!0;new IntersectionObserver(o=>{s=o[o.length-1].isIntersecting,r=!0},{threshold:.02}).observe(t),new IntersectionObserver(o=>{o[o.length-1].isIntersecting?(e.misura(),r=!0):e.riposa()},{rootMargin:"600px 0px"}).observe(t),new ResizeObserver(()=>{s&&e.misura(),r=!0}).observe(t);let a=o=>{if(!t.isConnected){e.chiudi();return}requestAnimationFrame(a);let l=Math.min(.05,(o-i)/1e3);if(i=o,!s)return;let h=e.S;if(h.ved&&h.ved(),h.rit){let c=1-Math.exp(-l*6);h.az-=h.az*c,h.el-=h.el*c,h.x-=h.x*c,h.y-=h.y*c,h.z=h.z**(1-c),cs(h)||(h.az=h.el=h.x=h.y=0,h.z=1,h.rit=0),r=!0}n(l,r)&&(r=!1)};return requestAnimationFrame(a),()=>r=!0},tn=!1,Tv={prova:"",ferma:'<path d="M8 5V19M16 5V19"/>',vai:'<path class="p" d="M7 4.5L19 12L7 19.5Z"/>',rivedi:'<path d="M5.2 9A7.6 7.6 0 1 1 4.4 13.5M5 3.8V9.2H10.4"/>'},ed=t=>t==="prova"?"":`<svg viewBox="0 0 24 24" aria-hidden="true">${Tv[t]}</svg>`,wv=(t,e)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M3.5 9.2H7.2L12.4 4.8V19.2L7.2 14.8H3.5Z"/><path d="${t?"M15.6 9A4.4 4.4 0 0 1 15.6 15M18.2 6.4A8 8 0 0 1 18.2 17.6":"M16 9.4L21.2 14.6M21.2 9.4L16 14.6"}"/></svg>`,Ec=!1,_c={},Av=t=>{let e=speechSynthesis.getVoices();if(!e.length)return null;let n=t+e.length;if(n in _c)return _c[n];let i=s=>{let r=s.name;return s.lang.toLowerCase().startsWith(t)?(/natural|neural/i.test(r)?50:0)+(/premium|ottimizzata di alta/i.test(r)?45:0)+(/enhanced|ottimizzata|migliorata/i.test(r)?35:0)+(/siri/i.test(r)?34:0)+(/^google/i.test(r)?30:0)+(/isabella|elsa|federica|emma|alice|sonia|libby|samantha|serena|ava/i.test(r)?8:0)+(t==="en"&&/gb/i.test(s.lang)?4:0)-(/espeak|compact|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|nonn/i.test(r)?40:0):-99};return _c[n]=e.slice().sort((s,r)=>i(r)-i(s)).find(s=>i(s)>-50)||null};try{speechSynthesis.getVoices()}catch{}var Ba=new Set,Ge={coda:[],ora:null,dog:0,rit:0},Ev=t=>t.replace(/\u00a0/g," ").replace(/[«»“”]/g,"").replace(/km\/h/g,fe()==="it"?"chilometri orari":"kilometres per hour").replace(/\+ e [−-]/g,"pi\xF9 e meno").replace(/\+ and [−-]/g,"plus and minus").replace(/\s+/g," ").trim(),td=t=>{let e=[];return Ev(t).split(/(?<=[.!?])\s+/).forEach(n=>{let i=e.length-1;i>=0&&e[i].length+n.length<110?e[i]+=" "+n:n&&e.push(n)}),e},en=()=>{Ge.coda=[];let t=Ge.ora;if(Ge.ora=null,t&&t.n)try{t.n.stop()}catch{}t&&window.volanteLog&&volanteLog("XX interrotta",t.t),clearTimeout(Ge.dog),clearTimeout(Ge.rit);try{speechSynthesis.cancel()}catch{}},jt={ac:null},Cc=()=>{try{jt.ac=jt.ac||new(window.AudioContext||window.webkitAudioContext),jt.ac.state==="suspended"&&jt.ac.resume()}catch{}let t=fe();return jt[t]=jt[t]||Promise.all([fetch(bn+`volante/voce-${t}.json`).then(e=>{if(!e.ok)throw 0;return e.json()}),fetch(bn+`volante/voce-${t}.mp3`).then(e=>{if(!e.ok)throw 0;return e.arrayBuffer()})]).catch(()=>null)},Wu=(t=0,e=0)=>{try{jt.ac=jt.ac||new(window.AudioContext||window.webkitAudioContext);let n=jt.ac;n.state==="suspended"&&n.resume();let i=n.currentTime+e,s=n.createGain(),r=n.createBiquadFilter(),a=n.createBiquadFilter();r.type="lowpass",r.frequency.value=3400,a.type="peaking",a.frequency.value=1250,a.gain.value=9,a.Q.value=.8,s.gain.setValueAtTime(0,i),s.gain.linearRampToValueAtTime(.13,i+.02);let o=[415,523].flatMap(c=>[[c,"sawtooth",.5],[c*1.004,"square",.28]]).map(([c,u,d])=>{let p=n.createOscillator(),g=n.createGain();return p.type=u,p.frequency.setValueAtTime(c*.97,i),p.frequency.linearRampToValueAtTime(c,i+.04),g.gain.value=d,p.connect(g),g.connect(a),p.start(i),p});a.connect(r),r.connect(s),s.connect(n.destination);let l=!1,h=()=>{if(l)return;l=!0;let c=Math.max(n.currentTime,i+(t||.16));s.gain.setValueAtTime(.13,c),s.gain.linearRampToValueAtTime(0,c+.05),o.forEach(u=>u.stop(c+.08))};return t?h():setTimeout(h,3e3),h}catch{return()=>{}}},Cv=async(t,e)=>{let n=await Cc();if(Ge.ora!==t)return!0;if(!n||!jt.ac)return!1;let[i,s]=n,r=i[t.t]?[t.t]:t.t.split(/(?<=[.!?])\s+/);if(!r.every(a=>i[a]))return!1;try{for(let a of r){let o=await jt.ac.decodeAudioData(s.slice(i[a][0],i[a][0]+i[a][1]));if(Ge.ora!==t||(await new Promise(l=>{let h=t.n=jt.ac.createBufferSource();h.buffer=o,h.connect(jt.ac.destination),h.onended=l,h.start(),setTimeout(l,o.duration*1e3+900)}),Ge.ora!==t))return!0}}catch{return!1}return e(),!0},nd=()=>{if(Ge.ora||!Ge.coda.length)return;let t=Ge.ora=Ge.coda.shift(),e=()=>{Ge.ora===t&&(Ge.ora=null,clearTimeout(Ge.dog),window.volanteLog&&volanteLog("fine",t.t),Ge.rit=setTimeout(nd,t.f?260:160))};window.volanteLog&&volanteLog("dice",t.t),Ge.dog=setTimeout(e,12e3+t.t.length*105),Cv(t,e).then(n=>{if(!(n||Ge.ora!==t)){window.volanteLog&&volanteLog("MANCA",t.t);try{let i=t.u=new SpeechSynthesisUtterance(t.t),s=Av(fe());i.lang=s?s.lang:fe()==="en"?"en-GB":"it-IT",s&&(i.voice=s),i.onend=i.onerror=e,speechSynthesis.speak(i)}catch{e()}}})},Ks=(t,e,{f:n="",prima:i=!1}={})=>{if(!tn||!e)return;if(n){let a=performance.now();if(Ge.ult===e&&a-Ge.ut<4e3)return;Ge.ult=e,Ge.ut=a}let s=Ge.ora||Ge.coda[0];s&&s.s!==t&&!s.s.vedo&&en(),n?Ge.coda=Ge.coda.filter(a=>a.f!==n):Ge.coda=Ge.coda.filter(a=>a.s!==t||a.f);let r=[e].flat().filter(Boolean).flatMap(td).map(a=>({s:t,t:a,f:n}));n&&!(Ge.ora&&!Ge.ora.f)&&!Ge.coda.some(a=>a.f)?Ge.coda.unshift(...r):Ge.coda.push(...r),clearTimeout(Ge.rit),Ge.rit=setTimeout(nd,60)},id=()=>{if(!(!tn||!jt.ac))try{let t=jt.ac,e=t.currentTime;for(let n of[0,.22,.9,1.12]){let i=t.createOscillator(),s=t.createGain();i.frequency.value=n%.9<.1?740:880,s.gain.setValueAtTime(0,e+n),s.gain.linearRampToValueAtTime(.05,e+n+.03),s.gain.exponentialRampToValueAtTime(5e-4,e+n+.2),i.connect(s).connect(t.destination),i.start(e+n),i.stop(e+n+.22)}}catch{}},Rv='<div class="as3-di"><div class="v"><button type="button" data-cmd="volSu">+</button><button type="button" data-cmd="volGiu">\u2212</button></div><div class="c"><button type="button" data-cmd="cSu"></button><button type="button" data-cmd="cSx"></button><button type="button" data-cmd="ok">OK</button><button type="button" data-cmd="cDx"></button><button type="button" data-cmd="cGiu"></button></div></div>',er=()=>tn&&!!(Ge.ora||Ge.coda.length),Nn=t=>er()||performance.now()<(t.finoA||0);document.addEventListener("visibilitychange",()=>{document.hidden&&en()});location.hash==="#frasi"&&(window.volanteFrasi=()=>{let t=Ye[fe()],e=rt[fe()],n=xn[fe()],i=new Set,s=o=>o&&td(o).forEach(l=>i.add(l));t.modello.d.forEach(o=>s(o[1])),t.viaggio.d.forEach(o=>s(o[1])),Object.values(t.cmd).forEach(o=>s(o[1])),[t.regola,t.avvio,t.passeggero,t.schermate].forEach(o=>o.d.forEach(s)),t.schermate.ed.forEach(s),[t.modello,t.regola,t.avvio,t.passeggero,t.schermate,t.viaggio,t.parti].forEach(o=>s(o.h+".")),s(t.parti.p),s(t.sguardo.h+"."),s(t.sguardo.p),s(t.gesti.h+"."),s(t.gesti.p),s(t.sguardo.cv),s(t.sguardo.cw),Object.values(t.capitoli).concat(t.ordine.v).forEach(o=>{s(o[0]+"."),s(o[1])});let r=o=>fe()==="it"?o.toLowerCase():o;[...n.pag,n.pk,n.avv].forEach(o=>s(e.voce(o))),n.pag.forEach(o=>s(e.pag(r(o)))),n.mu.forEach(o=>s(e.radio(o))),Ku().forEach(o=>s(e.modo(o)));for(let o=0;o<=30;o++)s(e.vol(o));for(let o=0;o<=6;o++)s(e.ven(o)),s(e.luc(o));for(let o=16;o<=28;o+=.5)s(e.gradi(o));for(let o=1;o<4;o++)s(e.pos(o));let a=o=>typeof o=="string"?(o.split(/(?<=[.!?])\s+/).length>1,s(o)):Array.isArray(o)?o.forEach(a):o&&typeof o=="object"?Object.values(o).forEach(a):0;return Object.values(e).forEach(a),[...i]});var Sc=t=>{t.innerHTML=wv(tn,!Ec),t.setAttribute("aria-pressed",tn);let e=Nu(fe(),tn);t.title=e,t.setAttribute("aria-label",e)},ar=t=>{let e=t.querySelector(".as3-fu"),n=t.querySelector(".as3-vo"),i=t.querySelector(".as3-c"),s=0,r=0,a=0,o=null,l=()=>{let g=t.querySelector(".as3-d");return g?g.dataset.t||g.textContent:""},h=(g,v)=>{t.finoA=Math.max(t.finoA||0,performance.now()+700+g.length*v)};t.detti=new Set,t.narra=g=>{clearTimeout(a),!(!g||t.muta)&&(t.finoA=0,!t.detti.has(g)&&(t.detti.add(g),h(g,36),a=setTimeout(()=>{t.vedo&&Ks(t,g)},280+(t.dopo||0)*1e3),t.dopo=0))},new IntersectionObserver(g=>{let v=g[g.length-1].intersectionRatio,m=t.vedo;if(v>=.49?t.vedo=!0:v<.3&&(t.vedo=!1),t.vedo&&!m){let f=t.querySelector("h3");clearTimeout(a),t.finoA=0,h(l(),36),t.detti.add(l()),Ks(t,[f&&f.textContent+".",l()])}else if(m&&!t.vedo){clearTimeout(r);let f=Ge.ora||Ge.coda[0];f&&f.s===t&&en()}},{threshold:[0,.15,.3,.5,.75]}).observe(i),t.addEventListener("pointerdown",g=>{o=[g.clientX,g.clientY]},!0),t.addEventListener("click",g=>{let v=g.target.closest("button");(v?v!==n&&!v.closest(".as3-z"):g.target.tagName==="CANVAS"&&o&&Math.hypot(g.clientX-o[0],g.clientY-o[1])<5)&&(en(),t.finoA=0,t.detti.clear())},!0),t.addEventListener("keydown",g=>{g.target.tagName==="CANVAS"&&/^(Arrow|Enter| |\+|-|=)/.test(g.key)&&(en(),t.finoA=0)},!0);let c=()=>{s=setTimeout(()=>{er()&&[Ge.ora,...Ge.coda].some(g=>g&&g.f&&g.s===t)?c():e.classList.remove("si")},700)},u=()=>Sc(n),d=(g,v=0,m="="+g)=>{clearTimeout(r),g&&(r=setTimeout(()=>{e.textContent=g,e.classList.add("si"),h(g,42),clearTimeout(s),s=setTimeout(c,1100+g.length*48),t.vedo!==!1&&Ks(t,g,{f:m})},v))},p=()=>{clearTimeout(r),clearTimeout(a),e.classList.remove("si"),en()};return n.onclick=()=>{tn=!tn,Ec=!0,tn&&Cc(),Ba.forEach(g=>g()),tn?(t.vedo=!0,Ks(t,l())):en()},Ba.add(u),u(),{di:d,T:u,zitto:p}},tr=t=>{let e=t.S,n=e.ch,i=e.terg;return{te:e.tel?e.tel.m==="lista"?e.tel.i:9:-1,chi:n&&n.chi,m:!!e.menu,mi:e.menu?e.menu.i:-1,p:e.pag,v:e.vol,r:e.radio,ci:e.clima.i,cv:[...e.clima.v],li:e.luci.i,lv:[...e.luci.v],mo:e.modo,ti:i.i,liv:i.liv,la:i.lava>0?i.che:"",c:!!n&&!n.fine,st:!!n&&!!n.st,mic:!!n&&n.mic,nas:!!n&&n.nas,avv:e.avv>0,ri:!!n&&n.tipo==="riu"}},Rc=(t,e,n="")=>{let i=rt[fe()],s=xn[fe()],r=["Anna","Marco","Luca",...s.uf],a=[s.telm,...s.pag.slice(1),s.pk,s.avv].map(l=>i.voce(l)),o=s.pag.map(l=>i.pag(fe()==="it"?l.toLowerCase():l));if(e.te>=0&&e.te<9)return t.te<0?i.rub:i.voce(r[e.te]);if(t.te>=0&&e.c)return i.chiamo(r[t.te]);if(t.te>=0)return o[e.p];if(e.avv&&!t.avv)return i.avv;if(e.m)return(t.m?"":i.menu+" ")+a[e.mi];if(t.m||t.avv)return o[e.p];if(t.c&&!e.c)return t.st?i.via:i.rif;if(e.st&&!t.st)return i.risp;if(t.c&&t.mic!==e.mic)return i.mic[e.mic?1:0];if(t.nas!==e.nas)return e.nas?o[e.p]:i.torna[e.ri?1:0];if(e.p!==t.p)return o[e.p];if(e.la&&e.la!==t.la)return i[e.la];if(e.liv!==t.liv)return i.liv[e.liv];if(e.ti!==t.ti)return e.ti>3?i.lav[e.ti-4]:i.liv[e.liv];if(e.r!==t.r)return i.radio(s.mu[e.r]);if(e.ci!==t.ci)return i.cli[e.ci];for(let l=0;l<3;l++)if(e.cv[l]!==t.cv[l])return l<2?i.gradi(e.cv[l]):i.ven(e.cv[l]);if(e.li!==t.li)return i.lci[e.li];for(let l=0;l<3;l++)if(e.lv[l]!==t.lv[l])return i.luc(e.lv[l]);return e.mo!==t.mo?i.modo(s.modi[e.mo]):e.v!==t.v||/^vol/.test(n)&&e.p<2?i.vol(e.v):""},Pv=(t,e,n,i,s)=>{let r=0,a=0,o=0,l=0,h=()=>{clearTimeout(r),r=0},c=u=>{h(),a=u.clientX,o=u.clientY,r=setTimeout(()=>{r=0,s()&&(l=performance.now())},700)};i&&(i.addEventListener("pointerdown",c),i.addEventListener("contextmenu",u=>u.preventDefault())),e.addEventListener("pointerdown",u=>{u.isPrimary&&Ni(n.colpito(u.offsetX,u.offsetY,Fi))==="ok"&&c(u)}),addEventListener("pointermove",u=>{r&&Math.hypot(u.clientX-a,u.clientY-o)>8&&h()}),addEventListener("pointerup",()=>{h(),l&&(l=performance.now())},!0),addEventListener("pointercancel",h),t.saltaOK=()=>{let u=l&&performance.now()-l<350;return l=0,u}},or=(t,{azzera:e,riparti:n,prova:i,ferma:s})=>{let r=t.querySelector(".as3-ri"),a=[...t.querySelectorAll(".as3-c canvas,.as3-gu,.as3-l")],o=!1,l="auto",h=!0,c=[],u=()=>{let p=Ye[fe()],g=l==="auto"?i?"prova":"ferma":l==="pausa"?"vai":"rivedi",v=g==="prova"?p.premi:g==="rivedi"&&St&&h?p.guarda:p[g];r.dataset.t!==g+v&&(r.dataset.t=g+v,r.innerHTML=g==="prova"?`<span>${v}</span>`:ed(g),r.setAttribute("aria-label",v),r.title=g==="prova"?"":v),r.classList.toggle("si",g==="prova")};kt(t,u),r.onclick=()=>{if(!o){if(l==="auto")return i?i():s&&s();if(l==="pausa")return s();h=!1,n()}},t.ripeti=()=>{St||i&&t.provo||(c.forEach(clearTimeout),c.length=0,o=!1,d(1),n())};let d=p=>a.forEach(g=>{g.style.transition="opacity .8s",g.style.opacity=p});return{get oc(){return o},mostra:(p,g)=>{let v=o?"auto":p?g?"pausa":"fine":"auto";v!==l&&(l=v,u())},vai:()=>{o||(o=!0,d(0),c.push(setTimeout(()=>{t.muta=!0,t.detti&&t.detti.clear(),e(),setTimeout(()=>t.muta=!1,300),c.push(setTimeout(()=>{d(1),c.push(setTimeout(()=>o=!1,500))},120))},850)))}}},Va=()=>{let t={},e={},n={},i=null,s=0,r=()=>{i&&(i.forEach(a=>e[a]=0),i=null)};return{luce:e,moto:n,invita:a=>{St||(i=a,s=0)},basta:r,premi:(a,o=.16,l=0)=>{r(),a=[].concat(a);for(let h in t)a.includes(h)||(t[h].via=!0);for(let h of a)t[h]={t:-l,h:o,da:l?0:n[h]||0}},spegni:()=>{r();for(let a in t)delete t[a];for(let a in e)e[a]=n[a]=0},passo:a=>{let o=!1;if(i){s+=a,o=!0;let l=s>14?0:.5-.5*Math.cos(s*3.1);i.forEach(h=>e[h]=l),s>14&&(i=null)}for(let l in t){let h=t[l];h.t+=a,o=!0;let c=h.t,u=Math.max(0,Math.min(1,c/.1)),d=h.h+.1;n[l]=c<=0?0:c<d?h.da+(1-h.da)*cn(u):1-cn((c-d)/.26);let p=h.via||c>d+.95?0:c>-.15?1:0;e[l]=(e[l]||0)+(p-(e[l]||0))*Math.min(1,a*(p?14:h.via?16:5)),c>d+.3&&e[l]<.01&&(e[l]=n[l]=0,delete t[l])}return o}}},Mn=2.6,Xu=[[0,-16,22,0,-200,316,730],[Mn,24,20,0,-195,314,700]],Tc=["comandi","volume"],Zs={emergenza:[0,40,0,-173,349,400,360],clacson:[-10,24,13,-185,355,412,360],frecce:[118,16,-4,-199,327,440,390],abbaglianti:[-10,24,13,-185,355,412,360],telecamera:[0,20,0,-112,422,350,205],schermo:[0,20,0,-127,402,350,240],corona:[0,26,0,-206,304,410,465]},wc={clacson:["clacsonS","clacsonD"],frecce:["frecciaS","frecciaD"],abbaglianti:["abbaS","abbaD"],volume:["volume"],comandi:["comandi"],emergenza:["emergenza"],sos:[],sensori:["sensoreS","sensoreD"],telecamera:["telecamera"],schermo:[],corona:["corona"]},Un={};for(let t in wc)t!=="corona"&&wc[t].forEach(e=>Un[e]=t);["volSu","volGiu"].forEach(t=>Un[t]="volume");["cSu","cDx","cGiu","cSx"].forEach(t=>Un[t]="comandi");var Fi=new Set(Object.keys(Un));Un.schermo=Un.vetro="schermo";var Qs=(t,[e,n,i,s,r,a,o])=>{let l=t.clientWidth||1,h=t.clientHeight||1,c=Math.min(l,h*1.35);return[e,n,i,s,r,Math.max(a*c/l,o*c/h)]},Js=t=>Qs(t,[0,22,0,-206,303,410,466]),ka=t=>t.clientWidth<t.clientHeight*1.25?Js(t):Qs(t,[0,23,0,-185,352,412,332]),$u=(t,e)=>{let n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let i=t[n],s=t[n+1],r=cn((e-i[0])/(s[0]-i[0]));return i.slice(1).map((a,o)=>a+(s[o+1]-a)*r)},Iv=async t=>{t.innerHTML=`<h3></h3><p class="as3-p"></p>${sr}${Rv}<div class="as3-b"><div class="as3-v">${Object.keys(wc).map(V=>`<button type="button" data-cmd="${V}"></button>`).join("")}</div><div class="as3-k as3-re" hidden>${["\u2191","\u2193","\u2190","\u2192"].map(V=>`<button type="button">${V}</button>`).join("")}</div><button type="button" class="as3-r"></button></div><p class="as3-d" aria-live="polite"></p>`;let e=t.querySelector("canvas"),n=t.querySelectorAll(".as3-z button:not(.as3-vo)"),i=[...t.querySelectorAll(".as3-v button")],s=t.querySelector(".as3-r"),DI=[...t.querySelectorAll(".as3-di button")],r=t.querySelector(".as3-d"),a=null,o=St?Mn:0,l=!St,h="",c=null,u=null,d=null,p=()=>{},g=!St,v=0,m=!St,f=0,C=0,b=ar(t),y={d:0,t:-99,via:0},I=()=>O-y.t,L=()=>y.d&&I()>1.2&&I()<6.8,R=()=>{let V=Ye[fe()],ee=a?V.cmd[a][1]:V.modello.d.filter(pe=>o>=pe[0]).pop()[1];ee!==h&&(h=ee,ht(r,ee)),i.forEach(pe=>pe.setAttribute("aria-pressed",pe.dataset.cmd===a)),s.textContent=V.intera,s.hidden=!a};if(kt(t,()=>{let V=Ye[fe()];ht(t.querySelector("h3"),V.modello.h),ht(t.querySelector(".as3-p"),V.modello.p),e.setAttribute("aria-label",V.modello.al),i.forEach(ee=>ee.textContent=V.cmd[ee.dataset.cmd][0]),DI.forEach(ee=>ee.setAttribute("aria-label",V.schermate.t[["cSx","cSu","cGiu","cDx","ok","volGiu","volSu"].indexOf(ee.dataset.cmd)])),b.T(),n[0].setAttribute("aria-label",V.piu),n[1].setAttribute("aria-label",V.meno),h="",R(),p()}),await nr(e),!e.isConnected)return;await hs();let w={...Ui(11.5).schermo,vel:0,limite:50,ora:"9:12",auton:212,mancano:290,guasto:1,volk:0,s:ln-3400},_=Pr(),x=Va(),M={ab:-99,acc:0,giu:-1,fl:-1,sos:-1,sf:0,blS:0,blD:0,eme:!1,clac:0,vk:0,lu:{}},O=0;try{d=await ss(e,{base:bn+"volante/",schermo:V=>Li(V,w,fe())})}catch(V){console.error(V),t.classList.add("ko"),r.textContent=Ye[fe()].no;return}d.scrivi("logo/brand");{let xp=x.passo;x.passo=V=>{let ee=xp(V);return DI.forEach(pe=>{let xe=pe.dataset.cmd;pe.style.setProperty("--l",Math.max(x.luce[xe]||0,x.luce[/^vol/.test(xe)?"volume":"comandi"]||0).toFixed(2))}),ee}}let T=d.S,N=null,P=V=>{u=[...c||$u(Xu,o)],u.az=T.az,u.el=T.el,u.z=T.z,u.x=T.x,u.y=T.y,u.v=V,u.o=0},E=0,z=t.querySelector(".as3-re"),U={a:0,l:0,A:0,L:0,m:0};z.querySelectorAll("button").forEach((V,ee)=>V.onclick=()=>{U.m=0,ee<2?U.a=Math.max(-2,Math.min(2,U.a+(ee?-1:1))):U.l=Math.max(-2,Math.min(2,U.l+(ee===2?1:-1))),p()});let $=()=>{g=!1,m=!1},K=(V,ee)=>{g=!1;let pe=V==="abbaglianti"&&M.acc;M.giu=-1,V!=="abbaglianti"&&(M.ab=-99,M.acc=0),V!=="frecce"&&(y.d=0);let xe=tr(_),Te=M.eme;V==="regola"?U.m=O+.9:(U.a=U.l=0,U.m=0),t.provo=!m,M.se=V==="sensori"?O:-99,o<Mn&&(o=Mn,l=!1);let k=a!==V||cs(T);a=V,V!=="frecce"&&V!=="abbaglianti"&&k&&P(Zs[V]?Qs(e,Zs[V]):Js(e)),E=0;let Qe=k&&!St?1.15:0;if(t.dopo=V==="frecce"||V==="abbaglianti"?1.3:V==="emergenza"?Qe+.2:0,V==="clacson"){let Ne=ee==="D";P(Qs(e,Zs.clacson).map((Be,Pe)=>Ne&&(Pe===0||Pe===2)?-Be:Be)),M.clac=O+Qe+1,M.cla0=O+Qe,x.premi(Ne?"clacsonD":"clacsonS",.75,Qe),(!m||tn)&&Wu(.7,Qe),E=O+Qe+2.6}if(V==="frecce"){M.eme=!1;let Ne=ee==="S"?-1:1;x.premi(Ne<0?"frecciaS":"frecciaD",.3,1.15),y.d=Ne,y.t=O,y.via=0;let[Be,...Pe]=Qs(e,Zs.frecce);P([Be*Ne,Pe[0],Pe[1]*Ne,...Pe.slice(2)])}if(V==="volume"&&x.premi(ee==="volGiu"?ee:"volSu"),V==="comandi"&&x.premi(ee||"cDx"),V==="abbaglianti"){let Ne=ee==="D";M.lt=Ne?"abbaD":"abbaS",M.eme=!1,pe?M.ab=O-7.95:(M.ab=O,P(Qs(e,Zs[V]).map((Be,Pe)=>Ne&&(Pe===0||Pe===2)?-Be:Be)),x.premi(M.lt,.12,1.4))}V==="emergenza"&&(x.premi(V,.35,Qe),M.eT=O+Qe+.1,E=O+Qe+1.9),V==="sos"&&x.premi("emergenza",3.9),V==="volume"&&_.piu(ee==="volGiu"?-1:1)&&(M.vk=O+2.2),V==="comandi"&&(ee==="ok"?_.ok():_.dir(ee||"cDx"),_.S.park&&(_.S.park=!1,_.S.pag=0),M.vk=0),V==="sos"?(M.sos=O,M.eme=!1):M.sos=-1;{let Ne=rt[fe()];V==="frecce"?b.di(Ne.fs,1250):V==="sos"?b.di(Ne.sos):(V==="volume"||V==="comandi")&&b.di(Rc(xe,tr(_),V==="volume"?"vol":""),0,V)}R(),p()};i.forEach(V=>V.onclick=()=>{$(),K(V.dataset.cmd)}),DI.forEach(V=>V.onclick=()=>{if(ve.oc)return;$();let ee=V.dataset.cmd;K(/^vol/.test(ee)?"volume":"comandi",ee)}),s.onclick=()=>{$(),M.eT=0,M.ab=-99,M.acc=0,y.d=0,z.hidden=!0,U.a=U.l=U.m=0,a=null,E=0,M.eme=!1,M.sos=-1,P(null),R(),p()},ir(e,n,T,{tocca:V=>{V||$(),p()},clic:(V,ee)=>{if(ve.oc||($(),o<Mn&&(o=Mn,l=!1),V<0))return;let pe=d.colpito(V,ee,Fi),xe=Un[pe.g];xe==="clacson"||xe==="abbaglianti"||(xe?K(xe,xe==="frecce"||xe==="clacson"||xe==="abbaglianti"?pe.g.slice(-1):Ni(pe)):pe.g||s.onclick())}});let ae=null,me=null,Q=()=>{if(ae){let V=ae;ae=null,V()}};e.addEventListener("contextmenu",V=>{ae&&V.preventDefault()}),e.addEventListener("pointerdown",V=>{if(Q(),!V.isPrimary||V.button||ve.oc||o<Mn)return;let ee=d.colpito(V.offsetX,V.offsetY,Fi),pe=Un[ee.g];if(pe!=="clacson"&&pe!=="abbaglianti")return;let xe=(pe==="clacson"?"clacson":"abba")+ee.g.slice(-1);$(),en(),t.provo=!0,t.finoA=0,y.d=0,M.eT=0,M.se=M.ab=-99,M.sos=-1,M.eme=!1,E=0,U.a=U.l=U.m=0,me=[V.clientX,V.clientY];let Te=a!==pe;if(a=pe,t.dopo=1.2,x.premi(xe,30),pe==="clacson"){let k=Wu();ae=()=>{k(),x.premi(xe,.05)}}else M.acc?(M.acc=0,b.di(rt[fe()].ab[0]),ae=()=>x.premi(xe,.05)):(M.lt=xe,M.giu=O,ae=()=>{M.giu>=0&&(M.giu=-1,M.fl=O+.35),x.premi(xe,.05)});Te&&R(),p()}),["pointerup","pointercancel"].forEach(V=>addEventListener(V,Q)),e.addEventListener("pointermove",V=>{ae&&Math.hypot(V.clientX-me[0],V.clientY-me[1])>14&&(M.giu=-1,Q())});let F=0;e.addEventListener("pointermove",V=>{if(V.buttons||o<Mn||V.pointerType==="touch"||performance.now()-F<90)return;F=performance.now();let ee=d.colpito(V.offsetX,V.offsetY,Fi);e.style.cursor=Un[ee.g]&&Un[ee.g]!=="schermo"?"pointer":""});let W=()=>x.invita([...Tc,"clacsonS","clacsonD","abbaS","abbaD","emergenza"]),re=[[6.5,"frecce","D"],[15.1,"abbaglianti"],[26.1,"volume","volSu"],[26.8,"volume","volSu"],[27.5,"volume","volSu"],[30.1,"comandi","ok"],[31.7,"comandi","cDx"],[32.9,"comandi","cDx"],[34.3,"comandi","ok"],[37.4,"clacson","S"],[42.6,"emergenza"],[48,"sensori"],[63]],oe=()=>{x.spegni(),M.eT=0,M.se=M.ab=-99,M.acc=0,M.giu=M.fl=-1,a=null,y.d=0,E=0,c=null,u=null,f=0,C=0,v=0,M.dt=0,M.eme=!1,M.sos=-1,M.vk=0,_.S.menu=null,_.S.avv=0,_.vai(0),T.az=T.el=T.x=T.y=0,T.z=1,o=0},ve=or(t,{azzera:()=>{oe(),m=g=l=!1,o=Mn,b.zitto(),W(),R(),p()},riparti:()=>{t.provo=!1,oe(),m=g=l=!0,R(),p()},prova:()=>{en(),t.finoA=0,t.provo=!0,oe(),m=g=l=!1,o=Mn,P(Js(e)),W(),R(),p()}});d.misura(),p=rr(e,d,(V,ee)=>{O+=V,ve.mostra(!m);let pe=ee;if(m&&T.visto&&!ve.oc){let se=re[C],D=re[C-1],S=se&&D&&se[1]===D[1];if(se&&f+V>=se[0]&&!(S&&se[1]==="volume")&&(!(S&&!er())&&Nn(t))||(f+=V),C<re.length&&f>=re[C][0]){let[,q,ie]=re[C++];q?K(q,ie):ve.vai()}}y.d&&(pe=!0,I()>2.9&&!y.via&&(y.via=1,cs(T)||P(Js(e))),I()>6.8&&y.via===1&&(y.via=2,b.di(rt[fe()].fo)),I()>8.2&&(y.d=0));{let se=O-M.ab,D=ne=>se>=ne&&se-V<ne,S=M.lt,q=rt[fe()].ab,ie=0;se<12&&(pe=!0,D(3)&&x.premi(S,1),se>=3&&se<4&&(ie=se-3),D(4)&&(M.acc=1,b.di(q[1])),D(4.5)&&!cs(T)&&P(Js(e)),D(8)&&x.premi(S,.12),D(8.1)&&(M.acc=0,b.di(q[0]))),M.giu>=0&&(pe=!0,ie=O-M.giu,ie>=1&&(ie=0,M.giu=-1,M.acc=1,b.di(q[1]))),M.fl>O-.1&&(pe=!0);let de=M.acc||se>1.5&&se<1.85||M.fl>O?1:0;(de!==w.abb||ie!==w.abp)&&(w.abb=de,w.abp=ie,pe=!0)}l&&T.visto&&(o=Math.min(Mn,o+V),o>=Mn&&(l=!1),pe=!0,R()),E&&O>E&&(E=0,cs(T)||P(Js(e)));let xe=$u(Xu,o);if(u){u.o=Math.min(1,u.o+V/1.1);let se=cn(u.o),D=u.v||xe;c=u.slice(0,6).map((S,q)=>{let ie=D[q];return q===0&&Math.abs(ie-S)>180&&(ie+=ie>S?-360:360),S+(ie-S)*se}),T.az=u.az*(1-se),T.el=u.el*(1-se),T.z=u.z**(1-se),T.x=u.x*(1-se),T.y=u.y*(1-se),u.o>=1&&(c=u.v?[...u.v]:null,u=null),pe=!0}if(U.m&&!St){let se=O-U.m;if(se>=0){let D=[[1,0],[2,0],[1,0],[0,0],[-1,0],[-2,0],[-1,0],[0,0],[0,1],[0,2],[0,1],[0,0]],S=D[Math.min(D.length-1,Math.floor(se/.62))];U.a=S[0],U.l=S[1],se>.62*D.length&&(U.m=0),pe=!0}}{let se=U.a-U.A,D=U.l-U.L;Math.abs(se)+Math.abs(D)>.002&&(U.A+=se*Math.min(1,V*10),U.L+=D*Math.min(1,V*10),pe=!0)}let Te=O%.7<.38;w.fs=(L()&&y.d<0||M.eme)&&Te,w.fd=(L()&&y.d>0||M.eme)&&Te,w.eme=M.eme&&!M.sea,w.clac=M.clac>O&&O>=(M.cla0||0),M.eT&&(pe=!0,O>=M.eT&&(M.eT=0,M.eme=!M.eme,b.di(rt[fe()].eme[M.eme?1:0]))),x.passo(V)&&(pe=!0),_.passo(V)&&(pe=!0),w.cr=_.S,w.pag=_.S.p;let k=M.vk>O?1:0;w.volk+=(k-w.volk)*Math.min(1,V*9),(M.eme||M.clac>O-.2||Math.abs(k-w.volk)>.004)&&(pe=!0);{let se=M.sos>=0?1:0;if(Math.abs(se-M.sf)>.004?(M.sf+=(se-M.sf)*Math.min(1,V*9),pe=!0):M.sf=se,se){let D=Dr((O-M.sos-1)/3);(D<1||!M.eme)&&(pe=!0),w.sos=D,D>=1&&(M.eme||b.di(rt[fe()].sos2),M.eme=!0)}w.sosf=M.sf}let Qe={},Ne=!1;for(let se in Un){if(se==="vetro"||se==="schermo"||se[0]==="c"&&/^c[A-Z]/.test(se)||/^vol[A-Z]/.test(se))continue;let D=!/^(clacson|abba|freccia|volume|comandi|emergenza)/.test(se)&&a&&Un[se]===a?1:0,S=M.lu[se]||0,q=S+(D-S)*Math.min(1,V*8);M.lu[se]=Math.abs(q-D)<.004?D:q,M.lu[se]!==S&&(Ne=!0),Qe[se]=M.lu[se]}Object.assign(Qe,x.luce);{let se=O-M.se,D=rt[fe()],S=ne=>se>=ne&&se-V<ne,q=se<14.5;if(q){pe=!0,S(1.2)&&b.di(D.sta),S(6.4)&&b.di(D.mal),S(10.8)&&b.di(D.acc);let ne=.55+.45*Math.cos(se*5);Qe.sensoreS=Qe.sensoreD=ne}let ie=q&&se>.9&&se<6?1:0,de=q&&se>=6.1?1:0;for(let[ne,Fe]of[["sta",ie],["mal",de]]){let be=Fe-(w[ne]||0);Math.abs(be)>.004?(w[ne]=(w[ne]||0)+be*Math.min(1,V*6),pe=!0):w[ne]=Fe}w.conta=Dr((se-6.6)/4),w.accosta=q&&se>10.8?1:0,w.tb=O,q&&se>10.8?M.eme=M.sea=!0:M.sea&&(M.sea=!1,M.eme=!1)}{let se=g&&o>=Mn&&!a?1:0;se&&(M.dt=(M.dt||0)+V),se||v>.003?(v+=(se-v)*Math.min(1,V*(se?1.2:5)),pe=!0):v=0}if(!pe&&!Ne)return!1;let Be=[...c||xe],Pe=cn((o-.3)/.8),lt=(M.dt||0)*.75;return Be[0]-=v*(1-Math.cos(lt))*19,Be[1]+=v*Math.sin(lt*.5)*4,w.on=1,d.disegna({ruota:y.d?y.d*36*cn((I()-3.9)/1.2)*(1-cn((I()-5.6)/1.3)):v*Math.sin(lt*1.35)*13,luce:Qe,moto:x.moto,w:2,on:Pe,assetto:[U.A*2.4,U.L*16],cam:[...Be,3e3]}),!0}),R(),t.volante={S:T,TA:x,VISTE:Zs,stato:()=>`acc:${M.acc} giu:${M.giu>=0} spia:${w.abb||0} anello:${(w.abp||0).toFixed(2)}`,punti:()=>{let V={};for(let[ee,pe,xe,Te]of[["abbaS",-126.5,-253.5,406],["abbaD",126.5,-253.5,406],["clacsonS",-100.3,-248,432],["clacsonD",100.3,-248,432]])V[ee]=d.punto(pe,xe,Te);return V},vai:V=>{l=!1,o=V,R(),p()},premi:K}},js=34.4,Ur=10,yc=wu+Ur*.95,Lv=t=>t<js?t:t<js+Ur?js+(t-js)*.05:t-Ur*.95,qu=t=>{let e=Ui(Lv(t)),n=t-js;if(n<=0||n>=Ur)return e;let i=(a,o,l=.35)=>cn((n-a)/l)*(1-cn((n-o+l)/l)),s=a=>cn((n-a+.1)/.1)*(1-cn((n-a-.14)/.2)),r=n>4?1:0;return e.schermo.cr={...ns,ch:n<8.4?{tipo:"tel",st:r,nas:!!r,mic:!0,t:Math.max(0,n-4),w:n}:null,fC:i(.5,4.5)},e.luce={ok:Math.max(i(3.5,4.7,.2),i(7.9,9.1,.2))},e.moto={ok:Math.max(s(4),s(8.4))},e},Dv=async t=>{let i=()=>Ye[fe()].viaggio.t.map(F=>[F[0],F[1]]);t.innerHTML=`<h3></h3><p class="as3-p"></p>${Qu}${sr}<div class="as3-b"><div class="as3-v">${Ye.it.viaggio.t.map(()=>'<button type="button"></button>').join("")}</div></div><p class="as3-d" aria-live="polite"></p>`;let s=t.querySelector("canvas:not(.as3-l)"),r=t.querySelectorAll(".as3-z button:not(.as3-vo)"),a=[...t.querySelectorAll(".as3-v button")],o=t.querySelector(".as3-l"),l=o.getContext("2d"),h=t.querySelector(".as3-d"),c=Fa(),u=St?11:0,d=St?"v":"p",p=!St,g="",v=null,m=qu(u),f=()=>{},C=0,b=0,y=null,I=0,L=ar(t),R=Va(),w=Ye.it.viaggio.d.map(Q=>Q[0]).filter(Q=>Q>0).concat(yc),_=Q=>Q<js?Q:Q+Ur*.95,x=[[7.2,"vol",14],[17,"svi"],[35,"tel"],[38.6,"risp"],[43,"via"],[_(37.4),"bat"],[_(41.8),"sta2"],[_(44.2),"sosta"],[_(49.3),"lam"],[_(57.6),"piove"],[_(63.5),"liv",3]],M=!1,O=0,T=1,N=()=>d==="p"?0:d==="f"?a.length-1:Ye.it.viaggio.t.reduce((Q,F,W)=>F[0]>=0&&F[0]<900&&u>=F[0]-.01?W:Q,1),P=()=>{let Q=Ye[fe()],F=d==="p"?Q.avvio.d[Math.min(2,c.S.f)]:d==="f"?Q.schermate.ed[4]:Q.viaggio.d.filter(re=>u>=re[0]).pop()[1];F!==g&&(g=F,ht(h,F));let W=N();a.forEach((re,oe)=>re.setAttribute("aria-pressed",oe===W))};kt(t,()=>{let Q=Ye[fe()];ht(t.querySelector("h3"),Q.viaggio.h),ht(t.querySelector(".as3-p"),Q.viaggio.p),s.setAttribute("aria-label",Q.viaggio.al),a.forEach((F,W)=>F.textContent=Q.viaggio.t[W][1]),L.T(),r[0].setAttribute("aria-label",Q.piu),r[1].setAttribute("aria-label",Q.meno),g="",P(),f()});let E=Q=>{b>0&&(Q.globalAlpha=Math.min(1,b*1.4),Q.fillStyle="#050607",Q.fillRect(0,0,Q.canvas.width,Q.canvas.height),Q.globalAlpha=1)};if(await nr(s),!s.isConnected)return;await hs();try{v=await ss(s,{base:bn+"volante/",schermo:Q=>{d==="v"?Li(Q,m.schermo,fe()):Oa(Q,c.S,fe()),E(Q)}})}catch(Q){console.error(Q),t.classList.add("ko"),h.textContent=Ye[fe()].no;return}let z=v.S,U=Q=>{d=Q,b=1,C=0,I=1.8,R.spegni(),Q==="p"&&c.ricomincia(),Q==="f"&&c.entra(),Q==="v"&&(u=0)},$=()=>{M=!1,O=0,u=0,U("p"),z.az=z.el=z.x=z.y=0,z.z=1},K=or(t,{azzera:()=>{$(),c.S.t=1.6,M=!0,p=!1,L.zitto(),P(),f()},riparti:()=>{$(),p=!0,P(),f()},ferma:()=>ae()}),ae=()=>{K.oc||M||(p=!p,p?Dn(z):en(),P(),f())};a.forEach((Q,F)=>Q.onclick=()=>{if(K.oc)return;let W=Ye.it.viaggio.t[F][0];M=!1,O=0,z.az=z.el=z.x=z.y=0,z.z=1,p=!St,W<0?U("p"):W>900?(U("f"),L.di(rt[fe()].park)):(d!=="v"&&U("v"),u=St?W+2:W),P(),f()}),ir(s,r,z,{clic:ae,tocca:()=>f()});let me=Q=>{let F=rt[fe()],W=c.S.scelta;c.premi(Q),R.premi(Q),c.S.scelta&&c.S.scelta!==W&&d==="p"&&L.di(F.sce[c.S.scelta]),c.S.f===3&&d==="p"?(L.di(F.via2),U("v")):c.S.fine&&d==="f"&&(O=1.2,p=!1),P()};v.misura(),f=rr(s,v,(Q,F)=>{K.mostra(!p&&O<=0,!M);let W=F;if(b>0&&(b=Math.max(0,b-Q*1.3),W=!0),R.passo(Q)&&(W=!0),O>0)(O-Q>0||!Nn(t))&&(O-=Q),O<=0&&(O=0,K.vai());else if(p&&z.visto&&!K.oc){if(W=!0,d==="v"){let V=u;{let ee=w.find(xe=>xe>u+.001),pe=Nn(t)&&ee?Dr((ee-u-.06)/1.1):1;T+=(pe-T)*Math.min(1,Q*5),Nn(t)&&ee-u<.05&&(T=0),u+=Q*T}x.forEach(([ee,pe,xe])=>{if(V<ee&&u>=ee){pe==="tel"&&id();let Te=rt[fe()][pe];L.di(typeof Te=="function"?Te(xe):Array.isArray(Te)?Te[xe]:Te)}}),u>=yc&&(u=yc,U("f"),L.di(rt[fe()].park))}else{let V=c.S.f,ee=V===0&&c.S.t<Ln[1],pe=c.S.fatto;Nn(t)&&(V===1&&c.S.t1>6.5||V===0&&c.S.t>Ln[3]-.4)||c.passo(Q),ee&&c.S.t>=Ln[1]&&L.di(rt[fe()].gua),V===0&&c.S.f===1&&L.di(rt[fe()].pref),V===1&&c.S.f===2&&L.di(rt[fe()].usc),!pe&&c.S.fatto&&L.di(rt[fe()].fatto),Nn(t)||(C+=Q),d==="p"?c.S.f<2?C=0:C>1.8&&(C=0,me(c.S.scelta?"ok":"cSu")):c.S.moto||c.S.v>0?C=0:C>2.2&&(C=0,me("ok"))}P()}if(I>0&&(I=Math.max(0,I-Q),W=!0),!W)return!1;m=qu(u),m.schermo.tel=o.clientWidth>0;let re=s.clientWidth/s.clientHeight,oe=d==="v"?[...m.cam]:[...ka(s),900];if(re<1.3&&d==="v"){let V=ka(s);oe[4]+=(V[4]-oe[4])*.6,oe[5]=Math.max(oe[5],V[5])}y||(y=[...oe]);let ve=I>0?1-Math.exp(-Q*3.2):1;return y=y.map((V,ee)=>V+(oe[ee]-V)*ve),v.disegna({cam:y,ruota:d==="v"?m.ruota*(re<1?.8:1):c.S.sterzo,luce:d==="v"?m.luce:R.luce,moto:d==="v"?m.moto:R.moto,w:2}),o.clientWidth&&(d==="v"?La(l,m.schermo,fe(),v.tela):oc(l,c.S,fe()),E(l)),!0}),P(),t.volante={S:z,corri:Q=>{M=!1,d="v",u=Q,p=!0},vai:(Q,F="v")=>{if(p=!1,M=!1,b=0,F!==d&&U(F),b=0,I=0,y=null,F==="v")u=Q;else for(let W=0;W<Q*30;W++)c.passo(1/30);P(),f()},m:c}},Uv=async t=>{t.innerHTML=`<h3></h3><p class="as3-p"></p>${Qu}${sr}${Rv}<div class="as3-b"><div class="as3-v">${[0,1,2,3,4,5].map(()=>'<button type="button"></button>').join("")}<span class="as3-sp"></span>${[3,1,5].map(F=>`<button type="button" data-ev="${F}"></button>`).join("")}</div></div><p class="as3-d" aria-live="polite"></p><div class="as3-vi"></div>`;let e=ar(t),n=e.di,i=t.querySelector("canvas:not(.as3-l)"),s=t.querySelectorAll(".as3-z button:not(.as3-vo)"),r=[...t.querySelectorAll(".as3-v button:not([data-ev])")],a=[0,1,2,3,4,5].map(F=>t.querySelector(`[data-ev="${F}"]`)),o=[...t.querySelectorAll(".as3-di button")],l=t.querySelector(".as3-l"),h=l.getContext("2d"),c=t.querySelector(".as3-d"),u=Pr(),d=Ui(12).schermo,p=null,g="",v=()=>{},m=0,f=-1,C=!St,b=2,y=0,I=Va(),L=Fa(),R={on:0,k:0},w=()=>{let F=u.S.ch;return R.on?4:u.S.menu?3:u.S.tel||F&&!F.fine&&F.esce?5:F&&!F.fine?F.tipo==="riu"?2:1:u.S.terg.piove?0:-1},_=-1,x="",M=t.querySelector(".as3-vi"),O=()=>{let F=u.S.ch,W=R.on?8:F&&!F.fine&&!F.nas?F.tipo==="riu"?7:6:u.S.pag,re=fe()+W;re!==x&&(x=re,M.innerHTML=gc(fe(),W)),e.T()},T=()=>{O();let F=Ye[fe()].schermate,W=w(),re=W>=0?F.ed[W]:F.d[u.S.pag];_=W,a.forEach((oe,ve)=>oe&&oe.setAttribute("aria-pressed",ve===W)),re!==g&&(g=re,ht(c,re)),r.forEach((oe,ve)=>oe.setAttribute("aria-pressed",ve===u.S.pag&&!R.on&&(W<0||W===3||!!(u.S.ch&&u.S.ch.nas))))};if(kt(t,()=>{let F=Ye[fe()];ht(t.querySelector("h3"),F.schermate.h),ht(t.querySelector(".as3-p"),F.schermate.p),i.setAttribute("aria-label",F.schermate.al),r.forEach((W,re)=>W.textContent=F.schermate.v[re]),a.forEach((W,re)=>{W&&(W.textContent=F.schermate.ev[re])}),o.forEach((W,re)=>W.setAttribute("aria-label",F.schermate.t[["cSx","cSu","cGiu","cDx","ok","volGiu","volSu"].indexOf(W.dataset.cmd)])),s[0].setAttribute("aria-label",F.piu),s[1].setAttribute("aria-label",F.meno),g="",T(),v()}),await nr(i),!i.isConnected)return;await hs();let N={...d,guasto:1,largo:0,istr:0,zoom:0,volk:0,cr:u.S};try{p=await ss(i,{base:bn+"volante/",scuro:!1,schermo:F=>{R.k>.5?Oa(F,L.S,fe()):Li(F,N,fe());let W=1-Math.abs(R.k-.5)*2;W>0&&(F.globalAlpha=Math.min(1,W*1.3),F.fillStyle="#050607",F.fillRect(0,0,2036,992),F.globalAlpha=1)}})}catch(F){console.error(F),t.classList.add("ko"),c.textContent=Ye[fe()].no;return}p.scrivi("logo/brand");let P=()=>{u.S.park=!1,u.piove(!1),u.chiudi(),u.S.menu=null,L.entra(),R.on=1,n(rt[fe()].park)},E=()=>{u.S.tel=null,R.on&&(R.on=0,u.vai(0))},z=F=>{let W=u.S.ch;if(F===3)E(),u.S.menu?u.ok():u.menu();else if(F===5)u.piove(!1),W&&!W.fine&&W.esce?u.chiudi():(u.ascolta(),I.premi("ok",.9),n(rt[fe()].asc));else if(F===4)R.on?E():P();else if(F===0){W&&u.chiudi(),u.piove(!u.S.terg.piove);let re=rt[fe()];n(u.S.terg.piove?re.piove:re.smette)}else F<0?(u.S.terg.piove&&n(rt[fe()].smette),u.piove(!1),W&&u.chiudi()):(u.piove(!1),W&&!W.fine&&w()===F?u.chiudi():(u.chiama(F===2?"riu":"tel"),id(),n(rt[fe()][F===2?"riu":"tel"])));T(),v()};a.forEach((F,W)=>{F&&(F.onclick=()=>{t.provo=!0,C=!1,Dn(p.S),W!==4&&R.on&&E(),z(W)})});let U=F=>{if(typeof F=="number")return z(F);if(R.on){let re=L.S.fatto;L.premi(F),I.premi(F),L.S.fine&&E(),T(),v();return}let W=tr(u);F==="ok"?(u.ok(),f=-1):/^vol/.test(F)?u.piu(F==="volSu"?1:-1)&&(f=m+1.8):(u.dir(F),f=-1),u.S.park?P():n(Rc(W,tr(u),F),0,F),I.premi(F),T(),v()},$=F=>{K.oc||F==="ok"&&t.saltaOK()||(t.provo=!0,C=!1,Dn(p.S),U(F))},K=or(t,{azzera:()=>{C=!1,ae=!1,y=0,b=2,R.on=R.k=0,u.piove(!1),u.S.ch=null,u.S.menu=null,u.S.tel=null,u.S.fM=u.S.fT=0,u.S.terg.fP=0,u.vai(0),u.S.p=0,e.zitto(),I.invita(Tc),T(),v()},prova:()=>{en(),t.finoA=0,t.provo=!0,C=!1,E(),u.piove(!1),u.chiudi(),u.vai(0),Dn(p.S),I.invita(Tc),T(),v()},riparti:()=>{t.provo=!1,I.basta(),E(),u.vai(0),u.piove(!1),u.chiudi(),C=!0,y=0,b=1,ae=!1,Dn(p.S),T(),v()}}),ae=!1;o.forEach(F=>F.onclick=()=>$(F.dataset.cmd)),Pv(t,i,p,o.find(F=>F.dataset.cmd==="ok"),()=>K.oc||R.on?!1:(t.provo=!0,C=!1,Dn(p.S),u.piove(!1),u.ascolta(),I.premi("ok",.9),n(rt[fe()].asc),T(),v(),!0)),r.forEach((F,W)=>F.onclick=()=>{K.oc||(C=!1,Dn(p.S),E(),W!==u.S.pag&&I.premi((W-u.S.pag+6)%6>3?"cSx":"cDx"),u.vai(W),f=-1,n(rt[fe()].pag(fe()==="it"?xn.it.pag[W].toLowerCase():xn.en.pag[W])),T(),v())}),i.addEventListener("keydown",F=>{let W={ArrowLeft:"cSx",ArrowRight:"cDx",ArrowUp:"cSu",ArrowDown:"cGiu","+":"volSu","=":"volSu","-":"volGiu",Enter:"ok"," ":"ok"}[F.key];W&&(F.preventDefault(),F.stopImmediatePropagation(),$(W))},!0),ir(i,s,p.S,{tocca:()=>v(),clic:(F,W)=>{if(F<0)return;let re=p.colpito(F,W,Fi),oe=Ni(re);oe&&$(oe)}});let me=0;i.addEventListener("pointermove",F=>{F.buttons||F.pointerType==="touch"||performance.now()-me<90||(me=performance.now(),i.style.cursor=Ni(p.colpito(F.offsetX,F.offsetY,Fi))?"pointer":"")});let Q=["ok","cDx","ok","cGiu","volSu","volSu","cDx","volSu","volSu","cGiu","volGiu","cGiu","volSu","cDx","volSu","volSu","volSu","volGiu","volGiu","volGiu","cGiu","volSu","volSu","volGiu","volGiu","cDx","cGiu","cGiu","cSu","cSu","cDx","cGiu","ok","cDx",1,"ok","cGiu",1,"cGiu",5,"cGiu"];p.misura(),v=rr(i,p,(F,W)=>{m+=F;let re=W;if(K.mostra(!C),!(!p.S.visto||K.oc)){if(C&&R.on){let ee=L.S;ee.fatto||ee.scelta?(b<=F&&Nn(t)||(b-=F),b<=0&&(b=2.4,U("ok"))):b=2.4}else if(C){let ee=Q[y],pe=/^vol/.test(ee)&&y&&Q[y-1]===ee,xe=typeof ee=="number"||!/^(vol|cSu|cGiu)/.test(ee);if(b<=F&&!pe&&(xe||ae?Nn(t):er())||(b-=F),b<=0&&ae)b=9,K.vai();else if(b<=0){let Te=Q[y],k=Q[y=(y+1)%Q.length];y||(ae=!0),U(Te),b=typeof Te=="number"?Te<0?1:Te===5?9:Te===4?2.4:3:Te==="ok"?2.8:/^vol/.test(Te)&&Te===k?.42:/^c(Sx|Dx)$/.test(Te)||/^c(Sx|Dx)$/.test(k)?2:1.1}}}{let ee=R.on-R.k;Math.abs(ee)>.003&&(R.k+=Math.sign(ee)*Math.min(Math.abs(ee),F*1.6),re=!0);let pe=R.on?0:d.vel;if(Math.abs(N.vel-pe)>.3&&(N.vel+=(pe-N.vel)*Math.min(1,F*2.2),re=!0),R.on){let xe=L.S.fatto;L.passo(F)&&(re=!0),L.S.fatto&&!xe&&n(rt[fe()].fatto)}}let oe=u.S.pag;if(er()){let ee=u.S;ee.menu&&(ee.menu.t=Math.max(ee.menu.t,1.6)),ee.ozio=Math.min(ee.ozio,8),ee.terg.torna>0&&(ee.terg.torna=Math.max(ee.terg.torna,1.6))}u.passo(F)&&(re=!0),u.S.nuovo&&(u.S.nuovo="",n(rt[fe()].chiamo("Marco"))),(w()!==_||u.S.pag!==oe)&&T();let ve=f>m?1:0;if(Math.abs(ve-N.volk)>.004?(N.volk+=(ve-N.volk)*Math.min(1,F*9),re=!0):N.volk=ve,I.passo(F)&&(re=!0),!re)return!1;N.pag=u.S.p,N.tel=l.clientWidth>0;let V=i.clientWidth/i.clientHeight;return p.disegna({cam:[...ka(i),900],ruota:R.k>.5?L.S.sterzo:0,luce:I.luce,moto:I.moto,cabina:u.S.luce,w:2}),l.clientWidth&&(R.k>.5?oc(h,L.S,fe()):La(h,N,fe(),p.tela),o.forEach(ee=>{let pe=ee.dataset.cmd,xe=Math.max(I.luce[pe]||0,I.luce[/^vol/.test(pe)?"volume":"comandi"]||0);ee.style.setProperty("--l",xe.toFixed(2))})),!0}),T(),t.volante={S:p.S,cr:u,fai:$,ferma:()=>{C=!1}}},Nv=async t=>{t.innerHTML=`<h3></h3><p class="as3-p"></p>${sr}<canvas class="as3-l" width="2036" height="992" aria-hidden="true"></canvas><div class="as3-b"><div class="as3-v">${[0,1,2,3,4,5].map(()=>'<button type="button"></button>').join("")}</div><div class="as3-k">${[["cSx","\u2190"],["cSu","\u2191"],["cGiu","\u2193"],["cDx","\u2192"],["ok","OK"]].map(([T,N])=>`<button type="button" data-cmd="${T}">${N}</button>`).join("")}</div></div><p class="as3-d" aria-live="polite"></p>`;let e=t.querySelector("canvas"),n=t.querySelectorAll(".as3-z button:not(.as3-vo)"),i=[...t.querySelectorAll(".as3-v button")],s=[...t.querySelectorAll(".as3-k button")],r=t.querySelector(".as3-l"),a=r.getContext("2d"),o=t.querySelector(".as3-d"),l=Fa(),h=Pr(),c=ar(t),u=null,d="",p=()=>{},g=!St,v=0,m=!1,f=Va(),C=[0,0,0,0],b=[[0,0,0,0],[2.5,0,0,9],[-2,14,0,-7]],y=()=>l.S.f<2?l.S.f:l.S.f===3?5:l.S.uscita?l.S.ent?3:(l.S.scelta||l.S.marcia)==="D"?4:3:2,I=()=>{let T=Ye[fe()].avvio.d[y()];T!==d&&(d=T,ht(o,T)),i.forEach((N,P)=>N.setAttribute("aria-pressed",P===y()))};if(kt(t,()=>{let T=Ye[fe()],N=T.avvio;ht(t.querySelector("h3"),N.h),ht(t.querySelector(".as3-p"),N.p),e.setAttribute("aria-label",N.al),i.forEach((P,E)=>P.textContent=N.v[E]),c.T(),s.forEach((P,E)=>P.setAttribute("aria-label",N.t[E])),n[0].setAttribute("aria-label",T.piu),n[1].setAttribute("aria-label",T.meno),d="",I(),u&&u.scrivi("logo/brand"),p()}),await nr(e),!e.isConnected)return;await hs();let L=Ui(2).schermo,R={...L,guasto:1,cr:h.S,marcia:"D",vel:16,limite:50};try{u=await ss(e,{base:bn+"volante/",scuro:!1,schermo:T=>l.S.f===3?Li(T,R,fe()):Oa(T,l.S,fe())})}catch(T){console.error(T),t.classList.add("ko"),o.textContent=Ye[fe()].no;return}u.scrivi("logo/brand");let w=or(t,{azzera:()=>{g=!1,m=!0,h.vai(0),l.ricomincia(),l.S.t=1.6,R.vel=16,v=0,c.zitto(),I(),p()},riparti:()=>{m=!1,g=!0,v=0,h.vai(0),l.ricomincia(),Dn(u.S),I(),p()}}),_=T=>{let N=rt[fe()],P=l.S,E=P.f,z=P.uscita,U=P.scelta,$=P.riga,K=P.modo,ae=P.pos;if(E===3){let me=tr(h);T==="ok"?h.ok():/^vol/.test(T)||h.dir(T),h.S.park?(h.S.park=!1,h.S.pag=0,l.entra(),c.di(N.park)):c.di(Rc(me,tr(h),T))}else{l.premi(T);let me=l.S;me.fine?l.ricomincia():me.av==="muro"?c.di(N.muro):me.f===1&&E===0?c.di(N.pref):me.f===1?me.modo!==K?c.di(N.modo(Ku()[me.modo])):me.pos!==ae?c.di(N.pos(me.pos+1)):me.riga!==$&&c.di(N.rig[me.riga]):me.f===2&&E===1?c.di(N.usc):me.scelta&&me.scelta!==U?c.di(N.sce[me.scelta]):T==="ok"&&U&&c.di(N.va[U])}h.S.modo=l.S.modo,f.premi(T),I(),p()},x=T=>{w.oc||(g=m=!1,Dn(u.S),_(T))};s.forEach(T=>T.onclick=()=>x(T.dataset.cmd)),i.forEach((T,N)=>T.onclick=()=>{if(w.oc)return;g=m=!1,Dn(u.S),h.vai(0),l.vai(N);let P=rt[fe()];c.di(["",P.pref,P.usc,P.sce.R,P.sce.D,P.via2][N]),I(),p()}),e.addEventListener("keydown",T=>{let N={ArrowLeft:"cSx",ArrowRight:"cDx",ArrowUp:"cSu",ArrowDown:"cGiu",Enter:"ok"," ":"ok"}[T.key];N&&(T.preventDefault(),T.stopImmediatePropagation(),x(N))},!0),ir(e,n,u.S,{tocca:()=>p(),clic:(T,N)=>{if(T<0)return;let P=Ni(u.colpito(T,N,Fi));P&&!/^vol/.test(P)&&x(P)}});let M=0;e.addEventListener("pointermove",T=>{T.buttons||T.pointerType==="touch"||performance.now()-M<90||(M=performance.now(),e.style.cursor=Ni(u.colpito(T.offsetX,T.offsetY,Fi))?"pointer":"")});let O=T=>{let N=l.S;Nn(t)||(v+=T);let P=(E,z)=>{v>z&&(v=0,_(E))};N.f<2?v=0:N.f===2&&!N.uscita?N.scelta==="R"?P("ok",2):P("cGiu",2):N.f===2?N.moto||N.v>0?v=0:N.scelta?P("ok",1.9):N.r<.1?P("cGiu",1.8):P("cSu",1.6):v>2.5&&(v=0,w.vai())};u.misura(),p=rr(e,u,(T,N)=>{let P=N,E=y(),z=l.S.f===0&&l.S.t<Ln[1],U=u.S.visto&&!m&&!w.oc,$=l.S.f,K=l.S.moto,ae=l.S.marcia;w.mostra(!g),g&&U&&(O(T),P=P||l.S.f===0);{let Q=b[l.S.pos];C.forEach((F,W)=>{let re=Q[W]-F;Math.abs(re)>.01&&(C[W]+=re*Math.min(1,T*5),P=!0)})}if(U&&!(g&&Nn(t)&&(l.S.f===1&&l.S.t1>6.5||l.S.f===0&&l.S.t>Ln[3]-.4))&&l.passo(T)&&(P=!0),U){let Q=rt[fe()],F=l.S;$===0&&F.f===1?c.di(Q.pref):$===1&&F.f===2?c.di(Q.usc):$===2&&F.f===3?c.di(Q.via2):$===2&&K&&!F.moto&&!F.scelta&&c.di(F.fatto?Q.fatto:ae==="R"?Q.ferm:"")}if(z&&l.S.f===0&&l.S.t>=Ln[1]&&c.di(rt[fe()].gua),l.S.f===3?(R.vel<48&&(R.vel=Math.min(48,R.vel+T*9),R.s+=T*14,P=!0),h.passo(T)&&(P=!0),R.pag=h.S.p):R.vel=16,y()!==E&&I(),f.passo(T)&&(P=!0),!P)return!1;let me=e.clientWidth/e.clientHeight;return u.disegna({cam:ka(e).map((Q,F)=>F===4?Q+C[3]*1.5:Q).concat(900),assetto:C,ruota:l.S.sterzo,luce:f.luce,moto:f.moto,w:2}),r.clientWidth&&a.drawImage(u.tela,0,0),!0}),I(),t.volante={S:u.S,m:l,fai:x,ferma:()=>{g=!1},rif:()=>p()}},Fv=async t=>{t.innerHTML=`<h3></h3><p class="as3-p"></p><canvas class="as3-l as3-l2" width="1320" height="780" aria-hidden="true"></canvas>${sr}<div class="as3-b"><div class="as3-v">${[0,1,2].map(()=>'<button type="button"></button>').join("")}</div></div><p class="as3-d" aria-live="polite"></p><div class="as3-vi"></div>`;let e="",n=t.querySelector(".as3-vi"),i=()=>{e!==fe()&&(e=fe(),n.innerHTML=gc(e,9))},s=t.querySelector("canvas:not(.as3-l)"),r=t.querySelectorAll(".as3-z button:not(.as3-vo)"),a=[...t.querySelectorAll(".as3-v button")],o=t.querySelector(".as3-l"),l=o.getContext("2d"),h=t.querySelector(".as3-d"),c={che:"film",t:0,sta:0,mal:0,passo:0,val:[20.5,0,2,1],aud:1,premuto:-1},u=0,d=[0,0],p=0,g=0,v=[3,4,7],m=null,f=3,C="",b=()=>{},y=0,I=!St,L=null,R=!1,w=1,_=ar(t),x={...Ui(15).schermo,guasto:1,cr:Pr().S,sta:0,mal:0,conta:0,accosta:0},M=()=>{let E=Ye[fe()].passeggero.d[f];E!==C&&(C=E,ht(h,E)),a.forEach((z,U)=>z.setAttribute("aria-pressed",v[U]===f))},O=(E,z)=>{let U=c.val;U[E]=E?Math.max(0,Math.min(5,U[E]+z)):Math.max(16,Math.min(28,U[0]+z*.5)),c.premuto=E*2+(z>0?1:0),p=.28},T=E=>{f=E,y=0,g=0,c.passo=0,E===2?c.che="posto":E===7?c.che="audio":E===4?c.che="musica":(c.che==="posto"||c.che==="audio"||E===3)&&(c.che="film"),Object.assign(x,{conta:0,accosta:0,eme:!1,fs:!1,fd:!1,vel:130}),M(),b()};if(kt(t,()=>{let E=Ye[fe()],z=E.passeggero;ht(t.querySelector("h3"),z.h),ht(t.querySelector(".as3-p"),z.p),s.setAttribute("aria-label",z.al),i(),_.T(),a.forEach((U,$)=>U.textContent=z.v[v[$]]),r[0].setAttribute("aria-label",E.piu),r[1].setAttribute("aria-label",E.meno),C="",M(),m&&m.scrivi("logo/brand"),b()}),await nr(s),!s.isConnected)return;await hs();try{m=await ss(s,{base:bn+"volante/",scuro:!1,schermo:E=>Li(E,x,fe()),secondo:E=>Vu(E,c,fe())})}catch(E){console.error(E),t.classList.add("ko"),h.textContent=Ye[fe()].no;return}m.scrivi("logo/brand");let N=m.S,P=or(t,{azzera:()=>{I=!1,R=!0,L=null,u=0,x.sta=x.mal=c.sta=c.mal=0,T(v[0]),_.zitto()},riparti:()=>{R=!1,I=!0,L=null,T(v[0])},ferma:()=>{I=!I}});a.forEach((E,z)=>E.onclick=()=>{P.oc||(I=R=!1,N.az=N.el=N.x=N.y=0,N.z=1,T(v[z]))}),ir(s,r,N,{tocca:()=>{I=!1,b()},clic:(E,z)=>{if(P.oc||(I=R=!1,E<0))return;let U=m.colpito(E,z,new Set(["passaS","comandi"]));if(U.g&&Dn(N),f===6&&(Ni(U)==="ok"||U.g==="passaS")&&c.passo<2)return T(1);if(U.g==="passaS"&&U.uv&&f!==5){let $=ku(U.uv.x,U.uv.y);$.tab?(c.che=$.tab,(f===1||f===2||f===7)&&(f=$.tab==="posto"?2:$.tab==="audio"?7:1),M()):c.che==="audio"?$.carta>=0&&(c.aud=$.carta):$.d&&(O($.riga,$.d),$.riga||_.di(rt[fe()].gradi(c.val[0]))),b()}}}),m.misura(),b=rr(s,m,(E,z)=>{P.mostra(!I,!R);let U=y;R||!N.visto?y=0:y+=E,c.t+=E,x.tb=c.t;{let Te=rt[fe()],k=(Qe,Ne)=>f===Qe&&U<Ne&&y>=Ne;k(5,.9)&&_.di(Te.sta),k(6,.9)&&_.di(Te.mal),k(6,5)&&_.di(Te.acc)}if(I&&!P.oc&&y>[5.5,6,8,8.5,9,6.5,13,9][f]&&!Nn(t)){let Te=v.indexOf(f)+1;Te<v.length?T(v[Te]):P.vai()}if(I&&f===7&&(c.aud=y<2.4?0:y<5?1:2),f===7&&(c.aud!==w||U<.3&&y>=.3)&&(w=c.aud,R||_.di(rt[fe()].aud[c.aud])),p>0&&(p-=E)<=0&&(c.premuto=-1),I&&f===2){let Te=[[1.4,0,1],[1.9,0,1],[3,1,1],[3.4,1,1],[3.8,1,1],[5,2,1],[5.5,2,1],[7,1,-1],[7.2,1,-1],[7.4,1,-1]];for(;g<Te.length&&y>Te[g][0];)O(Te[g][1],Te[g][2]),g++}let $=(Te,k,Qe)=>Te[k]+=(Qe-Te[k])*Math.min(1,E*6),K=f===5&&y>.8?1:0,ae=f===6&&y>.8?1:0;if($(x,"sta",K),$(x,"mal",ae),$(c,"sta",f===5&&y>1.8?1:0),$(c,"mal",f===6&&y>1.8?1:0),f===6){x.conta=Dr((y-1)/4);let Te=y>5;x.accosta=Te?1:0,c.passo=y>8.4?2:Te?1:0,Te&&(x.vel=130*(1-cn((y-5)/6)),x.eme=!0,x.fs=x.fd=y%.7<.38)}let me=s.clientWidth/s.clientHeight,Q=me<1,F=f===0?Q?[-12,26,290,-150,360,860,1150]:[-13,24,250,-150,352,860,1150]:f===2||f===7?Q?[3,16,560,-98,408,300,900]:[3,16,560,-98,398,330,900]:f===3?y<3.4?Q?[-30,20,310,-180,345,1120,1500]:[-28,20,320,-190,345,1300,1500]:Q?[-12,40,400,-400,300,1130,1500]:[-12,40,380,-380,300,1330,1500]:f===4?y<3.2?[-14,46,420,-1e3,250,2400,2400]:Q?[-10,46,520,-1400,240,1150,1900]:[-12,46,480,-1400,235,1560,1900]:Q?[9,20,290,-140,372,860,1300]:[10,20,300,-130,366,840,1300];L||(L=[...F]),L=L.map((Te,k)=>Te+(F[k]-Te)*Math.min(1,E*2.4));let W=f===3?y<.8?0:y<2.9?1:2:f===4?4:0,re=Math.sign(W-u)*Math.min(Math.abs(W-u),E*(Math.max(W,u)>1.01?.95:.75));u+=re;let oe=[[560,-97.8,409.7,0,0],[560,-222,455,0,0],[700,-520,300,-26,-4],[400,-1010,660,-20,6],[640,-1545,225,-28,-3]],ve=Math.min(3,Math.floor(u)),V=u-ve,ee=Te=>oe[Math.max(0,Math.min(4,Te))],pe=ve<1?cn(V):V,xe=oe[0].map((Te,k)=>{if(ve<1)return oe[0][k]+(oe[1][k]-oe[0][k])*pe;let Qe=ve===1?oe[1][k]:ee(ve-1)[k],Ne=oe[ve][k],Be=oe[ve+1][k],Pe=ee(ve+2)[k];return .5*(2*Ne+(Be-Qe)*pe+(2*Qe-5*Ne+4*Be-Pe)*pe*pe+(3*Ne-Qe-3*Be+Pe)*pe*pe*pe)});return d[1]+=(c.val[1]/5-d[1])*Math.min(1,E*6),x.cr.clima.v[1]=c.val[0],m.disegna({cam:L,w:2,luce:{sensoreS:Math.max(K,ae)*(.55+.45*Math.cos(y*5)),sensoreD:Math.max(K,ae)*(.55+.45*Math.cos(y*5))},cabina:[d[1]*.25,d[1]],passeggero:{p:xe.slice(0,3),alza:xe[3],giro:xe[4],libero:Math.min(1,u)}}),o.style.display=f===0?"none":"",o.clientWidth&&l.drawImage(m.tela2,0,0),!0}),M(),t.volante={S:N,corri:(E,z)=>{I=!0,R=!1,T(E),y=z},vai:(E,z=0)=>{I=!1,R=!1,T(E),y=z}}},Ov=async t=>{t.innerHTML=`<h3></h3><p class="as3-p"></p>${sr.replace("</canvas>",'</canvas><svg class="as3-gu" aria-hidden="true"></svg>')}<div class="as3-b"><div class="as3-v">${[0,1,2,3].map(()=>'<button type="button"></button>').join("")}</div><div class="as3-k as3-re" hidden><button type="button">\u2212</button><button type="button">+</button></div></div><p class="as3-d" aria-live="polite"></p>`;let e=t.querySelector("canvas"),n=t.querySelectorAll(".as3-z button:not(.as3-vo)"),i=[...t.querySelectorAll(".as3-v button")],s=[...t.querySelectorAll(".as3-k button")],r=t.querySelector(".as3-d"),a=null,o=0,l=0,h=!St,c="",u=()=>{},d=null,p=0,g=[0,0,0,0],v=[0,0,0,0],m=ar(t),f=()=>{let P=Ye[fe()].regola.d[o];P!==c&&(c=P,ht(r,P)),i.forEach((E,z)=>E.setAttribute("aria-pressed",z===o))};if(kt(t,()=>{let P=Ye[fe()],E=P.regola;ht(t.querySelector("h3"),E.h),ht(t.querySelector(".as3-p"),E.p),m.T(),e.setAttribute("aria-label",E.al),i.forEach((z,U)=>{z.textContent=E.v[U],z.hidden=U===2}),s.forEach((z,U)=>z.setAttribute("aria-label",E.t[U])),n[0].setAttribute("aria-label",P.piu),n[1].setAttribute("aria-label",P.meno),c="",f(),u()}),await nr(e),!e.isConnected)return;await hs();let C={...Ui(11.5).schermo,vel:0,limite:50,ora:"9:12",guasto:1,volk:0,s:ln-3400};try{a=await ss(e,{base:bn+"volante/",schermo:P=>Li(P,C,fe())})}catch(P){console.error(P),t.classList.add("ko"),r.textContent=Ye[fe()].no;return}a.scrivi("logo/brand");let b=a.S,y=P=>{o=P,l=0,f(),u()},I=or(t,{azzera:()=>{h=!1,d=null,v.fill(0),g.fill(0),p=0,y(0)},riparti:()=>{h=!0,d=null,v.fill(0),y(0)},ferma:()=>{h=!h,u()}});i.forEach((P,E)=>P.onclick=()=>{I.oc||(b.az=b.el=b.x=b.y=0,b.z=1,h=!St,v.fill(0),y(E))}),s.forEach((P,E)=>P.onclick=()=>{h=!1,v[o]=Math.max(-1,Math.min(1,v[o]+(E?.25:-.25))),u()}),ir(e,n,b,{tocca:()=>u(),clic:()=>{h=!h,u()}});let L=[[90,4,0,-190,300,760],[90,4,0,-190,300,760],[0,82,0,-120,320,860],[90,4,0,-190,300,760]],R=t.querySelector(".as3-gu"),w=Math.PI/180,_=[0,.4,200],x=(P,E,z,U,$)=>{let[K,ae,me]=P.map((V,ee)=>V-_[ee]),Q=-E*w,F=U*w,W=ae*Math.cos(Q)-me*Math.sin(Q),re=ae*Math.sin(Q)+me*Math.cos(Q),oe=K*Math.cos(F)-W*Math.sin(F),ve=K*Math.sin(F)+W*Math.cos(F);return[oe+_[0],ve+_[1]-.9397*z,re+_[2]+.342*z+$]},M=(P,E)=>[P===3?E*6:0,P===1?E*38:0,P===2?E*6:0,P===0?E*34:0],O=[0,-14,206],T=[0,-430,357.5],N=()=>{let P=e.clientWidth,E=e.clientHeight,z=V=>{let ee=a.punto(...V);return[+(ee[0]*P).toFixed(1),+(ee[1]*E).toFixed(1)]},U=(V,ee)=>`<path class="${ee}" d="M${V.map(pe=>z(pe).join(" ")).join("L")}"/>`,$=o<2?1:2.2,K=(V,ee)=>U([x(O,...M(o,V)),x(T,...M(o,V))],ee),ae=Array.from({length:25},(V,ee)=>x(T,...M(o,(ee/12-1)*$)).map((pe,xe)=>pe+(o===1?[0,0,-250][xe]:o===0?[0,-14,0][xe]:0))),me=ae.map(z),Q=(V,ee)=>{let pe=Math.atan2(V[1]-ee[1],V[0]-ee[0]),xe=13,Te=k=>`${(V[0]-xe*Math.cos(pe+k)).toFixed(1)} ${(V[1]-xe*Math.sin(pe+k)).toFixed(1)}`;return`<path class="p" d="M${Te(.42)}L${V[0]} ${V[1]}L${Te(-.42)}"/>`},F=x(T,...M(o,g[o]*$)).map((V,ee)=>V+(o===1?[0,0,-250][ee]:o===0?[0,-14,0][ee]:0)),[W,re]=z(F),[oe,ve]=z(_);R.setAttribute("viewBox",`0 0 ${P} ${E}`),R.innerHTML=K(-$,"e")+K($,"e")+K(g[o]*$,"a")+(o>1?`<circle class="c" cx="${oe}" cy="${ve}" r="6"/>`:"")+`<path class="v" d="M${me.map(V=>V.join(" ")).join("L")}"/>`+Q(me[24],me[22])+Q(me[0],me[2])+`<circle class="m" cx="${W}" cy="${re}" r="8"/>`};a.misura(),u=rr(e,a,(P,E)=>{let z=E;I.mostra(!h,l>0),h&&b.visto&&!I.oc&&(l+=P,v.fill(0),v[o]=l<.9||l>5.3?0:Math.sin((l-.9)/4.4*2*Math.PI),l>6.1&&!Nn(t)&&(o<3?y(o===1?3:o+1):I.vai()),z=!0);let U=0;g.forEach((ae,me)=>{let Q=v[me]-ae;Math.abs(Q)>.002&&(g[me]+=Q*Math.min(1,P*7),U=Math.max(U,Math.abs(Q)),z=!0)});let $=h&&l>.7&&l<5.5||U>.02?1:0;Math.abs($-p)>.004&&(p+=($-p)*Math.min(1,P*7),z=!0);let K=L[o];return d||(d=[...K]),d=d.map((ae,me)=>{let Q=K[me]-ae;return Math.abs(Q)>.05&&(z=!0),ae+Q*Math.min(1,P*3)}),z?(a.disegna({cam:[...d,3e3],w:2,assetto:[g[3]*6,g[1]*38,g[2]*6,g[0]*34]}),N(),!0):!1}),f(),t.volante={S:b,vai:(P,E=0)=>{h=!0,y(P),l=E},posa:(P,E)=>{h=!1,o=P,v.fill(0),v[P]=E,f(),u()}}},Mc=[[6,6,2024,606],[828,686,380,290],[1262,632,420,236],[446,682,360,92],[446,770,116,92]],zv=[[5,5,Ke-10,640],[350,660,374,206],[738,660,331,206],[6,660,330,88],[6,760,120,104]],Bv=async t=>{t.classList.add("as3-o"),t.innerHTML=`<h3></h3><p class="as3-p"></p><div class="as3-o1"><canvas width="${2036}" height="${992}" role="img"></canvas><div class="as3-o2"><h4></h4><p></p></div></div><div class="as3-az"><button type="button" class="as3-ri"></button><div class="as3-z"><button type="button" class="as3-vo"></button></div></div><div class="as3-b"><div class="as3-v">${Mc.map(()=>'<button type="button"></button>').join("")}</div></div>`;let e=t.querySelector("canvas"),n=e.getContext("2d"),i=[...t.querySelectorAll(".as3-v button")],s=t.querySelector(".as3-ri"),r=document.createElement("canvas");r.width=2036,r.height=992;let a=0,o=-1,l=1,h=!St,c=0,u=!1,d=0,p=!1,g=!1,v=null,m=t.querySelector(".as3-vo");m.onclick=()=>{tn=!tn,Ec=!0,tn&&Cc(),Ba.forEach(R=>R()),tn?C():en()},Ba.add(()=>Sc(m));let f=()=>{let R=h?"ferma":g?"rivedi":"vai";s.innerHTML=ed(R),s.title=Ye[fe()][R],s.setAttribute("aria-label",Ye[fe()][R]),Sc(m)},C=()=>{if(t.vedo){let R=Ye[fe()].ordine.v[a];Ks(t,[R[0]+".",R[1]])}},b=()=>{let R=Ye[fe()].ordine;t.querySelector(".as3-o2 h4").textContent=R.v[a][0],ht(t.querySelector(".as3-o2 p"),R.v[a][1]),i.forEach((w,_)=>w.setAttribute("aria-pressed",_===a)),e.setAttribute("aria-label",R.v[a][0]),f()},y=()=>{let R=e.clientWidth<600,[w,_]=R?[Ke,pi]:[2036,992];(e.width!==w||e.height!==_)&&(e.width=w,e.height=_);let x={...Ui(11).schermo,guasto:1,volk:0,tel:R};Li(r.getContext("2d"),x,fe());let M=r;R&&(M=y.t||(y.t=document.createElement("canvas")),M.width=Ke,M.height=pi,La(M.getContext("2d"),x,fe(),r));let O=R?zv:Mc,T=O[a],N=O[o<0?a:o],P=cn(l),E=T.map((z,U)=>N[U]+(z-N[U])*P);n.globalAlpha=1,n.drawImage(M,0,0),n.fillStyle="rgba(5,6,7,.72)",n.fillRect(0,0,w,_),n.drawImage(M,...E,...E),n.strokeStyle="#fe0",n.lineWidth=R?8:9,n.strokeRect(...E)},I=R=>{R!==a&&(o=a,a=R,l=St?1:0),c=0,b(),C()};kt(t,()=>{let R=Ye[fe()].ordine;ht(t.querySelector("h3"),R.h),ht(t.querySelector(".as3-p"),R.p),i.forEach((w,_)=>w.textContent=R.v[_][0]),b(),p&&y()}),i.forEach((R,w)=>R.onclick=()=>{en(),h=!1,g=!0,I(w)}),s.onclick=()=>{g?(g=!1,h=!0,I(0)):(h=!h,f())},await hs(),p=!0,y(),new ResizeObserver(y).observe(e),new IntersectionObserver(R=>{let w=R[R.length-1];u=w.isIntersecting;let _=w.intersectionRatio>.6;if(_&&!t.vedo)t.vedo=!0,C();else if(!_&&t.vedo){t.vedo=!1;let x=Ge.ora||Ge.coda[0];x&&x.s===t&&en()}},{threshold:[0,.3,.6,.9]}).observe(e);let L=R=>{if(!e.isConnected)return;requestAnimationFrame(L);let w=Math.min(.05,(R-d)/1e3);d=R,u&&(l<1&&(l=Math.min(1,l+w*1.8),y()),h&&t.vedo&&(c+=w,c>4.6&&!er()&&(a<Mc.length-1?I(a+1):(h=!1,g=!0,f()))))};requestAnimationFrame(L),t.volante={vai:I}},Ha=(t,e)=>{new IntersectionObserver(n=>{let i=n[n.length-1].isIntersecting,s=t.vedo;if(t.vedo=i,i&&!s)Ks(t,e());else if(s&&!i){let r=Ge.ora||Ge.coda[0];r&&r.s===t&&en()}},{rootMargin:"-30% 0px -30% 0px"}).observe(t)},kv=t=>{t.classList.add("as3-cap"),t.innerHTML="<h2></h2><p></p>",kt(t,()=>{let e=Ye[fe()].capitoli[t.dataset.parte];ht(t.firstChild,e[0]),ht(t.lastChild,e[1])}),Ha(t,()=>[t.firstChild.textContent+".",t.lastChild.textContent])},Vv=t=>{t.classList.add("as3-g"),t.innerHTML=`<h3></h3><p class="as3-p"></p><p class="as3-q2"></p><div class="as3-oc"></div><p class="as3-q2 cv"></p><p class="as3-p cw"></p><div class="as3-f"><img src="${bn}volante/fronte.png" alt="" loading="lazy"><svg viewBox="0 0 1600 760" aria-hidden="true"><path class="s" d="M500 26H1100M560 60L452 118M1040 60L1148 118M800 40V66M800 82V116"/><rect class="t" x="1122" y="150" width="276" height="190" rx="16"/><rect class="t" x="1122" y="486" width="276" height="190" rx="16"/><path class="k" d="M800 62C930 66 1030 130 1106 226"/><path class="k" d="M1103 190L1106 226L1072 215"/><path class="k" d="M800 62C1060 80 1096 300 1108 552"/><path class="k" d="M1127 521L1108 552L1086 523"/><path class="g" d="M800 62V196"/><path class="g" d="M776 172L800 198L824 172"/><circle cx="800" cy="60" r="11"/></svg><span class="a"></span><span class="b"></span><span class="c"></span></div><div class="as3-me"></div>`,kt(t,()=>{let e=Ye[fe()].sguardo;ht(t.querySelector("h3"),e.h),ht(t.querySelector(".as3-p"),e.p),t.querySelector(".as3-q2").textContent=e.q,t.querySelector(".cv").textContent=e.cv,t.querySelector(".cw").textContent=e.cw,["a","b","c"].forEach(n=>t.querySelector("span."+n).textContent=e[n]),t.querySelector(".as3-oc").innerHTML=e.r.map((n,i)=>`<div><b>${n}</b><div class="as3-st">${e.s[i].map((s,r)=>`<i class="${i?"g":"n"}" style="flex:${i?1:[3,4,2,3][r]}">${s}</i>`).join("")}<i class="g" style="flex:${i?11:0}"></i></div></div>`).join("")+`<small>${e.g}</small>`,t.querySelector(".as3-me").innerHTML=`<h4>${e.k}</h4><p>${e.kp}</p>`+[["306 m",306/1372],[fe()==="it"?"1.372 m":"1,372 m",1]].map(([n,i],s)=>`<div class="as3-ba"><span>${e.x[s]}</span><div><i style="width:${(i*100).toFixed(1)}%" class="${s?"n":"g"}"></i><b>${n}</b></div></div>`).join("")+`<small><a href="https://www.vibilagare.se/english/physical-buttons-outperform-touchscreens-new-cars-test-finds" target="_blank" rel="noopener">${e.f}</a></small>`})},Hv=(t,e)=>{let[n,i,,s]=Gu.S;return[n[0]+(i[0]-n[0])*t/2036,n[1]+(s[1]-n[1])*e/992]},Yu=[[["cam",50,3.61],["nav",24,15],["pan",76,15],["aut",36,31.5],["vel",47.6,31.5],["arr",64,31.5]],[["claS",26.2,23.2],["abb",18.4,28.6],["eme",54.6,39.6],["sen",15.4,46],["vol",19.3,54.3],["sce",80.4,54.3],["fre",25.5,64.8],["air",50,66]]],Gv=t=>{t.classList.add("as3-pa"),kt(t,()=>{let e=Ye[fe()].parti,n=(l,h)=>Hv(l,h).map(c=>c.toFixed(2)),i=(l,h,c,u)=>`M${n(l,h)}L${n(c,u)}`,s=[[0,612,2036,612],[770,612,770,992],[1262,612,1262,992],[1262,0,1262,612]],r=Yu.flat(),a=l=>r.findIndex(h=>h[0]===l)+1,o=l=>e.z[l]?[].concat(e.z[l]):e.v[l];t.innerHTML=`<h3>${e.h}</h3><p class="as3-p">${bc(e.p)}</p><div class="as3-nu"><figure><img src="${bn}volante/parti.png" width="2304" height="2112" alt="${e.h}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${s.slice(0,3).map(l=>i(...l)).join("")}"/><path class="tr" d="${i(...s[3])}"/></svg>${r.map(([l,h,c])=>`<i style="left:${h}%;top:${c}%">${a(l)}</i>`).join("")}</figure>${Yu.map((l,h)=>`<section><h4>${e.g[h]}</h4><ol>${l.map(([c])=>{let[u,d]=o(c);return`<li><i>${a(c)}</i><b>${u}</b>${d?`<span>${bc(d)}</span>`:""}</li>`}).join("")}</ol></section>`).join("")}</div>`}),Ha(t.querySelector("figure")||t,()=>{let e=Ye[fe()].parti;return[e.h+".",e.p]})},Ir='<rect class="r" x="92" y="10" width="116" height="220" rx="16"/>',za=(t,e,n)=>`<path class="k" transform="translate(${t} ${e}) rotate(${n})" d="M0 34V-34M-12 -20L0 -34L12 -20"/>`,Lr=(t,e)=>{let n=i=>`<path class="${t.includes(i)?"y1":"y0"}" transform="rotate(${i} 150 120)" d="M84.2 54.2A93 93 0 0 1 215.8 54.2L178 92A40 40 0 0 0 122 92Z"/><path class="k" transform="rotate(${i} 150 120)" d="M138 60L150 48L162 60"/>`;return e?'<path class="y1" d="M57 116A93 93 0 0 1 243 116Z"/><path class="y1" d="M57 124A93 93 0 0 0 243 124Z"/><path class="k" d="M150 56V92M132 74H168M132 166H168"/>':[0,90,180,270].map(n).join("")+`<circle class="${t.includes("ok")?"y1":"y0"}" cx="150" cy="120" r="37"/><text x="150" y="129">OK</text>`},Zu=[[Ir+za(150,76,0)+za(150,164,180),Lr([0,180])],[Ir+za(118,120,-90)+za(182,120,90),Lr([90,270])],[Ir+'<circle class="y1" cx="150" cy="120" r="15"/><circle class="k0" cx="150" cy="120" r="30"/>',Lr(["ok"])],[Ir+'<rect class="y1" x="137" y="72" width="26" height="56" rx="13"/><path class="k" d="M124 108A26 26 0 0 0 176 108M150 134V152M134 152H166"/>',Lr(["ok"])+'<circle class="k0" cx="150" cy="120" r="48"/><circle class="k0" cx="150" cy="120" r="60"/>'],[Ir+'<path class="y1" d="M80 62H92V96H80ZM80 104H92V138H80Z"/><path class="k" d="M128 78H164M146 60V96M128 126H164"/>',Lr([],1)]],Wv=t=>{t.innerHTML='<h3></h3><p class="as3-p"></p><div class="as3-ge"></div>',kt(t,()=>{let e=Ye[fe()].gesti;ht(t.querySelector("h3"),e.h),ht(t.querySelector(".as3-p"),e.p),t.querySelector(".as3-ge").innerHTML=e.v.map(([n,i],s)=>`<div><figure><svg viewBox="50 0 200 240" aria-hidden="true">${Zu[s][0]}</svg><figcaption><small>${e.a[0]}</small>${n}</figcaption></figure><figure><svg viewBox="50 0 200 240" aria-hidden="true">${Zu[s][1]}</svg><figcaption><small>${e.a[1]}</small>${i}</figcaption></figure></div>`).join("")}),Ha(t,()=>[t.querySelector("h3").textContent+".",t.querySelector(".as3-p").textContent])},Xv="https://commons.wikimedia.org/wiki/File:Tesla_Autopilot_engaged_on_I-80_near_Lake_Tahoe.jpg",$v="https://creativecommons.org/licenses/by-sa/4.0/deed.it",qv=[[15,34],[35.3,40.5],[80,38]],Yv=t=>kt(t,()=>{let e=Ye[fe()].due,n=(a,o,[l,h],c="")=>`<figure><img src="${bn}volante/${a}.jpg" width="2400" height="${o}" alt="${l}. ${h}" loading="lazy"><figcaption><b>${l}</b>${h}${c&&`<small>${e.f}: ${c}</small>`}</figcaption></figure>`,i='<a href="https://www.ferrari.com/en-EN/auto/ferrari-luce-design" target="_blank" rel="noopener">Ferrari</a>';t.innerHTML=`<div class="as3-du">${n("tesla",1350,e.v[0],`Natecation, <a href="${Xv}" target="_blank" rel="noopener">Wikimedia Commons</a>, <a href="${$v}" target="_blank" rel="noopener">CC BY-SA 4.0</a>`)}${n("davanti",1350,e.v[1])}</div><h3>${e.h}</h3><p class="as3-p">${e.p}</p><div class="as3-du">${n("luce-1",1698,e.l[0],i)}${n("fronte-foto",1698,e.l[1])}${n("luce-2",1698,e.l[2],i)}${n("lato-foto",1698,e.l[3])}${n("luce-3",1698,e.l[4],i)}${n("schema",1698,e.l[5])}</div>`;let s=t.querySelector("img[src*=schema]").parentNode,r=document.createElement("div");r.className="as3-sm",s.prepend(r),r.append(s.querySelector("img")),r.insertAdjacentHTML("beforeend",qv.map(([a,o],l)=>`<span style="left:${a}%"><b>${e.n[l*2]}</b>${e.n[l*2+1]}</span><i style="left:${a}%;height:${o-19}%"></i>`).join(""))}),Zv=t=>{t.innerHTML='<h3></h3><p class="as3-p"></p><div class="as3-vi"></div>',kt(t,()=>{let e=Ye[fe()].confronto;ht(t.querySelector("h3"),e.h),ht(t.querySelector(".as3-p"),e.p),t.querySelector(".as3-vi").innerHTML=`<div class="as3-vg as3-cf">${e.v.map(([n,i],s)=>`<figure><div><svg viewBox="0 0 320 240" aria-hidden="true">${Du[s]}</svg></div><figcaption><b>${n}</b>${i}</figcaption></figure>`).join("")}</div>`})},Jv=t=>{t.innerHTML='<h3></h3><div class="as3-so"></div>',kt(t,()=>{let e=Ye[fe()].storia;ht(t.querySelector("h3"),e.h),t.querySelector(".as3-so").innerHTML=e.p.map(n=>`<p>${n}</p>`).join("")})},Kv=t=>{t.classList.add("as3-m"),t.innerHTML='<h3></h3><p class="as3-p"></p><div class="as3-w"><!--Q--></div>',kt(t,()=>{let e=Ye[fe()].misure;ht(t.querySelector("h3"),e.h),ht(t.querySelector(".as3-p"),e.p),t.querySelector(".as3-w").innerHTML=Hu.map(([n,i,s,r],a)=>`<figure class="f${a}"><svg viewBox="-24 -34 ${i+48} ${s+74}" role="img" aria-label="${e.v[a]}"><image href="${bn}volante/${n}.png" width="${i}" height="${s}"/>${r.map(([o,l,h,c,u,d=-11])=>{let p=Math.atan2(c-l,h-o),g=8,v=(o+h)/2,m=(l+c)/2,f=(C,b)=>`M${C-g} ${b+g}l${2*g} ${-2*g}`;return`<path d="M${o} ${l}L${h} ${c}${f(o,l)}${f(h,c)}"/><text transform="translate(${v} ${m}) rotate(${(p*180/Math.PI).toFixed(1)})" y="${d}">${u}</text>`}).join("")}</svg><figcaption>${e.v[a]}</figcaption></figure>`).join("")})},Qv={due:Yv,confronto:Zv,gesti:Wv,storia:Jv,capitolo:kv,modello:Iv,parti:Gv,regola:Ov,avvio:Nv,passeggero:Fv,schermate:Uv,viaggio:Dv,ordine:Bv,sguardo:Vv,misure:Kv},Ac=()=>document.querySelectorAll("[data-volante]").forEach(t=>{t.dataset.pronto||(t.dataset.pronto=1,t.classList.add("as3"),Mv(t),Qv[t.dataset.volante](t),/^(sguardo|misure)$/.test(t.dataset.volante)&&Ha(t.querySelector("h3"),()=>{let e=Ye[fe()][t.dataset.volante];return[e.h+".",e.p,e.cv,e.cw].filter(Boolean)}))}),jv={it:["Disegno","Giorno","Notte"],en:["Drawing","Day","Night"]},Ju=()=>document.querySelectorAll('img[src*="volante-1"]').forEach(t=>{if(t.closest(".as3-in")||!t.closest("dialog,main,body")||!/img\/volante-1\./.test(t.getAttribute("src"))||t.width<t.parentElement.clientWidth*.6)return;t.removeAttribute("role"),t.removeAttribute("tabindex"),t.removeAttribute("aria-label");let e=document.createElement("div");e.className="as3-in";let n=`${bn}volante/`,i=jv[fe()],al=t.alt;t.replaceWith(e);e.insertAdjacentHTML("beforeend",`<img class="gi" src="${n}inizio-giorno.jpg" alt="${al}"><img class="di" src="${n}inizio-disegno.jpg" alt="" aria-hidden="true"><img class="no" src="${n}inizio-notte.jpg" alt="" aria-hidden="true"><div class="as3-iv">${i.map(h=>`<button type="button">${h}</button>`).join("")}</div>`);let s=[...e.querySelectorAll("button")],r=[],a=-1,o=(h,c)=>{a=h,e.dataset.fase=h,e.style.setProperty("--te",c?h===2?"3.2s":"2s":".9s"),s.forEach((u,d)=>u.setAttribute("aria-pressed",d===h))},l=()=>{r.forEach(clearTimeout),r.length=0};if(s.forEach((h,c)=>h.onclick=()=>{l(),o(c)}),St){o(1);return}o(0),Promise.all([...e.querySelectorAll("img")].map(h=>h.decode().catch(()=>{}))).then(()=>{let h=()=>[[1700,1],[5700,2],[14500,1]].forEach(([c,u])=>r.push(setTimeout(()=>o(u,1),c)));ju(e,h,()=>{l(),o(0),h()})})});window.volanteAvvia=()=>{Ac(),Ju(),setTimeout(Ju,300)};document.readyState==="loading"?addEventListener("DOMContentLoaded",Ac):Ac();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
