(function(){var b=document.querySelector('.menu-toggle');if(!b)return;var n=b.closest('.nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus();}});})();
/* Comparsa delle immagini con dissolvenza a blocchi (elementi con data-reveal).
   Senza JavaScript o con "riduci movimento" le immagini sono semplicemente visibili. */
(function(){
  var els=document.querySelectorAll('[data-reveal]');
  if(!els.length||!('IntersectionObserver' in window))return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var COLS=6,ROWS=4;
  els.forEach(function(el,i){
    var g=document.createElement('div');
    /* le schede sulla stessa riga partono una dopo l'altra */
    var base=(i%4)*140;g.className='reveal-tiles';g.setAttribute('aria-hidden','true');
    for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++){
      var t=document.createElement('span');
      /* ordine diagonale con un pizzico di casualità */
      t.style.transitionDelay=(base+(r+c)*55+Math.random()*90)+'ms';
      g.appendChild(t);
    }
    el.classList.add('reveal-ready');el.appendChild(g);
  });
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('revealed');io.unobserve(e.target);
        setTimeout(function(){var g=e.target.querySelector('.reveal-tiles');if(g)g.remove();},2200);}
    });
  },{threshold:.6,rootMargin:'0px 0px -12% 0px'});
  els.forEach(function(el){io.observe(el);});
})();
