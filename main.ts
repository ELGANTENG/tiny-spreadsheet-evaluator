import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const q=v=>v&&v.e
const eV={e:'#VALUE!'},eR={e:'#REF!'},eN={e:'#NAME?'},eA={e:'#N/A'},eD={e:'#DIV/0!'},eU={e:'#NUM!'},eC={e:'#CIRC!'}
const tn=v=>v===+v,ts=v=>typeof v==='string',tb=v=>v===!0||v===!1
const EP=-2209161600000
const fin=x=>{if(isFinite(x))return x;throw eU}
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/
const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
const N=v=>{
if(tn(v))return v
if(v===null)return 0
if(tb(v))return v?1:0
const m=NT.exec(v)
if(!m)throw eV
return m[4]?+m[1]/100:+m[1]}
const S=v=>ts(v)?v:v===null?'':tb(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15))
const G=v=>tb(v)?v:v===null?false:tn(v)?v!==0:{TRUE:1,FALSE:0}[v.toUpperCase()]??(()=>{throw eV})()
const Y=(a,b)=>{
if(a===null)a=tn(b)?0:ts(b)?'':false
if(b===null)b=tn(a)?0:ts(a)?'':false
const ra=tn(a)?0:ts(a)?1:2,rb=tn(b)?0:ts(b)?1:2
if(ra!==rb)return ra<rb?-1:1
if(ra===1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0}
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![\w(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function K(s){
const T=[]
let m
TK.lastIndex=0
while(m=TK.exec(s)){
if(m[1])T.push(['l',+m[1]])
else if(m[2])T.push(['l',m[2].slice(1,-1).replaceAll('""','"')])
else if(m[3]){const p=m[3].replaceAll('$','').split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]),a=p[0],b=p[1]||a;T.push(p[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',...a,...a])}
else if(m[4])T.push(['w',m[4].toUpperCase()])
else T.push(['o',m[5]])}
return T}
function P(s){
const T=K(s)
let i=0
const O=v=>T[i]?.[0]==='o'&&T[i][1]===v
const A0=()=>{
const t=T[i++]||['l',0]
if(t[0]==='l'||t[0]==='r'||t[0]==='g')return t
if(t[0]==='w'){
if(O('(')){
i++
const a=[]
if(!O(')'))do{a.push(E2(1))}while(O(',')&&i++);
i++
return['f',t[1],a]}
if(t[1]==='TRUE'||t[1]==='FALSE')return['l',t[1]==='TRUE']
return['w',t[1]]}
const e=E2(1)
i++
return e}
const E2=p=>{
let a
if(O('-')||O('+')){const o=T[i++][1];a=['n',o,E2(6)]}
else{a=A0();while(O('%')){i++;a=['p',a]}}
while(T[i]?.[0]==='o'){
const o=T[i][1],l=LV[o]
if(!(l>=p))break
i++
a=['b',o,a,E2(l+1)]}
return a}
return E2(1)}
function Z(t){const M={},O=[]
for(const ln of t.trim().split('\n')){const[r,s]=ln.split('\t')
const c=r.charCodeAt(0)-64,w=+r.slice(1),x={c,r:w,ref:r,f:s[0]==='='}
if(x.f){x.a=P(s.slice(1));O.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s
M[w*32+c]=x}
const g=(n,s)=>{if(!Array.isArray(n))return
if(n[0]==='r'){const y=M[n[2]*32+n[1]];if(y&&y.f)s.add(y)}
else if(n[0]==='g'){for(const y of O)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])s.add(y)}
else for(const y of n)g(y,s)}
for(const f of O){const s=new Set();g(f.a,s);f.d=s}
for(const f of O){const s=new Set([f]),t=[...f.d]
while(t.length){const y=t.pop()
if(y===f){f.y=1;break}
if(!s.has(y)){s.add(y);t.push(...y.d)}}}
const V=(c,r)=>{const x=M[r*32+c]
if(!x)return null
if(!x.f)return x.v
if(x.y)throw eC
if(x.v===undefined)try{x.v=e(x.a)??0}catch(er){x.v=er}if(q(x.v))throw x.v
return x.v}
const Vc=(c,r)=>{try{return V(c,r)}catch(er){return er}}
const h=n=>n[0]==='r'||n[0]==='g'?n.slice(1):null
const L=(a,f)=>{const o=[]
for(let r=a[1];r<=a[3];r++)for(let c=a[0];c<=a[2];c++)o.push(f(c,r))
return o}
const U=a=>{const o=[]
for(const n of a){const b=h(n)
if(b){for(const v of L(b,V))if(tn(v))o.push(v)}else o.push(N(e(n)))}
return o}
const j=(v,l,t)=>{let f=-1
for(let k=0;k<l.length;k++){const x=l[k]
if(x===null||q(x)||typeof x!==typeof v)continue
const o=Y(x,v)
if(!t){if(!o)return k}else if(t===1?o<=0:o>=0)f=k
else break}return f}
const d=(a,l)=>{if(a.length-1>>>1)throw eV
const t=S(e(a[0]))
const n=a.length===2?J(a[1]):1
if(n<0)throw eV
return l?t.slice(0,n):n===0?'':t.slice(-n)}
const z=(a,k)=>{if(a.length-1)throw eV
let n=N(e(a[0]))
if((n=Math.floor(n))<61||n>2958465)throw eU
const t=new Date(EP+n*864e5)
return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const J=x=>Math.trunc(N(e(x)))
const A={SUM:a=>fin(U(a).reduce((s,v)=>s+v,0)),AVERAGE:a=>{const x=U(a);if(!x.length)throw eD;return fin(x.reduce((s,v)=>s+v,0)/x.length)},MIN:a=>{const x=U(a);return x.length?Math.min(...x):0},MAX:a=>{const x=U(a);return x.length?Math.max(...x):0},COUNT:a=>{let n=0;for(const x of a){const b=h(x);if(b){for(const v of L(b,Vc))if(tn(v))n++}else{let v;try{v=e(x)}catch{v=''}n+=tn(v)?1:tb(v)?1:ts(v)&&NT.test(v)?1:0}}return n},IF:a=>{if(a.length-2>>>1)throw eV;const c=G(e(a[0]));return c?e(a[1]):a.length===3?e(a[2]):false},VLOOKUP:a=>{if(a.length-3>>>1)throw eV;const v=e(a[0]);if(v===null)throw eA;const b=h(a[1]);if(!b)throw eV;const col=J(a[2]),ap=a.length===4?G(e(a[3])):true;if(col<1)throw eV;if(col+b[0]-1>b[2])throw eR;const k=j(v,L([b[0],b[1],b[0],b[3]],Vc),ap?1:0);if(k<0)throw eA;return V(b[0]+col-1,b[1]+k)},INDEX:a=>{if(a.length-2>>>1)throw eV;const b=h(a[0]);if(!b)throw eV;let row=J(a[1]),col=1;if(a.length===3){col=J(a[2])}else if(b[1]===b[3]&&b[2]>b[0]){col=row;row=1}if(row<1||col<1)throw eV;if(row+b[1]-1>b[3]||col+b[0]-1>b[2])throw eR;return V(b[0]+col-1,b[1]+row-1)},MATCH:a=>{if(a.length-2>>>1)throw eV;const v=e(a[0]);if(v===null)throw eA;const b=h(a[1]);if(!b)throw eV;let t=1;if(a.length===3)t=Math.sign(J(a[2]));if(b[1]!==b[3]&&b[0]!==b[2])throw eA;const k=j(v,L(b,Vc),t);if(k<0)throw eA;return k+1},CONCAT:a=>{let s='';for(const x of a){const b=h(x);const vs=b?L(b,V):[e(x)];for(const v of vs)s+=S(v)}return s},LEFT:a=>d(a,1),RIGHT:a=>d(a,0),LEN:a=>{if(a.length-1)throw eV;return S(e(a[0])).length},DATE:a=>{if(a.length-3)throw eV;const p=a.map(J);if(p[0]<1900||p[0]>9999)throw eU;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;if(s<61||s>2958465||s!==s)throw eU;return s},YEAR:a=>z(a,0),MONTH:a=>z(a,1),DAY:a=>z(a,2)};function u(o,a,b){if(o==='&')return S(a)+S(b)
if(LV[o]===1){const d=Y(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=N(a),y=N(b)
if(o==='+')return fin(x+y)
if(o==='-')return fin(x-y)
if(o==='*')return fin(x*y)
if(o==='/'){if(y===0)throw eD;return fin(x/y)}
if(x===0&&y===0)throw eU
if(x===0&&y<0)throw eD
const p=x**y
if(p!==p)throw eU
return fin(p)}
function e(n){const k=n[0]
if(k==='l')return n[1]
if(k==='r')return V(n[1],n[2])
if(k==='g'||k==='w')throw k==='g'?eV:eN
if(k==='n'){const v=e(n[2]);if(n[1]==='+')return v;const x=N(v);return x===0?0:-x}
if(k==='p')return N(e(n[1]))/100
if(k==='f'){const f=A[n[1]];if(!f)throw eN;return f(n[2])}
return u(n[1],e(n[2]),e(n[3]))}
const F=v=>q(v)?v.e:tb(v)?v?'TRUE':'FALSE':ts(v)?JSON.stringify(v):''+(v||0)
return O.map(x=>{let v;try{v=V(x.c,x.r)}catch(er){v=er}return x.ref+'\t'+F(v)+'\n'}).join('')}
for(const id of rd(I)){const p=O+'/'+id
mk(p,{recursive:!0})
wf(p+'/values.txt',Z(rf(I+'/'+id+'/workbook.txt')+''))}