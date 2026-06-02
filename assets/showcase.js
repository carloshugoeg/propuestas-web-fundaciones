/* Showcase del portafolio — interacciones mínimas */
(function(){
  "use strict";
  var hdr = document.querySelector(".hdr");
  function onScroll(){ if(hdr) hdr.classList.toggle("scrolled", window.scrollY > 30); }
  onScroll(); window.addEventListener("scroll", onScroll, {passive:true});

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, {threshold:.14, rootMargin:"0px 0px -6% 0px"});
  document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
})();
