import fs from'node:fs';
const E=c=>({e:c}),q=v=>v&&v.e,f=x=>isFinite(x)?x:E('#NUM!'),g=v=>typeof v=='number'?0:typeof v=='string'?1:2,P=-2209161600000;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function n(v){if(typeof v=='number'||v==null)return v??0;if(q(v))return v;if(typeof v=='boolean')return+v;let m=R.exec(v);return m?+m[1]*(m[2]?.01:1):E('#VALUE!')}
function t(v){if(typeof v=='string'||v==null)return v??'';if(q(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))}
function h(v){if(typeof v=='boolean'||q(v))return v;if(v==null||typeof v=='number')return v?1:0;return{TRUE:1,FALSE:0}[v.toUpperCase()]??E('#VALUE!')}
function O(a,c){if(a==null)a=[0,'',false][g(c)];if(c==null)c=[0,'',false][g(a)];let r=g(a),s=g(c);if(r!=s)return r<s?-1:1;if(r==1)return(a=a.toLowerCase())<(c=c.toLowerCase())?-1:a>c?1:0;return(a>c)-(a<c)}
const T=v=>q(v)?v:Math.trunc(v);
let W,Z,U,p,d,M;
function V(v){return Array.isArray(v)?v[0]==v[2]&&v[1]==v[3]?W(v[0],v[1]):E('#VALUE!'):v}
function A(e,j){let o=[];for(let r=e[1];r<=e[3];r++)for(let i=e[0];i<=(j??e[2]);i++)o.push(W(i,r));return o}
function M2(k){return a=>{let x=a.flatMap(e=>Array.isArray(e)?A(e).filter(v=>typeof v=='number'||q(v)):[n(V(e))]);let z=x.find(q);if(z)return z;let s=0;for(let v of x)s+=v;return k==0?f(s):k==1?x.length?f(s/x.length):E('#DIV/0!'):x.length?(k==2?Math.min(...x):Math.max(...x)):0}}
const I2=(a,i)=>T(n(V(a[i]))),A2=(a,l,h)=>a.length<l||a.length>h?E('#VALUE!'):0;
function L(v,l,t){let f=-1,k=0;for(let x of l){if(!(x==null||q(x)||g(x)!=g(v))){let o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}k++}return f}
function K(l){return a=>{let z=A2(a,1,2);if(z)return z;let s=t(V(a[0]));if(q(s))return s;let m=a.length>1?I2(a,1):1;if(q(m))return m;if(m<0)return E('#VALUE!');return l?s.slice(0,m):m?s.slice(-m):''}}
function Y2(k){return a=>{let z=A2(a,1,1);if(z)return z;let v=n(V(a[0]));if(q(v))return v;v=Math.floor(v);if(v<61||v>2958465)return E('#NUM!');return+new Date(P+v*864e5).toISOString().slice(0,10).split('-')[k]}}
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function rg(s){let a=s.replace(/\$/g,'').split(':').map(w=>[w.charCodeAt(0)-64,+w.slice(1)]),b=a[1]||a[0],x=a[0],y=b;return[Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.max(x[0],y[0]),Math.max(x[1],y[1])]}
function Lx(s){return[...s.matchAll(RE)]}
const op=v=>U[p]?.[5]==v;
function bi(n,o){return()=>{let a=n();while(o.includes(U[p]?.[5]))a=[2,U[p++][5],a,n()];return a}}
function pr(){let t=U[p++];
if(t[1])return[0,+t[1]];
if(t[2])return[0,t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){let e=rg(t[3]);for(let r=e[1];r<=e[3];r++)for(let i=e[0];i<=e[2];i++){let y=M.get(r*32+i);if(y?.f)d.push(y)}return[1,e]}
if(t[4]){let w=t[4].toUpperCase();if(op('(')){p++;let a=[];if(!op(')'))while(a.push(cm()),op(','))p++;p++;if(w=='IF'&&a[1]&&a.length<4)return[6,a[0],a[1],a[2]||[0,false]];return[5,w,a]}return[0,{TRUE:true,FALSE:false}[w]??E('#NAME?')]}
let a=cm();p++;return a}
function un(){if(op('-')||op('+'))return[3,U[p++][5],un()];return pr()}
function pc(){let a=un();while(op('%')){p++;a=[4,a]}return a}
const cm=bi(bi(bi(bi(bi(pc,'^'),'*/'),'+-'),'&'),'=<>><=>=');
function ev(w){let[k,a,b,c]=w;
if(k==0||k==1)return a;
if(k==2)return Y(a,ev(b),ev(c));
if(k==3){let v=ev(b);if(a=='+')return V(v);let x=n(V(v));return q(x)?x:-x||0}
if(k==4){let x=n(V(ev(a)));return q(x)?x:x/100}
if(k==5){let d=b.map(ev),f=H[a];return f?f(d):E('#NAME?')}
let d=h(V(ev(a)));if(q(d))return d;return V(ev(d?b:c))}
function Y(o,a,b){if(q(a=V(a)))return a;if(q(b=V(b)))return b;if(o=='&'){let s,u;return q(s=t(a))?s:q(u=t(b))?u:s+u}if('<=>'.includes(o[0])){let x=O(a,b);return[x==0,x!=0,x<0,x>0,x<=0,x>=0][['=','<>','<','>','<=','>='].indexOf(o)]}let x=n(a),y=n(b);if(q(x))return x;if(q(y))return y;if(o!='^'){if(o=='/')return y==0?E('#DIV/0!'):f(x/y);return f(o=='+'?x+y:o=='-'?x-y:x*y)}if(x==0&&y<=0)return y==0?E('#NUM!'):E('#DIV/0!');return f(x**y)}
const H={__proto__:null,SUM:M2(0),AVERAGE:M2(1),MIN:M2(2),MAX:M2(3),COUNT:a=>{let m=0;for(let e of a){let w=Array.isArray(e),y=w?A(e):[V(e)];for(let v of y)if(typeof v=='number')m++;else if(!w&&(typeof v=='boolean'||typeof v=='string'&&!q(n(v))))m++}return m},VLOOKUP:a=>{let z=A2(a,3,4);if(z)return z;let v=V(a[0]);if(q(v))return v;if(v==null)return E('#N/A');let e=a[1];if(!Array.isArray(e))return E('#VALUE!');let c=I2(a,2);if(q(c))return c;let p=a.length>3?h(V(a[3])):1;if(q(p))return p;if(c<1)return E('#VALUE!');if(c>e[2]-e[0]+1)return E('#REF!');let k=L(v,A(e,e[0]),p);return k<0?E('#N/A'):W(e[0]+c-1,e[1]+k)},INDEX:a=>{let z=A2(a,2,3);if(z)return z;let e=a[0];if(!Array.isArray(e))return E('#VALUE!');let r=I2(a,1);if(q(r))return r;let c=1;if(a.length==3){c=I2(a,2);if(q(c))return c}else if(e[1]==e[3]&&e[2]>e[0]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>e[3]-e[1]+1||c>e[2]-e[0]+1)return E('#REF!');return W(e[0]+c-1,e[1]+r-1)},MATCH:a=>{let z=A2(a,2,3);if(z)return z;let v=V(a[0]);if(q(v))return v;if(v==null)return E('#N/A');let e=a[1];if(!Array.isArray(e))return E('#VALUE!');let t=1;if(a.length==3){t=I2(a,2);if(q(t))return t;t=Math.sign(t)}if(e[1]!=e[3]&&e[0]!=e[2])return E('#N/A');let k=L(v,A(e),t);return k<0?E('#N/A'):k+1},CONCAT:a=>{let s='';for(let e of a)for(let v of Array.isArray(e)?A(e):[V(e)]){let x=t(v);if(q(x))return x;s+=x}return s},LEFT:K(1),RIGHT:K(0),LEN:a=>{let z=A2(a,1,1);if(z)return z;let s=t(V(a[0]));return q(s)?s:s.length},DATE:a=>{let z=A2(a,3,3);if(z)return z;let p=[I2(a,0),I2(a,1),I2(a,2)];if(p.some(q))return p.find(q);if(p[0]<1900||p[0]>9999)return E('#NUM!');let s=(Date.UTC(p[0],p[1]-1,p[2])-P)/864e5;return s<61||s>2958465?E('#NUM!'):s},YEAR:Y2(0),MONTH:Y2(1),DAY:Y2(2)};
function sv(x){M=new Map();let F=[];for(let l of x.split('\n'))if(l){let[r,s]=l.split('\t'),e=rg(r),o={k:r,c:e[0],r:e[1],f:s[0]=='=',s};if(!o.f)o.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M.set(o.r*32+o.c,o);if(o.f)F.push(o)}
for(let o of F){U=Lx(o.s.slice(1));p=0;d=o.d=[];o.o=cm()}
Z=new Set();for(let o of F){let s=o.d,i=0;while(i<s.length){let u=s[i];if(u==o){Z.add(o);break}if(!s.slice(0,i).includes(u))s.push(...u.d);i++}}
W=(i,r)=>{let o=M.get(r*32+i);if(!o||!o.f)return o?o.v:null;if(Z.has(o))return E('#CIRC!');return(o.v??=V(ev(o.o)))??(o.v=0);};
return F.map(o=>{let v=W(o.c,o.r);return o.k+'\t'+(q(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v)+'\n'}).join('')}
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',J=e.MAKEFUN_OUTPUT_DIR||'/output';
for(let d of fs.readdirSync(I)){let o=J+'/'+d;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',sv(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
