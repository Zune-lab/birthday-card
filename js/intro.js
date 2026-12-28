/* intro: phong bì niêm sáp -> nắp mở -> thiệp trồi lên -> vào bìa, bóng bay */
(()=>{
const o=document.createElement('div');o.id='intro';
const V='<svg viewBox="0 0 300 200" stroke="#1f3bd1" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">';
o.innerHTML=`<h2 class="dsp">Ting ting!<br>Trinh có thư nè</h2>
<button class="env" aria-label="Mở thư"><img class="pup" src="images/s1.png" alt="">
<i class="back">${V}<rect x="3" y="3" width="294" height="194" rx="22" fill="#ffc2d6"/></svg></i>
<i class="card">Gửi Ý Trinh ♡</i>
<i class="front">${V}<path d="M3 22L150 122 297 22V175Q297 197 275 197H25Q3 197 3 175Z" fill="#fffdf6"/><path d="M8 190L112 98M292 190L188 98" fill="none"/><ellipse cx="48" cy="150" rx="17" ry="10" fill="#ffb3cc" stroke="none"/><ellipse cx="252" cy="150" rx="17" ry="10" fill="#ffb3cc" stroke="none"/></svg></i>
<i class="flap">${V}<path d="M6 14Q4 3 22 3H278Q296 3 294 14L168 116Q150 130 132 116Z" fill="#ffe08a"/></svg></i>
<i class="seal"><svg viewBox="0 0 80 72" stroke="#1f3bd1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M40 68C6 46-4 24 12 9C24-1 36 5 40 16C44 5 56-1 68 9C84 24 74 46 40 68Z" fill="#ff6f91"/><path d="M26 29v3M54 29v3M32 40q8 8 16 0" fill="none"/></svg></i></button>
<p class="hd"><i class="tape"></i>chạm vào trái tim nha</p>`+DG.concat('🌸','✨').map((c,k)=>`<b style="left:${[6,80,4,83,5,78,24,66][k]}%;top:${[6,9,30,37,70,74,87,89][k]}%;animation-delay:-${k*.4}s"><span class="g ${['','wb','wc'][k%3]}" style="--c:${LC[k%5]}">${c}</span></b>`).join('');
if(!RM)for(let k=0;k<30;k++){const c=o.appendChild(document.createElement('u'));
  c.style.cssText=`left:${Math.random()*100}%;background:${['#ff5a4a','#ffc83d','#2f5bff','#2fc58f','#ff8fb8'][k%5]};animation-duration:${3+Math.random()*3}s;animation-delay:-${Math.random()*6}s`}
document.body.append(o);document.body.classList.add('locked');document.documentElement.classList.remove('boot');
let used=false;
const balloons=()=>{if(RM)return;for(let k=0;k<10;k++){
  const b=document.body.appendChild(document.createElement('div'));b.className='balloon';
  b.style.left=rnd()*88+'vw';b.style.background=['#ff5a4a','#ffc83d','#ff8fb8','#2fc58f','#2f5bff'][k%5];
  b.animate([{transform:'translate(0,0) rotate(-6deg)'},{transform:`translate(${(rnd()-.5)*90}px,${-innerHeight-260}px) rotate(6deg)`}],
    {duration:3200+rnd()*2200,delay:rnd()*600,easing:'ease-in',fill:'forwards'}).onfinish=()=>b.remove();
}};
/* thiệp trồi lên khỏi phong bì rồi BUNG RỘNG DẦN thành trang bìa (không cắt phụt như trước) */
const reveal=()=>{document.body.classList.remove('locked');balloons();confetti(.6)};
function morph(){
  const c=o.querySelector('.card'),r=c.getBoundingClientRect(),m=document.createElement('div');
  m.id='morph';m.innerHTML=`<span>${c.textContent}</span>`;
  const box=(l,t,w,h)=>({left:l+'px',top:t+'px',width:w+'px',height:h+'px'});
  Object.assign(m.style,box(r.left,r.top,r.width,r.height));
  document.body.append(m);c.style.visibility='hidden';
  o.classList.add('melt');                                   /* chữ, phong bì, hoa lá mờ dần */
  const W=document.documentElement.clientWidth,H=innerHeight,
  grow=m.animate([
    {...box(r.left,r.top,r.width,r.height),borderRadius:'14px',borderColor:'#1f3bd1',backgroundColor:'#fffdf6'},
    {...box(0,0,W,H),borderRadius:'0px',borderColor:'rgba(31,59,209,0)',backgroundColor:'#fff3d6'}
  ],{duration:1400,easing:'cubic-bezier(.66,0,.22,1)',fill:'forwards'});
  m.firstChild.animate([{opacity:1},{opacity:0}],{duration:520,easing:'ease-in',fill:'forwards'});
  grow.onfinish=()=>{
    o.remove();m.style.zIndex=29;reveal();                   /* trang đã phủ kín: bỏ intro, bìa bắt đầu hiện, lớp phủ tan dần */
    m.animate([{opacity:1},{opacity:0}],{duration:700,easing:'ease-out',fill:'forwards'}).onfinish=()=>m.remove()}
}
o.addEventListener('click',e=>{
  e.stopPropagation();if(used)return;used=true;
  o.querySelector('.env').classList.add('open');navigator.vibrate&&navigator.vibrate(20);
  if(RM)setTimeout(()=>{o.classList.add('bye');reveal();setTimeout(()=>o.remove(),700)},100);
  else setTimeout(morph,1500);                               /* đợi nắp mở + thiệp trồi lên xong */
});
o.addEventListener('touchend',e=>e.stopPropagation());
})();
