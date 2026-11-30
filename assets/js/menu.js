(function(){var b=document.querySelector('.menu-toggle');if(!b)return;var n=b.closest('.nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus();}});})();
/* Comparsa delle immagini con dissolvenza a blocchi: foto delle schede e degli itinerari (non la copertina).
   Parte quando la foto è ben visibile; le foto sulla stessa riga partono una dopo l'altra.
   Senza JavaScript o con "riduci movimento" le immagini sono semplicemente visibili. */
(function(){
  if(!('IntersectionObserver' in window))return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var els=[].slice.call(document.querySelectorAll('[data-reveal], .cards .img, .grid3 .img, .feat .img, main .sec figure'))
    .filter(function(el){return el.querySelector('img');});
  if(!els.length)return;
  var COLS=6,ROWS=4;
  function bg(el){
    for(var n=el;n&&n!==document.documentElement;n=n.parentElement){
      var c=getComputedStyle(n).backgroundColor;
      if(c&&c!=='transparent'&&!/rgba\(\d+,\s*\d+,\s*\d+,\s*0\)/.test(c))return c;
    }
    return '#fff';
  }
  /* posizione nella riga: elementi con lo stesso bordo superiore (entro 40px) sono sulla stessa riga */
  var tops=els.map(function(el){return Math.round(el.getBoundingClientRect().top+window.scrollY);});
  els.forEach(function(el,i){
    var idx=0;for(var j=0;j<i;j++){if(Math.abs(tops[j]-tops[i])<40)idx++;}
    var base=idx*140,col=bg(el.parentElement);
    var g=document.createElement('div');g.className='reveal-tiles';g.setAttribute('aria-hidden','true');
    for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++){
      var t=document.createElement('span');
      t.style.background=col;
      t.style.transitionDelay=(base+(r+c)*55+Math.random()*90)+'ms';
      g.appendChild(t);
    }
    el.classList.add('reveal-ready');el.appendChild(g);
  });
  /* l'animazione si ripete ogni volta che la foto rientra nello schermo (scorrendo in giù o in su, o ricaricando) */
  function reset(el){
    if(!el.classList.contains('revealed'))return;
    el.classList.add('reveal-reset');el.classList.remove('revealed');
    void el.offsetWidth; /* applica subito lo stato iniziale, senza transizione */
    el.classList.remove('reveal-reset');
  }
  /* l'animazione parte appena la foto comincia a entrare nello schermo (circa il 12% visibile),
     con un piccolo ritardo perché si noti: 1 secondo per le foto già visibili all'apertura della pagina,
     0,3 secondi per quelle che entrano scorrendo */
  var t0=Date.now();
  function arm(el){
    if(el._rvT||el.classList.contains('revealed'))return;
    var d=Date.now()-t0<1000?1000:300;
    el._rvT=setTimeout(function(){el._rvT=null;if(el._rvIn)el.classList.add('revealed');},d);
  }
  function disarm(el){if(el._rvT){clearTimeout(el._rvT);el._rvT=null;}}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      var el=e.target;
      el._rvIn=e.isIntersecting&&(e.intersectionRatio>=.12||e.intersectionRect.height>=90);
      if(el._rvIn)arm(el);
      else if(!e.isIntersecting){disarm(el);reset(el);}
    });
  },{threshold:[0,.05,.12,.2,.3,.5,1]});
  els.forEach(function(el){io.observe(el);});
})();
