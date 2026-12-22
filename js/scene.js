// Backdrops, floors, lights and music choices. Backdrops are 900 x 500 SVG.
(function (root) {
  'use strict';

  function opt(id, name, icon) { return { id: id, name: name, icon: icon }; }
  var SCENES = [opt('theatre', 'Theatre', '🎭'), opt('beach', 'Beach', '🏖️'), opt('snow', 'Snow', '🏔️'),
    opt('space', 'Space', '🌌'), opt('castle', 'Castle', '🏰'), opt('sea', 'Under sea', '🐠'),
    opt('forest', 'Forest', '🌳'), opt('city', 'City', '🌃'), opt('candy', 'Candy land', '🍭'),
    opt('sky', 'Rainbow', '🌈'), opt('spooky', 'Spooky', '🎃'), opt('desert', 'Wild West', '🌵'),
    opt('lanterns', 'Lanterns', '🏮'), opt('blossom', 'Blossom', '🌸'), opt('carnival', 'Carnival', '🎡'), opt('savanna', 'Savanna', '🦁'),
    opt('camp', 'Campsite', '⛺'), opt('studio', 'Art room', '🎨')];
  var FLOORS = [opt('pink', 'Pink', '🌸'), opt('red', 'Red carpet', '🌹'), opt('rainbow', 'Rainbow', '🌈'),
    opt('disco', 'Disco tiles', '🕺'), opt('ice', 'Ice', '💎'), opt('wood', 'Wood', '🌲'), opt('gold', 'Gold', '🏆'),
    opt('galaxy', 'Starry', '🌌')];
  var LIGHTS = [opt('spots', 'Spotlights', '🔦'), opt('disco', 'Disco', '💿'), opt('twinkle', 'Fairy lights', '✨'),
    opt('confetti', 'Confetti', '🎉'), opt('fireworks', 'Fireworks', '🎆'), opt('hearts', 'Hearts', '💖'),
    opt('bubbles', 'Bubbles', '💧'), opt('snow', 'Snowfall', '❄️')];
  var TRACKS = [opt('pop', 'Pop', '🎤'), opt('disco', 'Disco', '🕺'), opt('royal', 'Royal', '🎻'),
    opt('rock', 'Rock', '🎸'), opt('chill', 'Chill', '😌'), opt('island', 'Island', '🌴'),
    opt('spooky', 'Spooky', '👻'), opt('dreamy', 'Dreamy', '🌙'), opt('samba', 'Samba', '💃'), opt('lullaby', 'Lullaby', '🌛'),
    opt('arcade', 'Arcade', '🎮'), opt('jazz', 'Jazz', '🎷'), opt('march', 'Marching', '🎺'), opt('fairytale', 'Fairytale', '🎀'), opt('none', 'No music', '🔇')];

  var BY_THEME = {
    birthday: ['candy', 'rainbow', 'confetti', 'pop'], mermaid: ['sea', 'ice', 'bubbles', 'dreamy'],
    snow: ['snow', 'ice', 'snow', 'chill'], beach: ['beach', 'wood', 'spots', 'island'],
    ball: ['castle', 'red', 'twinkle', 'royal'], rock: ['city', 'disco', 'fireworks', 'rock'],
    sports: ['sky', 'red', 'confetti', 'pop'], garden: ['forest', 'pink', 'hearts', 'island'],
    space: ['space', 'galaxy', 'twinkle', 'dreamy'], sleepover: ['city', 'pink', 'twinkle', 'chill'],
    rain: ['city', 'wood', 'bubbles', 'chill'], fairy: ['forest', 'rainbow', 'twinkle', 'dreamy'],
    superhero: ['city', 'gold', 'fireworks', 'rock'], spooky: ['spooky', 'wood', 'twinkle', 'spooky'],
    disco: ['theatre', 'disco', 'disco', 'disco'], candy: ['candy', 'rainbow', 'hearts', 'pop'],
    pirate: ['beach', 'wood', 'spots', 'spooky'], cowboy: ['desert', 'wood', 'spots', 'island'],
    ballet: ['theatre', 'pink', 'spots', 'royal'], world: ['carnival', 'rainbow', 'confetti', 'samba'],
    lunar: ['lanterns', 'red', 'fireworks', 'march'], diwali: ['lanterns', 'gold', 'twinkle', 'fairytale'],
    carnival: ['carnival', 'rainbow', 'confetti', 'samba'], blossom: ['blossom', 'wood', 'hearts', 'lullaby'],
    wedding: ['blossom', 'red', 'hearts', 'royal'], safari: ['savanna', 'wood', 'spots', 'march'],
    camping: ['camp', 'wood', 'twinkle', 'chill'], art: ['studio', 'rainbow', 'bubbles', 'jazz']
  };

  function has(list, id) { return list.some(function (x) { return x.id === id; }); }
  // Fill anything missing or unknown with the theatre stage.
  function cleanStage(s) {
    s = s || {};
    return {
      scene: has(SCENES, s.scene) ? s.scene : 'theatre', floor: has(FLOORS, s.floor) ? s.floor : 'pink',
      lights: has(LIGHTS, s.lights) ? s.lights : 'spots', music: has(TRACKS, s.music) ? s.music : 'pop'
    };
  }
  function stageFor(themeId) {
    var t = BY_THEME[themeId] || [];
    return cleanStage({ scene: t[0], floor: t[1], lights: t[2], music: t[3] });
  }

  // ---- drawing helpers ----
  function rect(x, y, w, h, f, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '" ' + (extra || '') + '/>'; }
  function circle(x, y, r, f, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (extra || '') + '/>'; }
  function path(d, f, extra) { return '<path d="' + d + '" fill="' + f + '" ' + (extra || '') + '/>'; }
  function line(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
  // Spread n things over an area, the same way every time.
  function scatter(n, w, h, draw) {
    var s = '';
    for (var i = 0; i < n; i++) s += draw((i * 137 + 29) % w, (i * 89 + 17) % h, i);
    return s;
  }
  function sky(top, bottom, id) {
    return '<defs><linearGradient id="bg-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + top +
      '"/><stop offset="1" stop-color="' + bottom + '"/></linearGradient></defs>' + rect(0, 0, 900, 500, 'url(#bg-' + id + ')');
  }
  function ground(color) { return path('M0 370 Q220 340 450 365 T900 360 V500 H0 Z', color); }
  function cloud(x, y, c) { return circle(x, y, 28, c) + circle(x + 30, y - 14, 34, c) + circle(x + 66, y, 27, c) + rect(x, y, 66, 27, c); }
  function tree(x, y, c) { return rect(x - 9, y, 18, 80, '#7a4f2e') + circle(x, y - 20, 48, c) + circle(x - 34, y + 8, 34, c) + circle(x + 34, y + 8, 34, c); }

  var DRAW = {
    theatre: function () { return sky('#2a1247', '#6b2f8f', 'theatre'); },
    beach: function () {
      var palm = function (x) { return line('M' + x + ' 420 Q' + (x + 30) + ' 300 ' + (x + 10) + ' 200', '#8a5a3b', 18) + ['M0 0 q-70 -30 -110 30 q60 -20 110 -30', 'M0 0 q70 -40 120 20 q-60 -15 -120 -20', 'M0 0 q-30 -70 -100 -50 q50 10 100 50', 'M0 0 q40 -70 100 -40 q-55 0 -100 40'].map(function (d) { return '<g transform="translate(' + (x + 10) + ' 200)">' + path(d + ' Z', '#2e9e57') + '</g>'; }).join(''); };
      return sky('#7fd4ff', '#d8f4ff', 'beach') + circle(760, 90, 52, '#ffe14d') + rect(0, 260, 900, 120, '#2fa8d8') +
        line('M40 290 q30 -12 60 0 t60 0 M560 320 q30 -12 60 0 t60 0 M300 275 q30 -12 60 0', '#bdeeff', 6) + ground('#f6d98f') + palm(110) + palm(780);
    },
    snow: function () {
      return sky('#8fb8f0', '#e6f2ff', 'snow') + path('M-40 390 L200 120 L440 390 Z', '#7d93bd') + path('M138 190 L200 120 L262 190 L232 180 L205 202 L175 178 Z', '#fff') +
        path('M380 390 L660 90 L960 390 Z', '#6d84b0') + path('M590 165 L660 90 L732 167 L695 155 L665 180 L630 152 Z', '#fff') + ground('#ffffff') +
        [90, 180, 790].map(function (x) { return path('M' + x + ' 250 L' + (x + 50) + ' 340 H' + (x + 25) + ' L' + (x + 62) + ' 420 H' + (x - 62) + ' L' + (x - 25) + ' 340 H' + (x - 50) + ' Z', '#2f7d5c'); }).join('');
    },
    space: function () {
      return sky('#07071f', '#2b1a5e', 'space') + scatter(90, 900, 500, function (x, y, i) { return circle(x, y, 1 + i % 3, '#fff'); }) +
        circle(160, 130, 70, '#ff9f68') + '<ellipse cx="160" cy="130" rx="115" ry="24" fill="none" stroke="#ffd9a0" stroke-width="9"/>' +
        circle(760, 110, 40, '#6ad1c9') + circle(748, 100, 10, '#3fa39d') + circle(720, 320, 16, '#c9c9d9') + ground('#8d8aa8') +
        circle(120, 420, 30, '#726f8e') + circle(760, 440, 44, '#726f8e') + circle(310, 460, 18, '#726f8e');
    },
    castle: function () {
      var tower = function (x, h) { return rect(x, 400 - h, 80, h, '#e9d8f5') + path('M' + (x - 14) + ' ' + (400 - h) + ' L' + (x + 40) + ' ' + (310 - h) + ' L' + (x + 94) + ' ' + (400 - h) + ' Z', '#8b5cf6') + rect(x + 28, 430 - h, 24, 40, '#5b3f86', 'rx="12"') + line('M' + (x + 40) + ' ' + (310 - h) + ' v-30', '#5b3f86', 4) + path('M' + (x + 40) + ' ' + (280 - h) + ' l32 10 l-32 10 Z', '#ff5fa2'); };
      return sky('#ffb3d1', '#ffe9c9', 'castle') + cloud(80, 90, '#fff') + cloud(700, 70, '#fff') + tower(90, 220) + tower(730, 220) + rect(170, 290, 560, 110, '#dcc6ee') + tower(240, 180) + tower(580, 180) + ground('#8fd27a');
    },
    sea: function () {
      var fish = function (x, y, c, d) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + d + ' 1)">' + '<ellipse rx="30" ry="18" fill="' + c + '"/>' + path('M-26 0 L-52 -18 V18 Z', c) + circle(14, -4, 4, '#222') + '</g>'; };
      return sky('#2fc4e0', '#0b3d7a', 'sea') + path('M100 0 L220 500 H150 Z M420 0 L520 500 H430 Z M700 0 L760 500 H690 Z', '#fff', 'opacity="0.1"') +
        fish(140, 130, '#ff9138', 1) + fish(760, 200, '#ff5fa2', -1) + fish(680, 80, '#ffd23f', -1) + fish(230, 270, '#b58bff', 1) +
        ground('#e8cf8a') + line('M60 420 q-30 -50 0 -90 q30 -40 0 -90 M110 420 q30 -40 0 -80 M820 420 q-30 -60 0 -110 q30 -40 0 -80 M770 430 q30 -30 0 -70', '#2e9e6b', 16) +
        path('M200 440 l14 -34 l14 34 l36 2 l-28 24 l9 36 l-31 -20 l-31 20 l9 -36 l-28 -24 Z', '#ff7a59') +
        scatter(30, 900, 340, function (x, y, i) { return circle(x, y, 4 + i % 6, 'none', 'stroke="#d8f8ff" stroke-width="2"'); });
    },
    forest: function () {
      return sky('#a7e3c4', '#f4ffd9', 'forest') + tree(60, 230, '#3b9b55') + tree(190, 280, '#52b86a') + tree(720, 280, '#52b86a') + tree(850, 220, '#3b9b55') + ground('#6fbf5a') +
        [[110, 440], [250, 410], [640, 430], [800, 450]].map(function (p) { return rect(p[0] - 7, p[1], 14, 24, '#fff3d6') + path('M' + (p[0] - 26) + ' ' + (p[1] + 4) + ' Q' + p[0] + ' ' + (p[1] - 40) + ' ' + (p[0] + 26) + ' ' + (p[1] + 4) + ' Z', '#e8323f') + circle(p[0] - 8, p[1] - 9, 4, '#fff') + circle(p[0] + 9, p[1] - 6, 3, '#fff'); }).join('');
    },
    city: function () {
      var s = sky('#141a4a', '#7a3f8f', 'city') + scatter(30, 900, 180, function (x, y) { return circle(x, y, 1.5, '#fff'); }) + circle(780, 80, 38, '#fff3c4');
      [[0, 190], [90, 260], [180, 150], [270, 220], [560, 240], [650, 160], [740, 280], [830, 200]].forEach(function (b, i) {
        s += rect(b[0], 420 - b[1], 82, b[1], i % 2 ? '#241d4f' : '#31275f');
        for (var y = 440 - b[1]; y < 390; y += 30) for (var x = b[0] + 12; x < b[0] + 70; x += 24) s += rect(x, y, 12, 16, (x + y + i) % 5 ? '#ffd968' : '#4a3f7a');
      });
      return s + rect(0, 420, 900, 80, '#2a2440');
    },
    candy: function () {
      var pop = function (x, y, c) { return rect(x - 5, y, 10, 420 - y, '#fff') + circle(x, y, 46, c) + line('M' + x + ' ' + y + ' m-30 0 a30 30 0 1 1 30 30 a18 18 0 1 1 0 -36', '#fff', 8); };
      return sky('#ffd0ec', '#fff2c9', 'candy') + cloud(120, 90, '#ffb6dd') + cloud(650, 110, '#c7b0ff') + pop(90, 220, '#ff5fa2') + pop(210, 290, '#2fc4c9') + pop(710, 280, '#ff9138') + pop(830, 210, '#8b5cf6') + ground('#ff9ecb') +
        scatter(40, 900, 110, function (x, y, i) { return rect(x, y + 385, 16, 6, ['#fff', '#ffd23f', '#52c46b', '#3d8bfd'][i % 4], 'rx="3"'); });
    },
    sky: function () {
      var s = sky('#8ad0ff', '#e9f8ff', 'sky');
      ['#ff5f6d', '#ff9f43', '#ffd23f', '#52c46b', '#3d8bfd', '#8b5cf6'].forEach(function (c, i) {
        s += line('M' + (90 + i * 24) + ' 420 A' + (360 - i * 24) + ' ' + (350 - i * 24) + ' 0 0 1 ' + (810 - i * 24) + ' 420', c, 24);
      });
      return s + cloud(40, 400, '#fff') + cloud(760, 400, '#fff') + ground('#9fdc7b');
    },
    spooky: function () {
      var pumpkin = function (x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="34" fill="#ff8a2a"/>' + rect(x - 5, y - 46, 10, 16, '#3f7d3a') + path('M' + (x - 24) + ' ' + (y - 8) + ' l10 -13 l10 13 Z M' + (x + 4) + ' ' + (y - 8) + ' l10 -13 l10 13 Z M' + (x - 22) + ' ' + (y + 8) + ' q22 24 44 0 Z', '#ffe27a'); };
      var bat = function (x, y) { return path('M' + x + ' ' + y + ' q-20 -22 -44 -6 q14 0 16 14 q12 -8 20 4 l8 -6 l8 6 q8 -12 20 -4 q2 -14 16 -14 q-24 -16 -44 6 Z', '#1a1030'); };
      return sky('#2b1650', '#8a4a8f', 'spooky') + circle(700, 110, 62, '#fdf6c8') + bat(180, 110) + bat(320, 70) + bat(600, 190) +
        line('M100 420 V220 M100 300 L40 240 M100 270 L165 215 M820 420 V250 M820 320 L880 270 M820 290 L760 240', '#1a1030', 16) + ground('#3b2a55') + pumpkin(190, 420) + pumpkin(720, 440) + pumpkin(90, 455);
    },
    lanterns: function () {
      var s = sky('#3a0f2e', '#a8324a', 'lanterns') + scatter(50, 900, 220, function (x, y) { return circle(x, y, 1.5, '#ffe9a8'); });
      [[90, 120], [210, 80], [330, 140], [570, 130], [690, 75], [810, 125]].forEach(function (p) {
        s += line('M' + p[0] + ' 0 V' + p[1], '#d9a520', 3) + '<ellipse cx="' + p[0] + '" cy="' + (p[1] + 32) + '" rx="34" ry="30" fill="#e8323f"/>' +
          line('M' + p[0] + ' ' + (p[1] + 3) + ' v58 M' + (p[0] - 18) + ' ' + (p[1] + 8) + ' q-10 24 0 48 M' + (p[0] + 18) + ' ' + (p[1] + 8) + ' q10 24 0 48', '#ffd23f', 2.5) +
          rect(p[0] - 14, p[1], 28, 7, '#ffd23f') + rect(p[0] - 14, p[1] + 59, 28, 7, '#ffd23f') + line('M' + p[0] + ' ' + (p[1] + 66) + ' v26', '#ffd23f', 6);
      });
      return s + ground('#6b1f33');
    },
    blossom: function () {
      var bloom = function (x, y, r) { var s = ''; for (var i = 0; i < 5; i++) { var a = Math.PI * 2 / 5 * i; s += circle(Math.round(x + r * Math.cos(a)), Math.round(y + r * Math.sin(a)), r * 0.8, '#ffb7d5'); } return s + circle(x, y, r * 0.6, '#ff6fa8'); };
      var bough = function (x, d) { return line('M' + x + ' 420 Q' + (x + d * 30) + ' 260 ' + x + ' 170 Q' + (x + d * 60) + ' 110 ' + (x + d * 180) + ' 90 M' + (x + d * 8) + ' 230 Q' + (x + d * 70) + ' 200 ' + (x + d * 130) + ' 190', '#6e4430', 18); };
      var s = sky('#bfe6ff', '#fff0f6', 'blossom') + bough(70, 1) + bough(830, -1);
      [[70, 160], [120, 120], [190, 90], [250, 95], [200, 185], [140, 220], [60, 230], [830, 160], [780, 120], [710, 90], [650, 95], [700, 185], [760, 220], [840, 230]].forEach(function (p) { s += bloom(p[0], p[1], 20); });
      return s + ground('#a5d98a') + scatter(24, 900, 90, function (x, y) { return circle(x, y + 400, 4, '#ffb7d5'); });
    },
    carnival: function () {
      var s = sky('#6ec6ff', '#ffe0f0', 'carnival') + '<circle cx="450" cy="230" r="170" fill="none" stroke="#7a2ea8" stroke-width="10"/>';
      var cols = ['#ff5fa2', '#ffd23f', '#52c46b', '#3d8bfd', '#ff9138', '#8b5cf6'];
      for (var i = 0; i < 12; i++) { var a = Math.PI / 6 * i; var x = Math.round(450 + 170 * Math.cos(a)), y = Math.round(230 + 170 * Math.sin(a)); s += line('M450 230 L' + x + ' ' + y, '#7a2ea8', 4) + circle(x, y, 20, cols[i % 6]); }
      for (var f = 0; f < 22; f++) s += path('M' + (f * 42) + ' 20 h38 l-19 42 Z', cols[f % 6]);
      return s + line('M0 20 H900', '#555', 3) + ground('#ffb86b');
    },
    savanna: function () {
      var acacia = function (x, y) { return line('M' + x + ' 420 L' + (x + 8) + ' ' + y + ' M' + (x + 6) + ' ' + (y + 60) + ' l-40 -50 M' + (x + 7) + ' ' + (y + 40) + ' l44 -34', '#5a3a22', 12) + '<ellipse cx="' + (x + 8) + '" cy="' + (y - 4) + '" rx="100" ry="30" fill="#4f7d32"/>'; };
      return sky('#ff9f4f', '#ffe7a8', 'savanna') + circle(450, 260, 100, '#ffd35c') + acacia(130, 190) + acacia(750, 220) + ground('#d8a84e') +
        line('M60 440 l8 -26 l6 26 M230 420 l8 -22 l6 22 M660 450 l8 -28 l6 28 M830 425 l8 -22 l6 22', '#8f6a24', 4);
    },
    camp: function () {
      var tent = function (x, c) { return path('M' + x + ' 420 L' + (x + 90) + ' 270 L' + (x + 180) + ' 420 Z', c) + path('M' + (x + 62) + ' 420 L' + (x + 90) + ' 320 L' + (x + 118) + ' 420 Z', '#33213f'); };
      return sky('#122a4f', '#4a6fa5', 'camp') + scatter(60, 900, 220, function (x, y, i) { return circle(x, y, 1 + i % 2, '#fff'); }) + circle(770, 80, 34, '#fdf6c8') +
        tree(40, 270, '#1f5c3a') + tree(860, 280, '#1f5c3a') + ground('#35603a') + tent(80, '#ff9138') + tent(640, '#3d8bfd') +
        line('M270 455 l60 -18 M270 437 l60 18', '#6e4430', 10) + path('M300 450 C270 420 300 405 296 380 C326 400 336 425 300 450 Z', '#ff7a2a') + path('M300 446 C286 430 302 420 300 405 C316 420 318 434 300 446 Z', '#ffd23f');
    },
    studio: function () {
      var s = sky('#fff4dc', '#ffe3c2', 'studio');
      [[80, 90, '#e8323f'], [240, 60, '#3d8bfd'], [560, 70, '#52c46b'], [720, 100, '#8b5cf6']].forEach(function (p) {
        s += rect(p[0], p[1], 110, 130, '#ffffff', 'stroke="#8a5a3b" stroke-width="9"') + circle(p[0] + 45, p[1] + 55, 28, p[2]) + circle(p[0] + 72, p[1] + 90, 18, '#ffd23f');
      });
      return s + rect(0, 370, 900, 130, '#c98f5a') + scatter(34, 900, 110, function (x, y, i) { return circle(x, y + 385, 4 + i % 8, ['#e8323f', '#3d8bfd', '#ffd23f', '#52c46b', '#ff5fa2'][i % 5]); });
    },
    desert: function () {
      var cactus = function (x) { return line('M' + x + ' 420 V250 M' + x + ' 340 h-45 v-55 M' + x + ' 310 h45 v-50', '#3f9b57', 28); };
      return sky('#ffb26b', '#ffe6b0', 'desert') + circle(450, 250, 90, '#fff0a8') + path('M0 380 L60 240 H190 L250 380 Z M640 380 L700 270 H840 L900 380 Z', '#c4663f') + ground('#e9b866') + cactus(120) + cactus(790);
    }
  };

  function renderBackdrop(id) {
    var draw = DRAW[id] || DRAW.theatre;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice">' + draw() + '</svg>';
  }

  var api = { SCENES: SCENES, FLOORS: FLOORS, LIGHTS: LIGHTS, TRACKS: TRACKS, stageFor: stageFor, cleanStage: cleanStage, renderBackdrop: renderBackdrop };
  if (typeof module !== 'undefined') module.exports = api; else root.RS_SCENE = api;
})(this);
