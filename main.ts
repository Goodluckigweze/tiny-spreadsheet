import fs from'fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',u=Math.trunc,$=/[A-Za-z0-9_.$:]/,J=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],AR={IF:203,VLOOKUP:304,INDEX:203,MATCH:203,LEFT:102,RIGHT:102,LEN:101,DATE:303,YEAR:101,MONTH:101,DAY:101};
let C,RF;
const e=i=>({e:J[i]}),E=v=>v!==null&&typeof v==='object',X=v=>{if(isFinite(v))return v;throw e(5)};
function T(s){const t=[];let i=0;while(i<s.length){const c=s[i];if(c===' '){i++;continue}if(c>='0'&&c<='9'){const m=/^\d+(\.\d*)?/.exec(s.slice(i));t.push([0,+m[0]]);i+=m[0].length;continue}if(c==='"'){let n=i+1,o='';while(n<s.length&&s[n]!=='"')o+=s[n++];t.push([1,o]);i=n+1;continue}if(/[A-Za-z$_]/.test(c)){let n=i;while(n<s.length&&$.test(s[n]))n++;const g=s.slice(i,n),q=/^\$?([A-Za-z])\$?(\d+)(?::\$?([A-Za-z])\$?(\d+))?$/.exec(g);if(q){const a=q[1].charCodeAt(0)&31,b=+q[2],x=q[3]?q[3].charCodeAt(0)&31:a,y=q[4]?+q[4]:b;t.push([2,a<x?a:x,b<y?b:y,a<x?x:a,b<y?y:b])}else t.push([3,g]);i=n;continue}const d=c+s[i+1];if(/^[<>][=>]$/.test(d)){t.push([4,d]);i+=2;continue}t.push([4,c]);i++}return t}
function P(s){const t=T(s);let i=0;RF=[];
const is=o=>t[i]?.[0]===4&&t[i][1]===o;
const bin=(nx,op)=>()=>{let a=nx();while(t[i]&&op.includes(t[i][1][0])){const o=t[i++][1];a=[4,o,a,nx()]}return a};
const un=()=>{if(is('-')||is('+'))return[2,t[i++][1],un()];let a=pr();while(is('%')){i++;a=[3,a]}return a};
const pr=()=>{const x=t[i++];if(!x)return[6,1];if(x[0]<2)return[0,x[1]];if(x[0]===2){x[0]=1;RF.push(x);return x}if(x[0]===3){const g=x[1].toUpperCase();if(is('(')){i++;const a=[];if(!is(')')){do{a.push(cm())}while(is(',')&&i++)}i++;return[5,g,a]}if(g==='TRUE'||g==='FALSE')return[0,g==='TRUE'];return[6,3]}if(x[1]==='('){const a=cm();i++;return a}return[6,1]};
const pw=bin(un,'^'),ml=bin(pw,'*/'),ad=bin(ml,'+-'),cc=bin(ad,'&'),cm=bin(cc,'=<>');
return cm()}
function N(v){if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;if(v===null)return 0;if(E(v))throw v;let s=v.trim(),d=1;if(s.endsWith('%')){d=100;s=s.slice(0,-1)}if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s))throw e(1);return+s/d}
function S(v){if(typeof v==='string')return v;if(v==null)return'';if(typeof v==='boolean')return v?'TRUE':'FALSE';if(E(v))throw v;return''+ +v.toPrecision(15)}
function B(v){if(v==null)return false;if(E(v))throw v;if(typeof v!=='string')return!!v;const l=v.toLowerCase();if(l==='true'||l==='false')return l==='true';throw e(1)}
const y=v=>typeof v==='number'?0:typeof v==='string'?1:2;
function K(a,b){const p=y(a)-y(b);if(p)return p<0?-1:1;if(y(a)===1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
const h=(x,z)=>x==null?(typeof z==='number'?0:typeof z==='string'?'':false):x;
function G(c,r){const x=C[r*32+c];if(!x)return null;if('v'in x)return x.v;if(x.b)return e(6);x.b=1;try{x.v=Z(x.a)}catch(_){x.v=_}x.b=0;return x.v}
function g(c,r){const v=G(c,r);if(E(v))throw v;return v}
function A(n){const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(G(c,r));return o}
function L(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||y(x)!==y(v))continue;const c=K(x,v);if(!t){if(c===0)return k}else if(c*t>0)break;else f=k}return f}
function U(x){return N(Z(x))}
function Z(n){const k=n[0];
if(k===0)return n[1];
if(k===6)throw e(n[1]);
if(k===1){if(n[1]===n[3]&&n[2]===n[4])return g(n[1],n[2]);throw e(1)}
if(k===2){const v=Z(n[2]);return n[1]==='+'?v:-N(v)}
if(k===3)return X(N(Z(n[1]))/100);
if(k===4){const l=Z(n[2]),r=Z(n[3]),o=n[1];
if(o==='&')return S(l)+S(r);
if('=<>'.includes(o[0])){const a=h(l,r),b=h(r,a),c=K(a,b);return o==='='?c===0:o==='<>'?c!==0:(o[0]==='<'?c<0:c>0)||o[1]==='='&&c===0}
const a=N(l),b=N(r);
if(o==='/'){if(b===0)throw e(0);return X(a/b)}
if(o==='^'){if(a===0){if(b===0)throw e(5);if(b<0)throw e(0);return 0}return X(a**b)}
return X(o==='+'?a+b:o==='-'?a-b:a*b)}
return H(n[1],n[2])}
function V2(a){const v=Z(a[0]);if(v===null)throw e(4);const q=a[1];if(q[0]!==1)throw e(1);return[v,q]}
function H(w,a){const r=AR[w]||199;if(a.length<(r/100|0)||a.length>r%100)throw e(1);switch(w){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{let t=0,n=0,m;for(const x of a)for(const v of x[0]===1?A(x):[U(x)]){if(E(v))throw v;if(x[0]!==1||typeof v==='number'){t+=v;n++;if(m===undefined||(w==='MIN'?v<m:v>m))m=v}}if(w==='SUM')return X(t);if(w==='AVERAGE'){if(!n)throw e(0);return X(t/n)}if(!n)return 0;return m}
case'COUNT':{let n=0;for(const x of a){if(x[0]===1){for(const v of A(x))if(typeof v==='number')n++}else{let v;try{v=Z(x)}catch(_){continue}if(typeof v==='string')try{N(v);n++}catch(_){}else if(v!==null)n++}}return n}
case'IF':{const b=B(Z(a[0]));return b?Z(a[1]):a[2]?Z(a[2]):false}
case'VLOOKUP':{const[v,q]=V2(a);let n=u(U(a[2])),p=a[3]?B(Z(a[3])):true;if(n<1)throw e(1);if(n>q[3]-q[1]+1)throw e(2);const k=L(v,A([0,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)throw e(4);return g(q[1]+n-1,q[2]+k)}
case'INDEX':{const q=a[0];if(q[0]!==1)throw e(1);let r=1,c=1,n=u(U(a[1]));if(a.length===3){r=n;c=u(U(a[2]))}else if(q[2]===q[4]&&q[3]>q[1])c=n;else r=n;if(r<1||c<1)throw e(1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw e(2);return g(q[1]+c-1,q[2]+r-1)}
case'MATCH':{const[v,q]=V2(a);let t=1;if(a[2])t=Math.sign(u(U(a[2])));if(q[4]>q[2]&&q[3]>q[1])throw e(4);const k=L(v,A(q),t);if(k<0)throw e(4);return k+1}
case'CONCAT':{let o='';for(const x of a)for(const v of x[0]===1?A(x):[Z(x)]){if(E(v))throw v;o+=S(v)}return o}
case'LEFT':case'RIGHT':{const s=S(Z(a[0]));let n=1;if(a[1])n=u(U(a[1]));if(n<0)throw e(1);return w==='LEFT'?s.slice(0,n):n?s.slice(-n):''}
case'LEN':{return S(Z(a[0])).length}
case'DATE':{const[y,m,d]=a.map(U).map(u);if(y<1900||y>9999)throw e(5);const q=Date.UTC(y,m-1,d)/864e5+25569;if(!(q>=61&&q<=2958465))throw e(5);return q}
case'YEAR':case'MONTH':case'DAY':{let n=u(U(a[0]));if(n<61||n>2958465)throw e(5);const d=new Date((n-25569)*864e5);return w==='YEAR'?d.getUTCFullYear():w==='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
default:throw e(3)}}
function Q(v){return v==null?'0':E(v)?v.e:typeof v==='number'?''+ +v.toPrecision(15):typeof v==='string'?JSON.stringify(v):v?'TRUE':'FALSE'}
function D(t){C={};const o=[];
for(const ln of t.trim().split('\n')){const[r,s]=ln.split('\t'),c=r.charCodeAt(0)&31,n=+r.slice(1),k=n*32+c,x={};if(s[0]==='='){try{x.a=P(s.slice(1));x.f=RF}catch(_){x.a=[6,1];x.f=[]}o.push([r,k])}else if(s[0]==="'")x.v=s.slice(1);else if(s==='TRUE'||s==='FALSE')x.v=s==='TRUE';else if(s&&!isNaN(+s))x.v=+s;else x.v=s;C[k]=x}
for(const[,k]of o){const x=C[k];x.e=[];for(const q of x.f)for(let rr=q[2];rr<=q[4];rr++)for(let cc=q[1];cc<=q[3];cc++){const k2=rr*32+cc,y=C[k2];if(y?.a)x.e.push(k2)}}
for(const[,k]of o){const h=C[k].e.slice();while(h.length){const x=h.pop();if(x===k){C[k].v=e(6);break}const y=C[x];if(y.t!==k){y.t=k;h.push(...C[x].e)}}}
return o.map(([r,k])=>r+'\t'+Q(G(k%32,k/32|0))+'\n').join('')}
for(const d of fs.readdirSync(I)){const p=O+'/'+d;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',D(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
