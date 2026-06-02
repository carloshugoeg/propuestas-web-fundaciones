/* Fundación Voz Digna — interacciones
   Firma: text-zoom por scroll + marquee + contadores */
(function(){
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Header sticky ---- */
  var header = document.querySelector(".site-header");
  function onScrollHeader(){ if(header) header.classList.toggle("scrolled", window.scrollY > 40); }
  onScrollHeader(); window.addEventListener("scroll", onScrollHeader, {passive:true});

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

  /* ---- TEXT-ZOOM por scroll (firma) ---- */
  var stage = document.querySelector(".stage");
  var word = document.querySelector(".zoom-word");
  var kicker = document.querySelector(".stage__kicker");
  var sub = document.querySelector(".stage__sub");
  var cta = document.querySelector(".stage__cta");
  var hint = document.querySelector(".stage__hint");
  if(stage && word && !reduce){
    var MAXZ = 9;
    function tick(){
      var rect = stage.getBoundingClientRect();
      var total = stage.offsetHeight - window.innerHeight;
      var p = Math.min(Math.max(-rect.top / total, 0), 1);
      word.style.setProperty("--z", (1 + p * (MAXZ - 1)).toFixed(3));
      var fade = Math.max(1 - p * 2.2, 0);
      if(kicker) kicker.style.opacity = fade;
      if(sub) sub.style.opacity = fade;
      if(cta) cta.style.opacity = fade;
      if(hint) hint.style.opacity = fade;
      word.style.opacity = (p > .82) ? Math.max(1 - (p - .82) * 5, 0) : 1;
    }
    tick(); window.addEventListener("scroll", tick, {passive:true});
    window.addEventListener("resize", tick);
  }

  /* ---- Duplicar ticker para loop continuo ---- */
  document.querySelectorAll(".ticker__track").forEach(function(tr){
    tr.innerHTML += tr.innerHTML;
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

  /* ---- Calculadora ---- */
  var slider = document.querySelector(".calc__slider");
  if(slider){
    var out = document.querySelector(".calc__amount"), impact = document.querySelector(".calc__impact");
    var tiers = [
      {min:0,  txt:"1 llamada a una línea de apoyo legal"},
      {min:20, txt:"un taller de derechos para 10 personas"},
      {min:50, txt:"asesoría legal para 1 familia migrante"},
      {min:100,txt:"un refugio seguro por una noche"},
      {min:200,txt:"representación legal de un caso completo"}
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
