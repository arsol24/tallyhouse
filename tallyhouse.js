/* Tallyhouse — L2 interactions: scroll reveal, nav shadow, kit-card spotlight. */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var header = document.querySelector('header');
  function onScroll(){ if(header) header.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  var items = document.querySelectorAll('[data-reveal]');
  if(reduce || !('IntersectionObserver' in window)){
    items.forEach(function(el){ el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {rootMargin:'0px 0px -10% 0px', threshold:0.08});
    items.forEach(function(el){ io.observe(el); });
  }

  if(!reduce && window.matchMedia && window.matchMedia('(hover: hover)').matches){
    var ticking=false, pending=null;
    document.querySelectorAll('.kit').forEach(function(card){
      card.addEventListener('pointermove', function(ev){
        pending={card:card, ev:ev};
        if(!ticking){ ticking=true; requestAnimationFrame(function(){
          if(pending){ var r=pending.card.getBoundingClientRect();
            pending.card.style.setProperty('--mx',(pending.ev.clientX-r.left)+'px');
            pending.card.style.setProperty('--my',(pending.ev.clientY-r.top)+'px'); }
          ticking=false;
        }); }
      });
    });
  }
})();
