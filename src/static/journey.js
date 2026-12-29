// The site's one script. Hand-written, no dependencies. Everything here
// is an enhancement: with JS off the site is complete and readable.
// All motion respects prefers-reduced-motion.
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // --- Reveal on scroll: photos in a post ---
  var reveals = document.querySelectorAll('.snap');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (records) {
      records.forEach(function (r) {
        if (r.isIntersecting) {
          r.target.classList.add('seen');
          io.unobserve(r.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach(function (s) { io.observe(s); });
  } else {
    reveals.forEach(function (s) { s.classList.add('seen'); });
  }

  // --- The launch path draws itself once, when it is properly in view.
  // Its own observer, with a real threshold, so it starts when the reader
  // has scrolled to it rather than the moment one pixel crosses the fold.
  // The .js class on <html> is what arms the hidden state in CSS; with
  // reduced motion the stylesheet keeps it fully drawn regardless.
  var launch = document.querySelector('.hero-launch');
  if (launch) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      launch.classList.add('seen');
    } else {
      var lio = new IntersectionObserver(function (records) {
        if (records.some(function (r) { return r.isIntersecting; })) {
          launch.classList.add('seen');
          lio.disconnect();
        }
      }, { threshold: 0.4 });
      lio.observe(launch);
    }
  }

  // --- Deep links into a <details> bar (e.g. /lessons.html#lesson-x):
  // the browser scrolls to it either way; this just opens it too.
  function openTargetDetails() {
    if (!location.hash) return;
    var t = document.getElementById(location.hash.slice(1));
    if (t && t.tagName === 'DETAILS') t.open = true;
  }
  openTargetDetails();
  window.addEventListener('hashchange', openTargetDetails);

  // --- The pup: trots while you scroll the trail, rests when you stop
  var pup = document.querySelector('.pup');
  var onTrail = !!document.querySelector('.trail');
  if (pup && (onTrail || document.body.classList.contains('page-home'))) {
    pup.hidden = false;
    if (onTrail && !reduceMotion) {
      var lastY = window.scrollY;
      var restTimer = null;
      window.addEventListener('scroll', function () {
        var y = window.scrollY;
        if (y > lastY + 1) pup.classList.remove('facing-left');
        else if (y < lastY - 1) pup.classList.add('facing-left');
        lastY = y;
        pup.classList.add('trotting');
        clearTimeout(restTimer);
        restTimer = setTimeout(function () { pup.classList.remove('trotting'); }, 220);
      }, { passive: true });
    }
  }

  // --- The walk (home page): one dotted path through every stop's date
  // badge, drawn as far as the reader has scrolled, with the pup walking
  // it. Built here from the badges' measured positions, so the layout is
  // free to change in CSS and the path simply follows. It starts with
  // the launch path's own curve (the static drawing above the trail,
  // which this replaces while the script is running) so the line is one
  // unbroken route from the trailhead sign to the last stop.
  var walk = document.querySelector('.trail-walk');
  if (walk && pup && window.SVGPathElement && SVGPathElement.prototype.getPointAtLength) {
    (function () {
      var STEP = 6;          // px between samples along the path
      var EYE = 0.58;        // the pup stays this far down the window
      var PAW = '<ellipse cx="0" cy="2" rx="4.5" ry="3.6"/><circle cx="-4" cy="-3.5" r="1.8"/>' +
        '<circle cx="0" cy="-5" r="1.8"/><circle cx="4" cy="-3.5" r="1.8"/>';
      var stops = Array.prototype.slice.call(walk.querySelectorAll('.stop'));
      var launchSvg = document.querySelector('.launch-path');
      var launchLine = launchSvg && launchSvg.querySelector('.launch-line');

      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'walk-line');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML =
        '<defs><mask id="walk-reveal" maskUnits="userSpaceOnUse"><path class="walk-reveal-line"/></mask></defs>' +
        '<g mask="url(#walk-reveal)"><path class="walk-dots"/><g class="walk-paws"></g></g>';
      walk.insertBefore(svg, walk.firstChild);
      var mask = svg.querySelector('mask');
      var reveal = svg.querySelector('.walk-reveal-line');
      var dots = svg.querySelector('.walk-dots');
      var paws = svg.querySelector('.walk-paws');

      walk.appendChild(pup);
      pup.classList.add('pup--walking');
      document.documentElement.classList.add('js-walk');

      var total = 0, ys = [], marks = [], drawn = 0, lastX = null, facing = 1;

      // Everything is measured in the trail's own coordinate space: rects
      // come back in screen pixels, and k turns them into layout pixels,
      // which is what keeps this right when the page is zoomed on desktop.
      function layout() {
        var wr = walk.getBoundingClientRect();
        var W = walk.offsetWidth, H = walk.offsetHeight;
        if (!wr.width || !W) return;
        var k = W / wr.width;
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);

        var x = W * 0.1, y = 0, d = 'M' + x + ' ' + y;
        if (launchLine) {
          var lr = launchSvg.getBoundingClientRect();
          var s = lr.width * k / 700;
          var ox = (lr.left - wr.left) * k, oy = (lr.top - wr.top) * k, i = 0;
          d = launchLine.getAttribute('d').replace(/-?\d+(\.\d+)?/g, function (n) {
            var v = parseFloat(n);
            if (i++ % 2 === 0) { x = ox + v * s; return x.toFixed(1); }
            y = oy + v * s; return y.toFixed(1);
          });
        }
        var top = y - 400;
        var pts = stops.map(function (st) {
          var b = st.querySelector('.stop-badge').getBoundingClientRect();
          return [(b.left + b.width / 2 - wr.left) * k, (b.top + b.height / 2 - wr.top) * k];
        });
        pts.push([W / 2, H - 6]);
        // Between two stops the path drops straight out of one badge, crosses
        // the page in the gap between the rows, and drops into the next: a
        // tight S (0.86) keeps the crossing in that gap and off the cards.
        pts.forEach(function (p, n) {
          var m = (p[1] - y) * (n > 0 && n < stops.length ? 0.86 : 0.5);
          d += ' C ' + x.toFixed(1) + ' ' + (y + m).toFixed(1) + ', ' + p[0].toFixed(1) + ' ' +
            (p[1] - m).toFixed(1) + ', ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
          x = p[0]; y = p[1];
        });
        dots.setAttribute('d', d);
        reveal.setAttribute('d', d);
        total = dots.getTotalLength();
        reveal.style.strokeDasharray = total + ' ' + total;
        mask.setAttribute('x', -60);
        mask.setAttribute('y', top);
        mask.setAttribute('width', W + 120);
        mask.setAttribute('height', H - top + 120);

        // Height at each step along the path, forced to only ever go
        // down, so "which bit of path is level with the pup" has one answer.
        ys = [];
        for (var l = 0; l <= total; l += STEP) {
          var py = dots.getPointAtLength(l).y;
          ys.push(ys.length ? Math.max(ys[ys.length - 1], py) : py);
        }
        // A stop wakes when the pup draws level with the top of its row.
        marks = stops.map(function (st) {
          return lengthAt((st.getBoundingClientRect().top - wr.top) * k + 30);
        });

        var html = '';
        for (var a = 70; a < total - 30; a += 96) {
          var p1 = dots.getPointAtLength(a), p2 = dots.getPointAtLength(a + 2);
          var ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
          var off = (Math.round(a / 96) % 2 ? 9 : -9);
          html += '<g class="paw" transform="translate(' +
            (p1.x - Math.sin(ang) * off).toFixed(1) + ',' + (p1.y + Math.cos(ang) * off).toFixed(1) +
            ') rotate(' + (ang * 180 / Math.PI + 90).toFixed(0) + ')">' + PAW + '</g>';
        }
        paws.innerHTML = html;
        lastX = null;
        update();
      }

      function lengthAt(y) {
        var lo = 0, hi = ys.length - 1;
        if (!ys.length || y <= ys[0]) return 0;
        if (y >= ys[hi]) return total;
        while (lo < hi) {
          var mid = (lo + hi) >> 1;
          if (ys[mid] < y) lo = mid + 1; else hi = mid;
        }
        return lo * STEP;
      }

      function update() {
        if (!total) return;
        var wr = walk.getBoundingClientRect();
        var k = walk.offsetHeight / wr.height;
        var len = reduceMotion ? 0 : lengthAt((window.innerHeight * EYE - wr.top) * k);
        var p = dots.getPointAtLength(len);
        if (lastX !== null && Math.abs(p.x - lastX) > 0.4) facing = p.x > lastX ? 1 : -1;
        lastX = p.x;
        var pw = pup.offsetWidth, ph = pup.offsetHeight;
        // The launch path starts just off the column's edge; keep the pup on the page.
        pup.style.transform = 'translate(' + (Math.max(p.x, pw * 0.4) - pw / 2).toFixed(1) + 'px,' +
          (p.y - ph * 0.9).toFixed(1) + 'px) scaleX(' + facing + ')';
        // The line only ever grows: scroll back up and the pup walks back
        // over path that stays drawn.
        drawn = reduceMotion ? 1 : Math.max(drawn, len / total);
        reveal.style.strokeDashoffset = total * (1 - drawn);
        for (var i = 0; i < stops.length; i++) {
          if (drawn * total >= marks[i] - 8) stops[i].classList.add('arrived');
        }
      }

      var queued = false;
      function onScroll() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () { queued = false; update(); });
      }

      layout();
      window.addEventListener('load', layout);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
      if ('ResizeObserver' in window) new ResizeObserver(layout).observe(walk);
      else window.addEventListener('resize', layout);
      if (!reduceMotion) window.addEventListener('scroll', onScroll, { passive: true });
    })();
  }

  // --- Gentle hills parallax ---------------------------------------
  var back = document.querySelector('.hills-back');
  var front = document.querySelector('.hills-front');
  if (back && front && !reduceMotion) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        back.style.transform = 'translateY(' + Math.min(40, y * 0.03) + 'px)';
        front.style.transform = 'translateY(' + Math.min(24, y * 0.015) + 'px)';
        ticking = false;
      });
    }, { passive: true });
  }

  // --- Random day: roll an entry from the manifest, filter by month -
  var box = document.querySelector('[data-random]');
  if (box) {
    fetch('/static/entries.json')
      .then(function (res) { return res.json(); })
      .then(function (entries) {
        if (!entries.length) return; // nothing to roll yet; stay hidden
        // The same roll, one tap, on the trailhead sign: no month filter.
        var quick = document.querySelector('[data-random-quick]');
        if (quick) {
          quick.addEventListener('click', function () {
            window.location.href = '/journal/' + entries[Math.floor(Math.random() * entries.length)].slug + '/';
          });
          quick.hidden = false;
        }
        var select = box.querySelector('[data-random-month]');
        var months = [];
        entries.forEach(function (e) {
          var key = e.date.slice(0, 7);
          if (months.indexOf(key) === -1) months.push(key);
        });
        months.sort().reverse().forEach(function (key) {
          var opt = document.createElement('option');
          opt.value = key;
          opt.textContent = new Date(key + '-01T00:00:00Z').toLocaleDateString('en-GB', {
            month: 'long', year: 'numeric', timeZone: 'UTC'
          });
          select.appendChild(opt);
        });
        box.querySelector('[data-random-go]').addEventListener('click', function () {
          var pool = select.value
            ? entries.filter(function (e) { return e.date.slice(0, 7) === select.value; })
            : entries;
          if (!pool.length) return;
          var pick = pool[Math.floor(Math.random() * pool.length)];
          window.location.href = '/journal/' + pick.slug + '/';
        });
        box.hidden = false;
      })
      .catch(function () { /* manifest unavailable; button stays hidden */ });
  }

  // --- Photos: click or tap a snap to see it properly ----------------
  // Built here rather than in the template so it simply doesn't exist
  // without JS — where the photos are already perfectly readable inline.
  var photos = document.querySelectorAll('.snap img');
  if (photos.length) {
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button class="lightbox-close" type="button" aria-label="Close photo">×</button>' +
      '<img alt=""><p class="lightbox-caption"></p>';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lightbox-caption');
    var lbClose = lb.querySelector('.lightbox-close');
    var lastFocused = null;

    function openLightbox(img) {
      lastFocused = img;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      var fig = img.closest('figure');
      var cap = fig && fig.querySelector('figcaption');
      lbCap.textContent = cap ? cap.textContent : '';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    }

    function closeLightbox() {
      lb.hidden = true;
      lbImg.removeAttribute('src');
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }

    photos.forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'View photo larger' + (img.alt ? ': ' + img.alt : ''));
      img.addEventListener('click', function () { openLightbox(img); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(img);
        }
      });
    });

    lb.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lb.hidden) closeLightbox();
      // Keep focus inside the dialog while it's open.
      if (e.key === 'Tab' && !lb.hidden) {
        e.preventDefault();
        lbClose.focus();
      }
    });
  }
})();
