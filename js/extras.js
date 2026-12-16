(()=>{
/* ---- album: bỏ images/album1.jpg … album4.jpg vào là tự thay hình tạm; sửa lời ở CAP ---- */
const CAP=['Kỷ niệm số 1 ♡','Nụ cười này nè','Đi chơi vui ghê','Thêm nhiều ảnh nữa nha'];
CAP.forEach((c,k)=>{
  const b=document.createElement('button');b.className='pola';
  b.innerHTML=`<span><img class="tam" src="images/s${k+1}.png" alt=""></span><span>${c}</span>`;
  const real=new Image();real.onload=()=>{const m=b.querySelector('img');m.src=real.src;m.className=''};real.src=`images/album${k+1}.jpg`;
  b.onclick=()=>b.classList.toggle('flip');
  $('.album').append(b);
});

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

/* ---- nhạc: assets/music.mp3 nếu có, chưa có thì hộp nhạc Happy Birthday ---- */
const disc=document.body.appendChild(Object.assign(document.createElement('button'),{id:'disc',textContent:'♪'}));
disc.setAttribute('aria-label','Bật tắt nhạc');
const song=new Audio('assets/music.mp3');song.loop=true;
let noFile=false,on=false,ac,timer;song.onerror=()=>{noFile=true;if(on)box()};
const NOTES=[[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],[392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,3]];
function box(){
  ac||(ac=new (window.AudioContext||window.webkitAudioContext)());ac.resume();clearTimeout(timer);
  let k=0;const next=()=>{if(!on)return;const [f,d]=NOTES[k],t=ac.currentTime,o=ac.createOscillator(),v=ac.createGain();
    o.frequency.value=f;v.gain.setValueAtTime(.12,t);v.gain.exponentialRampToValueAtTime(.001,t+d*.6);
    o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d*.6);
    k=(k+1)%NOTES.length;timer=setTimeout(next,d*520+(k?0:1500))};next();
}
function set(v){on=v;disc.classList.toggle('play',on);clearTimeout(timer);
  if(!on){song.pause();return}
  if(noFile)box();else song.play().catch(()=>{if(noFile)return;set(false)})}
disc.onclick=()=>set(!on);
$('#intro')&&$('#intro').addEventListener('click',()=>set(true),{once:true});

/* ---- thổi nến bằng micro (cần https hoặc localhost); chạm bánh vẫn thổi được ---- */
if(navigator.mediaDevices&&window.isSecureContext){
  const b=document.createElement('button');b.className='mic';b.textContent='🎤 thổi bằng micro';
  $('#toFinal').before(b);
  b.onclick=async()=>{
    let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{noiseSuppression:false,echoCancellation:false}})}catch{b.textContent='Chạm vào bánh để thổi nha';return}
    const was=on;set(false);
    const c=new (window.AudioContext||window.webkitAudioContext)(),a=c.createAnalyser();c.createMediaStreamSource(stream).connect(a);
    const buf=new Uint8Array(a.fftSize),start=Date.now();let hit=0;b.textContent='Thổi mạnh vào máy nè…';
    const stop=msg=>{stream.getTracks().forEach(t=>t.stop());c.close();b.textContent=msg;was&&set(true)};
    const listen=()=>{a.getByteTimeDomainData(buf);let s=0;buf.forEach(x=>s+=((x-128)/128)**2);
      hit=Math.sqrt(s/buf.length)>.22?hit+1:0;
      if(hit>6){if(!$('#gCake .art').classList.contains('out'))$('#gCake').click();stop('Nến tắt rồi ✦')}
      else if(Date.now()-start>8000||i!==2)stop('🎤 thử lại');
      else requestAnimationFrame(listen)};
    listen();
  };
}
})();
