/*
 * ClientoraHQ Studio video kit (4 Dec 2026). One file shared by every demo (copied into each demo folder).
 *
 * 1) Hero playlist: SITE.videos.heroPlaylist = [{ sd, hd }, ...] (2-4 silent clips). The page's own hero
 *    <video> (data-video="hero", or the first video inside .hero) plays the first clip as before; once it is
 *    playing, the kit stacks a second <video> on it and cross-fades to the next clip every few seconds,
 *    loading each clip only just before it is needed.
 * 2) Section videos: any <video data-vk data-sd="..." data-hd="..."> loads only when it comes near the
 *    screen and pauses when it leaves. Optional data-poster.
 *
 * Calm by default: nothing at all under prefers-reduced-motion or Save-Data; on a slow connection
 * (2g/3g) or a phone on cellular-like effectiveType the playlist uses at most two clips. SD files under
 * 768 px, HD above. A clip that fails is skipped; the poster photo always stays underneath.
 */
(function () {
  'use strict';
  var site = window.SITE || {};
  var conn = navigator.connection || {};
  var calm = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || !!conn.saveData;
  if (calm || !('IntersectionObserver' in window)) return;
  var small = window.innerWidth < 768;
  var slow = /(^|-)(2g|3g)$/.test(conn.effectiveType || '');
  var pick = function (c) { return (small ? (c.sd || c.hd) : (c.hd || c.sd)) || ''; };

  // ---- 2) section videos -------------------------------------------------------------------------
  function sectionVideos() {
    var vids = document.querySelectorAll('video[data-vk]');
    if (!vids.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (!v.getAttribute('src')) {
            var src = pick({ sd: v.dataset.sd, hd: v.dataset.hd });
            if (!src) { v.remove(); return; }
            if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster;
            v.muted = true; v.setAttribute('muted', ''); v.playsInline = true; v.loop = true;
            v.addEventListener('error', function () { v.classList.add('vk-failed'); v.style.opacity = '0'; });
            v.addEventListener('playing', function () { v.classList.add('vk-playing'); });
            v.src = src;
          }
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { rootMargin: '200px 0px' });
    vids.forEach(function (v) { io.observe(v); });
  }

  // ---- 1) hero playlist ----------------------------------------------------------------------------
  function heroPlaylist() {
    var list = ((site.videos && site.videos.heroPlaylist) || []).filter(function (c) { return c && (c.sd || c.hd); });
    if (list.length < 2) return;
    if (slow) list = list.slice(0, 2);
    var a = document.querySelector('video[data-video="hero"]') || document.querySelector('.hero video');
    if (!a) return;
    var HOLD = small ? 8000 : 7000;   // how long each clip shows
    var FADE = 1100;
    var idx = 0, b = null, timer = 0, visible = true, started = false;
    // The page's own pause button calls a.vkToggle() (when present) instead of pausing the original hero
    // video itself, because during the playlist another clip may be the one on screen. Returns true when
    // the hero is now paused.
    var userPaused = false;
    var frontOf = function () { return b && parseFloat(b.style.opacity || '0') > 0.5 ? b : a; };
    var playEl = function (el) { var p = el.play(); if (p && p.catch) p.catch(function () {}); };
    a.vkToggle = function () {
      if (!userPaused) {
        userPaused = true; clearTimeout(timer);
        a.pause(); if (b) b.pause();
      } else {
        userPaused = false;
        playEl(frontOf());
        clearTimeout(timer);
        if (started) timer = setTimeout(swap, HOLD);
      }
      return userPaused;
    };

    function makeB() {
      b = a.cloneNode(false);
      b.removeAttribute('data-video'); b.removeAttribute('src'); b.removeAttribute('id');
      b.setAttribute('aria-hidden', 'true'); b.tabIndex = -1;
      b.muted = true; b.setAttribute('muted', ''); b.playsInline = true; b.loop = true; b.autoplay = false;
      b.preload = 'auto';
      var cs = getComputedStyle(a);
      if (cs.position === 'static') { a.style.position = 'relative'; }
      b.style.position = cs.position === 'static' ? 'absolute' : cs.position;
      b.style.inset = '0'; b.style.width = '100%'; b.style.height = '100%';
      b.style.objectFit = cs.objectFit || 'cover';
      b.style.zIndex = cs.zIndex === 'auto' ? '' : cs.zIndex;
      b.style.opacity = '0';
      b.style.transition = 'opacity ' + FADE + 'ms ease';
      a.style.transition = 'opacity ' + FADE + 'ms ease';
      a.parentNode.insertBefore(b, a.nextSibling);
    }

    function swap() {
      if (userPaused) return;
      if (!visible) { timer = setTimeout(swap, 1500); return; }
      var next = (idx + 1) % list.length;
      var src = pick(list[next]);
      var front = parseFloat(b.style.opacity || '0') > 0.5 ? b : a;
      var back = front === a ? b : a;
      var done = false;
      var finish = function () { done = true; back.onplaying = null; back.onerror = null; clearTimeout(slowTimer); };
      var show = function () {
        if (done) return; finish();
        back.style.opacity = '1'; front.style.opacity = '0';
        setTimeout(function () { front.pause(); }, FADE + 50);
        idx = next;
        if (userPaused) back.pause();   // paused by the user while this clip was loading
        else timer = setTimeout(swap, HOLD);
      };
      var broken = function () {
        // The file is missing or cannot be played: drop it for good; the current clip stays on screen
        if (done) return; finish();
        back.removeAttribute('src'); try { back.load(); } catch (e) {}
        list.splice(next, 1);
        if (idx > next) idx--;
        if (idx >= list.length) idx = 0;
        if (list.length >= 2) timer = setTimeout(swap, 400);
      };
      var tooSlow = function () {
        // Still loading on a slow connection: keep the current clip and try the same one again later
        if (done) return; finish();
        back.pause();
        timer = setTimeout(swap, HOLD);
      };
      back.onplaying = show;
      back.onerror = broken;
      if (back.getAttribute('src') !== src) back.src = src;
      try { back.currentTime = 0; } catch (e) {}
      var p = back.play();
      if (p && p.catch) p.catch(function (err) { if (err && err.name === 'NotSupportedError') broken(); });
      var slowTimer = setTimeout(tooSlow, 20000);
    }

    function start() {
      if (started) return; started = true;
      makeB();
      clearTimeout(timer); timer = setTimeout(swap, HOLD);
    }

    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (userPaused) return;
      var front = frontOf();
      if (!visible) front.pause();
      else playEl(front);
    }).observe(a);

    if (!a.paused && a.readyState > 2) start();
    else a.addEventListener('playing', start, { once: true });
    // The page may replace the hero video's src while it starts: wait for it to really play
    setTimeout(function () { if (!started && !a.paused) start(); }, 6000);
  }

  function boot() { try { sectionVideos(); } catch (e) {} try { heroPlaylist(); } catch (e) {} }
  if (document.readyState === 'complete') boot(); else window.addEventListener('load', boot);
})();
