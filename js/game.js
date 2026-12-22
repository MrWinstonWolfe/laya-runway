// Screens and flow.
(function () {
  'use strict';
  var D = window.RS_DATA, L = window.RS_LOGIC, A = window.RS_ART, S = window.RS_AUDIO, SC = window.RS_SCENE;

  var app = document.getElementById('app');
  var store = null;
  try { store = window.localStorage; } catch (e) { /* storage blocked */ }
  var save = L.loadSave(store);
  S.setMuted(save.muted);

  var minutes = 3;         // 0 means no timer
  var round = null;        // the game in progress
  var familyNames = ['', ''];
  var timer = null;
  var screenAt = 0;        // when the current screen appeared

  function el(tag, cls, content) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (content !== undefined) n.textContent = content;
    return n;
  }
  function art(cls, svg) {
    var n = el('div', cls);
    n.innerHTML = svg; // only ever our own artwork
    return n;
  }
  function add(parent) {
    for (var i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]);
    return parent;
  }
  function button(cls, label, onTap) {
    var b = el('button', cls, label);
    b.type = 'button';
    b.addEventListener('click', function () {
      // Ignore the second half of a double tap that lands on the next screen.
      if (Date.now() - screenAt < 350) return;
      S.tap();
      onTap(b);
    });
    return b;
  }
  function screen(name) {
    clearInterval(timer);
    S.stop();
    screenAt = Date.now();
    app.innerHTML = '';
    var s = el('main', 'screen ' + name);
    app.appendChild(s);
    return s;
  }
  function quitButton() {
    var armed = false;
    return button('small quit', '🏠', function (b) {
      if (armed) return home();
      armed = true;
      b.textContent = 'Tap again to quit';
      setTimeout(function () { armed = false; b.textContent = '🏠'; }, 2500);
    });
  }
  function player() { return round.players[round.turn]; }
  function family() { return round.mode === 'family'; }

  // ---------- home ----------
  function home() {
    round = null;
    var s = screen('home');
    var demo = L.newOutfit();
    L.wear(demo, 'dress-party'); L.wear(demo, 'shoe-flats'); L.wear(demo, 'head-crown');
    var demo2 = L.newOutfit();
    demo2.skin = D.SKINS[4]; demo2.hair = { id: 'hair-buns', color: '#2b2b35' }; demo2.mouth = 'grin';
    L.wear(demo2, 'top-star'); L.wear(demo2, 'bot-tutu'); L.wear(demo2, 'shoe-boots', '#8b5cf6');

    var mid = el('div', 'menu');
    add(mid,
      el('h1', '', 'Laya Runway'),
      el('p', 'starcount', '⭐ ' + save.stars + ' stars'),
      button('big', '✨ Play', function () { start('solo', ['You']); }),
      button('big alt', '👨‍👩‍👧 Family Show', familySetup),
      button('big alt', '📸 My Album', album));

    var opts = el('div', 'row');
    var time = button('small', '', function () {
      minutes = minutes === 3 ? 5 : minutes === 5 ? 0 : 3;
      showTime();
    });
    function showTime() { time.textContent = minutes ? '⏱ ' + minutes + ' minutes' : '⏱ No timer'; }
    showTime();
    var sound = button('small', save.muted ? '🔇 Sound off' : '🔊 Sound on', function (b) {
      save.muted = !save.muted;
      S.setMuted(save.muted);
      L.writeSave(store, save);
      b.textContent = save.muted ? '🔇 Sound off' : '🔊 Sound on';
    });
    add(opts, time, sound);
    mid.appendChild(opts);

    add(s, art('doll side', A.renderDoll(demo, 'wave')), mid, art('doll side', A.renderDoll(demo2, 'diva')));
  }

  // ---------- family setup ----------
  function familySetup() {
    var s = screen('panel-screen');
    var card = el('div', 'card');
    add(card, el('h2', '', 'Who is playing?'), el('p', '', 'Everyone takes a turn, then you give each other stars.'));
    familyNames.forEach(function (name, i) {
      var input = el('input');
      input.value = name;
      input.maxLength = 12;
      input.placeholder = 'Player ' + (i + 1);
      input.setAttribute('aria-label', 'Name of player ' + (i + 1));
      input.addEventListener('input', function () { familyNames[i] = input.value; });
      card.appendChild(input);
    });
    var row = el('div', 'row');
    if (familyNames.length < 4) add(row, button('small', '➕ Player', function () { familyNames.push(''); familySetup(); }));
    if (familyNames.length > 2) add(row, button('small', '➖ Player', function () { familyNames.pop(); familySetup(); }));
    add(card, row, button('big', 'Start the show', function () { start('family', familyNames.map(L.cleanName)); }),
      button('small', 'Back', home));
    s.appendChild(card);
  }

  // ---------- round ----------
  function start(mode, names) {
    var last = round && round.theme;
    var choices = D.THEMES.filter(function (t) { return !last || t.id !== last.id; });
    round = {
      mode: mode, turn: 0,
      theme: choices[Math.floor(Math.random() * choices.length)],
      players: names.map(function (n) { return { name: n, outfit: L.newOutfit(), pose: 'stand', score: 0 }; })
    };
    round.players.forEach(function (p) { p.stage = SC.stageFor(round.theme.id); });
    themeCard();
  }

  function themeCard() {
    var s = screen('panel-screen');
    var card = el('div', 'card themecard');
    add(card,
      family() ? el('h3', '', player().name + ', your turn! No peeking, everyone else.') : el('h3', '', 'Today\'s theme is'),
      el('div', 'bigicon', round.theme.icon),
      el('h2', '', round.theme.name),
      el('p', '', round.theme.hint),
      button('big', 'Get dressed!', dressing),
      quitButton());
    s.appendChild(card);
    S.theme();
  }

  function dressing() {
    var s = screen('dressing');
    var p = player(), o = p.outfit;
    var tab = 'dress';
    var lastSlot = null;
    // One clock per player per round, so going back to change does not reset it.
    if (minutes && !p.deadline) p.deadline = Date.now() + minutes * 60000;
    var deadline = minutes ? p.deadline : 0;

    var stage = el('section', 'stage');
    var top = el('div', 'topbar');
    var clock = el('div', 'clock', minutes ? '' : '∞');
    var done = button('ready', 'I\'m ready! ▶', runway);
    add(top, quitButton(), el('div', 'themetag', round.theme.icon + ' ' + round.theme.name), clock);
    var doll = el('div', 'doll');
    add(stage, top, doll, done);

    var wardrobe = el('section', 'wardrobe');
    var tabs = el('nav', 'tabs');
    var colours = el('div', 'colours');
    var grid = el('div', 'grid');
    add(wardrobe, tabs, colours, grid);
    add(s, stage, wardrobe);

    function drawDoll() { doll.innerHTML = A.renderDoll(o, 'stand'); }

    function swatches(list, current, pick, label) {
      var row = el('div', 'swatchrow');
      if (label) row.appendChild(el('span', 'label', label));
      list.forEach(function (c) {
        var b = button('swatch' + (c === current ? ' on' : ''), '', function () { pick(c); refresh(); });
        b.style.background = c;
        b.setAttribute('aria-label', 'Colour ' + c);
        row.appendChild(b);
      });
      return row;
    }

    function refresh() {
      var keep = grid.scrollTop;
      drawDoll();
      tabs.innerHTML = '';
      D.CATS.forEach(function (c) {
        var b = button('tab' + (c.id === tab ? ' on' : ''), '', function () { tab = c.id; grid.scrollTop = 0; refresh(); grid.scrollTop = 0; });
        add(b, el('span', 'icon', c.icon), el('span', '', c.name));
        tabs.appendChild(b);
      });

      colours.innerHTML = '';
      grid.innerHTML = '';
      if (tab === 'body') {
        add(colours, swatches(D.SKINS, o.skin, function (c) { o.skin = c; }, 'Skin'),
          swatches(D.EYES, o.eyes, function (c) { o.eyes = c; }, 'Eyes'));
        [['smile', '🙂 Smile'], ['grin', '😁 Grin'], ['oh', '😮 Wow']].forEach(function (m) {
          grid.appendChild(button('item word' + (o.mouth === m[0] ? ' on' : ''), m[1], function () { o.mouth = m[0]; refresh(); }));
        });
        return;
      }

      // Extras and jewels cover several places, so colour the last one tapped.
      var slot = tab;
      if (tab === 'acc' || tab === 'jewel') {
        var here = D.ITEMS.filter(function (i) { return i.cat === tab && o[i.slot] && o[i.slot].id === i.id; });
        var latest = here.filter(function (i) { return i.slot === lastSlot; })[0] || here[0];
        slot = latest ? latest.slot : null;
      }
      var cur = o[slot];
      if (cur) {
        colours.appendChild(swatches(slot === 'hair' && !L.item(cur.id).cloth ? D.HAIR_COLORS : D.COLORS, cur.color, function (c) { cur.color = c; }));
      } else {
        colours.appendChild(el('span', 'label', 'Tap something to wear it. Tap again to take it off.'));
      }

      D.ITEMS.filter(function (i) { return i.cat === tab; }).forEach(function (i) {
        var locked = i.unlock > save.stars;
        var worn = o[i.slot] && o[i.slot].id === i.id;
        var b = button('item' + (worn ? ' on' : '') + (locked ? ' locked' : ''), '', function () {
          if (locked) return;
          L.wear(o, i.id);
          lastSlot = i.slot;
          if (o[i.slot]) { if (i.cat === 'pet') S.pet(i.id); else S.wear(i.cat); }
          refresh();
        });
        add(b, art('thumb', A.renderThumb(i.id, worn ? o[i.slot].color : i.color)),
          el('span', 'name', locked ? '🔒 ⭐' + i.unlock : i.name));
        grid.appendChild(b);
      });
      grid.scrollTop = keep;
    }
    refresh();

    if (deadline) {
      var lastSecond = -1;
      var tick = function () {
        var left = L.secondsLeft(deadline, Date.now());
        if (left === lastSecond) return;
        lastSecond = left;
        clock.textContent = Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2);
        clock.classList.toggle('hurry', left <= 20);
        if (left <= 5 && left > 0) S.tick();
        if (left === 0) runway();
      };
      tick();
      timer = setInterval(tick, 250);
    }
  }

  // ---------- runway ----------
  // Light effects are little animated elements; positions are spread the same way each time.
  var FX = {
    spots: [2, ''], disco: [7, ''], twinkle: [36, ''], confetti: [44, ''], fireworks: [6, ''],
    hearts: [16, '💖'], bubbles: [18, ''], snow: [40, '❄']
  };
  function lights(id) {
    var layer = el('div', 'fx fx-' + id);
    var colours = ['#ff5fa2', '#ffd23f', '#52c46b', '#3d8bfd', '#8b5cf6', '#2fc4c9'];
    for (var i = 0; i < FX[id][0]; i++) {
      var bit = el('i', '', FX[id][1]);
      bit.style.left = (i * 37 + 7) % 97 + '%';
      bit.style.top = (i * 53 + 11) % 71 + '%';
      bit.style.animationDelay = -((i * 0.43) % 4) + 's';
      bit.style.color = colours[i % colours.length];
      layer.appendChild(bit);
    }
    return layer;
  }
  function backdrop(stageChoice) { return art('backdrop', SC.renderBackdrop(stageChoice.scene)); }

  // A still picture of a look in front of its backdrop.
  function photo(outfit, pose, stageChoice) {
    var n = el('div', 'picture');
    add(n, backdrop(SC.cleanStage(stageChoice)), art('doll', A.renderDoll(outfit, pose)));
    return n;
  }

  function walkway(p, pose) {
    var stage = el('div', 'catwalk');
    var model = art('model', A.renderDoll(p.outfit, pose));
    function dress() {
      var c = p.stage;
      stage.innerHTML = '';
      stage.appendChild(backdrop(c));
      if (c.scene === 'theatre') add(stage, el('div', 'curtain left'), el('div', 'curtain right'));
      // Beams shine from behind the model so they never hide the face.
      var fx = lights(c.lights);
      var behind = c.lights === 'spots' || c.lights === 'disco';
      add(stage, el('div', 'floor floor-' + c.floor), behind ? fx : model, behind ? model : fx);
    }
    dress();
    return { stage: stage, model: model, dress: dress };
  }

  function runway() {
    var s = screen('runway');
    var p = player();
    var w = walkway(p, p.pose);
    var tabs = el('div', 'row pickers');
    var choices = el('div', 'choices');
    var groups = [
      { id: 'pose', name: '💃 Pose', list: A.POSES.concat([{ id: 'twirl', name: 'Twirl', icon: '🌀' }]) },
      { id: 'scene', name: '🏞️ Scene', list: SC.SCENES },
      { id: 'floor', name: '👠 Runway', list: SC.FLOORS },
      { id: 'lights', name: '✨ Lights', list: SC.LIGHTS },
      { id: 'music', name: '🎵 Music', list: SC.TRACKS }
    ];
    var open = 'pose';

    function pick(group, id) {
      if (group === 'pose' && id === 'twirl') {
        w.model.classList.remove('walk', 'twirl');
        void w.model.offsetWidth; // restart the animation
        w.model.classList.add('twirl');
        return;
      }
      if (group === 'pose') {
        p.pose = id;
        w.model.innerHTML = A.renderDoll(p.outfit, id);
      } else {
        p.stage[group] = id;
        if (group === 'music') S.music(id);
        else { w.model.classList.remove('walk', 'twirl'); w.dress(); }
      }
      showChoices();
    }
    function showChoices() {
      var keep = choices.scrollLeft;
      tabs.innerHTML = '';
      choices.innerHTML = '';
      groups.forEach(function (g) {
        tabs.appendChild(button('pick' + (g.id === open ? ' on' : ''), g.name, function () { open = g.id; showChoices(); choices.scrollLeft = 0; }));
        if (g.id !== open) return;
        var current = g.id === 'pose' ? p.pose : p.stage[g.id];
        g.list.forEach(function (o) {
          choices.appendChild(button('small' + (o.id === current ? ' on' : ''), o.icon + ' ' + o.name, function () { pick(g.id, o.id); }));
        });
      });
      choices.scrollLeft = keep;
    }
    showChoices();
    var next = family() ? (round.turn + 1 < round.players.length ? 'Next player ▶' : 'Time to vote ▶') : 'See the judges ▶';
    add(s, el('h2', '', (family() ? p.name + ' · ' : '') + round.theme.icon + ' ' + round.theme.name), w.stage, tabs, choices,
      add(el('div', 'row'), p.deadline && !L.secondsLeft(p.deadline, Date.now()) ? null : button('small', '◀ Change outfit', dressing), button('big', next, function () {
        if (!family()) return results();
        round.turn++;
        if (round.turn < round.players.length) return themeCard();
        round.turn = 0;
        vote(0);
      })));
    w.model.classList.add('walk');
    S.music(p.stage.music);
  }

  // ---------- solo results ----------
  function results() {
    var p = player();
    var r = L.judge(p.outfit, round.theme.id);
    var before = L.unlocked(save.stars).length;
    save.stars += r.total;
    L.writeSave(store, save);
    var fresh = L.unlocked(save.stars).slice();
    var newItems = fresh.length > before ? fresh.filter(function (i) { return i.unlock > save.stars - r.total; }) : [];

    var s = screen('results');
    var list = el('div', 'judges');
    r.judges.forEach(function (j, n) {
      var c = el('div', 'judge');
      c.style.animationDelay = (n * 0.6) + 's';
      add(c, el('div', 'face', j.face), el('strong', '', j.name + ' · ' + j.job),
        el('div', 'stars', new Array(j.stars + 1).join('★') + new Array(6 - j.stars).join('☆')), el('p', '', j.comment));
      list.appendChild(c);
    });

    var side = el('div', 'summary');
    add(side, el('h2', '', r.total + ' out of 15 stars!'));
    if (newItems.length) {
      var box = el('div', 'newitems');
      box.appendChild(el('strong', '', '🎁 New in your wardrobe!'));
      newItems.forEach(function (i) { box.appendChild(art('thumb', A.renderThumb(i.id))); });
      side.appendChild(box);
    }
    var keep = button('small', '📸 Save to album', function (b) {
      L.addToAlbum(save, { theme: round.theme.id, stars: r.total, pose: p.pose, outfit: p.outfit, stage: p.stage });
      L.writeSave(store, save);
      S.camera();
      b.textContent = '✔ Saved';
      b.disabled = true;
    });
    add(side, add(el('div', 'row'), keep, button('small', '🏠 Home', home), button('big', 'Next theme ▶', function () { start('solo', ['You']); })));

    add(s, photo(p.outfit, p.pose, p.stage), add(el('div', 'column'), list, side));
    S.stars();
    S.cheer();
  }

  // ---------- family voting ----------
  function vote(contestant) {
    var c = round.players[contestant];
    var voters = round.players.filter(function (p) { return p !== c; });
    var v = 0;
    var s = screen('runway');
    var w = walkway(c, c.pose);
    var ask = el('h3', 'ask');
    var row = el('div', 'row voting');
    function prompt() { ask.textContent = voters[v].name + ', how many stars for ' + c.name + '?'; }
    [1, 2, 3, 4, 5].forEach(function (n) {
      var lastTap = 0;
      row.appendChild(button('vote', n + ' ★', function () {
        if (v >= voters.length || Date.now() - lastTap < 600) return;
        lastTap = Date.now();
        c.score += n;
        v++;
        if (v < voters.length) {
          // Block every vote button briefly so a double tap cannot vote for the next person.
          screenAt = Date.now() + 250;
          return prompt();
        }
        if (contestant + 1 < round.players.length) return vote(contestant + 1);
        podium();
      }));
    });
    add(s, el('h2', '', c.name + '\'s look · ' + round.theme.icon + ' ' + round.theme.name), w.stage, ask, row);
    prompt();
    w.model.classList.add('walk');
    S.music(c.stage.music);
  }

  function podium() {
    var names = round.players.map(function (p) { return p.name; });
    var ranked = L.ranking(round.players);
    var s = screen('podium');
    var row = el('div', 'stands');
    ranked.forEach(function (p) {
      var c = el('div', 'stand place' + p.place);
      var medal = p.place === 1 ? '🏆 Winner' : p.place === 2 ? '🥈 So stylish' : p.place === 3 ? '🥉 Super look' : '🌟 Fabulous';
      add(c, photo(p.outfit, p.place === 1 ? 'tada' : 'stand', p.stage), el('strong', '', p.name),
        el('span', '', medal), el('span', '', p.score + ' stars'));
      row.appendChild(c);
    });
    add(s, el('h2', '', round.theme.icon + ' ' + round.theme.name + ' results'), row,
      add(el('div', 'row'), button('small', '🏠 Home', home), button('big', 'Another theme ▶', function () { start('family', names); })));
    S.stars();
    S.cheer();
  }

  // ---------- album ----------
  function album() {
    var s = screen('album');
    add(s, add(el('div', 'row'), button('small', '🏠 Home', home), el('h2', '', 'My Album')));
    var grid = el('div', 'photos');
    if (!save.album.length) grid.appendChild(el('p', 'empty', 'No photos yet. Play a round and tap "Save to album".'));
    save.album.forEach(function (entry, index) {
      var theme = L.theme(entry.theme);
      var card = el('div', 'photo');
      var picture;
      try { picture = photo(entry.outfit, entry.pose, entry.stage); }
      catch (e) { return; } // skip a damaged entry
      var armed = false;
      add(card, picture, el('span', '', (theme ? theme.icon + ' ' + theme.name : 'Look') + ' · ' + entry.stars + '★'),
        button('small', '🗑', function (b) {
          if (!armed) { armed = true; b.textContent = 'Delete?'; setTimeout(function () { armed = false; b.textContent = '🗑'; }, 2500); return; }
          save.album.splice(index, 1);
          L.writeSave(store, save);
          album();
        }));
      grid.appendChild(card);
    });
    s.appendChild(grid);
  }

  home();
})();
