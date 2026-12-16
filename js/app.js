/* ---- điều hướng ---- */
const dots=$('#pager'),tc=$('meta[name=theme-color]'),iris=$('#iris');let tm;
dots.innerHTML='<i class="dot"></i>'.repeat(S.length);const D=[...dots.children];
function typeTitle(){const t='Quà của cực zàng nè !!!',el=$('#ttl');let n=0;el.textContent='';el.classList.add('typing');tm=setInterval(()=>{el.textContent=t.slice(0,++n);if(n>=t.length){clearInterval(tm);el.classList.remove('typing')}},75)}
function bump(d){const s=S[i];s.style.setProperty('--b',d);s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump');setTimeout(()=>s.classList.remove('bump'),420)}
function openIris(open){
  if(open&&!iris.classList.contains('open')){const r=Math.hypot(Math.max(lt.x,innerWidth-lt.x),Math.max(lt.y,innerHeight-lt.y))+8;
    iris.style.cssText=`width:${2*r}px;height:${2*r}px;left:${lt.x-r}px;top:${lt.y-r}px`;void iris.offsetWidth}
  iris.classList.toggle('open',open)}
function go(n){
  if(document.body.classList.contains('dark'))return;   /* đang tắt đèn: phải thổi nến mới đi tiếp được */
  if(n<0||n>=S.length){bump(n<0?1:-1);return}   /* chạm biên: trang rung nhẹ như dây thun */
  i=n;clearInterval(tm);$('#ttl').classList.remove('typing');
  S.forEach((s,k)=>{s.classList.toggle('on',k===i);s.classList.toggle('prev',k<i);s.classList.toggle('next',k>i)});
  D.forEach((d,k)=>d.classList.toggle('on',k===i));
  const blue=S[i].classList.contains('blue');openIris(blue);tc.content=blue?'#3558ff':'#fff3d6';
  paint();if(S[i].id==='s2')typeTitle();const end=S.length-1;if(i===end)setTimeout(()=>i===end&&confetti(),900);
  dispatchEvent(new CustomEvent('screen',{detail:S[i].id}))}
go(0);
/* chạm nửa phải: tới, nửa trái: lùi */
document.addEventListener('click',e=>{
  if(!e.isTrusted||e.target.closest('button,.ph,input,canvas'))return;
  go(e.clientX<innerWidth/2?i-1:i+1);
});
$('#again').onclick=()=>{go(0);dispatchEvent(new Event('restart'))};$('#toFinal').onclick=()=>go(IDX('sal'));
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
let x0=null,y0=0;addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{if(x0===null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4&&!e.target.closest('.ph,canvas'))go(i+(dx<0?1:-1))},{passive:true});

/* ---- quà ---- */
const jel=b=>{b.classList.add('jel');setTimeout(()=>b.classList.remove('jel'),650)};
$('#gBq').onclick=e=>{jel(e.currentTarget);const r=e.currentTarget.querySelector('.g').getBoundingClientRect();hearts(r.left+r.width/2,r.top+r.height*.3)};
$('#gCake').onclick=()=>{jel($('#gCake'));setTimeout(()=>go(IDX('scake')),380)};   /* bánh có màn riêng: xem js/cake.js */

/* ---- chạm vào tên/lời chúc thì tựa như bị bóp nảy; lấp lánh quanh trái tim ---- */
$$('#s1 .dsp,#s3 .dsp').forEach(h=>h.addEventListener('click',()=>{h.classList.remove('boing');void h.offsetWidth;h.classList.add('boing');h.closest('#s3')&&confetti(.5)}));
(()=>{const h=$('.heartwrap');[[-12,14,26,'#ffc83d'],[98,6,20,'#fffdf6'],[104,58,24,'#ff8fb8'],[-8,66,18,'#fffdf6'],[46,-14,22,'#ffc83d'],[78,100,20,'#ff8fb8'],[16,102,16,'#fffdf6']].forEach(([x,y,z,c],k)=>{
  const e=document.createElement('i');e.className='tw';e.textContent=k%2?'✧':'✦';e.style.cssText=`left:${x}%;top:${y}%;--s:${z}px;--c:${c};--dl:${(1.6+k*.35).toFixed(2)}s`;h.append(e)})})();

/* ---- ảnh: thu nhỏ về tối đa 1000px trước khi dùng (ảnh điện thoại 12MP nuốt rất nhiều RAM) ---- */
const fi=document.createElement('input');fi.type='file';fi.accept='image/*';let key,prev;
document.addEventListener('click',e=>{const p=e.target.closest('.ph');if(p){key=p.dataset.k;fi.click()}});
fi.onchange=async()=>{const f=fi.files[0],k0=key;fi.value='';if(!f)return;let url;
  try{const b=await createImageBitmap(f),k=Math.min(1,1000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close&&b.close();
    url=URL.createObjectURL(await new Promise(r=>c.toBlob(r,'image/jpeg',.88)))}catch{url=URL.createObjectURL(f)}
  $$(`.ph[data-k="${k0}"]`).forEach(p=>{p.style.backgroundImage=`url(${url})`;p.classList.add('has')});
  prev&&URL.revokeObjectURL(prev);prev=url};
/* ảnh cố định: bỏ file images/photo.jpg vào là tự hiện */
const ph0=new Image();ph0.onload=()=>$$('.ph[data-k="main"]').forEach(p=>{p.style.backgroundImage='url(images/photo.jpg)';p.classList.add('has')});ph0.src='images/photo.jpg';

/* sticker: mỗi trang 2 hình ngẫu nhiên, đổi chỗ mỗi lần mở lại */
const STK=[1,2,3,4,5].sort(()=>rnd()-.5);
S.forEach((s,n)=>[0,1].forEach(k=>{
  const m=document.createElement('img');m.src=`images/s${STK[(n*2+k)%5]}.png`;m.alt='';m.className='stk';
  m.style.cssText=`${k?'right':'left'}:${2+rnd()*6}%;${k?`bottom:${62+rnd()*24}px`:`top:${2+rnd()*4}%`};--r:${(rnd()*16-8).toFixed(0)}deg`;
  s.append(m);
}));
