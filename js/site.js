  // Sustituye por tu número en formato internacional, sin + ni espacios (ej. 34600123456)
  var WA_NUMBER = "34641682371";
  function waUrl(msg){ return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg); }

  document.querySelectorAll(".wa-link").forEach(function(a){
    a.href = waUrl(a.dataset.msg || "Hola, soy colombiano en España y me gustaría que revisaran mi caso de extranjería.");
    a.target = "_blank"; a.rel = "noopener";
  });

  // Barra fija: aparece al salir del hero y se oculta en la sección de oferta
  var barra = document.getElementById("barra");
  var visibleHero = true, visibleOferta = false;
  function actualizarBarra(){
    var mostrar = !visibleHero && !visibleOferta;
    barra.classList.toggle("visible", mostrar);
    barra.classList.toggle("oculta", !mostrar);
  }
  if ("IntersectionObserver" in window) {
    var hero = document.getElementById("inicio");
    var oferta = document.getElementById("oferta");
    if (hero) new IntersectionObserver(function(e){ visibleHero = e[0].isIntersecting; actualizarBarra(); }).observe(hero);
    if (oferta) new IntersectionObserver(function(e){ visibleOferta = e[0].isIntersecting; actualizarBarra(); }).observe(oferta);
  }

  document.getElementById("leadForm") && document.getElementById("leadForm").addEventListener("submit", function(e){
    e.preventDefault();
    var f = e.target;
    var msg = "Hola, soy " + f.nombre.value.trim() + ". Necesito ayuda con: " + f.tramite.value + ".";
    window.open(waUrl(msg), "_blank", "noopener");
  });
