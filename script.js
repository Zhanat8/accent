(function () {
  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  var els = document.querySelectorAll('.tile, .salon__list li, .letter, .arch, .sec__head, .hero__title, .map');
  els.forEach(function (e, i) {
    e.classList.add('rv');
    e.style.transitionDelay = (i % 3) * 80 + 'ms';
  });

  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
})();
