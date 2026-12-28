/* Lời chúc bốc thăm + pháo hoa ở màn cuối */
(()=>{
const W=['Tuổi mới ngủ ngon, ăn ngon, ít lo nghĩ','Mong Trinh gặp toàn người tử tế','Việc gì Trinh làm cũng thuận tay','Năm nay đi được nơi Trinh thích','Lúc mệt luôn có người ở bên','Cười nhiều hơn năm ngoái nha'];
const b=$('#wish'),n=$('#wishN');let k=0;
b.onclick=()=>{
  b.textContent=W[k%W.length];k++;
  n.textContent=k<W.length?`còn ${W.length-k} lời chúc, chạm tiếp nha`:'bốc hết rồi, cái nào cũng là của Trinh';
  b.animate([{transform:'scale(.85) rotate(-3deg)'},{transform:'none'}],{duration:350,easing:'ease-out'});
  if(k===W.length)confetti(.6)};

let t=[];
function burst(){
  if(RM||S[i].id!=='s3')return;ensure();
  const x=innerWidth*(.15+rnd()*.7),y=innerHeight*(.1+rnd()*.3),c=['#ffc83d','#ff8fb8','#fffdf6','#cfe0ff'][Math.floor(rnd()*4)];
  for(let a=0;a<28;a++){const r=a/28*Math.PI*2,v=90+rnd()*130;
    part({x,y,vx:Math.cos(r)*v,vy:Math.sin(r)*v,sh:3,w:6+rnd()*5,fs:0,vr:0,c,g:90,k:1.5,max:1.3,fade:.6})}
  run()}
addEventListener('screen',e=>{t.forEach(clearTimeout);t=e.detail==='s3'?[300,900,1500,2400,3300].map(d=>setTimeout(burst,d)):[]});
addEventListener('restart',()=>{k=0;b.textContent='Chạm để bốc';n.textContent=`có ${W.length} lời chúc đang đợi Trinh`});
})();

/* dây ảnh chạy chéo phía sau: images/nho/1.jpg … 6.jpg */
[[10,-14,70],[36,11,90],[63,-9,80],[88,14,100]].forEach(([top,deg,sec],r)=>{
  const w=document.querySelector('.lines').appendChild(document.createElement('div'));w.className='wire';
  w.style.cssText=`top:${top}%;rotate:${deg}deg`;
  const t=w.appendChild(document.createElement('div'));t.style.animationDuration=sec+'s';
  if(r%2)t.style.animationDirection='reverse';
  for(let j=0;j<24;j++){const k=(j+r*2)%6+1,f=t.appendChild(document.createElement('figure'));
    f.style.rotate=[6,-5,3,-7][j%4]+'deg';
    const ph=f.appendChild(document.createElement('span'));ph.style.backgroundImage=`url(images/s${(k-1)%5+1}.png)`;
    const m=new Image();m.onload=()=>{ph.classList.add('real');ph.style.backgroundImage=`url(${m.src})`};m.src=`images/nho/${k}.jpg`}});

/* ảnh và sticker ở trang thư: images/thu.jpg, images/sticker.png */
[['thu','images/thu.jpg'],['buddy','images/sticker.png']].forEach(([k,src])=>{const m=new Image();
  m.onload=()=>{const e=$(`.ph[data-k="${k}"]`);e.style.backgroundImage=`url(${src})`;e.classList.add('has')};m.src=src});

/* so le nhịp đung đưa; chạm ảnh trên dây = chạm nền, vẫn qua trang */
document.querySelectorAll('.wire figure').forEach((f,n)=>f.style.setProperty('--n',n%7));

/* người nhận chỉ xem: ô chọn ảnh chỉ bật khi mở trang với ?edit */
if(new URLSearchParams(location.search).has('edit'))document.body.classList.add('edit');

/* chạm ảnh trên dây: phóng to tại chỗ, thả tim */
document.querySelectorAll('.wire figure').forEach(f=>f.onclick=e=>{e.stopPropagation();
  f.classList.remove('pick');void f.offsetWidth;f.classList.add('pick');hearts(e.clientX,e.clientY,7);run()});

/* hai bạn cún ở hai góc trang ảnh: lùi và tới */
[['prev',-1,'s4','← Lùi'],['fwd',1,'s3','Qua →']].forEach(([c,step,img,txt])=>{
  const b=document.querySelector('#s1').appendChild(document.createElement('button'));b.className='corner '+c;
  b.innerHTML=`<img src="images/${img}.png" alt=""><b>${txt}</b>`;
  b.onclick=e=>{e.stopPropagation();go(i+step)}});
