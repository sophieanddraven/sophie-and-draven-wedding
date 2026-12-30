(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  function closeMenu(){
    if(!menu || !nav) return;
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','Open navigation');
    nav.classList.remove('open');
  }
  if(menu && nav){
    menu.addEventListener('click',()=>{
      const open=menu.getAttribute('aria-expanded')==='true';
      if(open){closeMenu();return;}
      menu.setAttribute('aria-expanded','true');
      menu.setAttribute('aria-label','Close navigation');
      nav.classList.add('open');
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
    document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
  }
  // Countdown is to the calendar day in Montana, not an unconfirmed ceremony time.
  const target = Date.parse('2028-07-22T00:00:00-06:00');
  let timer;
  function update(){
    let left=Math.max(0,Math.floor((target-Date.now())/1000));
    const d=Math.floor(left/86400);left%=86400;
    const h=Math.floor(left/3600);left%=3600;
    const m=Math.floor(left/60);const s=left%60;
    const values={days:d,hours:h,minutes:m,seconds:s};
    for(const [key,value] of Object.entries(values)){
      const el=document.getElementById(key);
      if(el) el.textContent=key==='days'?String(value):String(value).padStart(2,'0');
    }
    if(Date.now()>=target && timer) clearInterval(timer);
  }
  update();
  timer=setInterval(update,1000);
})();

// Full-size engagement photo viewer, with keyboard navigation and focus return.
(() => {
  const tiles = [...document.querySelectorAll('[data-gallery-index]')].sort((a,b) => Number(a.dataset.galleryIndex)-Number(b.dataset.galleryIndex));
  const dialog = document.getElementById('photo-dialog');
  if (!dialog || !tiles.length) return;
  const image = document.getElementById('lightbox-image');
  const count = document.getElementById('photo-count');
  const caption = document.getElementById('photo-caption');
  const close = dialog.querySelector('.lightbox-close');
  let current = 0;
  let opener = null;
  function show(i){
    current = (i + tiles.length) % tiles.length;
    const source = tiles[current].querySelector('img');
    image.src = source.getAttribute('src');
    image.alt = source.alt;
    count.textContent = (current+1) + ' of ' + tiles.length;
    caption.textContent = source.alt;
  }
  tiles.forEach((tile,i) => tile.addEventListener('click',()=>{
    opener=tile; show(i); dialog.showModal();
    document.body.style.overflow='hidden';
    close.focus();
  }));
  close.addEventListener('click', () => dialog.close());
  document.getElementById('photo-prev').addEventListener('click', () => show(current-1));
  document.getElementById('photo-next').addEventListener('click', () => show(current+1));
  dialog.addEventListener('keydown', e=>{
    if(e.key==='ArrowLeft'){e.preventDefault();show(current-1);}
    if(e.key==='ArrowRight'){e.preventDefault();show(current+1);}
  });
  dialog.addEventListener('click', e=>{if(e.target===dialog) dialog.close();});
  dialog.addEventListener('close', ()=>{
    document.body.style.overflow='';
    if(opener) opener.focus({preventScroll:true});
  });
})();
