(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lu="171",Y1=0,rf=1,j1=2,B0=1,k0=2,Gi=3,Ss=0,fn=1,Zn=2,vs=0,Xr=1,pa=2,of=3,af=4,$1=5,ks=100,K1=101,J1=102,Z1=103,Q1=104,t2=200,e2=201,n2=202,i2=203,bh=204,wh=205,s2=206,r2=207,o2=208,a2=209,c2=210,l2=211,h2=212,u2=213,d2=214,Eh=0,Th=1,Ah=2,Zr=3,Rh=4,Ch=5,Ph=6,Lh=7,Iu=0,f2=1,p2=2,ys=0,m2=1,g2=2,_2=3,z0=4,v2=5,y2=6,x2=7,H0=300,Qr=301,to=302,Ih=303,Dh=304,Zc=306,Ti=1e3,Hs=1001,Uh=1002,On=1003,M2=1004,Fa=1005,Si=1006,Tl=1007,Vs=1008,$i=1009,V0=1010,G0=1011,ma=1012,Du=1013,tr=1014,bi=1015,Sa=1016,Uu=1017,Nu=1018,eo=1020,W0=35902,X0=1021,q0=1022,ui=1023,Y0=1024,j0=1025,qr=1026,no=1027,Fu=1028,Ou=1029,$0=1030,Bu=1031,ku=1033,Sc=33776,bc=33777,wc=33778,Ec=33779,Nh=35840,Fh=35841,Oh=35842,Bh=35843,kh=36196,zh=37492,Hh=37496,Vh=37808,Gh=37809,Wh=37810,Xh=37811,qh=37812,Yh=37813,jh=37814,$h=37815,Kh=37816,Jh=37817,Zh=37818,Qh=37819,tu=37820,eu=37821,Tc=36492,nu=36494,iu=36495,K0=36283,su=36284,ru=36285,ou=36286,S2=3200,b2=3201,zu=0,w2=1,ms="",je="srgb",io="srgb-linear",Dc="linear",ge="srgb",pr=7680,cf=519,E2=512,T2=513,A2=514,J0=515,R2=516,C2=517,P2=518,L2=519,au=35044,lf="300 es",qi=2e3,Uc=2001;class yo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hf=1234567;const sa=Math.PI/180,so=180/Math.PI;function Yi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function qt(n,t,e){return Math.max(t,Math.min(e,n))}function Hu(n,t){return(n%t+t)%t}function I2(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function D2(n,t,e){return n!==t?(e-n)/(t-n):0}function ra(n,t,e){return(1-e)*n+e*t}function U2(n,t,e,i){return ra(n,t,1-Math.exp(-e*i))}function N2(n,t=1){return t-Math.abs(Hu(n,t*2)-t)}function F2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function O2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function B2(n,t){return n+Math.floor(Math.random()*(t-n+1))}function k2(n,t){return n+Math.random()*(t-n)}function z2(n){return n*(.5-Math.random())}function H2(n){n!==void 0&&(hf=n);let t=hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function V2(n){return n*sa}function G2(n){return n*so}function W2(n){return(n&n-1)===0&&n!==0}function X2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function q2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Y2(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ve={DEG2RAD:sa,RAD2DEG:so,generateUUID:Yi,clamp:qt,euclideanModulo:Hu,mapLinear:I2,inverseLerp:D2,lerp:ra,damp:U2,pingpong:N2,smoothstep:F2,smootherstep:O2,randInt:B2,randFloat:k2,randFloatSpread:z2,seededRandom:H2,degToRad:V2,radToDeg:G2,isPowerOfTwo:W2,ceilPowerOfTwo:X2,floorPowerOfTwo:q2,setQuaternionFromProperEuler:Y2,normalize:me,denormalize:hi};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,i,s,r,o,a,c,l){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],x=s[1],M=s[4],v=s[7],R=s[2],A=s[5],C=s[8];return r[0]=o*_+a*x+c*R,r[3]=o*m+a*M+c*A,r[6]=o*d+a*v+c*C,r[1]=l*_+h*x+u*R,r[4]=l*m+h*M+u*A,r[7]=l*d+h*v+u*C,r[2]=f*_+p*x+g*R,r[5]=f*m+p*M+g*A,r[8]=f*d+p*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Al=new Gt;function Z0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Nc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j2(){const n=Nc("canvas");return n.style.display="block",n}const uf={};function Or(n){n in uf||(uf[n]=!0,console.warn(n))}function $2(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function K2(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function J2(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const df=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z2(){const n={enabled:!0,workingColorSpace:io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Dc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[io]:{primaries:t,whitePoint:i,transfer:Dc,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}const se=Z2();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let mr;class Q2{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mr===void 0&&(mr=Nc("canvas")),mr.width=t.width,mr.height=t.height;const i=mr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=mr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Nc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ji(e[i]/255)*255):e[i]=ji(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let t_=0;class Q0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rl(s[o].image)):r.push(Rl(s[o]))}else r=Rl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Q2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let e_=0;class pn extends yo{constructor(t=pn.DEFAULT_IMAGE,e=pn.DEFAULT_MAPPING,i=Hs,s=Hs,r=Si,o=Vs,a=ui,c=$i,l=pn.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Yi(),this.name="",this.source=new Q0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==H0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case Hs:t.x=t.x<0?0:1;break;case Uh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case Hs:t.y=t.y<0?0:1;break;case Uh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=H0;pn.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,i=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(p+1)/2,R=(d+1)/2,A=(h+f)/4,C=(u+_)/4,P=(g+m)/4;return M>v&&M>R?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=C/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=P/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=C/r,s=P/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n_ extends yo{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Q0(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends n_{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class tm extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class i_ extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-a;const d=c*f+l*p+h*g+u*_,x=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const R=Math.sqrt(M),A=Math.atan2(R,d*x);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}const v=a*x;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,i=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cl=new E,pf=new xo;class or{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oa.copy(i.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oo),Ba.subVectors(this.max,Oo),gr.subVectors(t.a,Oo),_r.subVectors(t.b,Oo),vr.subVectors(t.c,Oo),is.subVectors(_r,gr),ss.subVectors(vr,_r),Cs.subVectors(gr,vr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Cs.z,Cs.y,is.z,0,-is.x,ss.z,0,-ss.x,Cs.z,0,-Cs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Cs.y,Cs.x,0];return!Pl(e,gr,_r,vr,Ba)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,gr,_r,vr,Ba))?!1:(ka.crossVectors(is,ss),e=[ka.x,ka.y,ka.z],Pl(e,gr,_r,vr,Ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Oi=[new E,new E,new E,new E,new E,new E,new E,new E],oi=new E,Oa=new or,gr=new E,_r=new E,vr=new E,is=new E,ss=new E,Cs=new E,Oo=new E,Ba=new E,ka=new E,Ps=new E;function Pl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ps.fromArray(n,r);const a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=t.dot(Ps),l=e.dot(Ps),h=i.dot(Ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const s_=new or,Bo=new E,Ll=new E;class ar{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):s_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bo.subVectors(t,this.center);const e=Bo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Bo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bo.copy(t.center).add(Ll)),this.expandByPoint(Bo.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bi=new E,Il=new E,za=new E,rs=new E,Dl=new E,Ha=new E,Ul=new E;class Vu{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Il.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(Il);const r=t.distanceTo(e)*.5,o=-this.direction.dot(za),a=rs.dot(this.direction),c=-rs.dot(za),l=rs.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Il).addScaledVector(za,f),p}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);const i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){Dl.subVectors(e,t),Ha.subVectors(i,t),Ul.crossVectors(Dl,Ha);let o=this.direction.dot(Ul),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,t);const c=a*this.direction.dot(Ha.crossVectors(rs,Ha));if(c<0)return null;const l=a*this.direction.dot(Dl.cross(rs));if(l<0||c+l>o)return null;const h=-a*rs.dot(Ul);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,i,s,r,o,a,c,l,h,u,f,p,g,_,m){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,p,g,_,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),o=1/yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r_,t,o_)}lookAt(t,e,i){const s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),os.crossVectors(i,Ln),os.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),os.crossVectors(i,Ln)),os.normalize(),Va.crossVectors(Ln,os),s[0]=os.x,s[4]=Va.x,s[8]=Ln.x,s[1]=os.y,s[5]=Va.y,s[9]=Ln.y,s[2]=os.z,s[6]=Va.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],x=i[3],M=i[7],v=i[11],R=i[15],A=s[0],C=s[4],P=s[8],w=s[12],S=s[1],L=s[5],k=s[9],O=s[13],W=s[2],j=s[6],q=s[10],tt=s[14],F=s[3],K=s[7],ot=s[11],G=s[15];return r[0]=o*A+a*S+c*W+l*F,r[4]=o*C+a*L+c*j+l*K,r[8]=o*P+a*k+c*q+l*ot,r[12]=o*w+a*O+c*tt+l*G,r[1]=h*A+u*S+f*W+p*F,r[5]=h*C+u*L+f*j+p*K,r[9]=h*P+u*k+f*q+p*ot,r[13]=h*w+u*O+f*tt+p*G,r[2]=g*A+_*S+m*W+d*F,r[6]=g*C+_*L+m*j+d*K,r[10]=g*P+_*k+m*q+d*ot,r[14]=g*w+_*O+m*tt+d*G,r[3]=x*A+M*S+v*W+R*F,r[7]=x*C+M*L+v*j+R*K,r[11]=x*P+M*k+v*q+R*ot,r[15]=x*w+M*O+v*tt+R*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*p-i*c*p)+_*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],x=u*m*l-_*f*l+_*c*p-a*m*p-u*c*d+a*f*d,M=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,v=h*_*l-g*u*l+g*a*p-o*_*p-h*a*d+o*u*d,R=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,A=e*x+i*M+s*v+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=x*C,t[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*d-i*f*d)*C,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*d+i*c*d)*C,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*p-i*c*p)*C,t[4]=M*C,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*C,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*C,t[8]=v*C,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*d-e*u*d)*C,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*d+e*a*d)*C,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*p-e*a*p)*C,t[12]=R*C,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*C,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,x=c*l,M=c*h,v=c*u,R=i.x,A=i.y,C=i.z;return s[0]=(1-(_+d))*R,s[1]=(p+v)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(f+d))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(g+M)*C,s[9]=(m-x)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=yr.set(s[0],s[1],s[2]).length();const o=yr.set(s[4],s[5],s[6]).length(),a=yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);const l=1/r,h=1/o,u=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qi){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let p,g;if(a===qi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Uc)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qi){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*l,p=(i+s)*h;let g,_;if(a===qi)g=(o+r)*u,_=-2*u;else if(a===Uc)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const yr=new E,ai=new ae,r_=new E(0,0,0),o_=new E(1,1,1),os=new E,Va=new E,Ln=new E,mf=new ae,gf=new xo;class pi{constructor(t=0,e=0,i=0,s=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class em{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let a_=0;const _f=new E,xr=new xo,ki=new ae,Ga=new E,ko=new E,c_=new E,l_=new xo,vf=new E(1,0,0),yf=new E(0,1,0),xf=new E(0,0,1),Mf={type:"added"},h_={type:"removed"},Mr={type:"childadded",child:null},Nl={type:"childremoved",child:null};class Le extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new E,e=new pi,i=new xo,s=new E(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Gt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new em,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ga.copy(t):Ga.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ko,Ga,this.up):ki.lookAt(Ga,ko,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(ki),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h_),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,t,c_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,l_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Le.DEFAULT_UP=new E(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new E,zi=new E,Fl=new E,Hi=new E,Sr=new E,br=new E,Sf=new E,Ol=new E,Bl=new E,kl=new E,zl=new ve,Hl=new ve,Vl=new ve;class Qn{constructor(t=new E,e=new E,i=new E){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),zi.subVectors(i,e),Fl.subVectors(t,e);const o=ci.dot(ci),a=ci.dot(zi),c=ci.dot(Fl),l=zi.dot(zi),h=zi.dot(Fl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return zl.setScalar(0),Hl.setScalar(0),Vl.setScalar(0),zl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,i),Vl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zl,r.x),o.addScaledVector(Hl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),zi.subVectors(t,e),ci.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ci.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Qn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Sr.subVectors(s,i),br.subVectors(r,i),Ol.subVectors(t,i);const c=Sr.dot(Ol),l=br.dot(Ol);if(c<=0&&l<=0)return e.copy(i);Bl.subVectors(t,s);const h=Sr.dot(Bl),u=br.dot(Bl);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Sr,o);kl.subVectors(t,r);const p=Sr.dot(kl),g=br.dot(kl);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(br,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Sf.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Sf,a);const d=1/(m+_+f);return o=_*d,a=f*d,e.copy(i).addScaledVector(Sr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function Gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Rt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Hu(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gl(o,r,t+1/3),this.g=Gl(o,r,t),this.b=Gl(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const i=nm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return se.fromWorkingColorSpace(ln.copy(this),t),Math.round(qt(ln.r*255,0,255))*65536+Math.round(qt(ln.g*255,0,255))*256+Math.round(qt(ln.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(ln.copy(this),e);const i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=je){se.fromWorkingColorSpace(ln.copy(this),t);const e=ln.r,i=ln.g,s=ln.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Wa);const i=ra(as.h,Wa.h,e),s=ra(as.s,Wa.s,e),r=ra(as.l,Wa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Rt;Rt.NAMES=nm;let u_=0;class ts extends yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Xr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=wh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xr&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bh&&(i.blendSrc=this.blendSrc),this.blendDst!==wh&&(i.blendDst=this.blendDst),this.blendEquation!==ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class di extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new E,Xa=new at;class bn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=au,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==au&&(t.usage=this.usage),t}}class im extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class sm extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ue extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let d_=0;const jn=new ae,Wl=new Le,wr=new E,In=new or,zo=new or,en=new E;class Xe extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Z0(t)?sm:im)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(In.min,zo.min),In.expandByPoint(en),en.addVectors(In.max,zo.max),In.expandByPoint(en)):(In.expandByPoint(zo.min),In.expandByPoint(zo.max))}In.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(t,l),en.add(wr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new E,c[P]=new E;const l=new E,h=new E,u=new E,f=new at,p=new at,g=new at,_=new E,m=new E;function d(P,w,S){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),p.sub(f),g.sub(f);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(_),a[w].add(_),a[S].add(_),c[P].add(m),c[w].add(m),c[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,w=x.length;P<w;++P){const S=x[P],L=S.start,k=S.count;for(let O=L,W=L+k;O<W;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new E,v=new E,R=new E,A=new E;function C(P){R.fromBufferAttribute(s,P),A.copy(R);const w=a[P];M.copy(w),M.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(A,w);const L=v.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,w=x.length;P<w;++P){const S=x[P],L=S.start,k=S.count;for(let O=L,W=L+k;O<W;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new E,r=new E,o=new E,a=new E,c=new E,l=new E,h=new E,u=new E;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new bn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=t(f,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new ae,Ls=new Vu,qa=new ar,wf=new E,Ya=new E,ja=new E,$a=new E,Xl=new E,Ka=new E,Ef=new E,Ja=new E;class Y extends Le{constructor(t=new Xe,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Xl.fromBufferAttribute(u,t),o?Ka.addScaledVector(Xl,h):Ka.addScaledVector(Xl.sub(e),h))}e.add(Ka)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(qa.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(qa,wf)===null||Ls.origin.distanceToSquared(wf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(bf),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,R=M;v<R;v+=3){const A=a.getX(v),C=a.getX(v+1),P=a.getX(v+2);s=Za(this,d,t,i,l,h,u,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Za(this,o,t,i,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,R=M;v<R;v+=3){const A=v,C=v+1,P=v+2;s=Za(this,d,t,i,l,h,u,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=m,M=m+1,v=m+2;s=Za(this,o,t,i,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function f_(n,t,e,i,s,r,o,a){let c;if(t.side===fn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ss,a),c===null)return null;Ja.copy(a),Ja.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ja);return l<e.near||l>e.far?null:{distance:l,point:Ja.clone(),object:n}}function Za(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ya),n.getVertexPosition(c,ja),n.getVertexPosition(l,$a);const h=f_(n,t,e,i,Ya,ja,$a,Ef);if(h){const u=new E;Qn.getBarycoord(Ef,Ya,ja,$a,u),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,c,l,u,new at)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,a,c,l,u,new at)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,c,l,u,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new E,materialIndex:0};Qn.getNormal(Ya,ja,$a,f.normal),h.face=f,h.barycoord=u}return h}class he extends Xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(_,m,d,x,M,v,R,A,C,P,w){const S=v/C,L=R/P,k=v/2,O=R/2,W=A/2,j=C+1,q=P+1;let tt=0,F=0;const K=new E;for(let ot=0;ot<q;ot++){const G=ot*L-O;for(let st=0;st<j;st++){const Mt=st*S-k;K[_]=Mt*x,K[m]=G*M,K[d]=W,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[d]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(st/C),u.push(1-ot/P),tt+=1}}for(let ot=0;ot<P;ot++)for(let G=0;G<C;G++){const st=f+G+j*ot,Mt=f+G+j*(ot+1),H=f+(G+1)+j*(ot+1),J=f+(G+1)+j*ot;c.push(st,Mt,J),c.push(Mt,H,J),F+=6}a.addGroup(p,F,w),p+=F,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ro(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function xn(n){const t={};for(let e=0;e<n.length;e++){const i=ro(n[e]);for(const s in i)t[s]=i[s]}return t}function p_(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rm(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const m_={clone:ro,merge:xn};var g_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,__=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g_,this.fragmentShader=__,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ro(t.uniforms),this.uniformsGroups=p_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class om extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new E,Tf=new at,Af=new at;class Rn extends om{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Er=-90,Tr=1;class v_ extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(Er,Tr,t,e);s.layers=this.layers,this.add(s);const r=new Rn(Er,Tr,t,e);r.layers=this.layers,this.add(r);const o=new Rn(Er,Tr,t,e);o.layers=this.layers,this.add(o);const a=new Rn(Er,Tr,t,e);a.layers=this.layers,this.add(a);const c=new Rn(Er,Tr,t,e);c.layers=this.layers,this.add(c);const l=new Rn(Er,Tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Uc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class am extends pn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qr,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class y_ extends er{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new am(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new he(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:vs});r.uniforms.tEquirect.value=e;const o=new Y(s,r),a=e.minFilter;return e.minFilter===Vs&&(e.minFilter=Si),new v_(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Gu{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=i}clone(){return new Gu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class x_ extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class M_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new E;class Fc{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cm extends ts{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ar;const Ho=new E,Rr=new E,Cr=new E,Pr=new at,Vo=new at,lm=new ae,Qa=new E,Go=new E,tc=new E,Rf=new at,ql=new at,Cf=new at;class S_ extends Le{constructor(t=new cm){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new M_(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Fc(i,3,0,!1)),Ar.setAttribute("uv",new Fc(i,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),lm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ec(Qa.set(-.5,-.5,0),Cr,o,Rr,s,r),ec(Go.set(.5,-.5,0),Cr,o,Rr,s,r),ec(tc.set(.5,.5,0),Cr,o,Rr,s,r),Rf.set(0,0),ql.set(1,0),Cf.set(1,1);let a=t.ray.intersectTriangle(Qa,Go,tc,!1,Ho);if(a===null&&(ec(Go.set(-.5,.5,0),Cr,o,Rr,s,r),ql.set(0,1),a=t.ray.intersectTriangle(Qa,tc,Go,!1,Ho),a===null))return;const c=t.ray.origin.distanceTo(Ho);c<t.near||c>t.far||e.push({distance:c,point:Ho.clone(),uv:Qn.getInterpolation(Ho,Qa,Go,tc,Rf,ql,Cf,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ec(n,t,e,i,s,r){Pr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Vo.x=r*Pr.x-s*Pr.y,Vo.y=s*Pr.x+r*Pr.y):Vo.copy(Pr),n.copy(t),n.x+=Vo.x,n.y+=Vo.y,n.applyMatrix4(lm)}class b_ extends pn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=On,h=On,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pf extends bn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Lr=new ae,Lf=new ae,nc=[],If=new or,w_=new ae,Wo=new Y,Xo=new ar;class Df extends Y{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,w_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new or),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),If.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(If)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),Xo.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),t.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Lf.multiplyMatrices(i,Lr),Wo.matrixWorld=Lf,Wo.raycast(t,nc);for(let o=0,a=nc.length;o<a;o++){const c=nc[o];c.instanceId=r,c.object=this,e.push(c)}nc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new b_(new Float32Array(s*this.count),s,this.count,Fu,bi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Yl=new E,E_=new E,T_=new Gt;class Os{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Yl.subVectors(i,e).cross(E_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Yl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||T_.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Is=new ar,ic=new E;class Wu{constructor(t=new Os,e=new Os,i=new Os,s=new Os,r=new Os,o=new Os){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],x=s[13],M=s[14],v=s[15];if(i[0].setComponents(c-r,f-l,m-p,v-d).normalize(),i[1].setComponents(c+r,f+l,m+p,v+d).normalize(),i[2].setComponents(c+o,f+h,m+g,v+x).normalize(),i[3].setComponents(c-o,f-h,m-g,v-x).normalize(),i[4].setComponents(c-a,f-u,m-_,v-M).normalize(),e===qi)i[5].setComponents(c+a,f+u,m+_,v+M).normalize();else if(e===Uc)i[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hm extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Oc=new E,Bc=new E,Uf=new ae,qo=new Vu,sc=new ar,jl=new E,Nf=new E;class A_ extends Le{constructor(t=new Xe,e=new hm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Oc.fromBufferAttribute(e,s-1),Bc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Oc.distanceTo(Bc);t.setAttribute("lineDistance",new ue(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,t.ray.intersectsSphere(sc)===!1)return;Uf.copy(s).invert(),qo.copy(t.ray).applyMatrix4(Uf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const d=h.getX(_),x=h.getX(_+1),M=rc(this,t,qo,c,d,x);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),d=rc(this,t,qo,c,_,m);d&&e.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const d=rc(this,t,qo,c,_,_+1);d&&e.push(d)}if(this.isLineLoop){const _=rc(this,t,qo,c,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rc(n,t,e,i,s,r){const o=n.geometry.attributes.position;if(Oc.fromBufferAttribute(o,s),Bc.fromBufferAttribute(o,r),e.distanceSqToSegment(Oc,Bc,jl,Nf)>i)return;jl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(jl);if(!(c<t.near||c>t.far))return{distance:c,point:Nf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}class Xu extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ff=new ae,cu=new Vu,oc=new ar,ac=new E;class um extends Le{constructor(t=new Xe,e=new Xu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(s),oc.radius+=r,t.ray.intersectsSphere(oc)===!1)return;Ff.copy(s).invert(),cu.copy(t.ray).applyMatrix4(Ff);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,_=p;g<_;g++){const m=l.getX(g);ac.fromBufferAttribute(u,m),Of(ac,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,_=p;g<_;g++)ac.fromBufferAttribute(u,g),Of(ac,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Of(n,t,e,i,s,r,o){const a=cu.distanceSqToPoint(n);if(a<e){const c=new E;cu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class _e extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}class es extends pn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dm extends pn{constructor(t,e,i,s,r,o,a,c,l,h=qr){if(h!==qr&&h!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qr&&(i=tr),i===void 0&&h===no&&(i=eo),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:On,this.minFilter=c!==void 0?c:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new E);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new E,s=[],r=[],o=[],a=new E,c=new ae;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new E)}r[0]=new E,o[0]=new E;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(qt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(qt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class qu extends Pi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class R_ extends qu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Yu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const cc=new E,$l=new Yu,Kl=new Yu,Jl=new Yu;class kc extends Pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new E){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(cc.subVectors(s[0],s[1]).add(s[0]),l=cc);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),$l.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),Kl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),Jl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&($l.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Kl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Jl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set($l.calc(c),Kl.calc(c),Jl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new E().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function C_(n,t){const e=1-n;return e*e*t}function P_(n,t){return 2*(1-n)*n*t}function L_(n,t){return n*n*t}function oa(n,t,e,i){return C_(n,t)+P_(n,e)+L_(n,i)}function I_(n,t){const e=1-n;return e*e*e*t}function D_(n,t){const e=1-n;return 3*e*e*n*t}function U_(n,t){return 3*(1-n)*n*n*t}function N_(n,t){return n*n*n*t}function aa(n,t,e,i,s){return I_(n,t)+D_(n,e)+U_(n,i)+N_(n,s)}class fm extends Pi{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(aa(t,s.x,r.x,o.x,a.x),aa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class F_ extends Pi{constructor(t=new E,e=new E,i=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new E){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(aa(t,s.x,r.x,o.x,a.x),aa(t,s.y,r.y,o.y,a.y),aa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pm extends Pi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O_ extends Pi{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mm extends Pi{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oa(t,s.x,r.x,o.x),oa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gm extends Pi{constructor(t=new E,e=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new E){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oa(t,s.x,r.x,o.x),oa(t,s.y,r.y,o.y),oa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _m extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Bf(a,c.x,l.x,h.x,u.x),Bf(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var lu=Object.freeze({__proto__:null,ArcCurve:R_,CatmullRomCurve3:kc,CubicBezierCurve:fm,CubicBezierCurve3:F_,EllipseCurve:qu,LineCurve:pm,LineCurve3:O_,QuadraticBezierCurve:mm,QuadraticBezierCurve3:gm,SplineCurve:_m});class B_ extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lu[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new lu[s.type]().fromJSON(s))}return this}}class k_ extends B_{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new pm(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new mm(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new fm(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new _m(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new qu(t,e,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ga extends Xe{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new E,f=new at,p=new E,g=new E,_=new E;let m=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let x=0;x<=e;x++){const M=i+x*h*s,v=Math.sin(M),R=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*v,u.y=t[A].y,u.z=t[A].x*R,o.push(u.x,u.y,u.z),f.x=x/e,f.y=A/(t.length-1),a.push(f.x,f.y);const C=c[3*A+0]*v,P=c[3*A+1],w=c[3*A+0]*R;l.push(C,P,w)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,R=v,A=v+t.length,C=v+t.length+1,P=v+1;r.push(R,A,P),r.push(C,P,A)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.points,t.segments,t.phiStart,t.phiLength)}}class Gs extends ga{constructor(t=1,e=1,i=4,s=8){const r=new k_;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Gs(t.radius,t.length,t.capSegments,t.radialSegments)}}class ba extends Xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new E,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=i+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ba(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Be extends Xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const _=[],m=i/2;let d=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(p,2));function x(){const v=new E,R=new E;let A=0;const C=(e-t)/i;for(let P=0;P<=r;P++){const w=[],S=P/r,L=S*(e-t)+t;for(let k=0;k<=s;k++){const O=k/s,W=O*c+a,j=Math.sin(W),q=Math.cos(W);R.x=L*j,R.y=-S*i+m,R.z=L*q,u.push(R.x,R.y,R.z),v.set(j,C,q).normalize(),f.push(v.x,v.y,v.z),p.push(O,1-S),w.push(g++)}_.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){const S=_[w][P],L=_[w+1][P],k=_[w+1][P+1],O=_[w][P+1];(t>0||w!==0)&&(h.push(S,L,O),A+=3),(e>0||w!==r-1)&&(h.push(L,k,O),A+=3)}l.addGroup(d,A,0),d+=A}function M(v){const R=g,A=new at,C=new E;let P=0;const w=v===!0?t:e,S=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;const L=g;for(let k=0;k<=s;k++){const W=k/s*c+a,j=Math.cos(W),q=Math.sin(W);C.x=w*q,C.y=m*S,C.z=w*j,u.push(C.x,C.y,C.z),f.push(0,S,0),A.x=j*.5+.5,A.y=q*.5*S+.5,p.push(A.x,A.y),g++}for(let k=0;k<s;k++){const O=R+k,W=L+k;v===!0?h.push(W,W+1,O):h.push(W+1,W,O),P+=3}l.addGroup(d,P,v===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zc extends Be{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new zc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mn extends Xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const x=d*f-o;for(let M=0;M<l;M++){const v=M*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<a;x++){const M=x+l*d,v=x+l*(d+1),R=x+1+l*(d+1),A=x+1+l*d;p.push(M,v,A),p.push(v,R,A)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ju extends Xe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,p=new E,g=new at;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const d=r+m/i*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let d=0;d<i;d++){const x=d+m,M=x,v=x+i+1,R=x+i+2,A=x+1;a.push(M,v,A),a.push(v,R,A)}}this.setIndex(a),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ju(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yt extends Xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new E,f=new E,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){const x=[],M=d/i;let v=0;d===0&&o===0?v=.5/e:d===i&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const A=R/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(A+v,1-M),x.push(l++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){const M=h[d][x+1],v=h[d][x],R=h[d+1][x],A=h[d+1][x+1];(d!==0||o>0)&&p.push(M,v,A),(d!==i-1||c<Math.PI)&&p.push(v,R,A)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xs extends Xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new E,u=new E,f=new E;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,x=(s+1)*p+g;o.push(_,m,x),o.push(m,d,x)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _a extends Xe{constructor(t=new gm(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new E,c=new E,l=new at;let h=new E;const u=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(p,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),x(),d()}function m(M){h=t.getPointAt(M/e,h);const v=o.normals[M],R=o.binormals[M];for(let A=0;A<=s;A++){const C=A/s*Math.PI*2,P=Math.sin(C),w=-Math.cos(C);c.x=w*v.x+P*R.x,c.y=w*v.y+P*R.y,c.z=w*v.z+P*R.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){const R=(s+1)*(M-1)+(v-1),A=(s+1)*M+(v-1),C=(s+1)*M+v,P=(s+1)*(M-1)+v;g.push(R,A,P),g.push(A,C,P)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)l.x=M/e,l.y=v/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _a(new lu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class At extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ta extends At{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Yo extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class z_ extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class H_ extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Qc extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vm extends Qc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Zl=new ae,kf=new E,zf=new E;class $u{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wu,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(kf),zf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zf),e.updateMatrixWorld(),Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class V_ extends $u{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=so*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class G_ extends Qc{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new V_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Hf=new ae,jo=new E,Ql=new E;class W_ extends $u{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),jo.setFromMatrixPosition(t.matrixWorld),i.position.copy(jo),Ql.copy(i.position),Ql.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ql),i.updateMatrixWorld(),s.makeTranslation(-jo.x,-jo.y,-jo.z),Hf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf)}}class X_ extends Qc{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new W_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ym extends om{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class q_ extends $u{constructor(){super(new ym(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xm extends Qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new q_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Y_ extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function Vf(n,t,e,i){const s=j_(i);switch(e){case X0:return n*t;case Y0:return n*t;case j0:return n*t*2;case Fu:return n*t/s.components*s.byteLength;case Ou:return n*t/s.components*s.byteLength;case $0:return n*t*2/s.components*s.byteLength;case Bu:return n*t*2/s.components*s.byteLength;case q0:return n*t*3/s.components*s.byteLength;case ui:return n*t*4/s.components*s.byteLength;case ku:return n*t*4/s.components*s.byteLength;case Sc:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fh:case Bh:return Math.max(n,16)*Math.max(t,8)/4;case Nh:case Oh:return Math.max(n,8)*Math.max(t,8)/2;case kh:case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Tc:case nu:case iu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case K0:case su:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ru:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j_(n){switch(n){case $i:case V0:return{byteLength:1,components:1};case ma:case G0:case Sa:return{byteLength:2,components:1};case Uu:case Nu:return{byteLength:2,components:4};case tr:case Du:case bi:return{byteLength:4,components:1};case W0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lu);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $_(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var K_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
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
#endif`,Z_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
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
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lv=`#ifdef USE_IRIDESCENCE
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
#endif`,hv=`#ifdef USE_BUMPMAP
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yv=`#define PI 3.141592653589793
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
} // validated`,xv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hv=`uniform bool receiveShadow;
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
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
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
#endif`,jv=`struct PhysicalMaterial {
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
}`,$v=`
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
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ry=`#if defined( USE_POINTS_UV )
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
#endif`,oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`#ifdef USE_MORPHTARGETS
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
#endif`,dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vy=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,by=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ky=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,vx=`#define PHONG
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
}`,yx=`#define STANDARD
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
}`,xx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,Sx=`#define TOON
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
}`,bx=`uniform float size;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,Ax=`uniform float rotation;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:K_,alphahash_pars_fragment:J_,alphamap_fragment:Z_,alphamap_pars_fragment:Q_,alphatest_fragment:tv,alphatest_pars_fragment:ev,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:sv,batching_vertex:rv,begin_vertex:ov,beginnormal_vertex:av,bsdfs:cv,iridescence_fragment:lv,bumpmap_pars_fragment:hv,clipping_planes_fragment:uv,clipping_planes_pars_fragment:dv,clipping_planes_pars_vertex:fv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:_v,color_vertex:vv,common:yv,cube_uv_reflection_fragment:xv,defaultnormal_vertex:Mv,displacementmap_pars_vertex:Sv,displacementmap_vertex:bv,emissivemap_fragment:wv,emissivemap_pars_fragment:Ev,colorspace_fragment:Tv,colorspace_pars_fragment:Av,envmap_fragment:Rv,envmap_common_pars_fragment:Cv,envmap_pars_fragment:Pv,envmap_pars_vertex:Lv,envmap_physical_pars_fragment:Vv,envmap_vertex:Iv,fog_vertex:Dv,fog_pars_vertex:Uv,fog_fragment:Nv,fog_pars_fragment:Fv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Bv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:zv,lights_pars_begin:Hv,lights_toon_fragment:Gv,lights_toon_pars_fragment:Wv,lights_phong_fragment:Xv,lights_phong_pars_fragment:qv,lights_physical_fragment:Yv,lights_physical_pars_fragment:jv,lights_fragment_begin:$v,lights_fragment_maps:Kv,lights_fragment_end:Jv,logdepthbuf_fragment:Zv,logdepthbuf_pars_fragment:Qv,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ey,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:sy,map_particle_pars_fragment:ry,metalnessmap_fragment:oy,metalnessmap_pars_fragment:ay,morphinstance_vertex:cy,morphcolor_vertex:ly,morphnormal_vertex:hy,morphtarget_pars_vertex:uy,morphtarget_vertex:dy,normal_fragment_begin:fy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:_y,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:xy,clearcoat_pars_fragment:My,iridescence_pars_fragment:Sy,opaque_fragment:by,packing:wy,premultiplied_alpha_fragment:Ey,project_vertex:Ty,dithering_fragment:Ay,dithering_pars_fragment:Ry,roughnessmap_fragment:Cy,roughnessmap_pars_fragment:Py,shadowmap_pars_fragment:Ly,shadowmap_pars_vertex:Iy,shadowmap_vertex:Dy,shadowmask_pars_fragment:Uy,skinbase_vertex:Ny,skinning_pars_vertex:Fy,skinning_vertex:Oy,skinnormal_vertex:By,specularmap_fragment:ky,specularmap_pars_fragment:zy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Vy,transmission_fragment:Gy,transmission_pars_fragment:Wy,uv_pars_fragment:Xy,uv_pars_vertex:qy,uv_vertex:Yy,worldpos_vertex:jy,background_vert:$y,background_frag:Ky,backgroundCube_vert:Jy,backgroundCube_frag:Zy,cube_vert:Qy,cube_frag:tx,depth_vert:ex,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:cx,meshbasic_vert:lx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:dx,meshmatcap_vert:fx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:_x,meshphong_frag:vx,meshphysical_vert:yx,meshphysical_frag:xx,meshtoon_vert:Mx,meshtoon_frag:Sx,points_vert:bx,points_frag:wx,shadow_vert:Ex,shadow_frag:Tx,sprite_vert:Ax,sprite_frag:Rx},ct={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Mi={basic:{uniforms:xn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:xn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:xn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:xn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:xn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:xn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:xn([ct.points,ct.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:xn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:xn([ct.common,ct.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:xn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:xn([ct.sprite,ct.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:xn([ct.common,ct.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:xn([ct.lights,ct.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Mi.physical={uniforms:xn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const lc={r:0,b:0,g:0},Ds=new pi,Cx=new ae;function Px(n,t,e,i,s,r,o){const a=new Rt(0);let c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const R=g(M);R===null?d(a,c):R&&R.isColor&&(d(R,1),v=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===Zc)?(h===void 0&&(h=new Y(new he(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:ro(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ds.copy(v.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(Ds)),h.material.toneMapped=se.getTransfer(R.colorSpace)!==ge,(u!==R||f!==R.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,p=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Y(new Mn(2,2),new Ri({name:"BackgroundMaterial",uniforms:ro(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=se.getTransfer(R.colorSpace)!==ge,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,p=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,v){M.getRGB(lc,rm(n)),i.buffers.color.setClear(lc.r,lc.g,lc.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:_,addToRenderList:m,dispose:x}}function Lx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(S,L,k,O,W){let j=!1;const q=u(O,k,L);r!==q&&(r=q,l(r.object)),j=p(S,O,k,W),j&&g(S,O,k,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(S,L,k,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,L,k){const O=k.wireframe===!0;let W=i[S.id];W===void 0&&(W={},i[S.id]=W);let j=W[L.id];j===void 0&&(j={},W[L.id]=j);let q=j[O];return q===void 0&&(q=f(c()),j[O]=q),q}function f(S){const L=[],k=[],O=[];for(let W=0;W<e;W++)L[W]=0,k[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:O,object:S,attributes:{},index:null}}function p(S,L,k,O){const W=r.attributes,j=L.attributes;let q=0;const tt=k.getAttributes();for(const F in tt)if(tt[F].location>=0){const ot=W[F];let G=j[F];if(G===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),ot===void 0||ot.attribute!==G||G&&ot.data!==G.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(S,L,k,O){const W={},j=L.attributes;let q=0;const tt=k.getAttributes();for(const F in tt)if(tt[F].location>=0){let ot=j[F];ot===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor));const G={};G.attribute=ot,ot&&ot.data&&(G.data=ot.data),W[F]=G,q++}r.attributes=W,r.attributesNum=q,r.index=O}function _(){const S=r.newAttributes;for(let L=0,k=S.length;L<k;L++)S[L]=0}function m(S){d(S,0)}function d(S,L){const k=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;k[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),W[S]!==L&&(n.vertexAttribDivisor(S,L),W[S]=L)}function x(){const S=r.newAttributes,L=r.enabledAttributes;for(let k=0,O=L.length;k<O;k++)L[k]!==S[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function M(S,L,k,O,W,j,q){q===!0?n.vertexAttribIPointer(S,L,k,W,j):n.vertexAttribPointer(S,L,k,O,W,j)}function v(S,L,k,O){_();const W=O.attributes,j=k.getAttributes(),q=L.defaultAttributeValues;for(const tt in j){const F=j[tt];if(F.location>=0){let K=W[tt];if(K===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){const ot=K.normalized,G=K.itemSize,st=t.get(K);if(st===void 0)continue;const Mt=st.buffer,H=st.type,J=st.bytesPerElement,lt=H===n.INT||H===n.UNSIGNED_INT||K.gpuType===Du;if(K.isInterleavedBufferAttribute){const nt=K.data,mt=nt.stride,Ft=K.offset;if(nt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<F.locationSize;Ht++)d(F.location+Ht,nt.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ht=0;Ht<F.locationSize;Ht++)m(F.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let Ht=0;Ht<F.locationSize;Ht++)M(F.location+Ht,G/F.locationSize,H,ot,mt*J,(Ft+G/F.locationSize*Ht)*J,lt)}else{if(K.isInstancedBufferAttribute){for(let nt=0;nt<F.locationSize;nt++)d(F.location+nt,K.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let nt=0;nt<F.locationSize;nt++)m(F.location+nt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let nt=0;nt<F.locationSize;nt++)M(F.location+nt,G/F.locationSize,H,ot,G*J,G/F.locationSize*nt*J,lt)}}else if(q!==void 0){const ot=q[tt];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(F.location,ot);break;case 3:n.vertexAttrib3fv(F.location,ot);break;case 4:n.vertexAttrib4fv(F.location,ot);break;default:n.vertexAttrib1fv(F.location,ot)}}}}x()}function R(){P();for(const S in i){const L=i[S];for(const k in L){const O=L[k];for(const W in O)h(O[W].object),delete O[W];delete L[k]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const L=i[S.id];for(const k in L){const O=L[k];for(const W in O)h(O[W].object),delete O[W];delete L[k]}delete i[S.id]}function C(S){for(const L in i){const k=i[L];if(k[S.id]===void 0)continue;const O=k[S.id];for(const W in O)h(O[W].object),delete O[W];delete k[S.id]}}function P(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Ix(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function c(l,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ui&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const P=C===Sa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==$i&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==bi&&!P)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:R,maxSamples:A}}function Ux(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Os,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:i,M=x*4;let v=d.clippingState||null;c.value=v,v=h(g,f,M,p);for(let R=0;R!==M;++R)v[R]=e[R];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=p+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,v=p;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Nx(n){let t=new WeakMap;function e(o,a){return a===Ih?o.mapping=Qr:a===Dh&&(o.mapping=to),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ih||a===Dh)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new y_(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Hr=4,Gf=[.125,.215,.35,.446,.526,.582],zs=20,th=new ym,Wf=new Rt;let eh=null,nh=0,ih=0,sh=!1;const Bs=(1+Math.sqrt(5))/2,Ir=1/Bs,Xf=[new E(-Bs,Ir,0),new E(Bs,Ir,0),new E(-Ir,0,Bs),new E(Ir,0,Bs),new E(0,Bs,-Ir),new E(0,Bs,Ir),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class qf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eh,nh,ih),this._renderer.xr.enabled=sh,t.scissorTest=!1,hc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qr||t.mapping===to?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:Sa,format:ui,colorSpace:io,depthBuffer:!1},s=Yf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fx(r)),this._blurMaterial=Ox(r,t,e)}return s}_compileMaterial(t){const e=new Y(this._lodPlanes[0],t);this._renderer.compile(e,th)}_sceneToCubeUV(t,e,i,s){const a=new Rn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wf),h.toneMapping=ys,h.autoClear=!1;const p=new di({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new Y(new he,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Wf),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):x===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const M=this._cubeSize;hc(s,x*M,d>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Qr||t.mapping===to;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Y(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;hc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,th)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xf[(s-r-1)%Xf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Y(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*zs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):zs;m>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);const d=[];let x=0;for(let C=0;C<zs;++C){const P=C/_,w=Math.exp(-P*P/2);d.push(w),C===0?x+=w:C<m&&(x+=2*w)}for(let C=0;C<d.length;C++)d[C]=d[C]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const v=this._sizeLods[s],R=3*v*(s>M-Hr?s-M+Hr:0),A=4*(this._cubeSize-v);hc(e,R,A,3*v,2*v),c.setRenderTarget(e),c.render(u,th)}}function Fx(n){const t=[],e=[],i=[];let s=n;const r=n-Hr+1+Gf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Hr?c=Gf[o-n+Hr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,x=new Float32Array(_*g*p),M=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let A=0;A<p;A++){const C=A%3*2/3-1,P=A>2?0:-1,w=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];x.set(w,_*g*A),M.set(f,m*g*A);const S=[A,A,A,A,A,A];v.set(S,d*g*A)}const R=new Xe;R.setAttribute("position",new bn(x,_)),R.setAttribute("uv",new bn(M,m)),R.setAttribute("faceIndex",new bn(v,d)),t.push(R),s>Hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yf(n,t,e){const i=new er(n,t,e);return i.texture.mapping=Zc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ox(n,t,e){const i=new Float32Array(zs),s=new E(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function jf(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function $f(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Ku(){return`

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
	`}function Bx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ih||c===Dh,h=c===Qr||c===to;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new qf(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new qf(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function kx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Or("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function zx(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER)}function l(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let M=0,v=x.length;M<v;M+=3){const R=x[M+0],A=x[M+1],C=x[M+2];f.push(R,A,A,C,C,R)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const R=M+0,A=M+1,C=M+2;f.push(R,A,A,C,C,R)}}else return;const m=new(Z0(f)?sm:im)(f,1);m.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=p[x]*_[x];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Gx(n,t,e){const i=new WeakMap,s=new ve;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let S=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let R=a.attributes.position.count*v,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const C=new Float32Array(R*A*4*u),P=new tm(C,R,A,u);P.type=bi,P.needsUpdate=!0;const w=v*4;for(let L=0;L<u;L++){const k=d[L],O=x[L],W=M[L],j=R*A*4*L;for(let q=0;q<k.count;q++){const tt=q*w;g===!0&&(s.fromBufferAttribute(k,q),C[j+tt+0]=s.x,C[j+tt+1]=s.y,C[j+tt+2]=s.z,C[j+tt+3]=0),_===!0&&(s.fromBufferAttribute(O,q),C[j+tt+4]=s.x,C[j+tt+5]=s.y,C[j+tt+6]=s.z,C[j+tt+7]=0),m===!0&&(s.fromBufferAttribute(W,q),C[j+tt+8]=s.x,C[j+tt+9]=s.y,C[j+tt+10]=s.z,C[j+tt+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new at(R,A)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Wx(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Sm=new pn,Kf=new dm(1,1),bm=new tm,wm=new i_,Em=new am,Jf=[],Zf=[],Qf=new Float32Array(16),tp=new Float32Array(9),ep=new Float32Array(4);function Mo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function tl(n,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Xx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function $x(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ze(e,i))return;ep.set(i),n.uniformMatrix2fv(this.addr,!1,ep),Qe(e,i)}}function Kx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ze(e,i))return;tp.set(i),n.uniformMatrix3fv(this.addr,!1,tp),Qe(e,i)}}function Jx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ze(e,i))return;Qf.set(i),n.uniformMatrix4fv(this.addr,!1,Qf),Qe(e,i)}}function Zx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function t3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function e3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function n3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function i3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function s3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function r3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function o3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Kf.compareFunction=J0,r=Kf):r=Sm,e.setTexture2D(t||r,s)}function a3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wm,s)}function c3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Em,s)}function l3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bm,s)}function h3(n){switch(n){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return jx;case 35674:return $x;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return Zx;case 35667:case 35671:return Qx;case 35668:case 35672:return t3;case 35669:case 35673:return e3;case 5125:return n3;case 36294:return i3;case 36295:return s3;case 36296:return r3;case 35678:case 36198:case 36298:case 36306:case 35682:return o3;case 35679:case 36299:case 36307:return a3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return l3}}function u3(n,t){n.uniform1fv(this.addr,t)}function d3(n,t){const e=Mo(t,this.size,2);n.uniform2fv(this.addr,e)}function f3(n,t){const e=Mo(t,this.size,3);n.uniform3fv(this.addr,e)}function p3(n,t){const e=Mo(t,this.size,4);n.uniform4fv(this.addr,e)}function m3(n,t){const e=Mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function g3(n,t){const e=Mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _3(n,t){const e=Mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function v3(n,t){n.uniform1iv(this.addr,t)}function y3(n,t){n.uniform2iv(this.addr,t)}function x3(n,t){n.uniform3iv(this.addr,t)}function M3(n,t){n.uniform4iv(this.addr,t)}function S3(n,t){n.uniform1uiv(this.addr,t)}function b3(n,t){n.uniform2uiv(this.addr,t)}function w3(n,t){n.uniform3uiv(this.addr,t)}function E3(n,t){n.uniform4uiv(this.addr,t)}function T3(n,t,e){const i=this.cache,s=t.length,r=tl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sm,r[o])}function A3(n,t,e){const i=this.cache,s=t.length,r=tl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wm,r[o])}function R3(n,t,e){const i=this.cache,s=t.length,r=tl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Em,r[o])}function C3(n,t,e){const i=this.cache,s=t.length,r=tl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bm,r[o])}function P3(n){switch(n){case 5126:return u3;case 35664:return d3;case 35665:return f3;case 35666:return p3;case 35674:return m3;case 35675:return g3;case 35676:return _3;case 5124:case 35670:return v3;case 35667:case 35671:return y3;case 35668:case 35672:return x3;case 35669:case 35673:return M3;case 5125:return S3;case 36294:return b3;case 36295:return w3;case 36296:return E3;case 35678:case 36198:case 36298:case 36306:case 35682:return T3;case 35679:case 36299:case 36307:return A3;case 35680:case 36300:case 36308:case 36293:return R3;case 36289:case 36303:case 36311:case 36292:return C3}}class L3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=h3(e.type)}}class I3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P3(e.type)}}class D3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const rh=/(\w+)(\])?(\[|\.)?/g;function np(n,t){n.seq.push(t),n.map[t.id]=t}function U3(n,t,e){const i=n.name,s=i.length;for(rh.lastIndex=0;;){const r=rh.exec(i),o=rh.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){np(e,l===void 0?new L3(a,n,t):new I3(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new D3(a),np(e,u)),e=u}}}class Ac{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);U3(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function ip(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const N3=37297;let F3=0;function O3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const sp=new Gt;function B3(n){se._getMatrix(sp,se.workingColorSpace,n);const t=`mat3( ${sp.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Dc:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function rp(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+O3(n.getShaderSource(t),o)}else return s}function k3(n,t){const e=B3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z3(n,t){let e;switch(t){case m2:e="Linear";break;case g2:e="Reinhard";break;case _2:e="Cineon";break;case z0:e="ACESFilmic";break;case y2:e="AgX";break;case x2:e="Neutral";break;case v2:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const uc=new E;function H3(){se.getLuminanceCoefficients(uc);const n=uc.x.toFixed(4),t=uc.y.toFixed(4),e=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function G3(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W3(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ea(n){return n!==""}function op(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ap(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const X3=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(X3,Y3)}const q3=new Map;function Y3(n,t){let e=Xt[t];if(e===void 0){const i=q3.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hu(e)}const j3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(n){return n.replace(j3,$3)}function $3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===B0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===k0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function J3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qr:case to:t="ENVMAP_TYPE_CUBE";break;case Zc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z3(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case to:t="ENVMAP_MODE_REFRACTION";break}return t}function Q3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Iu:t="ENVMAP_BLENDING_MULTIPLY";break;case f2:t="ENVMAP_BLENDING_MIX";break;case p2:t="ENVMAP_BLENDING_ADD";break}return t}function tM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function eM(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=K3(e),l=J3(e),h=Z3(e),u=Q3(e),f=tM(e),p=V3(e),g=G3(r),_=s.createProgram();let m,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),d.length>0&&(d+=`
`)):(m=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),d=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?Xt.tonemapping_pars_fragment:"",e.toneMapping!==ys?z3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,k3("linearToOutputTexel",e.outputColorSpace),H3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),o=hu(o),o=op(o,e),o=ap(o,e),a=hu(a),a=op(a,e),a=ap(a,e),o=cp(o),a=cp(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=x+m+o,v=x+d+a,R=ip(s,s.VERTEX_SHADER,M),A=ip(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(R).trim(),W=s.getShaderInfoLog(A).trim();let j=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,A);else{const tt=rp(s,R,"vertex"),F=rp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+tt+`
`+F)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||W==="")&&(q=!1);q&&(L.diagnostics={runnable:j,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:W,prefix:d}})}s.deleteShader(R),s.deleteShader(A),P=new Ac(s,_),w=W3(s,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,N3)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}let nM=0;class iM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new sM(t),e.set(t,i)),i}}class sM{constructor(t){this.id=nM++,this.code=t,this.usedTimes=0}}function rM(n,t,e,i,s,r,o){const a=new em,c=new iM,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,S,L,k,O){const W=k.fog,j=O.geometry,q=w.isMeshStandardMaterial?k.environment:null,tt=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),F=tt&&tt.mapping===Zc?tt.image.height:null,K=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const ot=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,G=ot!==void 0?ot.length:0;let st=0;j.morphAttributes.position!==void 0&&(st=1),j.morphAttributes.normal!==void 0&&(st=2),j.morphAttributes.color!==void 0&&(st=3);let Mt,H,J,lt;if(K){const fe=Mi[K];Mt=fe.vertexShader,H=fe.fragmentShader}else Mt=w.vertexShader,H=w.fragmentShader,c.update(w),J=c.getVertexShaderID(w),lt=c.getFragmentShaderID(w);const nt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,Ht=O.isBatchedMesh===!0,de=!!w.map,jt=!!w.matcap,be=!!tt,I=!!w.aoMap,Xn=!!w.lightMap,Kt=!!w.bumpMap,Jt=!!w.normalMap,Pt=!!w.displacementMap,Se=!!w.emissiveMap,Lt=!!w.metalnessMap,T=!!w.roughnessMap,y=w.anisotropy>0,B=w.clearcoat>0,Z=w.dispersion>0,et=w.iridescence>0,$=w.sheen>0,Tt=w.transmission>0,dt=y&&!!w.anisotropyMap,_t=B&&!!w.clearcoatMap,te=B&&!!w.clearcoatNormalMap,rt=B&&!!w.clearcoatRoughnessMap,yt=et&&!!w.iridescenceMap,Nt=et&&!!w.iridescenceThicknessMap,Bt=$&&!!w.sheenColorMap,xt=$&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Wt=!!w.specularColorMap,Me=!!w.specularIntensityMap,D=Tt&&!!w.transmissionMap,ht=Tt&&!!w.thicknessMap,X=!!w.gradientMap,Q=!!w.alphaMap,pt=w.alphaTest>0,ft=!!w.alphaHash,Vt=!!w.extensions;let De=ys;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(De=n.toneMapping);const an={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:Mt,fragmentShader:H,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:lt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ht,batchingColor:Ht&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:io,alphaToCoverage:!!w.alphaToCoverage,map:de,matcap:jt,envMap:be,envMapMode:be&&tt.mapping,envMapCubeUVHeight:F,aoMap:I,lightMap:Xn,bumpMap:Kt,normalMap:Jt,displacementMap:f&&Pt,emissiveMap:Se,normalMapObjectSpace:Jt&&w.normalMapType===w2,normalMapTangentSpace:Jt&&w.normalMapType===zu,metalnessMap:Lt,roughnessMap:T,anisotropy:y,anisotropyMap:dt,clearcoat:B,clearcoatMap:_t,clearcoatNormalMap:te,clearcoatRoughnessMap:rt,dispersion:Z,iridescence:et,iridescenceMap:yt,iridescenceThicknessMap:Nt,sheen:$,sheenColorMap:Bt,sheenRoughnessMap:xt,specularMap:Zt,specularColorMap:Wt,specularIntensityMap:Me,transmission:Tt,transmissionMap:D,thicknessMap:ht,gradientMap:X,opaque:w.transparent===!1&&w.blending===Xr&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:pt,alphaHash:ft,combine:w.combine,mapUv:de&&_(w.map.channel),aoMapUv:I&&_(w.aoMap.channel),lightMapUv:Xn&&_(w.lightMap.channel),bumpMapUv:Kt&&_(w.bumpMap.channel),normalMapUv:Jt&&_(w.normalMap.channel),displacementMapUv:Pt&&_(w.displacementMap.channel),emissiveMapUv:Se&&_(w.emissiveMap.channel),metalnessMapUv:Lt&&_(w.metalnessMap.channel),roughnessMapUv:T&&_(w.roughnessMap.channel),anisotropyMapUv:dt&&_(w.anisotropyMap.channel),clearcoatMapUv:_t&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(w.sheenRoughnessMap.channel),specularMapUv:Zt&&_(w.specularMap.channel),specularColorMapUv:Wt&&_(w.specularColorMap.channel),specularIntensityMapUv:Me&&_(w.specularIntensityMap.channel),transmissionMapUv:D&&_(w.transmissionMap.channel),thicknessMapUv:ht&&_(w.thicknessMap.channel),alphaMapUv:Q&&_(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Jt||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(de||Q),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:mt,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:st,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:de&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===ge,decodeVideoTextureEmissive:Se&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Zn,flipSided:w.side===fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Vt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&w.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function d(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)S.push(L),S.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(x(S,w),M(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function x(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const S=g[w.type];let L;if(S){const k=Mi[S];L=m_.clone(k.uniforms)}else L=w.uniforms;return L}function R(w,S){let L;for(let k=0,O=h.length;k<O;k++){const W=h[k];if(W.cacheKey===S){L=W,++L.usedTimes;break}}return L===void 0&&(L=new eM(n,S,w,r),h.push(L)),L}function A(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function oM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function aM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function hp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function up(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,p,g,_,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,g,_,m){const d=o(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,_,m){const d=o(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||aM),i.length>1&&i.sort(f||hp),s.length>1&&s.sort(f||hp)}function h(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function cM(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new up,n.set(i,[o])):s>=r.length?(o=new up,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function lM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new Rt};break;case"SpotLight":e={position:new E,direction:new E,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new E,halfWidth:new E,halfHeight:new E};break}return n[t.id]=e,e}}}function hM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let uM=0;function dM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fM(n){const t=new lM,e=hM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new E);const s=new E,r=new ae,o=new ae;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,x=0,M=0,v=0,R=0,A=0,C=0;l.sort(dM);for(let w=0,S=l.length;w<S;w++){const L=l[w],k=L.color,O=L.intensity,W=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*O,u+=k.g*O,f+=k.b*O;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],O);C++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const tt=L.shadow,F=e.get(L);F.shadowIntensity=tt.intensity,F.shadowBias=tt.bias,F.shadowNormalBias=tt.normalBias,F.shadowRadius=tt.radius,F.shadowMapSize=tt.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=L.shadow.matrix,x++}i.directional[p]=q,p++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(k).multiplyScalar(O),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[_]=q;const tt=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,tt.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[_]=tt.matrix,L.castShadow){const F=e.get(L);F.shadowIntensity=tt.intensity,F.shadowBias=tt.bias,F.shadowNormalBias=tt.normalBias,F.shadowRadius=tt.radius,F.shadowMapSize=tt.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=j,v++}_++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(k).multiplyScalar(O),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const tt=L.shadow,F=e.get(L);F.shadowIntensity=tt.intensity,F.shadowBias=tt.bias,F.shadowNormalBias=tt.normalBias,F.shadowRadius=tt.radius,F.shadowMapSize=tt.mapSize,F.shadowCameraNear=tt.camera.near,F.shadowCameraFar=tt.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(O),q.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[d]=q,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==x||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==R||P.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=x,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=R,P.numLightProbes=C,i.version=uM++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){const M=l[d];if(M.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function dp(n){const t=new fM(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function pM(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new dp(n),t.set(s,[a])):r>=o.length?(a=new dp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const mM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gM=`uniform sampler2D shadow_pass;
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
}`;function _M(n,t,e){let i=new Wu;const s=new at,r=new at,o=new ve,a=new z_({depthPacking:b2}),c=new H_,l={},h=e.maxTextureSize,u={[Ss]:fn,[fn]:Ss,[Zn]:Zn},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:mM,fragmentShader:gM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Xe;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Y(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=B0;let d=this.type;this.render=function(A,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(vs),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=d!==Gi&&this.type===Gi,W=d===Gi&&this.type!==Gi;for(let j=0,q=A.length;j<q;j++){const tt=A[j],F=tt.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const K=F.getFrameExtents();if(s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||O===!0||W===!0){const G=this.type!==Gi?{minFilter:On,magFilter:On}:{};F.map!==null&&F.map.dispose(),F.map=new er(s.x,s.y,G),F.map.texture.name=tt.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const ot=F.getViewportCount();for(let G=0;G<ot;G++){const st=F.getViewport(G);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),k.viewport(o),F.updateMatrices(tt,G),i=F.getFrustum(),v(C,P,F.camera,tt,this.type)}F.isPointLightShadow!==!0&&this.type===Gi&&x(F,P),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(w,S,L)};function x(A,C){const P=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new er(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,P,f,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,P,p,_,null)}function M(A,C,P,w){let S=null;const L=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=S.uuid,O=C.uuid;let W=l[k];W===void 0&&(W={},l[k]=W);let j=W[O];j===void 0&&(j=S.clone(),W[O]=j,C.addEventListener("dispose",R)),S=j}if(S.visible=C.visible,S.wireframe=C.wireframe,w===Gi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=n.properties.get(S);k.light=P}return S}function v(A,C,P,w,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Gi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const O=t.update(A),W=A.material;if(Array.isArray(W)){const j=O.groups;for(let q=0,tt=j.length;q<tt;q++){const F=j[q],K=W[F.materialIndex];if(K&&K.visible){const ot=M(A,K,w,S);A.onBeforeShadow(n,A,C,P,O,ot,F),n.renderBufferDirect(P,null,O,ot,A,F),A.onAfterShadow(n,A,C,P,O,ot,F)}}}else if(W.visible){const j=M(A,W,w,S);A.onBeforeShadow(n,A,C,P,O,j,null),n.renderBufferDirect(P,null,O,j,A,null),A.onAfterShadow(n,A,C,P,O,j,null)}}const k=A.children;for(let O=0,W=k.length;O<W;O++)v(k[O],C,P,w,S)}function R(A){A.target.removeEventListener("dispose",R);for(const P in l){const w=l[P],S=A.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const vM={[Eh]:Th,[Ah]:Ph,[Rh]:Lh,[Zr]:Ch,[Th]:Eh,[Ph]:Ah,[Lh]:Rh,[Ch]:Zr};function yM(n,t){function e(){let D=!1;const ht=new ve;let X=null;const Q=new ve(0,0,0,0);return{setMask:function(pt){X!==pt&&!D&&(n.colorMask(pt,pt,pt,pt),X=pt)},setLocked:function(pt){D=pt},setClear:function(pt,ft,Vt,De,an){an===!0&&(pt*=De,ft*=De,Vt*=De),ht.set(pt,ft,Vt,De),Q.equals(ht)===!1&&(n.clearColor(pt,ft,Vt,De),Q.copy(ht))},reset:function(){D=!1,X=null,Q.set(-1,0,0,0)}}}function i(){let D=!1,ht=!1,X=null,Q=null,pt=null;return{setReversed:function(ft){if(ht!==ft){const Vt=t.get("EXT_clip_control");ht?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const De=pt;pt=null,this.setClear(De)}ht=ft},getReversed:function(){return ht},setTest:function(ft){ft?nt(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(ft){X!==ft&&!D&&(n.depthMask(ft),X=ft)},setFunc:function(ft){if(ht&&(ft=vM[ft]),Q!==ft){switch(ft){case Eh:n.depthFunc(n.NEVER);break;case Th:n.depthFunc(n.ALWAYS);break;case Ah:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case Rh:n.depthFunc(n.EQUAL);break;case Ch:n.depthFunc(n.GEQUAL);break;case Ph:n.depthFunc(n.GREATER);break;case Lh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ft}},setLocked:function(ft){D=ft},setClear:function(ft){pt!==ft&&(ht&&(ft=1-ft),n.clearDepth(ft),pt=ft)},reset:function(){D=!1,X=null,Q=null,pt=null,ht=!1}}}function s(){let D=!1,ht=null,X=null,Q=null,pt=null,ft=null,Vt=null,De=null,an=null;return{setTest:function(fe){D||(fe?nt(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(fe){ht!==fe&&!D&&(n.stencilMask(fe),ht=fe)},setFunc:function(fe,si,Fi){(X!==fe||Q!==si||pt!==Fi)&&(n.stencilFunc(fe,si,Fi),X=fe,Q=si,pt=Fi)},setOp:function(fe,si,Fi){(ft!==fe||Vt!==si||De!==Fi)&&(n.stencilOp(fe,si,Fi),ft=fe,Vt=si,De=Fi)},setLocked:function(fe){D=fe},setClear:function(fe){an!==fe&&(n.clearStencil(fe),an=fe)},reset:function(){D=!1,ht=null,X=null,Q=null,pt=null,ft=null,Vt=null,De=null,an=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,M=null,v=null,R=null,A=null,C=new Rt(0,0,0),P=0,w=!1,S=null,L=null,k=null,O=null,W=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,tt=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(F)[1]),q=tt>=1):F.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),q=tt>=2);let K=null,ot={};const G=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),Mt=new ve().fromArray(G),H=new ve().fromArray(st);function J(D,ht,X,Q){const pt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(D,ft),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<X;Vt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(ht+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return ft}const lt={};lt[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(Zr),Kt(!1),Jt(rf),nt(n.CULL_FACE),I(vs);function nt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function mt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ft(D,ht){return u[D]!==ht?(n.bindFramebuffer(D,ht),u[D]=ht,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Ht(D,ht){let X=p,Q=!1;if(D){X=f.get(ht),X===void 0&&(X=[],f.set(ht,X));const pt=D.textures;if(X.length!==pt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Vt=pt.length;ft<Vt;ft++)X[ft]=n.COLOR_ATTACHMENT0+ft;X.length=pt.length,Q=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,Q=!0);Q&&n.drawBuffers(X)}function de(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const jt={[ks]:n.FUNC_ADD,[K1]:n.FUNC_SUBTRACT,[J1]:n.FUNC_REVERSE_SUBTRACT};jt[Z1]=n.MIN,jt[Q1]=n.MAX;const be={[t2]:n.ZERO,[e2]:n.ONE,[n2]:n.SRC_COLOR,[bh]:n.SRC_ALPHA,[c2]:n.SRC_ALPHA_SATURATE,[o2]:n.DST_COLOR,[s2]:n.DST_ALPHA,[i2]:n.ONE_MINUS_SRC_COLOR,[wh]:n.ONE_MINUS_SRC_ALPHA,[a2]:n.ONE_MINUS_DST_COLOR,[r2]:n.ONE_MINUS_DST_ALPHA,[l2]:n.CONSTANT_COLOR,[h2]:n.ONE_MINUS_CONSTANT_COLOR,[u2]:n.CONSTANT_ALPHA,[d2]:n.ONE_MINUS_CONSTANT_ALPHA};function I(D,ht,X,Q,pt,ft,Vt,De,an,fe){if(D===vs){_===!0&&(mt(n.BLEND),_=!1);return}if(_===!1&&(nt(n.BLEND),_=!0),D!==$1){if(D!==m||fe!==w){if((d!==ks||v!==ks)&&(n.blendEquation(n.FUNC_ADD),d=ks,v=ks),fe)switch(D){case Xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.ONE,n.ONE);break;case of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case af:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,M=null,R=null,A=null,C.set(0,0,0),P=0,m=D,w=fe}return}pt=pt||ht,ft=ft||X,Vt=Vt||Q,(ht!==d||pt!==v)&&(n.blendEquationSeparate(jt[ht],jt[pt]),d=ht,v=pt),(X!==x||Q!==M||ft!==R||Vt!==A)&&(n.blendFuncSeparate(be[X],be[Q],be[ft],be[Vt]),x=X,M=Q,R=ft,A=Vt),(De.equals(C)===!1||an!==P)&&(n.blendColor(De.r,De.g,De.b,an),C.copy(De),P=an),m=D,w=!1}function Xn(D,ht){D.side===Zn?mt(n.CULL_FACE):nt(n.CULL_FACE);let X=D.side===fn;ht&&(X=!X),Kt(X),D.blending===Xr&&D.transparent===!1?I(vs):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const Q=D.stencilWrite;a.setTest(Q),Q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function Jt(D){D!==Y1?(nt(n.CULL_FACE),D!==L&&(D===rf?n.cullFace(n.BACK):D===j1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),L=D}function Pt(D){D!==k&&(q&&n.lineWidth(D),k=D)}function Se(D,ht,X){D?(nt(n.POLYGON_OFFSET_FILL),(O!==ht||W!==X)&&(n.polygonOffset(ht,X),O=ht,W=X)):mt(n.POLYGON_OFFSET_FILL)}function Lt(D){D?nt(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function T(D){D===void 0&&(D=n.TEXTURE0+j-1),K!==D&&(n.activeTexture(D),K=D)}function y(D,ht,X){X===void 0&&(K===null?X=n.TEXTURE0+j-1:X=K);let Q=ot[X];Q===void 0&&(Q={type:void 0,texture:void 0},ot[X]=Q),(Q.type!==D||Q.texture!==ht)&&(K!==X&&(n.activeTexture(X),K=X),n.bindTexture(D,ht||lt[D]),Q.type=D,Q.texture=ht)}function B(){const D=ot[K];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(D){Mt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Mt.copy(D))}function xt(D){H.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),H.copy(D))}function Zt(D,ht){let X=l.get(ht);X===void 0&&(X=new WeakMap,l.set(ht,X));let Q=X.get(D);Q===void 0&&(Q=n.getUniformBlockIndex(ht,D.name),X.set(D,Q))}function Wt(D,ht){const Q=l.get(ht).get(D);c.get(ht)!==Q&&(n.uniformBlockBinding(ht,Q,D.__bindingPointIndex),c.set(ht,Q))}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,ot={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,M=null,v=null,R=null,A=null,C=new Rt(0,0,0),P=0,w=!1,S=null,L=null,k=null,O=null,W=null,Mt.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:mt,bindFramebuffer:Ft,drawBuffers:Ht,useProgram:de,setBlending:I,setMaterial:Xn,setFlipSided:Kt,setCullFace:Jt,setLineWidth:Pt,setPolygonOffset:Se,setScissorTest:Lt,activeTexture:T,bindTexture:y,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:et,texImage2D:yt,texImage3D:Nt,updateUBOMapping:Zt,uniformBlockBinding:Wt,texStorage2D:te,texStorage3D:rt,texSubImage2D:$,texSubImage3D:Tt,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Bt,viewport:xt,reset:Me}}function xM(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return p?new OffscreenCanvas(T,y):Nc("canvas")}function _(T,y,B){let Z=1;const et=Lt(T);if((et.width>B||et.height>B)&&(Z=B/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(Z*et.width),Tt=Math.floor(Z*et.height);u===void 0&&(u=g($,Tt));const dt=y?g($,Tt):u;return dt.width=$,dt.height=Tt,dt.getContext("2d").drawImage(T,0,0,$,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Tt+")."),dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){n.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,y,B,Z,et=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=y;if(y===n.RED&&(B===n.FLOAT&&($=n.R32F),B===n.HALF_FLOAT&&($=n.R16F),B===n.UNSIGNED_BYTE&&($=n.R8)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.R8UI),B===n.UNSIGNED_SHORT&&($=n.R16UI),B===n.UNSIGNED_INT&&($=n.R32UI),B===n.BYTE&&($=n.R8I),B===n.SHORT&&($=n.R16I),B===n.INT&&($=n.R32I)),y===n.RG&&(B===n.FLOAT&&($=n.RG32F),B===n.HALF_FLOAT&&($=n.RG16F),B===n.UNSIGNED_BYTE&&($=n.RG8)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RG8UI),B===n.UNSIGNED_SHORT&&($=n.RG16UI),B===n.UNSIGNED_INT&&($=n.RG32UI),B===n.BYTE&&($=n.RG8I),B===n.SHORT&&($=n.RG16I),B===n.INT&&($=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGB8UI),B===n.UNSIGNED_SHORT&&($=n.RGB16UI),B===n.UNSIGNED_INT&&($=n.RGB32UI),B===n.BYTE&&($=n.RGB8I),B===n.SHORT&&($=n.RGB16I),B===n.INT&&($=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGBA8UI),B===n.UNSIGNED_SHORT&&($=n.RGBA16UI),B===n.UNSIGNED_INT&&($=n.RGBA32UI),B===n.BYTE&&($=n.RGBA8I),B===n.SHORT&&($=n.RGBA16I),B===n.INT&&($=n.RGBA32I)),y===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),y===n.RGBA){const Tt=et?Dc:se.getTransfer(Z);B===n.FLOAT&&($=n.RGBA32F),B===n.HALF_FLOAT&&($=n.RGBA16F),B===n.UNSIGNED_BYTE&&($=Tt===ge?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(T,y){let B;return T?y===null||y===tr||y===eo?B=n.DEPTH24_STENCIL8:y===bi?B=n.DEPTH32F_STENCIL8:y===ma&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===tr||y===eo?B=n.DEPTH_COMPONENT24:y===bi?B=n.DEPTH_COMPONENT32F:y===ma&&(B=n.DEPTH_COMPONENT16),B}function R(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==On&&T.minFilter!==Si?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function A(T){const y=T.target;y.removeEventListener("dispose",A),P(y),y.isVideoTexture&&h.delete(y)}function C(T){const y=T.target;y.removeEventListener("dispose",C),S(y)}function P(T){const y=i.get(T);if(y.__webglInit===void 0)return;const B=T.source,Z=f.get(B);if(Z){const et=Z[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&w(T),Object.keys(Z).length===0&&f.delete(B)}i.remove(T)}function w(T){const y=i.get(T);n.deleteTexture(y.__webglTexture);const B=T.source,Z=f.get(B);delete Z[y.__cacheKey],o.memory.textures--}function S(T){const y=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let et=0;et<y.__webglFramebuffer[Z].length;et++)n.deleteFramebuffer(y.__webglFramebuffer[Z][et]);else n.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[Z]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const B=T.textures;for(let Z=0,et=B.length;Z<et;Z++){const $=i.get(B[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(B[Z])}i.remove(T)}let L=0;function k(){L=0}function O(){const T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function W(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function j(T,y){const B=i.get(T);if(T.isVideoTexture&&Pt(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(B,T,y);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function q(T,y){const B=i.get(T);if(T.version>0&&B.__version!==T.version){H(B,T,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function tt(T,y){const B=i.get(T);if(T.version>0&&B.__version!==T.version){H(B,T,y);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function F(T,y){const B=i.get(T);if(T.version>0&&B.__version!==T.version){J(B,T,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}const K={[Ti]:n.REPEAT,[Hs]:n.CLAMP_TO_EDGE,[Uh]:n.MIRRORED_REPEAT},ot={[On]:n.NEAREST,[M2]:n.NEAREST_MIPMAP_NEAREST,[Fa]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[Vs]:n.LINEAR_MIPMAP_LINEAR},G={[E2]:n.NEVER,[L2]:n.ALWAYS,[T2]:n.LESS,[J0]:n.LEQUAL,[A2]:n.EQUAL,[P2]:n.GEQUAL,[R2]:n.GREATER,[C2]:n.NOTEQUAL};function st(T,y){if(y.type===bi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Si||y.magFilter===Tl||y.magFilter===Fa||y.magFilter===Vs||y.minFilter===Si||y.minFilter===Tl||y.minFilter===Fa||y.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,K[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,K[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,K[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ot[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ot[y.minFilter]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,G[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===On||y.minFilter!==Fa&&y.minFilter!==Vs||y.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Mt(T,y){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",A));const Z=y.source;let et=f.get(Z);et===void 0&&(et={},f.set(Z,et));const $=W(y);if($!==T.__cacheKey){et[$]===void 0&&(et[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),et[$].usedTimes++;const Tt=et[T.__cacheKey];Tt!==void 0&&(et[T.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(y)),T.__cacheKey=$,T.__webglTexture=et[$].texture}return B}function H(T,y,B){let Z=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=n.TEXTURE_3D);const et=Mt(T,y),$=y.source;e.bindTexture(Z,T.__webglTexture,n.TEXTURE0+B);const Tt=i.get($);if($.version!==Tt.__version||et===!0){e.activeTexture(n.TEXTURE0+B);const dt=se.getPrimaries(se.workingColorSpace),_t=y.colorSpace===ms?null:se.getPrimaries(y.colorSpace),te=y.colorSpace===ms||dt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let rt=_(y.image,!1,s.maxTextureSize);rt=Se(y,rt);const yt=r.convert(y.format,y.colorSpace),Nt=r.convert(y.type);let Bt=M(y.internalFormat,yt,Nt,y.colorSpace,y.isVideoTexture);st(Z,y);let xt;const Zt=y.mipmaps,Wt=y.isVideoTexture!==!0,Me=Tt.__version===void 0||et===!0,D=$.dataReady,ht=R(y,rt);if(y.isDepthTexture)Bt=v(y.format===no,y.type),Me&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Bt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,rt.width,rt.height,0,yt,Nt,null));else if(y.isDataTexture)if(Zt.length>0){Wt&&Me&&e.texStorage2D(n.TEXTURE_2D,ht,Bt,Zt[0].width,Zt[0].height);for(let X=0,Q=Zt.length;X<Q;X++)xt=Zt[X],Wt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,yt,Nt,xt.data):e.texImage2D(n.TEXTURE_2D,X,Bt,xt.width,xt.height,0,yt,Nt,xt.data);y.generateMipmaps=!1}else Wt?(Me&&e.texStorage2D(n.TEXTURE_2D,ht,Bt,rt.width,rt.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,yt,Nt,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Bt,rt.width,rt.height,0,yt,Nt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Wt&&Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,Bt,Zt[0].width,Zt[0].height,rt.depth);for(let X=0,Q=Zt.length;X<Q;X++)if(xt=Zt[X],y.format!==ui)if(yt!==null)if(Wt){if(D)if(y.layerUpdates.size>0){const pt=Vf(xt.width,xt.height,y.format,y.type);for(const ft of y.layerUpdates){const Vt=xt.data.subarray(ft*pt/xt.data.BYTES_PER_ELEMENT,(ft+1)*pt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ft,xt.width,xt.height,1,yt,Vt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,rt.depth,yt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Bt,xt.width,xt.height,rt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,rt.depth,yt,Nt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Bt,xt.width,xt.height,rt.depth,0,yt,Nt,xt.data)}else{Wt&&Me&&e.texStorage2D(n.TEXTURE_2D,ht,Bt,Zt[0].width,Zt[0].height);for(let X=0,Q=Zt.length;X<Q;X++)xt=Zt[X],y.format!==ui?yt!==null?Wt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Bt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,yt,Nt,xt.data):e.texImage2D(n.TEXTURE_2D,X,Bt,xt.width,xt.height,0,yt,Nt,xt.data)}else if(y.isDataArrayTexture)if(Wt){if(Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,Bt,rt.width,rt.height,rt.depth),D)if(y.layerUpdates.size>0){const X=Vf(rt.width,rt.height,y.format,y.type);for(const Q of y.layerUpdates){const pt=rt.data.subarray(Q*X/rt.data.BYTES_PER_ELEMENT,(Q+1)*X/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,yt,Nt,pt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,yt,Nt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,rt.width,rt.height,rt.depth,0,yt,Nt,rt.data);else if(y.isData3DTexture)Wt?(Me&&e.texStorage3D(n.TEXTURE_3D,ht,Bt,rt.width,rt.height,rt.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,yt,Nt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,rt.width,rt.height,rt.depth,0,yt,Nt,rt.data);else if(y.isFramebufferTexture){if(Me)if(Wt)e.texStorage2D(n.TEXTURE_2D,ht,Bt,rt.width,rt.height);else{let X=rt.width,Q=rt.height;for(let pt=0;pt<ht;pt++)e.texImage2D(n.TEXTURE_2D,pt,Bt,X,Q,0,yt,Nt,null),X>>=1,Q>>=1}}else if(Zt.length>0){if(Wt&&Me){const X=Lt(Zt[0]);e.texStorage2D(n.TEXTURE_2D,ht,Bt,X.width,X.height)}for(let X=0,Q=Zt.length;X<Q;X++)xt=Zt[X],Wt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,yt,Nt,xt):e.texImage2D(n.TEXTURE_2D,X,Bt,yt,Nt,xt);y.generateMipmaps=!1}else if(Wt){if(Me){const X=Lt(rt);e.texStorage2D(n.TEXTURE_2D,ht,Bt,X.width,X.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Nt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,yt,Nt,rt);m(y)&&d(Z),Tt.__version=$.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function J(T,y,B){if(y.image.length!==6)return;const Z=Mt(T,y),et=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+B);const $=i.get(et);if(et.version!==$.__version||Z===!0){e.activeTexture(n.TEXTURE0+B);const Tt=se.getPrimaries(se.workingColorSpace),dt=y.colorSpace===ms?null:se.getPrimaries(y.colorSpace),_t=y.colorSpace===ms||Tt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const te=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,yt=[];for(let Q=0;Q<6;Q++)!te&&!rt?yt[Q]=_(y.image[Q],!0,s.maxCubemapSize):yt[Q]=rt?y.image[Q].image:y.image[Q],yt[Q]=Se(y,yt[Q]);const Nt=yt[0],Bt=r.convert(y.format,y.colorSpace),xt=r.convert(y.type),Zt=M(y.internalFormat,Bt,xt,y.colorSpace),Wt=y.isVideoTexture!==!0,Me=$.__version===void 0||Z===!0,D=et.dataReady;let ht=R(y,Nt);st(n.TEXTURE_CUBE_MAP,y);let X;if(te){Wt&&Me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Zt,Nt.width,Nt.height);for(let Q=0;Q<6;Q++){X=yt[Q].mipmaps;for(let pt=0;pt<X.length;pt++){const ft=X[pt];y.format!==ui?Bt!==null?Wt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ft.width,ft.height,Bt,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Zt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ft.width,ft.height,Bt,xt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Zt,ft.width,ft.height,0,Bt,xt,ft.data)}}}else{if(X=y.mipmaps,Wt&&Me){X.length>0&&ht++;const Q=Lt(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Zt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){Wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,yt[Q].width,yt[Q].height,Bt,xt,yt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,yt[Q].width,yt[Q].height,0,Bt,xt,yt[Q].data);for(let pt=0;pt<X.length;pt++){const Vt=X[pt].image[Q].image;Wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Vt.width,Vt.height,Bt,xt,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Zt,Vt.width,Vt.height,0,Bt,xt,Vt.data)}}else{Wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Bt,xt,yt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,Bt,xt,yt[Q]);for(let pt=0;pt<X.length;pt++){const ft=X[pt];Wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Bt,xt,ft.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Zt,Bt,xt,ft.image[Q])}}}m(y)&&d(n.TEXTURE_CUBE_MAP),$.__version=et.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function lt(T,y,B,Z,et,$){const Tt=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),_t=M(B.internalFormat,Tt,dt,B.colorSpace),te=i.get(y),rt=i.get(B);if(rt.__renderTarget=y,!te.__hasExternalTextures){const yt=Math.max(1,y.width>>$),Nt=Math.max(1,y.height>>$);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,$,_t,yt,Nt,y.depth,0,Tt,dt,null):e.texImage2D(et,$,_t,yt,Nt,0,Tt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),Jt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,et,rt.__webglTexture,0,Kt(y)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,et,rt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(T,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){const Z=y.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,$=v(y.stencilBuffer,et),Tt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=Kt(y);Jt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,$,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,T)}else{const Z=y.textures;for(let et=0;et<Z.length;et++){const $=Z[et],Tt=r.convert($.format,$.colorSpace),dt=r.convert($.type),_t=M($.internalFormat,Tt,dt,$.colorSpace),te=Kt(y);B&&Jt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,_t,y.width,y.height):Jt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,_t,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,_t,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(y.depthTexture);Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),j(y.depthTexture,0);const et=Z.__webglTexture,$=Kt(y);if(y.depthTexture.format===qr)Jt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(y.depthTexture.format===no)Jt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ft(T){const y=i.get(T),B=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){const et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=Z}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");mt(y.__webglFramebuffer,T)}else if(B){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=n.createRenderbuffer(),nt(y.__webglDepthbuffer[Z],T,!1);else{const et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),nt(y.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(T,y,B){const Z=i.get(T);y!==void 0&&lt(Z.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ft(T)}function de(T){const y=T.texture,B=i.get(T),Z=i.get(y);T.addEventListener("dispose",C);const et=T.textures,$=T.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=y.version,o.memory.textures++),$){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let _t=0;_t<y.mipmaps.length;_t++)B.__webglFramebuffer[dt][_t]=n.createFramebuffer()}else B.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<y.mipmaps.length;dt++)B.__webglFramebuffer[dt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let dt=0,_t=et.length;dt<_t;dt++){const te=i.get(et[dt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Jt(T)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){const _t=et[dt];B.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);const te=r.convert(_t.format,_t.colorSpace),rt=r.convert(_t.type),yt=M(_t.internalFormat,te,rt,_t.colorSpace,T.isXRRenderTarget===!0),Nt=Kt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,yt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),st(n.TEXTURE_CUBE_MAP,y);for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0)for(let _t=0;_t<y.mipmaps.length;_t++)lt(B.__webglFramebuffer[dt][_t],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else lt(B.__webglFramebuffer[dt],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(y)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let dt=0,_t=et.length;dt<_t;dt++){const te=et[dt],rt=i.get(te);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),st(n.TEXTURE_2D,te),lt(B.__webglFramebuffer,T,te,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),m(te)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,Z.__webglTexture),st(dt,y),y.mipmaps&&y.mipmaps.length>0)for(let _t=0;_t<y.mipmaps.length;_t++)lt(B.__webglFramebuffer[_t],T,y,n.COLOR_ATTACHMENT0,dt,_t);else lt(B.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,dt,0);m(y)&&d(dt),e.unbindTexture()}T.depthBuffer&&Ft(T)}function jt(T){const y=T.textures;for(let B=0,Z=y.length;B<Z;B++){const et=y[B];if(m(et)){const $=x(T),Tt=i.get(et).__webglTexture;e.bindTexture($,Tt),d($),e.unbindTexture()}}}const be=[],I=[];function Xn(T){if(T.samples>0){if(Jt(T)===!1){const y=T.textures,B=T.width,Z=T.height;let et=n.COLOR_BUFFER_BIT;const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(T),dt=y.length>1;if(dt)for(let _t=0;_t<y.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let _t=0;_t<y.length;_t++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);const te=i.get(y[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,B,Z,0,0,B,Z,et,n.NEAREST),c===!0&&(be.length=0,I.length=0,be.push(n.COLOR_ATTACHMENT0+_t),T.depthBuffer&&T.resolveDepthBuffer===!1&&(be.push($),I.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<y.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);const te=i.get(y[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Kt(T){return Math.min(s.maxSamples,T.samples)}function Jt(T){const y=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pt(T){const y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Se(T,y){const B=T.colorSpace,Z=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==io&&B!==ms&&(se.getTransfer(B)===ge?(Z!==ui||et!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function Lt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=tt,this.setTextureCube=F,this.rebindTextures=Ht,this.setupRenderTarget=de,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Xn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Jt}function MM(n,t){function e(i,s=ms){let r;const o=se.getTransfer(s);if(i===$i)return n.UNSIGNED_BYTE;if(i===Uu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===W0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===V0)return n.BYTE;if(i===G0)return n.SHORT;if(i===ma)return n.UNSIGNED_SHORT;if(i===Du)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Sa)return n.HALF_FLOAT;if(i===X0)return n.ALPHA;if(i===q0)return n.RGB;if(i===ui)return n.RGBA;if(i===Y0)return n.LUMINANCE;if(i===j0)return n.LUMINANCE_ALPHA;if(i===qr)return n.DEPTH_COMPONENT;if(i===no)return n.DEPTH_STENCIL;if(i===Fu)return n.RED;if(i===Ou)return n.RED_INTEGER;if(i===$0)return n.RG;if(i===Bu)return n.RG_INTEGER;if(i===ku)return n.RGBA_INTEGER;if(i===Sc||i===bc||i===wc||i===Ec)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nh||i===Fh||i===Oh||i===Bh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===zh||i===Hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kh||i===zh)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vh||i===Gh||i===Wh||i===Xh||i===qh||i===Yh||i===jh||i===$h||i===Kh||i===Jh||i===Zh||i===Qh||i===tu||i===eu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$h)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tc||i===nu||i===iu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Tc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===K0||i===su||i===ru||i===ou)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===eo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const SM={type:"move"};class oh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(SM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new _e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const bM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wM=`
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

}`;class EM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ri({vertexShader:bM,fragmentShader:wM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TM extends yo{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const _=new EM,m=e.getContextAttributes();let d=null,x=null;const M=[],v=[],R=new at;let A=null;const C=new Rn;C.viewport=new ve;const P=new Rn;P.viewport=new ve;const w=[C,P],S=new Y_;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=M[H];return J===void 0&&(J=new oh,M[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=M[H];return J===void 0&&(J=new oh,M[H]=J),J.getGripSpace()},this.getHand=function(H){let J=M[H];return J===void 0&&(J=new oh,M[H]=J),J.getHandSpace()};function O(H){const J=v.indexOf(H.inputSource);if(J===-1)return;const lt=M[J];lt!==void 0&&(lt.update(H.inputSource,H.frame,l||o),lt.dispatchEvent({type:H.type,data:H.inputSource}))}function W(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let H=0;H<M.length;H++){const J=v[H];J!==null&&(v[H]=null,M[H].disconnect(J))}L=null,k=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,x=null,Mt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new er(p.framebufferWidth,p.framebufferHeight,{format:ui,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,lt=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=m.stencil?no:qr,lt=m.stencil?eo:tr);const mt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new er(f.textureWidth,f.textureHeight,{format:ui,type:$i,depthTexture:new dm(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(H){for(let J=0;J<H.removed.length;J++){const lt=H.removed[J],nt=v.indexOf(lt);nt>=0&&(v[nt]=null,M[nt].disconnect(lt))}for(let J=0;J<H.added.length;J++){const lt=H.added[J];let nt=v.indexOf(lt);if(nt===-1){for(let Ft=0;Ft<M.length;Ft++)if(Ft>=v.length){v.push(lt),nt=Ft;break}else if(v[Ft]===null){v[Ft]=lt,nt=Ft;break}if(nt===-1)break}const mt=M[nt];mt&&mt.connect(lt)}}const q=new E,tt=new E;function F(H,J,lt){q.setFromMatrixPosition(J.matrixWorld),tt.setFromMatrixPosition(lt.matrixWorld);const nt=q.distanceTo(tt),mt=J.projectionMatrix.elements,Ft=lt.projectionMatrix.elements,Ht=mt[14]/(mt[10]-1),de=mt[14]/(mt[10]+1),jt=(mt[9]+1)/mt[5],be=(mt[9]-1)/mt[5],I=(mt[8]-1)/mt[0],Xn=(Ft[8]+1)/Ft[0],Kt=Ht*I,Jt=Ht*Xn,Pt=nt/(-I+Xn),Se=Pt*-I;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Se),H.translateZ(Pt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),mt[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Lt=Ht+Pt,T=de+Pt,y=Kt-Se,B=Jt+(nt-Se),Z=jt*de/T*Lt,et=be*de/T*Lt;H.projectionMatrix.makePerspective(y,B,Z,et,Lt,T),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function K(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let J=H.near,lt=H.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(lt=_.depthFar)),S.near=P.near=C.near=J,S.far=P.far=C.far=lt,(L!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,k=S.far),C.layers.mask=H.layers.mask|2,P.layers.mask=H.layers.mask|4,S.layers.mask=C.layers.mask|P.layers.mask;const nt=H.parent,mt=S.cameras;K(S,nt);for(let Ft=0;Ft<mt.length;Ft++)K(mt[Ft],nt);mt.length===2?F(S,C,P):S.projectionMatrix.copy(C.projectionMatrix),ot(H,S,nt)};function ot(H,J,lt){lt===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(lt.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=so*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let G=null;function st(H,J){if(h=J.getViewerPose(l||o),g=J,h!==null){const lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let nt=!1;lt.length!==S.cameras.length&&(S.cameras.length=0,nt=!0);for(let Ft=0;Ft<lt.length;Ft++){const Ht=lt[Ft];let de=null;if(p!==null)de=p.getViewport(Ht);else{const be=u.getViewSubImage(f,Ht);de=be.viewport,Ft===0&&(t.setRenderTargetTextures(x,be.colorTexture,f.ignoreDepthValues?void 0:be.depthStencilTexture),t.setRenderTarget(x))}let jt=w[Ft];jt===void 0&&(jt=new Rn,jt.layers.enable(Ft),jt.viewport=new ve,w[Ft]=jt),jt.matrix.fromArray(Ht.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Ht.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(de.x,de.y,de.width,de.height),Ft===0&&(S.matrix.copy(jt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),nt===!0&&S.cameras.push(jt)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")){const Ft=u.getDepthInformation(lt[0]);Ft&&Ft.isValid&&Ft.texture&&_.init(t,Ft,s.renderState)}}for(let lt=0;lt<M.length;lt++){const nt=v[lt],mt=M[lt];nt!==null&&mt!==void 0&&mt.update(nt,J,l||o)}G&&G(H,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const Mt=new Mm;Mt.setAnimationLoop(st),this.setAnimationLoop=function(H){G=H},this.dispose=function(){}}}const Us=new pi,AM=new ae;function RM(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,rm(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,x,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,x,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===fn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===fn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const x=t.get(d),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,Us.copy(v),Us.x*=-1,Us.y*=-1,Us.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),m.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(Us)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,x,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===fn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const x=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function CM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;i.uniformBlockBinding(x,v)}function l(x,M){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const R=M.program;i.updateUBOMapping(x,R);const A=t.render.frame;r[x.id]!==A&&(f(x),r[x.id]=A)}function h(x){const M=u();x.__bindingPointIndex=M;const v=n.createBuffer(),R=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=s[x.id],v=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,C=v.length;A<C;A++){const P=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,S=P.length;w<S;w++){const L=P[w];if(p(L,A,w,R)===!0){const k=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let j=0;j<O.length;j++){const q=O[j],tt=_(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,k+W,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,W),W+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,M,v,R){const A=x.value,C=M+"_"+v;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{const P=R[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return R[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(x){const M=x.uniforms;let v=0;const R=16;for(let C=0,P=M.length;C<P;C++){const w=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,L=w.length;S<L;S++){const k=w[S],O=Array.isArray(k.value)?k.value:[k.value];for(let W=0,j=O.length;W<j;W++){const q=O[W],tt=_(q),F=v%R,K=F%tt.boundary,ot=F+K;v+=K,ot!==0&&R-ot<tt.storage&&(v+=R-ot),k.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=tt.storage}}}const A=v%R;return A>0&&(v+=R-A),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}class PM{constructor(t={}){const{canvas:e=j2(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=ys,this.toneMappingExposure=1;const v=this;let R=!1,A=0,C=0,P=null,w=-1,S=null;const L=new ve,k=new ve;let O=null;const W=new Rt(0);let j=0,q=e.width,tt=e.height,F=1,K=null,ot=null;const G=new ve(0,0,q,tt),st=new ve(0,0,q,tt);let Mt=!1;const H=new Wu;let J=!1,lt=!1;const nt=new ae,mt=new ae,Ft=new E,Ht=new ve,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function be(){return P===null?F:1}let I=i;function Xn(b,U){return e.getContext(b,U)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lu}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),I===null){const U="webgl2";if(I=Xn(U,b),I===null)throw Xn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Kt,Jt,Pt,Se,Lt,T,y,B,Z,et,$,Tt,dt,_t,te,rt,yt,Nt,Bt,xt,Zt,Wt,Me,D;function ht(){Kt=new kx(I),Kt.init(),Wt=new MM(I,Kt),Jt=new Dx(I,Kt,t,Wt),Pt=new yM(I,Kt),Jt.reverseDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),Se=new Vx(I),Lt=new oM,T=new xM(I,Kt,Pt,Lt,Jt,Wt,Se),y=new Nx(v),B=new Bx(v),Z=new $_(I),Me=new Lx(I,Z),et=new zx(I,Z,Se,Me),$=new Wx(I,et,Z,Se),Bt=new Gx(I,Jt,T),rt=new Ux(Lt),Tt=new rM(v,y,B,Kt,Jt,Me,rt),dt=new RM(v,Lt),_t=new cM,te=new pM(Kt),Nt=new Px(v,y,B,Pt,$,p,c),yt=new _M(v,$,Jt),D=new CM(I,Se,Jt,Pt),xt=new Ix(I,Kt,Se),Zt=new Hx(I,Kt,Se),Se.programs=Tt.programs,v.capabilities=Jt,v.extensions=Kt,v.properties=Lt,v.renderLists=_t,v.shadowMap=yt,v.state=Pt,v.info=Se}ht();const X=new TM(v,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=Kt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Kt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(b){b!==void 0&&(F=b,this.setSize(q,tt,!1))},this.getSize=function(b){return b.set(q,tt)},this.setSize=function(b,U,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,tt=U,e.width=Math.floor(b*F),e.height=Math.floor(U*F),z===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(q*F,tt*F).floor()},this.setDrawingBufferSize=function(b,U,z){q=b,tt=U,F=z,e.width=Math.floor(b*z),e.height=Math.floor(U*z),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(G)},this.setViewport=function(b,U,z,V){b.isVector4?G.set(b.x,b.y,b.z,b.w):G.set(b,U,z,V),Pt.viewport(L.copy(G).multiplyScalar(F).round())},this.getScissor=function(b){return b.copy(st)},this.setScissor=function(b,U,z,V){b.isVector4?st.set(b.x,b.y,b.z,b.w):st.set(b,U,z,V),Pt.scissor(k.copy(st).multiplyScalar(F).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(b){Pt.setScissorTest(Mt=b)},this.setOpaqueSort=function(b){K=b},this.setTransparentSort=function(b){ot=b},this.getClearColor=function(b){return b.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(b=!0,U=!0,z=!0){let V=0;if(b){let N=!1;if(P!==null){const it=P.texture.format;N=it===ku||it===Bu||it===Ou}if(N){const it=P.texture.type,ut=it===$i||it===tr||it===ma||it===eo||it===Uu||it===Nu,gt=Nt.getClearColor(),St=Nt.getClearAlpha(),kt=gt.r,zt=gt.g,It=gt.b;ut?(g[0]=kt,g[1]=zt,g[2]=It,g[3]=St,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=kt,_[1]=zt,_[2]=It,_[3]=St,I.clearBufferiv(I.COLOR,0,_))}else V|=I.COLOR_BUFFER_BIT}U&&(V|=I.DEPTH_BUFFER_BIT),z&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Nt.dispose(),_t.dispose(),te.dispose(),Lt.dispose(),y.dispose(),B.dispose(),$.dispose(),Me.dispose(),D.dispose(),Tt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Jd),X.removeEventListener("sessionend",Zd),As.stop()};function Q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=Se.autoReset,U=yt.enabled,z=yt.autoUpdate,V=yt.needsUpdate,N=yt.type;ht(),Se.autoReset=b,yt.enabled=U,yt.autoUpdate=z,yt.needsUpdate=V,yt.type=N}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Vt(b){const U=b.target;U.removeEventListener("dispose",Vt),De(U)}function De(b){an(b),Lt.remove(b)}function an(b){const U=Lt.get(b).programs;U!==void 0&&(U.forEach(function(z){Tt.releaseProgram(z)}),b.isShaderMaterial&&Tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,z,V,N,it){U===null&&(U=de);const ut=N.isMesh&&N.matrixWorld.determinant()<0,gt=V1(b,U,z,V,N);Pt.setMaterial(V,ut);let St=z.index,kt=1;if(V.wireframe===!0){if(St=et.getWireframeAttribute(z),St===void 0)return;kt=2}const zt=z.drawRange,It=z.attributes.position;let ee=zt.start*kt,ce=(zt.start+zt.count)*kt;it!==null&&(ee=Math.max(ee,it.start*kt),ce=Math.min(ce,(it.start+it.count)*kt)),St!==null?(ee=Math.max(ee,0),ce=Math.min(ce,St.count)):It!=null&&(ee=Math.max(ee,0),ce=Math.min(ce,It.count));const ke=ce-ee;if(ke<0||ke===1/0)return;Me.setup(N,V,gt,z,St);let Ue,ie=xt;if(St!==null&&(Ue=Z.get(St),ie=Zt,ie.setIndex(Ue)),N.isMesh)V.wireframe===!0?(Pt.setLineWidth(V.wireframeLinewidth*be()),ie.setMode(I.LINES)):ie.setMode(I.TRIANGLES);else if(N.isLine){let Dt=V.linewidth;Dt===void 0&&(Dt=1),Pt.setLineWidth(Dt*be()),N.isLineSegments?ie.setMode(I.LINES):N.isLineLoop?ie.setMode(I.LINE_LOOP):ie.setMode(I.LINE_STRIP)}else N.isPoints?ie.setMode(I.POINTS):N.isSprite&&ie.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ie.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ie.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Dt=N._multiDrawStarts,rn=N._multiDrawCounts,le=N._multiDrawCount,ri=St?Z.get(St).bytesPerElement:1,fr=Lt.get(V).currentProgram.getUniforms();for(let Pn=0;Pn<le;Pn++)fr.setValue(I,"_gl_DrawID",Pn),ie.render(Dt[Pn]/ri,rn[Pn])}else if(N.isInstancedMesh)ie.renderInstances(ee,ke,N.count);else if(z.isInstancedBufferGeometry){const Dt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,rn=Math.min(z.instanceCount,Dt);ie.renderInstances(ee,ke,rn)}else ie.render(ee,ke)};function fe(b,U,z){b.transparent===!0&&b.side===Zn&&b.forceSinglePass===!1?(b.side=fn,b.needsUpdate=!0,Na(b,U,z),b.side=Ss,b.needsUpdate=!0,Na(b,U,z),b.side=Zn):Na(b,U,z)}this.compile=function(b,U,z=null){z===null&&(z=b),d=te.get(z),d.init(U),M.push(d),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),b!==z&&b.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();const V=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const it=N.material;if(it)if(Array.isArray(it))for(let ut=0;ut<it.length;ut++){const gt=it[ut];fe(gt,z,N),V.add(gt)}else fe(it,z,N),V.add(it)}),M.pop(),d=null,V},this.compileAsync=function(b,U,z=null){const V=this.compile(b,U,z);return new Promise(N=>{function it(){if(V.forEach(function(ut){Lt.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){N(b);return}setTimeout(it,10)}Kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let si=null;function Fi(b){si&&si(b)}function Jd(){As.stop()}function Zd(){As.start()}const As=new Mm;As.setAnimationLoop(Fi),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(b){si=b,X.setAnimationLoop(b),b===null?As.stop():As.start()},X.addEventListener("sessionstart",Jd),X.addEventListener("sessionend",Zd),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,U,P),d=te.get(b,M.length),d.init(U),M.push(d),mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),H.setFromProjectionMatrix(mt),lt=this.localClippingEnabled,J=rt.init(this.clippingPlanes,lt),m=_t.get(b,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){const it=v.xr.getDepthSensingMesh();it!==null&&wl(it,U,-1/0,v.sortObjects)}wl(b,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(K,ot),jt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,jt&&Nt.addToRenderList(m,b),this.info.render.frame++,J===!0&&rt.beginShadows();const z=d.state.shadowsArray;yt.render(z,b,U),J===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(d.setupLights(),U.isArrayCamera){const it=U.cameras;if(N.length>0)for(let ut=0,gt=it.length;ut<gt;ut++){const St=it[ut];tf(V,N,b,St)}jt&&Nt.render(b);for(let ut=0,gt=it.length;ut<gt;ut++){const St=it[ut];Qd(m,b,St,St.viewport)}}else N.length>0&&tf(V,N,b,U),jt&&Nt.render(b),Qd(m,b,U);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,U),Me.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],J===!0&&rt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function wl(b,U,z,V){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||H.intersectsSprite(b)){V&&Ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(mt);const ut=$.update(b),gt=b.material;gt.visible&&m.push(b,ut,gt,z,Ht.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||H.intersectsObject(b))){const ut=$.update(b),gt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ht.copy(b.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ht.copy(ut.boundingSphere.center)),Ht.applyMatrix4(b.matrixWorld).applyMatrix4(mt)),Array.isArray(gt)){const St=ut.groups;for(let kt=0,zt=St.length;kt<zt;kt++){const It=St[kt],ee=gt[It.materialIndex];ee&&ee.visible&&m.push(b,ut,ee,z,Ht.z,It)}}else gt.visible&&m.push(b,ut,gt,z,Ht.z,null)}}const it=b.children;for(let ut=0,gt=it.length;ut<gt;ut++)wl(it[ut],U,z,V)}function Qd(b,U,z,V){const N=b.opaque,it=b.transmissive,ut=b.transparent;d.setupLightsView(z),J===!0&&rt.setGlobalState(v.clippingPlanes,z),V&&Pt.viewport(L.copy(V)),N.length>0&&Ua(N,U,z),it.length>0&&Ua(it,U,z),ut.length>0&&Ua(ut,U,z),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function tf(b,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new er(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Sa:$i,minFilter:Vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const it=d.state.transmissionRenderTarget[V.id],ut=V.viewport||L;it.setSize(ut.z,ut.w);const gt=v.getRenderTarget();v.setRenderTarget(it),v.getClearColor(W),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),jt&&Nt.render(z);const St=v.toneMapping;v.toneMapping=ys;const kt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),J===!0&&rt.setGlobalState(v.clippingPlanes,V),Ua(b,z,V),T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let It=0,ee=U.length;It<ee;It++){const ce=U[It],ke=ce.object,Ue=ce.geometry,ie=ce.material,Dt=ce.group;if(ie.side===Zn&&ke.layers.test(V.layers)){const rn=ie.side;ie.side=fn,ie.needsUpdate=!0,ef(ke,z,V,Ue,ie,Dt),ie.side=rn,ie.needsUpdate=!0,zt=!0}}zt===!0&&(T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it))}v.setRenderTarget(gt),v.setClearColor(W,j),kt!==void 0&&(V.viewport=kt),v.toneMapping=St}function Ua(b,U,z){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,it=b.length;N<it;N++){const ut=b[N],gt=ut.object,St=ut.geometry,kt=V===null?ut.material:V,zt=ut.group;gt.layers.test(z.layers)&&ef(gt,U,z,St,kt,zt)}}function ef(b,U,z,V,N,it){b.onBeforeRender(v,U,z,V,N,it),b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(v,U,z,V,b,it),N.transparent===!0&&N.side===Zn&&N.forceSinglePass===!1?(N.side=fn,N.needsUpdate=!0,v.renderBufferDirect(z,U,V,N,b,it),N.side=Ss,N.needsUpdate=!0,v.renderBufferDirect(z,U,V,N,b,it),N.side=Zn):v.renderBufferDirect(z,U,V,N,b,it),b.onAfterRender(v,U,z,V,N,it)}function Na(b,U,z){U.isScene!==!0&&(U=de);const V=Lt.get(b),N=d.state.lights,it=d.state.shadowsArray,ut=N.state.version,gt=Tt.getParameters(b,N.state,it,U,z),St=Tt.getProgramCacheKey(gt);let kt=V.programs;V.environment=b.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(b.isMeshStandardMaterial?B:y).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,kt===void 0&&(b.addEventListener("dispose",Vt),kt=new Map,V.programs=kt);let zt=kt.get(St);if(zt!==void 0){if(V.currentProgram===zt&&V.lightsStateVersion===ut)return sf(b,gt),zt}else gt.uniforms=Tt.getUniforms(b),b.onBeforeCompile(gt,v),zt=Tt.acquireProgram(gt,St),kt.set(St,zt),V.uniforms=gt.uniforms;const It=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=rt.uniform),sf(b,gt),V.needsLights=W1(b),V.lightsStateVersion=ut,V.needsLights&&(It.ambientLightColor.value=N.state.ambient,It.lightProbe.value=N.state.probe,It.directionalLights.value=N.state.directional,It.directionalLightShadows.value=N.state.directionalShadow,It.spotLights.value=N.state.spot,It.spotLightShadows.value=N.state.spotShadow,It.rectAreaLights.value=N.state.rectArea,It.ltc_1.value=N.state.rectAreaLTC1,It.ltc_2.value=N.state.rectAreaLTC2,It.pointLights.value=N.state.point,It.pointLightShadows.value=N.state.pointShadow,It.hemisphereLights.value=N.state.hemi,It.directionalShadowMap.value=N.state.directionalShadowMap,It.directionalShadowMatrix.value=N.state.directionalShadowMatrix,It.spotShadowMap.value=N.state.spotShadowMap,It.spotLightMatrix.value=N.state.spotLightMatrix,It.spotLightMap.value=N.state.spotLightMap,It.pointShadowMap.value=N.state.pointShadowMap,It.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=zt,V.uniformsList=null,zt}function nf(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=Ac.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function sf(b,U){const z=Lt.get(b);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function V1(b,U,z,V,N){U.isScene!==!0&&(U=de),T.resetTextureUnits();const it=U.fog,ut=V.isMeshStandardMaterial?U.environment:null,gt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:io,St=(V.isMeshStandardMaterial?B:y).get(V.envMap||ut),kt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,zt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),It=!!z.morphAttributes.position,ee=!!z.morphAttributes.normal,ce=!!z.morphAttributes.color;let ke=ys;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ke=v.toneMapping);const Ue=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ie=Ue!==void 0?Ue.length:0,Dt=Lt.get(V),rn=d.state.lights;if(J===!0&&(lt===!0||b!==S)){const vn=b===S&&V.id===w;rt.setState(V,b,vn)}let le=!1;V.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==rn.state.version||Dt.outputColorSpace!==gt||N.isBatchedMesh&&Dt.batching===!1||!N.isBatchedMesh&&Dt.batching===!0||N.isBatchedMesh&&Dt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Dt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Dt.instancing===!1||!N.isInstancedMesh&&Dt.instancing===!0||N.isSkinnedMesh&&Dt.skinning===!1||!N.isSkinnedMesh&&Dt.skinning===!0||N.isInstancedMesh&&Dt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Dt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Dt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Dt.instancingMorph===!1&&N.morphTexture!==null||Dt.envMap!==St||V.fog===!0&&Dt.fog!==it||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==rt.numPlanes||Dt.numIntersection!==rt.numIntersection)||Dt.vertexAlphas!==kt||Dt.vertexTangents!==zt||Dt.morphTargets!==It||Dt.morphNormals!==ee||Dt.morphColors!==ce||Dt.toneMapping!==ke||Dt.morphTargetsCount!==ie)&&(le=!0):(le=!0,Dt.__version=V.version);let ri=Dt.currentProgram;le===!0&&(ri=Na(V,U,N));let fr=!1,Pn=!1,Fo=!1;const we=ri.getUniforms(),qn=Dt.uniforms;if(Pt.useProgram(ri.program)&&(fr=!0,Pn=!0,Fo=!0),V.id!==w&&(w=V.id,Pn=!0),fr||S!==b){Pt.buffers.depth.getReversed()?(nt.copy(b.projectionMatrix),K2(nt),J2(nt),we.setValue(I,"projectionMatrix",nt)):we.setValue(I,"projectionMatrix",b.projectionMatrix),we.setValue(I,"viewMatrix",b.matrixWorldInverse);const wn=we.map.cameraPosition;wn!==void 0&&wn.setValue(I,Ft.setFromMatrixPosition(b.matrixWorld)),Jt.logarithmicDepthBuffer&&we.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Pn=!0,Fo=!0)}if(N.isSkinnedMesh){we.setOptional(I,N,"bindMatrix"),we.setOptional(I,N,"bindMatrixInverse");const vn=N.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),we.setValue(I,"boneTexture",vn.boneTexture,T))}N.isBatchedMesh&&(we.setOptional(I,N,"batchingTexture"),we.setValue(I,"batchingTexture",N._matricesTexture,T),we.setOptional(I,N,"batchingIdTexture"),we.setValue(I,"batchingIdTexture",N._indirectTexture,T),we.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&we.setValue(I,"batchingColorTexture",N._colorsTexture,T));const Yn=z.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&Bt.update(N,z,ri),(Pn||Dt.receiveShadow!==N.receiveShadow)&&(Dt.receiveShadow=N.receiveShadow,we.setValue(I,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(qn.envMap.value=St,qn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(qn.envMapIntensity.value=U.environmentIntensity),Pn&&(we.setValue(I,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&G1(qn,Fo),it&&V.fog===!0&&dt.refreshFogUniforms(qn,it),dt.refreshMaterialUniforms(qn,V,F,tt,d.state.transmissionRenderTarget[b.id]),Ac.upload(I,nf(Dt),qn,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ac.upload(I,nf(Dt),qn,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(I,"center",N.center),we.setValue(I,"modelViewMatrix",N.modelViewMatrix),we.setValue(I,"normalMatrix",N.normalMatrix),we.setValue(I,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const vn=V.uniformsGroups;for(let wn=0,El=vn.length;wn<El;wn++){const Rs=vn[wn];D.update(Rs,ri),D.bind(Rs,ri)}}return ri}function G1(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function W1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,U,z){Lt.get(b.texture).__webglTexture=U,Lt.get(b.depthTexture).__webglTexture=z;const V=Lt.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const z=Lt.get(b);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,z=0){P=b,A=U,C=z;let V=!0,N=null,it=!1,ut=!1;if(b){const St=Lt.get(b);if(St.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(St.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(St.__hasExternalTextures)T.rebindTextures(b,Lt.get(b.texture).__webglTexture,Lt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const It=b.depthTexture;if(St.__boundDepthTexture!==It){if(It!==null&&Lt.has(It)&&(b.width!==It.image.width||b.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const kt=b.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ut=!0);const zt=Lt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?N=zt[U][z]:N=zt[U],it=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?N=Lt.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?N=zt[z]:N=zt,L.copy(b.viewport),k.copy(b.scissor),O=b.scissorTest}else L.copy(G).multiplyScalar(F).floor(),k.copy(st).multiplyScalar(F).floor(),O=Mt;if(Pt.bindFramebuffer(I.FRAMEBUFFER,N)&&V&&Pt.drawBuffers(b,N),Pt.viewport(L),Pt.scissor(k),Pt.setScissorTest(O),it){const St=Lt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,St.__webglTexture,z)}else if(ut){const St=Lt.get(b.texture),kt=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.__webglTexture,z||0,kt)}w=-1},this.readRenderTargetPixels=function(b,U,z,V,N,it,ut){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt){Pt.bindFramebuffer(I.FRAMEBUFFER,gt);try{const St=b.texture,kt=St.format,zt=St.type;if(!Jt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-V&&z>=0&&z<=b.height-N&&I.readPixels(U,z,V,N,Wt.convert(kt),Wt.convert(zt),it)}finally{const St=P!==null?Lt.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(I.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(b,U,z,V,N,it,ut){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt){const St=b.texture,kt=St.format,zt=St.type;if(!Jt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-V&&z>=0&&z<=b.height-N){Pt.bindFramebuffer(I.FRAMEBUFFER,gt);const It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,it.byteLength,I.STREAM_READ),I.readPixels(U,z,V,N,Wt.convert(kt),Wt.convert(zt),0);const ee=P!==null?Lt.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(I.FRAMEBUFFER,ee);const ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $2(I,ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,it),I.deleteBuffer(It),I.deleteSync(ce),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,z=0){b.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const V=Math.pow(2,-z),N=Math.floor(b.image.width*V),it=Math.floor(b.image.height*V),ut=U!==null?U.x:0,gt=U!==null?U.y:0;T.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,ut,gt,N,it),Pt.unbindTexture()};const X1=I.createFramebuffer(),q1=I.createFramebuffer();this.copyTextureToTexture=function(b,U,z=null,V=null,N=0,it=null){b.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],U=arguments[2],it=arguments[3]||0,z=null),it===null&&(N!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=N,N=0):it=0);let ut,gt,St,kt,zt,It,ee,ce,ke;const Ue=b.isCompressedTexture?b.mipmaps[it]:b.image;if(z!==null)ut=z.max.x-z.min.x,gt=z.max.y-z.min.y,St=z.isBox3?z.max.z-z.min.z:1,kt=z.min.x,zt=z.min.y,It=z.isBox3?z.min.z:0;else{const Yn=Math.pow(2,-N);ut=Math.floor(Ue.width*Yn),gt=Math.floor(Ue.height*Yn),b.isDataArrayTexture?St=Ue.depth:b.isData3DTexture?St=Math.floor(Ue.depth*Yn):St=1,kt=0,zt=0,It=0}V!==null?(ee=V.x,ce=V.y,ke=V.z):(ee=0,ce=0,ke=0);const ie=Wt.convert(U.format),Dt=Wt.convert(U.type);let rn;U.isData3DTexture?(T.setTexture3D(U,0),rn=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),rn=I.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),rn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const le=I.getParameter(I.UNPACK_ROW_LENGTH),ri=I.getParameter(I.UNPACK_IMAGE_HEIGHT),fr=I.getParameter(I.UNPACK_SKIP_PIXELS),Pn=I.getParameter(I.UNPACK_SKIP_ROWS),Fo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,It);const we=b.isDataArrayTexture||b.isData3DTexture,qn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const Yn=Lt.get(b),vn=Lt.get(U),wn=Lt.get(Yn.__renderTarget),El=Lt.get(vn.__renderTarget);Pt.bindFramebuffer(I.READ_FRAMEBUFFER,wn.__webglFramebuffer),Pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,El.__webglFramebuffer);for(let Rs=0;Rs<St;Rs++)we&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.get(b).__webglTexture,N,It+Rs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.get(U).__webglTexture,it,ke+Rs)),I.blitFramebuffer(kt,zt,ut,gt,ee,ce,ut,gt,I.DEPTH_BUFFER_BIT,I.NEAREST);Pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||b.isRenderTargetTexture||Lt.has(b)){const Yn=Lt.get(b),vn=Lt.get(U);Pt.bindFramebuffer(I.READ_FRAMEBUFFER,X1),Pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,q1);for(let wn=0;wn<St;wn++)we?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yn.__webglTexture,N,It+wn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yn.__webglTexture,N),qn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vn.__webglTexture,it,ke+wn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vn.__webglTexture,it),N!==0?I.blitFramebuffer(kt,zt,ut,gt,ee,ce,ut,gt,I.COLOR_BUFFER_BIT,I.NEAREST):qn?I.copyTexSubImage3D(rn,it,ee,ce,ke+wn,kt,zt,ut,gt):I.copyTexSubImage2D(rn,it,ee,ce,kt,zt,ut,gt);Pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else qn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(rn,it,ee,ce,ke,ut,gt,St,ie,Dt,Ue.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(rn,it,ee,ce,ke,ut,gt,St,ie,Ue.data):I.texSubImage3D(rn,it,ee,ce,ke,ut,gt,St,ie,Dt,Ue):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,it,ee,ce,ut,gt,ie,Dt,Ue.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,it,ee,ce,Ue.width,Ue.height,ie,Ue.data):I.texSubImage2D(I.TEXTURE_2D,it,ee,ce,ut,gt,ie,Dt,Ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,le),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ri),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fo),it===0&&U.generateMipmaps&&I.generateMipmap(rn),Pt.unbindTexture()},this.copyTextureToTexture3D=function(b,U,z=null,V=null,N=0){return b.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,b=arguments[2],U=arguments[3],N=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,z,V,N)},this.initRenderTarget=function(b){Lt.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Pt.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,Pt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const Ot={length:23.77,halfLength:11.885,singlesHalfWidth:4.115,doublesHalfWidth:5.485,serviceLine:6.4,netHeightCenter:.914,netHeightPost:1.07,netPostX:6.4,ballRadius:.033};function Hc(n){const t=Math.min(1,Math.abs(n)/Ot.netPostX);return Ot.netHeightCenter+(Ot.netHeightPost-Ot.netHeightCenter)*t*t}const Ws=Ot.ballRadius;function LM(n,t,e){const i=t*e;return i>=-Ws&&i<=Ot.halfLength+Ws&&Math.abs(n)<=Ot.singlesHalfWidth+Ws}function IM(n,t,e,i){const s=t*e,r=e*(i?1:-1),o=n*r;return s>=-Ws&&s<=Ot.serviceLine+Ws&&o>=-Ws&&o<=Ot.singlesHalfWidth+Ws}function fp(n){return n>=0?1:-1}function So(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function cr(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,{cv:e,g:e.getContext("2d")}}function lr(n,t=!0,e=1,i=1){const s=new es(n);return t&&(s.colorSpace=je),s.wrapS=s.wrapT=Ti,s.repeat.set(e,i),s.anisotropy=8,s}function bo(n,t,e,i,s){const r=n.getImageData(0,0,t,e),o=r.data,a=So(s);for(let c=0;c<o.length;c+=4){const l=(a()-.5)*i;o[c]+=l,o[c+1]+=l,o[c+2]+=l}n.putImageData(r,0,0)}function DM(n="#1f5a36"){const{cv:i,g:s}=cr(1024,128);s.fillStyle=n,s.fillRect(0,0,1024,128);const r=8;for(let a=0;a<r;a++){const c=a*1024/r,l=s.createLinearGradient(c,0,c+1024/r,0);if(l.addColorStop(0,"rgba(0,0,0,0.22)"),l.addColorStop(.08,"rgba(255,255,255,0.05)"),l.addColorStop(.5,"rgba(255,255,255,0.09)"),l.addColorStop(.92,"rgba(255,255,255,0.03)"),l.addColorStop(1,"rgba(0,0,0,0.25)"),s.fillStyle=l,s.fillRect(c,0,1024/r,128),s.strokeStyle="rgba(0,0,0,0.35)",s.setLineDash([4,4]),s.beginPath(),s.moveTo(c+3,0),s.lineTo(c+3,128),s.stroke(),s.setLineDash([]),a%2===0){const h=c+1024/r/2,u=128*.45;s.strokeStyle="rgba(255,255,255,0.75)",s.lineWidth=3,s.beginPath(),s.arc(h,u,22,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(214,240,80,0.95)",s.beginPath(),s.arc(h,u,10,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=2,s.beginPath(),s.arc(h-14,u,12,-.6,.6),s.stroke(),s.beginPath(),s.arc(h+14,u,12,Math.PI-.6,Math.PI+.6),s.stroke()}}const o=So(7);for(let a=0;a<140;a++){s.fillStyle=`rgba(${o()<.5?"230,230,200":"20,30,20"},${.05+o()*.12})`;const c=o()*1024,l=128*(.55+o()*.45);s.beginPath(),s.ellipse(c,l,2+o()*6,1+o()*3,o()*3,0,Math.PI*2),s.fill()}return bo(s,1024,128,14,3),lr(i)}function UM(){const{cv:t,g:e}=cr(512,512);e.fillStyle="#d9dee3",e.fillRect(0,0,512,512);const i=So(21);for(let s=0;s<70;s++){const r=i()*512,o=i()*512,a=20+i()*90,c=e.createRadialGradient(r,o,0,r,o,a),l=i()<.6;c.addColorStop(0,l?`rgba(120,125,130,${.05+i()*.08})`:`rgba(255,255,255,${.05+i()*.1})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(r-a,o-a,a*2,a*2)}for(let s=0;s<60;s++){e.strokeStyle=`rgba(90,95,100,${.04+i()*.06})`,e.lineWidth=1+i()*3;const r=i()*512,o=i()*512;e.beginPath(),e.moveTo(r,o),e.lineTo(r+(i()-.5)*6,o+30+i()*80),e.stroke()}e.strokeStyle="rgba(80,85,90,0.25)",e.lineWidth=2;for(const s of[0,512/2])e.beginPath(),e.moveTo(s+1,0),e.lineTo(s+1,512),e.stroke();return bo(e,512,512,22,5),lr(t,!0,4,1)}function NM(n="#2c6fb8"){const{cv:i,g:s}=cr(256,64);s.fillStyle="#9aa3ad",s.fillRect(0,0,256,64);const r=4;for(let o=0;o<r;o++){const a=o*256/r+5,c=256/r-10,l=s.createLinearGradient(0,4,0,60);l.addColorStop(0,"#ffffff33"),l.addColorStop(.3,n),l.addColorStop(1,"#00000055"),s.fillStyle=n,s.beginPath(),s.roundRect(a,4,c,56,10),s.fill(),s.fillStyle=l,s.beginPath(),s.roundRect(a,4,c,56,10),s.fill(),s.fillStyle="rgba(255,255,255,0.7)",s.fillRect(a+c/2-6,48,12,6)}return bo(s,256,64,10,9),lr(i)}function pp(n="#62a64a"){const{cv:e,g:i}=cr(512,512);i.fillStyle=n,i.fillRect(0,0,512,512);const s=So(33);for(let r=0;r<90;r++){const o=s()*512,a=s()*512,c=25+s()*70,l=i.createRadialGradient(o,a,0,o,a,c),h=s();l.addColorStop(0,h<.4?"rgba(40,90,30,0.25)":h<.8?"rgba(150,200,90,0.22)":"rgba(190,180,90,0.2)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.fillRect(o-c,a-c,c*2,c*2)}for(let r=0;r<9e3;r++){const o=s()*512,a=s()*512;i.strokeStyle=s()<.5?"rgba(30,80,25,0.35)":"rgba(170,220,110,0.3)",i.lineWidth=1,i.beginPath(),i.moveTo(o,a),i.lineTo(o+(s()-.5)*3,a-3-s()*5),i.stroke()}for(let r=0;r<120;r++)i.fillStyle=["#ffffff","#ffe066","#ff9ec7"][Math.floor(s()*3)],i.fillRect(s()*512,s()*512,2,2);return lr(e,!0,1,1)}function mp(n){const{cv:e,g:i}=cr(128,128);i.fillStyle=n,i.fillRect(0,0,128,128);const s=So(77);for(let r=0;r<400;r++)i.fillStyle=`rgba(255,255,255,${s()*.05})`,i.fillRect(0,s()*128,128,1);return bo(i,128,128,10,2),lr(e)}function FM(){const{cv:e,g:i}=cr(256,256),s=So(55),r=4;for(let o=0;o<r;o++){const a=o*256/r,c=120+s()*30;i.fillStyle=`rgb(${c+40},${c*.62+20},${c*.35})`,i.fillRect(0,a,256,256/r);for(let l=0;l<40;l++){i.strokeStyle=`rgba(60,30,10,${.06+s()*.12})`,i.lineWidth=1+s()*1.5;const h=a+s()*(256/r);i.beginPath(),i.moveTo(0,h);for(let u=0;u<=256;u+=16)i.lineTo(u,h+Math.sin(u*.03+l)*2);i.stroke()}i.fillStyle="rgba(30,15,5,0.6)",i.fillRect(0,a,256,2)}return bo(i,256,256,12,4),lr(e)}function gp(n=1,t=256){const{cv:e,g:i}=cr(t,t);return i.fillStyle="#808080",i.fillRect(0,0,t,t),bo(i,t,t,70,n),lr(e,!1)}function Xs(n,t,e,i=!0){const s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"));const r=new es(s);return i&&(r.colorSpace=je),r.anisotropy=8,r}function Rc(n,t,e,i,s){const r=n.getImageData(0,0,t,e);for(let o=0;o<r.data.length;o+=4){const a=(s()-.5)*i;r.data[o]+=a,r.data[o+1]+=a,r.data[o+2]+=a}n.putImageData(r,0,0)}function OM(n,t,e){const r=n*48,o=t*56,a=[];for(let f=0;f<n*t;f++){const p=e();a.push(p<.2?"#ffcf73":p<.3?"#ffb455":p<.34?"#8fb4ff":p<.37?"#fff0c8":null)}const c=(f,p)=>{for(let g=0;g<t;g++)for(let _=0;_<n;_++){const m=a[g*n+_],d=_*48+9,x=g*56+12;if(p){if(!m)continue;f.fillStyle=m,f.fillRect(d,x,30,30),e()<.4&&(f.fillStyle="rgba(80,40,10,0.55)",f.fillRect(d,x,30*(.3+e()*.4),30))}else f.fillStyle=m??"#1b1d24",f.fillRect(d,x,30,30),f.strokeStyle="#3c3e44",f.lineWidth=2,f.strokeRect(d,x,30,30),_%3===1&&(f.fillStyle="#6b6d72",f.fillRect(_*48+2,g*56+56-12,44,10))}},l=ca(Math.floor(e()*1e6)),h=Xs(r,o,f=>{f.fillStyle="#7b7c80",f.fillRect(0,0,r,o),f.strokeStyle="rgba(40,40,45,0.5)",f.lineWidth=2;for(let p=0;p<=t;p++)f.beginPath(),f.moveTo(0,p*56),f.lineTo(r,p*56),f.stroke();for(let p=0;p<=n;p+=3)f.beginPath(),f.moveTo(p*48,0),f.lineTo(p*48,o),f.stroke();Rc(f,r,o,18,l),c(f,!1)}),u=Xs(r,o,f=>{f.fillStyle="#000",f.fillRect(0,0,r,o),c(f,!0)});return{map:h,glow:u}}function BM(n){const t=n.night,e=ca(2013),i=new Y(new Yt(400,32,16),new Ri({side:fn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Rt("#050816")},mid:{value:new Rt("#141a35")},glow:{value:new Rt("#5a3a35")}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 glow; varying vec3 vP;
        void main(){ float h = vP.y; vec3 c = mix(mid, top, smoothstep(0.08, 0.6, h));
        c = mix(glow, c, smoothstep(-0.02, 0.16, h)); gl_FragColor = vec4(c,1.0);}`}));t.add(i);const s=new Xe,r=[];for(let G=0;G<700;G++){const st=e()*Math.PI*2,Mt=Math.acos(.15+e()*.85);r.push(Math.cos(st)*Math.sin(Mt)*350,Math.cos(Mt)*350,Math.sin(st)*Math.sin(Mt)*350)}s.setAttribute("position",new ue(r,3));const o=new um(s,new Xu({color:14673663,size:1.3,sizeAttenuation:!1,transparent:!0,opacity:.8,fog:!1}));t.add(o);const a=new Y(new Yt(7,24,16),new di({color:16774102,fog:!1}));a.position.set(-120,120,-230),t.add(a),t.add(ah(16773312,60,a.position,.35)),t.add(new vm(3358826,1182984,.45));const c=new xm(9347800,.25);c.position.copy(a.position).normalize().multiplyScalar(50),t.add(c);const l=new At({color:3882821,roughness:.6,metalness:.5}),h=new At({color:2236962,emissive:16761963,emissiveIntensity:2.2});[[-10.2,-12],[10.2,-12],[-10.2,12],[10.2,12]].forEach(([G,st],Mt)=>{const J=new Y(new Be(.09,.13,8.5,10),l);J.position.set(G,8.5/2,st),J.castShadow=!0,t.add(J);const lt=new Y(new he(1.2,.08,.08),l);lt.position.set(G-Math.sign(G)*.5,8.5,st),t.add(lt);const nt=new Y(new he(.8,.25,.5),h);nt.position.set(G-Math.sign(G)*1,8.5-.1,st),nt.rotation.z=Math.sign(G)*.35,t.add(nt),t.add(ah(16758861,4.5,nt.position,.75));const mt=new G_(16757850,420,0,.95,.75,1.75);mt.position.copy(nt.position),mt.target.position.set(G*.25,0,st*.35),mt.castShadow=Mt<2,mt.castShadow&&(mt.shadow.mapSize.set(1024,1024),mt.shadow.bias=-6e-4,mt.shadow.radius=5),t.add(mt,mt.target)});const f=Xs(256,256,G=>{G.fillStyle="#2c2c30",G.fillRect(0,0,256,256),Rc(G,256,256,26,e),G.strokeStyle="rgba(15,15,15,0.7)",G.lineWidth=2;for(let st=0;st<6;st++){G.beginPath();let Mt=e()*256,H=e()*256;G.moveTo(Mt,H);for(let J=0;J<6;J++)Mt+=(e()-.5)*60,H+=(e()-.5)*60,G.lineTo(Mt,H);G.stroke()}});f.wrapS=f.wrapT=Ti,f.repeat.set(16,16);const p=uu(!1);p.repeat.set(120,120);const g=new Y(new Mn(200,200),new At({map:f,roughness:.95,bumpMap:p,bumpScale:2}));g.rotation.x=-Math.PI/2,g.position.y=-.01,g.receiveShadow=!0,t.add(g);const _=Xs(256,256,G=>{G.fillStyle="#6a3a2e",G.fillRect(0,0,256,256),Rc(G,256,256,20,e)});_.wrapS=_.wrapT=Ti,_.repeat.set(4,7);const m=new Y(new Mn(19.6,44.3),new At({map:_,roughness:.9}));m.rotation.x=-Math.PI/2,m.position.z=3.85,m.receiveShadow=!0,t.add(m);const d=Xs(256,512,G=>{G.fillStyle="#3b6b55",G.fillRect(0,0,256,512);for(let st=0;st<40;st++){const Mt=e()<.6?e()<.5?20+e()*60:430+e()*60:e()*512,H=G.createRadialGradient(128+(e()-.5)*160,Mt,2,128,Mt,30+e()*40);H.addColorStop(0,"rgba(150,160,140,0.25)"),H.addColorStop(1,"rgba(150,160,140,0)"),G.fillStyle=H,G.fillRect(0,0,256,512)}Rc(G,256,512,14,e)});n.registerNight(d,[],o);const x=Xs(64,64,G=>{G.clearRect(0,0,64,64),G.strokeStyle="rgba(170,175,180,0.9)",G.lineWidth=3,G.beginPath(),G.moveTo(0,32),G.lineTo(32,0),G.lineTo(64,32),G.lineTo(32,64),G.closePath(),G.stroke()},!0);x.wrapS=x.wrapT=Ti;const M=9.8,v=18.3,R=4,A=(G,st,Mt,H)=>{const J=x.clone();J.needsUpdate=!0,J.repeat.set(G*5,R*5);const lt=new Y(new Mn(G,R),new At({map:J,transparent:!0,alphaTest:.35,side:Zn,metalness:.6,roughness:.5}));lt.position.set(st,R/2,Mt),lt.rotation.y=H,lt.castShadow=!0,t.add(lt);const nt=Math.ceil(G/3);for(let Ft=0;Ft<=nt;Ft++){const Ht=-G/2+G*Ft/nt,de=new Y(new Be(.04,.04,R,6),l);de.position.set(st+Math.cos(H)*Ht,R/2,Mt-Math.sin(H)*Ht),t.add(de)}const mt=new Y(new Be(.03,.03,G,6),l);mt.rotation.z=Math.PI/2,mt.rotation.y=H,mt.position.set(st,R,Mt),t.add(mt)},C=26;A(v+C,-M,(C-v)/2,Math.PI/2),A(v+C,M,(C-v)/2,Math.PI/2),A(M*2,0,-v,0),A(M*2,0,C,0);const P=[],w=new At({color:5066323,roughness:.95}),S=(G,st,Mt,H,J,lt)=>{const nt=new _e,mt=new Y(new he(G,st,Mt),w);mt.position.y=st/2,nt.add(mt);const{map:Ft,glow:Ht}=OM(Math.round(G/3),Math.round(st/2.8),e),de=new At({map:Ft,emissiveMap:Ht,emissive:16777215,emissiveIntensity:1.15,roughness:.95,color:6974064});P.push(de);const jt=new Y(new Mn(G,st),de);jt.position.set(0,st/2,Mt/2+.03),nt.add(jt);const be=new Y(new he(G+.4,.5,Mt+.4),w);be.position.y=st+.25,nt.add(be),nt.position.set(H,0,J),nt.rotation.y=lt,t.add(nt)};S(48,30,12,-4,-52,0),S(36,16,11,22,-34,-.35),S(60,16,11,-40,-4,Math.PI/2),S(44,30,12,42,8,-Math.PI/2),S(40,16,11,-10,56,Math.PI),n.registerNight(d,P,o);const L=new At({color:2759956,roughness:1}),k=new At({color:1913632,roughness:1}),O=[[-15,-22],[-17,6],[-14,20],[16,-20],[17,18],[-24,-14],[25,-2],[6,-27],[-8,-26]];for(const[G,st]of O){const Mt=new _e,H=3+e()*2,J=new Y(new Be(.15,.22,H,8),L);J.position.y=H/2,Mt.add(J);for(let lt=0;lt<4;lt++){const nt=new Y(new Yt(1.4+e()*1.1,10,8),k);nt.position.set((e()-.5)*1.6,H+(e()-.2)*1.4,(e()-.5)*1.6),nt.castShadow=!0,Mt.add(nt)}Mt.position.set(G,0,st),t.add(Mt)}const W=new At({color:5978658,roughness:.9}),j=new _e;for(let G=0;G<3;G++){const st=new Y(new he(2,.05,.14),W);st.position.set(0,.45,G*.16),j.add(st)}const q=new Y(new he(2,.35,.05),W);q.position.set(0,.7,.42),j.add(q);for(const G of[-.85,.85]){const st=new Y(new he(.06,.45,.4),l);st.position.set(G,.22,.18),j.add(st)}j.position.set(-12.5,0,9),j.rotation.y=Math.PI/2,t.add(j);const tt=new At({color:1776411,roughness:1});for(let G=0;G<70;G++){const st=new Y(new he(.03,.005,.015),tt);st.position.set(-11.8+(e()-.3)*1.6,.005,9+(e()-.5)*2.4),st.rotation.y=e()*Math.PI,t.add(st)}const F=new Y(new Be(.06,.08,5,8),l);F.position.set(-13.5,2.5,12),t.add(F);const K=new Y(new Yt(.22,12,8),h);K.position.set(-13.5,5.05,12),t.add(K),t.add(ah(16752704,3.2,K.position,.7));const ot=new X_(16751164,30,18,1.6);ot.position.copy(K.position),t.add(ot)}function ah(n,t,e,i){const s=Xs(64,64,o=>{const a=o.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.25,"rgba(255,255,255,0.45)"),a.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=a,o.fillRect(0,0,64,64)}),r=new S_(new cm({map:s,color:n,transparent:!0,opacity:i,blending:pa,depthWrite:!1,fog:!1}));return r.scale.set(t,t,1),r.position.copy(e),r}function _p(n,t,e,i=10){const r=document.createElement("canvas");r.width=512,r.height=512;const o=r.getContext("2d"),a=512/e;for(let u=0;u<e;u++)o.fillStyle=u%2?n:t,o.fillRect(0,u*a,512,a);const c=new Rt(n);for(let u=0;u<9e3;u++){const f=Math.random()*512,p=Math.random()*512,g=c.clone().offsetHSL((Math.random()-.5)*.03,(Math.random()-.5)*.1,(Math.random()-.5)*.12);o.strokeStyle="#"+g.getHexString(),o.globalAlpha=.35,o.lineWidth=1,o.beginPath(),o.moveTo(f,p),o.lineTo(f+(Math.random()-.5)*2,p+3+Math.random()*4),o.stroke()}o.globalAlpha=1;const l=o.getImageData(0,0,512,512);for(let u=0;u<l.data.length;u+=4){const f=(Math.random()-.5)*i;l.data[u]+=f,l.data[u+1]+=f,l.data[u+2]+=f}o.putImageData(l,0,0);const h=new es(r);return h.colorSpace=je,h.wrapS=h.wrapT=Ti,h.anisotropy=8,h}function uu(n){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d");if(i.fillStyle="#808080",i.fillRect(0,0,256,256),n)for(let r=0;r<6e3;r++){const o=Math.floor(80+Math.random()*120);i.strokeStyle=`rgb(${o},${o},${o})`,i.beginPath();const a=Math.random()*256,c=Math.random()*256;i.moveTo(a,c),i.lineTo(a+(Math.random()-.5)*2,c+2+Math.random()*3),i.stroke()}else{const r=i.getImageData(0,0,256,256);for(let o=0;o<r.data.length;o+=4){const a=128+(Math.random()-.5)*120;r.data[o]=r.data[o+1]=r.data[o+2]=a}i.putImageData(r,0,0)}const s=new es(e);return s.wrapS=s.wrapT=Ti,s}function kM(){const e=document.createElement("canvas");e.width=256,e.height=512;const i=e.getContext("2d");i.clearRect(0,0,256,512);const s=(o,a,c,l,h)=>{for(let u=0;u<26;u++){const f=o+(Math.random()-.5)*c*2,p=a+(Math.random()-.5)*l*2,g=6+Math.random()*18,_=i.createRadialGradient(f,p,0,f,p,g);_.addColorStop(0,`rgba(168,140,92,${h})`),_.addColorStop(1,"rgba(168,140,92,0)"),i.fillStyle=_,i.fillRect(f-g,p-g,g*2,g*2)}};s(256/2,18,70,14,.5),s(256/2,494,70,14,.5),s(256/2,30,30,10,.35),s(256/2,482,30,10,.35),s(256/2,512*.29,20,12,.18),s(256/2,512*.71,20,12,.18);const r=new es(e);return r.colorSpace=je,r}function zM(){const n=document.createElement("canvas");n.width=64,n.height=64;const t=n.getContext("2d");t.clearRect(0,0,64,64),t.strokeStyle="rgba(30,30,30,0.95)",t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(64,0),t.moveTo(0,0),t.lineTo(0,64),t.stroke();const e=new es(n);return e.wrapS=e.wrapT=Ti,e.repeat.set(140,12),e.anisotropy=8,e}class HM{constructor(t){this.scene=t,t.add(this.group,this.day,this.night),this.buildSky(t),this.buildLights(t),this.buildGround(),this.buildLines(),this.buildNet(),this.buildWallsAndStands(),BM(this),this.setTheme("day")}group=new _e;crowd;crowdHeads;crowdBase=[];cheer=0;dummy=new Le;day=new _e;night=new _e;theme="day";courtMat;grassBump;gritBump=(()=>{const t=uu(!1);return t.repeat.set(30,50),t})();dayCourtTex;nightCourtTex;lineMat;windowMats=[];stars;setTheme(t){this.theme=t,this.day.visible=t==="day",this.night.visible=t==="night",this.courtMat.map=t==="day"?this.dayCourtTex:this.nightCourtTex,this.courtMat.bumpMap=t==="day"?this.grassBump:this.gritBump,this.courtMat.bumpScale=t==="day"?1:1.6,this.courtMat.needsUpdate=!0,this.lineMat.emissive.set(t==="day"?4210752:1709064),this.lineMat.color.set(t==="day"?16777215:15262416);const e=this.scene.fog;e&&(e.color.set(t==="day"?13625087:856096),e.near=t==="day"?90:25,e.far=t==="day"?320:140)}registerNight(t,e,i){this.nightCourtTex=t,this.windowMats=e,this.stars=i}buildSky(t){const e=new Yt(400,32,16),i=new Ri({side:fn,depthWrite:!1,uniforms:{top:{value:new Rt("#3f8fe0")},mid:{value:new Rt("#9fd0ff")},bottom:{value:new Rt("#e9f6ff")}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; varying vec3 vP;
        void main(){ float h = vP.y; vec3 c = h > 0.15 ? mix(mid, top, smoothstep(0.15, 0.7, h)) : mix(bottom, mid, smoothstep(-0.05, 0.15, h));
        gl_FragColor = vec4(c,1.0);}`});this.day.add(new Y(e,i));const s=new Yo({color:16777215,emissive:14543093,emissiveIntensity:.5}),r=ca(7);for(let o=0;o<14;o++){const a=new _e,c=4+Math.floor(r()*4);for(let u=0;u<c;u++){const f=new Y(new Yt(4+r()*5,12,8),s);f.position.set(u*5-c*2.5,r()*3,r()*4),f.scale.y=.6,a.add(f)}const l=r()*Math.PI*2,h=150+r()*120;a.position.set(Math.cos(l)*h,45+r()*50,Math.sin(l)*h),a.lookAt(0,a.position.y,0),this.day.add(a)}}buildLights(t){this.day.add(new vm(13625599,5930298,1.1));const e=new xm(16774368,2.6);e.position.set(-10,26,12),e.castShadow=!0,e.shadow.mapSize.set(2048,2048);const i=e.shadow.camera;i.left=-18,i.right=18,i.top=22,i.bottom=-22,i.near=1,i.far=70,e.shadow.bias=-4e-4,e.shadow.normalBias=.02,e.shadow.radius=4,this.day.add(e),this.day.add(e.target)}buildGround(){const t=uu(!0);this.grassBump=t,t.repeat.set(40,60);const e=_p("#4f9a3a","#58a542",2);e.repeat.set(1,18);const i=new Y(new Mn(30,46),new At({map:e,roughness:.95,bumpMap:t,bumpScale:1.2}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,this.day.add(i);const s=_p("#5fb047","#6cbd52",2,8);s.repeat.set(1,12),this.dayCourtTex=s,this.courtMat=new At({map:s,roughness:.9,bumpMap:t,bumpScale:1});const r=new Y(new Mn(Ot.doublesHalfWidth*2+.6,Ot.length+.6),this.courtMat);r.rotation.x=-Math.PI/2,r.position.y=.001,r.receiveShadow=!0,this.group.add(r);const o=new Y(new Mn(Ot.doublesHalfWidth*2+.6,Ot.length+3.6),new At({map:kM(),transparent:!0,depthWrite:!1,roughness:1}));o.rotation.x=-Math.PI/2,o.position.y=.003,o.receiveShadow=!0,this.day.add(o);const a=pp("#6fae55");a.repeat.set(3,2);const c=new Yo({map:a}),l=ca(3);for(let f=0;f<26;f++){const p=f/26*Math.PI*2,g=new Y(new Yt(30+l()*25,16,8),c);g.position.set(Math.cos(p)*170,-18,Math.sin(p)*170),g.scale.y=.6,this.day.add(g)}const h=pp("#5e9c48");h.repeat.set(40,40);const u=new Y(new ba(260,48),new Yo({map:h}));u.rotation.x=-Math.PI/2,u.position.y=-.05,this.day.add(u)}buildLines(){const t=new At({color:16777215,roughness:.6,emissive:4210752});this.lineMat=t;const e=.05,i=.004,s=(c,l,h,u)=>{const f=new Y(new Mn(h,u),t);f.rotation.x=-Math.PI/2,f.position.set(c,i,l),f.receiveShadow=!0,this.group.add(f)},r=Ot.halfLength,o=Ot.singlesHalfWidth,a=Ot.doublesHalfWidth;s(0,r,a*2+e,.1),s(0,-r,a*2+e,.1);for(const c of[-a,a,-o,o])s(c,0,e,r*2);s(0,Ot.serviceLine,o*2,e),s(0,-6.4,o*2,e),s(0,0,e,Ot.serviceLine*2),s(0,r-.1,e,.2),s(0,-r+.1,e,.2)}buildNet(){const t=Ot.netPostX*2,e=new Mn(t,1,48,1),i=e.attributes.position;for(let l=0;l<i.count;l++){const h=i.getX(l),u=i.getY(l)>0;i.setY(l,u?Hc(h):0)}e.computeVertexNormals();const s=new Y(e,new At({map:zM(),transparent:!0,alphaTest:.3,side:Zn,roughness:1}));s.castShadow=!0,this.group.add(s);const r=[];for(let l=0;l<=48;l++){const h=-6.4+t*l/48;r.push(new E(h,Hc(h)-.02,0))}const o=new Y(new _a(new kc(r),64,.035,6),new At({color:16777215,roughness:.5}));o.castShadow=!0,this.group.add(o);const a=new Y(new he(.05,Ot.netHeightCenter,.01),o.material);a.position.set(0,Ot.netHeightCenter/2,0),this.group.add(a);const c=new At({map:mp("#1f5c2e"),roughness:.4,metalness:.2});for(const l of[-6.4,Ot.netPostX]){const h=new Y(new Be(.05,.05,1.12,12),c);h.position.set(l,.56,0),h.castShadow=!0,this.group.add(h)}}buildWallsAndStands(){const t=DM(),e=gp(4);e.repeat.set(20,2);const i=new At({map:t,roughness:.8,bumpMap:e,bumpScale:.6}),s=w=>{const S=i.clone();return S.map=t.clone(),S.map.repeat.set(Math.max(1,Math.round(w/9)),1),S.map.needsUpdate=!0,S},r=new At({color:16777215,roughness:.5}),o=(w,S,L,k)=>{const O=new Y(new he(w,1.3,.3),s(w));O.position.set(S,.65,L),O.rotation.y=k,O.receiveShadow=!0,this.day.add(O);const W=new Y(new he(w,.08,.34),r);W.position.set(S,1.32,L),W.rotation.y=k,this.day.add(W)},a=10.5,c=20.5;o(c*2,-a,0,Math.PI/2),o(c*2,a,0,Math.PI/2),o(a*2,0,-c,0),o(a*2,0,c,0);const l=UM(),h=gp(8);h.repeat.set(12,3);const u=new At({map:l,roughness:.9,bumpMap:h,bumpScale:1}),f=NM(),p=w=>{const S=f.clone();return S.repeat.set(w/2.4,1),S.needsUpdate=!0,new At({map:S,roughness:.45})},g=[],_=ca(11),m=6,d=(w,S,L,k)=>{for(let O=0;O<m;O++){const W=1.4+O*.7,j=S.clone().addScaledVector(L,.9+O*.9),q=new Y(new he(1,W,1),u);q.scale.set(Math.abs(k.x)>.5?w:.9,1,Math.abs(k.z)>.5?w:.9),q.position.set(j.x,W/2,j.z),q.receiveShadow=!0,this.day.add(q);const tt=new Y(new he(1,.12,1),p(w));tt.scale.copy(q.scale),tt.scale.multiplyScalar(1),tt.position.set(j.x,W+.06,j.z),this.day.add(tt);for(let F=-w/2+.4;F<w/2-.3;F+=.62){if(_()<.12)continue;const K=j.clone().addScaledVector(k,F+(_()-.5)*.1);K.y=W+.12,g.push({pos:K,phase:_()*Math.PI*2})}}};d(c*2-2,new E(-a,0,0),new E(-1,0,0),new E(0,0,1)),d(c*2-2,new E(a,0,0),new E(1,0,0),new E(0,0,1)),d(a*2-2,new E(0,0,-c),new E(0,0,-1),new E(1,0,0));const x=new Gs(.2,.35,4,8),M=new Yt(.16,10,8),v=new Yo({color:16777215}),R=new Yo({color:16777215});this.crowd=new Df(x,v,g.length),this.crowdHeads=new Df(M,R,g.length);const A=["#ff7676","#ffb84d","#ffe66b","#7ed87e","#6cc4ff","#a98bff","#ff8fd0","#ffffff","#3d7be0","#f25f5c"],C=["#ffd9b8","#f1c27d","#e0ac69","#c68642","#8d5524","#ffe0c4"],P=new Rt;g.forEach((w,S)=>{this.crowd.setColorAt(S,P.set(A[Math.floor(_()*A.length)])),this.crowdHeads.setColorAt(S,P.set(C[Math.floor(_()*C.length)]))}),this.crowdBase=g,this.day.add(this.crowd,this.crowdHeads),this.buildProps(),this.update(0,0)}buildProps(){const t=new At({map:FM(),roughness:.7}),e=new At({map:mp("#1f5c2e"),roughness:.45,metalness:.3}),i=new At({color:16053488,roughness:.6}),s=(u,f,p,g)=>(u.position.set(f,p,g),u.castShadow=!0,u.receiveShadow=!0,this.day.add(u),u),r=-6.4-1.1;for(const u of[-.3,.3])for(const f of[-.3,.3]){const p=s(new Y(new Be(.03,.035,1.8,8),e),r+u,.9,f);p.rotation.z=u*.08}for(const u of[.5,1.1])s(new Y(new he(.7,.04,.04),e),r,u,.3),s(new Y(new he(.7,.04,.04),e),r,u,-.3);s(new Y(new he(.75,.08,.75),t),r,1.82,0),s(new Y(new he(.08,.6,.75),t),r-.36,2.15,0);const o=s(new Y(new he(.9,.04,.9),i),r-.05,2.75,0);o.rotation.z=.1,s(new Y(new Be(.02,.02,.95,6),e),r-.4,2.3,0);const a=new At({color:16777215,roughness:1}),c=[4172277,16739179,10936878].map(u=>new At({color:u,roughness:.25,transparent:!0,opacity:.85}));for(const u of[-2.4,2.4]){s(new Y(new he(.45,.06,1.8),t),-7.7,.45,u),s(new Y(new he(.06,.45,1.8),t),-7.7-.22,.72,u);for(const g of[-.8,.8])s(new Y(new he(.42,.42,.05),e),-7.7,.21,u+g);const p=s(new Y(new he(.32,.03,.42),a),-7.7,.5,u+.4);p.rotation.y=.2,c.forEach((g,_)=>s(new Y(new Be(.035,.035,.22,10),g),-7.7+.32,.11,u-.5+_*.12))}const l=new At({color:3357248,roughness:.4,metalness:.5,wireframe:!0}),h=new At({color:14217296,roughness:.8});for(const u of[-1,1]){const f=u*(Ot.doublesHalfWidth+2.5),p=-11.885-3;s(new Y(new Be(.28,.24,.5,10,2,!0),l),f,.55,p);for(let g=0;g<14;g++){const _=g*2.4;s(new Y(new Yt(.034,8,6),h),f+Math.cos(_)*.16*(g%3/3+.3),.52+Math.floor(g/5)*.06,p+Math.sin(_)*.16*(g%3/3+.3))}for(const g of[-.2,.2])s(new Y(new Be(.012,.012,.3,6),l),f+g,.15,p)}}cheerBurst(t){this.cheer=Math.max(this.cheer,t)}update(t,e){if(this.theme==="night"){if(this.windowMats.length){const s=this.windowMats[Math.abs(Math.floor(t*3))%this.windowMats.length];s&&(s.emissiveIntensity=1.1+Math.sin(t*23)*.15)}this.stars&&(this.stars.material.opacity=.75+Math.sin(t*1.7)*.1);return}this.cheer=Math.max(0,this.cheer-e*.35);const i=this.dummy;for(let s=0;s<this.crowdBase.length;s++){const{pos:r,phase:o}=this.crowdBase[s],a=Math.sin(t*1.3+o)*.02,c=this.cheer>0?Math.max(0,Math.sin(t*11+o*3))*.35*this.cheer:0;i.position.set(r.x,r.y+.37+a+c,r.z),i.rotation.set(0,0,0),i.updateMatrix(),this.crowd.setMatrixAt(s,i.matrix),i.position.y+=.47,i.updateMatrix(),this.crowdHeads.setMatrixAt(s,i.matrix)}this.crowd.instanceMatrix.needsUpdate=!0,this.crowdHeads.instanceMatrix.needsUpdate=!0}}function ca(n){let t=n;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const VM=1.9;function vp(n){const i=document.createElement("canvas");i.width=256,i.height=128;const s=i.getContext("2d");s.fillStyle=n?"#808080":"#dcef3a",s.fillRect(0,0,256,128);for(let a=0;a<5e3;a++){const c=Math.random()*256,l=Math.random()*128;if(n){const h=Math.floor(60+Math.random()*160);s.fillStyle=`rgb(${h},${h},${h})`}else s.fillStyle=Math.random()<.5?"rgba(255,255,170,0.35)":"rgba(120,140,10,0.25)";s.fillRect(c,l,1.5,1.5)}s.lineCap="round";const r=(a,c)=>{s.strokeStyle=c,s.lineWidth=a,s.beginPath();for(let l=0;l<=256;l+=2){const h=64+Math.sin(l/256*Math.PI*2)*128*.3;l===0?s.moveTo(l,h):s.lineTo(l,h)}s.stroke()};n?r(7,"#202020"):(r(8,"rgba(255,255,255,0.35)"),r(4,"#f6f8f0"));const o=new es(i);return n||(o.colorSpace=je),o.anisotropy=4,o}const $o=18;class GM{mesh;shadow;trail;trailPts=[];trailPower=0;sparks;sparkVel=[];sparkLife=0;marker;markerLife=0;constructor(t){this.mesh=new Y(new Yt(Ot.ballRadius*VM,32,20),new ta({map:vp(!1),bumpMap:vp(!0),bumpScale:.6,roughness:.85,sheen:1,sheenColor:new Rt(16187290),sheenRoughness:.5,emissive:2765568,emissiveIntensity:.5})),this.mesh.castShadow=!0,t.add(this.mesh);const e=document.createElement("canvas");e.width=e.height=64;const i=e.getContext("2d"),s=i.createRadialGradient(32,32,2,32,32,30);s.addColorStop(0,"rgba(0,0,0,0.55)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),this.shadow=new Y(new Mn(.3,.3),new di({map:new es(e),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,t.add(this.shadow);const r=new Xe;r.setAttribute("position",new bn(new Float32Array($o*3),3)),r.setAttribute("color",new bn(new Float32Array($o*3),3)),this.trail=new A_(r,new hm({vertexColors:!0,transparent:!0,opacity:.9,blending:pa,depthWrite:!1})),this.trail.frustumCulled=!1,t.add(this.trail);const o=new Xe,a=40;o.setAttribute("position",new bn(new Float32Array(a*3),3));for(let c=0;c<a;c++)this.sparkVel.push(new E);this.sparks=new um(o,new Xu({color:16773536,size:.12,transparent:!0,blending:pa,depthWrite:!1})),this.sparks.frustumCulled=!1,this.sparks.visible=!1,t.add(this.sparks),this.marker=new Y(new ju(.12,.17,24),new di({color:16777215,transparent:!0,opacity:.8,depthWrite:!1})),this.marker.rotation.x=-Math.PI/2,this.marker.visible=!1,t.add(this.marker)}setVisible(t){this.mesh.visible=t,this.shadow.visible=t,t||(this.trail.visible=!1,this.trailPts.length=0)}burst(t,e){const i=this.sparks.geometry.attributes.position;for(let s=0;s<i.count;s++)i.setXYZ(s,t.x,t.y,t.z),this.sparkVel[s].set(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize().multiplyScalar(2+Math.random()*5*e);i.needsUpdate=!0,this.sparkLife=.5,this.sparks.visible=!0,this.sparks.material.size=.08+.1*e}markBounce(t,e){this.marker.position.set(t.x,.006,t.z),this.marker.material.color.set(e?16777215:16732240),this.marker.visible=!0,this.markerLife=1.4}setTrailPower(t){this.trailPower=t}update(t,e,i){this.mesh.position.copy(t);const s=e.length();this.mesh.rotation.x-=s*i*2,this.shadow.position.set(t.x,.005,t.z);const r=1+t.y*.25;this.shadow.scale.set(r,r,r),this.shadow.material.opacity=Math.max(.25,1-t.y*.15),this.trailPts.unshift(t.clone()),this.trailPts.length>$o&&this.trailPts.pop();const o=this.mesh.visible&&s>14&&this.trailPower>.05;if(this.trail.visible=o,o){const a=this.trail.geometry.attributes.position,c=this.trail.geometry.attributes.color;for(let l=0;l<$o;l++){const h=this.trailPts[Math.min(l,this.trailPts.length-1)];a.setXYZ(l,h.x,h.y,h.z);const u=(1-l/$o)*Math.min(1,this.trailPower+.3);c.setXYZ(l,u,u*.95,u*.5)}a.needsUpdate=!0,c.needsUpdate=!0}if(this.sparkLife>0){this.sparkLife-=i;const a=this.sparks.geometry.attributes.position;for(let c=0;c<a.count;c++){const l=this.sparkVel[c];l.y-=9.8*i*.5,a.setXYZ(c,a.getX(c)+l.x*i,a.getY(c)+l.y*i,a.getZ(c)+l.z*i)}a.needsUpdate=!0,this.sparks.material.opacity=Math.max(0,this.sparkLife/.5),this.sparkLife<=0&&(this.sparks.visible=!1)}this.markerLife>0&&(this.markerLife-=i,this.marker.material.opacity=Math.min(.85,this.markerLife),this.markerLife<=0&&(this.marker.visible=!1))}}class WM{ctx=null;master;noiseBuf;crowdBed=null;volume=.8;night=!1;cricketTimer=null;init(){if(this.ctx){this.ctx.resume();return}this.ctx=new AudioContext({latencyHint:"interactive"}),this.master=this.ctx.createGain(),this.master.gain.value=this.volume;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-10,this.master.connect(t).connect(this.ctx.destination);const e=this.ctx.sampleRate*2;this.noiseBuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;this.startCrowdBed()}setVolume(t){this.volume=t,this.ctx&&(this.master.gain.value=t)}noise(t,e,i,s,r,o,a=.002){const c=this.ctx,l=c.createBufferSource();l.buffer=this.noiseBuf,l.playbackRate.value=.8+Math.random()*.4;const h=c.createBiquadFilter();h.type=i,h.frequency.value=s,h.Q.value=r;const u=c.createGain();return u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(o,t+a),u.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(h).connect(u).connect(this.master),l.start(t,Math.random()*1.5),l.stop(t+e+.05),h}tone(t,e,i,s,r="sine",o){const a=this.ctx,c=a.createOscillator();c.type=r,c.frequency.setValueAtTime(e,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+i);const l=a.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(s,t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+i),c.connect(l).connect(this.master),c.start(t),c.stop(t+i+.05)}hit(t){if(!this.ctx)return;const e=this.ctx.currentTime,i=Math.max(0,Math.min(1,t));this.noise(e,.05+i*.04,"bandpass",1800+i*1600,1.2,.5+i*.5),this.tone(e,420+i*200,.07,.35+i*.3,"triangle",180),this.tone(e,140,.09+i*.06,.3+i*.4,"sine",70),i>.75&&this.noise(e+.01,.25,"highpass",5e3,.7,.15)}bounce(t){if(!this.ctx)return;const e=this.ctx.currentTime,i=Math.min(.7,.15+t*.04);this.tone(e,190,.08,i,"sine",90),this.noise(e,.04,"lowpass",900,.8,i*.6)}net(t){if(!this.ctx)return;const e=this.ctx.currentTime;if(t)this.tone(e,900,.05,.25,"square",500),this.noise(e,.18,"bandpass",2500,4,.35);else for(let i=0;i<4;i++)this.noise(e+i*.03,.12,"bandpass",600+i*150,2,.3-i*.05)}setNight(t){this.night=t,this.cricketTimer!==null&&(clearInterval(this.cricketTimer),this.cricketTimer=null),t&&(this.cricketTimer=window.setInterval(()=>this.crickets(),900)),this.crowdLevel(t?0:1)}crickets(){if(!this.ctx||!this.night)return;const t=this.ctx.currentTime,e=1+Math.floor(Math.random()*2);for(let i=0;i<e;i++){const s=4200+Math.random()*900,r=t+Math.random()*.6,o=2+Math.floor(Math.random()*3);for(let a=0;a<o;a++)this.tone(r+a*.07,s,.04,.018,"sine")}}jump(){if(!this.ctx)return;const t=this.ctx.currentTime;this.tone(t,260,.18,.12,"sine",620),this.noise(t,.08,"lowpass",500,.8,.12)}applause(t){if(!this.ctx||this.night)return;const e=this.ctx.currentTime,i=Math.floor(40+t*160),s=1.2+t*2.3;for(let r=0;r<i;r++){const o=e+Math.random()*s*(Math.random()<.7?.6:1);this.noise(o,.03+Math.random()*.03,"bandpass",1e3+Math.random()*2500,1.5,.06+Math.random()*.08*(.5+t))}if(t>.6)for(let r=0;r<3;r++){const o=this.noise(e+r*.15,1.2,"bandpass",700+r*200,6,.12,.15);o.frequency.setValueAtTime(600+r*150,e),o.frequency.linearRampToValueAtTime(1100+r*150,e+.8)}}gasp(){if(!this.ctx||this.night)return;const t=this.ctx.currentTime;for(const[e,i]of[[500,.2],[850,.15],[1200,.08]]){const s=this.noise(t,.9,"bandpass",e,8,i,.12);s.frequency.setValueAtTime(e*1.1,t),s.frequency.linearRampToValueAtTime(e*.8,t+.9)}}chime(t){if(!this.ctx)return;const e=this.ctx.currentTime;(t?[659.25,830.61,987.77,1318.5]:[587.33,493.88,392]).forEach((s,r)=>{this.tone(e+r*.08,s,.35,.18,"sine"),this.tone(e+r*.08,s*2,.2,.05,"triangle")})}ui(){this.ctx&&this.tone(this.ctx.currentTime,880,.08,.12,"sine",1320)}whiff(){if(!this.ctx)return;const t=this.ctx.currentTime;this.noise(t,.18,"bandpass",600,1.5,.18,.03).frequency.linearRampToValueAtTime(1800,t+.15)}toss(){this.ctx&&this.tone(this.ctx.currentTime,300,.06,.1,"sine",500)}startCrowdBed(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=450,i.Q.value=.6,this.crowdBed=t.createGain(),this.crowdBed.gain.value=.025,e.connect(i).connect(this.crowdBed).connect(this.master),e.start()}crowdLevel(t){if(!this.ctx||!this.crowdBed)return;const e=this.night?.006:.008+t*.03;this.crowdBed.gain.setTargetAtTime(e,this.ctx.currentTime,.4)}}const Vr={g:9.81,drag:.0195,magnus:42e-5,restitution:.74,spinDecay:.12},Dr=Ot.ballRadius,XM=new E(0,1,0),yp=new E,xp=new E,Vi=new E,qM=new E;function YM(n){return{pos:n.pos.clone(),vel:n.vel.clone(),spin:n.spin.clone()}}function Ju(n,t=new E){return t.set(n.x,0,n.z),t.lengthSq()<1e-6&&t.set(0,0,-1),t.normalize(),t.crossVectors(XM,t).normalize()}function jM(n){return n.spin.dot(Ju(n.vel,qM))}function Vc(n,t,e,i=!0){const s=n.vel,r=s.length();if(xp.crossVectors(n.spin,s).multiplyScalar(Vr.magnus),yp.set(-.0195*r*s.x,-9.81-Vr.drag*r*s.y,-.0195*r*s.z).add(xp),s.addScaledVector(yp,t),Vi.copy(n.pos),n.pos.addScaledVector(s,t),n.spin.multiplyScalar(1-Vr.spinDecay*t),i&&Vi.z*n.pos.z<0){const o=Vi.z/(Vi.z-n.pos.z),a=Vi.x+(n.pos.x-Vi.x)*o,c=Vi.y+(n.pos.y-Vi.y)*o;if(Math.abs(a)<Ot.netPostX+.05){const l=Hc(a);if(c<l-Dr){const h=Math.sign(Vi.z)||1;n.pos.set(a,c,h*(Dr+.02)),e?.push({type:"net",pos:n.pos.clone(),cord:!1,speed:s.length()}),s.set(s.x*.25,Math.min(s.y,0)*.3,-s.z*.1),n.spin.multiplyScalar(.2)}else c<l+Dr&&(e?.push({type:"net",pos:new E(a,c,0),cord:!0,speed:s.length()}),s.set(s.x*.6,Math.abs(s.y)*.3+1.2,s.z*.4),n.spin.multiplyScalar(.3))}}if(n.pos.y<Dr)if(s.y<-.5){n.pos.y=Dr;const o=-s.y,a=jM(n),c=Ve.clamp(a/900,-.12,.12);s.y=o*Vr.restitution*(1+c*.8);const l=.72+c;s.x*=l,s.z*=l,n.spin.multiplyScalar(.45),e?.push({type:"bounce",pos:n.pos.clone(),speed:o})}else{n.pos.y=Dr,s.y=0;const o=Math.max(0,1-1.8*t);s.x*=o,s.z*=o}}function Mp(n,t,e=1/120,i=2){const s=YM(n),r=[],o=[],a=[];let c=0,l=!1,h=0;const u=e/i;for(;c<t;){for(let f=0;f<i;f++){a.length=0,Vc(s,u,a);for(const p of a)p.type==="bounce"?(o.push({t:c+u*(f+1),pos:p.pos.clone()}),h=Math.sign(p.pos.z)):p.cord||(l=!0)}if(c+=e,r.push({t:c,pos:s.pos.clone(),vel:s.vel.clone(),bounces:o.length,lastBounceSide:h}),o.length>=3)break}return{points:r,bounces:o,netHit:l}}const Cc=Ot.ballRadius;function Sp(n,t,e){const i={pos:n.clone(),vel:t.clone(),spin:Ju(t).multiplyScalar(e)},s=1/240;let r=0,o=null,a=0,c=i.pos.z,l=i.pos.y,h=i.pos.x;const u=[];for(;r<6;){if(u.length=0,Vc(i,s,u,!1),r+=s,o===null&&c*i.pos.z<0){const p=c/(c-i.pos.z);o=l+(i.pos.y-l)*p,a=h+(i.pos.x-h)*p}const f=u.find(p=>p.type==="bounce");if(f)return{landX:f.pos.x,landZ:f.pos.z,t:r,yAtNet:o,xAtNet:a};if(i.pos.y<=Cc+1e-4)break;c=i.pos.z,l=i.pos.y,h=i.pos.x}return{landX:i.pos.x,landZ:i.pos.z,t:r,yAtNet:o,xAtNet:a}}function $M(n){let t=Math.max(.25,n.flightTime);const e=n.from,i=new E;let s=null;for(let o=0;o<16;o++){const a=n.targetX-e.x,c=n.targetZ-e.z;i.set(a/t,(Cc-e.y)/t+.5*Vr.g*t,c/t);const l=Math.hypot(i.x,i.z),h=1+Vr.drag*l*t*.5;i.x*=h,i.z*=h;let u=Sp(e,i,n.spin);for(let p=0;p<8;p++){const g=n.targetX-u.landX,_=n.targetZ-u.landZ;if(g*g+_*_<.0025)break;const m=Math.max(.2,u.t);i.x+=g/m*.95,i.z+=_/m*.95,u=Sp(e,i,n.spin)}if(s={vel:i.clone(),res:u},u.yAtNet===null)break;const f=Hc(u.xAtNet)+Cc+n.netClearance;if(u.yAtNet>=f)break;t*=o<8?1.12:1.2}const r=s.vel;return{vel:r,spin:Ju(r).multiplyScalar(n.spin),landing:new E(s.res.landX,Cc,s.res.landZ),flightTime:s.res.t,speed:r.length()}}const du={sensitivity:1.2,minCutoff:1.5,beta:.06,swingThreshold:1.15,aimAssist:.6,hitWindow:.3,jumpSensitivity:1,leanBias:!0,handedness:"right",volume:.8,theme:"day"},Tm="swing-court-settings-v2";function KM(){try{const n=localStorage.getItem(Tm);if(n)return{...du,...JSON.parse(n)}}catch{}return{...du}}function Am(n){try{localStorage.setItem(Tm,JSON.stringify(n))}catch{}}const Br={rookie:{errBase:.08,errPressure:.3,speed:4.6,reaction:.38,reach:1.3,aimError:1.9,pace:.75,serveSpeed:21,timingJitter:.06,netMissChance:.12},pro:{errBase:.03,errPressure:.1,speed:6.2,reaction:.2,reach:1.75,aimError:1.25,pace:.9,serveSpeed:29,timingJitter:.03,netMissChance:.07},champion:{errBase:.008,errPressure:.04,speed:7.4,reaction:.1,reach:2.1,aimError:.75,pace:1.05,serveSpeed:37,timingJitter:.015,netMissChance:.035}};function Es(n,t,e,i=!0){const s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);const r=new es(s);return i&&(r.colorSpace=je),r.anisotropy=4,r}function Sn(n,t){const e=new Rt(n);return t<0?e.lerp(new Rt(0),-t):e.lerp(new Rt(16777215),t),"#"+e.getHexString()}function Zu(n,t,e,i=.07){n.save(),n.globalAlpha=i,n.strokeStyle="#000",n.lineWidth=1;for(let s=-e;s<t;s+=4)n.beginPath(),n.moveTo(s,0),n.lineTo(s+e,e),n.stroke();n.globalAlpha=i*.8,n.strokeStyle="#fff";for(let s=0;s<t+e;s+=4)n.beginPath(),n.moveTo(s,0),n.lineTo(s-e,e),n.stroke();for(let s=0;s<6;s++){const r=Math.random()*e,o=n.createLinearGradient(0,r-12,0,r+12);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.5,"rgba(0,0,0,0.35)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.globalAlpha=.18,n.fillRect(0,r-12,t,24)}n.restore()}function JM(n){const t=n.accent??"#ffffff";return Es(512,256,(e,i,s)=>{e.fillStyle=n.shirt,e.fillRect(0,0,i,s);for(const a of[.25,.75]){const c=e.createLinearGradient((a-.12)*i,0,(a+.12)*i,0);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(0,0,0,0.22)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect((a-.12)*i,0,.24*i,s)}e.fillStyle=t,e.fillRect(0,0,i,14),e.fillStyle=Sn(n.shirt,-.35),e.fillRect(0,14,i,4),e.fillStyle=t,e.beginPath(),e.moveTo(i*.44,0),e.lineTo(i*.5,48),e.lineTo(i*.56,0),e.closePath(),e.fill(),e.fillStyle=Sn(n.skin,-.05),e.beginPath(),e.moveTo(i*.455,0),e.lineTo(i*.5,38),e.lineTo(i*.545,0),e.closePath(),e.fill(),e.save(),e.fillStyle=t,e.globalAlpha=.9;for(const a of[0,22])e.beginPath(),e.moveTo(0,96+a),e.lineTo(i,66+a),e.lineTo(i,76+a),e.lineTo(0,106+a),e.closePath(),e.fill();e.restore();const r=i*.58,o=60;if(e.strokeStyle=t,e.lineWidth=3,e.beginPath(),e.arc(r,o,11,0,Math.PI*2),e.stroke(),e.fillStyle="#e4f53b",e.beginPath(),e.arc(r,o,6,0,Math.PI*2),e.fill(),n.number){e.font="bold 84px Arial Black, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=6,e.strokeStyle=Sn(n.shirt,-.45),e.fillStyle=t;for(const a of[0,i])e.strokeText(n.number,a,150),e.fillText(n.number,a,150)}e.fillStyle=Sn(n.shirt,-.3),e.fillRect(0,s-8,i,8),Zu(e,i,s)})}function ZM(n){const t=n.accent??"#ffffff";return Es(256,128,(e,i,s)=>{e.fillStyle=n.shorts,e.fillRect(0,0,i,s),e.fillStyle=Sn(n.shorts,-.3),e.fillRect(0,0,i,12),e.fillStyle=t;for(const r of[.25,.75])e.fillRect(r*i-5,12,10,s);e.fillStyle=Sn(n.shorts,-.25),e.fillRect(0,s-6,i,6),Zu(e,i,s,.06)})}function dc(n,t,e,i,s=null){return Es(64,128,(r,o,a)=>{const c=r.createLinearGradient(0,0,o,0);if(c.addColorStop(0,Sn(n,-.12)),c.addColorStop(.5,n),c.addColorStop(1,Sn(n,-.12)),r.fillStyle=c,r.fillRect(0,0,o,a),t){const l=(1-i)*a,h=(1-e)*a;if(r.fillStyle=t,r.fillRect(0,l,o,h-l),s){r.fillStyle=s;const u=(l+h)/2;r.fillRect(0,u-6,o,4),r.fillRect(0,u+2,o,4)}Zu(r,o,h-l,.05)}})}function QM(n){return Es(128,64,(t,e,i)=>{t.fillStyle="#f7f7f4",t.fillRect(0,0,e,i),t.fillStyle=n;for(let s=0;s<3;s++)t.save(),t.translate(30+s*14,i*.55),t.rotate(-.5),t.fillRect(-3,-14,6,28),t.restore(),t.save(),t.translate(e-30-s*14,i*.55),t.rotate(.5),t.fillRect(-3,-14,6,28),t.restore();t.strokeStyle="#c9c9c4",t.lineWidth=2;for(let s=0;s<5;s++)t.beginPath(),t.moveTo(e*.44,6+s*5),t.lineTo(e*.56,8+s*5),t.stroke();t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(0,i-10,e,10)})}function tS(n){return Es(128,128,(t,e,i)=>{t.fillStyle=n,t.fillRect(0,0,e,i);for(let s=0;s<260;s++){const r=Math.random()*e,o=Math.random()*i;t.strokeStyle=Math.random()<.5?Sn(n,.25):Sn(n,-.35),t.globalAlpha=.5,t.lineWidth=1+Math.random(),t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+4,o+10,r+(Math.random()-.5)*6,o+22),t.stroke()}})}function eS(n){return Es(64,256,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s),e.strokeStyle=Sn(n,-.45),e.lineWidth=3;for(let r=-i;r<s+i;r+=14)e.beginPath(),e.moveTo(0,r),e.lineTo(i,r+i*.6),e.stroke();e.strokeStyle=Sn(n,.3),e.lineWidth=1;for(let r=-i+4;r<s+i;r+=14)e.beginPath(),e.moveTo(0,r),e.lineTo(i,r+i*.6),e.stroke()})}function nS(){return Es(256,320,(n,t,e)=>{n.clearRect(0,0,t,e),n.save(),n.beginPath(),n.ellipse(t/2,e/2,t/2-2,e/2-2,0,0,Math.PI*2),n.clip(),n.fillStyle="rgba(255,255,255,0.06)",n.fillRect(0,0,t,e),n.strokeStyle="rgba(248,248,236,0.95)",n.lineWidth=2.2;for(let i=10;i<t;i+=15)n.beginPath(),n.moveTo(i,0),n.lineTo(i,e),n.stroke();for(let i=10;i<e;i+=15)n.beginPath(),n.moveTo(0,i),n.lineTo(t,i),n.stroke();n.strokeStyle="rgba(230,40,60,0.85)",n.lineWidth=7,n.beginPath(),n.arc(t/2,e/2,34,.3,Math.PI*2-.3),n.stroke(),n.restore()},!0)}function iS(n,t){return Es(512,16,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s),e.fillStyle=t,e.fillRect(i*.18,0,i*.14,s),e.fillRect(i*.68,0,i*.14,s),e.fillStyle="#ffffff";for(const o of[.22,.72])e.fillRect(i*o,s*.35,i*.05,s*.3);const r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"rgba(255,255,255,0.35)"),r.addColorStop(.5,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(0,0,0,0.25)"),e.fillStyle=r,e.fillRect(0,0,i,s)})}const Rm=new E(0,1,0),Ur=new E,Ko=new E,ch=new E,bp=new ae;function fc(n,t){const e=new Be(t,n,1,12,1,!1);return e.translate(0,.5,0),e}function pc(n,t,e){ch.subVectors(e,t);const i=Math.max(1e-4,ch.length());n.position.copy(t),n.quaternion.setFromUnitVectors(Rm,ch.divideScalar(i)),n.scale.set(1,i,1)}function wp(n,t,e,i,s,r){Ur.subVectors(t,n);let o=Ur.length();if(o<1e-4){r.copy(n).addScaledVector(s,e);return}Ur.divideScalar(o),o=Math.min(o,(e+i)*.999);const a=(e*e-i*i+o*o)/(2*o),c=Math.sqrt(Math.max(0,e*e-a*a));Ko.copy(s).addScaledVector(Ur,-s.dot(Ur)),Ko.lengthSq()<1e-6&&Ko.set(0,0,-1),Ko.normalize(),r.copy(n).addScaledVector(Ur,a).addScaledVector(Ko,c)}const Ep=.3,Tp=.29,sS=.31,rS=.31;class oS{root=new _e;body=new _e;chest=new _e;hand=new _e;offHand=new _e;racket=new _e;handSide=1;twist=0;crouch=0;air=0;localVel=new at;offTarget=null;emote="none";emoteT=0;head=new _e;eyes=[];brows=[];mouths;upperArm=[];foreArm=[];elbows=[];thighs=[];shins=[];knees=[];feet=[];footPos=[new E,new E];runPhase=0;blinkT=2;breath=Math.random()*10;tmp=new E;tmp2=new E;pole=new E;constructor(t){const e=t.accent??"#ffffff",i=new At({color:t.skin,roughness:.62}),s=new ta({map:JM(t),roughness:.78,sheen:.6,sheenColor:new Rt(16777215),sheenRoughness:.6}),r=new ta({map:ZM(t),roughness:.75,sheen:.5,sheenColor:new Rt(16777215)}),o=new At({map:tS(t.hair),roughness:.85}),a=new di({color:1972762}),c=new At({color:16777215,roughness:.3});this.root.add(this.body),this.body.add(this.chest);const l=[[.2,0],[.215,.08],[.205,.2],[.225,.34],[.245,.45],[.235,.52],[.17,.58],[.07,.61]].map(([F,K])=>new at(F,K)),h=new Y(new ga(l,28),s);h.scale.set(1,1,.74),h.position.y=0,h.castShadow=!0,this.chest.position.y=.62,this.chest.add(h);for(const F of[-1,1]){const K=new Y(new Yt(.085,14,10),s);K.position.set(F*.235,.49,0),K.scale.set(1,.9,.95),K.castShadow=!0,this.chest.add(K)}const u=new Y(new Be(.055,.065,.14,12),i);u.position.y=.64,this.chest.add(u);const f=[[.23,-.2],[.225,-.1],[.215,0],[.205,.06]].map(([F,K])=>new at(F,K)),p=new Y(new ga(f,24),r);p.scale.set(1,1,.78),p.position.y=.6,p.castShadow=!0,this.body.add(p),this.head.position.y=.88,this.chest.add(this.head);const g=new Y(new Yt(.25,32,24),i);g.scale.set(1,1.06,1),g.castShadow=!0,this.head.add(g);const _=new Y(new Yt(.17,20,14),i);_.position.set(0,-.1,-.02),_.scale.set(1,.8,.95),this.head.add(_);for(const F of[-1,1]){const K=new Y(new Yt(.05,10,8),i);K.scale.set(.5,1,.8),K.position.set(F*.245,-.01,.01),this.head.add(K)}if(this.buildHair(t,o),t.headband){const F=new Y(new xs(.252,.028,10,40),new ta({color:t.headband,roughness:.9,sheen:1,sheenColor:new Rt(16777215)}));F.rotation.x=Math.PI/2-.22,F.position.y=.08,this.head.add(F)}const m=new At({color:16777215,roughness:.25}),d=new At({color:t.hair==="#1b1b1b"?3875858:3829413,roughness:.2}),x=new di({color:16777215});for(const F of[-1,1]){const K=new _e;K.position.set(F*.088,.025,-.222);const ot=new Y(new Yt(.048,16,12),m);ot.scale.set(.85,1.05,.45);const G=new Y(new Yt(.03,14,10),d);G.scale.set(1,1.1,.4),G.position.z=-.016;const st=new Y(new Yt(.016,10,8),a);st.scale.set(1,1.1,.4),st.position.z=-.024;const Mt=new Y(new Yt(.007,6,6),x);Mt.position.set(.01,.014,-.03),K.add(ot,G,st,Mt),K.rotation.y=F*.25,this.head.add(K),this.eyes.push(K);const H=new Y(new Gs(.01,.06,4,8),new At({color:Sn(t.hair,-.2)}));H.rotation.z=Math.PI/2,H.position.set(F*.09,.1,-.232),this.head.add(H),this.brows.push(H);const J=new Y(new ba(.036,14),new di({color:16748431,transparent:!0,opacity:.35,depthWrite:!1}));J.position.set(F*.145,-.055,-.205),J.rotation.y=Math.PI+F*.6,this.head.add(J)}const M=new Y(new Yt(.026,10,8),i);M.scale.set(.9,1,1.1),M.position.set(0,-.025,-.25),this.head.add(M);const v=new At({color:9059131,roughness:.5}),R=new Y(new xs(.04,.009,6,16,Math.PI),v);R.rotation.z=Math.PI;const A=new Y(new Yt(.035,14,10),new di({color:5906210}));A.scale.set(1.1,.9,.3);const C=new Y(new Gs(.008,.045,4,6),v);C.rotation.z=Math.PI/2;const P=new Y(new xs(.035,.009,6,16,Math.PI),v);this.mouths={smile:R,open:A,flat:C,sad:P};for(const F of Object.values(this.mouths))F.position.set(0,-.098,-.222),F.visible=!1,this.head.add(F);P.position.y=-.115,this.mouths.smile.visible=!0;const w=Sn(t.shirt,-.05),S=dc(t.skin,w,0,.42),L=dc(t.skin,e,.8,.95);for(let F=0;F<2;F++){const K=new Y(fc(.058,.048),new At({map:S,roughness:.65})),ot=new Y(fc(.047,.04),new At({map:L,roughness:.65})),G=new Y(new Yt(.048,10,8),i);for(const st of[K,ot,G])st.castShadow=!0,this.root.add(st);this.upperArm.push(K),this.foreArm.push(ot),this.elbows.push(G)}const k=F=>{const K=new _e,ot=new Y(new Yt(.058,14,10),i);ot.scale.set(1,1.15,.85),ot.castShadow=!0;const G=new Y(new Gs(.018,.035,4,8),i);G.position.set(F?-.04:.04,.02,-.03),G.rotation.z=F?.6:-.6;const st=new Y(new Gs(.03,.06,4,8),i);return st.rotation.z=Math.PI/2,st.position.set(0,.03,-.035),K.add(ot,G,st),K};this.hand.add(k(!0)),this.root.add(this.hand),this.offHand.add(k(!1)),this.root.add(this.offHand);const O=dc(t.skin,Sn(t.shorts,0),0,.38),W=dc(t.skin,"#f5f5f2",0,.36,e),j=new At({color:15328474,roughness:.9}),q=new At({color:10260346,roughness:.95}),tt=new At({map:QM(e),roughness:.55});for(let F=0;F<2;F++){const K=new Y(fc(.085,.062),new At({map:O,roughness:.65})),ot=new Y(fc(.042,.06),new At({map:W,roughness:.7})),G=new Y(new Yt(.063,10,8),i);for(const nt of[K,ot,G])nt.castShadow=!0,this.root.add(nt);this.thighs.push(K),this.shins.push(ot),this.knees.push(G);const st=new _e,Mt=new Y(new Yt(.075,16,12),tt);Mt.scale.set(.95,.75,1.7),Mt.position.set(0,.055,-.05);const H=new Y(new Yt(.06,12,8),c);H.scale.set(1.1,.6,1.1),H.position.set(0,.035,-.15);const J=new Y(new he(.13,.03,.3),j);J.position.set(0,.015,-.05);const lt=new Y(new he(.132,.008,.302),q);lt.position.set(0,.002,-.05);for(const nt of[Mt,H,J])nt.castShadow=!0;st.add(Mt,H,J,lt),this.root.add(st),this.feet.push(st)}this.buildRacket(t),this.hand.add(this.racket)}buildHair(t,e){const i=t.hairStyle??"spiky",s=new Yt(.262,28,16,0,Math.PI*2,0,Math.PI*(i==="buzz"?.48:.55)),r=new Y(s,e);if(r.rotation.x=-.28,r.position.set(0,.02,.01),r.castShadow=!0,this.head.add(r),i==="buzz")return;const o=i==="spiky"?16:11;for(let a=0;a<o;a++){const c=a/o*Math.PI*2,l=a%2===0?.55:.85,h=new Y(new zc(i==="spiky"?.07:.09,i==="spiky"?.16:.12,8),e),u=new E(Math.cos(c)*l,1,Math.sin(c)*l+.25).normalize();h.position.copy(u).multiplyScalar(.235),h.position.y+=.02,h.quaternion.setFromUnitVectors(Rm,u),i==="swept"&&h.rotateX(.7),h.castShadow=!0,this.head.add(h)}for(let a=-2;a<=2;a++){const c=new Y(new zc(.04,.09,6),e);c.position.set(a*.055,.2,-.185),c.rotation.x=-2.5,c.rotation.z=a*.15+(i==="swept"?.5:0),this.head.add(c)}}buildRacket(t){const[e,i]=t.racket??["#20232b",t.accent??"#ff4d5e"],s=new ta({map:iS(e,i),roughness:.25,metalness:.3,clearcoat:1,clearcoatRoughness:.15}),r=.55,o=.125,a=.16,c=[];for(let M=0;M<48;M++){const v=M/48*Math.PI*2,R=Math.sin(v)<0?.94:1;c.push(new E(Math.cos(v)*o,r+Math.sin(v)*a*R,0))}const l=new Y(new _a(new kc(c,!0),96,.012,8,!0),s);l.scale.z=1.6;const h=s;for(const M of[-1,1]){const v=new kc([new E(0,.26,0),new E(M*.035,.33,0),new E(M*.075,r-a*.86,0)]),R=new Y(new _a(v,16,.011,8),h);R.scale.z=1.5,R.castShadow=!0,this.racket.add(R)}const u=new Y(new Be(.009,.009,.15,8),h);u.rotation.z=Math.PI/2,u.position.y=r-a*.9;const f=new Y(new Be(.014,.017,.12,8),s);f.position.y=.22;const p=new At({map:eS(t.racket?"#f2f2ee":"#2a2a2e"),roughness:.9}),g=new Y(new Be(.02,.022,.2,8),p);g.position.y=.06;const _=new Y(new Be(.021,.021,.025,8),new At({color:i,roughness:.4}));_.position.y=.165;const m=new Y(new Be(.026,.024,.022,8),new At({color:e,roughness:.4}));m.position.y=-.045;const d=new Y(new Mn(o*2,a*2),new At({map:nS(),transparent:!0,alphaTest:.2,side:Zn,roughness:.4}));d.position.y=r;const x=new Y(new Yt(.012,8,6),new At({color:"#e4f53b",roughness:.5}));x.scale.set(1.3,.8,.6),x.position.set(0,r-a+.025,0);for(const M of[l,f,g,m,u])M.castShadow=!0;this.racket.add(l,u,f,g,_,m,d,x),this.racket.position.y=-.04}setEmote(t,e=1.6){this.emote=t,this.emoteT=e}animate(t,e,i){const s=this.handSide;this.emoteT>0&&(this.emoteT-=e,this.emoteT<=0&&(this.emote="none"));const r=Math.min(1,i/5),o=this.localVel.x,a=this.localVel.y,c=Math.abs(o)>Math.abs(a)*1.2;this.runPhase+=e*(7+i*2)*(i>.2?1:0);const l=Math.sin(this.runPhase);this.breath+=e;const h=this.crouch*.11+(this.emote==="sad"?.03:0),u=Math.abs(l)*.05*r;this.body.position.y=u-h+Math.sin(this.breath*2.4)*.006;const f=-.08*r-this.crouch*.18-(this.emote==="sad"?.15:0);this.body.rotation.x=Ve.lerp(this.body.rotation.x,f,Math.min(1,e*10)),this.body.rotation.z=Ve.lerp(this.body.rotation.z,Ve.clamp(-o*.03,-.18,.18),Math.min(1,e*8));const p=this.twist+(c?0:l*.12*r);this.chest.rotation.y=Ve.lerp(this.chest.rotation.y,p,Math.min(1,e*18)),this.chest.rotation.x=this.emote==="sad"?.2:0,this.updateFace(e),this.emote==="sad"?this.head.rotation.x=Ve.lerp(this.head.rotation.x,.35+Math.sin(t*5)*.05,e*6):this.head.rotation.x=Ve.lerp(this.head.rotation.x,this.emote==="cheer"?-.25:0,e*6);const g=.26*r,_=Math.min(1,this.air/.35);for(let d=0;d<2;d++){const x=d===0?-1:1,M=d===0?l:-l,v=Math.max(0,M)*.12*r,R=this.footPos[d],A=.17+this.crouch*.07;c?R.set(x*A+Math.sign(o)*M*g*.4,0,-.02):R.set(x*A,0,-.02-M*g*Math.sign(a||1)),R.y=v+_*.2,this.crouch>.5&&i<.3&&(R.y+=Math.max(0,Math.sin(t*9+d))*.015),this.feet[d].position.copy(R),this.feet[d].rotation.set(_*-.5,x*.12+(c?x*.25:0),0)}this.body.updateMatrix();for(let d=0;d<2;d++){const x=d===0?-1:1,M=this.tmp.set(x*.1,.56,0).applyMatrix4(this.body.matrix),v=this.tmp2.copy(this.footPos[d]);v.y+=.085,v.z+=.02,this.pole.set(x*.25,0,-1).normalize();const R=this.knees[d].position;wp(M,v,sS,rS,this.pole,R),pc(this.thighs[d],M,R),pc(this.shins[d],v,R)}let m;if(this.offTarget)m=this.offTarget;else if(this.emote==="cheer")m=this.tmp.set(-s*.3,1+this.body.position.y+Math.abs(Math.sin(t*12))*.1,-.15);else{const d=Ve.clamp(this.twist*s,-1,1);m=this.tmp.set(-s*(.34-Math.max(0,d)*.12),.88+this.body.position.y,-.18-Math.max(0,d)*.28+l*.18*r)}this.offHand.position.lerp(m,Math.min(1,e*16)),this.offHand.quaternion.identity(),this.chest.updateMatrix(),bp.multiplyMatrices(this.body.matrix,this.chest.matrix);for(let d=0;d<2;d++){const x=d===0?s:-s,M=this.tmp2.set(x*.25,.46,0).applyMatrix4(bp),v=d===0?this.hand:this.offHand,R=(Ep+Tp)*1.06,A=v.position.distanceTo(M);A>R&&v.position.sub(M).multiplyScalar(R/A).add(M);const C=v.position;this.pole.set(x*.6,-.8,.5).normalize();const P=this.elbows[d].position;wp(M,C,Ep,Tp,this.pole,P),pc(this.upperArm[d],M,P),pc(this.foreArm[d],P,C)}}updateFace(t){this.blinkT-=t;const e=this.blinkT<.11;this.blinkT<0&&(this.blinkT=2+Math.random()*3.5);const i=this.emote;for(const r of this.eyes)r.scale.y=e||i==="cheer"?.15:i==="focus"?.75:1;this.brows.forEach((r,o)=>{const a=o===0?-1:1,c=i==="focus"?.35:i==="sad"?-.35:i==="cheer"?-.15:0;r.rotation.x=0,r.rotation.y=0,r.rotation.z=Math.PI/2+a*c,r.position.y=i==="cheer"?.125:i==="focus"?.09:.1});const s=i==="cheer"?"open":i==="sad"?"sad":i==="focus"?"flat":"smile";for(const[r,o]of Object.entries(this.mouths))o.visible=r===s}lookAtHead(t){const e=this.root.worldToLocal(t.clone()),i=Math.atan2(-e.x,-e.z)-this.chest.rotation.y;this.head.rotation.y=Ve.clamp(i,-.9,.9)}}class aS{root=new _e;body=new _e;hand=new _e;offHand=new _e;racket=new _e;handSide=1;twist=0;crouch=0;air=0;localVel=new at;offTarget=null;emote="none";ready=!0;emoteT=0;torso=new _e;head=new _e;feet=[];eyes=[];mouth;runPhase=0;blink=2;headYaw=0;constructor(t,e=1){this.handSide=e;const i=new At({color:t.skin,roughness:.6}),s=new At({color:t.shirt,roughness:.55}),r=new At({color:t.shorts,roughness:.7}),o=new At({color:t.hair,roughness:.8}),a=new di({color:2236962}),c=new At({color:16777215,roughness:.5}),l=new di({color:16751258,transparent:!0,opacity:.55}),h=d=>(d.castShadow=!0,d);this.root.add(this.body),this.body.add(this.torso);const u=h(new Y(new Yt(.3,40,32),s));u.scale.set(1,1.35,.85),u.position.y=.78,this.torso.add(u);const f=h(new Y(new Yt(.29,40,20,0,Math.PI*2,Math.PI*.55,Math.PI*.45),r));if(f.scale.set(1.03,1.35,.88),f.position.y=.78,this.torso.add(f),t.accent){const d=new Y(new xs(.1,.018,10,32),new At({color:t.accent,roughness:.5}));d.rotation.x=Math.PI/2,d.position.y=1.165,this.torso.add(d)}this.head.position.y=1.42,this.torso.add(this.head);const p=h(new Y(new Yt(.3,48,36),i));p.scale.set(1,1.08,.98),this.head.add(p);const g=h(new Y(new Yt(.315,48,24,0,Math.PI*2,0,Math.PI*.5),o));if(g.scale.set(1,1.1,1),g.rotation.x=.28,g.position.y=.03,this.head.add(g),t.headband){const d=new Y(new xs(.305,.03,12,48),new At({color:t.headband,roughness:.8}));d.rotation.x=Math.PI/2+.25,d.position.y=.09,this.head.add(d)}for(const d of[-1,1]){const x=new Y(new Yt(.035,16,12),a);x.scale.set(.8,1.25,.5),x.position.set(d*.1,.03,-.285),this.head.add(x),this.eyes.push(x);const M=new Y(new ba(.045,20),l);M.position.set(d*.17,-.06,-.265),M.rotation.y=Math.PI+d*.5,this.head.add(M);const v=new Y(new he(.07,.015,.01),a);v.position.set(d*.1,.11,-.29),v.rotation.z=d*-.12,this.head.add(v)}this.mouth=new Y(new xs(.045,.01,8,20,Math.PI),a),this.mouth.position.set(0,-.08,-.29),this.mouth.rotation.z=Math.PI,this.head.add(this.mouth);const _=new Y(new Yt(.03,16,12),i);_.position.set(0,-.02,-.3),this.head.add(_);const m=new Yt(.085,24,18);this.hand.add(h(new Y(m,i))),this.offHand.add(h(new Y(m,i))),this.root.add(this.hand,this.offHand);for(const d of[-1,1]){const x=h(new Y(new Yt(.1,24,16),c));x.scale.set(1,.6,1.5),x.position.set(d*.14,.06,-.04),this.root.add(x),this.feet.push(x)}oS.prototype.buildRacket.call({racket:this.racket},t),this.hand.add(this.racket)}setEmote(t,e=1.6){this.emote=t,this.emoteT=e}animate(t,e,i){this.emoteT>0&&(this.emoteT-=e,this.emoteT<=0&&(this.emote="none"));const s=Math.min(1,i/5),r=this.localVel.x,o=Math.abs(r)>Math.abs(this.localVel.y)*1.2;this.runPhase+=e*(6+i*2.2)*(i>.15?1:0);const a=Math.sin(this.runPhase),c=this.emote==="cheer",l=this.emote==="sad",h=Math.abs(a)*.08*s+(c?Math.max(0,Math.sin(t*10))*.08:0);this.body.position.y=h+Math.sin(t*2.2)*.012-this.crouch*.07,this.body.rotation.x=-.12*s-this.crouch*.12+(l?.12:0),this.body.rotation.z=Ve.clamp(-r*.03,-.15,.15),this.torso.rotation.y=Ve.lerp(this.torso.rotation.y,this.twist,Math.min(1,e*18));const u=Math.min(1,this.air/.35);for(let g=0;g<2;g++){const _=this.feet[g],m=g===0?-1:1,d=g===0?a:-a,x=.14+this.crouch*.05;o?_.position.set(m*x+Math.sign(r)*d*.08*s,.06+Math.max(0,d)*.08*s,-.04):_.position.set(m*x,.06+Math.max(0,d)*.1*s,-.04+d*.22*s),_.position.y+=u*.2,_.rotation.x=-u*.4}let f;this.offTarget?f=this.offTarget:c?f=new E(-.38*this.handSide,1.55+Math.abs(Math.sin(t*10))*.06,-.1):f=new E(-.42*this.handSide,.85+this.body.position.y,-.15+a*.15*s-Math.max(0,this.twist*this.handSide)*.25),this.offHand.position.lerp(f,Math.min(1,e*14)),this.blink-=e;const p=this.blink<.12||c&&Math.sin(t*10)>.6;this.blink<0&&(this.blink=2+Math.random()*3);for(const g of this.eyes)g.scale.y=p?.2:1.25;this.mouth.rotation.z=l?0:Math.PI,this.mouth.position.y=l?-.11:-.08,this.head.rotation.y=this.headYaw-this.torso.rotation.y,this.head.rotation.x=l?.35:c?-.2:0}lookAtHead(t){const e=this.root.worldToLocal(t.clone()),i=Math.atan2(-e.x,-e.z);this.headYaw=Ve.lerp(this.headYaw,Ve.clamp(i,-.9,.9),.3)}}const cS=new E(0,1,0),Ns=.34;class Gc{constructor(t,e){this.side=t,this.avatar=new aS(e),this.avatar.root.rotation.y=t===1?0:Math.PI}pos=new E;vel=new E;target=new E;avatar;maxSpeed=6.5;accel=30;hs=1;swingT=-1;jumpT=-1;jumpY=0;static JUMP_DUR=.62;swingFore=!0;swingHigh=!1;tracked=null;prep=0;ready=!1;serve="none";dir=new E;handPos=new E;q=new xo;setHandedness(t){this.hs=t,this.avatar.handSide=t}placeAt(t,e){this.pos.set(t,0,e),this.target.copy(this.pos),this.vel.set(0,0,0)}moveTo(t,e){this.target.set(t,0,e)}jump(){return this.jumpT>=0?!1:(this.jumpT=0,!0)}get airborne(){return this.jumpT>=0}startSwing(t,e=!1){this.swingT=0,this.swingFore=t,this.swingHigh=e}get swinging(){return this.swingT>=0&&this.swingT<Ns}standFor(t,e){const i=e?-1:1;return new E(t.x+i*this.side*this.hs*.85,0,t.z+this.side*.25)}isForehand(t){return(t.x-this.pos.x)*this.side*this.hs>=-.35}update(t,e,i){(!Number.isFinite(this.pos.x)||!Number.isFinite(this.pos.z)||!Number.isFinite(this.vel.x)||!Number.isFinite(this.vel.z))&&(this.pos.set(0,0,this.side*12),this.vel.set(0,0,0)),(!Number.isFinite(this.target.x)||!Number.isFinite(this.target.z))&&this.target.copy(this.pos),this.tracked&&(!Number.isFinite(this.tracked.x)||!Number.isFinite(this.tracked.y))&&(this.tracked=null),t>0||(t=0);const s=this.target.x-this.pos.x,r=this.target.z-this.pos.z,o=Math.hypot(s,r),a=Math.min(this.maxSpeed,o*7),c=o>.001?s/o*a:0,l=o>.001?r/o*a:0,h=c-this.vel.x,u=l-this.vel.z,f=Math.hypot(h,u),p=this.accel*t,g=f>p?p/f:1;if(this.vel.x+=h*g,this.vel.z+=u*g,this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,this.jumpT>=0){this.jumpT+=t;const R=this.jumpT/Gc.JUMP_DUR;this.jumpY=R>=1?0:4*.75*R*(1-R),R>=1&&(this.jumpT=-1)}const _=this.avatar;_.root.position.copy(this.pos),_.root.position.y=this.jumpY;const m=Math.hypot(this.vel.x,this.vel.z),d=this.hs,x=Math.max(0,_.body.position.y);let M=0;if(this.swingT>=0&&(this.swingT+=t,this.swingT>Ns+.2&&(this.swingT=-1)),this.tracked){const R=this.tracked.x,A=this.tracked.y;this.handPos.set(d*.32+R*.95,.95+(A>0?A*.95:A*.62)+x,-.24),this.dir.set(d*.55+R*.7,.75+A*.35,-.25)}else this.handPos.set(d*.45,.92+x,-.2),this.dir.set(d*.55,.8,-.3);if(this.swingT>=0){const R=Math.min(1,this.swingT/Ns),A=R<.5?2*R*R:1-Math.pow(-2*R+2,2)/2,C=this.swingFore?d*2:-d*1.9,P=this.swingFore?-d*1.5:d*1.3,w=C+(P-C)*A,S=this.swingHigh?1.9-.9*A:.95+.25*Math.sin(Math.PI*A)-.1,L=new E(Math.sin(w)*.6,S+x,-Math.cos(w)*.6),k=new E(Math.sin(w),this.swingHigh?.8-A:.15,-Math.cos(w));M=this.swingT<Ns?1:1-(this.swingT-Ns)/.2,this.handPos.lerp(L,M),this.dir.lerp(k,M)}_.emote==="cheer"&&M===0&&(this.handPos.set(d*.32,1.7+x+Math.abs(Math.sin(e*10))*.06,-.15),this.dir.set(d*.2,1,0)),this.serve!=="none"&&M===0&&!this.tracked&&(this.serve==="toss"?(this.handPos.set(d*.38,1.45+x,.12),this.dir.set(d*.3,-.4,.9)):(this.handPos.set(d*.42,.9+x,-.05),this.dir.set(d*.4,.6,.5))),_.hand.position.lerp(this.handPos,M>0?1:Math.min(1,t*25)),this.q.setFromUnitVectors(cS,this.dir.normalize()),_.hand.quaternion.slerp(this.q,M>0?1:Math.min(1,t*20));let v=0;if(this.swingT>=0&&this.swingT<Ns+.2){const R=Math.min(1,this.swingT/Ns),A=R<.5?2*R*R:1-Math.pow(-2*R+2,2)/2,C=this.swingFore?d*2:-d*1.9,P=this.swingFore?-d*1.5:d*1.3;v=-(C+(P-C)*A)*.38*M}else this.prep!==0?v=-d*this.prep*.55:this.tracked?v=-Ve.clamp(this.tracked.x,-1,1)*.35:this.serve==="toss"&&(v=-d*.6);_.twist=v,_.crouch=Ve.lerp(_.crouch,this.ready||this.prep!==0?1:this.serve!=="none"?.3:0,Math.min(1,t*6)),_.air=this.jumpY,_.localVel.set(this.vel.x*this.side,-this.vel.z*this.side),this.serve==="toss"?_.offTarget=this.tossHand.set(-d*.12,1.75+x,-.25):this.serve==="hold"?_.offTarget=this.tossHand.set(-d*.12,.95+x,-.32):_.offTarget=null,(_.emote==="none"||_.emote==="focus")&&(_.emote=this.prep!==0||this.ready?"focus":"none"),_.animate(e,t,m),i&&(_.root.updateMatrixWorld(),_.lookAtHead(i))}tossHand=new E;racketHeadWorld(t=new E){return t.set(0,.53,0),this.avatar.racket.localToWorld(t)}}const lh=["0","15","30","40"];class Ap{constructor(t,e,i=["YOU","CPU"]){this.bestOf=t,this.names=i,this.server=e,this.setsToWin=t===1?1:2}points=[0,0];games=[0,0];completedSets=[];setsWon=[0,0];tiebreak=!1;server;tbFirstServer=0;tbPointsPlayed=0;setsToWin;get deuceCourt(){return(this.tiebreak?this.tbPointsPlayed:this.points[0]+this.points[1])%2===0}get isMatchOver(){return this.setsWon[0]>=this.setsToWin||this.setsWon[1]>=this.setsToWin}pointDisplay(t){if(this.tiebreak)return String(this.points[t]);const[e,i]=this.points,s=this.points[t],r=t===0?i:e;return e>=3&&i>=3?s===r?"40":s>r?"AD":"40":lh[Math.min(s,3)]}call(){const[t,e]=this.points;if(this.tiebreak)return`${t} - ${e}`;if(t>=3&&e>=3)return t===e?"Deuce":`Advantage ${t>e?this.names[0]:this.names[1]}`;const i=this.server,s=lh[this.points[i]],r=lh[this.points[1-i]];return s===r?s==="0"?"Love All":`${s} All`:`${s==="0"?"Love":s} - ${r==="0"?"Love":r}`}pointWonBy(t){const e={call:"",gameWon:null,setWon:null,matchWon:null};if(this.points[t]++,this.tiebreak){this.tbPointsPlayed++;const[r,o]=this.points;if((r>=7||o>=7)&&Math.abs(r-o)>=2)this.games[t]++,e.gameWon=t,this.finishSet(t,e),this.server=1-this.tbFirstServer;else{const a=this.tbPointsPlayed,c=Math.floor((a+1)/2);this.server=c%2===0?this.tbFirstServer:1-this.tbFirstServer,e.call=this.call()}return e}const i=this.points[t],s=this.points[1-t];if(i>=4&&i-s>=2){this.games[t]++,e.gameWon=t,this.points=[0,0];const[r,o]=this.games;(r>=6||o>=6)&&Math.abs(r-o)>=2?(this.finishSet(t,e),this.server=1-this.server):r===6&&o===6?(this.tiebreak=!0,this.tbPointsPlayed=0,this.server=1-this.server,this.tbFirstServer=this.server,e.call="Tiebreak!"):(this.server=1-this.server,e.call=`Game ${this.names[t]}`)}else e.call=this.call();return e}finishSet(t,e){this.completedSets.push([this.games[0],this.games[1]]),this.setsWon[t]++,this.games=[0,0],this.points=[0,0],this.tiebreak=!1,this.tbPointsPlayed=0,e.setWon=t,this.isMatchOver?(e.matchWon=t,e.call=`Game, Set & Match ${this.names[t]}!`):e.call=`Game & Set ${this.names[t]}`}}const js=Ot.singlesHalfWidth,jr=Ot.halfLength;function oo(){let n=0,t=0;for(;n===0;)n=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(n))*Math.cos(2*Math.PI*t)}const la=Ve.clamp,Gr=Ve.lerp;function lS(n,t,e,i,s){const r=la(n,-3.665,js-.45),o=la(t,i,s),a=[{x:-3.2150000000000003,d:jr-1.2},{x:js-.9,d:jr-1.2},{x:0,d:jr-1},{x:-3.415,d:Ot.serviceLine-.5},{x:js-.7,d:Ot.serviceLine-.5}];let c=a[0],l=1/0;for(const p of a){const g=Math.hypot(p.x-r,p.d-o);g<l&&(l=g,c=p)}const h=l<2.2?e*.25:0,u=Gr(r,c.x,h),f=Gr(o,la(c.d,i,s),h);return{x:Gr(n,u,e),depth:Gr(t,f,e)}}function hS(n,t){const e={flat:"flat",topspin:"topspin",slice:"slice",lob:"lob",drop:"drop",smash:"smash"};if(n.jump&&n.power>.3&&n.style!=="lob"&&n.style!=="drop")return"jumpsmash";if(n.style!=="auto"&&e[n.style]){const s=e[n.style];return s==="smash"&&t<1.6?"flat":s}const i=n.power;return t>1.7&&(n.dirY<-.2||i>.45)?"smash":n.dirY>.75&&i<.6?"lob":i<.06&&n.dirY<-.4?"drop":n.wrist>.25?"topspin":n.wrist<-.3?"slice":"flat"}const Cm={flat:"Drive",topspin:"Topspin",slice:"Slice",lob:"Lob",drop:"Drop Shot",smash:"SMASH!",jumpsmash:"JUMP SMASH!",serve:"Serve"};function uS(n,t,e,i,s,r,o){const a=hS(n,t.y),c=n.power,l=-i,u=(t.x-e.x)*i>=0?1:-1,f=Math.min(1,Math.abs(n.dirX)*1.25);let p=Math.sign(n.dirX)*f*4.3+u*s*1.1+e.x*i*.15;const g=s*s;p+=oo()*g*.9;let _,m,d,x,M=null;switch(a){case"topspin":_=6.8+4.4*c,m=9+27*c,d=200+260*c,x=.4;break;case"slice":_=6.5+4.2*c,m=8+20*c,d=-(150+120*c),x=.18;break;case"lob":_=9.6+1.6*c,m=0,M=1.7+.7*(1-c),d=140,x=1.8;break;case"drop":_=2.2+1.2*c,m=0,M=1.05,d=-230,x=.15;break;case"smash":_=7.5+3*c,m=26+20*c,d=30,x=.12;break;case"jumpsmash":_=2.6+2.4*(1-c)+Math.random()*.6,m=22+22*c,d=520+200*c,x=.06;break;default:_=7+4.4*c,m=10+30*c,d=60+300*c*c,x=.2}_+=oo()*g*1+(c>.93?(c-.93)*14:0);const R=lS(p,_,o,a==="drop"||a==="jumpsmash"?1.5:3,jr-.5),A=R.x*i,C=l*R.depth,P=Math.hypot(A-t.x,C-t.z);M===null&&(M=P/m),Math.abs(s)>.85&&Math.random()<.3&&(x=-.25);const w=f>.45?n.dirX>0?" →":" ←":"";return{req:{from:t.clone(),targetX:A,targetZ:C,flightTime:M,spin:d,netClearance:x},kind:a,label:(n.backhand&&a!=="smash"&&a!=="lob"&&a!=="jumpsmash"?"Backhand ":"")+Cm[a]+w,power:a==="smash"||a==="jumpsmash"?Math.max(.8,c):c}}function Rp(n,t,e,i,s,r,o,a){const c=-t,l=c*(e?1:-1);let h=l*2+r*1.8,u=Ot.serviceLine-.75+(i-.5)*.6;const f=(1-s)*1.5;h+=oo()*f*.8,u+=oo()*f*.7+Math.max(0,i-.85)*4;const p=Math.min(l*.3,l*(js-.3)),g=Math.max(l*.3,l*(js-.3));h=Gr(h,la(h,p,g),o),u=Gr(u,la(u,3.6,Ot.serviceLine-.3),o);const _=c*u,m=18+(a-18)*i*(.4+.6*s),d=Math.hypot(h-n.x,_-n.z),x=s<.3&&Math.random()<.5?-.15:.08,M=i*s;return{req:{from:n.clone(),targetX:h,targetZ:_,flightTime:d/m,spin:90+(1-i)*180,netClearance:x},kind:"serve",label:M>.7?"POWER SERVE!":"Serve",power:M}}function Cp(n,t,e,i,s,r,o=0){const a=Br[s],c=1,l=e.z*c;let h;const u=Math.random();r?h=u<.6?"topspin":u<.85?"flat":"slice":n.y>1.8&&s!=="rookie"&&u<.7?h="smash":l<5&&u<.45?h="lob":l>12.3&&s!=="rookie"&&u<.12?h="drop":u<.28?h="slice":u<.75?h="topspin":h="flat";const f=e.x;let p;if(r)p=(Math.random()-.5)*4;else{const P=f===0?Math.random()<.5?-1:1:-Math.sign(f);p=Math.random()<.75?P*(1.5+Math.random()*2.1):(Math.random()-.5)*2}let g=8.2+Math.random()*2.8*(s==="champion"?1.1:.9),_=200,m=20,d=null,x=.4;const M=a.pace*(r?.8:1);switch(h){case"topspin":m=(17+Math.random()*9)*M,_=250+Math.random()*150,x=.5;break;case"flat":m=(21+Math.random()*10)*M,_=50,x=.25;break;case"slice":m=(14+Math.random()*6)*M,_=-200,x=.25;break;case"lob":d=2+Math.random()*.3,g=10.2+Math.random()*.8,_=120,x=2;break;case"drop":d=1,g=2.3+Math.random()*1.2,_=-250,x=.15;break;case"smash":m=(30+Math.random()*8)*M,_=20,x=.15;break}const v=Math.abs(n.z)<jr-1.5||Math.abs(f)>1.6||l<6;!r&&h!=="lob"&&h!=="drop"&&v&&Math.random()<(s==="rookie"?.25:s==="pro"?.5:.7)&&(p=(Math.abs(f)>.4?-Math.sign(f):Math.random()<.5?-1:1)*(js-.35-Math.random()*.4),g=6.2+Math.random()*2.5,m*=1.2);const R=a.aimError*(r?.5:1);if(p+=oo()*R*.6,g+=oo()*R*.55,!r&&Math.random()<a.netMissChance&&(x=-.2),!r&&Math.random()<a.errBase+a.errPressure*Math.min(1.5,o)){const P=Math.random();P<.35?x=-.3:P<.7?g=jr+.4+Math.random()*1.8:p=(Math.random()<.5?-1:1)*(js+.3+Math.random()*1.2)}const A=p,C=c*g;return d===null&&(d=Math.hypot(A-n.x,C-n.z)/m),{req:{from:n.clone(),targetX:A,targetZ:C,flightTime:d,spin:_,netClearance:x},kind:h,label:Cm[h],power:Math.min(1,m/38)}}const pe=1,hn=-1,dS=n=>n===pe?0:1,fS=n=>n===0?pe:hn,pS=1/240,mS=.7;class gS{constructor(t,e){this.settings=t,this.cb=e,this.player=new Gc(pe,{shirt:"#8fd22a",shorts:"#f4f4f0",skin:"#f3c9a6",hair:"#4a2a14",accent:"#ffffff",hairStyle:"spiky",number:"13",racket:["#1d2b4a","#a6e22e"]}),this.cpu=new Gc(hn,{shirt:"#e8394c",shorts:"#262a35",skin:"#d9a877",hair:"#1b1b1b",accent:"#ffd34d",headband:"#ffffff",hairStyle:"swept",number:"7",racket:["#2a2a2e","#ff4d5e"]}),this.player.maxSpeed=6}phase="idle";phaseT=0;time=0;ball={pos:new E(0,1,0),vel:new E,spin:new E};ballVisible=!1;player;cpu;mode="match";difficulty="pro";score=new Ap(1,0);server=pe;serveNumber=1;deuce=!0;lastHitter=pe;bounces=0;isServeBall=!1;serveTouchedNet=!1;pointDone=!1;rollT=0;aiServed=!1;nextTimer=0;nextAction=null;contact=null;predictT=0;hitTime=0;pendingPlayer=null;pendingServe=null;lastJumpT=-10;jumpContactT=-1;cpuSwingStarted=!1;cpuDone=!1;cpuJitter=0;cpuRunFrom=new E;rallyHits=0;bestRally=0;playerLean=0;firstServeHint=!0;events=[];start(t,e,i){this.mode=t,this.difficulty=i;const s=Br[i];this.cpu.maxSpeed=s.speed,this.player.setHandedness(this.settings.handedness==="right"?1:-1),this.cpu.setHandedness(1),this.score=new Ap(e,0),this.server=t==="practice"?hn:pe,this.serveNumber=1,this.rallyHits=0,this.bestRally=0,this.time=0,this.firstServeHint=!0,this.cb.scoreChanged(),this.setupServe()}stop(){this.phase="idle",this.ballVisible=!1,this.nextAction=null}setPhase(t){this.phase=t,this.phaseT=0}after(t,e){this.nextTimer=t,this.nextAction=e}setupServe(){this.pointDone=!1,this.contact=null,this.pendingPlayer=null,this.pendingServe=null,this.rallyHits=0,this.aiServed=!1,this.isServeBall=!1,this.mode==="match"?(this.server=fS(this.score.server),this.deuce=this.score.deuceCourt):(this.server=hn,this.deuce=!0);const t=this.server,e=-t,i=t*(this.deuce?1:-1)*.9,s=e*(this.deuce?1:-1)*2.6,r=t===pe?this.player:this.cpu,o=t===pe?this.cpu:this.player;this.mode==="practice"?(this.cpu.placeAt(0,-11.385),this.player.placeAt(0,Ot.halfLength+.6)):(r.placeAt(i,t*(Ot.halfLength+.25)),o.placeAt(s,e*(Ot.halfLength+.7))),this.holdBall(r),this.ballVisible=!0,this.setPhase("serveReady"),t===pe?this.firstServeHint?(this.cb.hint("Your serve: raise your hand (or press Enter / click) to toss, then swing at the top!"),this.firstServeHint=!1):this.cb.hint(this.serveNumber===2?"Second serve: raise hand to toss":"Raise hand to toss"):this.cb.hint(this.mode==="practice"?"Rally practice: get ready!":"CPU to serve – get ready")}holdBall(t){const e=t.side;this.ball.pos.set(t.pos.x-.42*t.hs*e,.95,t.pos.z-.15*e),this.ball.vel.set(0,0,0),this.ball.spin.set(0,0,0)}requestToss(){this.phase==="serveReady"&&this.server===pe&&this.phaseT>.4&&this.toss(this.player)}toss(t){this.ball.pos.set(t.pos.x+.25*t.hs*t.side,1.5,t.pos.z-.45*t.side),this.ball.vel.set(0,5.4,0),this.ball.spin.set(0,0,0),this.setPhase("tossed"),this.cb.toss(),this.cb.hint(t===this.player?"Swing at the top of the toss!":"")}cpuFeed(){this.cpu.startSwing(!0),this.ball.pos.set(this.cpu.pos.x+.6,1,this.cpu.pos.z+.4);const t=Cp(this.ball.pos,this.cpu.pos,this.player.pos,hn,this.difficulty,!0);this.executeHit(hn,t)}onSwing(t){const e=this.player;if(this.phase==="tossed"&&this.server===pe){if(this.phaseT<.18||this.pendingServe)return;if(e.startSwing(!0,!0),this.ball.pos.y<1.6){this.cb.whiff();return}this.pendingServe={t:this.time+.05,ev:t};return}const i=this.contact;if(this.phase==="rally"&&i&&i.side===pe&&!this.pointDone){t.jump=e.airborne||this.time-this.lastJumpT<.75||i.t===this.jumpContactT;const s=this.settings.hitWindow,r=i.t-this.time;if(r>mS){e.startSwing(i.forehand,i.overhead);return}if(r<-s){e.startSwing(i.forehand,i.overhead),this.cb.whiff(),this.cb.hint("Too late!");return}const o=this.pendingPlayer;(!o||t.power>=o.ev.power*.6||this.time-o.swingTime>.25)&&((!e.swinging||!o)&&e.startSwing(i.forehand,i.overhead),this.pendingPlayer={t:Math.max(i.t,this.time+.05),ev:t,swingTime:this.time});return}this.phase!=="idle"&&e.startSwing(!0)}onJump(){if(this.phase==="idle"||this.phase==="matchOver"||!this.player.jump())return;this.lastJumpT=this.time,this.cb.jump();const t=this.contact;if(this.phase!=="rally"||!t||t.side!==pe||this.pendingPlayer)return;const e=Mp(this.ball,2.5),i=this.player,s=this.bounces>0?0:1;let r=null,o=1/0;for(const a of e.points){if(a.bounces>s)break;if(a.bounces<s&&(this.isServeBall||a.pos.z<1.2)||a.pos.y<.9||a.pos.y>3||a.pos.z<.5)continue;const c=i.standFor(a.pos,i.isForehand(a.pos));if(Math.hypot(c.x-i.pos.x,c.z-i.pos.z)/i.maxSpeed+.05>a.t)continue;const h=Math.abs(a.pos.y-2)+a.t*.4-(a.bounces<s?.3:0);h<o&&(o=h,r=a)}if(r&&r.pos.y>t.pos.y+.15){const a=r.bounces<s;this.contact=this.makeContact(pe,r.t,r.pos,r.pos.y>1.5),this.jumpContactT=this.contact.t,this.cb.hint(a?"Volley!":"Jump!")}}playerHit(t,e){const i=this.contact,s=(i?i.t:this.time)-.12,r=Ve.clamp((e-s)/.35,-1,1),o=uS(t,this.ball.pos,this.player.pos,pe,r,this.player.hs,this.settings.aimAssist);Math.abs(r)<.3&&o.kind!=="drop"?o.label=(o.power>.6?"Perfect! ":"Nice! ")+o.label:r<-.3?o.label+=" · early":r>.3&&(o.label+=" · late"),this.executeHit(pe,o)}executeHit(t,e){const i=$M(e.req);this.ball.vel.copy(i.vel),this.ball.spin.copy(i.spin),this.lastHitter=t,this.bounces=0,this.isServeBall=e.kind==="serve",this.serveTouchedNet=!1,this.pendingPlayer=null,this.cpuSwingStarted=!1,this.cpuDone=!1,this.cpuJitter=(Math.random()-.5)*2*Br[this.difficulty].timingJitter,this.hitTime=this.time,this.cpuRunFrom.copy(this.cpu.pos),this.rollT=0,this.setPhase("rally"),this.isServeBall||this.rallyHits++,this.predictT=1/0,this.computeContact(),this.cb.hit(t===pe,e,i.speed,this.ball.pos.clone()),this.cb.hint("")}computeContact(){const t=-this.lastHitter,e=Mp(this.ball,4.5);this.contact=null;const i=e.bounces[0];if(!this.isServeBall&&this.bounces===0){for(const p of e.points){if(p.bounces>0)break;const g=p.pos.z*t;if(g>1.5&&g<Ot.halfLength&&p.vel.y<0&&p.pos.y<=2.6&&p.pos.y>=1.9){Math.max(...e.points.filter(m=>m.bounces===0).map(m=>m.pos.y))>3.8&&(this.contact=this.makeContact(t,p.t,p.pos,!0));break}}if(this.contact)return}const s=this.bounces>0?0:1;if(s===1&&(!i||Math.sign(i.pos.z)!==t))return;const r=e.points.findIndex(p=>p.bounces>=s);if(r<0)return;const o=t===pe?this.player:this.cpu,a=t===hn?Math.max(0,Br[this.difficulty].reaction-(this.time-this.hitTime)):0;let c=null,l=null,h=1/0,u=1/0;for(let p=r;p<e.points.length;p++){const g=e.points[p];if(g.bounces>s)break;const _=g.pos.y;if(_<.3||_>1.9)continue;if(Math.abs(g.pos.z)>Ot.halfLength+3.8||Math.abs(g.pos.x)>Ot.doublesHalfWidth+1.2)break;const m=o.isForehand(g.pos),d=o.standFor(g.pos,m),x=Math.hypot(d.x-o.pos.x,d.z-o.pos.z)/o.maxSpeed+a+.08,M=Math.max(0,Math.abs(g.pos.z)-(Ot.halfLength+.8)),v=Math.max(0,Math.abs(_-1)-.25)*2+g.t*.5+(g.vel.y>0?.15:0)+M*.6;if(x<=g.t+.05)v<h&&(h=v,c=g);else{const R=v+(x-g.t)*4;R<u&&(u=R,l=g)}}const f=c??l??e.points[Math.min(e.points.length-1,r+20)];this.contact=this.makeContact(t,f.t,f.pos,!1)}makeContact(t,e,i,s){const r=t===pe?this.player:this.cpu,o=r.isForehand(i);return{side:t,t:this.time+e,pos:i.clone(),forehand:o,overhead:s,stand:r.standFor(i,o)}}onBounce(t,e){if(this.pointDone){this.cb.bounce(t,e,!0,!1);return}const i=fp(t.z);if(this.isServeBall){const s=-this.server,r=i===s&&IM(t.x,t.z,s,this.deuce);if(this.cb.bounce(t,e,r,this.nearLine(t)),r){if(this.serveTouchedNet){this.pointDone=!0,this.cb.announce("Let","Replay the serve","neutral",1.2),this.setPhase("pointOver"),this.after(1.4,()=>this.setupServe());return}this.isServeBall=!1,this.bounces=1}else this.fault();return}if(i===this.lastHitter){this.cb.bounce(t,e,!1,!1),this.awardPoint(-this.lastHitter,"Net");return}if(this.bounces===0){const s=LM(t.x,t.z,i);if(this.cb.bounce(t,e,s,this.nearLine(t)),!s){this.awardPoint(i,"Out!");return}this.bounces=1}else{this.cb.bounce(t,e,!0,!1);const s=this.rallyHits===0;this.awardPoint(this.lastHitter,s?"Ace!":"Winner!")}}nearLine(t){const e=Math.abs(Math.abs(t.x)-Ot.singlesHalfWidth),i=Math.abs(Math.abs(t.z)-Ot.halfLength);return Math.min(e,i)<.35}fault(){this.pointDone=!0,this.setPhase("pointOver"),this.serveNumber===1?(this.serveNumber=2,this.cb.announce("Fault","Second serve","neutral",1.2),this.after(1.5,()=>this.setupServe())):this.awardPoint(-this.server,"Double Fault",!0)}awardPoint(t,e,i=!1){if(this.pointDone&&!i)return;this.pointDone=!0,this.contact=null,this.pendingPlayer=null,this.setPhase("pointOver"),this.serveNumber=1;const s=this.rallyHits;if(this.mode==="practice"){const o=Math.floor(s/2);this.bestRally=Math.max(this.bestRally,o),this.cb.announce(e,`Rally: ${o} returns · Best: ${this.bestRally}`,t===pe?"good":"bad",1.6),this.cb.pointEnd(t,e,s),this.cb.scoreChanged(),this.after(2,()=>this.setupServe());return}const r=this.score.pointWonBy(dS(t));this.cb.pointEnd(t,e,s),this.cb.scoreChanged(),this.cb.announce(r.call,e,t===pe?"good":"bad",2),r.matchWon!==null?this.after(2.4,()=>{this.setPhase("matchOver"),this.cb.matchOver(t)}):this.after(2.4,()=>this.setupServe())}update(t){if(this.phase==="idle"||this.phase==="matchOver"){this.player.update(t,this.time,null),this.cpu.update(t,this.time,null);return}if(this.time+=t,this.phaseT+=t,this.nextAction&&(this.nextTimer-=t,this.nextTimer<=0)){const e=this.nextAction;this.nextAction=null,e()}for(const e of[this.player,this.cpu])e.prep=0,e.ready=!1,e.serve="none";if(this.phase==="serveReady"||this.phase==="tossed"){const e=this.server===pe?this.player:this.cpu;e.serve=this.phase==="tossed"?"toss":"hold",(this.server===pe?this.cpu:this.player).ready=!0}else if(this.phase==="rally"&&this.contact&&!this.pointDone){const e=this.contact,i=e.side===pe?this.player:this.cpu,s=e.t-this.time;s<.75&&s>-.1&&!e.overhead?i.prep=e.forehand?1:-1:i.ready=Math.hypot(i.pos.x-i.target.x,i.pos.z-i.target.z)<.4}switch(this.phase){case"serveReady":{const e=this.server===pe?this.player:this.cpu;this.holdBall(e),this.server===hn&&this.phaseT>1.4&&(this.mode==="practice"?this.cpuFeed():this.toss(this.cpu));break}case"tossed":{if(Vc(this.ball,t,void 0,!1),this.pendingServe&&this.time>=this.pendingServe.t){const e=this.pendingServe.ev;this.pendingServe=null;const i=1-Math.min(1,Math.abs(this.ball.vel.y)/5.4),s=e.source==="keyboard"?e.power:Math.min(1,e.power*1.1+.05),r=Rp(this.ball.pos,pe,this.deuce,s,i,e.dirX,this.settings.aimAssist,46);this.executeHit(pe,r);break}if(this.server===hn&&!this.aiServed&&this.ball.vel.y<.4){this.aiServed=!0,this.cpu.startSwing(!0,!0);const e=Br[this.difficulty],i=.75+Math.random()*.25,s=this.serveNumber===2?.45:.6+Math.random()*.4,r=(Math.random()-.5)*2,o=Rp(this.ball.pos,hn,this.deuce,s,i,r,.75,e.serveSpeed+6);this.executeHit(hn,o)}else this.ball.pos.y<1.3&&this.ball.vel.y<0&&(this.cb.hint("Toss again"),this.setupServe());break}case"rally":case"pointOver":this.stepRally(t);break}this.player.update(t,this.time,this.ballVisible?this.ball.pos:null),this.cpu.update(t,this.time,this.ballVisible?this.ball.pos:null)}stepRally(t){let e=t;for(;e>1e-6;){const r=Math.min(pS,e);e-=r,this.events.length=0,Vc(this.ball,r,this.events);for(const o of this.events)o.type==="bounce"?this.onBounce(o.pos,o.speed):(this.cb.net(o.cord),this.isServeBall&&o.cord&&(this.serveTouchedNet=!0),this.pointDone||(this.predictT=0))}if(this.ball.pos.y<=Ot.ballRadius+.001&&Math.abs(this.ball.vel.y)<.01&&(this.rollT+=t,this.rollT>.5&&!this.pointDone)){const r=fp(this.ball.pos.z);this.awardPoint(r===this.lastHitter?-this.lastHitter:this.lastHitter,"Winner!")}if(this.phase!=="rally"){this.phase==="pointOver"&&this.player.moveTo(this.player.pos.x*.98,this.player.pos.z);return}if(this.predictT<=0){this.predictT=1/0;const r=this.contact;if(this.computeContact(),r&&this.contact&&r.side===this.contact.side){const o=this.contact.side===pe?this.player:this.cpu;this.contact.forehand=r.forehand,this.contact.stand=o.standFor(this.contact.pos,r.forehand)}}const i=this.contact;i&&i.side===pe?this.player.moveTo(i.stand.x+this.playerLean*.5,i.stand.z):this.player.moveTo(Ve.clamp(this.playerLean,-2,2),Ot.halfLength+.9);const s=Br[this.difficulty];if(i&&i.side===hn)this.time-this.hitTime>s.reaction&&this.cpu.moveTo(i.stand.x,i.stand.z);else{const r=this.lastHitter===hn?this.ball.pos.x*.15:this.cpu.pos.x;this.cpu.moveTo(r,-12.685)}if(this.pendingPlayer&&this.time>=this.pendingPlayer.t){const r=this.pendingPlayer;this.pendingPlayer=null;const o=this.contact,a=o?Math.hypot(this.player.pos.x-o.stand.x,this.player.pos.z-o.stand.z):99,c=Math.hypot(this.ball.pos.x-this.player.pos.x,this.ball.pos.z-this.player.pos.z);if(a<=2.3||c<=2.6){this.playerHit(r.ev,r.swingTime);return}this.cb.whiff(),this.cb.hint("Couldn't reach it!")}if(i&&i.side===hn&&!this.cpuDone&&(!this.cpuSwingStarted&&this.time>=i.t-.17&&(this.cpuSwingStarted=!0,this.cpu.startSwing(i.forehand,i.overhead)),this.time>=i.t+this.cpuJitter&&(this.cpuDone=!0,Math.hypot(this.cpu.pos.x-i.stand.x,this.cpu.pos.z-i.stand.z)<=s.reach))){const o=Math.hypot(this.cpu.pos.x-this.cpuRunFrom.x,this.cpu.pos.z-this.cpuRunFrom.z),a=this.ball.vel.length()/40+o/7+Math.max(0,Math.abs(i.pos.y-1)-.4),c=Cp(this.ball.pos,this.cpu.pos,this.player.pos,hn,this.difficulty,this.mode==="practice",a);this.executeHit(hn,c)}}}function Pp(n,t){return 1/(1+1/(2*Math.PI*n)/t)}class hh{constructor(t=1,e=.02,i=1){this.minCutoff=t,this.beta=e,this.dCutoff=i}x=null;dx=0;lastT=0;reset(){this.x=null,this.dx=0}filter(t,e){if(this.x===null)return this.x=t,this.lastT=e,t;const i=Math.max(1e-4,e-this.lastT);this.lastT=e;const s=(t-this.x)/i,r=Pp(this.dCutoff,i);this.dx=r*s+(1-r)*this.dx;const o=this.minCutoff+this.beta*Math.abs(this.dx),a=Pp(o,i);return this.x=a*t+(1-a)*this.x,this.x}get velocity(){return this.dx}}class _S{constructor(t){this.settings=t,this.applySettings()}buf=[];fx=new hh;fy=new hh;froll=new hh(2,.01);neutral={x:.5,y:.55,roll:0,palm:1};aspect=4/3;fpos={x:.5,y:.55};fvel={x:0,y:0};roll=0;palm=1;present=!1;lastSampleT=0;lastSeenT=-10;source="hand";speed=0;peakSpeed=0;armed=!0;lastSwingT=-10;prevSpeed=0;lastDir={x:0,y:0};swingDir={x:0,y:0};active=null;activeUntil=0;lean=0;raisedSince=-1;applySettings(){for(const t of[this.fx,this.fy])t.minCutoff=this.settings.minCutoff,t.beta=this.settings.beta*10}calibrate(){this.neutral={x:this.fpos.x,y:this.fpos.y,roll:this.roll,palm:this.palm||1},this.lean=0}rel(t){let e=this.fpos.x,i=this.fpos.y;if(t!==void 0&&this.present){const r=Math.min(.05,Math.max(0,t-this.lastSampleT));e+=this.fvel.x*r,i+=this.fvel.y*r}const s=this.settings.sensitivity;return{x:(e-this.neutral.x)*this.aspect*s,y:-(i-this.neutral.y)*s}}frame(t){let e=this.fpos.x,i=this.fpos.y;if(t!==void 0&&this.present){const l=Math.min(.05,Math.max(0,t-this.lastSampleT));e+=this.fvel.x*l,i+=this.fvel.y*l}const s=Math.min(.85,Math.max(.15,this.neutral.x)),r=Math.min(.85,Math.max(.15,this.neutral.y)),o=e>=s?(e-s)/(1-s):(e-s)/s,a=i<=r?(r-i)/r:(r-i)/(1-r),c=l=>Math.max(-1.15,Math.min(1.15,l));return{x:c(o),y:c(a)}}tracking(t){return this.present||t-this.lastSeenT<.45}push(t){const e=t.t;if(!t.present)return this.handleMissing(e);this.present=!0,this.source=t.source,this.lastSeenT=e;const i=this.fpos.x,s=this.fpos.y,r=this.lastSampleT;if(this.fpos.x=this.fx.filter(t.x,e),this.fpos.y=this.fy.filter(t.y,e),r>0&&e>r){const a=e-r;this.fvel.x=this.fvel.x*.4+(this.fpos.x-i)/a*.6,this.fvel.y=this.fvel.y*.4+(this.fpos.y-s)/a*.6}for(this.lastSampleT=e,t.source!=="motion"&&(this.roll=this.froll.filter(t.roll,e),t.palm!==0&&(this.palm=t.palm)),this.buf.push({t:e,x:t.x*this.aspect,y:t.y,roll:this.roll});this.buf.length>5;)this.buf.shift();for(;this.buf.length>1&&e-this.buf[0].t>.2;)this.buf.shift();const o=this.rel();return this.lean=this.lean*.97+o.x*.03,o.y>.16?this.raisedSince<0&&(this.raisedSince=e):this.raisedSince=-1,this.detect(e)}velocity(){const t=this.buf.length;if(t<2)return{vx:0,vy:0};let e=0,i=0,s=0;for(const _ of this.buf)e+=_.t,i+=_.x,s+=_.y;e/=t,i/=t,s/=t;let r=0,o=0,a=0;for(const _ of this.buf){const m=_.t-e;r+=m*(_.x-i),o+=m*(_.y-s),a+=m*m}if(a<1e-8)return{vx:0,vy:0};const c=this.buf[t-2],l=this.buf[t-1],h=Math.max(.001,l.t-c.t),u=(l.x-c.x)/h,f=(l.y-c.y)/h,p=r/a,g=o/a;return Math.hypot(u,f)>Math.hypot(p,g)?{vx:(p+u)/2,vy:(g+f)/2}:{vx:p,vy:g}}detect(t){const{vx:e,vy:i}=this.velocity(),s=this.settings.sensitivity;this.prevSpeed=this.speed;const r=Math.hypot(e,i);this.speed=r*s,this.peakSpeed=Math.max(this.speed,this.peakSpeed*.92),r>.02&&(this.lastDir={x:e/r,y:-i/r});const o=this.active;o&&t<this.activeUntil&&(this.speed>o.speed?(o.speed=this.speed,o.power=this.powerOf(this.speed),o.dirX=this.lastDir.x,o.dirY=this.lastDir.y,this.fillWrist(o)):this.speed<o.speed*.6&&(this.activeUntil=t));const a=this.settings.swingThreshold;if(!this.armed){const c=t-this.lastSwingT,l=this.lastDir.x*this.swingDir.x+this.lastDir.y*this.swingDir.y;(this.speed<a*.5&&c>.1||c>.08&&l<-.25)&&(this.armed=!0)}return this.armed&&this.speed>=a?this.emit(t,this.speed):null}powerOf(t){const e=this.settings.swingThreshold;return Math.max(0,Math.min(1,(t-e*.85)/(e*2.65)))}fillWrist(t){const e=this.roll-this.neutral.roll;t.wrist=Math.max(-1,Math.min(1,t.dirY*.85+Math.max(-1,Math.min(1,e))*.35));const i=this.settings.handedness==="right"?1:-1,s=this.palm!==0&&this.neutral.palm!==0&&this.palm!==this.neutral.palm;t.backhand=t.dirX*i>.3||s&&t.dirX*i>-.2}handleMissing(t){const e=this.present;this.present=!1,this.buf.length=0,this.raisedSince=-1;const i=this.settings.swingThreshold;return e&&this.armed&&this.speed>=i*.7&&this.speed>=this.prevSpeed?this.emit(t,Math.max(i,this.speed*1.15)):(this.speed*=.5,null)}emit(t,e){this.armed=!1,this.lastSwingT=t,this.swingDir={...this.lastDir};const i={t,speed:e,power:this.powerOf(e),dirX:this.lastDir.x,dirY:this.lastDir.y,wrist:0,backhand:!1,style:"auto",source:this.source};return this.fillWrist(i),this.active=i,this.activeUntil=t+.14,i}}var ao=typeof self<"u"?self:{};function Pm(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=ao,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function Fs(){throw Error("Invalid UTF8")}function Lp(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let mc,uh;const vS=typeof TextDecoder<"u";let yS;const xS=typeof TextEncoder<"u";function Lm(n){if(xS)n=(yS||=new TextEncoder).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){const r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function Im(n){ao.setTimeout((()=>{throw n}),0)}var fu,MS=Pm(610401301,!1),Ip=Pm(748402147,!0);function Dp(){var n=ao.navigator;return n&&(n=n.userAgent)?n:""}const Up=ao.navigator;function el(n){return el[" "](n),n}fu=Up&&Up.userAgentData||null,el[" "]=function(){};const Dm={};let na=null;function SS(n){const t=n.length;let e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);const i=new Uint8Array(e);let s=0;return(function(r,o){function a(l){for(;c<r.length;){const h=r.charAt(c++),u=na[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}Um();let c=0;for(;;){const l=a(-1),h=a(0),u=a(64),f=a(64);if(f===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),f!=64&&o(u<<6&192|f))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function Um(){if(!na){na={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){const i=n.concat(t[e].split(""));Dm[e]=i;for(let s=0;s<i.length;s++){const r=i[s];na[r]===void 0&&(na[r]=s)}}}}var bS=typeof Uint8Array<"u",Nm=!(!(MS&&fu&&fu.brands.length>0)&&(Dp().indexOf("Trident")!=-1||Dp().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Np=/[-_.]/g,wS={"-":"+",_:"/",".":"="};function ES(n){return wS[n]||""}function Fm(n){if(!Nm)return SS(n);n=Np.test(n)?n.replace(Np,ES):n,n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Qu(n){return bS&&n!=null&&n instanceof Uint8Array}var co={};function nr(){return TS||=new Ai(null,co)}function td(n){Om(co);var t=n.g;return(t=t==null||Qu(t)?t:typeof t=="string"?Fm(t):null)==null?t:n.g=t}var Ai=class{h(){return new Uint8Array(td(this)||0)}constructor(n,t){if(Om(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};let TS,AS;function Om(n){if(n!==co)throw Error("illegal external caller")}function Bm(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function pu(n){return Bm(n=Error(n),"warning"),n}function lo(n,t){if(n!=null){var e=AS??={},i=e[n]||0;i>=t||(e[n]=i+1,Bm(n=Error(),"incident"),Im(n))}}function wo(){return typeof BigInt=="function"}var Eo=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Li(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var RS=Li("jas",void 0,!0),Fp=Li(void 0,"0di"),Jo=Li(void 0,"1oa"),Bn=Li(void 0,Symbol()),CS=Li(void 0,"0ub"),PS=Li(void 0,"0ubs"),mu=Li(void 0,"0ubsb"),LS=Li(void 0,"0actk"),ho=Li("m_m","Pa",!0),Op=Li();const km={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},zm=Object.defineProperties,bt=Eo?RS:"Ga";var hr;const Bp=[];function wa(n,t){Eo||bt in n||zm(n,km),n[bt]|=t}function tn(n,t){Eo||bt in n||zm(n,km),n[bt]=t}function Ea(n){return wa(n,34),n}function va(n){return wa(n,8192),n}tn(Bp,7),hr=Object.freeze(Bp);var uo={};function zn(n,t){return t===void 0?n.h!==ir&&!!(2&(0|n.v[bt])):!!(2&t)&&n.h!==ir}const ir={};function ed(n,t){if(n!=null){if(typeof n=="string")n=n?new Ai(n,co):nr();else if(n.constructor!==Ai)if(Qu(n))n=n.length?new Ai(new Uint8Array(n),co):nr();else{if(!t)throw Error();n=void 0}}return n}class kp{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var IS=Object.freeze({});function Hm(n,t,e){const i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(const a in n)!isNaN(a)&&e(+a,n[a])}}var Vm={};function To(n){return 128&n?Vm:void 0}function nl(n){return n.Na=!0,n}var DS=nl((n=>typeof n=="number")),zp=nl((n=>typeof n=="string")),US=nl((n=>typeof n=="boolean")),il=typeof ao.BigInt=="function"&&typeof ao.BigInt(0)=="bigint";function kn(n){var t=n;if(zp(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(DS(t)&&!Number.isSafeInteger(t))throw Error(String(t));return il?BigInt(n):n=US(n)?n?"1":"0":zp(n)?n.trim()||"0":String(n)}var gu=nl((n=>il?n>=FS&&n<=BS:n[0]==="-"?Hp(n,NS):Hp(n,OS)));const NS=Number.MIN_SAFE_INTEGER.toString(),FS=il?BigInt(Number.MIN_SAFE_INTEGER):void 0,OS=Number.MAX_SAFE_INTEGER.toString(),BS=il?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Hp(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){const i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}const kS=typeof Uint8Array.prototype.slice=="function";let zS,Re=0,Ge=0;function Vp(n){const t=n>>>0;Re=t,Ge=(n-t)/4294967296>>>0}function fo(n){if(n<0){Vp(-n);const[t,e]=sd(Re,Ge);Re=t>>>0,Ge=e>>>0}else Vp(n)}function nd(n){const t=zS||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+n,!0),Ge=0,Re=t.getUint32(0,!0)}function Gm(n,t){const e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:ya(n,t)}function HS(n,t){return kn(wo()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):ya(n,t))}function Wm(n,t){return wo()?kn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):kn(id(n,t))}function ya(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else wo()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+Gp(e)+Gp(n));return e}function Gp(n){return n=String(n),"0000000".slice(n.length)+n}function id(n,t){if(2147483648&t)if(wo())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=sd(n,t);n="-"+ya(e,i)}else n=ya(n,t);return n}function sl(n){if(n.length<16)fo(Number(n));else if(wo())n=BigInt(n),Re=Number(n&BigInt(4294967295))>>>0,Ge=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");Ge=Re=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const r=Number(n.slice(i,s));Ge*=1e6,Re=1e6*Re+r,Re>=4294967296&&(Ge+=Math.trunc(Re/4294967296),Ge>>>=0,Re>>>=0)}if(t){const[i,s]=sd(Re,Ge);Re=i,Ge=s}}}function sd(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function fi(n){return Array.prototype.slice.call(n)}const Ta=typeof BigInt=="function"?BigInt.asIntN:void 0,VS=typeof BigInt=="function"?BigInt.asUintN:void 0,sr=Number.isSafeInteger,rl=Number.isFinite,po=Math.trunc,GS=kn(0);function ia(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function wi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function xa(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function Xm(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}const WS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Aa(n){switch(typeof n){case"bigint":return!0;case"number":return rl(n);case"string":return WS.test(n);default:return!1}}function Ao(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return rl(n)?0|n:void 0}function qm(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return rl(n)?n>>>0:void 0}function Ym(n){const t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(sl(n),id(Re,Ge))}function rd(n){if(n=po(n),!sr(n)){fo(n);var t=Re,e=Ge;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=Gm(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function jm(n){var t=po(Number(n));return sr(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),Ym(n))}function $m(n){var t=po(Number(n));return sr(t)?kn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),wo()?kn(Ta(64,BigInt(n))):kn(Ym(n)))}function Km(n){return sr(n)?n=kn(rd(n)):(n=po(n),sr(n)?n=String(n):(fo(n),n=id(Re,Ge)),n=kn(n)),n}function Wc(n){const t=typeof n;return n==null?n:t==="bigint"?kn(Ta(64,n)):Aa(n)?t==="string"?$m(n):Km(n):void 0}function Jm(n){if(typeof n!="string")throw Error();return n}function Ra(n){if(n!=null&&typeof n!="string")throw Error();return n}function on(n){return n==null||typeof n=="string"?n:void 0}function od(n,t,e,i){return n!=null&&n[ho]===uo?n:Array.isArray(n)?((i=(e=0|n[bt])|32&i|2&i)!==e&&tn(n,i),new t(n)):(e?2&i?((n=t[Fp])||(Ea((n=new t).v),n=t[Fp]=n),t=n):t=new t:t=void 0,t)}function XS(n,t,e){if(t)t:{if(!Aa(t=n))throw pu("int64");switch(typeof t){case"string":t=$m(t);break t;case"bigint":t=kn(Ta(64,t));break t;default:t=Km(t)}}else t=Wc(n);return(n=t)==null?e?GS:void 0:n}const qS={};let YS=(function(){try{return el(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class dh{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const jS=YS?(Object.setPrototypeOf(dh.prototype,Map.prototype),Object.defineProperties(dh.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),dh):class extends Map{constructor(){super()}};function Wp(n){return n}function fh(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var Ki=class extends jS{constructor(n,t,e=Wp,i=Wp){super(),this.J=0|n[bt],this.K=t,this.S=e,this.fa=this.K?$S:i;for(let s=0;s<n.length;s++){const r=n[s],o=e(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return va(Array.from(super.entries(),n))}clear(){fh(this),super.clear()}delete(n){return fh(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new kp(n,KS,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new kp(n,Ki.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return fh(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function $S(n,t,e,i,s,r){return n=od(n,i,e,r),s&&(n=cd(n)),n}function KS(n){return[n,this.get(n)]}let JS;function Xp(){return JS||=new Ki(Ea([]),void 0,void 0,void 0,qS)}function ol(n){return Bn?n[Bn]:void 0}function Xc(n,t){for(const e in n)!isNaN(e)&&t(n,+e,n[e])}Ki.prototype.toJSON=void 0;var _u=class{};const ZS={Ka:!0};function QS(n,t){t<100||lo(PS,1)}function al(n,t,e,i){const s=i!==void 0;i=!!i;var r,o=Bn;!s&&Eo&&o&&(r=n[o])&&Xc(r,QS),o=[];var a=n.length;let c;r=4294967295;let l=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(c=a&&n[a-1],c!=null&&typeof c=="object"&&c.constructor===Object?r=--a:c=void 0,!h||128&t||s||(l=!0,r=r-u+u)),t=void 0;for(var f=0;f<a;f++){let p=n[f];if(p!=null&&(p=e(p,i))!=null)if(h&&f>=r){const g=f-u;(t??={})[g]=p}else o[f]=p}if(c)for(let p in c){if((a=c[p])==null||(a=e(a,i))==null)continue;let g;f=+p,h&&!Number.isNaN(f)&&(g=f+u)<r?o[g]=a:(t??={})[p]=a}return t&&(l?o.push(t):o[r]=t),s&&Bn&&(n=ol(n))&&n instanceof _u&&(o[Bn]=(function(p){const g=new _u;return Xc(p,((_,m,d)=>{g[m]=fi(d)})),g.da=p.da,g})(n)),o}function tb(n){return n[0]=Ma(n[0]),n[1]=Ma(n[1]),n}function Ma(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return gu(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[bt];return n.length===0&&1&t?void 0:al(n,t,Ma)}if(n!=null&&n[ho]===uo)return Zm(n);if(n instanceof Ai){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(Nm){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),Um(),e=Dm[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let l=0,h=0;for(;l<t.length-2;l+=3){var r=t[l],o=t[l+1],a=t[l+2],c=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=c+r+o+a}switch(c=0,a=s,t.length-l){case 2:a=e[(15&(c=t[l+1]))<<2]||s;case 1:t=t[l],i[h]=e[t>>2]+e[(3&t)<<4|c>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof Ki?n=n.size!==0?n.V(tb):void 0:void 0}return n}let eb,nb;function Zm(n){return al(n=n.v,0|n[bt],Ma)}function $s(n,t){return Qm(n,t[0],t[1])}function Qm(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[bt],Ip&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Ip)throw Error("carr");lo(LS,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&tn(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;const c=e[o];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in c)(r=+a)<o&&(e[r+t]=c[a],delete c[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return tn(n,64|s|i),n}function ib(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[bt];return n.length===0&&1&e?void 0:qp(n,e,t)}if(n!=null&&n[ho]===uo)return Yp(n);if(n instanceof Ki){if(2&(t=n.J))return n;if(!n.size)return;if(e=Ea(n.V()),n.K)for(n=0;n<e.length;n++){const i=e[n];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[ho]===uo?Yp(s):Array.isArray(s)?qp(s,0|s[bt],!!(32&t)):void 0,i[1]=s}return e}return n instanceof Ai?n:void 0}function qp(n,t,e){return 2&t||(!e||4096&t||16&t?n=Ro(n,t,!1,e&&!(16&t)):(wa(n,34),4&t&&Object.freeze(n))),n}function ad(n,t,e){return n=new n.constructor(t),e&&(n.h=ir),n.m=ir,n}function Yp(n){const t=n.v,e=0|t[bt];return zn(n,e)?n:ld(n,t,e)?ad(n,t):Ro(t,e)}function Ro(n,t,e,i){return i??=!!(34&t),n=al(n,t,ib,i),i=32,e&&(i|=2),tn(n,t=16769217&t|i),n}function cd(n){const t=n.v,e=0|t[bt];return zn(n,e)?ld(n,t,e)?ad(n,t,!0):new n.constructor(Ro(t,e,!1)):n}function Co(n){if(n.h!==ir)return!1;var t=n.v;return wa(t=Ro(t,0|t[bt]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function Po(n){if(!Co(n)&&zn(n,0|n.v[bt]))throw Error()}function ur(n,t){t===void 0&&(t=0|n[bt]),32&t&&!(4096&t)&&tn(n,4096|t)}function ld(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(tn(t,2|e),n.h=ir,!0)}const tg=kn(0),ls={};function Ce(n,t,e,i,s){if((t=Ji(n.v,t,e,s))!==null||i&&n.m!==ir)return t}function Ji(n,t,e,i){if(t===-1)return null;const s=t+(e?0:-1),r=n.length-1;let o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function ye(n,t,e,i){Po(n),Ke(n=n.v,0|n[bt],t,e,i)}function Ke(n,t,e,i,s){const r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??=0|n[bt])>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function qs(){return IS===void 0?2:4}function Ys(n,t,e,i,s){let r=n.v,o=0|r[bt];i=zn(n,o)?1:i,s=!!s||i===3,i===2&&Co(n)&&(r=n.v,o=0|r[bt]);let a=(n=hd(r,t))===hr?7:0|n[bt],c=ud(a,o);var l=!(4&c);if(l){4&c&&(n=fi(n),a=0,c=Js(c,o),o=Ke(r,o,t,n));let h=0,u=0;for(;h<n.length;h++){const f=e(n[h]);f!=null&&(n[u++]=f)}u<h&&(n.length=u),e=-513&(4|c),c=e&=-1025,c&=-4097}return c!==a&&(tn(n,c),2&c&&Object.freeze(n)),eg(n,c,r,o,t,i,l,s)}function eg(n,t,e,i,s,r,o,a){let c=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Ks(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==c&&tn(n,t),Object.freeze(n)):(r===2&&Ks(t)&&(n=fi(n),c=0,t=Js(t,i),i=Ke(e,i,s,n)),Ks(t)||(a||(t|=16),t!==c&&tn(n,t))),2&t||!(4096&t||16&t)||ur(e,i),n}function hd(n,t,e){return n=Ji(n,t,e),Array.isArray(n)?n:hr}function ud(n,t){return 2&t&&(n|=2),1|n}function Ks(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function ng(n){return ed(n,!0)}function ig(n){n=fi(n);for(let t=0;t<n.length;t++){const e=n[t]=fi(n[t]);Array.isArray(e[1])&&(e[1]=Ea(e[1]))}return va(n)}function fs(n,t,e,i){Po(n),Ke(n=n.v,0|n[bt],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function Lo(n,t,e){if(2&t)throw Error();const i=To(t);let s=hd(n,e,i),r=s===hr?7:0|s[bt],o=ud(r,t);return(2&o||Ks(o)||16&o)&&(o===r||Ks(o)||tn(s,o),s=fi(s),r=0,o=Js(o,t),Ke(n,t,e,s,i)),o&=-13,o!==r&&tn(s,o),s}function ph(n,t){var e=jg;return fd(dd(n=n.v),n,void 0,e)===t?t:-1}function dd(n){if(Eo)return n[Jo]??(n[Jo]=new Map);if(Jo in n)return n[Jo];const t=new Map;return Object.defineProperty(n,Jo,{value:t}),t}function sg(n,t,e,i,s){const r=dd(n),o=fd(r,n,t,e,s);return o!==i&&(o&&(t=Ke(n,t,o,void 0,s)),r.set(e,i)),t}function fd(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Ji(t,a,s)!=null&&(r!==0&&(e=Ke(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function pd(n,t,e){let i=0|n[bt];const s=To(i),r=Ji(n,e,s);let o;if(r!=null&&r[ho]===uo){if(!zn(r))return Co(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[bt];2&a&&(o=Ro(o,a))}return o=$s(o,t),o!==r&&Ke(n,i,e,o,s),o}function rg(n,t,e,i,s){let r=!1;if((i=Ji(n,i,s,(o=>{const a=od(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!zn(i)&&ur(n,t),i}function re(n,t,e,i){let s=n.v,r=0|s[bt];if((t=rg(s,r,t,e,i))==null)return t;if(r=0|s[bt],!zn(n,r)){const o=cd(t);o!==t&&(Co(n)&&(s=n.v,r=0|s[bt]),r=Ke(s,r,e,t=o,i),ur(s,r))}return t}function og(n,t,e,i,s,r,o,a){var c=zn(n,e);r=c?1:r,o=!!o||r===3,c=a&&!c,(r===2||c)&&Co(n)&&(e=0|(t=n.v)[bt]);var l=(n=hd(t,s))===hr?7:0|n[bt],h=ud(l,e);if(a=!(4&h)){var u=n,f=e;const p=!!(2&h);p&&(f|=2);let g=!p,_=!0,m=0,d=0;for(;m<u.length;m++){const x=od(u[m],i,!1,f);if(x instanceof i){if(!p){const M=zn(x);g&&=!M,_&&=M}u[d++]=x}}d<m&&(u.length=d),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==l&&(tn(n,h),2&h&&Object.freeze(n)),c&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(Ks(h)&&(n=fi(n),h=Js(h,e),e=Ke(t,e,s,n)),i=n,c=h,l=0;l<i.length;l++)(u=i[l])!==(h=cd(u))&&(i[l]=h);c|=8,tn(n,h=c=i.length?4096|c:-4097&c)}return eg(n,h,t,e,s,r,a,o)}function Zi(n,t,e){const i=n.v;return og(n,i,0|i[bt],t,e,qs(),!1,!0)}function ag(n){return n==null&&(n=void 0),n}function Ut(n,t,e,i,s){return ye(n,e,i=ag(i),s),i&&!zn(i)&&ur(n.v),n}function ha(n,t,e,i){t:{var s=i=ag(i);Po(n);const r=n.v;let o=0|r[bt];if(s==null){const a=dd(r);if(fd(a,r,o,e)!==t)break t;a.set(e,0)}else o=sg(r,o,e,t);Ke(r,o,t,s)}i&&!zn(i)&&ur(n.v)}function Js(n,t){return-273&(2&t?2|n:-3&n)}function md(n,t,e,i){var s=i;Po(n),n=og(n,i=n.v,0|i[bt],e,t,2,!0),s=s??new e,n.push(s),t=e=n===hr?7:0|n[bt],(s=zn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&tn(n,e),s||ur(i)}function ti(n,t,e){return Ao(Ce(n,t,void 0,e))}function Oe(n,t){return Ce(n,t,void 0,void 0,wi)??0}function Qi(n,t,e){if(e!=null){if(typeof e!="number"||!rl(e))throw pu("int32");e|=0}ye(n,t,e)}function Ct(n,t,e){ye(n,t,ia(e))}function Hn(n,t,e){fs(n,t,Ra(e),"")}function qc(n,t,e){{Po(n);const o=n.v;let a=0|o[bt];if(e==null)Ke(o,a,t);else{var i=n=e===hr?7:0|e[bt],s=Ks(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=fi(e),i=0,n=Js(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){const c=e[s],l=Jm(c);Object.is(c,l)||(r&&(e=fi(e),i=0,n=Js(n,a),r=!1),e[s]=l)}n!==i&&(r&&(e=fi(e),n=Js(n,a)),tn(e,n)),Ke(o,a,t,e)}}}function cl(n,t,e){Po(n),Ys(n,t,on,2,!0).push(Jm(e))}var Nr=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function gd(n,t){if(typeof n=="string")return new Nr(Fm(n),t);if(Array.isArray(n))return new Nr(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new Nr(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new Nr(n,!1);if(n.constructor===Ai)return t=td(n)||new Uint8Array(0),new Nr(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new Nr(n,!1);throw Error()}function _d(n,t){let e,i=0,s=0,r=0;const o=n.h;let a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Zs(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function vd(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const r=s[e++];if(t|=r,(128&r)==0)return Zs(n,e),!!(127&t)}throw Error()}function bs(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Zs(n,e),s}function Ci(n){return bs(n)>>>0}function Yc(n){var t=n.h;const e=n.g;var i=t[e],s=t[e+1];const r=t[e+2];return t=t[e+3],Zs(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function sb(n){return bs(n)}function Zs(n,t){if(n.g=t,t>n.l)throw Error()}function cg(n,t){if(t<0)throw Error();const e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function lg(n,t){if(t==0)return nr();var e=cg(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):kS?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?nr():new Ai(e,co)}var jp=[];function hg(n,t,e,i){if(jc.length){const s=jc.pop();return s.o(i),s.g.init(n,t,e,i),s}return new rb(n,t,e,i)}function ug(n){n.g.clear(),n.l=-1,n.h=-1,jc.length<100&&jc.push(n)}function dg(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=Ci(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function Pc(n){switch(n.h){case 0:n.h!=0?Pc(n):vd(n.g);break;case 1:Zs(n=n.g,n.g+8);break;case 2:if(n.h!=2)Pc(n);else{var t=Ci(n.g);Zs(n=n.g,n.g+t)}break;case 5:Zs(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!dg(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}Pc(n)}break;default:throw Error()}}function Ca(n,t,e){const i=n.g.l;var s=Ci(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function yd(n){var t=Ci(n.g),e=cg(n=n.g,t);if(n=n.h,vS){var i,s=n;(i=uh)||(i=uh=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(mc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),mc=!0}catch{mc=!1}}throw!mc&&(uh=void 0),a}}else{t=(r=e)+t,e=[];let a,c=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?Fs():(a=n[r++],o<194||(192&a)!=128?(r--,Fs()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?Fs():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,Fs()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Fs():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,Fs()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):Fs(),e.length>=8192&&(c=Lp(c,e),e.length=0)}r=Lp(c,e)}return r}function fg(n){const t=Ci(n.g);return lg(n.g,t)}function ll(n,t,e){var i=Ci(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var rb=class{constructor(n,t,e,i){if(jp.length){const s=jp.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:c=!1}={}){this.Y=a,this.ea=c,s&&(s=gd(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},jc=[];function $p(n){return n?/^\d+$/.test(n)?(sl(n),new vu(Re,Ge)):null:ob||=new vu(0,0)}var vu=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let ob;function Kp(n){return n?/^-?\d+$/.test(n)?(sl(n),new yu(Re,Ge)):null:ab||=new yu(0,0)}var yu=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let ab;function $r(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function Io(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function hl(n,t){if(t>=0)Io(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function xd(n){var t=Re;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function mo(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function ni(n,t,e){Io(n.g,8*t+e)}function Md(n,t){return ni(n,t,2),t=n.g.end(),mo(n,t),t.push(n.h),t}function Sd(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function ul(n,t,e){ni(n,t,2),Io(n.g,e.length),mo(n,n.g.end()),mo(n,e)}function $c(n,t,e,i){e!=null&&(t=Md(n,t),i(e,n),Sd(n,t))}function Ii(){const n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var bd=Ii(),pg=Ii(),wd=Ii(),Ed=Ii(),Td=Ii(),mg=Ii(),cb=Ii(),dl=Ii(),gg=Ii(),_g=Ii();function Di(n,t,e){var i=n.v;Bn&&Bn in i&&(i=i[Bn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var wt=class{constructor(n,t){this.v=Qm(n,t,void 0,2048)}toJSON(){return Zm(this)}j(){var n=Gb,t=this.v,e=n.g,i=Bn;if(Eo&&i&&t[i]?.[e]!=null&&lo(CS,3),t=n.g,Op&&Bn&&Op===void 0&&(i=(e=this.v)[Bn])&&(i=i.da))try{i(e,t,ZS)}catch(s){Im(s)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){const n=this.v,t=0|n[bt];return ld(this,n,t)?ad(this,n,!0):new this.constructor(Ro(n,t,!1))}};wt.prototype[ho]=uo,wt.prototype.toString=function(){return this.v.toString()};var Do=class{constructor(n,t,e){this.g=n,this.h=t,n=bd,this.l=!!n&&e===n||!1}};function fl(n,t){return new Do(n,t,bd)}function vg(n,t,e,i,s){$c(n,e,Sg(t,i),s)}const lb=fl((function(n,t,e,i,s){return n.h===2&&(Ca(n,pd(t,i,e),s),!0)}),vg),hb=fl((function(n,t,e,i,s){return n.h===2&&(Ca(n,pd(t,i,e),s),!0)}),vg);var pl=Symbol(),ml=Symbol(),xu=Symbol(),Jp=Symbol(),Zp=Symbol();let yg,xg;function dr(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return eb||=[0,void 0,!0];case"number":return u>0?void 0:u===0?nb||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,yg??=r,xg??=i[o+1],r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let u;typeof r=="number"&&(c+=r,r=i[++o]);var l=void 0;if(r instanceof Do?u=r:(u=lb,o--),u?.l){r=i[++o],l=i;var h=o;typeof r=="function"&&(r=r(),l[h]=r),l=r}for(h=c+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);c<h;c++){const f=a[c];l?e(s,c,u,l,f):t(s,c,u,f)}}return i[n]=s}function Mg(n){return Array.isArray(n)?n[0]instanceof Do?n:[hb,n]:[n,void 0]}function Sg(n,t){return n instanceof wt?n.v:Array.isArray(n)?$s(n,t):void 0}function Ad(n,t,e,i){const s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function Rd(n,t,e,i,s){const r=e.g;let o,a;n[t]=(c,l,h)=>r(c,l,h,a||=dr(ml,Ad,Rd,i).T,o||=Cd(i),s)}function Cd(n){let t=n[xu];if(t!=null)return t;const e=dr(ml,Ad,Rd,n);return t=e.ma?(i,s)=>yg(i,s,e):(i,s)=>{for(;dg(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=db(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Pc(a),a.ha)var c=void 0;else c=a.g.g-o,a.g.g=o,c=lg(a.g,c);o=void 0,a=i,c&&((o=a[Bn]??(a[Bn]=new _u))[r]??(o[r]=[])).push(c)}}return(i=ol(i))&&(i.da=e.qa[Zp]),!0},n[xu]=t,n[Zp]=ub.bind(n),t}function ub(n,t,e,i){var s=this[ml];const r=this[xu],o=$s(void 0,s.T),a=ol(n);if(a){var c=!1,l=s.ba;if(l){if(s=(h,u,f)=>{if(f.length!==0)if(l[u])for(const p of f){h=hg(p);try{c=!0,r(o,h)}finally{ug(h)}}else i?.(n,u,f)},t==null)Xc(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(c){let h=0|n[bt];if(2&h&&2048&h&&!e?.Ka)throw Error();const u=To(h),f=(p,g)=>{if(Ji(n,p,u)!=null){if(e?.Qa===1)return;throw Error()}g!=null&&(h=Ke(n,h,p,g,u)),delete a[p]};t==null?Hm(o,0|o[bt],((p,g)=>{f(p,g)})):f(t,Ji(o,t,u))}}}}function db(n){const t=(n=Mg(n))[0].g;if(n=n[1]){const e=Cd(n),i=dr(ml,Ad,Rd,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function gl(n,t,e){n[t]=e.h}function _l(n,t,e,i){let s,r;const o=e.h;n[t]=(a,c,l)=>o(a,c,l,r||=dr(pl,gl,_l,i).T,s||=bg(i))}function bg(n){let t=n[Jp];if(!t){const e=dr(pl,gl,_l,n);t=(i,s)=>wg(i,s,e),n[Jp]=t}return t}function wg(n,t,e){Hm(n,0|n[bt],((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ba)&&(c=c[a])){var l=(c=Mg(c))[0].h;if(c=c[1]){const h=bg(c),u=dr(pl,gl,_l,c).T;c=o.ma?xg(u,h):(f,p,g)=>l(f,p,g,u,h)}else c=l;return o[a]=c}})(e,i);r?r(t,s,i):i<500||lo(mu,3)}})),(n=ol(n))&&Xc(n,((i,s,r)=>{for(mo(t,t.g.end()),i=0;i<r.length;i++)mo(t,td(r[i])||new Uint8Array(0))}))}const fb=kn(0);function Uo(n,t){if(Array.isArray(t)){var e=0|t[bt];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&tn(t,n),2&n&&Object.freeze(t),t}}function gn(n,t,e){return new Do(n,t,e)}function No(n,t,e){return new Do(n,t,e)}function _n(n,t,e){Ke(n,0|n[bt],t,e,To(0|n[bt]))}var pb=fl((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=fi(n=Ca(n,$s([void 0,void 0],i),s)),s=To(i=0|t[bt]),2&i)throw Error();let r=Ji(t,e,s);if(r instanceof Ki)(2&r.J)!=0?(r=r.V(),r.push(n),Ke(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[bt];8192&o||tn(r,o|=8192),2&o&&(r=ig(r),Ke(t,i,e,r,s)),r.push(n)}else Ke(t,i,e,va([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof Ki)t.forEach(((r,o)=>{$c(n,e,$s([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&$c(n,e,$s(o,i),s)}va(t)}}));function Eg(n,t,e){(t=wi(t))!=null&&(ni(n,e,5),n=n.g,nd(t),xd(n))}function Tg(n,t,e){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Ta(64,i));if(Aa(i)){if(s==="string")return jm(i);if(s==="number")return rd(i)}})(t),t!=null&&(typeof t=="string"&&Kp(t),t!=null))switch(ni(n,e,0),typeof t){case"number":n=n.g,fo(t),$r(n,Re,Ge);break;case"bigint":e=BigInt.asUintN(64,t),e=new yu(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),$r(n.g,e.h,e.g);break;default:e=Kp(t),$r(n.g,e.h,e.g)}}function Ag(n,t,e){(t=Ao(t))!=null&&t!=null&&(ni(n,e,0),hl(n.g,t))}function Rg(n,t,e){(t=Xm(t))!=null&&(ni(n,e,0),n.g.g.push(t?1:0))}function Cg(n,t,e){(t=on(t))!=null&&ul(n,e,Lm(t))}function Pg(n,t,e,i,s){$c(n,e,Sg(t,i),s)}function Lg(n,t,e){(t=t==null||typeof t=="string"||t instanceof Ai?t:void 0)!=null&&ul(n,e,gd(t,!0).buffer)}function Ig(n,t,e){(t=qm(t))!=null&&t!=null&&(ni(n,e,0),Io(n.g,t))}function Dg(n,t,e){return(n.h===5||n.h===2)&&(t=Lo(t,0|t[bt],e),n.h==2?ll(n,Yc,t):t.push(Yc(n.g)),!0)}var We=gn((function(n,t,e){return n.h===5&&(_n(t,e,Yc(n.g)),!0)}),Eg,dl),mb=No(Dg,(function(n,t,e){if((t=Uo(wi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(ni(i,s,5),i=i.g,nd(r),xd(i))}}),dl),Pd=No(Dg,(function(n,t,e){if((t=Uo(wi,t))!=null&&t.length){ni(n,e,2),Io(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,nd(t[i]),xd(e)}}),dl),gb=gn((function(n,t,e){return n.h===5&&(_n(t,e,(n=Yc(n.g))===0?void 0:n),!0)}),Eg,dl),ws=gn((function(n,t,e){return n.h!==0?n=!1:(_n(t,e,_d(n.g,Wm)),n=!0),n}),Tg,mg),mh=gn((function(n,t,e){return n.h!==0?t=!1:(_n(t,e,(n=_d(n.g,Wm))===fb?void 0:n),t=!0),t}),Tg,mg),_b=gn((function(n,t,e){return n.h!==0?n=!1:(_n(t,e,_d(n.g,HS)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(VS(64,i));if(Aa(i)){if(s==="string")return s=po(Number(i)),sr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(sl(i),i=ya(Re,Ge))),i;if(s==="number")return(i=po(i))>=0&&sr(i)||(fo(i),i=Gm(Re,Ge)),i}})(t),t!=null&&(typeof t=="string"&&$p(t),t!=null))switch(ni(n,e,0),typeof t){case"number":n=n.g,fo(t),$r(n,Re,Ge);break;case"bigint":e=BigInt.asUintN(64,t),e=new vu(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),$r(n.g,e.h,e.g);break;default:e=$p(t),$r(n.g,e.h,e.g)}}),cb),$e=gn((function(n,t,e){return n.h===0&&(_n(t,e,bs(n.g)),!0)}),Ag,Ed),Pa=No((function(n,t,e){return(n.h===0||n.h===2)&&(t=Lo(t,0|t[bt],e),n.h==2?ll(n,bs,t):t.push(bs(n.g)),!0)}),(function(n,t,e){if((t=Uo(Ao,t))!=null&&t.length){e=Md(n,e);for(let i=0;i<t.length;i++)hl(n.g,t[i]);Sd(n,e)}}),Ed),Wr=gn((function(n,t,e){return n.h===0&&(_n(t,e,(n=bs(n.g))===0?void 0:n),!0)}),Ag,Ed),Pe=gn((function(n,t,e){return n.h===0&&(_n(t,e,vd(n.g)),!0)}),Rg,pg),Qs=gn((function(n,t,e){return n.h===0&&(_n(t,e,(n=vd(n.g))===!1?void 0:n),!0)}),Rg,pg),un=No((function(n,t,e){return n.h===2&&(n=yd(n),Lo(t,0|t[bt],e).push(n),!0)}),(function(n,t,e){if((t=Uo(on,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&ul(i,s,Lm(r))}}),wd),gs=gn((function(n,t,e){return n.h===2&&(_n(t,e,(n=yd(n))===""?void 0:n),!0)}),Cg,wd),xe=gn((function(n,t,e){return n.h===2&&(_n(t,e,yd(n)),!0)}),Cg,wd),sn=(function(n,t,e=bd){return new Do(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=$s(void 0,i),Lo(t,0|t[bt],e).push(i),Ca(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Pg(n,t[r],e,i,s);1&(n=0|t[bt])||tn(t,1|n)}})),Te=fl((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[bt];return sg(t,o,r,e,To(o)),Ca(n,t=pd(t,i,e),s),!0}),Pg),Ug=gn((function(n,t,e){return n.h===2&&(_n(t,e,fg(n)),!0)}),Lg,gg),vb=No((function(n,t,e){return(n.h===0||n.h===2)&&(t=Lo(t,0|t[bt],e),n.h==2?ll(n,Ci,t):t.push(Ci(n.g)),!0)}),(function(n,t,e){if((t=Uo(qm,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(ni(i,s,0),Io(i.g,r))}}),Td),yb=gn((function(n,t,e){return n.h===0&&(_n(t,e,(n=Ci(n.g))===0?void 0:n),!0)}),Ig,Td),dn=gn((function(n,t,e){return n.h===0&&(_n(t,e,bs(n.g)),!0)}),(function(n,t,e){(t=Ao(t))!=null&&(t=parseInt(t,10),ni(n,e,0),hl(n.g,t))}),_g);class xb{constructor(t,e){var i=Gn;this.g=t,this.h=e,this.m=re,this.j=Ut,this.defaultValue=void 0,this.l=i.Oa!=null?Vm:void 0}register(){el(this)}}function Ui(n,t){return new xb(n,t)}function Ts(n,t){return(e,i)=>{{const r={ea:!0};i&&Object.assign(r,i),e=hg(e,void 0,void 0,r);try{const o=new n,a=o.v;Cd(t)(a,e);var s=o}finally{ug(e)}}return s}}function vl(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};wg(this.v,t,dr(pl,gl,_l,n)),mo(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var Qp=class extends wt{constructor(n){super(n)}},t0=[0,gs,gn((function(n,t,e){return n.h===2&&(_n(t,e,(n=fg(n))===nr()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof wt){const i=t.Ra;return void(i?(t=i(t),t!=null&&ul(n,e,gd(t,!0).buffer)):lo(mu,3))}if(Array.isArray(t))return void lo(mu,3)}Lg(n,t,e)}),gg)];let gh,e0=globalThis.trustedTypes;function n0(n){var t;return gh===void 0&&(gh=(function(){let e=null;if(!e0)return e;try{const i=s=>s;e=e0.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=gh)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function gc(n,...t){if(t.length===0)return n0(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return n0(e)}var Ng=[0,$e,dn,Pe,-1,Pa,dn,-1,Pe],Mb=class extends wt{constructor(n){super(n)}},Fg=[0,Pe,xe,Pe,dn,-1,No((function(n,t,e){return(n.h===0||n.h===2)&&(t=Lo(t,0|t[bt],e),n.h==2?ll(n,sb,t):t.push(bs(n.g)),!0)}),(function(n,t,e){if((t=Uo(Ao,t))!=null&&t.length){e=Md(n,e);for(let i=0;i<t.length;i++)hl(n.g,t[i]);Sd(n,e)}}),_g),xe,-1,[0,Pe,-1],dn,Pe,-1],Og=[0,3,Pe,-1,2,[0,[2],$e,Te,[0,gn((function(n,t,e){return n.h===0&&(_n(t,e,Ci(n.g)),!0)}),Ig,Td)]],[0,dn,Pe,dn,Pe,dn,Pe,xe,-1],[0,[3,4],xe,-1,Te,[0,$e],Te,[0,dn]],[0]],Bg=[0,xe,-2],i0=class extends wt{constructor(n){super(n)}},kg=[0],zg=[0,$e,Pe,1,Pe,-4],Gn=class extends wt{constructor(n){super(n,2)}},Je={};Je[336783863]=[0,xe,Pe,-1,$e,[0,[1,2,3,4,5,6,7,8,9],Te,kg,Te,Fg,Te,Bg,Te,zg,Te,Ng,Te,[0,xe,-2],Te,[0,xe,dn],Te,Og,Te,[0,dn,-1,Pe]],[0,xe],Pe,[0,[1,3],[2,4],Te,[0,Pa],-1,Te,[0,un],-1,sn,[0,xe,-1]],xe];var s0=[0,mh,-1,Qs,-3,mh,Pa,gs,Wr,mh,-1,Qs,Wr,Qs,-2,gs];function Ae(n,t){cl(n,3,t)}function Qt(n,t){cl(n,4,t)}var Cn=class extends wt{constructor(n){super(n,500)}o(n){return Ut(this,0,7,n)}},ua=[-1,{}],r0=[0,xe,1,ua],o0=[0,xe,un,ua];function ii(n,t){md(n,1,Cn,t)}function Ie(n,t){cl(n,10,t)}function oe(n,t){cl(n,15,t)}var Wn=class extends wt{constructor(n){super(n,500)}o(n){return Ut(this,0,1001,n)}},Hg=[-500,sn,[-500,gs,-1,un,-3,[-2,Je,Pe],sn,t0,Wr,-1,r0,o0,sn,[0,gs,Qs],gs,s0,Wr,un,987,un],4,sn,[-500,xe,-1,[-1,{}],998,xe],sn,[-500,xe,un,-1,[-2,{},Pe],997,un,-1],Wr,sn,[-500,xe,un,ua,998,un],un,Wr,r0,o0,sn,[0,gs,-1,ua],un,-2,s0,gs,-1,Qs,[0,Qs,yb],978,ua,sn,t0];Wn.prototype.g=vl(Hg);var Sb=Ts(Wn,Hg),bb=class extends wt{constructor(n){super(n)}},Vg=class extends wt{constructor(n){super(n)}g(){return Zi(this,bb,1)}},Gg=[0,sn,[0,$e,We,xe,-1]],yl=Ts(Vg,Gg),wb=class extends wt{constructor(n){super(n)}},Eb=class extends wt{constructor(n){super(n)}},_h=class extends wt{constructor(n){super(n)}l(){return re(this,wb,2)}g(){return Zi(this,Eb,5)}},Wg=Ts(class extends wt{constructor(n){super(n)}},[0,un,Pa,Pd,[0,dn,[0,$e,-3],[0,We,-3],[0,$e,-1,[0,sn,[0,$e,-2]]],sn,[0,We,-1,xe,We]],xe,-1,ws,sn,[0,$e,We],un,ws]),Xg=class extends wt{constructor(n){super(n)}},Kr=Ts(class extends wt{constructor(n){super(n)}},[0,sn,[0,We,-4]]),qg=class extends wt{constructor(n){super(n)}},La=Ts(class extends wt{constructor(n){super(n)}},[0,sn,[0,We,-4]]),Tb=class extends wt{constructor(n){super(n)}},Ab=[0,$e,-1,Pd,dn],Yg=class extends wt{constructor(n){super(n)}};Yg.prototype.g=vl([0,We,-4,ws]);var Rb=class extends wt{constructor(n){super(n)}},Cb=Ts(class extends wt{constructor(n){super(n)}},[0,sn,[0,1,$e,xe,Gg],ws]),a0=class extends wt{constructor(n){super(n)}},Pb=class extends wt{constructor(n){super(n)}na(){const n=Ce(this,1,void 0,void 0,ng);return n??nr()}},Lb=class extends wt{constructor(n){super(n)}},jg=[1,2],Ib=Ts(class extends wt{constructor(n){super(n)}},[0,sn,[0,jg,Te,[0,Pd],Te,[0,Ug],$e,xe],ws]),Ld=class extends wt{constructor(n){super(n)}},$g=[0,xe,$e,We,un,-1],c0=class extends wt{constructor(n){super(n)}},Db=[0,Pe,-1],l0=class extends wt{constructor(n){super(n)}},Lc=[1,2,3,4,5,6],Kc=class extends wt{constructor(n){super(n)}g(){return Ce(this,1,void 0,void 0,ng)!=null}l(){return on(Ce(this,2))!=null}},Fe=class extends wt{constructor(n){super(n)}g(){return Xm(Ce(this,2))??!1}},Kg=[0,Ug,xe,[0,$e,ws,-1],[0,_b,ws]],qe=[0,Kg,Pe,[0,Lc,Te,zg,Te,Fg,Te,Ng,Te,kg,Te,Bg,Te,Og],dn],xl=class extends wt{constructor(n){super(n)}},Id=[0,qe,We,-1,$e],Ub=Ui(502141897,xl);Je[502141897]=Id;var Nb=Ts(class extends wt{constructor(n){super(n)}},[0,[0,dn,-1,mb,vb],Ab]),Jg=class extends wt{constructor(n){super(n)}},Zg=class extends wt{constructor(n){super(n)}},Mu=[0,qe,We,[0,qe],Pe],Fb=Ui(508968150,Zg);Je[508968150]=[0,qe,Id,Mu,We,[0,[0,Kg]]],Je[508968149]=Mu;var Fr=class extends wt{constructor(n){super(n)}l(){return re(this,Ld,2)}g(){ye(this,2)}},Qg=[0,qe,$g];Je[478825465]=Qg;var Ob=class extends wt{constructor(n){super(n)}},t1=class extends wt{constructor(n){super(n)}},Dd=class extends wt{constructor(n){super(n)}},Ud=class extends wt{constructor(n){super(n)}},e1=class extends wt{constructor(n){super(n)}},h0=[0,qe,[0,qe],Qg,-1],n1=[0,qe,We,$e],Nd=[0,qe,We],i1=[0,qe,n1,Nd,We],Bb=Ui(479097054,e1);Je[479097054]=[0,qe,i1,h0],Je[463370452]=h0,Je[464864288]=n1;var kb=Ui(462713202,Ud);Je[462713202]=i1,Je[474472470]=Nd;var zb=class extends wt{constructor(n){super(n)}},s1=class extends wt{constructor(n){super(n)}},r1=class extends wt{constructor(n){super(n)}},o1=class extends wt{constructor(n){super(n)}},Fd=[0,qe,We,-1,$e],Su=[0,qe,We,Pe];o1.prototype.g=vl([0,qe,Nd,[0,qe],Id,Mu,Fd,Su]);var a1=class extends wt{constructor(n){super(n)}},Hb=Ui(456383383,a1);Je[456383383]=[0,qe,$g];var c1=class extends wt{constructor(n){super(n)}},Vb=Ui(476348187,c1);Je[476348187]=[0,qe,Db];var l1=class extends wt{constructor(n){super(n)}},u0=class extends wt{constructor(n){super(n)}},h1=[0,dn,-1],Gb=Ui(458105876,class extends wt{constructor(n){super(n)}g(){let n;var t=this.v;const e=0|t[bt];return n=zn(this,e),t=(function(i,s,r,o){var a=u0;!o&&Co(i)&&(r=0|(s=i.v)[bt]);var c=Ji(s,2);if(i=!1,c==null){if(o)return Xp();c=[]}else if(c.constructor===Ki){if(!(2&c.J)||o)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[bt])):c=[];if(o){if(!c.length)return Xp();i||(i=!0,Ea(c))}else i&&(i=!1,va(c),c=ig(c));return!i&&32&r&&wa(c,32),r=Ke(s,r,2,o=new Ki(c,a,XS,void 0)),i||ur(s,r),o})(this,t,e,n),!n&&u0&&(t.ra=!0),t}});Je[458105876]=[0,h1,pb,[!0,ws,[0,xe,-1,un]],[0,Pa,Pe,dn]];var Od=class extends wt{constructor(n){super(n)}},u1=Ui(458105758,Od);Je[458105758]=[0,qe,xe,h1];var vh=class extends wt{constructor(n){super(n)}},d0=[0,gb,-1,Qs],Wb=class extends wt{constructor(n){super(n)}},d1=class extends wt{constructor(n){super(n)}},bu=[1,2];d1.prototype.g=vl([0,bu,Te,d0,Te,[0,sn,d0]]);var f1=class extends wt{constructor(n){super(n)}},Xb=Ui(443442058,f1);Je[443442058]=[0,qe,xe,$e,We,un,-1,Pe,We],Je[514774813]=Fd;var p1=class extends wt{constructor(n){super(n)}},qb=Ui(516587230,p1);function wu(n,t){return t=t?t.clone():new Ld,n.displayNamesLocale!==void 0?ye(t,1,Ra(n.displayNamesLocale)):n.displayNamesLocale===void 0&&ye(t,1),n.maxResults!==void 0?Qi(t,2,n.maxResults):"maxResults"in n&&ye(t,2),n.scoreThreshold!==void 0?Ct(t,3,n.scoreThreshold):"scoreThreshold"in n&&ye(t,3),n.categoryAllowlist!==void 0?qc(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&ye(t,4),n.categoryDenylist!==void 0?qc(t,5,n.categoryDenylist):"categoryDenylist"in n&&ye(t,5),t}function m1(n){const t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function Bd(n,t=-1,e=""){return{categories:n.map((i=>({index:ti(i,1)??0??-1,score:Oe(i,2)??0,categoryName:on(Ce(i,3))??""??"",displayName:on(Ce(i,4))??""??""}))),headIndex:t,headName:e}}function Yb(n){const t={classifications:Zi(n,Rb,1).map((e=>Bd(re(e,Vg,4)?.g()??[],ti(e,2)??0,on(Ce(e,3))??"")))};return(function(e){return e==null?e:typeof e=="bigint"?(gu(e)?e=Number(e):(e=Ta(64,e),e=gu(e)?Number(e):String(e)),e):Aa(e)?typeof e=="number"?rd(e):jm(e):void 0})(Ce(n,2,void 0,void 0,Wc))!=null&&(t.timestampMs=m1(Ce(n,2,void 0,void 0,Wc)??tg)),t}function g1(n){var t=Ys(n,3,wi,qs()),e=Ys(n,2,Ao,qs()),i=Ys(n,1,on,qs()),s=Ys(n,9,on,qs());const r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:e[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=re(n,_h,4)?.l())&&(r.boundingBox={originX:ti(t,1,ls)??0,originY:ti(t,2,ls)??0,width:ti(t,3,ls)??0,height:ti(t,4,ls)??0,angle:0}),re(n,_h,4)?.g().length)for(const o of re(n,_h,4).g())r.keypoints.push({x:Ce(o,1,void 0,ls,wi)??0,y:Ce(o,2,void 0,ls,wi)??0,score:Ce(o,4,void 0,ls,wi)??0,label:on(Ce(o,3,void 0,ls))??""});return r}function Ml(n){const t=[];for(const e of Zi(n,qg,1))t.push({x:Oe(e,1)??0,y:Oe(e,2)??0,z:Oe(e,3)??0,visibility:Oe(e,4)??0});return t}function da(n){const t=[];for(const e of Zi(n,Xg,1))t.push({x:Oe(e,1)??0,y:Oe(e,2)??0,z:Oe(e,3)??0,visibility:Oe(e,4)??0});return t}function f0(n){return Array.from(n,(t=>t>127?t-256:t))}function p0(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let _c;Je[516587230]=[0,qe,Fd,Su,We],Je[518928384]=Su;const jb=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function _1(n){if(n)return!0;if(_c===void 0)try{await WebAssembly.instantiate(jb),_c=!0}catch{_c=!1}return _c}async function vc(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await _1(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var kr=class{};function v1(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function m0(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const e=self.import;e?await e(n.toString()):await import(n.toString())}}}function y1(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Et(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function g0(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=y1(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function _0(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function vi(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function hs(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}kr.forVisionTasks=function(n,t=!1){return vc("vision",n??gc``,t)},kr.forTextTasks=function(n,t=!1){return vc("text",n??gc``,t)},kr.forGenAiTasks=function(n,t=!1){return vc("genai",n??gc``,t)},kr.forAudioTasks=function(n,t=!1){return vc("audio",n??gc``,t)},kr.isSimdSupported=function(n=!1){return _1(n)};async function $b(n,t,e,i){return n=await(async(s,r,o,a,c)=>{if(r&&await m0(r),!self.ModuleFactory||o&&(await m0(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function yh(n,t){const e=re(n.baseOptions,Kc,1)||new Kc;typeof t=="string"?(ye(e,2,Ra(t)),ye(e,1)):t instanceof Uint8Array&&(ye(e,1,ed(t,!1)),ye(e,2)),Ut(n.baseOptions,0,1,e)}function v0(n){try{const t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function vt(n,t){n.C=Math.max(n.C,t)}function Sl(n,t){n.B=new Cn,Hn(n.B,2,"PassThroughCalculator"),Ae(n.B,"free_memory"),Qt(n.B,"free_memory_unused_out"),Ie(t,"free_memory"),ii(t,n.B)}function go(n,t){Ae(n.B,t),Qt(n.B,t+"_unused_out")}function bl(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var Eu=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){const e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(re(this.baseOptions,Kc,1)?.g()||re(this.baseOptions,Kc,1)?.l()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=re(i.baseOptions,l0,3);if(!r){var o=r=new l0,a=new i0;ha(o,4,Lc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new Mb,ha(s,2,Lc,o)):(s=r,o=new i0,ha(s,4,Lc,o))),Ut(i.baseOptions,0,3,r)})(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),yh(this,"/model.dat"),this.m(),this.L()}));if(e.modelAssetBuffer instanceof Uint8Array)yh(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return(async function(i){const s=[];for(var r=0;;){const{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(const o of s)i.set(o,r),r+=o.length;return i})(e.modelAssetBuffer).then((i=>{yh(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=Sb(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,v0(this)}finishProcessing(){this.g.finishProcessing(),v0(this)}close(){this.B=void 0,this.g.closeGraph()}};function Ms(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}Eu.prototype.close=Eu.prototype.close;class Kb{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function y0(n,t,e){const i=n.g;if(e=Ms(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function x0(n,t){const e=n.g,i=Ms(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=Ms(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const r=Ms(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new Kb(e,i,s,r)}function kd(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function Jb(n,t,e,i){return kd(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=x0(n,!0)),e=n.u):(n.A||(n.A=x0(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function x1(n,t,e){return kd(n,t),n=Ms(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function M1(n,t,e){kd(n,t),n.B||(n.B=Ms(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function Zb(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}var S1=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=Ms(n.createProgram(),"Failed to create WebGL program"),this.X=y0(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=y0(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Xi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Tu(n){var t=Xi(n,1);if(!t){if(t=Xi(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);const i=_o(n);var e=zd(n);if(M1(e,i,b1(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function b1(n){let t=Xi(n,2);if(!t){const e=_o(n);t=E1(n);const i=Tu(n),s=w1(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Au(n)}return t}function _o(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Ms(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function w1(n){if(n=_o(n),!yc)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))yc=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");yc=n.R16F}return yc}function zd(n){return n.l||(n.l=new S1),n.l}function E1(n){const t=_o(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Xi(n,2);return e||(e=x1(zd(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Au(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var yc,nn=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--M0===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Xi(this,0)}ka(){return!!Xi(this,1)}R(){return!!Xi(this,2)}ja(){return(t=Xi(n=this,0))||(t=Tu(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return Tu(this)}N(){return b1(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=_o(this),s=zd(this);i.activeTexture(i.TEXTURE1),e=x1(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const r=w1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),M1(s,i,e),Jb(s,i,!1,(()=>{E1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Au(this)})),Zb(s),Au(this)}}n.push(e)}return new nn(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&_o(this).deleteTexture(Xi(this,2)),M0=-1}};nn.prototype.close=nn.prototype.close,nn.prototype.clone=nn.prototype.clone,nn.prototype.getAsWebGLTexture=nn.prototype.N,nn.prototype.getAsFloat32Array=nn.prototype.ia,nn.prototype.getAsUint8Array=nn.prototype.ja,nn.prototype.hasWebGLTexture=nn.prototype.R,nn.prototype.hasFloat32Array=nn.prototype.ka,nn.prototype.hasUint8Array=nn.prototype.Fa;var M0=250;function mi(...n){return n.map((([t,e])=>({start:t,end:e})))}const Qb=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((S0=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:v1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Et(this,i||"input_audio",(r=>{Et(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){vi(this,"__graph_config__",(t=>{n(t)})),Et(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Et(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){Et(this,t,(i=>{const[s,r]=g0(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Et(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Et(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Et(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Et(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Et(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Et(this,t,(i=>{Et(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Et(this,t,(i=>{_0(this,Object.keys(n),(s=>{_0(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Et(this,e,(s=>{Et(this,t,(r=>{const o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){Et(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of n)Et(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Et(this,t,(e=>{Et(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Et(this,e,(i=>{Et(this,t,(s=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)Et(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){vi(this,n,t),Et(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){hs(this,n,t),Et(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){vi(this,n,t),Et(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){hs(this,n,t),Et(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){vi(this,n,t),Et(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){hs(this,n,t),Et(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){vi(this,n,t),Et(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){hs(this,n,t),Et(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){vi(this,n,t),Et(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){hs(this,n,t),Et(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){vi(this,n,t),Et(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){hs(this,n,t),Et(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){vi(this,n,t),Et(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){hs(this,n,t),Et(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),vi(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Et(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends S0{get ga(){return this.i}pa(n,t,e){Et(this,t,(i=>{const[s,r]=g0(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){vi(this,n,t),Et(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){hs(this,n,t),Et(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}}));var S0,gi=class extends Qb{};async function ne(n,t,e){return(async function(i,s,r,o){return $b(i,s,r,o)})(n,e.canvas??(v1()?void 0:document.createElement("canvas")),t,e)}function T1(n,t,e,i){if(n.U){const r=new Yg;if(e?.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ct(r,1,(s.left+s.right)/2),Ct(r,2,(s.top+s.bottom)/2),Ct(r,4,s.right-s.left),Ct(r,3,s.bottom-s.top)}else Ct(r,1,.5),Ct(r,2,.5),Ct(r,4,1),Ct(r,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Ct(r,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){const[o,a]=y1(t);e=Oe(r,3)*a/o,s=Oe(r,4)*o/a,Ct(r,4,e),Ct(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function _i(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");T1(n,t,e,n.C+1)}function Ni(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");T1(n,t,e,i)}function vo(n,t,e,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new nn([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var Vn=class extends Eu{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new S1}l(n,t=!0){if("runningMode"in n&&ye(this.baseOptions,2,xa(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};Vn.prototype.close=Vn.prototype.close;var $n=class extends Vn{constructor(n,t){super(new gi(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ut(n=this.h=new xl,0,1,t=new Fe),Ct(this.h,2,.5),Ct(this.h,3,.3)}get baseOptions(){return re(this.h,Fe,1)}set baseOptions(n){Ut(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Ct(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Ct(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},_i(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ni(this,n,e,t),this.j}m(){var n=new Wn;Ie(n,"image_in"),Ie(n,"norm_rect_in"),oe(n,"detections");const t=new Gn;Di(t,Ub,this.h);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ae(e,"IMAGE:image_in"),Ae(e,"NORM_RECT:norm_rect_in"),Qt(e,"DETECTIONS:detections"),e.o(t),ii(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Wg(r),this.j.detections.push(g1(i));vt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{vt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};$n.prototype.detectForVideo=$n.prototype.G,$n.prototype.detect=$n.prototype.F,$n.prototype.setOptions=$n.prototype.o,$n.createFromModelPath=async function(n,t){return ne($n,n,{baseOptions:{modelAssetPath:t}})},$n.createFromModelBuffer=function(n,t){return ne($n,n,{baseOptions:{modelAssetBuffer:t}})},$n.createFromOptions=function(n,t){return ne($n,n,t)};var Hd=mi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Vd=mi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Gd=mi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),A1=mi([474,475],[475,476],[476,477],[477,474]),Wd=mi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Xd=mi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),R1=mi([469,470],[470,471],[471,472],[472,469]),qd=mi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),C1=[...Hd,...Vd,...Gd,...Wd,...Xd,...qd],P1=mi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function b0(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ne=class extends Vn{constructor(n,t){super(new gi(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ut(n=this.h=new Zg,0,1,t=new Fe),this.A=new Jg,Ut(this.h,0,3,this.A),this.u=new xl,Ut(this.h,0,2,this.u),Qi(this.u,4,1),Ct(this.u,2,.5),Ct(this.A,2,.5),Ct(this.h,4,.5)}get baseOptions(){return re(this.h,Fe,1)}set baseOptions(n){Ut(this.h,0,1,n)}o(n){return"numFaces"in n&&Qi(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Ct(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Ct(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Ct(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return b0(this),_i(this,n,t),this.j}G(n,t,e){return b0(this),Ni(this,n,e,t),this.j}m(){var n=new Wn;Ie(n,"image_in"),Ie(n,"norm_rect"),oe(n,"face_landmarks");const t=new Gn;Di(t,Fb,this.h);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ae(e,"IMAGE:image_in"),Ae(e,"NORM_RECT:norm_rect"),Qt(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),ii(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=La(r),this.j.faceLandmarks.push(Ml(i));vt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{vt(this,i)})),this.outputFaceBlendshapes&&(oe(n,"blendshapes"),Qt(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=yl(r),this.j.faceBlendshapes.push(Bd(i.g()??[]));vt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{vt(this,i)}))),this.outputFacialTransformationMatrixes&&(oe(n,"face_geometry"),Qt(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=re(i=Nb(r),Tb,2))&&this.j.facialTransformationMatrixes.push({rows:ti(i,1)??0??0,columns:ti(i,2)??0??0,data:Ys(i,3,wi,qs()).slice()??[]});vt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{vt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ne.prototype.detectForVideo=Ne.prototype.G,Ne.prototype.detect=Ne.prototype.F,Ne.prototype.setOptions=Ne.prototype.o,Ne.createFromModelPath=function(n,t){return ne(Ne,n,{baseOptions:{modelAssetPath:t}})},Ne.createFromModelBuffer=function(n,t){return ne(Ne,n,{baseOptions:{modelAssetBuffer:t}})},Ne.createFromOptions=function(n,t){return ne(Ne,n,t)},Ne.FACE_LANDMARKS_LIPS=Hd,Ne.FACE_LANDMARKS_LEFT_EYE=Vd,Ne.FACE_LANDMARKS_LEFT_EYEBROW=Gd,Ne.FACE_LANDMARKS_LEFT_IRIS=A1,Ne.FACE_LANDMARKS_RIGHT_EYE=Wd,Ne.FACE_LANDMARKS_RIGHT_EYEBROW=Xd,Ne.FACE_LANDMARKS_RIGHT_IRIS=R1,Ne.FACE_LANDMARKS_FACE_OVAL=qd,Ne.FACE_LANDMARKS_CONTOURS=C1,Ne.FACE_LANDMARKS_TESSELATION=P1;var Yd=mi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function w0(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function E0(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function T0(n,t=!0){const e=[];for(const s of n){var i=yl(s);n=[];for(const r of i.g())i=t&&ti(r,1)!=null?ti(r,1)??0:-1,n.push({score:Oe(r,2)??0,index:i,categoryName:on(Ce(r,3))??""??"",displayName:on(Ce(r,4))??""??""});e.push(n)}return e}var Dn=class extends Vn{constructor(n,t){super(new gi(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ut(n=this.j=new e1,0,1,t=new Fe),this.u=new Ud,Ut(this.j,0,2,this.u),this.D=new Dd,Ut(this.u,0,3,this.D),this.A=new t1,Ut(this.u,0,2,this.A),this.h=new Ob,Ut(this.j,0,3,this.h),Ct(this.A,2,.5),Ct(this.u,4,.5),Ct(this.D,2,.5)}get baseOptions(){return re(this.j,Fe,1)}set baseOptions(n){Ut(this.j,0,1,n)}o(n){if(Qi(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Ct(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Ct(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Ct(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new Fr,e=t,i=wu(n.cannedGesturesClassifierOptions,re(this.h,Fr,3)?.l());Ut(e,0,2,i),Ut(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&re(this.h,Fr,3)?.g();return n.customGesturesClassifierOptions?(Ut(e=t=new Fr,0,2,i=wu(n.customGesturesClassifierOptions,re(this.h,Fr,4)?.l())),Ut(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&re(this.h,Fr,4)?.g(),this.l(n)}Ha(n,t){return w0(this),_i(this,n,t),E0(this)}Ia(n,t,e){return w0(this),Ni(this,n,e,t),E0(this)}m(){var n=new Wn;Ie(n,"image_in"),Ie(n,"norm_rect"),oe(n,"hand_gestures"),oe(n,"hand_landmarks"),oe(n,"world_hand_landmarks"),oe(n,"handedness");const t=new Gn;Di(t,Bb,this.j);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ae(e,"IMAGE:image_in"),Ae(e,"NORM_RECT:norm_rect"),Qt(e,"HAND_GESTURES:hand_gestures"),Qt(e,"LANDMARKS:hand_landmarks"),Qt(e,"WORLD_LANDMARKS:world_hand_landmarks"),Qt(e,"HANDEDNESS:handedness"),e.o(t),ii(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=La(r);const o=[];for(const a of Zi(i,qg,1))o.push({x:Oe(a,1)??0,y:Oe(a,2)??0,z:Oe(a,3)??0,visibility:Oe(a,4)??0});this.landmarks.push(o)}vt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{vt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=Kr(r);const o=[];for(const a of Zi(i,Xg,1))o.push({x:Oe(a,1)??0,y:Oe(a,2)??0,z:Oe(a,3)??0,visibility:Oe(a,4)??0});this.worldLandmarks.push(o)}vt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{vt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...T0(i,!1)),vt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{vt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...T0(i)),vt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{vt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function A0(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}Dn.prototype.recognizeForVideo=Dn.prototype.Ia,Dn.prototype.recognize=Dn.prototype.Ha,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(n,t){return ne(Dn,n,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(n,t){return ne(Dn,n,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(n,t){return ne(Dn,n,t)},Dn.HAND_CONNECTIONS=Yd;var Tn=class extends Vn{constructor(n,t){super(new gi(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ut(n=this.h=new Ud,0,1,t=new Fe),this.u=new Dd,Ut(this.h,0,3,this.u),this.j=new t1,Ut(this.h,0,2,this.j),Qi(this.j,3,1),Ct(this.j,2,.5),Ct(this.u,2,.5),Ct(this.h,4,.5)}get baseOptions(){return re(this.h,Fe,1)}set baseOptions(n){Ut(this.h,0,1,n)}o(n){return"numHands"in n&&Qi(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Ct(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Ct(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Ct(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],_i(this,n,t),A0(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ni(this,n,e,t),A0(this)}m(){var n=new Wn;Ie(n,"image_in"),Ie(n,"norm_rect"),oe(n,"hand_landmarks"),oe(n,"world_hand_landmarks"),oe(n,"handedness");const t=new Gn;Di(t,kb,this.h);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ae(e,"IMAGE:image_in"),Ae(e,"NORM_RECT:norm_rect"),Qt(e,"LANDMARKS:hand_landmarks"),Qt(e,"WORLD_LANDMARKS:world_hand_landmarks"),Qt(e,"HANDEDNESS:handedness"),e.o(t),ii(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=La(r),this.landmarks.push(Ml(i));vt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{vt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=Kr(r),this.worldLandmarks.push(da(i));vt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{vt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const c of i){i=yl(c);const l=[];for(const h of i.g())l.push({score:Oe(h,2)??0,index:ti(h,1)??0??-1,categoryName:on(Ce(h,3))??""??"",displayName:on(Ce(h,4))??""??""});a.push(l)}o.call(r,...a),vt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{vt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Tn.prototype.detectForVideo=Tn.prototype.G,Tn.prototype.detect=Tn.prototype.F,Tn.prototype.setOptions=Tn.prototype.o,Tn.createFromModelPath=function(n,t){return ne(Tn,n,{baseOptions:{modelAssetPath:t}})},Tn.createFromModelBuffer=function(n,t){return ne(Tn,n,{baseOptions:{modelAssetBuffer:t}})},Tn.createFromOptions=function(n,t){return ne(Tn,n,t)},Tn.HAND_CONNECTIONS=Yd;var L1=mi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function R0(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function C0(n){try{if(!n.D)return n.h;n.D(n.h)}finally{bl(n)}}function xc(n,t){n=La(n),t.push(Ml(n))}var Ee=class extends Vn{constructor(n,t){super(new gi(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ut(n=this.j=new o1,0,1,t=new Fe),this.I=new Dd,Ut(this.j,0,2,this.I),this.W=new zb,Ut(this.j,0,3,this.W),this.u=new xl,Ut(this.j,0,4,this.u),this.O=new Jg,Ut(this.j,0,5,this.O),this.A=new s1,Ut(this.j,0,6,this.A),this.M=new r1,Ut(this.j,0,7,this.M),Ct(this.u,2,.5),Ct(this.u,3,.3),Ct(this.O,2,.5),Ct(this.A,2,.5),Ct(this.A,3,.3),Ct(this.M,2,.5),Ct(this.I,2,.5)}get baseOptions(){return re(this.j,Fe,1)}set baseOptions(n){Ut(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Ct(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Ct(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Ct(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Ct(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Ct(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Ct(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Ct(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,R0(this),_i(this,n,i),C0(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,R0(this),Ni(this,n,s,t),C0(this)}m(){var n=new Wn;Ie(n,"input_frames_image"),oe(n,"pose_landmarks"),oe(n,"pose_world_landmarks"),oe(n,"face_landmarks"),oe(n,"left_hand_landmarks"),oe(n,"left_hand_world_landmarks"),oe(n,"right_hand_landmarks"),oe(n,"right_hand_world_landmarks");const t=new Gn,e=new Qp;Hn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))ye(s,2,al(r,0,Ma));else{if(!(typeof r=="string"||r instanceof Ai||Qu(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");fs(s,2,ed(r,!1),nr())}})(e,this.j.g());const i=new Cn;Hn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),md(i,8,Qp,e),Ae(i,"IMAGE:input_frames_image"),Qt(i,"POSE_LANDMARKS:pose_landmarks"),Qt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Qt(i,"FACE_LANDMARKS:face_landmarks"),Qt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Qt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Qt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Qt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),ii(n,i),Sl(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{xc(s,this.h.poseLandmarks),vt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{vt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Kr(s),o.push(da(s)),vt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{vt(this,s)})),this.outputPoseSegmentationMasks&&(Qt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),go(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[vo(this,s,!0,!this.D)],vt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],vt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{xc(s,this.h.faceLandmarks),vt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{vt(this,s)})),this.outputFaceBlendshapes&&(oe(n,"extra_blendshapes"),Qt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=yl(s),o.push(Bd(s.g()??[]))),vt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{vt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{xc(s,this.h.leftHandLandmarks),vt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{vt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Kr(s),o.push(da(s)),vt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{vt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{xc(s,this.h.rightHandLandmarks),vt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{vt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Kr(s),o.push(da(s)),vt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{vt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ee.prototype.detectForVideo=Ee.prototype.G,Ee.prototype.detect=Ee.prototype.F,Ee.prototype.setOptions=Ee.prototype.o,Ee.createFromModelPath=function(n,t){return ne(Ee,n,{baseOptions:{modelAssetPath:t}})},Ee.createFromModelBuffer=function(n,t){return ne(Ee,n,{baseOptions:{modelAssetBuffer:t}})},Ee.createFromOptions=function(n,t){return ne(Ee,n,t)},Ee.HAND_CONNECTIONS=Yd,Ee.POSE_CONNECTIONS=L1,Ee.FACE_LANDMARKS_LIPS=Hd,Ee.FACE_LANDMARKS_LEFT_EYE=Vd,Ee.FACE_LANDMARKS_LEFT_EYEBROW=Gd,Ee.FACE_LANDMARKS_LEFT_IRIS=A1,Ee.FACE_LANDMARKS_RIGHT_EYE=Wd,Ee.FACE_LANDMARKS_RIGHT_EYEBROW=Xd,Ee.FACE_LANDMARKS_RIGHT_IRIS=R1,Ee.FACE_LANDMARKS_FACE_OVAL=qd,Ee.FACE_LANDMARKS_CONTOURS=C1,Ee.FACE_LANDMARKS_TESSELATION=P1;var Kn=class extends Vn{constructor(n,t){super(new gi(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ut(n=this.h=new a1,0,1,t=new Fe)}get baseOptions(){return re(this.h,Fe,1)}set baseOptions(n){Ut(this.h,0,1,n)}o(n){return Ut(this.h,0,2,wu(n,re(this.h,Ld,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},_i(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},Ni(this,n,e,t),this.j}m(){var n=new Wn;Ie(n,"input_image"),Ie(n,"norm_rect"),oe(n,"classifications");const t=new Gn;Di(t,Hb,this.h);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ae(e,"IMAGE:input_image"),Ae(e,"NORM_RECT:norm_rect"),Qt(e,"CLASSIFICATIONS:classifications"),e.o(t),ii(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=Yb(Cb(i)),vt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{vt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Kn.prototype.classifyForVideo=Kn.prototype.ta,Kn.prototype.classify=Kn.prototype.sa,Kn.prototype.setOptions=Kn.prototype.o,Kn.createFromModelPath=function(n,t){return ne(Kn,n,{baseOptions:{modelAssetPath:t}})},Kn.createFromModelBuffer=function(n,t){return ne(Kn,n,{baseOptions:{modelAssetBuffer:t}})},Kn.createFromOptions=function(n,t){return ne(Kn,n,t)};var Un=class extends Vn{constructor(n,t){super(new gi(n,t),"image_in","norm_rect",!0),this.h=new c1,this.embeddings={embeddings:[]},Ut(n=this.h,0,1,t=new Fe)}get baseOptions(){return re(this.h,Fe,1)}set baseOptions(n){Ut(this.h,0,1,n)}o(n){var t=this.h,e=re(this.h,c0,2);return e=e?e.clone():new c0,n.l2Normalize!==void 0?ye(e,1,xa(n.l2Normalize)):"l2Normalize"in n&&ye(e,1),n.quantize!==void 0?ye(e,2,xa(n.quantize)):"quantize"in n&&ye(e,2),Ut(t,0,2,e),this.l(n)}za(n,t){return _i(this,n,t),this.embeddings}Aa(n,t,e){return Ni(this,n,e,t),this.embeddings}m(){var n=new Wn;Ie(n,"image_in"),Ie(n,"norm_rect"),oe(n,"embeddings_out");const t=new Gn;Di(t,Vb,this.h);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ae(e,"IMAGE:image_in"),Ae(e,"NORM_RECT:norm_rect"),Qt(e,"EMBEDDINGS:embeddings_out"),e.o(t),ii(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=Ib(i),this.embeddings=(function(r){return{embeddings:Zi(r,Lb,1).map((o=>{const a={headIndex:ti(o,3)??0??-1,headName:on(Ce(o,4))??""??""};var c=o.v;return rg(c,0|c[bt],a0,ph(o,1))!==void 0?(o=Ys(o=re(o,a0,ph(o,1),void 0),1,wi,qs()),a.floatEmbedding=o.slice()):(c=new Uint8Array(0),a.quantizedEmbedding=re(o,Pb,ph(o,2),void 0)?.na()?.h()??c),a})),timestampMs:m1(Ce(r,2,void 0,void 0,Wc)??tg)}})(i),vt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{vt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Un.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=p0(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=p0(f0(n.quantizedEmbedding),f0(t.quantizedEmbedding))}return n},Un.prototype.embedForVideo=Un.prototype.Aa,Un.prototype.embed=Un.prototype.za,Un.prototype.setOptions=Un.prototype.o,Un.createFromModelPath=function(n,t){return ne(Un,n,{baseOptions:{modelAssetPath:t}})},Un.createFromModelBuffer=function(n,t){return ne(Un,n,{baseOptions:{modelAssetBuffer:t}})},Un.createFromOptions=function(n,t){return ne(Un,n,t)};var Ru=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};function tw(n){const t=(function(e){return Zi(e,Cn,1)})(n.ca()).filter((e=>(on(Ce(e,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(re(t[0],Gn,7)?.j()?.g()??new Map).forEach(((e,i)=>{n.u[Number(i)]=on(Ce(e,1))??""}))}function P0(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function L0(n){try{const t=new Ru(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{bl(n)}}Ru.prototype.close=Ru.prototype.close;var En=class extends Vn{constructor(n,t){super(new gi(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Od,this.A=new l1,Ut(this.h,0,3,this.A),Ut(n=this.h,0,1,t=new Fe)}get baseOptions(){return re(this.h,Fe,1)}set baseOptions(n){Ut(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?ye(this.h,2,Ra(n.displayNamesLocale)):"displayNamesLocale"in n&&ye(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){tw(this)}segment(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,P0(this),_i(this,n,i),L0(this)}La(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,P0(this),Ni(this,n,s,t),L0(this)}Da(){return this.u}m(){var n=new Wn;Ie(n,"image_in"),Ie(n,"norm_rect");const t=new Gn;Di(t,u1,this.h);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ae(e,"IMAGE:image_in"),Ae(e,"NORM_RECT:norm_rect"),e.o(t),ii(n,e),Sl(this,n),this.outputConfidenceMasks&&(oe(n,"confidence_masks"),Qt(e,"CONFIDENCE_MASKS:confidence_masks"),go(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>vo(this,r,!0,!this.j))),vt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],vt(this,i)}))),this.outputCategoryMask&&(oe(n,"category_mask"),Qt(e,"CATEGORY_MASK:category_mask"),go(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=vo(this,i,!1,!this.j),vt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,vt(this,i)}))),oe(n,"quality_scores"),Qt(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,vt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,vt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};En.prototype.getLabels=En.prototype.Da,En.prototype.segmentForVideo=En.prototype.La,En.prototype.segment=En.prototype.segment,En.prototype.setOptions=En.prototype.o,En.createFromModelPath=function(n,t){return ne(En,n,{baseOptions:{modelAssetPath:t}})},En.createFromModelBuffer=function(n,t){return ne(En,n,{baseOptions:{modelAssetBuffer:t}})},En.createFromOptions=function(n,t){return ne(En,n,t)};var Cu=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};Cu.prototype.close=Cu.prototype.close;var yi=class extends Vn{constructor(n,t){super(new gi(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Od,this.u=new l1,Ut(this.h,0,3,this.u),Ut(n=this.h,0,1,t=new Fe)}get baseOptions(){return re(this.h,Fe,1)}set baseOptions(n){Ut(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){const s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new d1,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new vh;fs(r,3,xa(!0),!1),fs(r,1,ia(t.keypoint.x),0),fs(r,2,ia(t.keypoint.y),0),ha(i,1,bu,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new Wb;for(r of t.scribble)fs(t=new vh,3,xa(!0),!1),fs(t,1,ia(r.x),0),fs(t,2,ia(r.y),0),md(a,1,vh,t);ha(i,2,bu,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),_i(this,n,s);t:{try{const a=new Cu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{bl(this)}o=void 0}return o}m(){var n=new Wn;Ie(n,"image_in"),Ie(n,"roi_in"),Ie(n,"norm_rect_in");const t=new Gn;Di(t,u1,this.h);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Ae(e,"IMAGE:image_in"),Ae(e,"ROI:roi_in"),Ae(e,"NORM_RECT:norm_rect_in"),e.o(t),ii(n,e),Sl(this,n),this.outputConfidenceMasks&&(oe(n,"confidence_masks"),Qt(e,"CONFIDENCE_MASKS:confidence_masks"),go(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>vo(this,r,!0,!this.j))),vt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],vt(this,i)}))),this.outputCategoryMask&&(oe(n,"category_mask"),Qt(e,"CATEGORY_MASK:category_mask"),go(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=vo(this,i,!1,!this.j),vt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,vt(this,i)}))),oe(n,"quality_scores"),Qt(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,vt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,vt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};yi.prototype.segment=yi.prototype.segment,yi.prototype.setOptions=yi.prototype.o,yi.createFromModelPath=function(n,t){return ne(yi,n,{baseOptions:{modelAssetPath:t}})},yi.createFromModelBuffer=function(n,t){return ne(yi,n,{baseOptions:{modelAssetBuffer:t}})},yi.createFromOptions=function(n,t){return ne(yi,n,t)};var Jn=class extends Vn{constructor(n,t){super(new gi(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ut(n=this.h=new f1,0,1,t=new Fe)}get baseOptions(){return re(this.h,Fe,1)}set baseOptions(n){Ut(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?ye(this.h,2,Ra(n.displayNamesLocale)):"displayNamesLocale"in n&&ye(this.h,2),n.maxResults!==void 0?Qi(this.h,3,n.maxResults):"maxResults"in n&&ye(this.h,3),n.scoreThreshold!==void 0?Ct(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&ye(this.h,4),n.categoryAllowlist!==void 0?qc(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&ye(this.h,5),n.categoryDenylist!==void 0?qc(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&ye(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},_i(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ni(this,n,e,t),this.j}m(){var n=new Wn;Ie(n,"input_frame_gpu"),Ie(n,"norm_rect"),oe(n,"detections");const t=new Gn;Di(t,Xb,this.h);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ae(e,"IMAGE:input_frame_gpu"),Ae(e,"NORM_RECT:norm_rect"),Qt(e,"DETECTIONS:detections"),e.o(t),ii(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Wg(r),this.j.detections.push(g1(i));vt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{vt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Jn.prototype.detectForVideo=Jn.prototype.G,Jn.prototype.detect=Jn.prototype.F,Jn.prototype.setOptions=Jn.prototype.o,Jn.createFromModelPath=async function(n,t){return ne(Jn,n,{baseOptions:{modelAssetPath:t}})},Jn.createFromModelBuffer=function(n,t){return ne(Jn,n,{baseOptions:{modelAssetBuffer:t}})},Jn.createFromOptions=function(n,t){return ne(Jn,n,t)};var Pu=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};function I0(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function D0(n){try{const t=new Pu(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{bl(n)}}Pu.prototype.close=Pu.prototype.close;var An=class extends Vn{constructor(n,t){super(new gi(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ut(n=this.h=new p1,0,1,t=new Fe),this.A=new r1,Ut(this.h,0,3,this.A),this.j=new s1,Ut(this.h,0,2,this.j),Qi(this.j,4,1),Ct(this.j,2,.5),Ct(this.A,2,.5),Ct(this.h,4,.5)}get baseOptions(){return re(this.h,Fe,1)}set baseOptions(n){Ut(this.h,0,1,n)}o(n){return"numPoses"in n&&Qi(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Ct(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Ct(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Ct(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,I0(this),_i(this,n,i),D0(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,I0(this),Ni(this,n,s,t),D0(this)}m(){var n=new Wn;Ie(n,"image_in"),Ie(n,"norm_rect"),oe(n,"normalized_landmarks"),oe(n,"world_landmarks"),oe(n,"segmentation_masks");const t=new Gn;Di(t,qb,this.h);const e=new Cn;Hn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ae(e,"IMAGE:image_in"),Ae(e,"NORM_RECT:norm_rect"),Qt(e,"NORM_LANDMARKS:normalized_landmarks"),Qt(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),ii(n,e),Sl(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=La(r),this.landmarks.push(Ml(i));vt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],vt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=Kr(r),this.worldLandmarks.push(da(i));vt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],vt(this,i)})),this.outputSegmentationMasks&&(Qt(e,"SEGMENTATION_MASK:segmentation_masks"),go(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>vo(this,r,!0,!this.u))),vt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],vt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};An.prototype.detectForVideo=An.prototype.G,An.prototype.detect=An.prototype.F,An.prototype.setOptions=An.prototype.o,An.createFromModelPath=function(n,t){return ne(An,n,{baseOptions:{modelAssetPath:t}})},An.createFromModelBuffer=function(n,t){return ne(An,n,{baseOptions:{modelAssetBuffer:t}})},An.createFromOptions=function(n,t){return ne(An,n,t)},An.POSE_CONNECTIONS=L1;const jd=n=>new URL("./"+n,document.baseURI).href,U0=jd("mediapipe/wasm"),ew="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm",N0=jd("models/hand_landmarker.task"),nw="https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",F0=jd("models/pose_landmarker_lite.task"),iw="https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",xi=80,us=60;class sw{constructor(t,e){this.onSample=t,this.onBody=e,this.video=document.createElement("video"),this.video.playsInline=!0,this.video.muted=!0,this.mCanvas.width=xi,this.mCanvas.height=us,this.mCtx=this.mCanvas.getContext("2d",{willReadFrequently:!0})}video;landmarker=null;pose=null;poseEvery=1;poseCounter=0;poseLandmarks=null;poseMs=0;stream=null;running=!1;lastVideoTime=-1;landmarks=null;inferenceMs=0;fps=0;delegate="GPU";frameCount=0;fpsT0=0;mCanvas=document.createElement("canvas");mCtx;prevGray=null;motionEnergy=0;lastHand={x:.5,y:.5,t:-10};motionPos={x:.5,y:.5};async start(t){if(t("Requesting camera…"),!navigator.mediaDevices?.getUserMedia)throw new Error(window.isSecureContext?"this browser has no camera support, use Chrome or Edge":"open the game at http://localhost:5173 (camera is blocked on other addresses)");const e=[{audio:!1,video:{width:{ideal:640},height:{ideal:480},frameRate:{ideal:60},facingMode:"user"}},{audio:!1,video:{width:{ideal:640},height:{ideal:480}}},{audio:!1,video:!0}];let i=null;for(const u of e)try{this.stream=await navigator.mediaDevices.getUserMedia(u);break}catch(f){i=f;const p=f?.name;if(p==="NotAllowedError"||p==="NotFoundError"||p==="SecurityError")break}if(!this.stream)throw new Error(rw(i));this.video.srcObject=this.stream;try{await this.video.play()}catch(u){throw new Error("camera opened but the video would not play ("+Jc(u)+")")}t("Loading hand tracker…");const s=await this.exists(N0)?N0:nw,r=u=>({baseOptions:{modelAssetPath:s,delegate:u},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.35,minHandPresenceConfidence:.3,minTrackingConfidence:.3}),o=[[U0,"GPU"],[U0,"CPU"],[ew,"CPU"]];let a=null;const c=[];for(const[u,f]of o)try{a=await kr.forVisionTasks(u),this.landmarker=await Tn.createFromOptions(a,r(f)),this.landmarker.detectForVideo(this.video,performance.now()),this.delegate=f;break}catch(p){c.push(`${f}: ${Jc(p)}`),console.warn(`Hand tracker (${f}, ${u}) failed`,p);try{this.landmarker?.close()}catch{}this.landmarker=null}if(!this.landmarker||!a)throw this.stop(),new Error("hand tracker failed to load: "+c.join(" | "));t("Loading body tracker…");const l=await this.exists(F0)?F0:iw;try{this.pose=await An.createFromOptions(a,{baseOptions:{modelAssetPath:l,delegate:this.delegate},runningMode:"VIDEO",numPoses:1,minPoseDetectionConfidence:.5,minPosePresenceConfidence:.5,minTrackingConfidence:.5}),this.pose.detectForVideo(this.video,performance.now()+1)}catch(u){console.warn("Pose model unavailable, jumping disabled",u),this.pose=null}const h=this.stream.getVideoTracks()[0].getSettings();t(`Camera ${h.width}×${h.height} @ ${Math.round(h.frameRate??30)}fps · ${this.delegate}`+(this.pose?"":" · no jump tracking")),this.running=!0,this.fpsT0=performance.now(),this.schedule()}async exists(t){try{const e=await fetch(t,{method:"HEAD"});return e.ok&&(e.headers.get("content-type")??"").indexOf("text/html")<0}catch{return!1}}stop(){this.running=!1,this.stream?.getTracks().forEach(t=>t.stop()),this.stream=null}get active(){return this.running}schedule(){if(!this.running)return;const t=this.video;t.requestVideoFrameCallback?t.requestVideoFrameCallback(()=>this.process()):requestAnimationFrame(()=>this.process())}process(){if(!this.running||!this.landmarker)return;const t=this.video;if(t.readyState>=2&&t.currentTime!==this.lastVideoTime){this.lastVideoTime=t.currentTime;const e=performance.now(),i=e;let s;try{s=this.landmarker.detectForVideo(t,e)}catch(a){console.warn(a)}this.inferenceMs=this.inferenceMs*.8+(performance.now()-i)*.2,this.frameCount++,e-this.fpsT0>1e3&&(this.fps=this.frameCount*1e3/(e-this.fpsT0),this.frameCount=0,this.fpsT0=e);const r=e/1e3,o=s?.landmarks?.[0];if(this.updateMotion(),o&&o.length>=21){const a=o.map(x=>({...x,x:1-x.x}));this.landmarks=a;const c=a[0],l=a[9],h=a[5],u=a[17],f=(c.x+l.x)/2,p=(c.y+l.y)/2,g=Math.atan2(l.x-c.x,-(l.y-c.y)),_=(h.x-c.x)*(u.y-c.y)-(h.y-c.y)*(u.x-c.x),m=s?.handedness?.[0]?.[0]?.categoryName??"Right",d=Math.sign(_)*(m==="Right"?1:-1);this.lastHand={x:f,y:p,t:r},this.motionPos={x:f,y:p},this.onSample({t:r,x:f,y:p,present:!0,roll:g,palm:d,source:"hand"})}else this.landmarks=null,r-this.lastHand.t<.6&&this.motionEnergy>.01?this.onSample({t:r,x:this.motionPos.x,y:this.motionPos.y,present:!0,roll:0,palm:0,source:"motion"}):this.onSample({t:r,x:0,y:0,present:!1,roll:0,palm:0,source:"hand"});if(this.pose&&++this.poseCounter>=this.poseEvery){this.poseCounter=0;const a=performance.now();try{const l=this.pose.detectForVideo(t,e+.5).landmarks?.[0];if(l&&l.length>12&&(l[11].visibility??1)>.4&&(l[12].visibility??1)>.4){const h=l.map(u=>({...u,x:1-u.x}));this.poseLandmarks=h,this.onBody?.({t:r,present:!0,x:(h[11].x+h[12].x)/2,y:(h[11].y+h[12].y)/2,width:Math.abs(h[11].x-h[12].x)})}else this.poseLandmarks=null,this.onBody?.({t:r,present:!1,x:0,y:0,width:0})}catch(c){console.warn(c)}this.poseMs=this.poseMs*.8+(performance.now()-a)*.2,this.poseEvery=this.inferenceMs+this.poseMs>14?2:1}}this.schedule()}updateMotion(){const t=this.mCtx;t.save(),t.scale(-1,1),t.drawImage(this.video,-xi,0,xi,us),t.restore();const e=t.getImageData(0,0,xi,us).data,i=xi*us,s=new Uint8Array(i);for(let r=0,o=0;r<i;r++,o+=4)s[r]=e[o]*77+e[o+1]*150+e[o+2]*29>>8;if(this.prevGray){const r=this.motionPos.x*xi,o=this.motionPos.y*us,a=xi*.32,c=us*.38,l=Math.max(0,Math.floor(r-a)),h=Math.min(xi,Math.ceil(r+a)),u=Math.max(0,Math.floor(o-c)),f=Math.min(us,Math.ceil(o+c));let p=0,g=0,_=0,m=0;for(let d=u;d<f;d++)for(let x=l;x<h;x++){const M=d*xi+x,v=Math.abs(s[M]-this.prevGray[M]);m++,v>28&&(p+=v,g+=x*v,_+=d*v)}if(this.motionEnergy=m>0?p/(m*255):0,p>0){const d=g/p/xi,x=_/p/us;this.motionPos.x=this.motionPos.x*.4+d*.6,this.motionPos.y=this.motionPos.y*.4+x*.6}}this.prevGray=s}}function Jc(n){if(n instanceof Error)return(n.name&&n.name!=="Error"?n.name+": ":"")+(n.message||"no details");if(typeof Event<"u"&&n instanceof Event)return`failed to load a file (${n.type})`;if(n&&typeof n=="object"){const t=n;if(t.name||t.message)return`${t.name??""} ${t.message??""}`.trim();try{return JSON.stringify(n)}catch{}}return String(n)}function rw(n){switch(n?.name){case"NotAllowedError":case"SecurityError":return"camera permission blocked: click the camera icon in the address bar and choose Allow, then try again";case"NotFoundError":case"OverconstrainedError":return"no camera found: plug in a webcam (or check it is enabled in Windows Settings > Privacy > Camera)";case"NotReadableError":case"AbortError":return"the camera is being used by another app: close Zoom / Teams / Discord / OBS / the Camera app and try again";default:return"camera error: "+Jc(n)}}class ow{constructor(t,e){this.onSample=t,this.h=e,window.addEventListener("mousemove",i=>{if(!this.enabledMouse)return;const s=performance.now()/1e3,r=i.clientX/window.innerWidth,o=i.clientY/window.innerHeight;this.lastMove={x:r,y:o,t:s},this.onSample({t:s,x:r,y:o,present:!0,roll:0,palm:1,source:"mouse"})}),window.addEventListener("mousedown",i=>{this.enabledMouse&&(i.target.closest(".ui-block")||this.h.onToss())}),window.addEventListener("keydown",i=>this.onKey(i,!0)),window.addEventListener("keyup",i=>this.onKey(i,!1))}enabledMouse=!1;aimLeft=!1;aimRight=!1;lastMove={x:.5,y:.6,t:0};tick(){if(!this.enabledMouse)return;const t=performance.now()/1e3;t-this.lastMove.t>.03&&(this.lastMove.t=t,this.onSample({t,x:this.lastMove.x,y:this.lastMove.y,present:!0,roll:0,palm:1,source:"mouse"}))}onKey(t,e){const i=t.target?.tagName;if(i==="INPUT"||i==="SELECT"||i==="TEXTAREA"||(t.key==="ArrowLeft"&&(this.aimLeft=e),t.key==="ArrowRight"&&(this.aimRight=e),!e||t.repeat))return;const s={z:"flat",x:"topspin",c:"slice",v:"lob",b:"smash",n:"drop"},r=t.key.toLowerCase();if(s[r]){t.preventDefault();const o=(this.aimRight?1:0)-(this.aimLeft?1:0),a=t.shiftKey?.9:.5,c=s[r],l=c==="topspin"||c==="lob"?.6:c==="slice"||c==="smash"?-.6:0;this.h.onSwing({t:performance.now()/1e3,speed:0,power:a,dirX:o,dirY:l,wrist:c==="topspin"?.8:c==="slice"?-.8:0,backhand:!1,style:c,source:"keyboard"})}else r==="j"?(t.preventDefault(),this.h.onJump()):r==="enter"||r==="t"?(t.preventDefault(),this.h.onToss()):t.code==="Space"?(t.preventDefault(),this.h.onCalibrate()):r==="escape"?this.h.onPause():(t.key==="`"||t.key==="~")&&this.h.onToggleDebug()}}class aw{constructor(t,e){this.settings=t,this.onJump=e}present=!1;x=.5;y=.5;width=.25;baseY=-1;baseX=.5;prevY=0;prevT=0;vy=0;lastJumpT=-10;rise=0;lean=0;calibrate(){this.present&&(this.baseY=this.y,this.baseX=this.x)}push(t){if(!t.present){this.present=!1;return}this.present=!0;const e=t.t;this.x=t.x,this.y=t.y,this.width=this.width*.9+Math.max(.05,t.width)*.1,this.baseY<0&&(this.baseY=t.y,this.baseX=t.x);const i=Math.max(.001,e-this.prevT);if(this.prevT>0&&i<.2){const r=(this.prevY-t.y)/this.width/i;this.vy=this.vy*.35+r*.65}this.prevY=t.y,this.prevT=e,this.rise=(this.baseY-t.y)/this.width;const s=this.settings.jumpSensitivity;this.rise>.32/s&&this.vy>1.6/s&&e-this.lastJumpT>.7&&(this.lastJumpT=e,this.onJump()),Math.abs(this.rise)<.25&&Math.abs(this.vy)<.8&&e-this.lastJumpT>.8&&(this.baseY+=(t.y-this.baseY)*.03),this.lean=(this.x-this.baseX)/this.width*1}}const ds=n=>document.querySelector(n);class cw{banner=ds("#banner");bannerMain=ds(".banner-main");bannerSub=ds(".banner-sub");shot=ds("#shot-label");hintEl=ds("#hint");board=ds("#scoreboard");bannerTimer=0;hintTimer=0;showScoreboard(t){this.board.classList.toggle("hidden",!t)}updateScore(t,e,i,s){const r=ds("#score-sub");for(const o of[0,1]){const a=ds(`#row-${o}`);a.classList.toggle("serving",!e&&t.server===o),a.querySelector(".sets").textContent=e?"":t.completedSets.map(c=>c[o]).join(" ")||"–",a.querySelector(".games").textContent=e?"":String(t.games[o]),a.querySelector(".pts").textContent=e?"":t.pointDisplay(o)}e?r.textContent=`Rally practice · best rally ${i}`:r.textContent=`${t.tiebreak?"TIEBREAK · ":""}${t.bestOf===1?"1 set":"Best of 3"} · ${s}`}announce(t,e="",i="neutral",s=1.6){this.bannerMain.textContent=t,this.bannerSub.textContent=e,this.banner.className=i,this.banner.offsetWidth,this.bannerTimer=s}shotLabel(t){this.shot.textContent=t,this.shot.classList.remove("hidden"),this.shot.style.animation="none",this.shot.offsetWidth,this.shot.style.animation=""}hint(t,e=3.5){if(!t){this.hintEl.classList.add("hidden");return}this.hintEl.textContent=t,this.hintEl.classList.remove("hidden"),this.hintTimer=e}update(t){this.bannerTimer>0&&(this.bannerTimer-=t,this.bannerTimer<=0&&this.banner.classList.add("hidden")),this.hintTimer>0&&(this.hintTimer-=t,this.hintTimer<=0&&this.hintEl.classList.add("hidden"))}}const lw=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class hw{root=document.getElementById("pip");canvas=document.getElementById("pip-canvas");ctx=this.canvas.getContext("2d");status=document.getElementById("pip-status");stats=document.getElementById("pip-stats");fill=document.getElementById("meter-fill");thr=document.getElementById("meter-thr");flash=0;show(t){this.root.classList.toggle("hidden",!t)}setStatus(t){this.status.textContent=t}swingFlash(){this.flash=1}draw(t,e,i,s,r,o){const a=this.ctx,c=this.canvas.width,l=this.canvas.height;a.save(),t&&t.active&&t.video.readyState>=2?(a.translate(c,0),a.scale(-1,1),a.drawImage(t.video,0,0,c,l),a.restore(),a.save(),a.fillStyle="rgba(20,40,80,0.18)",a.fillRect(0,0,c,l)):(a.fillStyle="#26364f",a.fillRect(0,0,c,l),a.fillStyle="rgba(255,255,255,0.6)",a.font="bold 14px Segoe UI",a.textAlign="center",a.fillText(r?"Mouse mode: flick the mouse to swing":"Camera off",c/2,l-18)),a.restore();const h=e.neutral.x*c,u=e.neutral.y*l;a.strokeStyle="rgba(255,255,255,0.8)",a.setLineDash([4,4]),a.lineWidth=2,a.beginPath(),a.arc(h,u,16,0,Math.PI*2),a.stroke(),a.setLineDash([]);const f=(e.neutral.y-.16/s.sensitivity)*l;a.strokeStyle="rgba(255,230,80,0.25)",a.setLineDash([6,6]),a.beginPath(),a.moveTo(0,f),a.lineTo(c,f),a.stroke(),a.setLineDash([]);const p=t?.poseLandmarks;if(p){const m=i.rise>.3/s.jumpSensitivity;a.strokeStyle=m?"rgba(255,225,77,0.6)":"rgba(255,255,255,0.22)",a.lineWidth=2,a.beginPath(),a.moveTo(p[11].x*c,p[11].y*l),a.lineTo(p[12].x*c,p[12].y*l);for(const[x,M]of[[11,23],[12,24],[23,24],[11,13],[12,14],[13,15],[14,16]])!p[x]||!p[M]||(a.moveTo(p[x].x*c,p[x].y*l),a.lineTo(p[M].x*c,p[M].y*l));a.stroke();const d=Math.max(0,Math.min(1,i.rise/(.6/s.jumpSensitivity)));a.fillStyle="rgba(0,0,0,0.35)",a.fillRect(4,l*.25,8,l*.5),a.fillStyle=m?"#ffe14d":"#ffa95a",a.fillRect(4,l*.75-l*.5*d,8,l*.5*d),a.fillStyle="#fff",a.fillRect(2,l*.75-l*.5*.5,12,2)}const g=t?.landmarks;if(g){a.strokeStyle="rgba(120,230,255,0.9)",a.lineWidth=2,a.beginPath();for(const[m,d]of lw)a.moveTo(g[m].x*c,g[m].y*l),a.lineTo(g[d].x*c,g[d].y*l);a.stroke(),a.fillStyle="#fff";for(const m of g)a.beginPath(),a.arc(m.x*c,m.y*l,2.5,0,Math.PI*2),a.fill()}if(e.present){const m=e.fpos.x*c,d=e.fpos.y*l,x=e.roll,M=70,v=m+Math.sin(x)*M,R=d-Math.cos(x)*M,A=e.source==="motion"?"#ffb347":this.flash>0?"#ffef5a":"#9be22d";a.strokeStyle=A,a.lineWidth=5,a.lineCap="round",a.beginPath(),a.moveTo(m,d),a.lineTo(m+Math.sin(x)*M*.45,d-Math.cos(x)*M*.45),a.stroke(),a.lineWidth=4,a.beginPath(),a.ellipse(v,R,16,22,x,0,Math.PI*2),a.stroke(),a.fillStyle=A,a.beginPath(),a.arc(m,d,6,0,Math.PI*2),a.fill()}this.flash>0&&(a.strokeStyle=`rgba(255,240,90,${this.flash})`,a.lineWidth=8,a.strokeRect(0,0,c,l),this.flash=Math.max(0,this.flash-o*3));const _=s.swingThreshold*3;this.fill.style.width=`${Math.min(100,e.peakSpeed/_*100)}%`,this.thr.style.left=`${s.swingThreshold/_*100}%`,t&&t.active?this.stats.textContent=`${t.fps.toFixed(0)} fps · ${t.inferenceMs.toFixed(1)} ms · ${t.delegate}`:this.stats.textContent=r?"mouse":""}}class uw{constructor(t,e){this.settings=t,this.onChange=e,document.getElementById("debug-toggle").addEventListener("click",()=>this.toggle()),document.getElementById("btn-reset-settings").addEventListener("click",()=>{const i=this.settings.handedness;Object.assign(this.settings,du,{handedness:i}),this.sync(),this.changed()});for(const i of this.root.querySelectorAll("input[data-k]"))i.addEventListener("input",()=>{const s=i.dataset.k;i.type==="checkbox"?this.settings[s]=i.checked:this.settings[s]=parseFloat(i.value),this.syncOutputs(),this.changed()});this.sync()}root=document.getElementById("debug");stats=document.getElementById("debug-stats");toggle(){this.root.classList.toggle("collapsed")}changed(){Am(this.settings),this.onChange()}sync(){for(const t of this.root.querySelectorAll("input[data-k]")){const e=this.settings[t.dataset.k];t.type==="checkbox"?t.checked=!!e:t.value=String(e)}this.syncOutputs()}syncOutputs(){for(const t of this.root.querySelectorAll("input[type=range]")){const e=t.parentElement.querySelector("output");e&&(e.textContent=parseFloat(t.value).toFixed(t.step.includes(".00")?3:2))}}setStats(t){this.root.classList.contains("collapsed")||(this.stats.textContent=t)}}const dw=document.getElementById("gl"),ns=new PM({canvas:dw,antialias:!0,powerPreference:"high-performance"});ns.setPixelRatio(Math.min(window.devicePixelRatio,1.5));ns.shadowMap.enabled=!0;ns.shadowMap.type=k0;ns.toneMapping=z0;ns.toneMappingExposure=1.05;ns.outputColorSpace=je;const Ia=new x_;Ia.fog=new Gu(13625087,90,320);const li=new Rn(48,1,.1,1e3);li.position.set(0,4,18);function I1(){const n=window.innerWidth,t=window.innerHeight;ns.setSize(n,t,!1),li.aspect=n/t,li.fov=n/t<1.2?60:48,li.updateProjectionMatrix()}window.addEventListener("resize",I1);I1();const Jr=new HM(Ia),fa=new GM(Ia),He=new WM,Ei=new cw,Da=new hw,mn=KM();He.setVolume(mn.volume);const Ye=new _S(mn),Wi=new aw(mn,()=>{Fn&&!ei&&$t.onJump()});let zr=0,Fn=!1,ei=!1,_s="webcam",Nn=null;function D1(n){Da.swingFlash(),Fn&&!ei&&$t.onSwing(n)}function $d(n){const t=Ye.push(n);t&&D1(t)}function U1(){Ye.calibrate(),Wi.calibrate(),He.ui(),Ei.hint("Neutral position calibrated ✔",1.5)}const N1=new uw(mn,()=>{Ye.applySettings(),He.setVolume(mn.volume)}),F1=new ow($d,{onSwing:D1,onToss:()=>{Fn&&!ei&&$t.requestToss()},onCalibrate:U1,onJump:()=>{Fn&&!ei&&$t.onJump()},onPause:()=>z1(),onToggleDebug:()=>N1.toggle()});document.getElementById("btn-calibrate").addEventListener("click",U1);const $t=new gS(mn,{announce:(n,t,e,i)=>Ei.announce(n,t,e,i),hint:n=>Ei.hint(n),scoreChanged:()=>Ei.updateScore($t.score,$t.mode==="practice",$t.bestRally,$t.difficulty),hit:(n,t,e,i)=>{He.hit(Math.min(1,e/45));const s=t.power>.7||t.kind==="smash";fa.setTrailPower(s?1:t.power*.6),s&&fa.burst(i,t.power),n&&(zr=t.kind==="jumpsmash"?.35:t.kind==="smash"?.2:t.power>.85?.08:0),n&&Ei.shotLabel(t.label),$t.rallyHits>6&&$t.rallyHits%4===0&&Jr.cheerBurst(.3)},bounce:(n,t,e,i)=>{He.bounce(t),n.y<.1&&fa.markBounce(n,e),!e&&i&&He.gasp()},net:n=>{He.net(n),n&&He.gasp()},pointEnd:(n,t,e)=>{He.chime(n===1);const i=t==="Ace!"||t==="Winner!"||e>=8,s=Math.min(1,.35+e*.06+(i?.3:0));He.applause(s),Jr.cheerBurst(s);const r=n===1?$t.player:$t.cpu,o=n===1?$t.cpu:$t.player;r.avatar.setEmote("cheer",1.6),o.avatar.setEmote("sad",1.6)},matchOver:n=>{k1(n===1?"🏆 You Win!":"CPU Wins",fw(),!0),He.applause(1),Jr.cheerBurst(1)},toss:()=>He.toss(),whiff:()=>He.whiff(),jump:()=>He.jump()});Ia.add($t.player.avatar.root,$t.cpu.avatar.root);$t.player.placeAt(0,Ot.halfLength+.6);$t.cpu.placeAt(0,-12.485);function fw(){return $t.score.completedSets.map(t=>`${t[0]}–${t[1]}`).join(", ")}const O1=document.getElementById("menu"),rr=document.getElementById("pause"),Zo=document.getElementById("menu-msg"),ps={mode:"match",sets:"1",difficulty:"pro",control:"webcam",hand:mn.handedness,theme:mn.theme};for(const n of document.querySelectorAll(".seg")){const t=n.dataset.name;for(const e of n.querySelectorAll("button"))(t==="hand"||t==="theme")&&e.classList.toggle("on",e.dataset.v===ps[t]),e.addEventListener("click",()=>{n.querySelectorAll("button").forEach(i=>i.classList.remove("on")),e.classList.add("on"),ps[t]=e.dataset.v,t==="mode"&&(document.getElementById("sets-field").style.opacity=e.dataset.v==="practice"?"0.4":"1"),t==="theme"&&Kd(e.dataset.v)})}document.getElementById("btn-start").addEventListener("click",async()=>{if(He.init(),He.ui(),mn.handedness=ps.hand,Kd(ps.theme),Am(mn),_s=ps.control,Zo.textContent="",F1.enabledMouse=_s==="mouse",_s==="webcam"){if(Nn||(Nn=new sw($d,n=>Wi.push(n))),!Nn.active){const n=document.getElementById("btn-start");n.disabled=!0;try{await Nn.start(t=>{Zo.style.color="#1769c4",Zo.textContent=t,Da.setStatus(t)}),Ye.aspect=(Nn.video.videoWidth||640)/(Nn.video.videoHeight||480)}catch(t){console.error(t),Zo.style.color="",Zo.textContent="Webcam problem: "+Jc(t)+". (You can also play with Mouse + Keys.)",n.disabled=!1;return}n.disabled=!1}}else Nn?.stop(),Ye.aspect=window.innerWidth/window.innerHeight,Ye.neutral={x:.5,y:.6,roll:0,palm:1};B1(ps.mode,ps.sets==="3"?3:1,ps.difficulty)});function Kd(n){mn.theme=n,Jr.setTheme(n),He.setNight(n==="night"),ns.toneMappingExposure=n==="night"?1.25:1.05,document.body.classList.toggle("night",n==="night")}Kd(mn.theme);function B1(n,t,e){O1.classList.add("hidden"),rr.classList.add("hidden"),Ei.showScoreboard(!0),Da.show(!0),Fn=!0,ei=!1,Ic={mode:n,sets:t,diff:e},$t.start(n,t,e),_s==="webcam"?(Ei.announce("Ready?","Hold your hand in a ready position · press Space to calibrate","neutral",3),setTimeout(()=>Ye.present&&Ye.calibrate(),1500)):Ei.announce("Ready?","Flick the mouse to swing · or use Z X C V B N","neutral",2.5)}let Ic={mode:"match",sets:1,diff:"pro"};function k1(n,t,e=!1){document.getElementById("pause-title").textContent=n,document.getElementById("pause-sub").textContent=t,document.getElementById("btn-resume").textContent=e?"Play Again":"Resume",rr.dataset.over=e?"1":"",rr.classList.remove("hidden"),ei=!0}function z1(){Fn&&(ei&&rr.dataset.over!=="1"?(rr.classList.add("hidden"),ei=!1):ei||k1("Paused","Take a breather!"))}document.getElementById("btn-resume").addEventListener("click",()=>{He.ui(),rr.dataset.over==="1"?B1(Ic.mode,Ic.sets,Ic.diff):z1()});document.getElementById("btn-quit").addEventListener("click",()=>{He.ui(),Fn=!1,ei=!1,$t.stop(),rr.classList.add("hidden"),O1.classList.remove("hidden"),Ei.showScoreboard(!1),Da.show(!1)});const xh=new E(0,6,22),Mh=new E(0,.5,0),Mc=new E;let O0=performance.now(),Sh=0,Qo=0;function H1(n){requestAnimationFrame(H1);const t=Fn&&!ei?60:30;if(n<Qo-1)return;Qo=Math.max(Qo+1e3/t,n),Qo<n-100&&(Qo=n);const e=Math.max(0,Math.min(.05,(n-O0)/1e3));if(O0=n,Sh+=e,F1.tick(),Fn&&!ei){const s=_s==="mouse"||(Nn?.active??!1);$t.player.tracked=s&&Ye.tracking(n/1e3)?Ye.frame(n/1e3):null;const r=Wi.present?Wi.lean*1.1:Ye.lean*1.4;$t.playerLean=mn.leanBias&&_s==="webcam"?Ve.clamp(r,-1.2,1.2):0,Ye.raisedSince>0&&n/1e3-Ye.raisedSince>.12&&_s==="webcam"&&$t.requestToss(),$t.update(e),He.crowdLevel($t.phase==="serveReady"||$t.phase==="tossed"?0:1)}else Fn||$t.update(e);if(fa.setVisible(Fn&&$t.ballVisible),fa.update($t.ball.pos,$t.ball.vel,e),Fn){const s=$t.player.pos;Mc.set(s.x*.6,4.6,Math.max(Ot.halfLength+5,s.z+6.8)),xh.lerp(Mc,1-Math.exp(-e*4)),Mc.set(s.x*.3,.2,s.z-12.5),Mh.lerp(Mc,1-Math.exp(-e*4))}else{const s=Sh*.08;xh.set(Math.sin(s)*26,9,Math.cos(s)*26),Mh.set(0,0,0)}li.position.copy(xh),li.lookAt(Mh);const i=window.__cam;i&&(li.position.set(i.pos[0],i.pos[1],i.pos[2]),li.lookAt(i.look[0],i.look[1],i.look[2])),zr>0&&(zr=Math.max(0,zr-e*1.2),li.position.x+=(Math.random()-.5)*zr,li.position.y+=(Math.random()-.5)*zr),Jr.update(Sh,e),Ei.update(e),Fn&&(Da.draw(Nn,Ye,Wi,mn,_s==="mouse",e),N1.setStats(`phase ${$t.phase}
swing ${Ye.speed.toFixed(2)} / thr ${mn.swingThreshold.toFixed(2)}
hand ${Ye.present?Ye.source:"lost"}  lean ${Ye.lean.toFixed(2)}
`+(Nn?.active?`cam ${Nn.fps.toFixed(0)}fps  hand ${Nn.inferenceMs.toFixed(1)}ms  pose ${Nn.poseMs.toFixed(1)}ms
`:"")+`body ${Wi.present?"ok":"-"}  rise ${Wi.rise.toFixed(2)}  lean ${Wi.lean.toFixed(2)}
ball ${$t.ball.vel.length().toFixed(1)} m/s  rally ${$t.rallyHits}`)),ns.render(Ia,li)}requestAnimationFrame(H1);window.__game={match:$t,detector:Ye,settings:mn,body:Wi,onSample:$d,stadium:Jr};
