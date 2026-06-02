/* Fundación Marea Viva — interacciones
   Firma: spotlight que sigue el cursor + parallax + contadores */
(function(){
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Header sticky (cambia al hacer scroll) ---- */
  var header = document.querySelector(".site-header");
  function onScroll(){ if(header) header.classList.toggle("scrolled", window.scrollY > 40); }
  onScroll(); window.addEventListener("scroll", onScroll, {passive:true});

  /* ---- Menú móvil (overlay full-screen) ---- */
  var burger = document.querySelector(".burger");
  if(burger){
    burger.addEventListener("click", function(){
      var open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".nav-overlay a").forEach(function(a){
      a.addEventListener("click", function(){ document.body.classList.remove("menu-open"); });
    });
    document.addEventListener("keydown", function(e){ if(e.key==="Escape") document.body.classList.remove("menu-open"); });
  }

  /* ---- Reveal on scroll ---- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, {threshold:.16, rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });

  /* ---- Contadores animados ---- */
  function animateCount(el){
    var target = parseFloat(el.dataset.count), dec = (el.dataset.count.indexOf(".")>-1)?1:0;
    if(reduce){ el.textContent = format(target,dec); return; }
    var dur = 1600, start = performance.now();
    function step(now){
      var p = Math.min((now-start)/dur,1), eased = 1-Math.pow(1-p,3);
      el.textContent = format(target*eased, dec);
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function format(n,dec){ return (dec? n.toFixed(1) : Math.round(n)).toLocaleString("es-MX"); }
  var cio = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ animateCount(en.target); cio.unobserve(en.target); } });
  }, {threshold:.6});
  document.querySelectorAll("[data-count]").forEach(function(el){ cio.observe(el); });

  /* ---- Spotlight + parallax en el hero ---- */
  var hero = document.querySelector(".hero");
  var heroImg = document.querySelector(".hero__media img");
  if(hero && !reduce){
    hero.addEventListener("pointermove", function(e){
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX-r.left)/r.width*100)+"%");
      hero.style.setProperty("--my", ((e.clientY-r.top)/r.height*100)+"%");
    });
  }
  if(heroImg && !reduce){
    window.addEventListener("scroll", function(){
      var y = window.scrollY;
      if(y < window.innerHeight) heroImg.style.transform = "translateY("+(y*0.18)+"px) scale(1.05)";
    }, {passive:true});
  }

  /* ---- Calculadora de aporte ---- */
  var slider = document.querySelector(".calc__slider");
  if(slider){
    var out = document.querySelector(".calc__amount");
    var impact = document.querySelector(".calc__impact");
    var tiers = [
      {min:0,  txt:"1 m² de arrecife monitoreado"},
      {min:25, txt:"un kit de limpieza para una playa"},
      {min:50, txt:"1 manglar restaurado y protegido"},
      {min:100,txt:"un mes de patrullaje costero comunitario"},
      {min:250,txt:"educación marina para un aula completa"}
    ];
    function upd(){
      var v = parseInt(slider.value,10);
      out.textContent = "$"+v.toLocaleString("es-MX");
      var t = tiers[0]; tiers.forEach(function(x){ if(v>=x.min) t=x; });
      impact.textContent = t.txt;
    }
    slider.addEventListener("input", upd); upd();
  }

  /* ---- Toggle donación + montos ---- */
  document.querySelectorAll(".toggle").forEach(function(tg){
    tg.querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        tg.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});
        b.classList.add("on");
      });
    });
  });
  document.querySelectorAll(".amounts").forEach(function(grp){
    grp.querySelectorAll(".amount").forEach(function(a){
      a.addEventListener("click", function(){
        grp.querySelectorAll(".amount").forEach(function(x){x.classList.remove("on")});
        a.classList.add("on");
      });
    });
  });

  /* ---- Filtro de categorías del blog (visual) ---- */
  document.querySelectorAll(".cat-filter").forEach(function(f){
    f.querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        f.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});
        b.classList.add("on");
        var cat = b.dataset.cat;
        document.querySelectorAll(".blog-grid .post").forEach(function(p){
          p.style.display = (cat==="all" || p.dataset.cat===cat) ? "" : "none";
        });
      });
    });
  });

  /* ---- Newsletter / donar (demo) ---- */
  document.querySelectorAll("form[data-demo]").forEach(function(f){
    f.addEventListener("submit", function(e){ e.preventDefault(); f.reset();
      var n=f.querySelector("[data-msg]"); if(n){ n.hidden=false; setTimeout(function(){n.hidden=true;},3500);} });
  });
  document.querySelectorAll("[data-donate-demo]").forEach(function(b){
    b.addEventListener("click", function(e){ e.preventDefault(); alert("Demo: aquí se integraría la pasarela de pago (Stripe / PayPal)."); });
  });
})();
