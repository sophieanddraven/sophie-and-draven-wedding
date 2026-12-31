(() => {
  const menu=document.querySelector('.menu');
  menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.querySelector('span').textContent=open?'+':'−'});
  const days=document.querySelector('#days');
  if(days){
    function countdown(){const now=new Date(); const dateParts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(now);const date={};dateParts.forEach(p=>date[p.type]=p.value);days.textContent=Math.max(0,Math.round((Date.UTC(2028,6,22)-Date.UTC(+date.year,+date.month-1,+date.day))/86400000));}
    countdown();setInterval(countdown,60000);
  }
  const images=[...document.querySelectorAll('.gallery-item img')],dialog=document.querySelector('#photo-dialog');
  if(!dialog||!images.length)return;
  let index=0;const big=document.querySelector('#big-photo'),caption=document.querySelector('#photo-caption'),count=document.querySelector('#photo-count');
  function show(i){index=(i+images.length)%images.length;big.src=images[index].src;big.alt=images[index].alt;caption.textContent=images[index].alt;count.textContent=(index+1)+' / '+images.length}
  images.forEach((img,i)=>img.parentElement.addEventListener('click',()=>{show(i);dialog.showModal()}));
  document.querySelector('#close-photo').onclick=()=>dialog.close();document.querySelector('#prev-photo').onclick=()=>show(index-1);document.querySelector('#next-photo').onclick=()=>show(index+1);
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)});
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
