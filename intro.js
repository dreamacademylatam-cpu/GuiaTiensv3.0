
(function(){
  const OVERLAY_ID = 'intro-overlay';
  const LOCK_CLASS = 'intro-lock';
  const DURATION_MS = 6000;
  const overlay = document.getElementById(OVERLAY_ID);
  if(!overlay){ return; }
  const audio = document.getElementById('intro-chime');
  const tryPlay = () => {
    if(!audio) return;
    audio.volume = 0.35;
    const p = audio.play();
    if(p && typeof p.catch === 'function'){
      p.catch(()=>{
        const unlock = () => {
          audio.play().catch(()=>{});
          window.removeEventListener('pointerdown', unlock);
          window.removeEventListener('keydown', unlock);
        };
        window.addEventListener('pointerdown', unlock, {once:true});
        window.addEventListener('keydown', unlock, {once:true});
      });
    }
  };
  document.body.classList.add(LOCK_CLASS);
  tryPlay();
  setTimeout(()=>{
    overlay.classList.add('fade-out');
    document.body.classList.remove(LOCK_CLASS);
    setTimeout(()=>{
      overlay.remove();
      window.dispatchEvent(new CustomEvent('intro:finished'));
    }, 650);
  }, DURATION_MS);
})();
