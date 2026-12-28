(()=>{
/* ---- ghép hình: lật 4 ảnh thành hình images/yt.jpg ---- */
let pic='images/s1.png';const full=new Image();full.onload=()=>{pic=full.src;$$('.tile.flip').forEach(show)};full.src='images/yt.jpg';
function show(t){const k=+t.dataset.k;t.style.background=`url(${pic}) ${k%2*100}% ${(k>>1)*100}%/200% 200% #fffdf6`}
for(let k=0;k<4;k++){
  const t=document.createElement('button');t.className='tile';t.dataset.k=k;t.setAttribute('aria-label','Lật mảnh '+(k+1));
  const hide=()=>t.style.background=`url(images/s${k+2}.png) center/80% no-repeat #fffdf6`;hide();
  t.onclick=()=>{if($('.album').classList.contains('done'))return;
    t.animate([{scale:'0 1'},{scale:'1 1'}],300);t.classList.toggle('flip')?show(t):hide();
    if($$('.tile.flip').length===4){$('.album').classList.add('done');confetti(.7)}};
  $('.album').append(t)}

/* ---- thẻ cào ---- */
const cv=$('.scratch canvas'),g=cv.getContext('2d');
g.fillStyle='#b9c4e8';g.fillRect(0,0,280,170);
g.fillStyle='#1f3bd1';g.font="26px 'Pangolin',cursive";g.textAlign='center';g.fillText('✦ cào ở đây ✦',140,95);
g.globalCompositeOperation='destination-out';
let down=false,opened=false;
const rub=e=>{if(!down||opened)return;const r=cv.getBoundingClientRect();g.beginPath();g.arc((e.clientX-r.left)*280/r.width,(e.clientY-r.top)*170/r.height,22,0,7);g.fill()};
cv.onpointerdown=e=>{down=true;cv.setPointerCapture(e.pointerId);rub(e)};
cv.onpointermove=rub;
cv.onpointerup=cv.onpointercancel=()=>{down=false;if(opened)return;
  const d=g.getImageData(0,0,280,170).data;let n=0;for(let k=3;k<d.length;k+=64)if(!d[k])n++;
  if(n>d.length/64*.4){opened=true;cv.classList.add('done');confetti(.6)}};

/* ---- mixtape: bỏ nhạc vào assets/mix/1.mp3, 2.mp3, ... rồi sửa tên bài ở TAPE ---- */
const TAPE=['Bài 1','Bài 2','Bài 3'];
const mk=(id,txt,label)=>{const e=document.body.appendChild(Object.assign(document.createElement('button'),{id,textContent:txt}));e.setAttribute('aria-label',label);return e};
const disc=mk('disc','♪','Bật tắt nhạc'),skip=mk('skip','⏭','Bài tiếp theo');
const song=new Audio();let on=false,k=0,miss=0;
const load=n=>{k=(n+TAPE.length)%TAPE.length;song.src=`assets/mix/${k+1}.mp3`;skip.title=TAPE[k]};load(0);
const play=()=>song.play().catch(()=>{});
song.onended=()=>{load(k+1);if(on)play()};
song.onplaying=()=>miss=0;
song.onerror=()=>{if(++miss<TAPE.length){load(k+1);if(on)play()}};
function set(v){on=v;disc.classList.toggle('play',on);on?play():song.pause()}
disc.onclick=()=>set(!on);
skip.onclick=()=>{miss=0;load(k+1);set(true)};
window.Music={get on(){return on},set};   /* cake.js dùng để tạm tắt nhạc khi nghe micro */
$('#intro')&&$('#intro').addEventListener('click',()=>set(true),{once:true});
})();
