/* Fundación Semilla — interacciones
   Firma: reveal letra por letra + contadores + cards */
(function(){
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Header sticky ---- */
  var header = document.querySelector(".site-header");
  function onScroll(){ if(header) header.classList.toggle("scrolled", window.scrollY > 40); }
  onScroll(); window.addEventListener("scroll", onScroll, {passive:true});

  /* ---- Menú móvil ---- */
  var burger = document.querySelector(".burger");
  if(burger){
    burger.addEventListener("click", function(){
      var open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".nav-overlay a").forEach(function(a){ a.addEventListener("click", function(){ document.body.classList.remove("menu-open"); }); });
    document.addEventListener("keydown", function(e){ if(e.key==="Escape") document.body.classList.remove("menu-open"); });
  }

  /* ---- Reveal letra por letra (firma) ---- */
  document.querySelectorAll("[data-letters]").forEach(function(el){
    var text = el.textContent, frag = document.createDocumentFragment();
    el.textContent = ""; el.classList.add("letters"); el.setAttribute("aria-label", text);
    text.split("").forEach(function(ch,i){
      var s = document.createElement("span");
      s.className = "ltr"; s.textContent = ch === " " ? " " : ch; s.setAttribute("aria-hidden","true");
      if(reduce) s.style.animation = "none";
      else s.style.animationDelay = (0.35 + i*0.045) + "s";
      frag.appendChild(s);
    });
    el.appendChild(frag);
  });

  /* ---- Reveal on scroll ---- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, {threshold:.16, rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });

  /* ---- Contadores ---- */
  function format(n,dec){ return (dec? n.toFixed(1) : Math.round(n)).toLocaleString("es-MX"); }
  function animateCount(el){
    var target = parseFloat(el.dataset.count), dec = (el.dataset.count.indexOf(".")>-1)?1:0;
    if(reduce){ el.textContent = format(target,dec); return; }
    var dur=1600, start=performance.now();
    (function step(now){ var p=Math.min((now-start)/dur,1), e=1-Math.pow(1-p,3);
      el.textContent=format(target*e,dec); if(p<1) requestAnimationFrame(step); })(start);
  }
  var cio = new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ animateCount(en.target); cio.unobserve(en.target);} }); }, {threshold:.6});
  document.querySelectorAll("[data-count]").forEach(function(el){ cio.observe(el); });

  /* ---- Calculadora de aporte ---- */
  var slider = document.querySelector(".calc__slider");
  if(slider){
    var out = document.querySelector(".calc__amount"), impact = document.querySelector(".calc__impact");
    var tiers = [
      {min:0,  txt:"útiles escolares para 1 niña"},
      {min:20, txt:"un mes de desayunos para 1 estudiante"},
      {min:40, txt:"una biblioteca de aula con 30 libros"},
      {min:80, txt:"un mes de clases para 1 niño"},
      {min:150,txt:"un taller de lectura para todo un grupo"}
    ];
    function upd(){ var v=parseInt(slider.value,10); out.textContent="$"+v.toLocaleString("es-MX");
      var t=tiers[0]; tiers.forEach(function(x){ if(v>=x.min) t=x; }); impact.textContent=t.txt; }
    slider.addEventListener("input",upd); upd();
  }

  /* ---- Toggle + montos ---- */
  document.querySelectorAll(".toggle").forEach(function(tg){
    tg.querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){
      tg.querySelectorAll("button").forEach(function(x){x.classList.remove("on")}); b.classList.add("on"); }); });
  });
  document.querySelectorAll(".amounts").forEach(function(grp){
    grp.querySelectorAll(".amount").forEach(function(a){ a.addEventListener("click", function(){
      grp.querySelectorAll(".amount").forEach(function(x){x.classList.remove("on")}); a.classList.add("on"); }); });
  });

  /* ---- Filtro de blog ---- */
  document.querySelectorAll(".cat-filter").forEach(function(f){
    f.querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){
      f.querySelectorAll("button").forEach(function(x){x.classList.remove("on")}); b.classList.add("on");
      var cat=b.dataset.cat;
      document.querySelectorAll(".blog-grid .post").forEach(function(p){ p.style.display=(cat==="all"||p.dataset.cat===cat)?"":"none"; });
    }); });
  });

  /* ---- Demos ---- */
  document.querySelectorAll("form[data-demo]").forEach(function(f){ f.addEventListener("submit", function(e){ e.preventDefault(); f.reset();
    var n=f.querySelector("[data-msg]"); if(n){ n.hidden=false; setTimeout(function(){n.hidden=true;},3500);} }); });
  document.querySelectorAll("[data-donate-demo]").forEach(function(b){ b.addEventListener("click", function(e){ e.preventDefault(); alert("Demo: aquí se integraría la pasarela de pago (Stripe / PayPal)."); }); });
})();
