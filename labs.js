(()=>{
const id=Number(document.body.dataset.id),hot='var(--hot)',white='#f8f6ee',grey='#a3a4b1',dark='#101015';
const buttons=document.querySelectorAll('.choices button');
const range=$('.choices input');
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const text=(x,y,s,c=white,size=17)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'">'+s+'</text>';
const line=(x,y,a,b,c=grey,w=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const circle=(x,y,r,c=hot)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const rect=(x,y,w,h,c,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const path=(d,c=hot)=>'<path d="'+d+'" fill="'+c+'"/>';
const tag=(x,y,s,c=hot,w=105)=>rect(x-w/2,y-19,w,38,c)+text(x,y+6,s,c===hot?dark:white);
const muted='#33333d';
function render(k){
let art='',note='';
switch(id){
case 0:{
const terms=['paani','pani','rani'],water=k!==2;
art=tag(210,38,terms[k])+line(210,57,107,130,water?hot:muted,3)+line(210,57,313,130,water?muted:hot,3);
art+=times(2,i=>{const on=i===Number(!water),x=107+206*i;return circle(x,140,49,on?hot:muted)+text(x,149,i?'रानी':'पानी',on?dark:white,26)+text(x,219,i?'Queen':'Water',on?hot:grey)});
note=k===2?'One letter changes the meaning. “Rani” refers to a queen.':'“Pani” and “paani” can both refer to water, despite the extra vowel.';break}
case 1:{
const caps=k<2,love=k%2===0;
art=text(210,45,['LOVED IT','HATED IT','loved it','hated it'][k],white,30)+line(210,63,108,112)+line(210,63,312,112);
art+=times(2,i=>text(108+204*i,138,i?'Word meaning':'Capitalization',grey)+tag(108+204*i,181,(i?love:caps)?'Positive':'Negative',(i?love:caps)?hot:muted,146));
note=caps===love?'The two rules agree. This example alone cannot tell you which rule the classifier uses.':'The rules disagree. The capitalization rule misses the sentiment.';break}
case 2:{
const urgent=[1,8,10,17,20,23],selected=k?[1,8,10,17,20,23]:[0,1,2,3,4,5];
art=times(24,i=>{const x=50+i%6*64,y=33+45*Math.floor(i/6),c=selected.includes(i)?hot:muted;return urgent.includes(i)?path('M'+x+' '+(y-14)+'l15 26h-30Z',c):circle(x,y,12,c)});
art+=text(210,222,(k?6:1)+' of 6 selected messages are urgent',hot,18);
note=k?'This simplified example assumes known urgency. The paper estimates it and also balances diversity and events.':'Only one of the first six is urgent. Change the policy to see which messages receive the same six labels.';break}
case 3:{
art=times(3,i=>{const x=74+i*136;return rect(x-61,20,122,185,i===k?'#48354b':'#25242e')+circle(x,102,36,'#dbab8d')+path('M'+(x-37)+' 102q-6 -54 37 -49q44 -4 38 49l-13 -21q-24 17 -55 6Z','#302329')+circle(x-12,103,3,dark)+circle(x+12,103,3,dark)+line(x+15,111,x+21,118,'#944f48',3)+path('M'+(x-48)+' 191q5 -51 48 -51t48 51Z',i===k?hot:'#726379')+(i===1?rect(x-31,37,62,34,'#eec173')+rect(x-46,63,92,9,'#ffcf78'):'')+text(x,230,'Shot 0'+(i+1),i===k?hot:grey)});
note=['The cheek scar establishes identity. The hat has yet to appear.','The hat is temporary. The scar persists while the outfit changes.','The hat disappears when it is returned. The scar stays.'][k];break}
case 4:{
const parts=['re','play','the','record','ing'],xx=[48,125,210,298,378];
art=times(5,i=>tag(xx[i],48,parts[i],muted,70)+line(xx[i],67,k?[87,87,210,337,337][i]:xx[i],132,k===2&&[1,4].includes(i)?'#373740':hot,2));
art+=k?times(3,i=>tag([87,210,337][i],151,(k===1?['replay','the','recording']:['re','the','record'])[i],hot,111)):times(5,i=>tag(xx[i],151,parts[i],hot,70));
art+=text(210,218,(k?3:5)+' transformer positions',white,19);
note=['Every piece occupies a position. The bars show an illustrative segmentation.','All five pieces contribute to three word representations.','The sequence is shorter, but “play” and “ing” no longer contribute.'][k];break}
case 5:{
let parts=['ev',k%2?'ler':'',k>1?'de':''];art=times(3,i=>tag(81+i*129,48,parts[i]||'—',parts[i]?hot:muted,110)+text(81+i*129,95,['house','plural','in'][i],grey)+line(81+i*129,108,210,154,parts[i]?hot:muted));
art+=rect(75,150,270,72,muted)+text(210,183,parts.join(''),hot,27)+text(210,207,'1 position',white,15);
note=['Ev means “house.” Start with the stem and add a suffix.','The plural suffix -ler turns one house into several.','The locative suffix -de puts us inside the house.','Evlerde combines the stem, plural and location in one word.'][k];break}
case 6:{
let points='',phase=0;
for(let i=0;i<380;i++){
 const burst=k&&Math.abs(i-190)<38||k===2&&(Math.abs(i-65)<25||Math.abs(i-315)<25);
 phase+=burst?.78:.18;points+=(20+i)+','+(66+Math.sin(phase)*29)+' ';
 if(i%5===0)art+=times(8,r=>'<g opacity="'+(.08+.88*Math.exp(-((r-(burst?1:6))**2)/1.6))+'">'+rect(i+20,130+r*10,4,9,hot,1)+'</g>');
}
art+='<polyline points="'+points+'" fill="none" stroke="var(--hot)" stroke-width="1.6"/>'+text(210,21,'Simulated vibration',grey,15)+text(210,235,'Time →     ·     Higher frequencies at top',grey,15);
note=['The simulated motor stays at one frequency.','A faster vibration appears in the middle. Look for the bright band moving up.','Three short bursts would be easy to miss in a single average.'][k]+' The bands are schematic.';break}
case 7:{
let dx=-Math.tan(k*Math.PI/180)*245;
art='<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#313955"/><stop offset="1" stop-color="#efa265"/></linearGradient></defs>'+rect(0,0,420,250,'url(#sky)',0)+circle(295+dx,73,32,'#ffd59a');
for(let j=0;j<3;j++)art+=times(7,i=>{const x=-280+i*158+dx,y=45+48*j+21*Math.sin(i*22+j);return path('M'+x+' 260L'+(x+128)+' '+y+'l142 230Z',['#805465','#4a3a50','#1e2034'][j])});
art+=line(194,125,226,125,white)+line(210,109,210,141,white);
$('.choices output').textContent=k+'°';
note=k>0?'Pan right. The sun and ridges slide left across the fixed crosshair.':k<0?'Pan left. Stationary landmarks move right in the frame.':'The crosshair marks the center of the frame. Pan either way to compare the apparent motion.';break}
case 8:{
art='<defs><radialGradient id="ball" cx=".32" cy=".25" r=".72"><stop stop-color="#ffdb89"/><stop offset=".6" stop-color="#ff8030"/><stop offset="1" stop-color="#b73c18"/></radialGradient></defs>';
art+=times(3,i=>{const x=73+i*137;return rect(x-62,20,124,180,'#21293a')+line(x-62,146,x+62,146,'#526278')+circle(x+26*(i-1),121,24,i===2&&k===2?hot:'url(#ball)')+(k?rect(x-25,48,50,124,'#687b91',2):'')+text(x,228,'Frame '+(i+1),grey)});
note=['The same orange sphere moves from left to right.','The middle frame hides the ball. Its reappearance is consistent with continuous motion.','The ball emerges blue. The path alone cannot tell us whether its identity stayed consistent.'][k];break}
case 9:{
art=times(3,i=>{const mistake=i===1||i===2&&!k,y=47+76*i;return text(69,y+5,'Scene '+(i+1),grey)+rect(129,y-24,254,48,mistake?'#532d37':muted)+text(255,y+6,(mistake?'locatoin':'location')+' = pier',mistake?'#ff9a8b':hot,19)+(i<2?line(254,y+24,254,y+52,grey):'')});
note=k?'Checking the field list restores “location” in scene three. The earlier error remains visible.':'The misspelling in scene two becomes a template for scene three.';break}
case 10:{
let words=[['water','house','book'],['घर','किताब','पानी'],['kitap','su','ev']];
let ys=[k,(k+2)%3,(k+1)%3].map(n=>74+n*65);
art=line(80,ys[0],210,ys[1],hot,3)+line(210,ys[1],340,ys[2],hot,3);
art+=times(3,i=>text(80+i*130,30,['English','Hindi','Turkish'][i],grey,16)+times(3,j=>tag(80+i*130,74+j*65,words[i][j],74+j*65===ys[i]?hot:muted,112)));
note='The highlighted words share a meaning. This dictionary shows the known link, leaving the model’s other associations open to investigation.';break}
}
$('.art').innerHTML='<svg aria-hidden="true" viewBox="0 0 420 250">'+(range?art:'<g>'+art+'</g>')+'</svg>';
$('.note').textContent=note;
buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
}
buttons.forEach((b,i)=>b.onclick=()=>render(i));
if(range)range.oninput=()=>render(+range.value);
render(0);
})();
