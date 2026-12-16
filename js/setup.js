const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],S=$$('.screen'),R=document.documentElement,
RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,m)=>Math.max(-m,Math.min(m,v)),rnd=Math.random;
const IDX=id=>S.findIndex(x=>x.id===id);   /* tìm vị trí trang theo id (đừng dùng số cứng) */
$$('[data-split]').forEach(e=>{e.innerHTML=[...e.textContent].map((c,k)=>`<span style="--i:${k}">${c===' '?'&nbsp;':c}</span>`).join('')});
(()=>{let w=0;$$('.paper p').forEach(p=>{const tw=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);ns.forEach(n=>{if(!n.nodeValue.trim())return;const f=document.createDocumentFragment();n.nodeValue.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(' ');else{const s=document.createElement('span');s.className='w';s.style.setProperty('--w',w++);s.textContent=t;f.append(s)}});n.replaceWith(f)});w+=2})})();
(()=>{let d='',a=0;for(let y=24;y<=176;y+=11,a++){const w=Math.sqrt(Math.max(0,1-((y-100)/80)**2))*84,l=100-w,r=100+w;d+=a%2?`${d?'L':'M'}${r} ${y}L${l} ${y+5}`:`${d?'L':'M'}${l} ${y}L${r} ${y+5}`}$('#zig').setAttribute('d',d)})();

/* hoa lá trôi ở nền: mỗi trang 5 cái, dựng một lần bằng fragment */
const DG=['✨','⭐','🌸','🦋','💛','🎀'],LC=['#ff5a4a','#ffc83d','#ff8fb8','#2fc58f','#2f5bff'],DC=['#fffdf6','#cfe0ff','#ffc83d','#ff8fb8'];
S.forEach((s,n)=>{const pal=s.classList.contains('blue')?DC:LC,f=document.createDocumentFragment();for(let k=0;k<5;k++){const e=document.createElement('div');e.className='dd';e.style.cssText=`left:${[2,85,1,87,86][k]+rnd()*2}%;top:${[5,9,73,66,30][k]+rnd()*5}%;--d:${(.4+rnd()*1.6).toFixed(2)};--s:${24+rnd()*16}px`;e.innerHTML=`<div class="bob" style="animation-delay:${(rnd()*3).toFixed(1)}s"><span class="g ${['','wb','wc'][k%3]}" style="--c:${pal[(k+n)%pal.length]}">${DG[(k+n*2)%DG.length]}</span></div>`;f.append(e)}s.prepend(f)});
