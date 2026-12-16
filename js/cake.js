/* =====================================================================
   CAKE — bánh là một thành phần riêng
   1) Cake.mount(el)  : vẽ bánh vào el, trả về bộ điều khiển {blow, relight, glow, wind}
   2) Màn #scake      : vào màn là TẮT ĐÈN, thổi nến xong mới BẬT ĐÈN lại
   ===================================================================== */
const Cake=(()=>{
  /* markup bánh (SVG, 3 ngọn nến) */
  const SVG=`<div class="ck"><svg class="cb" viewBox="0 0 120 120" fill="none" stroke="#1f3bd1" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="60" cy="108" rx="50" ry="7" fill="#cfe0ff"/><rect x="16" y="68" width="88" height="36" rx="8" fill="#ffc2d6"/><path d="M16 70H104V80q-11 10-22 0t-22 0-22 0-22 0Z" fill="#fffdf6"/><rect x="30" y="40" width="60" height="30" rx="7" fill="#ffe08a"/><path d="M30 48H90V54q-7.5 8-15 0t-15 0-15 0-15 0Z" fill="#ff8fb8"/><path d="M42 26V40M60 24V40M78 26V40M28 92l4 3M50 96l-3 4M72 93l4 3M90 97l-4 3"/></svg><svg class="cf2" viewBox="0 0 120 120" stroke="#1f3bd1" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(42 25)"><g class="lp"><g class="fl" style="animation-delay:-.15s"><path d="M0 0C-5.5 0-6.5-6-3.5-10C-2-12-.6-14 .6-17C3-13 6.6-9 6-4.5C5.6-1.5 3 0 0 0Z" fill="#ffc83d"/><path d="M0-1.3C-2-1.3-2.7-4-1.3-6C-.6-7 0-8 .3-9.5C1.7-7.5 3-5.8 2.6-3.4C2.4-2.1 1.4-1.3 0-1.3Z" fill="#ff5a4a" stroke="none"/></g></g></g><g transform="translate(60 23) scale(1.12)"><g class="lp"><g class="fl" style="animation-delay:-.45s"><path d="M0 0C-5.5 0-6.5-6-3.5-10C-2-12-.6-14 .6-17C3-13 6.6-9 6-4.5C5.6-1.5 3 0 0 0Z" fill="#ffc83d"/><path d="M0-1.3C-2-1.3-2.7-4-1.3-6C-.6-7 0-8 .3-9.5C1.7-7.5 3-5.8 2.6-3.4C2.4-2.1 1.4-1.3 0-1.3Z" fill="#ff5a4a" stroke="none"/></g></g></g><g transform="translate(78 25) scale(-.95 .95)"><g class="lp"><g class="fl" style="animation-delay:-.3s"><path d="M0 0C-5.5 0-6.5-6-3.5-10C-2-12-.6-14 .6-17C3-13 6.6-9 6-4.5C5.6-1.5 3 0 0 0Z" fill="#ffc83d"/><path d="M0-1.3C-2-1.3-2.7-4-1.3-6C-.6-7 0-8 .3-9.5C1.7-7.5 3-5.8 2.6-3.4C2.4-2.1 1.4-1.3 0-1.3Z" fill="#ff5a4a" stroke="none"/></g></g></g><path class="sm" style="--k:0" pathLength="1" d="M42 14C38 11 46 8 42 5S39 0 42 -4"/><path class="sm" style="--k:1" pathLength="1" d="M60 14C56 11 64 8 60 5S57 0 60 -4"/><path class="sm" style="--k:2" pathLength="1" d="M78 14C74 11 82 8 78 5S75 0 78 -4"/></svg></div>`;
  const FX=[35,50,65];   /* vị trí ngang (%) của 3 ngọn nến, để đặt quầng sáng */

  function mount(el){
    el.innerHTML=SVG;
    const root=el.querySelector('.ck');
    FX.forEach((x,k)=>{const g=document.createElement('i');g.className='gl';g.style.cssText=`left:${x}%;top:${k===1?12:14}%;--dl:-${(k*.27).toFixed(2)}s`;root.prepend(g)});
    const lp=$$('.lp',root),sm=$$('.sm',root),gl=$$('.gl',root);
    let lit=true,t=[];
    return{
      root,
      get lit(){return lit},
      glow:on=>root.classList.toggle('glow',on),                      /* quầng sáng quanh nến (khi phòng tối) */
      wind:w=>root.style.setProperty('--wind',w.toFixed(2)),           /* 0..1: ngọn lửa nghiêng theo hơi thổi */
      /* tắt lần lượt từng nến, khói bay lên; done() gọi khi khói tan */
      blow(done){if(!lit)return;lit=false;root.style.setProperty('--wind',0);
        [1,0,2].forEach((k,n)=>t.push(setTimeout(()=>{lp[k].classList.add('off');sm[k].classList.add('go');gl[k].classList.add('off')},180+n*190)));
        t.push(setTimeout(()=>done&&done(),RM?200:1900))},
      relight(){t.forEach(clearTimeout);t=[];lit=true;lp.forEach(p=>p.classList.remove('off'));sm.forEach(s=>s.classList.remove('go'));gl.forEach(g=>g.classList.remove('off'))}
    }
  }
  return{mount}
})();

/* ---- mọi chỗ có data-art="cake" (bìa, ô quà, màn bánh) đều dùng chung component ---- */
let bigCake;
$$('[data-art]').forEach(e=>{const c=Cake.mount(e);if(e.closest('#bigCake'))bigCake=c});

/* =====================================================================
   MÀN BÁNH: tắt đèn -> ước -> thổi nến -> bật đèn
   ===================================================================== */
(()=>{
const body=document.body,T=$('#csT'),M=$('#csM'),btn=$('#bigCake'),blowB=$('#csBlow'),nextB=$('#csNext'),thumb=$('#gCake .art');
let blown=false,tm=[],stopMic=null,mic=null;
const later=(f,ms)=>tm.push(setTimeout(f,ms)),clear=()=>{tm.forEach(clearTimeout);tm=[]};
const dark=()=>body.classList.contains('dark');
function say(t,m){T.textContent=t;M.textContent=m||'\u00a0';[T,M].forEach(e=>{e.classList.remove('sw');void e.offsetWidth;e.classList.add('sw')})}
const lightMsg=()=>say('Điều ước sẽ thành thật nha!','chúc Trinh tuổi mới thật rực rỡ ✦');

/* TẮT ĐÈN: cả nền, hoa lá, chấm trang... chìm hết, chỉ còn nến sáng */
function lightsOff(){
  if(blown||dark()||S[i].id!=='scake')return;
  body.classList.add('dark');btn.classList.add('glow');bigCake.glow(true);tc.content='#070b2a';
  say('Tắt đèn rồi nè…','Ước một điều thật xịn rồi thổi nến nha ✦');
  blowB.hidden=false;mic&&(mic.hidden=false);navigator.vibrate&&navigator.vibrate(15)}

/* BẬT ĐÈN: nhá nhá như bóng đèn rồi sáng hẳn */
function lightsOn(){
  body.classList.remove('dark');body.classList.add('flick');later(()=>body.classList.remove('flick'),1150);
  btn.classList.remove('glow');bigCake.glow(false);tc.content='#fff3d6';
  lightMsg();navigator.vibrate&&navigator.vibrate([12,40,12]);
  later(()=>{nextB.hidden=false;confetti()},450)}

function blow(){
  if(blown)return;
  if(!dark()){lightsOff();return}     /* chạm sớm thì tắt đèn luôn cho đỡ chờ */
  blown=true;stopMic&&stopMic('🎤 thổi bằng micro');blowB.hidden=true;mic&&(mic.hidden=true);
  say('Phù…','');btn.classList.remove('glow');
  bigCake.blow(()=>{
    thumb.classList.add('out');$('#cl').textContent='Điều ước thành thật nha!';$('#toFinal').hidden=false;
    later(lightsOn,RM?100:1000)})}      /* giữ bóng tối một nhịp rồi mới bật đèn */

function enter(){
  clear();
  if(blown){lightMsg();nextB.hidden=false;return}
  say('Bánh của Trinh nè!','');nextB.hidden=true;blowB.hidden=true;mic&&(mic.hidden=true);
  later(lightsOff,RM?300:1500)}
function leave(){clear();stopMic&&stopMic('🎤 thổi bằng micro');body.classList.remove('dark','flick');btn.classList.remove('glow');bigCake.glow(false)}
function restart(){blown=false;bigCake.relight();thumb.classList.remove('out');$('#cl').textContent='Thổi nến nè';$('#toFinal').hidden=true;nextB.hidden=true}

addEventListener('screen',e=>e.detail==='scake'?enter():leave());
addEventListener('restart',restart);
btn.onclick=blow;blowB.onclick=blow;nextB.onclick=()=>go(IDX('sal'));

/* ---- thổi nến bằng micro (cần https hoặc localhost); chạm bánh vẫn thổi được ---- */
if(navigator.mediaDevices&&window.isSecureContext){
  mic=document.createElement('button');mic.className='mic';mic.textContent='🎤 thổi bằng micro';mic.hidden=true;
  blowB.before(mic);
  mic.onclick=async()=>{
    if(stopMic)return;
    let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{noiseSuppression:false,echoCancellation:false}})}catch{mic.textContent='Chạm vào bánh để thổi nha';return}
    const was=window.Music&&Music.on;was&&Music.set(false);   /* tạm tắt nhạc để micro khỏi nghe nhầm */
    const c=new (window.AudioContext||window.webkitAudioContext)(),a=c.createAnalyser();c.createMediaStreamSource(stream).connect(a);
    const buf=new Uint8Array(a.fftSize),t0=Date.now();let hit=0,w=0,alive=true;mic.textContent='Thổi mạnh vào máy nè…';
    stopMic=msg=>{alive=false;stopMic=null;stream.getTracks().forEach(k=>k.stop());c.close();bigCake.wind(0);mic.textContent=msg;was&&Music.set(true)};
    const listen=()=>{if(!alive)return;a.getByteTimeDomainData(buf);let s=0;buf.forEach(x=>s+=((x-128)/128)**2);
      const r=Math.sqrt(s/buf.length);w+=(Math.min(1,r/.22)-w)*.25;bigCake.wind(w);   /* lửa nghiêng theo hơi thổi */
      hit=r>.22?hit+1:0;
      if(hit>6){stopMic('Nến tắt rồi ✦');blow()}
      else if(Date.now()-t0>8000||S[i].id!=='scake')stopMic('🎤 thử lại');
      else requestAnimationFrame(listen)};
    listen();
  };
}
})();
