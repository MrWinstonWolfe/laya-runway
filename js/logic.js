// Outfit rules, judging and saving. No DOM here.
(function (root) {
  'use strict';
  var D = typeof module !== 'undefined' ? require('./data.js') : root.RS_DATA;

  var KEY = 'runway-stars-v1';
  var SLOTS = ['hair', 'top', 'bottom', 'dress', 'shoes', 'head', 'face', 'neck', 'hand', 'back', 'pet', 'ears', 'wrist'];

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function item(id) { return byId(D.ITEMS, id); }
  function theme(id) { return byId(D.THEMES, id); }

  function newOutfit() {
    var o = { skin: D.SKINS[1], eyes: D.EYES[0], mouth: 'smile' };
    SLOTS.forEach(function (s) { o[s] = null; });
    o.hair = { id: 'hair-long', color: '#5b3a24' };
    return o;
  }

  // Tap to put on, tap again to take off; passing a new colour recolours.
  function wear(o, id, color) {
    var it = item(id);
    var cur = o[it.slot];
    if (cur && cur.id === id) {
      if (color && color !== cur.color) cur.color = color;
      else if (it.slot !== 'hair') o[it.slot] = null;
      return o;
    }
    o[it.slot] = { id: id, color: color || it.color };
    if (it.slot === 'dress') { o.top = null; o.bottom = null; }
    if (it.slot === 'top' || it.slot === 'bottom') o.dress = null;
    return o;
  }

  function worn(o) {
    return SLOTS.filter(function (s) { return o[s]; }).map(function (s) {
      return { slot: s, item: item(o[s].id), color: o[s].color };
    }).filter(function (w) { return w.item; });
  }

  function stars(n) { return n >= 3 ? 5 : n >= 1 ? 4 : 3; }

  function judge(o, themeId) {
    var t = theme(themeId);
    var on = worn(o);
    var clothes = on.filter(function (w) { return w.slot !== 'hair'; });

    var matching = on.filter(function (w) {
      return w.item.tags.some(function (g) { return t.tags.indexOf(g) >= 0; });
    });
    var onColour = clothes.filter(function (w) { return t.colors.indexOf(w.color) >= 0; });

    var has = {};
    on.forEach(function (w) { has[w.slot] = true; });
    var parts = [has.dress || (has.top && has.bottom), has.shoes, has.head || has.face || has.neck || has.hand || has.back || has.pet || has.ears || has.wrist];
    var complete = parts.filter(Boolean).length;

    var themeStars = stars(matching.length);
    var colourStars = stars(onColour.length);
    var detailStars = 2 + Math.max(1, complete);

    var missing = !parts[0] ? 'an outfit to wear' : !parts[1] ? 'some shoes' : 'an extra, like a hat or a teddy';
    var judges = [
      { name: 'Pip', face: '🦊', job: 'Theme', stars: themeStars, comment:
        themeStars === 5 ? 'That is SO ' + t.name + '!' :
        themeStars === 4 ? 'Lovely! I spotted your ' + matching[0].item.name.toLowerCase() + '.' :
        'Cute look! Next time try something for ' + t.name + '.' },
      { name: 'Luma', face: '🦄', job: 'Colour', stars: colourStars, comment:
        colourStars === 5 ? 'Your colours are perfect!' :
        colourStars === 4 ? 'Nice colour choice!' :
        'Fun! Tip: ' + t.hint.toLowerCase() + '.' },
      { name: 'Bo', face: '🐼', job: 'Style', stars: detailStars, comment:
        detailStars === 5 ? 'Head to toe fabulous!' :
        'Looking good! Maybe add ' + missing + '.' }
    ];
    return { judges: judges, total: themeStars + colourStars + detailStars };
  }

  function unlocked(total) {
    return D.ITEMS.filter(function (i) { return i.unlock <= total; });
  }

  function loadSave(storage) {
    var s = { stars: 0, album: [], muted: false };
    try {
      var raw = JSON.parse(storage.getItem(KEY));
      if (raw && typeof raw.stars === 'number' && raw.stars >= 0) s.stars = raw.stars;
      if (raw && Array.isArray(raw.album)) s.album = raw.album.filter(Boolean).slice(0, 24);
      if (raw) s.muted = !!raw.muted;
    } catch (e) { /* blocked or corrupt storage: start fresh */ }
    return s;
  }
  function writeSave(storage, s) {
    try { storage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* still playable without saving */ }
  }
  function addToAlbum(s, entry) {
    s.album.unshift(entry);
    s.album.length = Math.min(s.album.length, 24);
  }

  function secondsLeft(deadline, now) { return Math.max(0, Math.ceil((deadline - now) / 1000)); }

  function cleanName(name, index) {
    var n = String(name || '').trim().slice(0, 12);
    return n || 'Player ' + (index + 1);
  }

  function ranking(players) {
    var sorted = players.slice().sort(function (a, b) { return b.score - a.score; });
    var place = 0;
    return sorted.map(function (p, i) {
      if (i === 0 || p.score !== sorted[i - 1].score) place = i + 1;
      return { name: p.name, score: p.score, outfit: p.outfit, stage: p.stage, place: place };
    });
  }

  var api = {
    SLOTS: SLOTS, item: item, theme: theme, newOutfit: newOutfit, wear: wear, judge: judge,
    unlocked: unlocked, loadSave: loadSave, writeSave: writeSave, addToAlbum: addToAlbum,
    secondsLeft: secondsLeft, cleanName: cleanName, ranking: ranking
  };
  if (typeof module !== 'undefined') module.exports = api; else root.RS_LOGIC = api;
})(this);
