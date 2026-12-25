const $=s=>document.querySelector(s);
document.querySelectorAll('.filters button').forEach((b,i)=>b.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 document.querySelectorAll('.row').forEach(r=>r.hidden=!!i&&Number(r.dataset.group)!==i);
});
if($('#play')){
 let start=+$('#play').dataset.start, k=Math.max(0,start), turn=0, score=0;
 function question(){
 const p=papers[k],q=p.quiz;
 $('#progress').innerHTML=Array.from({length:7},(_,j)=>'<i class="'+(j<turn?'done':j===turn?'active':'')+'"></i>').join('');
 $('#score').textContent=score+' / 7 correct';
 $('#quiz').innerHTML='<small>0'+(turn+1)+' / 07 · '+p.topic+'</small><h3>'+q[0]+'</h3><p>'+q[1]+'</p>';
 const box=$('#answers');box.innerHTML='';
 [0,1].forEach(i=>{
 let btn=document.createElement('button');btn.textContent=(i?'B   ·   ':'A   ·   ')+q[i+2];box.append(btn);
 btn.onclick=()=>{
 const yes=i===p.answer;if(yes)score++;
 box.querySelectorAll('button').forEach((b,j)=>{b.disabled=true;b.className=j===p.answer?'good':j===i?'bad':''});
 $('#score').textContent=score+' / 7 correct';
 $('#progress').children[turn].className='done';
 const tip=document.createElement('div');tip.setAttribute('role','status');box.append(tip);
 tip.innerHTML='<b>'+(yes?'Correct.':'Answer '+(p.answer?'B':'A')+'.')+'</b><p>'+q[4]+'</p><a href="/'+p.url+'">Read the study ↗</a>';
 const go=document.createElement('button');go.className='primary';go.textContent=turn===6?'Final score '+score+'/7 · Play again ↻':'Next question →';box.append(go);
 go.onclick=()=>{turn++;k=(k+1)%7;if(turn===7){turn=score=0;k=Math.max(0,start)}question();$('#play').scrollIntoView({block:'nearest'});box.firstChild.focus({preventScroll:true})};
 go.focus({preventScroll:true});
 };
 });
 }
 question();
}
if($('canvas')){
const canvas=$('canvas'),ctx=canvas.getContext('2d'),{sin,cos,PI}=Math;
let width,height,dpr,phase=0,yaw=0,pitch=0,drag=null,selected=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true;
const pins=papers.map((p,i)=>{
 const b=document.createElement('button');b.className='pin';b.title=p.title;b.textContent='0'+(1+i);b.setAttribute('aria-label','Select '+p.name);b.onclick=()=>pick(i);$('#pins').append(b);return b;
});
function pick(i){
 selected=(i+7)%7;shape();const p=papers[selected];$('#pick').textContent=p.name+' ↗';$('#pick').href='/'+p.url;$('#count').textContent='0'+(1+selected)+' / 07';
 pins.forEach((b,j)=>b.setAttribute('aria-pressed',j===selected));draw();
}
$('#prev').onclick=()=>pick(selected-1);$('#next').onclick=()=>pick(selected+1);
function motion(){$('#motion').textContent=paused?'▷':'Ⅱ';$('#motion').setAttribute('aria-label',paused?'Resume rotation':'Pause rotation')}
$('#motion').onclick=()=>{paused=!paused;if(paused){blend=1;draw()}motion()};motion();
function center(t){
 const n=[3,5,3,2,4,3,6][selected],m=[2,2,1,3,1,4,1][selected];
 const r=1.88+.82*cos(n*t);
 return [r*cos(m*t),r*sin(m*t),1.12*sin(n*t)];
}
function unit(a){let n=Math.hypot(...a);return a.map(v=>v/n)}
function cross([x,y,z],[a,b,c]){return [y*c-z*b,z*a-x*c,x*b-y*a]}
const points=[],N=400,M=56;
let from=[],blend=1;
function shape(){
 from=points.map((p,j)=>p.slice(0,3).map((x,k)=>blend===1?x:from[j][k]+(x-from[j][k])*blend));
 points.length=0;
 blend=paused||!from.length?1:0;
for(let j=0;j<N;j++){
 let t=2*PI*j/N,c=center(t),v=unit(center(t+.001).map((x,i)=>x-c[i])),u=unit(cross(v,[0,0,1])),w=cross(v,u);
 for(let k=0;k<M;k++){
 let a=2*PI*k/M+t*2,r=.61+.075*cos(5*a+3*t);
 const xyz=c.map((x,i)=>x+r*(cos(a)*u[i]+sin(a)*w[i]));
 points.push([...xyz,.5+.5*cos(a*3+4*t),k%7===0]);
 }
}
}
shape();
const palette=Array.from({length:64},(_,i)=>'rgba(255,'+Math.floor(70+i*2.45)+','+Math.floor(20+i*2.55)+','+(.19+i*.012)+')');
const dust=Array.from({length:360},(_,i)=>[3.8*sin(i*391.26),3.2*cos(i*789.44),2*sin(i*537.1)]);
function draw(){
 if(!width)return;
 ctx.clearRect(0,0,width,height);
 const s=Math.min(width*.138,height*.132),cx=width*.5,cy=height*.49;
 let a=yaw+.34*sin(phase*.63),b=pitch+.26*cos(phase*.43),c=phase*.15-.47;
 let ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
 let x1=cc*ca-sc*sb*sa,x2=-sc*cb,x3=cc*sa+sc*sb*ca,y1=sc*ca+cc*sb*sa,y2=cc*cb,y3=sc*sa-cc*sb*ca;
 ctx.globalCompositeOperation='lighter';
 ctx.fillStyle='#f589504f';
 for(let [x,y,z] of dust)ctx.fillRect(cx+s*(x*x1+y*x2+z*x3),cy+s*(x*y1+y*y2+z*y3),1.25,1.25);
 const buckets=Array.from({length:64},()=>[]);
 const loc=Array(7).fill(null),best=Array(7).fill(-1e4);
 for(let j=0;j<points.length;j++){
 const p=points[j],o=blend===1?p:from[j],x=o[0]+(p[0]-o[0])*blend,y=o[1]+(p[1]-o[1])*blend,z=o[2]+(p[2]-o[2])*blend,dep=-sa*cb*x+sb*y+cb*ca*z;
 const f=s*12/(12-dep),px=f*(x*x1+y*x2+z*x3),py=f*(x*y1+y*y2+z*y3);
 let light=Math.max(0,Math.min(63,Math.floor(19+dep*10+p[3]*19+(p[4]?16:0))));
 buckets[light].push(px+cx,py+cy);
 if(j%6===0){
 let angle=(Math.atan2(py,px)+PI*2.5)%(2*PI),idx=Math.round(angle*7/(2*PI))%7;
 const weight=Math.hypot(px,py)/s+dep*.12-14*(1-cos(angle-idx*2*PI/7));
 if(weight>best[idx]){loc[idx]=[px+cx,py+cy];best[idx]=weight}
 }
 }
 for(let i=0;i<64;i++){
 const arr=buckets[i],size=Math.max(.75,s/72)*(.7+i*.019);
 ctx.fillStyle=palette[i];
 for(let j=0;j<arr.length;j+=2)ctx.fillRect(arr[j],arr[j+1],size,size);
 }
 ctx.globalCompositeOperation='source-over';
 pins.forEach((pin,i)=>{
 let angle=i*2*PI/7,px=cx+sin(angle)*s*3.33,py=cy-cos(angle)*s*3.12;
 pin.style.left=px+'px';pin.style.top=py+'px';
 if(loc[i]){ctx.strokeStyle=i===selected?'#ffe0b0':'#ffc09780';ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(...loc[i]);ctx.stroke()}
 });
}
function resize(){
 dpr=Math.min(devicePixelRatio,2);width=canvas.clientWidth;height=canvas.clientHeight;canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw()
}
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(canvas);
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
canvas.onpointermove=e=>{if(drag){yaw=drag[2]+(e.clientX-drag[0])*.01;pitch=drag[3]-(e.clientY-drag[1])*.01;draw()}};
canvas.onlostpointercapture=()=>drag=null;
let last=0;
function tick(now){if(now-last>38){if(visible&&!paused&&!drag){blend=Math.min(1,blend+.055);phase+=Math.min(now-last,65)*.0009;draw()}last=now}requestAnimationFrame(tick)}
resize();pick(0);requestAnimationFrame(tick);
}
