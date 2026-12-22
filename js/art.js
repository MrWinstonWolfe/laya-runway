// All artwork is SVG built here. Doll canvas is 200 x 360, centred on x = 100.
(function (root) {
  'use strict';
  var D = typeof module !== 'undefined' ? require('./data.js') : root.RS_DATA;
  var L = typeof module !== 'undefined' ? require('./logic.js') : root.RS_LOGIC;

  var INK = '#3a2540';

  // Arm angles in degrees; positive swings the screen-left arm outwards, negative the right one.
  var POSES = [
    { id: 'stand', name: 'Classic', icon: '😊', l: 6, r: -6 },
    { id: 'wave', name: 'Wave', icon: '👋', l: 10, r: -138 },
    { id: 'tada', name: 'Ta-da!', icon: '🙌', l: 118, r: -118 },
    { id: 'diva', name: 'Diva', icon: '💃', l: 45, r: -10 }
  ];

  // Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour.
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var out = [n >> 16, (n >> 8) & 255, n & 255].map(function (v) {
      var t = amt < 0 ? 0 : 255;
      return Math.round(v + (t - v) * Math.abs(amt));
    });
    return '#' + ((1 << 24) + (out[0] << 16) + (out[1] << 8) + out[2]).toString(16).slice(1);
  }

  function path(d, fill, extra) {
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round" ' + (extra || '') + '/>';
  }
  function circle(x, y, r, fill, extra) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  function ring(x, y, r, fill) { return circle(x, y, r, fill, 'stroke="' + INK + '" stroke-width="1.6"'); }
  function line(d, color, width, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round" ' + (extra || '') + '/>';
  }
  function star(x, y, r, fill) {
    var p = [];
    for (var i = 0; i < 10; i++) {
      var a = Math.PI / 5 * i - Math.PI / 2;
      var d = i % 2 ? r * 0.45 : r;
      p.push((x + d * Math.cos(a)).toFixed(1) + ',' + (y + d * Math.sin(a)).toFixed(1));
    }
    return '<polygon points="' + p.join(' ') + '" fill="' + fill + '"/>';
  }
  function sparkles(c, pts) {
    return pts.map(function (p) { return star(p[0], p[1], p[2] || 4, shade(c, 0.75)); }).join('');
  }
  function flower(x, y, r, c) {
    var s = '';
    for (var i = 0; i < 5; i++) {
      var a = Math.PI * 2 / 5 * i;
      s += circle((x + r * Math.cos(a)).toFixed(1), (y + r * Math.sin(a)).toFixed(1), r * 0.8, c);
    }
    return s + circle(x, y, r * 0.7, '#ffe27a');
  }

  // ---- hair: [behind the head, in front of the face] ----
  var FRINGE = 'M60 72 C58 40 78 28 100 28 C122 28 142 40 140 72 C130 62 126 52 120 46 C108 60 82 66 60 72 Z';
  var HAIR = {
    'hair-long': function (c) { return [path('M100 26 C58 26 52 62 55 100 C57 135 48 150 58 168 C70 178 84 168 80 150 L120 150 C116 168 130 178 142 168 C152 150 143 135 145 100 C148 62 142 26 100 26 Z', c), path(FRINGE, c)]; },
    'hair-bob': function (c) { return [path('M100 26 C56 26 54 68 55 112 C66 122 80 118 82 108 L118 108 C120 118 134 122 145 112 C146 68 144 26 100 26 Z', c), path('M60 74 C58 40 78 28 100 28 C122 28 142 40 140 74 C132 60 130 52 126 48 C110 56 84 58 66 54 Z', c)]; },
    'hair-pony': function (c) { return [path('M126 36 C166 30 172 74 160 104 C154 122 166 134 172 140 C144 146 134 118 142 96 C150 70 146 56 122 50 Z', c) + path('M100 28 C60 28 56 62 60 92 L140 92 C144 62 140 28 100 28 Z', c), path(FRINGE, c) + ring(132, 40, 7, '#ff5fa2')]; },
    'hair-buns': function (c) { return [ring(62, 36, 19, c) + ring(138, 36, 19, c) + path('M100 28 C60 28 56 64 60 96 L140 96 C144 64 140 28 100 28 Z', c), path('M60 74 C58 40 78 29 100 29 C122 29 142 40 140 74 C128 58 116 52 100 46 C84 52 72 58 60 74 Z', c)]; },
    'hair-curls': function (c) {
      var back = [[66, 48, 18], [90, 34, 19], [116, 36, 19], [136, 52, 18], [56, 76, 17], [146, 80, 17], [56, 104, 18], [145, 108, 18], [64, 130, 16], [138, 132, 16]];
      var front = [[70, 50, 12], [86, 40, 13], [104, 38, 13], [122, 42, 12], [134, 54, 11]];
      var draw = function (p) { return ring(p[0], p[1], p[2], c); };
      return [back.map(draw).join(''), front.map(draw).join('')];
    },
    'hair-braids': function (c) {
      var braid = function (x) { var s = ''; for (var i = 0; i < 5; i++) s += ring(x, 92 + i * 17, 11 - i * 0.6, c); return s + ring(x, 176, 5, '#ff5fa2') + path('M' + (x - 5) + ' 180 L' + x + ' 192 L' + (x + 5) + ' 180 Z', c); };
      return [path('M100 28 C60 28 56 62 60 92 L140 92 C144 62 140 28 100 28 Z', c), path(FRINGE, c) + braid(58) + braid(142)];
    },
    'hair-pixie': function (c) { return [path('M100 28 C62 28 56 60 62 90 L138 90 C144 60 138 28 100 28 Z', c), path('M60 76 C54 38 80 24 106 28 C132 28 146 46 140 76 C134 62 130 58 128 50 C110 68 88 60 76 62 C70 66 64 70 60 76 Z', c)]; },
    'hair-mermaid': function (c) { return [path('M100 24 C54 24 50 66 56 96 C62 120 40 132 50 156 C58 176 38 190 52 208 C74 214 84 192 76 176 C70 160 88 150 82 134 L118 134 C112 150 130 160 124 176 C116 192 126 214 148 208 C162 190 142 176 150 156 C160 132 138 120 144 96 C150 66 146 24 100 24 Z', c) + line('M58 120 C50 140 68 156 54 176 M142 120 C150 140 132 156 146 176', shade(c, 0.45), 4), path(FRINGE, c) + star(128, 46, 8, '#ffd23f')]; }
  };

  // ---- tops: body shape plus sleeve length (0 none, 1 short, 2 long) ----
  var TORSO = 'M84 120 Q100 130 116 120 L130 126 L122 148 L120 190 L80 190 L78 148 L70 126 Z';
  var VEST = 'M86 121 Q100 134 114 121 L122 125 L118 150 L120 190 L80 190 L82 150 L78 125 Z';
  var TOPS = {
    'top-tee': { sleeve: 1, body: function (c) { return path(TORSO, c) + circle(100, 154, 9, shade(c, 0.6)); } },
    'top-sweater': { sleeve: 2, body: function (c) { var d = shade(c, -0.18); return path(TORSO, c) + path('M80 182 H120 V194 H80 Z', d) + line('M86 122 Q100 134 114 122', d, 6) + line('M84 150 L92 158 L100 150 L108 158 L116 150', shade(c, 0.6), 3); } },
    'top-star': { sleeve: 1, body: function (c) { return path(TORSO, c) + star(100, 156, 17, '#ffe27a') + sparkles(c, [[86, 176], [115, 140, 3]]); } },
    'top-tank': { sleeve: 0, body: function (c) { return path(VEST, c) + line('M82 165 H118 M81 175 H119', shade(c, 0.6), 3); } },
    'top-ruffle': { sleeve: 1, body: function (c) { return path(TORSO, c) + path('M82 122 Q88 142 96 132 Q100 146 104 132 Q112 142 118 122 Q100 134 82 122 Z', shade(c, -0.1)) + circle(100, 154, 2.5, '#ff5fa2') + circle(100, 166, 2.5, '#ff5fa2') + circle(100, 178, 2.5, '#ff5fa2'); } },
    'top-pyjama': { sleeve: 2, body: function (c) { return path(TORSO, c) + line('M100 130 V188', shade(c, 0.6), 3) + path('M84 120 L100 134 L92 142 Z M116 120 L100 134 L108 142 Z', shade(c, 0.6)) + star(88, 164, 5, '#fff') + star(112, 176, 5, '#fff'); } },
    'top-jacket': { sleeve: 2, body: function (c) { return path(TORSO, c) + path('M90 123 L100 134 L110 123 L108 189 L92 189 Z', '#f4f4f8') + path('M84 120 L98 150 L84 148 Z M116 120 L102 150 L116 148 Z', shade(c, 0.22)) + line('M84 172 L92 176 M116 172 L108 176', '#cfd5e2', 3); } },
    'top-sequin': { sleeve: 0, body: function (c) { return path(VEST, c) + sparkles(c, [[90, 142], [108, 138, 3], [100, 158, 5], [88, 172, 3], [112, 170], [96, 184, 3]]); } }
  };

  // ---- bottoms ----
  var TROUSERS = 'M80 184 H120 L124 212 L121 326 H102 L100 228 L98 326 H79 L76 212 Z';
  var BOTTOMS = {
    'bot-jeans': function (c) { return path(TROUSERS, c) + line('M100 190 V226 M82 204 Q90 210 94 198 M118 204 Q110 210 106 198', shade(c, 0.4), 2); },
    'bot-shorts': function (c) { return path('M80 184 H120 L126 246 H103 L100 224 L97 246 H74 Z', c) + line('M75 238 H97 M103 238 H125', shade(c, -0.25), 2); },
    'bot-skirt': function (c) { return path('M80 184 H120 L140 252 Q100 266 60 252 Z', c) + line('M88 190 L78 254 M100 190 V258 M112 190 L122 254', shade(c, -0.2), 2); },
    'bot-tutu': function (c) { var edge = 'M82 184 H118 L150 232 Q140 250 128 236 Q116 254 100 238 Q84 254 72 236 Q60 250 50 232 Z'; return path(edge, shade(c, 0.4)) + path('M82 184 H118 L140 222 Q128 236 116 224 Q100 240 84 224 Q72 236 60 222 Z', c, 'fill-opacity="0.9"') + path('M80 182 H120 V192 H80 Z', shade(c, -0.2)) + sparkles(c, [[80, 214, 3], [120, 208, 3]]); },
    'bot-joggers': function (c) { return path(TROUSERS, c) + path('M79 312 H98 V326 H79 Z M102 312 H121 V326 H102 Z', shade(c, -0.2)) + line('M83 196 L85 306 M117 196 L115 306', '#ffffff', 3); },
    'bot-pyjama': function (c) { return path(TROUSERS, c) + [[88, 214], [112, 236], [88, 266], [112, 292], [88, 312]].map(function (p) { return star(p[0], p[1], 5, '#fff'); }).join(''); },
    'bot-mermaid': function (c) {
      var s = path('M80 184 H120 C128 230 112 270 108 306 C118 312 132 320 142 338 Q120 334 100 318 Q80 334 58 338 C68 320 82 312 92 306 C88 270 72 230 80 184 Z', c);
      [[88, 204], [100, 204], [112, 204], [94, 220], [106, 220], [100, 236], [90, 236], [110, 236], [96, 254], [104, 254], [100, 272]].forEach(function (p) { s += line('M' + (p[0] - 6) + ' ' + p[1] + ' Q' + p[0] + ' ' + (p[1] + 9) + ' ' + (p[0] + 6) + ' ' + p[1], shade(c, 0.55), 2); });
      return s;
    }
  };

  // ---- dresses ----
  var BODICE = 'M84 122 Q100 132 116 122 L122 130 L118 186 L82 186 L78 130 Z';
  var DRESSES = {
    'dress-party': { sleeve: 1, body: function (c) { return path(BODICE, c) + path('M82 182 H118 L146 262 Q123 250 100 264 Q77 250 54 262 Z', c) + path('M80 180 H120 V192 H80 Z', shade(c, -0.25)) + sparkles(c, [[92, 148], [110, 162, 3], [80, 228], [102, 212, 3], [124, 236], [98, 248, 3]]); } },
    'dress-sun': { sleeve: 0, body: function (c) { return path(VEST, c) + path('M80 184 H120 L140 276 Q100 288 60 276 Z', c) + [[94, 152], [110, 170], [82, 232], [112, 214], [100, 258], [126, 254]].map(function (p) { return flower(p[0], p[1], 3.5, '#fff'); }).join(''); } },
    'dress-gown': { sleeve: 1, body: function (c) { return path('M82 180 H118 C146 220 160 290 168 334 Q134 348 100 340 Q66 348 32 334 C40 290 54 220 82 180 Z', c) + path('M100 188 C112 240 122 300 126 341 Q100 346 74 341 C78 300 88 240 100 188 Z', shade(c, 0.4)) + path(BODICE, c) + path('M80 178 H120 V190 H80 Z', '#ffd23f') + circle(100, 184, 4, '#e8323f'); } },
    'dress-fairy': { sleeve: 0, body: function (c) { var petal = function (x, tx, len, f) { return path('M' + x + ' 182 Q' + (tx - 18) + ' ' + (len - 30) + ' ' + tx + ' ' + len + ' Q' + (tx + 18) + ' ' + (len - 30) + ' ' + (x + 8) + ' 182 Z', f); }; return petal(82, 62, 252, shade(c, -0.15)) + petal(108, 138, 252, shade(c, -0.15)) + petal(86, 82, 270, c) + petal(104, 118, 270, c) + petal(96, 100, 262, shade(c, 0.3)) + path(VEST, c) + flower(100, 182, 6, '#ff9ecb'); } },
    'dress-space': { sleeve: 2, body: function (c) { var d = shade(c, -0.22); return path(TORSO, c) + path(TROUSERS, c) + path('M80 180 H120 V194 H80 Z', d) + path('M88 142 H112 V166 H88 Z', d) + circle(94, 150, 3, '#e8323f') + circle(106, 150, 3, '#52c46b') + line('M93 159 H107', '#3d8bfd', 3) + line('M86 122 Q100 134 114 122', d, 7) + path('M79 314 H98 V326 H79 Z M102 314 H121 V326 H102 Z', d); } },
    'dress-wave': { sleeve: 0, body: function (c) { return path('M82 180 H118 C130 240 134 280 156 332 Q136 344 122 332 Q112 346 100 334 Q88 346 78 332 Q64 344 44 332 C66 280 70 240 82 180 Z', c) + line('M76 260 Q88 250 100 260 T124 260 M68 292 Q84 280 100 292 T132 292 M60 320 Q80 308 100 320 T140 320', shade(c, 0.55), 4) + path(VEST, c) + sparkles(c, [[92, 150], [108, 168], [100, 210], [88, 236, 3], [112, 228, 3]]) + star(100, 182, 8, '#ff9138'); } },
    'dress-galaxy': { sleeve: 0, body: function (c) { return path('M82 180 H118 C148 220 158 290 170 336 Q135 348 100 342 Q65 348 30 336 C42 290 52 220 82 180 Z', c) + path('M58 300 Q100 260 150 290 Q120 300 60 328 Z', '#8b5cf6', 'fill-opacity="0.55"') + path(VEST, c) + [[90, 146, 4], [110, 160, 3], [100, 206, 5], [80, 244, 4], [122, 236, 3], [66, 286, 5], [104, 270, 3], [140, 300, 4], [96, 318, 4], [52, 324, 3], [128, 328, 3]].map(function (p) { return star(p[0], p[1], p[2], '#ffe27a'); }).join(''); } }
  };

  // ---- shoes: drawn for the left foot and mirrored ----
  var SHOES = {
    'shoe-sneaker': function (c) { return path('M82 320 H97 L98 340 Q97 346 90 346 H72 Q68 338 76 334 L82 332 Z', c) + line('M72 343 H96', shade(c, -0.3), 4) + line('M84 328 H94 M83 334 H93', shade(c, -0.35), 2); },
    'shoe-flats': function (c) { return path('M82 332 Q90 340 97 332 L98 342 Q90 348 74 345 Q72 336 82 332 Z', c) + circle(86, 340, 2.5, '#fff'); },
    'shoe-boots': function (c) { return path('M80 278 H99 L98 342 Q96 347 90 346 H72 Q69 336 81 332 Z', c) + path('M79 276 H100 V288 H79 Z', shade(c, 0.35)) + line('M73 343 H96', shade(c, -0.4), 4); },
    'shoe-sandals': function (c) { return line('M74 345 H98', shade(c, -0.25), 5) + line('M83 326 H96 M78 340 L94 332 M90 340 L82 332', c, 4); },
    'shoe-slippers': function (c) { return path('M80 330 Q90 338 98 330 L99 343 Q90 350 70 346 Q68 332 80 330 Z', c) + ring(78, 336, 6, '#fff') + circle(76, 335, 1.3, INK) + circle(81, 335, 1.3, INK); },
    'shoe-heels': function (c) { return path('M84 326 L97 328 L98 346 H94 L92 338 Q84 348 73 346 Q72 340 82 338 Z', c) + sparkles(c, [[88, 336, 4]]) + line('M83 322 H97', c, 3); }
  };
  function pair(svg) { return svg + '<g transform="matrix(-1 0 0 1 200 0)">' + svg + '</g>'; }

  // ---- extras. Hand items are drawn around the right hand (136, 208). ----
  var ACC = {
    'head-crown': function (c) { return path('M74 42 L70 18 L86 30 L100 8 L114 30 L130 18 L126 42 Q100 32 74 42 Z', c) + circle(100, 28, 4, '#e8323f') + circle(84, 36, 3, '#3d8bfd') + circle(116, 36, 3, '#3d8bfd'); },
    'head-party': function (c) { return path('M78 40 L106 -4 L124 40 Q101 30 78 40 Z', c) + line('M88 26 L116 20 M97 12 L111 10', '#ffd23f', 4) + ring(106, -2, 6, '#ff5fa2'); },
    'head-beanie': function (c) { return path('M60 56 C60 10 140 10 140 56 Z', c) + path('M57 50 Q100 38 143 50 V64 Q100 52 57 64 Z', shade(c, -0.2)) + ring(100, 17, 11, '#fff'); },
    'head-sunhat': function (c) { return '<ellipse cx="100" cy="47" rx="62" ry="13" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>' + path('M72 46 C72 10 128 10 128 46 Q100 54 72 46 Z', c) + path('M73 36 Q100 44 127 36 L128 46 Q100 54 72 46 Z', '#ff5fa2'); },
    'head-flowers': function (c) { return line('M62 54 Q100 22 138 54', '#3e9b52', 5) + [[64, 52, c], [78, 40, '#fff'], [100, 34, c], [122, 40, '#fff'], [136, 52, c]].map(function (p) { return flower(p[0], p[1], 6, p[2]); }).join(''); },
    'head-phones': function (c) { return line('M58 76 C52 14 148 14 142 76', c, 8) + path('M50 66 H64 V94 H50 Z', shade(c, 0.3), 'rx="6"') + path('M136 66 H150 V94 H136 Z', shade(c, 0.3)) + star(57, 80, 5, '#ff5fa2') + star(143, 80, 5, '#ff5fa2'); },
    'face-glasses': function (c) { return path('M70 71 H94 Q95 90 82 90 Q69 90 70 71 Z M106 71 H130 Q131 90 118 90 Q105 90 106 71 Z', c, 'fill-opacity="0.82"') + line('M94 74 Q100 70 106 74 M70 73 L61 70 M130 73 L139 70', INK, 2.5) + line('M75 76 L80 74 M111 76 L116 74', '#fff', 2.5); },
    'face-mask': function (c) { return path('M68 50 Q84 42 100 50 Q116 42 132 50 Q134 66 118 66 Q108 66 100 58 Q92 66 82 66 Q66 66 68 50 Z', c) + line('M76 54 Q82 60 88 54 M112 54 Q118 60 124 54', '#fff', 2.5) + line('M68 52 L60 56 M132 52 L140 56', shade(c, -0.3), 3); },
    'neck-scarf': function (c) { return path('M80 114 Q100 130 120 114 L123 128 Q100 144 77 128 Z', c) + path('M106 130 L122 132 L120 180 L104 178 Z', c) + line('M106 180 V188 M112 181 V189 M118 181 V189', c, 3) + line('M106 150 L121 152 M105 164 L120 166', shade(c, 0.55), 4); },
    'neck-pearls': function (c) { var s = ''; for (var i = 0; i <= 8; i++) { var t = i / 8; s += ring((82 + 36 * t).toFixed(1), (122 + 36 * t * (1 - t)).toFixed(1), 3.4, c); } return s; },
    'hand-balloon': function (c) { return line('M136 208 C150 170 140 130 158 92', INK, 1.5) + '<ellipse cx="160" cy="68" rx="23" ry="27" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>' + path('M154 94 L164 94 L158 100 Z', c) + line('M148 62 Q150 50 160 48', '#fff', 4); },
    'hand-umbrella': function (c) { return line('M136 224 V110', '#6b6f7c', 4) + line('M136 224 Q136 234 128 230', '#6b6f7c', 4) + path('M90 126 C92 70 180 70 182 126 Q170 112 159 126 Q148 112 136 126 Q124 112 113 126 Q102 112 90 126 Z', c) + line('M136 84 V74', INK, 3); },
    'hand-cocoa': function (c) { return path('M126 198 H148 L145 224 H129 Z', c) + line('M148 203 Q158 208 146 216', c, 4) + line('M132 192 Q128 184 134 178 M142 192 Q138 184 144 178', '#b9c1cf', 2.5) + star(137, 211, 5, '#fff'); },
    'hand-wand': function (c) { return line('M136 214 L162 162', '#8a5bb5', 4) + star(164, 156, 17, c) + star(148, 144, 4, c) + star(180, 176, 4, c); },
    'hand-teddy': function (c) { var l = shade(c, 0.35); return ring(128, 210, 7, c) + ring(152, 210, 7, c) + ring(140, 232, 14, c) + ring(140, 214, 13, c) + circle(140, 219, 6, l) + circle(135, 211, 1.8, INK) + circle(145, 211, 1.8, INK) + circle(140, 217, 2, INK) + circle(140, 235, 7, l); },
    'hand-guitar': function (c) { return '<g transform="rotate(30 136 208)">' + line('M136 196 V136', '#8a5a3b', 7) + path('M129 122 H143 V138 H129 Z', '#2b2b35') + path('M136 188 C158 184 156 208 148 214 C166 228 154 252 136 250 C118 252 106 228 124 214 C116 208 114 184 136 188 Z', c) + circle(136, 220, 6, '#2b2b35') + line('M134 140 V238 M138 140 V238', '#fff', 1) + '</g>'; },
    'back-wings': function (c) { var w = path('M92 140 C60 80 14 76 18 122 C20 150 52 162 90 158 C50 168 30 196 46 216 C68 236 90 196 96 166 Z', shade(c, 0.35), 'fill-opacity="0.85"') + line('M88 144 C64 118 40 108 28 112 M86 166 C70 182 56 196 52 208', shade(c, -0.15), 2); return pair(w) + sparkles(c, [[36, 112, 5], [164, 112, 5], [54, 204, 4], [146, 204, 4]]); },
    'back-cape': function (c) { return path('M76 124 H124 L160 310 Q130 328 100 316 Q70 328 40 310 Z', c) + line('M76 150 L62 306 M124 150 L138 306', shade(c, -0.25), 4); }
  };

  function arm(o, side, angle, sleeve, sleeveColor, hand) {
    var x = side < 0 ? 76 : 124;
    var hx = side < 0 ? 64 : 136;
    var d = 'M' + x + ' 130 L' + hx + ' 208';
    var s = line(d, INK, 15) + line(d, o.skin, 12) + ring(hx, 209, 7.5, o.skin);
    if (sleeve) {
      var t = sleeve === 1 ? 0.34 : 0.9;
      var sd = 'M' + x + ' 130 L' + (x + (hx - x) * t).toFixed(1) + ' ' + (130 + 78 * t).toFixed(1);
      s += line(sd, INK, 20) + line(sd, sleeveColor, 17);
    }
    // Held things stay upright however the arm is posed.
    if (hand) {
      var rad = angle * Math.PI / 180;
      var dx = hx - x, dy = 209 - 130;
      var px = x + dx * Math.cos(rad) - dy * Math.sin(rad);
      var py = 130 + dx * Math.sin(rad) + dy * Math.cos(rad);
      return '<g transform="rotate(' + angle + ' ' + x + ' 130)">' + s + '</g>' +
        '<g transform="translate(' + (px - 136).toFixed(1) + ' ' + (py - 208).toFixed(1) + ')">' + hand + ring(136, 209, 6, o.skin) + '</g>';
    }
    return '<g transform="rotate(' + angle + ' ' + x + ' 130)">' + s + '</g>';
  }

  function legs(o) {
    var l = 'M90 200 L89 338';
    var one = line(l, INK, 17) + line(l, o.skin, 14);
    return pair(one);
  }

  function body(o) {
    return path('M91 104 H109 V122 H91 Z', shade(o.skin, -0.08)) +
      path('M84 120 Q100 128 116 120 L126 128 L118 150 L116 182 L122 212 H78 L84 182 L82 150 L74 128 Z', o.skin) +
      // Base layer, so the character is always dressed.
      path('M86 132 L92 124 Q100 134 108 124 L114 132 L117 186 H83 Z', '#d9ccf5') +
      path('M82 184 H118 L123 226 H103 L100 214 L97 226 H77 Z', '#b9a6e8');
  }

  function face(o) {
    var s = ring(61, 80, 8, o.skin) + ring(139, 80, 8, o.skin) + ring(100, 74, 40, o.skin);
    [84, 116].forEach(function (x) {
      s += '<ellipse cx="' + x + '" cy="80" rx="8" ry="10" fill="#fff" stroke="' + INK + '" stroke-width="1.4"/>' +
        circle(x, 81, 6, o.eyes) + circle(x, 82, 3, INK) + circle(x + 2, 78, 2.2, '#fff') +
        line('M' + (x - 8) + ' 73 Q' + x + ' 66 ' + (x + 8) + ' 73', INK, 2.4) +
        line('M' + (x - 8) + ' 63 Q' + x + ' 59 ' + (x + 8) + ' 63', shade(o.skin, -0.45), 2.2);
    });
    s += circle(74, 94, 7, '#ff6f91', 'fill-opacity="0.35"') + circle(126, 94, 7, '#ff6f91', 'fill-opacity="0.35"') +
      line('M99 88 Q103 92 99 94', shade(o.skin, -0.35), 2);
    if (o.mouth === 'grin') s += path('M89 99 Q100 116 111 99 Z', '#b03a58') + path('M92 100 H108 L106 103 H94 Z', '#fff');
    else if (o.mouth === 'oh') s += '<ellipse cx="100" cy="103" rx="5" ry="6" fill="#b03a58" stroke="' + INK + '" stroke-width="1.4"/>';
    else s += line('M90 101 Q100 110 110 101', '#b03a58', 3);
    return s;
  }

  function svg(viewBox, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + viewBox + '">' + inner + '</svg>';
  }

  function renderDoll(o, poseId) {
    var pose = POSES.filter(function (p) { return p.id === poseId; })[0] || POSES[0];
    var has = function (slot) { return o[slot] && L.item(o[slot].id); };
    var acc = function (slot) { return has(slot) ? ACC[o[slot].id](o[slot].color) : ''; };
    var hair = has('hair') ? HAIR[o.hair.id](o.hair.color) : ['', ''];
    var upper = has('dress') ? DRESSES[o.dress.id] : has('top') ? TOPS[o.top.id] : null;
    var upperColor = has('dress') ? o.dress.color : has('top') ? o.top.color : null;
    var sleeve = upper ? upper.sleeve : 0;

    var s = acc('back') + hair[0] + legs(o) + body(o) +
      (has('shoes') ? pair(SHOES[o.shoes.id](o.shoes.color)) : '') +
      (has('bottom') ? BOTTOMS[o.bottom.id](o.bottom.color) : '') +
      (upper ? upper.body(upperColor) : '') +
      face(o) + acc('neck') + acc('face') + hair[1] + acc('head') +
      arm(o, -1, pose.l, sleeve, upperColor, '') +
      arm(o, 1, pose.r, sleeve, upperColor, acc('hand'));
    return svg('-10 -12 220 372', s);
  }

  var THUMB_BOX = { hair: '38 16 124 124', top: '58 108 84 96', bottom: '42 176 116 168', dress: '26 114 148 236',
    shoes: '62 268 76 86', head: '40 -14 120 120', face: '54 36 92 70', neck: '66 104 68 92', back: '10 70 180 260' };
  var HAND_BOX = { 'hand-balloon': '126 36 68 180', 'hand-umbrella': '84 68 104 170', 'hand-cocoa': '116 172 52 58',
    'hand-wand': '124 132 66 90', 'hand-teddy': '116 196 48 56', 'hand-guitar': '82 112 120 160' };

  function renderThumb(id, color) {
    var it = L.item(id);
    var c = color || it.color;
    var inner, box = THUMB_BOX[it.slot];
    if (it.slot === 'hair') {
      var h = HAIR[id](c);
      inner = h[0] + ring(100, 74, 40, '#f5c6a0') + h[1];
      if (id === 'hair-mermaid' || id === 'hair-braids') box = '24 18 152 198';
      else box = '42 14 136 140';
    } else if (it.slot === 'top') inner = TOPS[id].body(c) + thumbSleeves(TOPS[id].sleeve, c);
    else if (it.slot === 'dress') inner = DRESSES[id].body(c) + thumbSleeves(DRESSES[id].sleeve, c);
    else if (it.slot === 'bottom') inner = BOTTOMS[id](c);
    else if (it.slot === 'shoes') inner = pair(SHOES[id](c));
    else {
      inner = ACC[id](c);
      if (it.slot === 'hand') box = HAND_BOX[id];
    }
    return svg(box, inner);
  }
  function thumbSleeves(len, c) {
    if (!len) return '';
    var end = len === 1 ? 'L72 154' : 'L66 196';
    return pair(line('M77 130 ' + end, INK, 18) + line('M77 130 ' + end, c, 15));
  }

  var api = { POSES: POSES, renderDoll: renderDoll, renderThumb: renderThumb };
  if (typeof module !== 'undefined') module.exports = api; else root.RS_ART = api;
})(this);
