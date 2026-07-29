document.addEventListener('DOMContentLoaded', function () {
  // Smooth dismiss de alerts
  var alerts = document.querySelectorAll('.alert');
  alerts.forEach(function (a) {
    setTimeout(function () {
      a.style.opacity = '0';
      a.style.transform = 'translateY(-8px)';
      a.style.transition = 'all 0.4s ease';
      setTimeout(function () { a.style.display = 'none'; }, 400);
    }, 4000);
  });

  // Contador animado en KPIs
  var kpiValues = document.querySelectorAll('.kpi-value, .kpi-item-value');
  kpiValues.forEach(function (el) {
    var text = el.textContent.trim();
    var target = parseInt(text.replace(/[^0-9]/g, ''));
    if (isNaN(target) || target === 0) return;
    var suffix = text.replace(/[0-9]/g, '');
    var duration = 800;
    var start = performance.now();
    function update(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(eased * target);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });

  // Efecto ripple en botones
  var buttons = document.querySelectorAll('.btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var ripple = document.createElement('span');
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var x = e.clientX - rect.left - size / 2;
      var y = e.clientY - rect.top - size / 2;
      ripple.style.cssText = 'position:absolute;width:' + size + 'px;height:' + size + 'px;left:' + x + 'px;top:' + y + 'px;background:rgba(255,255,255,0.15);border-radius:50%;transform:scale(0);animation:ripple 0.5s ease-out;pointer-events:none;';
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 500);
    });
  });

  // Efecto hover en filas de tabla (touch feedback)
  var tableRows = document.querySelectorAll('.table tbody tr');
  tableRows.forEach(function (row) {
    row.addEventListener('touchstart', function () {
      this.style.background = 'rgba(255,255,255,0.06)';
    });
    row.addEventListener('touchend', function () {
      this.style.background = '';
    });
  });

  // Lazy load de contenido con fade
  var cards = document.querySelectorAll('.card');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    cards.forEach(function (card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      observer.observe(card);
    });
  }
});

// Keyframe para ripple (inyectado una sola vez)
(function () {
  if (!document.getElementById('ripple-style')) {
    var style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = '@keyframes ripple { to { transform: scale(2.5); opacity: 0; } }';
    document.head.appendChild(style);
  }
})();
