/* Finals colour owner: the mood (Pomodoro timer box) and the theme accent drive the same colours.
   Last change wins: a mood change repaints the accent from the mood, an accent change repaints the
   mood colours from the accent. The winner is saved, so a reload keeps it.
   Settings → Accent Color → Lock accent: keep the accent through emoji / automatic colour changes. */
(function (global) {
  'use strict';
  var root = document.documentElement, KEY = 'finals_color_owner', busy = false, last = '', ready = false, mo = null;
  var MOOD_VARS = ['--cyan', '--cyan-bright', '--teal', '--gold', '--accent', '--border', '--mood-glow', '--bg-glow', '--bg', '--bg2'];
  function accentLocked() { try { return localStorage.getItem('finals_accent_lock') === '1'; } catch (e) { return false; } }
  /* a fresh visit starts with the default accent (Sky); the mood only takes the colour over once an emoji is chosen */
  function owner() { try { return localStorage.getItem(KEY) || 'accent'; } catch (e) { return 'accent'; } }
  function setOwner(o) { try { localStorage.setItem(KEY, o); } catch (e) {} root.setAttribute('data-color-owner', o); }
  function cs(v) { return getComputedStyle(root).getPropertyValue(v).trim(); }
  function hex(c) {
    var p = document.createElement('span'); p.style.color = c; document.body.appendChild(p);
    var m = getComputedStyle(p).color.match(/\d+(\.\d+)?/g) || [34, 211, 238]; p.remove();
    return '#' + m.slice(0, 3).map(function (n) { return ('0' + Math.round(+n).toString(16)).slice(-2); }).join('');
  }
  function strength() {
    var s = document.getElementById('accent-strength-slider');
    var v = s ? +s.value : NaN;
    if (!(v >= 0)) { try { var sv = localStorage.getItem('atc_accent_strength'); v = sv !== null && sv !== '' ? +sv : NaN; } catch (e) {} }
    return v >= 0 ? v : 20;
  }
  function repaintDeps() {
    try { if (global.StudyCursors && StudyCursors.onMoodChange) StudyCursors.onMoodChange(); } catch (e) {}
    try { if (typeof global.applyCursorSkin === 'function') global.applyCursorSkin(); } catch (e) {}
  }
  function clearMoodOverride() { MOOD_VARS.forEach(function (v) { root.style.removeProperty(v); }); }
  /* mood wins: accent palette follows the mood's main colour (skipped while accent is locked) */
  function fromMood() {
    if (accentLocked()) { fromAccent(); return; }
    busy = true;
    try {
      clearMoodOverride();
      var h = hex(cs('--cyan') || '#22d3ee');
      /* Keep mood accents vivid & faithful to the emoji's palette rather than letting a high
         preset strength (e.g. Maroon/Obsidian 90) wash --accent-0 out toward pale white. */
      var ms = Math.min(strength(), 18);
      if (typeof global.changeAccentColor === 'function') global.changeAccentColor(h, ms);
      var pk = document.getElementById('accent-color-picker'), hx = document.getElementById('accent-hex-input');
      if (pk) pk.value = h; if (hx) hx.value = h.toUpperCase();
      document.querySelectorAll('.preset-swatches .preset-swatch.active-preset').forEach(function (sw) {
        if ((sw.dataset.hex || '').toLowerCase() !== h.toLowerCase()) sw.classList.remove('active-preset');
      });
    } finally { last = cs('--accent-0'); if (mo) mo.takeRecords(); busy = false; }
    repaintDeps();
  }
  /* accent wins: mood colours follow the accent */
  function fromAccent() {
    busy = true;
    try {
      var a0 = cs('--accent-0'), rgb = cs('--accent-0-rgb') || '34, 211, 238';
      var a1 = cs('--accent-1') || a0, a2 = cs('--accent-2') || a0;
      var set = { '--cyan': a0, '--accent': a0, '--cyan-bright': a1, '--teal': a2, '--gold': a1,
        '--border': 'rgba(' + rgb + ',.4)', '--mood-glow': 'rgba(' + rgb + ',.26)', '--bg-glow': 'rgba(' + rgb + ',.07)',
        '--bg': '#05070c', '--bg2': '#080c14' };
      Object.keys(set).forEach(function (k) { root.style.setProperty(k, set[k]); });
    } finally { last = cs('--accent-0'); if (mo) mo.takeRecords(); busy = false; }
    repaintDeps();
  }
  function onMood() { if (accentLocked()) { setOwner('accent'); fromAccent(); return; } setOwner('mood'); fromMood(); }
  /* called by the page whenever the mood changes; manual emoji picks always override immediately,
     while start-up restores before ready keep the saved winner */
  function moodChanged(userPick) {
    if (userPick) { onMood(); return; }
    if (!ready) {
      if (accentLocked() || owner() === 'accent') fromAccent();
      else fromMood();
      return;
    }
    onMood();
  }
  /* Manual accent edits always apply; lock only blocks automatic mood→accent sync */
  function onAccent() { setOwner('accent'); fromAccent(); }
  function init() {
    setOwner(owner());
    if (accentLocked() || owner() === 'accent') fromAccent(); else fromMood();
    if (!mo) {
      mo = new MutationObserver(function () {
        if (busy) return;
        var a = cs('--accent-0'); if (a && a !== last) {
          last = a; onAccent();
        }
      });
      mo.observe(root, { attributes: true, attributeFilter: ['style'] });
    }
    /* Arm quickly after DOM ready instead of waiting on external CDN fonts/KaTeX window.load */
    setTimeout(function () { ready = true; }, 150);
  }
  global.FinalsColor = { moodChanged: moodChanged, onMood: onMood, onAccent: onAccent, owner: owner, accentLocked: accentLocked, init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
