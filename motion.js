// 図の動き。「動きを減らす」設定の人には止まった絵を見せる
(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// 正二十面体の線画
const g=(1+Math.sqrt(5))/2,V=[];
for(const a of[-1,1])for(const b of[-g,g])V.push([0,a,b],[a,b,0],[b,0,a]);
const E=[];V.forEach((v,i)=>V.forEach((w,j)=>{if(i<j&&Math.abs(Math.hypot(v[0]-w[0],v[1]-w[1],v[2]-w[2])-2)<.01)E.push([i,j])}));
const solids=[...document.querySelectorAll('[data-solid] path')];
// 円環の線画
const R=[];
for(let i=0;i<30;i++)R.push([...Array(33)].map((_,j)=>{const u=i/30*2*Math.PI,v=j/16*Math.PI,r=62+30*Math.cos(v);return[r*Math.cos(u),r*Math.sin(u),30*Math.sin(v)]}));
const rings=[...document.querySelectorAll('[data-ring] path')];
function frame(t){
 if(solids.length){const a=still?.5:t/6000,b=still?.4:t/9000,P=V.map(([x,y,z])=>{const X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a);return[(X*50).toFixed(1),((y*Math.cos(b)-Z*Math.sin(b))*50).toFixed(1)]});
  const d=E.map(([i,j])=>`M${P[i]}L${P[j]}`).join('');solids.forEach(p=>p.setAttribute('d',d));}
 if(rings.length){const a=still?0:t/14000,b=.95+(still?0:.25*Math.sin(t/5000)),d=R.map(l=>'M'+l.map(([x,y,z])=>{const X=x*Math.cos(a)-y*Math.sin(a),Y=x*Math.sin(a)+y*Math.cos(a);return X.toFixed(1)+' '+(Y*Math.cos(b)-z*Math.sin(b)).toFixed(1)}).join('L')).join('');rings.forEach(p=>p.setAttribute('d',d));}
 if(!still)requestAnimationFrame(frame);
}
frame(0);
})();
