/* =============================================
   FACTURECHAIN v2 — script.js
   ============================================= */

/* ---- 1. NAVBAR au scroll ---- */
(function () {
  var navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
})();


/* ---- 2. ORBITE : ouvrir / fermer ---- */
(function () {
  var btnDiscover = document.getElementById('btnDiscover');
  var orbitOverlay = document.getElementById('orbitOverlay');
  var orbitClose = document.getElementById('orbitClose');
  var orbitRing = document.getElementById('orbitRing');

  btnDiscover.addEventListener('click', function () {
    orbitOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  orbitClose.addEventListener('click', function () {
    orbitOverlay.classList.remove('active');
    document.body.style.overflow = '';
    orbitRing.classList.remove('paused');
  });

  orbitOverlay.addEventListener('click', function (e) {
    if (e.target === orbitOverlay) {
      orbitOverlay.classList.remove('active');
      document.body.style.overflow = '';
      orbitRing.classList.remove('paused');
    }
  });
})();


/* ---- 3. PLANETES : ouvrir la modal de section ---- */
(function () {
  var planets = document.querySelectorAll('.orbit-planet');
  var orbitRing = document.getElementById('orbitRing');

  planets.forEach(function (planet) {
    planet.addEventListener('click', function () {
      var sectionId = planet.getAttribute('data-section');
      var modal = document.getElementById('modal-' + sectionId);
      if (modal) {
        orbitRing.classList.add('paused');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });

    planet.addEventListener('mouseenter', function () {
      orbitRing.classList.add('paused');
    });

    planet.addEventListener('mouseleave', function () {
      orbitRing.classList.remove('paused');
    });
  });
})();


/* ---- 4. FERMER les modals ---- */
(function () {
  var closeButtons = document.querySelectorAll('.modal-close');
  var orbitRing = document.getElementById('orbitRing');

  closeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sectionId = btn.getAttribute('data-close');
      var modal = document.getElementById('modal-' + sectionId);
      if (modal) {
        modal.classList.remove('active');
        orbitRing.classList.remove('paused');
      }
    });
  });

  var modals = document.querySelectorAll('.section-modal');
  modals.forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        modal.classList.remove('active');
        orbitRing.classList.remove('paused');
      }
    });
  });
})();


/* ---- 5. CARROUSEL D'EXEMPLES ---- */
(function () {
  var tracks = {
    'contexte':        { current: 0 },
    'fonctionnalites': { current: 0 },
    'comment':         { current: 0 },
    'temoignages':     { current: 0 }
  };

  function getCards (trackId) {
    return document.querySelectorAll('#track-' + trackId + ' .example-card');
  }

  function buildDots (trackId) {
    var dotsRow = document.getElementById('dots-' + trackId);
    if (!dotsRow) return;
    var cards = getCards(trackId);
    dotsRow.innerHTML = '';
    cards.forEach(function (_, i) {
      var dot = document.createElement('div');
      dot.className = 'dot-indicator' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', function () { goTo(trackId, i, 1); });
      dotsRow.appendChild(dot);
    });
  }

  function updateDots (trackId, index) {
    var dots = document.querySelectorAll('#dots-' + trackId + ' .dot-indicator');
    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === index);
    });
  }

  function goTo (trackId, index, dir) {
    var cards = getCards(trackId);
    var current = tracks[trackId].current;

    if (index === current) return;
    if (index < 0) index = cards.length - 1;
    if (index >= cards.length) index = 0;

    cards[current].classList.remove('active', 'slide-left');
    cards[index].classList.add('active');

    if (dir < 0) {
      cards[index].classList.add('slide-left');
    } else {
      cards[index].classList.remove('slide-left');
    }

    tracks[trackId].current = index;
    updateDots(trackId, index);
  }

  Object.keys(tracks).forEach(function (trackId) {
    buildDots(trackId);
  });

  var arrowBtns = document.querySelectorAll('.arrow-btn');
  arrowBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var trackId = btn.getAttribute('data-target');
      var dir = parseInt(btn.getAttribute('data-dir'), 10);
      var current = tracks[trackId].current;
      goTo(trackId, current + dir, dir);
    });
  });

  document.addEventListener('keydown', function (e) {
    var openModal = document.querySelector('.section-modal.active');
    if (!openModal) return;

    var trackId = openModal.id.replace('modal-', '');
    if (!tracks[trackId]) return;

    if (e.key === 'ArrowRight') goTo(trackId, tracks[trackId].current + 1, 1);
    if (e.key === 'ArrowLeft')  goTo(trackId, tracks[trackId].current - 1, -1);
    if (e.key === 'Escape') {
      openModal.classList.remove('active');
      document.getElementById('orbitRing').classList.remove('paused');
    }
  });
})();


/* ---- 6. ANIMATIONS AU SCROLL ---- */
(function () {
  var elements = document.querySelectorAll('.animate-on-scroll');
  if (!elements.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var siblings = entry.target.parentElement.querySelectorAll('.animate-on-scroll');
        var delay = 0;
        siblings.forEach(function (sib, i) {
          if (sib === entry.target) delay = i * 80;
        });
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(function (el) { observer.observe(el); });
})();


/* ---- 7. TYPEWRITER sur les hashes blockchain ---- */
(function () {
  var hashes = document.querySelectorAll('.block-hash:not(.pending-hash)');

  function typewriter (el, text, speed) {
    var original = text;
    el.textContent = '';
    var i = 0;
    var interval = setInterval(function () {
      el.textContent += original[i];
      i++;
      if (i >= original.length) clearInterval(interval);
    }, speed);
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var text = entry.target.textContent;
        typewriter(entry.target, text, 28);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  hashes.forEach(function (el) { observer.observe(el); });
})();
