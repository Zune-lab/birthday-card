/* =====================================================================
   CAKE — bánh là một thành phần riêng
   1) Cake.mount(el)  : vẽ bánh vào el, trả về bộ điều khiển
   2) Màn #scake      : vào màn là TẮT ĐÈN -> ước -> GIỮ để thổi -> BẬT ĐÈN
   ===================================================================== */
const Cake=(()=>{
  /* markup bánh (SVG, 3 ngọn nến) */
  const SVG=`<div class="ck"><svg class="cb" viewBox="0 0 120 120" fill="none" stroke="#1f3bd1" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="60" cy="108" rx="50" ry="7" fill="#cfe0ff"/><rect x="16" y="68" width="88" height="36" rx="8" fill="#ffc2d6"/><path d="M16 70H104V80q-11 10-22 0t-22 0-22 0-22 0Z" fill="#fffdf6"/><rect x="30" y="40" width="60" height="30" rx="7" fill="#ffe08a"/><path d="M30 48H90V54q-7.5 8-15 0t-15 0-15 0-15 0Z" fill="#ff8fb8"/><path d="M42 26V40M60 24V40M78 26V40M28 92l4 3M50 96l-3 4M72 93l4 3M90 97l-4 3"/></svg><svg class="cf2" viewBox="0 0 120 120" stroke="#1f3bd1" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(42 25)"><g class="lp"><g class="fl" style="animation-delay:-.15s"><path d="M0 0C-5.5 0-6.5-6-3.5-10C-2-12-.6-14 .6-17C3-13 6.6-9 6-4.5C5.6-1.5 3 0 0 0Z" fill="#ffc83d"/><path d="M0-1.3C-2-1.3-2.7-4-1.3-6C-.6-7 0-8 .3-9.5C1.7-7.5 3-5.8 2.6-3.4C2.4-2.1 1.4-1.3 0-1.3Z" fill="#ff5a4a" stroke="none"/></g></g></g><g transform="translate(60 23) scale(1.12)"><g class="lp"><g class="fl" style="animation-delay:-.45s"><path d="M0 0C-5.5 0-6.5-6-3.5-10C-2-12-.6-14 .6-17C3-13 6.6-9 6-4.5C5.6-1.5 3 0 0 0Z" fill="#ffc83d"/><path d="M0-1.3C-2-1.3-2.7-4-1.3-6C-.6-7 0-8 .3-9.5C1.7-7.5 3-5.8 2.6-3.4C2.4-2.1 1.4-1.3 0-1.3Z" fill="#ff5a4a" stroke="none"/></g></g></g><g transform="translate(78 25) scale(-.95 .95)"><g class="lp"><g class="fl" style="animation-delay:-.3s"><path d="M0 0C-5.5 0-6.5-6-3.5-10C-2-12-.6-14 .6-17C3-13 6.6-9 6-4.5C5.6-1.5 3 0 0 0Z" fill="#ffc83d"/><path d="M0-1.3C-2-1.3-2.7-4-1.3-6C-.6-7 0-8 .3-9.5C1.7-7.5 3-5.8 2.6-3.4C2.4-2.1 1.4-1.3 0-1.3Z" fill="#ff5a4a" stroke="none"/></g></g></g><path class="sm" style="--k:0" pathLength="1" d="M42 14C38 11 46 8 42 5S39 0 42 -4"/><path class="sm" style="--k:1" pathLength="1" d="M60 14C56 11 64 8 60 5S57 0 60 -4"/><path class="sm" style="--k:2" pathLength="1" d="M78 14C74 11 82 8 78 5S75 0 78 -4"/></svg></div>`;
  const FX=[35,50,65],WY=[21.7,20,21.7];   /* vị trí (%) của 3 bấc nến: để đặt quầng sáng + tàn lửa */

  function mount(el){
    el.innerHTML=SVG;
    const root=el.querySelector('.ck');
    FX.forEach((x,k)=>{
      const g=document.createElement('i');g.className='gl';g.style.cssText=`left:${x}%;top:${WY[k]-7}%;--dl:-${(k*.27).toFixed(2)}s`;
      const e=document.createElement('i');e.className='em';e.style.cssText=`left:${x}%;top:${WY[k]}%`;
      root.prepend(g);root.append(e)});
    const lp=$$('.lp',root),sm=$$('.sm',root),gl=$$('.gl',root),em=$$('.em',root),lit=[true,true,true];
    return{
      root,
      get left(){return lit.filter(Boolean).length},
      glow:on=>root.classList.toggle('glow',on),                              /* quầng sáng quanh nến (khi phòng tối) */
      wind(w,dir){root.style.setProperty('--wind',w.toFixed(3));dir!=null&&root.style.setProperty('--dir',dir)},   /* 0..1: lửa nghiêng/ép xuống theo hơi thổi */
      pos(k){const r=lp[k].getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.45}},
      snuff(k){if(!lit[k])return;lit[k]=false;lp[k].classList.add('off');sm[k].classList.add('go');gl[k].classList.add('off');em[k].classList.add('go')},
      relight(){lit.fill(true);lp.forEach(p=>p.classList.remove('off'));sm.forEach(s=>s.classList.remove('go'));gl.forEach(g=>g.classList.remove('off'));em.forEach(e=>e.classList.remove('go'));root.style.setProperty('--wind',0)}
    }
  }
  return{mount}
})();

/* ---- mọi chỗ có data-art="cake" (bìa, ô quà, màn bánh) đều dùng chung component ---- */
let bigCake;
$$('[data-art]').forEach(e=>{const c=Cake.mount(e);if(e.closest('#bigCake'))bigCake=c});

/* =====================================================================
   MÀN BÁNH
   ===================================================================== */
(()=>{
const body=document.body,T=$('#csT'),M=$('#csM'),btn=$('#bigCake'),nextB=$('#csNext'),thumb=$('#gCake .art'),gift=$('#gCake'),MICTXT='Hoặc thổi vào micro';
let blown=false,tm=[],stopMic=null,mic=null;
const later=(f,ms)=>tm.push(setTimeout(f,ms)),clear=()=>{tm.forEach(clearTimeout);tm=[]};
const dark=()=>body.classList.contains('dark'),buzz=p=>navigator.vibrate&&navigator.vibrate(p);
const pop=e=>{e.classList.remove('sw');void e.offsetWidth;e.classList.add('sw')};
function say(t,m){T.textContent=t;M.textContent=m||'\u00a0';pop(T);pop(M)}
const hint=m=>{M.textContent=m;pop(M)};
const lightMsg=()=>say('Điều ước sẽ thành thật nha!','chúc Trinh tuổi mới thật rực rỡ ✦');

/* sao lấp lánh chỉ hiện khi tối */
(()=>{const st=$('#scake .stars');for(let k=0;k<22;k++){const e=document.createElement('i');e.className='tw';e.textContent=k%3?'✦':'✧';
  e.style.cssText=`left:${(rnd()*96+2).toFixed(1)}%;top:${(rnd()*90+3).toFixed(1)}%;--s:${(8+rnd()*14).toFixed(0)}px;--c:${['#fffdf6','#ffe08a','#cfe0ff'][k%3]};--dl:${(rnd()*3).toFixed(2)}s`;st.append(e)}})();

/* ---------- TẮT ĐÈN / BẬT ĐÈN ---------- */
function lightsOff(){
  if(blown||dark()||S[i].id!=='scake')return;
  body.classList.add('dark');btn.classList.add('glow');btn.style.setProperty('--lit',1);bigCake.glow(true);tc.content='#070b2a';
  say('Tắt đèn rồi nè…','Ước một điều thật xịn, rồi giữ vào bánh để thổi nha ✦');
  mic&&(mic.hidden=false);buzz(15)}
function lightsOn(){
  body.classList.remove('dark');body.classList.add('flick');later(()=>body.classList.remove('flick'),1150);
  btn.classList.remove('glow');bigCake.glow(false);tc.content='#fff3d6';
  lightMsg();buzz([12,40,12]);
  later(()=>{nextB.hidden=false;confetti()},450)}

/* ---------- THỔI: giữ càng lâu gió càng mạnh, nến tắt từng cây ---------- */
const TH=[.38,.68,.97];                      /* ngưỡng gió để tắt cây thứ 1, 2, 3 */
let wind=0,micW=0,hold=false,held=0,order=[1,0,2],outN=0,dir=1,px=0,py=0,puffT=0,last=0,raf=0;
const edge=()=>({x:innerWidth/2,y:innerHeight*.92});
function puff(){   /* hơi thổi bay từ ngón tay (hoặc đáy màn hình) tới nến */
  if(RM)return;ensure();const c=bigCake.pos(1),dx=c.x-px,dy=c.y-py,d=Math.hypot(dx,dy)||1,v=280+rnd()*140;
  part({x:px+(rnd()-.5)*26,y:py+(rnd()-.5)*26,vx:dx/d*v+(rnd()-.5)*70,vy:dy/d*v+(rnd()-.5)*70,sh:1,w:9+rnd()*13,fs:0,vr:0,c:'#fffdf6',g:0,k:1.5,max:.75,fade:.5});run()}
function snuffOne(){
  const k=order[outN++];bigCake.snuff(k);btn.style.setProperty('--lit',((3-outN)/3).toFixed(2));buzz(10);
  if(RM)return;ensure();const c=bigCake.pos(k);   /* tàn lửa bắn lên */
  for(let n=0;n<7;n++)part({x:c.x+(rnd()-.5)*8,y:c.y,vx:(rnd()-.5)*90,vy:-(50+rnd()*110),sh:3,w:6+rnd()*6,fs:0,vr:(rnd()-.5)*5,c:['#ffc83d','#ff8a3c','#fffdf6'][n%3],g:-30,k:1.6,max:1,fade:.6});run()}
function step(t){
  raf=0;const dt=Math.min(.05,(t-last)/1e3)||.016;last=t;
  wind=hold?Math.min(1,wind+dt*.95):Math.max(0,wind-dt*2.2);
  if(micW>wind)wind=micW;
  bigCake.wind(wind,dir);
  while(outN<3&&wind>=TH[outN])snuffOne();
  if((hold||micW>.25)&&(puffT-=dt)<=0){puffT=.075;if(!hold){const e=edge();px=e.x;py=e.y}puff()}
  if(hold)held+=dt;
  if(outN>=3){finish();return}
  if(hold||wind>.004||micW>0)raf=requestAnimationFrame(step);else bigCake.wind(0,dir)}
const loop=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};

function finish(){
  blown=true;hold=false;wind=0;micW=0;stopMic&&stopMic(MICTXT);mic&&(mic.hidden=true);
  btn.classList.remove('glow');bigCake.wind(0,dir);
  say('Phù…','');
  thumb.classList.add('out');gift.classList.add('done');$('#cl').textContent='Điều ước thành thật nha!';
  later(()=>say('Điều ước bay lên rồi…',''),RM?50:1300);
  later(lightsOn,RM?200:2600)}                 /* khói bay hết, giữ bóng tối một nhịp rồi mới bật đèn */

btn.addEventListener('pointerdown',e=>{
  if(blown)return;
  if(!dark()){lightsOff();return}               /* chạm sớm thì tắt đèn luôn cho đỡ chờ */
  e.preventDefault();btn.setPointerCapture(e.pointerId);
  const r=btn.getBoundingClientRect();px=e.clientX;py=e.clientY;
  dir=px<r.left+r.width/2?1:-1;                 /* gió từ trái thì lửa nghiêng sang phải */
  order=[0,1,2].sort((a,b)=>Math.abs(bigCake.pos(a).x-px)-Math.abs(bigCake.pos(b).x-px));   /* cây gần ngón tay tắt trước */
  hold=true;held=0;loop()});
const release=()=>{if(!hold)return;hold=false;if(!blown&&held<.35&&outN<3)hint('Giữ lâu hơn một chút nha 💨')};
btn.addEventListener('pointermove',e=>{if(hold){px=e.clientX;py=e.clientY}});
btn.addEventListener('pointerup',release);btn.addEventListener('pointercancel',release);
btn.addEventListener('contextmenu',e=>e.preventDefault());
btn.addEventListener('click',e=>{if(e.detail===0&&dark()&&!blown){order=[1,0,2];wind=1;loop()}});   /* bàn phím: Enter/Space thổi một hơi */

/* ---------- vào / ra màn ---------- */
function enter(){
  clear();
  if(blown){lightMsg();nextB.hidden=false;return}
  outN=0;wind=0;bigCake.relight();btn.style.setProperty('--lit',1);
  say('Bánh của Trinh nè!','');nextB.hidden=true;mic&&(mic.hidden=true);
  later(lightsOff,RM?300:1500)}
function leave(){clear();hold=false;micW=0;stopMic&&stopMic(MICTXT);body.classList.remove('dark','flick');btn.classList.remove('glow');bigCake.glow(false)}
function restart(){blown=false;outN=0;wind=0;bigCake.relight();thumb.classList.remove('out');gift.classList.remove('done');$('#cl').textContent='Thổi nến nè';nextB.hidden=true}

addEventListener('screen',e=>e.detail==='scake'?enter():leave());
addEventListener('restart',restart);
nextB.onclick=()=>go(IDX('sal'));

/* ---------- thổi bằng micro (cần https hoặc localhost) ---------- */
if(navigator.mediaDevices&&window.isSecureContext){
  mic=document.createElement('button');mic.className='mic';mic.textContent=MICTXT;mic.hidden=true;
  nextB.before(mic);
  mic.onclick=async()=>{
    if(stopMic)return;
    let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{noiseSuppression:false,echoCancellation:false}})}catch{mic.textContent='Giữ vào bánh để thổi nha';return}
    const was=window.Music&&Music.on;was&&Music.set(false);   /* tạm tắt nhạc để micro khỏi nghe nhầm */
    const c=new (window.AudioContext||window.webkitAudioContext)(),a=c.createAnalyser();c.createMediaStreamSource(stream).connect(a);
    const buf=new Uint8Array(a.fftSize),t0=Date.now();let w=0,alive=true;mic.textContent='Thổi vào máy nè…';
    stopMic=msg=>{alive=false;stopMic=null;micW=0;stream.getTracks().forEach(k=>k.stop());c.close();mic.textContent=msg;was&&Music.set(true)};
    const listen=()=>{if(!alive)return;a.getByteTimeDomainData(buf);let s=0;buf.forEach(x=>s+=((x-128)/128)**2);
      const r=Math.sqrt(s/buf.length);const f=Math.max(0,Math.min(1,(r-.06)/.12));w=f?Math.min(1,w+f*.03):Math.max(0,w-.02);   /* thổi đều hơi thì gió cộng dồn */
      micW=w>.12?w:0;dir=-1;loop();
      if(Date.now()-t0>12000||S[i].id!=='scake'||blown)stopMic(blown?MICTXT:'Thử lại micro');else requestAnimationFrame(listen)};
    listen();
  };
}
})();
