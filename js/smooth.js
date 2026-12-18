/* vào/ra trang bánh (tắt đèn) hoặc trang xanh: bật chế độ "calm" ~1s, xem css/smooth.css */
(()=>{let was='',t;
addEventListener('screen',e=>{
  const id=e.detail,edge=(id==='scake')!==(was==='scake')||S[i].classList.contains('blue')!==was.blue;
  was={blue:S[i].classList.contains('blue'),toString:()=>id};
  if(edge){document.body.classList.add('calm');clearTimeout(t);t=setTimeout(()=>document.body.classList.remove('calm'),950)}
});
})();
