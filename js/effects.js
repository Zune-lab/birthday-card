/* ---- parallax: chuột / nghiêng máy dùng chung một bộ làm mượt, chỉ ghi biến CSS lên trang đang hiện ---- */
let i=0,tx=0,ty=0,cx=0,cy=0,raf=0,tilt=false,bg=null,bb=0,lm=0,pk=[],ls=0,lt={x:innerWidth/2,y:innerHeight*.8};
const paint=()=>{const st=S[i].style;st.setProperty('--px',cx.toFixed(3));st.setProperty('--py',cy.toFixed(3))};
function frame(){cx+=(tx-cx)*.14;cy+=(ty-cy)*.14;paint();raf=Math.abs(tx-cx)>.002||Math.abs(ty-cy)>.002?requestAnimationFrame(frame):0}
const aim=(x,y)=>{tx=x;ty=y;raf||(raf=requestAnimationFrame(frame))};
addEventListener('pointermove',e=>{if(!tilt&&e.pointerType!=='touch')aim(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5)},{passive:true});
addEventListener('pointerdown',e=>{lt={x:e.clientX,y:e.clientY};sparks(lt.x,lt.y)},{passive:true});

function onOri(e){if(e.gamma==null||e.beta==null)return;let g=e.gamma,b=e.beta;const a=(screen.orientation&&screen.orientation.angle)||0;
  if(a===90){const t=g;g=b;b=-t}else if(a===270){const t=g;g=-b;b=t}
  if(bg===null){bg=g;bb=b}bg+=(g-bg)*.004;bb+=(b-bb)*.004;   /* tự căn lại theo tư thế cầm máy */
  if(!tilt){tilt=true;R.style.setProperty('--amp','28px')}
  aim(cl(-(g-bg)/30,.5),cl(-(b-bb)/30,.5))}
const shake=()=>{scatter(1.2);confetti(.7)};
function onMot(e){const a=e.accelerationIncludingGravity;if(!a)return;const m=Math.hypot(a.x||0,a.y||0,a.z||0),d=Math.abs(m-lm),t=performance.now();lm=m;
  if(d>8&&(!pk.length||t-pk[pk.length-1]>90)){pk=pk.filter(x=>t-x<900);pk.push(t);if(pk.length>=3&&t-ls>1800){ls=t;pk=[];shake()}}}
const startSensors=()=>{addEventListener('deviceorientation',onOri,{passive:true});addEventListener('devicemotion',onMot,{passive:true})};
addEventListener('orientationchange',()=>{bg=null});
(()=>{const DO=window.DeviceOrientationEvent;if(RM||!DO)return;
  const Q=window.DeviceMotionEvent&&typeof DeviceMotionEvent.requestPermission==='function'?DeviceMotionEvent:DO;   /* iOS: phải xin quyền trong lúc người dùng chạm */
  typeof Q.requestPermission==='function'?addEventListener('click',()=>Q.requestPermission().then(r=>r==='granted'&&startSensors()).catch(()=>{}),{once:true}):startSensors()})();

/* ---- pháo giấy & hạt: MỘT canvas + vật lý đơn giản (thay cho hàng chục phần tử DOM) ---- */
const INK='#1f3bd1',HEART=new Path2D('M0 .45 C-.55 .05 -.5 -.4 -.2 -.4 C-.08 -.4 0 -.3 0 -.22 C0 -.3 .08 -.4 .2 -.4 C.5 -.4 .55 .05 0 .45Z'),
SPARK=new Path2D('M0 -.5 Q.08 -.08 .5 0 Q.08 .08 0 .5 Q-.08 .08 -.5 0 Q-.08 -.08 0 -.5Z'),
PAL=['#2f5bff','#cfe0ff','#fffdf6','#ff8fb8','#ffc83d','#ff5a4a','#2fc58f'],
/* [giây trễ, [[nòng, số hạt]...]]  L/R = hai bên, B = giữa đáy, BL/BR = hai góc đáy */
WAVES=[[0,[['L',22],['R',22]]],[.28,[['B',30],['BL',14],['BR',14]]],[.8,[['L',12],['R',12],['B',16]]]];
let cv,ctx,W,H,P=[],last=0,anim=0,sct=0,sct2=0;
function fit(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);ctx.strokeStyle=INK;ctx.lineJoin='round'}
function ensure(){if(cv)return;cv=document.createElement('canvas');cv.className='cvs';cv.hidden=true;ctx=cv.getContext('2d');document.body.append(cv);fit();addEventListener('resize',fit)}
function run(){if(!anim){last=performance.now();cv.hidden=false;anim=requestAnimationFrame(loop)}}
function loop(t){const dt=Math.min(.033,(t-last)/1e3)||.016;last=t;ctx.clearRect(0,0,W,H);
  for(let k=P.length-1;k>=0;k--){const p=P[k];
    if(p.life<0){p.life+=dt;continue}   /* đang chờ tới lượt */
    p.life+=dt;const f=Math.exp(-p.k*dt);p.vx*=f;p.vy=(p.vy+p.g*dt)*f;
    p.x+=p.vx*dt+Math.sin(p.life*p.sf)*p.sw*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.fp+=p.fs*dt;
    if(p.life>p.max||(p.vy>0&&p.y>H+40)||(p.g<0&&p.y<-80)){P[k]=P[P.length-1];P.pop();continue}
    const a=Math.min(1,(p.max-p.life)/p.fade);
    ctx.save();ctx.globalAlpha=a;ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.scale(1,p.fs?.15+.85*Math.abs(Math.cos(p.fp)):1);ctx.fillStyle=p.c;
    if(p.sh===0){ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.strokeRect(-p.w/2,-p.h/2,p.w,p.h)}
    else if(p.sh===1){ctx.beginPath();ctx.arc(0,0,p.w/2,0,6.283);ctx.fill();ctx.stroke()}
    else{const q=p.sh===2?HEART:SPARK;ctx.scale(p.w,p.w);ctx.lineWidth=1.5/p.w;ctx.fill(q);ctx.stroke(q)}
    ctx.restore()}
  if(P.length)anim=requestAnimationFrame(loop);else{anim=0;cv.hidden=true}}
const part=o=>P.push({r:rnd()*6.28,vr:(rnd()-.5)*14,fp:rnd()*6.28,fs:8+rnd()*10,life:0,max:4,k:2.4,g:520,sw:0,sf:0,fade:.6,h:0,...o});
function cannon(c,n,blue){const sc=Math.min(1.4,Math.max(.85,H/800)),side=Math.min(3.3*W,1900*sc),pal=blue?PAL.slice(1):PAL,
  [x,y,a,sp,V]={L:[-8,H*.68,38,14,side],R:[W+8,H*.68,142,14,side],B:[W/2,H+8,90,26,2e3*sc],BL:[W*.14,H+8,72,14,1800*sc],BR:[W*.86,H+8,108,14,1800*sc]}[c];
  for(let k=0;k<n;k++){const an=(a+(rnd()*2-1)*sp)*Math.PI/180,v=V*(.55+Math.sqrt(rnd())*.45),q=rnd(),sh=q<.5?0:q<.65?1:q<.8?2:3;
    part({x:x+(rnd()-.5)*20,y:y+(rnd()-.5)*20,vx:Math.cos(an)*v,vy:-Math.sin(an)*v,sh,w:sh===0?6+rnd()*5:sh===1?6+rnd()*4:sh===2?13+rnd()*6:12+rnd()*8,h:9+rnd()*7,
      c:pal[rnd()*pal.length|0],max:3.6+rnd()*1.6,g:520*sc})}}
/* hai bên + đáy cùng nổ, nền hoa lá bị hất tung theo */
function confetti(q=1){if(RM)return;ensure();const blue=S[i].classList.contains('blue');
  WAVES.forEach(([t,cs])=>setTimeout(()=>{if(P.length>420)return;cs.forEach(([c,n])=>cannon(c,Math.round(n*q),blue));scatter(.6);run();navigator.vibrate&&navigator.vibrate(12)},t*1e3))}
function hearts(x,y,n=8){if(RM)return;ensure();for(let k=0;k<n;k++)part({x:x+(rnd()-.5)*30,y,vx:(rnd()-.5)*150,vy:-(150+rnd()*170),r:(rnd()-.5)*.6,vr:(rnd()-.5)*1.4,sh:2,w:15+rnd()*14,fs:0,c:rnd()<.5?'#ff5a4a':'#ff8fb8',life:-rnd()*.5,max:2.8,fade:1,g:-70,k:1,sw:22,sf:4+rnd()*3});run()}
function sparks(x,y){if(RM||P.length>250)return;ensure();for(let k=0;k<5;k++){const an=k*1.2566+rnd()*.5,v=130+rnd()*90;part({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,sh:3,w:9+rnd()*7,fs:0,vr:(rnd()-.5)*6,c:PAL[rnd()*PAL.length|0],max:.7,fade:.4,g:200,k:3.5})}run()}
/* hất tung hoa lá ở nền rồi cho nảy về chỗ cũ (dùng cho cú lắc và tiếng nổ) */
function scatter(a=1){const dd=$$('.dd',S[i]),set=(x,y)=>dd.forEach(e=>{e.style.setProperty('--kx',x(e));e.style.setProperty('--ky',y(e))});
  clearTimeout(sct);clearTimeout(sct2);dd.forEach(e=>{e.classList.remove('settle');e.classList.add('kick')});
  set(()=>((rnd()*2-1)*110*a|0)+'px',()=>((rnd()*2-1)*140*a|0)+'px');
  sct=setTimeout(()=>{set(()=>'0px',()=>'0px');dd.forEach(e=>{e.classList.remove('kick');e.classList.add('settle')});sct2=setTimeout(()=>dd.forEach(e=>e.classList.remove('settle')),1350)},380)}
