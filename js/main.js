// Padel4Everyone — shared site behaviour
// Mobile navigation toggle. Everything else (FAQ/news accordions) is native
// <details>/<summary>, so it works even if this file fails to load.

document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close the menu after choosing a link (mobile)
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Hero video: small file on phones, pause + sound controls, and no autoplay
  // for visitors who've asked their device to reduce motion.
  var video = document.getElementById('hero-video');
  if (video) {
    var narrow = window.matchMedia && window.matchMedia('(max-width: 700px)').matches;
    if (narrow) {
      var src = video.querySelector('source');
      if (src) { src.src = 'assets/video/banner-mobile.mp4'; video.load(); }
    }
    var playBtn = document.getElementById('video-toggle');
    var soundBtn = document.getElementById('video-sound');
    var setPlayUi = function () {
      var paused = video.paused;
      playBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      playBtn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
      playBtn.querySelector('.vctl-text').textContent = paused ? 'Play' : 'Pause';
    };
    var setSoundUi = function () {
      var on = !video.muted;
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      soundBtn.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
      soundBtn.querySelector('.vctl-text').textContent = on ? 'Sound on' : 'Sound off';
    };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.removeAttribute('autoplay');
      video.pause();
    }
    playBtn.addEventListener('click', function () {
      if (video.paused) { video.play(); } else { video.pause(); }
    });
    soundBtn.addEventListener('click', function () {
      video.muted = !video.muted;
      if (!video.muted && video.paused) { video.play(); }
      setSoundUi();
    });
    video.addEventListener('play', setPlayUi);
    video.addEventListener('pause', setPlayUi);
    setPlayUi();
    setSoundUi();
  }

  // Contact form: no backend needed. Both buttons take whatever the visitor
  // typed and hand it to their own email or WhatsApp app — nothing is sent
  // from this page or stored anywhere. Set WHATSAPP_NUMBER below once you
  // have a business WhatsApp number.
  var WHATSAPP_NUMBER = ''; // e.g. '447123456789' — UK number, no + or spaces

  var CONTACT_EMAIL = 'bookings@padel4everyone.co.uk';
  var form = document.querySelector('#enquiry-form');

  if (form) {
    var note = form.querySelector('.form-note');
    var showNote = function (text) {
      if (!note) return;
      note.textContent = text;
      note.hidden = false;
    };
    var field = function (id) {
      var el = form.querySelector('#' + id);
      return el ? el.value.trim() : '';
    };
    var buildMessage = function () {
      var lines = [];
      var name = field('name'), company = field('company'), email = field('email'), phone = field('phone'), message = field('message');
      if (name) lines.push('Name: ' + name);
      if (company) lines.push('Company: ' + company);
      if (email) lines.push('Email: ' + email);
      if (phone) lines.push('Phone: ' + phone);
      lines.push('');
      lines.push(message);
      return lines.join('\n');
    };

    // Email — the form's default (submit) action, so pressing Enter works too.
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var mailto = 'mailto:' + CONTACT_EMAIL
        + '?subject=' + encodeURIComponent('Enquiry from padel4everyone.co.uk')
        + '&body=' + encodeURIComponent(buildMessage());
      window.location.href = mailto;
    });

    // WhatsApp — separate button, only active once a number is set above.
    var waBtn = document.querySelector('#whatsapp-btn');
    if (waBtn) {
      waBtn.addEventListener('click', function () {
        if (!field('name') || !field('message')) {
          showNote('Add your name and a quick message first.');
          return;
        }
        if (!WHATSAPP_NUMBER) {
          showNote('WhatsApp isn\u2019t connected yet — hit "Email us" instead, or email ' + CONTACT_EMAIL + ' directly.');
          return;
        }
        var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(buildMessage());
        window.open(url, '_blank', 'noopener');
      });
    }
  }
});


// Footer wordmark: scale the big club name so it always spans the page width
// exactly once, whichever font the browser ends up using.
(function () {
  function fit() {
    var box = document.querySelector('.footer-wordmark');
    if (!box) return;
    var text = box.querySelector('.wm');
    if (!text) return;
    box.style.fontSize = '100px';
    var avail = box.clientWidth - parseFloat(getComputedStyle(box).paddingLeft) - parseFloat(getComputedStyle(box).paddingRight);
    var w = text.getBoundingClientRect().width;
    if (w > 0) box.style.fontSize = Math.min(192, 100 * avail / w) + 'px';
  }
  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  document.addEventListener('DOMContentLoaded', fit);
})();
