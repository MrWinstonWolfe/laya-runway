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

  // ---- more hair ----
  var CAP = 'M100 28 C60 28 56 62 60 92 L140 92 C144 62 140 28 100 28 Z';
  HAIR['hair-afro'] = function (c) {
    var puffs = [[100, 40, 34], [68, 52, 26], [132, 52, 26], [54, 78, 24], [146, 78, 24], [62, 102, 20], [138, 102, 20]];
    return [puffs.map(function (p) { return ring(p[0], p[1], p[2], c); }).join('') + circle(100, 60, 40, c), path('M62 66 C64 40 82 30 100 30 C118 30 136 40 138 66 C122 46 78 46 62 66 Z', c)];
  };
  HAIR['hair-topbun'] = function (c) { return [ring(100, 22, 19, c) + path(CAP, c), path('M60 74 C58 40 78 30 100 30 C122 30 142 40 140 74 C126 50 112 44 100 44 C86 44 72 52 60 74 Z', c) + line('M86 34 Q100 40 114 34', '#ff5fa2', 6)]; };
  HAIR['hair-twin'] = function (c) {
    var tail = pair(path('M66 48 C28 48 24 90 34 120 C40 138 30 152 22 158 C52 166 62 138 54 112 C48 88 56 70 72 62 Z', c) + ring(64, 52, 7, '#ffd23f'));
    return [path(CAP, c) + tail, path(FRINGE, c)];
  };
  HAIR['hair-sidebraid'] = function (c) {
    var br = '';
    for (var i = 0; i < 6; i++) br += ring(66 + i, 100 + i * 15, 12 - i * 0.8, c);
    return [path(CAP, c), path(FRINGE, c) + br + ring(72, 188, 5, '#52c46b') + path('M67 192 L70 206 L79 193 Z', c)];
  };
  HAIR['hair-lob'] = function (c) { return [path('M100 26 C58 26 52 66 56 92 C62 108 46 120 56 136 C72 150 90 140 88 124 L112 124 C110 140 128 150 144 136 C154 120 138 108 144 92 C148 66 142 26 100 26 Z', c), path('M60 76 C56 40 78 28 102 28 C124 28 144 42 140 76 C128 50 112 44 96 44 C90 58 76 70 60 76 Z', c)]; };
  HAIR['hair-straight'] = function (c) { return [path('M100 26 C58 26 54 60 54 90 L52 182 H84 L86 108 L114 108 L116 182 H148 L146 90 C146 60 142 26 100 26 Z', c), path('M60 70 C58 38 78 28 100 28 C122 28 142 38 140 70 C130 62 70 62 60 70 Z', c)]; };
  HAIR['hair-bow'] = function (c) { var h = HAIR['hair-long'](c); return [h[0], h[1] + path('M100 32 L76 18 Q70 34 76 46 Z M100 32 L124 18 Q130 34 124 46 Z', '#ff5fa2') + ring(100, 32, 6, '#ff5fa2')]; };
  HAIR['hair-spikes'] = function (c) { return [path('M62 92 L50 70 L62 68 L52 42 L72 46 L70 18 L90 34 L102 4 L114 34 L134 18 L130 46 L150 42 L138 68 L150 70 L138 92 Z', c), path('M60 72 L66 40 L80 54 L88 30 L100 50 L114 30 L120 54 L136 42 L140 72 C120 52 80 52 60 72 Z', c)]; };
  HAIR['hair-rainbow'] = function (c) {
    var h = HAIR['hair-long'](c);
    var s = '';
    ['#ff9138', '#ffd23f', '#52c46b', '#3d8bfd', '#8b5cf6'].forEach(function (col, i) {
      s += line('M' + (62 + i * 1) + ' ' + (82 + i * 16) + ' q4 8 0 18 M' + (138 - i) + ' ' + (82 + i * 16) + ' q-4 8 0 18', col, 9);
    });
    return [h[0] + s, h[1] + line('M70 48 Q100 28 130 48', '#ffd23f', 4)];
  };

  // ---- more tops ----
  TOPS['top-hoodie'] = { sleeve: 2, body: function (c) { var d = shade(c, -0.2); return path('M76 118 Q100 148 124 118 L120 108 Q100 124 80 108 Z', d) + path(TORSO, c) + line('M84 121 Q100 142 116 121', d, 6) + path('M86 164 H114 L120 188 H80 Z', d) + line('M94 134 V154 M106 134 V154', '#fff', 2); } };
  TOPS['top-stripes'] = { sleeve: 1, body: function (c) { return path(TORSO, '#ffffff') + [138, 154, 170, 184].map(function (y) { return line('M81 ' + y + ' H119', c, 7); }).join(''); } };
  TOPS['top-crop'] = { sleeve: 0, body: function (c) { return path('M86 121 Q100 134 114 121 L122 125 L118 150 L119 168 H81 L82 150 L78 125 Z', c) + star(100, 150, 9, '#fff'); } };
  TOPS['top-hero'] = { sleeve: 1, body: function (c) { return path(TORSO, c) + path('M84 140 H116 L100 168 Z', '#ffd23f') + star(100, 150, 8, '#e8323f') + path('M80 180 H120 V190 H80 Z', '#ffd23f'); } };
  TOPS['top-pirate'] = { sleeve: 2, body: function (c) { return path(TORSO, c) + path('M84 130 L96 190 H80 L78 148 Z M116 130 L104 190 H120 L122 148 Z', '#2b2b35') + line('M94 134 L106 144 M106 134 L94 144 M95 146 L105 156', '#8a5a3b', 2) + path('M80 180 H120 V192 H80 Z', '#e8323f'); } };
  TOPS['top-cowboy'] = { sleeve: 2, body: function (c) { var d = shade(c, 0.45); return path(TORSO, c) + line('M90 130 V188 M110 130 V188 M80 148 H120 M80 168 H120', d, 3) + path('M84 120 L100 136 L90 142 Z M116 120 L100 136 L110 142 Z', d) + circle(100, 156, 2.5, '#fff') + circle(100, 172, 2.5, '#fff'); } };

  // ---- more bottoms ----
  BOTTOMS['bot-leggings'] = function (c) { return path('M81 184 H119 L121 212 L112 322 H101 L100 222 L99 322 H88 L79 212 Z', c) + line('M86 200 L92 316 M114 200 L108 316', shade(c, 0.4), 2); };
  BOTTOMS['bot-longskirt'] = function (c) { return path('M80 184 H120 L142 318 Q100 332 58 318 Z', c) + line('M90 192 L78 320 M110 192 L122 320 M100 192 V324', shade(c, -0.2), 2) + line('M64 300 Q100 312 136 300', shade(c, 0.45), 4); };
  BOTTOMS['bot-cargo'] = function (c) { return path(TROUSERS, c) + path('M76 246 H92 V270 H77 Z M108 246 H124 L123 270 H108 Z', shade(c, -0.18)) + line('M80 192 H120', shade(c, -0.35), 4); };
  BOTTOMS['bot-denim'] = function (c) { return path('M80 184 H120 L130 244 H70 Z', c) + line('M100 190 V242', shade(c, 0.4), 2) + line('M80 192 H120', shade(c, -0.3), 4) + circle(100, 192, 3, '#ffd23f') + line('M72 240 H128', shade(c, 0.45), 2); };
  BOTTOMS['bot-flares'] = function (c) { return path('M80 184 H120 L122 220 L118 260 L134 330 H104 L100 236 L96 330 H66 L82 260 L78 220 Z', c) + sparkles(c, [[88, 214], [112, 250, 3], [84, 300], [116, 310], [98, 198, 3]]); };

  // ---- more dresses ----
  function skirt(c, len, wide) { return path('M82 180 H118 L' + (100 + wide) + ' ' + len + ' Q100 ' + (len + 12) + ' ' + (100 - wide) + ' ' + len + ' Z', c); }
  function belt(c) { return path('M80 178 H120 V190 H80 Z', c); }
  DRESSES['dress-rainbow'] = { sleeve: 1, body: function (c) {
    var cols = ['#8b5cf6', '#3d8bfd', '#52c46b', '#ffd23f', '#ff9138'];
    return path(BODICE, c) + cols.map(function (col, i) { return skirt(col, 282 - i * 18, 52 - i * 7); }).join('') + belt('#fff') + star(100, 150, 9, '#ffd23f');
  } };
  DRESSES['dress-princess'] = { sleeve: 1, body: function (c) { var d = shade(c, 0.4); return skirt(c, 326, 68) + path('M82 188 Q40 250 46 274 Q70 250 100 270 Q130 250 154 274 Q160 250 118 188 Z', d) + path(BODICE, c) + pair(ring(80, 132, 11, d)) + belt('#ffd23f') + flower(100, 184, 5, '#fff') + sparkles(c, [[60, 300], [100, 292], [136, 310], [84, 316, 3]]); } };
  DRESSES['dress-ballet'] = { sleeve: 0, body: function (c) { return path('M82 184 L36 222 Q50 238 62 228 Q74 244 88 232 Q100 246 112 232 Q126 244 138 228 Q150 238 164 222 L118 184 Z', shade(c, 0.45)) + path('M82 184 L52 214 Q76 232 100 220 Q124 232 148 214 L118 184 Z', c, 'fill-opacity="0.85"') + path(VEST, c) + belt(shade(c, -0.15)) + line('M88 140 Q100 150 112 140', '#fff', 2.5); } };
  DRESSES['dress-pumpkin'] = { sleeve: 1, body: function (c) { return path(BODICE, '#2b2b35') + path('M82 180 H118 C164 190 164 262 126 264 Q100 276 74 264 C36 262 36 190 82 180 Z', c) + line('M92 186 Q70 224 86 264 M108 186 Q130 224 114 264', shade(c, -0.25), 2.5) + path('M80 206 l10 -13 l10 13 Z M102 206 l10 -13 l10 13 Z M80 226 q20 24 40 0 Z', '#ffe27a') + path('M84 176 L100 190 L116 176 Z', '#3f7d3a'); } };
  DRESSES['dress-candy'] = { sleeve: 1, body: function (c) { return path(BODICE, '#ffffff') + skirt(c, 262, 48) + [[78, 214, '#ffd23f'], [102, 236, '#2fc4c9'], [126, 216, '#8b5cf6'], [92, 196, '#fff'], [130, 248, '#fff'], [72, 248, '#52c46b']].map(function (p) { return ring(p[0], p[1], 6, p[2]); }).join('') + line('M90 134 L110 170 M110 134 L90 170', c, 5) + belt('#2fc4c9'); } };
  DRESSES['dress-hero'] = { sleeve: 2, body: function (c) { return path(TORSO, c) + path('M80 184 H120 L121 212 L112 300 H101 L100 222 L99 300 H88 L79 212 Z', c) + path('M84 184 H116 L100 214 Z', '#3d8bfd') + belt('#ffd23f') + path('M82 138 H118 L100 170 Z', '#ffd23f') + star(100, 150, 9, c) + path('M86 278 H100 V322 H85 Z M100 278 H114 L115 322 H100 Z', '#3d8bfd'); } };
  DRESSES['dress-disco'] = { sleeve: 2, body: function (c) { return path(TORSO, c) + path('M80 184 H120 L122 220 L118 262 L134 330 H104 L100 236 L96 330 H66 L82 262 L78 220 Z', c) + path('M90 122 L100 162 L110 122 Q100 132 90 122 Z', '#ffd9b0', 'fill-opacity="0.6"') + belt('#b9c1cf') + sparkles(c, [[86, 146], [114, 160, 3], [92, 204], [108, 236], [82, 288], [120, 300], [96, 172, 3], [110, 196, 3]]); } };
  DRESSES['dress-coat'] = { sleeve: 2, body: function (c) { var d = shade(c, -0.2); return path('M84 118 L116 118 L132 128 L122 150 L134 268 H66 L78 150 L68 128 Z', c) + line('M100 134 V266', d, 3) + path('M80 116 Q100 140 120 116 L122 128 Q100 156 78 128 Z', '#ffffff') + path('M64 260 H136 V274 H64 Z', '#ffffff') + [166, 188, 210].map(function (y) { return ring(92, y, 3.5, '#ffd23f') + ring(108, y, 3.5, '#ffd23f'); }).join('') + line('M80 182 H120', d, 6); } };
  DRESSES['dress-tropical'] = { sleeve: 0, body: function (c) { return path(VEST, c) + path('M82 180 H118 L134 286 Q120 292 110 280 L100 250 Q80 280 62 272 Z', c) + [[92, 150], [112, 170], [80, 250], [118, 262], [96, 214]].map(function (p) { return flower(p[0], p[1], 4.5, '#ff9138'); }).join('') + belt('#52c46b'); } };
  DRESSES['dress-witch'] = { sleeve: 2, body: function (c) { return path(BODICE, c) + path('M82 180 H118 L148 288 L132 272 L120 294 L108 272 L96 296 L84 272 L70 290 L52 276 Z', c) + belt('#8b5cf6') + path('M94 178 H106 V190 H94 Z', '#ffd23f') + sparkles('#8b5cf6', [[86, 220], [112, 244], [96, 262, 3], [100, 150]]); } };
  DRESSES['dress-cowgirl'] = { sleeve: 1, body: function (c) { var d = shade(c, 0.4); return path(BODICE, '#ffffff') + path('M86 122 L92 186 H80 L78 130 Z M114 122 L108 186 H120 L122 130 Z', c) + skirt(c, 258, 46) + [60, 74, 88, 102, 116, 130, 144].map(function (x) { return line('M' + x + ' 258 v16', c, 3); }).join('') + line('M62 250 Q100 262 138 250', d, 3) + belt('#2b2b35') + star(100, 184, 7, '#ffd23f'); } };
  DRESSES['dress-phoenix'] = { sleeve: 0, body: function (c) { return path('M82 180 H118 C146 220 156 290 172 340 L148 322 L138 344 L120 324 L100 346 L80 324 L62 344 L52 322 L28 340 C44 290 54 220 82 180 Z', c) + path('M84 186 C76 250 66 290 60 322 L78 300 L88 326 L100 296 L112 326 L122 300 L140 322 C134 290 124 250 116 186 Z', '#ff9138') + path('M90 188 C86 240 82 270 80 296 L92 278 L100 302 L108 278 L120 296 C118 270 114 240 110 188 Z', '#ffd23f') + path(VEST, c) + belt('#ffd23f') + sparkles(c, [[92, 146], [110, 162, 3], [100, 210, 5]]); } };

  // ---- more shoes (left foot) ----
  SHOES['shoe-skates'] = function (c) { return path('M80 308 H98 L98 336 H72 Q68 326 80 322 Z', c) + line('M83 314 H95 M83 322 H95', '#fff', 2) + line('M72 340 H99', '#6b6f7c', 4) + ring(77, 346, 5, '#ffd23f') + ring(93, 346, 5, '#ffd23f'); };
  SHOES['shoe-cowboy'] = function (c) { return path('M80 288 L89 296 L99 288 L98 340 H88 L86 334 Q80 346 66 344 Q70 334 82 330 Z', c) + line('M83 302 Q89 312 96 302 M84 312 Q89 320 94 312', shade(c, 0.45), 2); };
  SHOES['shoe-ballet'] = function (c) { return line('M83 312 L96 326 M96 312 L83 326 M84 300 L95 312', c, 2.5) + path('M82 330 Q90 336 97 330 L98 344 Q90 350 76 346 Q74 336 82 330 Z', c); };
  SHOES['shoe-wellies'] = function (c) { return path('M80 284 H100 L99 344 Q94 348 72 346 Q68 332 81 328 Z', c) + line('M80 292 H100', shade(c, -0.3), 5) + line('M72 343 H97', shade(c, -0.35), 5) + line('M85 298 V322', shade(c, 0.6), 3); };
  SHOES['shoe-platform'] = function (c) { return path('M82 318 H98 L98 334 H74 Q72 326 82 324 Z', c) + path('M72 334 H99 V348 H72 Z', shade(c, -0.3)) + line('M74 340 H97', shade(c, 0.4), 2) + star(89, 326, 4, '#fff'); };
  SHOES['shoe-pirate'] = function (c) { return path('M80 280 H99 L98 342 Q96 347 90 346 H72 Q69 336 81 332 Z', c) + path('M76 280 H103 V292 H76 Z', shade(c, 0.25)) + path('M84 314 H96 V326 H84 Z', '#ffd23f') + path('M87 317 H93 V323 H87 Z', c); };

  // ---- more extras ----
  ACC['head-bow'] = function (c) { return path('M100 38 L66 16 Q56 38 66 58 Z M100 38 L134 16 Q144 38 134 58 Z', c) + ring(100, 38, 10, shade(c, -0.15)); };
  ACC['head-catears'] = function (c) { return line('M64 52 Q100 24 136 52', c, 5) + pair(path('M64 48 L62 10 L92 34 Z', c) + path('M69 40 L68 21 L83 34 Z', '#ff9ecb')); };
  ACC['head-unicorn'] = function (c) { return line('M64 52 Q100 24 136 52', '#ff9ecb', 5) + path('M90 38 L100 -8 L110 38 Z', c) + line('M93 26 L108 20 M96 14 L105 10', '#ff5fa2', 2) + pair(path('M70 42 L68 22 L84 34 Z', '#fff')) + flower(84, 38, 5, '#8b5cf6') + flower(116, 38, 5, '#2fc4c9'); };
  ACC['head-witch'] = function (c) { return '<ellipse cx="100" cy="46" rx="60" ry="11" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>' + path('M70 44 L96 -10 Q112 -12 128 2 Q110 0 112 8 L130 44 Q100 52 70 44 Z', c) + path('M74 34 Q100 42 126 34 L130 44 Q100 52 70 44 Z', '#8b5cf6') + path('M94 36 H106 V47 H94 Z', '#ffd23f'); };
  ACC['head-cowboy'] = function (c) { return path('M36 36 Q50 60 100 52 Q150 60 164 36 Q152 46 130 42 L70 42 Q48 46 36 36 Z', c) + path('M70 46 C68 6 86 4 100 16 C114 4 132 6 130 46 Q100 56 70 46 Z', c) + line('M71 40 Q100 50 129 40', shade(c, -0.35), 5) + star(100, 45, 6, '#ffd23f'); };
  ACC['head-pirate'] = function (c) { return path('M44 48 Q56 12 100 8 Q144 12 156 48 Q128 36 100 40 Q72 36 44 48 Z', c) + line('M50 45 Q100 28 150 45', '#ffd23f', 3) + circle(100, 22, 7, '#fff') + circle(97, 21, 1.6, INK) + circle(103, 21, 1.6, INK) + line('M90 30 L110 36 M110 30 L90 36', '#fff', 2.5); };
  ACC['face-hearts'] = function (c) { var h = 'M82 92 C62 80 66 66 74 68 C80 68 82 74 82 74 C82 74 84 68 90 68 C98 66 102 80 82 92 Z'; return pair(path(h, c, 'fill-opacity="0.8"')) + line('M94 74 Q100 70 106 74', INK, 2.5); };
  ACC['face-hero'] = function (c) { return path('M60 68 Q82 58 100 72 Q118 58 140 68 Q138 96 116 92 Q106 90 100 82 Q94 90 84 92 Q62 96 60 68 Z M74 80 a10 9 0 1 0 20 0 a10 9 0 1 0 -20 0 Z M106 80 a10 9 0 1 0 20 0 a10 9 0 1 0 -20 0 Z', c, 'fill-rule="evenodd"'); };
  ACC['neck-heart'] = function (c) { return line('M86 122 Q100 148 114 122', '#d9a520', 2) + path('M100 156 C86 146 90 136 96 138 C99 138 100 142 100 142 C100 142 101 138 104 138 C110 136 114 146 100 156 Z', c); };
  ACC['neck-lei'] = function (c) { var s = ''; for (var i = 0; i <= 8; i++) { var t = i / 8; s += flower(78 + 44 * t, 122 + 110 * t * (1 - t), 4.5, i % 2 ? '#fff' : c); } return s; };
  ACC['hand-bag'] = function (c) { return line('M126 228 C124 200 148 200 146 228', shade(c, -0.3), 4) + path('M118 224 H154 L158 254 H114 Z', c) + star(136, 240, 7, '#fff'); };
  ACC['hand-icecream'] = function (c) { return path('M126 200 L146 200 L136 232 Z', '#e8b06a') + ring(136, 190, 13, c) + ring(136, 172, 11, '#fff3c4') + circle(136, 160, 4, '#e8323f'); };
  ACC['hand-bouquet'] = function (c) { return path('M122 190 L150 190 L136 230 Z', '#ffffff') + line('M128 190 L132 178 M144 190 L140 178', '#3e9b52', 4) + flower(124, 182, 8, c) + flower(148, 182, 8, '#ffd23f') + flower(136, 170, 9, '#8b5cf6'); };
  ACC['hand-mic'] = function (c) { return line('M136 222 L146 188', '#2b2b35', 9) + ring(149, 179, 11, c) + line('M142 176 L156 182 M145 171 L154 188', shade(c, 0.5), 1.5); };
  ACC['hand-lolly'] = function (c) { return line('M136 224 L150 170', '#fff', 5) + ring(154, 156, 19, c) + line('M154 156 m-12 0 a12 12 0 1 1 12 12 a7 7 0 1 1 0 -14', '#fff', 4); };
  ACC['hand-spyglass'] = function (c) { return '<g transform="rotate(-40 136 208)">' + path('M122 200 H146 V216 H122 Z', '#8a5a3b') + path('M146 202 H166 V214 H146 Z', c) + path('M166 198 H178 V218 H166 Z', c) + '</g>'; };
  ACC['back-backpack'] = function (c) { return path('M62 138 Q100 118 138 138 L142 204 Q100 220 58 204 Z', c) + pair(path('M60 168 H74 V198 H60 Z', shade(c, -0.2))) + line('M84 132 Q100 112 116 132', shade(c, -0.3), 6); };
  ACC['back-butterfly'] = function (c) { var w = path('M92 144 C66 64 8 70 14 120 C18 152 56 164 92 160 C54 166 24 204 48 228 C76 248 94 200 96 170 Z', c) + circle(40, 112, 11, '#ffd23f') + circle(56, 210, 8, '#2fc4c9') + circle(64, 134, 6, '#fff'); return pair(w); };

  // ---- pets, drawn around (0, 0) with their feet at y = 24 ----
  function eyes(y, gap) { return circle(-gap, y, 3, INK) + circle(gap, y, 3, INK) + circle(-gap + 1, y - 1, 1, '#fff') + circle(gap + 1, y - 1, 1, '#fff'); }
  function sitting(c, head) { return ring(0, 10, 14, c) + ring(-9, 21, 5, c) + ring(9, 21, 5, c) + head; }
  var PETS = {
    'pet-puppy': function (c) { var d = shade(c, -0.3); return line('M12 12 q14 -2 14 -16', c, 6) + sitting(c, ring(0, -10, 15, c) + '<ellipse cx="-15" cy="-8" rx="6" ry="13" fill="' + d + '"/><ellipse cx="15" cy="-8" rx="6" ry="13" fill="' + d + '"/>' + circle(0, -3, 8, shade(c, 0.5)) + eyes(-13, 6) + circle(0, -5, 3, INK) + path('M-2 1 Q0 8 3 1 Z', '#ff6f91')); },
    'pet-kitten': function (c) { return line('M12 18 q18 0 14 -22', c, 6) + sitting(c, path('M-15 -14 L-14 -32 L-3 -23 Z M15 -14 L14 -32 L3 -23 Z', c) + ring(0, -10, 15, c) + eyes(-12, 6) + path('M-3 -6 H3 L0 -3 Z', '#ff6f91') + line('M-8 -4 L-19 -6 M-8 -2 L-18 1 M8 -4 L19 -6 M8 -2 L18 1', INK, 1)); },
    'pet-bunny': function (c) { return sitting(c, '<ellipse cx="-7" cy="-32" rx="5" ry="16" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="7" cy="-32" rx="5" ry="16" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>' + line('M-7 -40 v14 M7 -40 v14', '#ff9ecb', 3) + ring(0, -9, 14, c) + eyes(-11, 5) + circle(0, -5, 2.5, '#ff6f91')) + ring(15, 16, 5, '#fff'); },
    'pet-penguin': function (c) { return '<ellipse cx="0" cy="0" rx="18" ry="24" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="0" cy="6" rx="11" ry="16" fill="#fff"/>' + circle(-6, -10, 6, '#fff') + circle(6, -10, 6, '#fff') + eyes(-10, 6) + path('M-4 -4 H4 L0 3 Z', '#ff9138') + path('M-14 24 h10 l-5 -5 Z M14 24 h-10 l5 -5 Z', '#ff9138') + path('M-17 -4 L-26 12 L-16 10 Z M17 -4 L26 12 L16 10 Z', c); },
    'pet-parrot': function (c) { return line('M-4 14 L-12 34 M2 14 L-4 34', '#3d8bfd', 5) + '<ellipse cx="0" cy="4" rx="13" ry="18" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>' + ring(0, -16, 12, c) + circle(3, -18, 5, '#fff') + circle(4, -18, 2.5, INK) + path('M9 -18 Q22 -14 12 -6 Q12 -12 8 -12 Z', '#ffd23f') + path('M-10 -2 Q-18 14 -6 18 Q2 10 -2 0 Z', '#52c46b') + line('M-8 24 H10', '#8a5a3b', 4); },
    'pet-turtle': function (c) { return ring(-14, 20, 5, '#9be08f') + ring(12, 20, 5, '#9be08f') + ring(21, 6, 10, '#9be08f') + circle(24, 4, 2, INK) + path('M-24 20 C-24 -12 18 -12 18 20 Z', c) + line('M-12 2 L-3 -4 L6 2 L2 13 L-8 13 Z M-12 2 L-20 10 M6 2 L14 10', shade(c, -0.3), 2); },
    'pet-fish': function (c) { return '<ellipse cx="0" cy="2" rx="24" ry="22" fill="#cdeeff" fill-opacity="0.75" stroke="' + INK + '" stroke-width="1.6"/>' + line('M-14 -18 H14', INK, 4) + '<ellipse cx="2" cy="4" rx="11" ry="7" fill="' + c + '"/>' + path('M-7 4 L-18 -4 V12 Z', c) + circle(8, 2, 2, INK) + circle(12, -9, 2, '#fff') + circle(6, -13, 1.5, '#fff') + path('M-18 16 Q0 26 18 16 Z', '#ffd23f'); },
    'pet-hamster': function (c) { return ring(-11, -12, 7, c) + ring(11, -12, 7, c) + '<ellipse cx="0" cy="6" rx="19" ry="18" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="0" cy="12" rx="11" ry="10" fill="#fff"/>' + eyes(-2, 7) + circle(0, 3, 2.5, '#ff6f91') + ring(-6, 12, 3.5, c) + ring(6, 12, 3.5, c); },
    'pet-panda': function (c) { var k = '#2b2b35'; return ring(0, 10, 15, c) + ring(-11, 20, 6, k) + ring(11, 20, 6, k) + ring(-12, -23, 7, k) + ring(12, -23, 7, k) + ring(0, -10, 16, c) + '<ellipse cx="-6" cy="-11" rx="5" ry="6" fill="' + k + '"/><ellipse cx="6" cy="-11" rx="5" ry="6" fill="' + k + '"/>' + circle(-5, -12, 1.8, '#fff') + circle(5, -12, 1.8, '#fff') + circle(0, -3, 2.5, k); },
    'pet-fox': function (c) { return path('M10 16 Q34 16 28 -14 Q18 0 8 8 Z', c) + circle(27, -10, 4, '#fff') + sitting(c, path('M-16 -12 L-17 -34 L-3 -22 Z M16 -12 L17 -34 L3 -22 Z', c) + path('M-19 -14 Q0 -32 19 -14 L0 4 Z', c) + path('M-12 -8 Q0 -2 12 -8 L0 4 Z', '#fff') + eyes(-14, 7) + circle(0, 2, 2.5, INK)); },
    'pet-unicorn': function (c) { return line('M-20 4 q-14 4 -12 20', '#ff9ecb', 7) + line('M-12 8 V22 M-2 10 V22 M8 10 V22', c, 7) + '<ellipse cx="-3" cy="6" rx="18" ry="11" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>' + ring(14, -10, 11, c) + path('M14 -20 L22 -36 L22 -18 Z', '#ffd23f') + line('M6 -18 q-10 4 -8 16', '#8b5cf6', 6) + line('M10 -20 q-12 2 -12 12', '#ff5fa2', 4) + circle(17, -11, 2.5, INK) + circle(22, -5, 1.5, '#ff6f91'); },
    'pet-dragon': function (c) { var d = shade(c, 0.45); return path('M-10 2 L-32 -18 L-24 0 L-32 6 L-18 8 L-22 18 Z M10 2 L32 -18 L24 0 L32 6 L18 8 L22 18 Z', d) + path('M8 18 Q28 28 30 12 L34 18 Q32 34 6 24 Z', c) + sitting(c, ring(0, -10, 15, c) + path('M-10 -22 L-12 -34 L-3 -25 Z M10 -22 L12 -34 L3 -25 Z', '#ffd23f') + eyes(-13, 6) + circle(-3, -4, 1.3, INK) + circle(3, -4, 1.3, INK)) + '<ellipse cx="0" cy="12" rx="7" ry="9" fill="' + d + '"/>'; }
  };
  function petAt(o) { return '<g class="pet" transform="translate(190 316) scale(1.15)">' + PETS[o.pet.id](o.pet.color) + '</g>'; }


  // ---- the big collection: built from shapes plus patterns ----
  var HEMS = { mini: [252, 44], midi: [284, 50], maxi: [332, 64] };
  function heart(x, y, r, f) { return '<path d="M' + x + ' ' + (y + r) + ' C' + (x - 2 * r) + ' ' + (y - r / 2) + ' ' + (x - r / 2) + ' ' + (y - r * 1.6) + ' ' + x + ' ' + (y - r / 3) + ' C' + (x + r / 2) + ' ' + (y - r * 1.6) + ' ' + (x + 2 * r) + ' ' + (y - r / 2) + ' ' + x + ' ' + (y + r) + ' Z" fill="' + f + '"/>'; }
  // Points that sit inside a skirt running from the waist to the hem.
  function spread(len, wide) {
    var pts = [];
    for (var row = 0, y = 202; y < len - 10; row++, y += 22) {
      var half = 18 + (wide - 26) * (y - 182) / (len - 182);
      for (var x = 100 - half + (row % 2 ? 12 : 3); x <= 100 + half - 3; x += 22) pts.push([Math.round(x), y]);
    }
    return pts;
  }
  function across(y, len, wide) { var h = 18 + (wide - 18) * (y - 182) / (len - 182); return [100 - h + 2, 100 + h - 2]; }
  var PATTERNS = {
    dots: function (c, pts) { return pts.map(function (p) { return circle(p[0], p[1], 4, '#fff'); }).join(''); },
    hearts: function (c, pts) { return pts.map(function (p) { return heart(p[0], p[1], 5, shade(c, 0.7)); }).join(''); },
    stars: function (c, pts) { return pts.map(function (p, i) { return star(p[0], p[1], i % 3 ? 3.5 : 6, '#ffe27a'); }).join(''); },
    flowers: function (c, pts) { return pts.filter(function (p, i) { return i % 2 === 0; }).map(function (p) { return flower(p[0], p[1], 5, '#fff'); }).join(''); },
    sequins: function (c, pts) { return sparkles(c, pts) + pts.map(function (p) { return circle(p[0] + 9, p[1] + 9, 1.8, shade(c, 0.6)); }).join(''); },
    spots: function (c, pts) { return pts.map(function (p, i) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (6 + i % 3 * 2) + '" ry="' + (5 + i % 2 * 2) + '" fill="#2b2b35"/>'; }).join(''); },
    cherries: function (c, pts) { return pts.filter(function (p, i) { return i % 2 === 0; }).map(function (p) { return line('M' + (p[0] - 4) + ' ' + p[1] + ' L' + p[0] + ' ' + (p[1] - 8) + ' L' + (p[0] + 4) + ' ' + p[1], '#3e9b52', 1.5) + circle(p[0] - 4, p[1] + 2, 3.5, '#e8323f') + circle(p[0] + 4, p[1] + 2, 3.5, '#e8323f'); }).join(''); },
    moons: function (c, pts) { return pts.filter(function (p, i) { return i % 2 === 0; }).map(function (p) { return '<path d="M' + p[0] + ' ' + (p[1] - 6) + ' a6 6 0 1 0 5 9 a5 5 0 0 1 -5 -9 Z" fill="#ffe27a"/>'; }).join(''); },
    snow: function (c, pts) { return pts.map(function (p) { return line('M' + (p[0] - 4) + ' ' + p[1] + ' h8 M' + p[0] + ' ' + (p[1] - 4) + ' v8 M' + (p[0] - 3) + ' ' + (p[1] - 3) + ' l6 6 M' + (p[0] + 3) + ' ' + (p[1] - 3) + ' l-6 6', '#fff', 1.4); }).join(''); },
    butterflies: function (c, pts) { return pts.filter(function (p, i) { return i % 2 === 0; }).map(function (p) { var w = shade(c, 0.75); return circle(p[0] - 4, p[1] - 2, 4, w) + circle(p[0] + 4, p[1] - 2, 4, w) + circle(p[0] - 3, p[1] + 4, 2.5, w) + circle(p[0] + 3, p[1] + 4, 2.5, w) + line('M' + p[0] + ' ' + (p[1] - 4) + ' v10', INK, 1.5); }).join(''); },
    stripes: function (c, pts, len, wide) { var s = ''; for (var y = 204; y < len - 6; y += 18) { var a = across(y, len, wide); s += line('M' + a[0] + ' ' + y + ' H' + a[1], '#fff', 6); } return s; },
    zigzag: function (c, pts, len, wide) { var s = ''; [208, 232].forEach(function (y) { var a = across(y, len, wide); var d = 'M' + a[0] + ' ' + y; for (var x = a[0] + 9, up = true; x < a[1]; x += 9, up = !up) d += ' L' + x + ' ' + (up ? y - 8 : y); s += line(d, shade(c, 0.6), 3); }); return s; },
    tiers: function (c, pts, len, wide) { return [210, 236, 260].map(function (y) { var a = across(y, len, wide); return line('M' + a[0] + ' ' + y + ' Q100 ' + (y + 12) + ' ' + a[1] + ' ' + y, shade(c, 0.45), 6); }).join(''); },
    stripe: function (c, pts, len, wide) { var a = across(len - 8, len, wide); return line('M' + a[0] + ' ' + (len - 8) + ' Q100 ' + (len + 3) + ' ' + a[1] + ' ' + (len - 8), '#3d8bfd', 5) + line('M92 190 L84 248 M108 190 L116 248', shade(c, -0.2), 2); },
    sailor: function () { return path('M84 120 L100 148 L116 120 L124 130 L106 156 H94 L76 130 Z', '#ffffff') + path('M94 148 L106 148 L110 166 L100 158 L90 166 Z', '#e8323f') + line('M68 244 Q100 254 132 244', '#fff', 4); },
    sash: function (c) { return path('M78 176 H122 V192 H78 Z', shade(c, 0.5)) + path('M112 190 L132 262 L120 258 L114 270 L104 192 Z', shade(c, 0.5)) + flower(112, 184, 6, '#fff'); },
    bolt: function () { return path('M108 134 L86 196 H100 L90 244 L120 182 H104 L116 134 Z', '#ffd23f'); },
    pinafore: function (c) { return path('M84 122 Q100 132 116 122 L122 130 L120 150 H80 L78 130 Z', '#ffffff') + path('M88 146 H112 L116 184 H84 Z', c) + line('M90 148 L84 124 M110 148 L116 124', c, 6) + circle(90, 150, 3, '#ffd23f') + circle(110, 150, 3, '#ffd23f'); },
    pockets: function (c) { var d = shade(c, -0.2); return path('M80 208 H96 V230 H80 Z M104 208 H120 V230 H104 Z', d) + path('M80 178 H120 V190 H80 Z', '#8a5a3b') + line('M100 130 V176', d, 2) + circle(100, 146, 2.5, '#fff') + circle(100, 162, 2.5, '#fff'); },
    rainbowhem: function (c, pts, len, wide) { return ['#ffd23f', '#52c46b', '#3d8bfd'].map(function (col, i) { var y = len - 8 - i * 15; var a = across(y, len, wide); return line('M' + a[0] + ' ' + y + ' Q100 ' + (y + 11) + ' ' + a[1] + ' ' + y, col, 9); }).join('') + star(100, 154, 10, '#ffd23f'); }
  };
  function madeDress(hem, pattern, sleeve) {
    var len = HEMS[hem][0], wide = HEMS[hem][1];
    return { sleeve: sleeve, body: function (c) {
      return path(sleeve === 2 ? TORSO : BODICE, c) + skirt(c, len, wide) + belt(shade(c, -0.2)) + PATTERNS[pattern](c, spread(len, wide), len, wide);
    } };
  }
  var TOP_ART = {
    heart: function (c) { return heart(100, 154, 13, '#e8323f'); },
    flowers: function (c) { return [[88, 142], [112, 156], [94, 176]].map(function (p) { return flower(p[0], p[1], 5, '#fff'); }).join(''); },
    dots: function () { return [[88, 140], [112, 142], [100, 156], [86, 170], [114, 170], [100, 182]].map(function (p) { return circle(p[0], p[1], 3.5, '#fff'); }).join(''); },
    jersey: function () { return line('M82 134 H92 M108 134 H118', '#fff', 4) + line('M94 148 H106 L98 174', '#fff', 5); },
    rainbow: function () { return ['#e8323f', '#ff9138', '#52c46b', '#3d8bfd'].map(function (col, i) { return line('M' + (84 + i * 4) + ' 168 A' + (16 - i * 4) + ' ' + (16 - i * 4) + ' 0 0 1 ' + (116 - i * 4) + ' 168', col, 4); }).join(''); },
    bolt: function () { return path('M106 134 L88 166 H99 L92 188 L114 154 H102 L112 134 Z', '#ffd23f'); },
    cat: function () { return path('M88 148 L90 136 L97 145 H103 L110 136 L112 148 Q116 170 100 172 Q84 170 88 148 Z', '#fff') + circle(94, 155, 2, INK) + circle(106, 155, 2, INK) + path('M97 160 H103 L100 164 Z', '#ff6f91'); },
    shirt: function () { return path('M84 120 L100 136 L90 144 Z M116 120 L100 136 L110 144 Z', '#dfe6f5') + path('M97 136 H103 L107 170 L100 178 L93 170 Z', '#3d8bfd') + line('M82 182 H118', INK, 1.5); },
    tiedye: function (c) { return circle(100, 156, 22, 'none', 'stroke="#ffd23f" stroke-width="5"') + circle(100, 156, 13, 'none', 'stroke="#ff5fa2" stroke-width="5"') + circle(100, 156, 5, '#2fc4c9'); },
    fluffy: function (c) { var s = ''; [[84, 126], [94, 130], [106, 130], [116, 126], [84, 186], [94, 188], [106, 188], [116, 186]].forEach(function (p) { s += circle(p[0], p[1], 6, shade(c, 0.55)); }); return s + heart(100, 156, 8, '#fff'); },
    ribbon: function (c) { return line('M92 136 L108 148 M108 136 L92 148 M92 152 L108 164 M108 152 L92 164 M92 168 L108 180 M108 168 L92 180', '#fff', 2); },
    glitter: function (c) { return sparkles(c, [[90, 140], [110, 146, 3], [98, 158, 5], [88, 172], [112, 170, 5], [100, 182, 3]]); }
  };
  function madeTop(pattern, sleeve) {
    return { sleeve: sleeve, body: function (c) { return path(sleeve ? TORSO : VEST, c) + TOP_ART[pattern](c); } };
  }
  var SKIRT = 'M80 184 H120 L136 250 Q100 262 64 250 Z';
  var MORE_BOTTOMS = {
    pleated: function (c) { return path(SKIRT, c) + [72, 86, 100, 114, 128].map(function (x, i) { return line('M' + (84 + i * 8) + ' 190 L' + x + ' 252', shade(c, -0.25), 3); }).join('') + line('M68 242 Q100 253 132 242', '#fff', 3); },
    tiered: function (c) { return path('M76 224 H124 L142 260 Q100 272 58 260 Z', shade(c, 0.25)) + path('M80 204 H120 L134 236 Q100 248 66 236 Z', c) + path('M80 184 H120 L126 214 Q100 222 74 214 Z', shade(c, 0.4)); },
    heartshorts: function (c) { return path('M80 184 H120 L126 240 H103 L100 222 L97 240 H74 Z', c) + heart(86, 214, 6, '#fff') + heart(114, 214, 6, '#fff'); },
    striped: function (c) { return path(TROUSERS, '#fff') + line('M85 188 L83 322 M94 200 L90 322 M106 200 L110 322 M115 188 L117 322', c, 4); },
    sparkle: function (c) { return path(SKIRT, c) + sparkles(c, [[86, 204], [110, 214, 6], [78, 236], [100, 232, 3], [124, 240, 5], [96, 250, 3]]); },
    leather: function (c) { return path('M80 184 H120 L130 244 H70 Z', c) + line('M84 196 L78 236', shade(c, 0.45), 3) + line('M80 192 H120', '#b9c1cf', 3) + line('M106 196 L112 240', '#b9c1cf', 2); },
    tiedye: function (c) { return path('M81 184 H119 L121 212 L112 322 H101 L100 222 L99 322 H88 L79 212 Z', c) + [[90, 210, '#ffd23f'], [110, 240, '#ff5fa2'], [93, 264, '#8b5cf6'], [106, 296, '#ffd23f'], [94, 304, '#ff5fa2']].map(function (p) { return circle(p[0], p[1], 6, p[2], 'fill-opacity="0.75"'); }).join(''); },
    trackshorts: function (c) { return path('M80 184 H120 L125 238 H103 L100 220 L97 238 H75 Z', c) + line('M80 192 L77 236 M120 192 L123 236', '#fff', 4); }
  };
  // Shoes are drawn for the left foot.
  var LOW = 'M82 320 H97 L98 340 Q97 346 90 346 H72 Q68 338 76 334 L82 332 Z';
  var BOOT = 'M80 296 H99 L98 342 Q96 347 90 346 H72 Q69 336 81 332 Z';
  var FLAT = 'M82 332 Q90 340 97 332 L98 342 Q90 348 74 345 Q72 336 82 332 Z';
  function sole(col) { return line('M72 343 H96', col, 4); }
  var MORE_SHOES = {
    hitop: function (c) { return path('M80 302 H99 L98 344 Q96 347 90 346 H72 Q69 336 81 332 Z', c) + sole('#fff') + line('M84 310 H95 M84 318 H95 M84 326 H95', '#fff', 2) + circle(94, 336, 3, '#fff'); },
    lightup: function (c) { return path(LOW, c) + path('M71 340 H98 V348 H71 Z', '#fff') + [['#ff5fa2', 76], ['#ffd23f', 83], ['#52c46b', 90], ['#3d8bfd', 95]].map(function (p) { return circle(p[1], 344, 2.6, p[0]); }).join('') + line('M84 328 H94', '#52c46b', 2); },
    maryjane: function (c) { return line('M84 322 H97', '#fff', 8) + path(FLAT, c) + line('M82 334 H97', c, 4) + circle(94, 334, 2, '#ffd23f'); },
    ankle: function (c) { return path('M82 312 H98 L98 342 Q96 347 90 346 H72 Q69 336 81 332 Z', c) + sole(shade(c, 0.35)) + line('M96 318 L88 338', shade(c, 0.45), 2); },
    knee: function (c) { return path('M79 250 H99 L98 342 Q96 347 90 346 H72 Q69 336 81 332 Z', c) + path('M78 248 H100 V258 H78 Z', shade(c, 0.3)) + line('M84 264 V326', shade(c, 0.45), 2); },
    glitterboot: function (c) { return path(BOOT, c) + sole(shade(c, -0.3)) + sparkles(c, [[89, 306, 4], [85, 318, 3], [92, 328, 5], [80, 340, 3]]); },
    flipflop: function (c) { return line('M74 346 H98', c, 5) + line('M84 344 L89 332 L96 344', shade(c, -0.25), 3) + flower(89, 333, 3, '#fff'); },
    football: function (c) { return path(LOW, c) + sole(INK) + line('M76 348 v3 M84 348 v3 M92 348 v3', INK, 3) + line('M80 340 L94 326', '#fff', 3); },
    bunny: function (c) { return path('M80 330 Q90 338 98 330 L99 343 Q90 350 70 346 Q68 332 80 330 Z', c) + '<ellipse cx="74" cy="326" rx="3" ry="9" fill="' + c + '" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="82" cy="325" rx="3" ry="9" fill="' + c + '" stroke="' + INK + '" stroke-width="1.4"/>' + ring(78, 338, 7, c) + circle(75, 337, 1.4, INK) + circle(81, 337, 1.4, INK) + circle(78, 341, 1.5, '#ff6f91'); },
    daisy: function (c) { return line('M74 345 H98', '#8a5a3b', 5) + line('M83 320 H96 M84 320 L90 342', c, 3) + flower(88, 332, 5, '#fff'); },
    wedge: function (c) { return path('M72 344 L98 332 V348 H72 Z', '#e8b06a') + line('M80 340 Q88 326 96 334 M83 320 H97', c, 5); },
    loafer: function (c) { return path(FLAT, c) + line('M80 338 H94', shade(c, -0.35), 4) + circle(87, 338, 2, '#ffd23f'); },
    rainbow: function (c) { return path(LOW, c) + ['#e8323f', '#ffd23f', '#3d8bfd'].map(function (col, i) { return line('M' + (78 + i * 2) + ' ' + (342 - i * 6) + ' H96', col, 3); }).join(''); },
    crystal: function (c) { return path(FLAT, c, 'fill-opacity="0.8"') + path('M93 342 L97 348 H92 Z', c) + star(80, 340, 6, '#fff') + star(92, 332, 3, '#fff'); },
    snowboot: function (c) { return path(BOOT, c) + path('M76 290 H102 V303 H76 Z', '#fff', 'rx="6"') + sole(shade(c, -0.35)) + line('M84 312 L95 320 M95 312 L84 320', '#fff', 2); },
    winged: function (c) { return path(LOW, c) + path('M82 326 Q62 306 56 318 Q66 318 62 328 Q72 324 70 334 Z', '#fff') + sole(shade(c, -0.3)); }
  };

  DRESSES['dress-dots'] = madeDress('mini', 'dots', 1);
  DRESSES['dress-hearts'] = madeDress('midi', 'hearts', 1);
  DRESSES['dress-starry'] = madeDress('maxi', 'stars', 0);
  DRESSES['dress-daisy'] = madeDress('midi', 'flowers', 0);
  DRESSES['dress-sailor'] = madeDress('mini', 'sailor', 1);
  DRESSES['dress-tiered'] = madeDress('midi', 'tiers', 0);
  DRESSES['dress-snowqueen'] = madeDress('maxi', 'snow', 2);
  DRESSES['dress-redcarpet'] = madeDress('maxi', 'sequins', 0);
  DRESSES['dress-tennis'] = madeDress('mini', 'stripe', 0);
  DRESSES['dress-nightie'] = madeDress('midi', 'moons', 1);
  DRESSES['dress-jumper'] = madeDress('mini', 'zigzag', 2);
  DRESSES['dress-stripy'] = madeDress('midi', 'stripes', 0);
  DRESSES['dress-butterfly'] = madeDress('maxi', 'butterflies', 0);
  DRESSES['dress-popstar'] = madeDress('mini', 'bolt', 0);
  DRESSES['dress-cherry'] = madeDress('midi', 'cherries', 1);
  DRESSES['dress-golden'] = madeDress('maxi', 'sequins', 0);
  DRESSES['dress-cowprint'] = madeDress('mini', 'spots', 1);
  DRESSES['dress-prom'] = madeDress('maxi', 'sash', 0);
  DRESSES['dress-pinafore'] = madeDress('mini', 'pinafore', 1);
  DRESSES['dress-mystic'] = madeDress('maxi', 'moons', 2);
  DRESSES['dress-jungle'] = madeDress('mini', 'pockets', 1);
  DRESSES['dress-unicorn'] = madeDress('maxi', 'rainbowhem', 1);
  TOPS['top-heart'] = madeTop('heart', 1);
  TOPS['top-flower'] = madeTop('flowers', 1);
  TOPS['top-dots'] = madeTop('dots', 1);
  TOPS['top-jersey'] = madeTop('jersey', 1);
  TOPS['top-rainbow'] = madeTop('rainbow', 1);
  TOPS['top-bolt'] = madeTop('bolt', 1);
  TOPS['top-cat'] = madeTop('cat', 2);
  TOPS['top-school'] = madeTop('shirt', 2);
  TOPS['top-tiedye'] = madeTop('tiedye', 1);
  TOPS['top-fluffy'] = madeTop('fluffy', 2);
  TOPS['top-corset'] = madeTop('ribbon', 0);
  TOPS['top-glitter'] = madeTop('glitter', 0);
  BOTTOMS['bot-pleated'] = MORE_BOTTOMS.pleated;
  BOTTOMS['bot-tiered'] = MORE_BOTTOMS.tiered;
  BOTTOMS['bot-hearts'] = MORE_BOTTOMS.heartshorts;
  BOTTOMS['bot-striped'] = MORE_BOTTOMS.striped;
  BOTTOMS['bot-sparkle'] = MORE_BOTTOMS.sparkle;
  BOTTOMS['bot-leather'] = MORE_BOTTOMS.leather;
  BOTTOMS['bot-tiedye'] = MORE_BOTTOMS.tiedye;
  BOTTOMS['bot-trackies'] = MORE_BOTTOMS.trackshorts;
  SHOES['shoe-hitop'] = MORE_SHOES.hitop;
  SHOES['shoe-lightup'] = MORE_SHOES.lightup;
  SHOES['shoe-maryjane'] = MORE_SHOES.maryjane;
  SHOES['shoe-ankle'] = MORE_SHOES.ankle;
  SHOES['shoe-knee'] = MORE_SHOES.knee;
  SHOES['shoe-glitter'] = MORE_SHOES.glitterboot;
  SHOES['shoe-flipflop'] = MORE_SHOES.flipflop;
  SHOES['shoe-football'] = MORE_SHOES.football;
  SHOES['shoe-bunny'] = MORE_SHOES.bunny;
  SHOES['shoe-daisy'] = MORE_SHOES.daisy;
  SHOES['shoe-wedge'] = MORE_SHOES.wedge;
  SHOES['shoe-loafer'] = MORE_SHOES.loafer;
  SHOES['shoe-rainbow'] = MORE_SHOES.rainbow;
  SHOES['shoe-crystal'] = MORE_SHOES.crystal;
  SHOES['shoe-snow'] = MORE_SHOES.snowboot;
  SHOES['shoe-wing'] = MORE_SHOES.winged;

  // ---- jewellery. Earrings are drawn over the hair so they always show. ----
  function ears(draw) { return function (c) { return draw(c, 60) + draw(c, 140); }; }
  ACC['ears-studs'] = ears(function (c, x) { return star(x, 92, 7, c); });
  ACC['ears-hoops'] = ears(function (c, x) { return circle(x, 97, 9, 'none', 'stroke="' + c + '" stroke-width="3.5"'); });
  ACC['ears-pearl'] = ears(function (c, x) { return ring(x, 92, 3.5, c) + ring(x, 101, 5, c); });
  ACC['ears-hearts'] = ears(function (c, x) { return line('M' + x + ' 89 V96', '#d9a520', 1.5) + heart(x, 101, 6, c); });
  ACC['ears-flower'] = ears(function (c, x) { return flower(x, 93, 4.5, c); });
  ACC['ears-diamond'] = ears(function (c, x) { return ring(x, 91, 2.5, '#fff') + path('M' + x + ' 94 L' + (x + 6) + ' 102 L' + x + ' 112 L' + (x - 6) + ' 102 Z', c) + star(x, 102, 3, '#fff'); });
  ACC['ears-cherry'] = ears(function (c, x) { return line('M' + (x - 4) + ' 101 L' + x + ' 90 L' + (x + 4) + ' 101', '#3e9b52', 1.6) + ring(x - 4, 103, 4, c) + ring(x + 4, 103, 4, c); });
  // Necklaces: n beads along the neckline.
  function strand(n, draw) { var s = ''; for (var i = 0; i <= n; i++) { var t = i / n; s += draw(Math.round((83 + 34 * t) * 10) / 10, Math.round((122 + 62 * t * (1 - t)) * 10) / 10, i); } return s; }
  var CHAIN = 'M84 122 Q100 148 116 122';
  function pendant(chain, shape) { return function (c) { return line(CHAIN, chain, 2) + shape(c); }; }
  ACC['neck-chain'] = function (c) { return line(CHAIN, c, 5) + line(CHAIN, shade(c, -0.3), 1.5, 'stroke-dasharray="2 3"'); };
  ACC['neck-choker'] = function (c) { return line('M90 114 Q100 120 110 114', c, 6) + heart(100, 122, 4, '#ff5fa2'); };
  ACC['neck-beads'] = function (c) { return strand(9, function (x, y, i) { return ring(x, y, 3.8, i % 2 ? c : '#ffd23f'); }); };
  ACC['neck-star'] = pendant('#d9a520', function (c) { return star(100, 141, 10, c); });
  ACC['neck-diamond'] = function (c) { return strand(10, function (x, y) { return ring(x, y, 2.6, '#fff'); }) + path('M100 136 L108 145 L100 158 L92 145 Z', c) + star(100, 145, 4, '#fff'); };
  ACC['neck-shell'] = pendant('#8a5a3b', function (c) { return path('M100 135 L89 148 Q100 156 111 148 Z', c) + line('M100 137 L94 150 M100 137 V152 M100 137 L106 150', shade(c, -0.3), 1.2); });
  ACC['neck-locket'] = pendant('#d9a520', function (c) { return ring(100, 144, 8, c) + heart(100, 144, 3.5, '#e8323f'); });
  ACC['neck-gems'] = function (c) { return strand(6, function (x, y, i) { return ring(x, y + 1, 4.4, ['#e8323f', '#ff9138', '#ffd23f', c, '#52c46b', '#3d8bfd', '#8b5cf6'][i]); }); };

  // ---- bracelets, drawn around one wrist at (0, 0) ----
  function band(color, width, y) { return line('M-7 ' + y + ' H7', INK, width + 2) + line('M-7 ' + y + ' H7', color, width); }
  var WRIST = {
    'wrist-bangles': function (c) { return band(c, 2.5, -6) + band('#ff5fa2', 2.5, -1) + band(c, 2.5, 4); },
    'wrist-beads': function (c) { return [-6, -2, 2, 6].map(function (x, i) { return ring(x, 0, 2.8, i % 2 ? '#fff' : c); }).join(''); },
    'wrist-watch': function (c) { return band(c, 5, 0) + ring(0, 0, 6, '#fff') + line('M0 0 V-4 M0 0 L3 1', INK, 1.4); },
    'wrist-pearls': function (c) { return [-6, -2, 2, 6].map(function (x) { return ring(x, -3, 2.6, c) + ring(x, 3, 2.6, c); }).join(''); },
    'wrist-friend': function (c) { return band(c, 3, -3) + band('#ffd23f', 3, 3) + line('M6 4 l4 8 M6 4 l8 5', '#ff5fa2', 2); },
    'wrist-cuffs': function (c) { return band(c, 11, 0) + star(0, 0, 4.5, '#e8323f'); },
    'wrist-flowers': function (c) { return band('#3e9b52', 2, 0) + flower(-4, 0, 3, c) + flower(5, 0, 3, '#fff'); }
  };
  // Where the wrists are with the arms hanging down.
  function bracelets(o, side) {
    if (!o.wrist || !WRIST[o.wrist.id]) return '';
    return '<g class="bracelet" transform="translate(' + (side < 0 ? 65.8 : 134.2) + ' 197) rotate(' + (side < 0 ? 9 : -9) + ')">' + WRIST[o.wrist.id](o.wrist.color) + '</g>';
  }

  // ---- more pets ----
  function ball(x, y, rx, ry, f) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
  PETS['pet-pony'] = function (c) { var m = shade(c, -0.4); return line('M-20 4 q-14 4 -12 20', m, 7) + line('M-12 8 V22 M-2 10 V22 M8 10 V22', c, 7) + ball(-3, 6, 18, 11, c) + path('M8 -16 L8 -30 L16 -20 Z', c) + ring(14, -10, 11, c) + ball(22, -5, 7, 5, shade(c, 0.4)) + line('M6 -18 q-10 4 -8 18', m, 6) + circle(17, -12, 2.5, INK); };
  PETS['pet-koala'] = function (c) { return sitting(c, ring(-16, -19, 10, c) + ring(16, -19, 10, c) + circle(-16, -19, 5, '#ffc4da') + circle(16, -19, 5, '#ffc4da') + ring(0, -10, 15, c) + eyes(-13, 7) + ball(0, -5, 4.5, 6.5, '#2b2b35')); };
  PETS['pet-duck'] = function (c) { return line('M-5 20 l-3 6 M5 20 l3 6', '#ff9138', 5) + ball(-2, 9, 18, 13, c) + ring(4, -12, 12, c) + path('M14 -12 Q28 -10 16 -4 Z', '#ff9138') + circle(8, -15, 2.5, INK) + path('M-14 6 Q-4 0 4 10 Q-6 18 -14 6 Z', shade(c, -0.15)); };
  PETS['pet-frog'] = function (c) { return ball(-16, 17, 9, 6, c) + ball(16, 17, 9, 6, c) + ball(0, 8, 18, 15, c) + ring(-10, -10, 8, c) + ring(10, -10, 8, c) + circle(-10, -11, 4, '#fff') + circle(10, -11, 4, '#fff') + circle(-10, -11, 2, INK) + circle(10, -11, 2, INK) + line('M-9 6 Q0 14 9 6', INK, 2) + ball(0, 17, 8, 5, shade(c, 0.45)); };
  PETS['pet-owl'] = function (c) { return path('M-16 -18 L-18 -32 L-5 -24 Z M16 -18 L18 -32 L5 -24 Z', c) + ball(0, 0, 19, 25, c) + ball(0, 10, 11, 13, shade(c, 0.5)) + ring(-8, -10, 8, '#fff') + ring(8, -10, 8, '#fff') + circle(-8, -10, 4, INK) + circle(8, -10, 4, INK) + path('M-4 -3 H4 L0 4 Z', '#ffd23f') + line('M-8 25 v3 M8 25 v3', '#ff9138', 5); };
  PETS['pet-pig'] = function (c) { return sitting(c, path('M-14 -18 L-17 -31 L-4 -23 Z M14 -18 L17 -31 L4 -23 Z', c) + ring(0, -10, 15, c) + eyes(-14, 7) + ball(0, -5, 7, 5, shade(c, -0.15)) + circle(-2.5, -5, 1.5, INK) + circle(2.5, -5, 1.5, INK)) + line('M14 12 q10 -2 6 -8 q-6 -2 -2 5', c, 3); };
  PETS['pet-monkey'] = function (c) { var f = '#ffd9b0'; return line('M12 18 q22 2 14 -20 q-4 -8 -10 -2', c, 5) + sitting(c, ring(-16, -11, 7, f) + ring(16, -11, 7, f) + ring(0, -10, 15, c) + ball(0, -6, 10, 10, f) + eyes(-11, 5) + line('M-4 -2 Q0 2 4 -2', INK, 1.6)); };
  PETS['pet-lamb'] = function (c) { var k = '#4a3a50'; return line('M-10 14 V23 M10 14 V23', k, 6) + [[-13, 6], [-4, -1], [8, 0], [13, 9], [2, 13], [-9, 13]].map(function (p) { return ring(p[0], p[1], 10, c); }).join('') + ball(-9, -13, 7, 3.5, k) + ball(13, -13, 7, 3.5, k) + ball(2, -10, 9, 11, k) + circle(-2, -12, 2, '#fff') + circle(6, -12, 2, '#fff') + ring(2, -21, 6, c); };
  PETS['pet-tiger'] = function (c) { return line('M12 18 q20 0 14 -20', c, 6) + sitting(c, ring(-12, -22, 6, c) + ring(12, -22, 6, c) + ring(0, -10, 16, c) + line('M0 -25 v7 M-6 -23 l2 6 M6 -23 l-2 6 M-15 -8 h6 M15 -8 h-6', INK, 2.5) + ball(0, -3, 8, 6, '#fff') + eyes(-12, 6) + path('M-3 -6 H3 L0 -3 Z', '#ff6f91')); };
  PETS['pet-hedgehog'] = function (c) { return path('M-26 20 L-22 6 L-28 0 L-18 -4 L-20 -14 L-8 -12 L-4 -22 L4 -12 L14 -16 L14 -4 L22 -2 L16 8 L22 20 Z', c) + ball(10, 10, 12, 11, '#ffe0c7') + circle(13, 7, 2.5, INK) + circle(22, 12, 3, INK) + line('M-12 22 h4 M8 22 h4', INK, 4); };
  PETS['pet-seal'] = function (c) { return path('M-18 14 L-32 6 L-28 18 L-32 26 L-14 22 Z', c) + ball(-2, 14, 22, 11, c) + ring(10, -1, 14, c) + ball(12, 4, 7, 5, '#fff') + eyes2(-4, 10, 6) + circle(12, 1, 2.5, INK) + ball(-4, 24, 9, 4, c); };
  PETS['pet-axolotl'] = function (c) { var f = shade(c, -0.25); return line('M-15 -16 l-12 -8 M-17 -8 l-13 0 M-15 0 l-11 7 M15 -16 l12 -8 M17 -8 l13 0 M15 0 l11 7', f, 5) + path('M8 14 Q30 24 32 6 Q22 16 10 6 Z', c) + ball(0, 12, 12, 12, c) + ball(0, -8, 18, 13, c) + eyes(-9, 9) + line('M-7 -3 Q0 3 7 -3', INK, 1.6) + ball(-9, 23, 4, 3, c) + ball(9, 23, 4, 3, c); };
  function eyes2(y, x, gap) { return circle(x - gap + 2, y, 2.8, INK) + circle(x + gap + 2, y, 2.8, INK); }


  // ---- traditional outfits from around the world ----
  var GOLD = '#f2b824';
  var LONG = 'M82 180 H118 L136 326 Q100 338 64 326 Z';
  var FULL = 'M82 180 H118 C140 220 150 280 156 326 Q100 344 44 326 C50 280 60 220 82 180 Z';
  function blouse(c) { return path(TORSO, c); }
  function sash(c, y, h) { return path('M79 ' + y + ' H121 V' + (y + h) + ' H79 Z', c); }
  function hem(y, half, col, w) { return line('M' + (100 - half) + ' ' + y + ' Q100 ' + (y + 11) + ' ' + (100 + half) + ' ' + y, col, w || 5); }
  function blooms(pts, c, r) { return pts.map(function (p) { return flower(p[0], p[1], r || 4, c); }).join(''); }
  function dotsAt(pts, c, r) { return pts.map(function (p) { return circle(p[0], p[1], r || 3, c); }).join(''); }
  function world(id, sleeve, body) { DRESSES['world-' + id] = { sleeve: sleeve, body: body }; }

  world('kimono', 3, function (c) {
    var t = shade(c, 0.45);
    // Left side crosses over the right, as a kimono is always worn.
    return path(TORSO, c) + path('M82 180 H118 L126 328 H74 Z', c) + line('M86 121 L101 143', '#ffffff', 6) + line('M115 121 L86 170', '#ffffff', 7) +
      line('M118 124 L90 173', t, 4) + sash('#ffd23f', 170, 24) + line('M80 182 H120', '#ff5fa2', 4) + blooms([[90, 220], [110, 262], [94, 300], [114, 312]], '#ffffff', 5) + line('M108 194 L90 328', shade(c, -0.25), 2);
  });
  world('hanbok', 2, function (c) {
    var j = '#fff3c4';
    return path('M84 148 H116 C142 200 152 280 156 326 Q100 344 44 326 C48 280 58 200 84 148 Z', c) + path('M84 120 Q100 130 116 120 L130 126 L122 156 H78 L70 126 Z', j) +
      line('M87 121 L106 146 M113 121 L100 140', '#ffffff', 5) + line('M106 148 L100 204 M108 148 L116 196', '#e8323f', 6) + ring(107, 147, 5, '#e8323f') + hem(310, 52, shade(c, 0.45), 6);
  });
  world('qipao', 1, function (c) {
    return path('M84 120 H116 L122 132 L117 184 L124 214 L120 296 Q100 304 80 296 L76 214 L83 184 L78 132 Z', c) + path('M90 112 H110 V122 H90 Z', c) +
      line('M100 122 Q116 134 118 152', GOLD, 3) + dotsAt([[102, 123], [112, 133], [117, 146]], GOLD, 3) + line('M80 296 Q100 304 120 296 M118 250 V294', GOLD, 3) + blooms([[92, 216], [106, 248], [90, 276], [108, 172]], GOLD, 4);
  });
  world('aodai', 2, function (c) {
    return path(TROUSERS, '#ffffff') + path(TORSO, c) + path('M80 180 H120 L126 298 H106 L100 206 L94 298 H74 Z', c) + path('M91 112 H109 V122 H91 Z', c) +
      line('M100 122 L118 146', '#ffffff', 2.5) + blooms([[90, 236], [86, 270], [112, 254], [94, 160]], '#ffffff', 4);
  });
  world('sari', 1, function (c) {
    return path(LONG, c) + path('M86 121 Q100 134 114 121 L130 126 L122 148 L119 166 H81 L78 148 L70 126 Z', shade(c, -0.2)) + line('M66 322 Q100 334 134 322', GOLD, 9) +
      line('M92 196 L86 328 M100 196 V330 M108 196 L114 328', shade(c, -0.18), 2) + path('M80 184 L112 120 L130 126 L128 146 L98 200 Z', c) + line('M80 184 L112 120 M98 200 L128 146', GOLD, 4) +
      path('M122 128 L134 128 L142 250 L126 254 Z', c) + line('M127 252 L142 248', GOLD, 6) + dotsAt([[94, 170], [108, 146], [86, 250], [112, 280], [96, 300]], GOLD, 2.2);
  });
  world('lehenga', 1, function (c) {
    var o = '#ff9138';
    return path('M82 188 H118 C142 230 156 280 164 326 Q100 346 36 326 C44 280 58 230 82 188 Z', c) + hem(312, 62, GOLD, 8) + hem(288, 54, o, 5) +
      line('M88 194 L62 322 M100 194 V330 M112 194 L138 322', GOLD, 2) + path('M86 121 Q100 134 114 121 L122 126 L119 164 H81 L78 126 Z', c) + line('M82 163 H118', GOLD, 5) +
      sparkles(c, [[94, 146], [108, 150, 3], [76, 270], [124, 268], [100, 240, 3]]) + path('M114 120 L130 126 L134 240 L120 244 Z', o, 'fill-opacity="0.8"') + line('M121 243 L134 239', GOLD, 4);
  });
  world('salwar', 2, function (c) {
    var d = shade(c, -0.25);
    return path('M80 184 H120 L124 220 L112 312 H101 L100 226 L99 312 H88 L76 220 Z', d) + line('M89 306 H99 M101 306 H111', GOLD, 4) + path(TORSO, c) + path('M80 180 H120 L130 270 Q100 280 70 270 Z', c) +
      line('M71 265 Q100 275 129 265', GOLD, 4) + line('M100 126 V172', GOLD, 3) + dotsAt([[100, 136], [100, 150], [100, 164]], '#fff', 2) + path('M82 120 Q100 156 118 120 L124 124 Q100 176 76 124 Z', '#ffd23f') + path('M76 124 L84 122 L80 214 L70 212 Z M124 124 L116 122 L120 214 L130 212 Z', '#ffd23f');
  });
  world('thai', 0, function (c) {
    var d = shade(c, -0.2);
    return path('M82 180 H118 L122 322 H78 Z', c) + line('M96 190 V322 M104 190 V322', d, 3) + [210, 244, 278, 310].map(function (y) { return line('M80 ' + y + ' H120', GOLD, 3); }).join('') +
      path('M80 134 H120 L119 184 H81 Z', d) + path('M80 182 L112 120 L126 126 L96 186 Z', c) + line('M80 182 L112 120', GOLD, 3) + path('M118 124 L130 126 L128 230 L116 228 Z', c, 'fill-opacity="0.85"') + sash(GOLD, 178, 10) + ring(100, 183, 6, '#e8323f');
  });
  world('deel', 2, function (c) {
    return path(TORSO, c) + path('M82 180 H118 L134 296 Q100 306 66 296 Z', c) + path('M90 112 H110 V122 H90 Z', GOLD) + line('M100 122 Q122 132 122 160 L130 292', GOLD, 7) +
      line('M67 292 Q100 302 133 292', GOLD, 8) + sash('#ff9138', 176, 18) + dotsAt([[108, 126], [119, 138], [122, 156]], '#fff', 2.5) + blooms([[86, 150], [90, 230], [106, 260]], shade(c, 0.45), 6);
  });
  world('filipiniana', 0, function (c) {
    var w = shade(c, 0.6);
    return path(LONG, c) + hem(316, 34, GOLD, 6) + blooms([[90, 230], [112, 268], [92, 300]], '#ffffff', 5) + path(VEST, w) + line('M90 130 V176 M110 130 V176', c, 2) + sash(c, 176, 14) +
      pair(path('M84 122 C78 92 52 108 54 134 C56 156 74 160 82 144 Z', w, 'fill-opacity="0.88"') + line('M80 126 Q66 114 60 130 M80 134 Q68 136 62 146', c, 2));
  });
  world('kente', 0, function (c) {
    var s = path(VEST, c) + path('M82 180 H118 L134 300 H66 Z', c);
    var cols = ['#2e9e57', '#e8323f', '#2b2b35'];
    [[84, 140], [101, 140], [84, 158], [101, 158], [82, 196], [101, 196], [78, 220], [99, 220], [118, 220], [76, 244], [96, 244], [116, 244], [72, 270], [94, 270], [116, 270]].forEach(function (p, i) {
      s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="14" height="13" fill="' + cols[i % 3] + '"/>' + line('M' + (p[0] + 2) + ' ' + (p[1] + 4) + ' h10 M' + (p[0] + 2) + ' ' + (p[1] + 9) + ' h10', GOLD, 1.8);
    });
    return s + sash('#2b2b35', 176, 10) + line('M67 296 H133', '#2e9e57', 6);
  });
  world('ankara', 1, function (c) {
    var rings = [[90, 146], [112, 164], [84, 230], [108, 246], [90, 276], [118, 282], [70, 282]];
    return path(BODICE, c) + path('M82 180 H118 L142 298 Q100 310 58 298 Z', c) + path('M80 178 H120 L134 216 Q100 204 66 216 Z', c) +
      rings.map(function (p) { return ring(p[0], p[1], 9, '#2fc4c9') + circle(p[0], p[1], 5.5, '#ffd23f') + circle(p[0], p[1], 2.5, '#8b5cf6'); }).join('') + sash('#8b5cf6', 176, 9) + line('M66 216 Q100 204 134 216', '#ffd23f', 3);
  });
  world('shuka', 0, function (c) {
    var s = path('M84 122 Q100 134 116 122 L124 150 L136 294 Q100 306 64 294 L76 150 Z', c);
    [176, 214, 252].forEach(function (y) { s += line('M76 ' + y + ' Q100 ' + (y + 8) + ' 124 ' + y, '#2b2b35', 3) + line('M76 ' + (y + 6) + ' Q100 ' + (y + 14) + ' 124 ' + (y + 6), '#3d8bfd', 3); });
    s += line('M90 140 L80 292 M110 140 L120 292', '#2b2b35', 3);
    return s + line('M84 122 Q100 152 116 122', '#ffffff', 9) + line('M84 122 Q100 152 116 122', '#3d8bfd', 4, 'stroke-dasharray="4 4"') + line('M82 128 Q100 166 118 128', '#ffd23f', 4, 'stroke-dasharray="1 7"');
  });
  world('kaftan', 3, function (c) {
    return path(TORSO, c) + path('M80 180 H120 L142 326 Q100 338 58 326 Z', c) + line('M90 122 L100 140 L110 122 M100 140 V328', GOLD, 7) + line('M100 140 V328', '#ffffff', 1.5, 'stroke-dasharray="3 6"') +
      sash(GOLD, 172, 16) + ring(100, 180, 6, '#e8323f') + line('M60 322 Q100 334 140 322', GOLD, 6) + blooms([[86, 220], [116, 250], [82, 286], [118, 300]], GOLD, 4);
  });
  world('flamenco', 0, function (c) {
    var s = path(VEST, c) + path('M84 180 H116 L120 250 L152 326 Q100 344 48 326 L80 250 Z', c);
    [[260, 30], [288, 40], [316, 50]].forEach(function (r) { s += line('M' + (100 - r[1]) + ' ' + r[0] + ' q10 14 20 2 q10 14 20 2 q10 14 20 2' + (r[1] > 30 ? ' q10 14 20 2' : '') + (r[1] > 40 ? ' q10 14 20 2' : ''), '#ffffff', 4); });
    return s + dotsAt([[92, 144], [108, 160], [94, 176], [90, 204], [110, 214], [96, 236], [108, 256], [80, 302], [124, 300], [100, 284]], '#ffffff', 3.5) + line('M84 124 Q100 148 116 124', '#ffffff', 5);
  });
  world('dirndl', 1, function (c) {
    var d = shade(c, -0.3);
    return path(TORSO, '#ffffff') + path('M82 180 H118 L140 270 Q100 282 60 270 Z', c) + path('M82 140 L90 138 L100 160 L110 138 L118 140 L119 184 H81 Z', d) +
      line('M93 156 L107 166 M107 156 L93 166 M95 170 L105 178 M105 170 L95 178', '#ffffff', 2) + path('M86 184 H114 L122 258 Q100 266 78 258 Z', '#ff9ecb') + sash('#ff5fa2', 180, 7) + blooms([[92, 220], [108, 238]], '#ffffff', 4);
  });
  world('kilt', 2, function (c) {
    var s = path(TORSO, '#ffffff') + path('M80 184 H120 L134 262 Q100 272 66 262 Z', c);
    [76, 90, 104, 118].forEach(function (x, i) { s += line('M' + (85 + i * 10) + ' 186 L' + x + ' 264', '#1f5c3a', 6) + line('M' + (89 + i * 10) + ' 186 L' + (x + 8) + ' 264', '#e8323f', 1.5); });
    [204, 228, 250].forEach(function (y) { s += line('M74 ' + y + ' Q100 ' + (y + 7) + ' 126 ' + y, '#1f5c3a', 5) + line('M74 ' + (y + 6) + ' Q100 ' + (y + 13) + ' 126 ' + (y + 6), '#ffffff', 1.5); });
    return s + sash('#2b2b35', 180, 8) + path('M80 180 L112 122 L126 126 L94 186 Z', c) + line('M86 180 L118 123', '#e8323f', 2) + ring(116, 130, 5, GOLD) + ring(94, 214, 9, '#8a5a3b');
  });
  world('irish', 2, function (c) {
    var w = '#ffffff';
    var knot = function (x, y) { return circle(x - 5, y, 6, 'none', 'stroke="' + GOLD + '" stroke-width="2.5"') + circle(x + 5, y, 6, 'none', 'stroke="' + GOLD + '" stroke-width="2.5"') + circle(x, y - 6, 6, 'none', 'stroke="' + w + '" stroke-width="2"'); };
    return path(TORSO, c) + path('M82 180 H118 L146 262 H54 Z', c) + path('M100 184 L124 258 H76 Z', w) + knot(100, 156) + knot(72, 250) + knot(128, 250) + knot(100, 232) + path('M92 114 L100 126 L108 114 L112 126 L100 134 L88 126 Z', w) + line('M55 259 H145', GOLD, 5);
  });
  world('welsh', 2, function (c) {
    var s = path(TORSO, '#2b2b35') + path(LONG, c);
    [78, 88, 112, 122].forEach(function (x, i) { s += line('M' + (84 + i * 10) + ' 186 L' + (x + (i < 2 ? -6 : 6)) + ' 326', '#2b2b35', 4); });
    return s + path('M84 196 H116 L122 304 H78 Z', '#ffffff') + line('M80 240 H120 M79 272 H121 M90 200 L86 302 M110 200 L114 302', '#2b2b35', 1.5) + path('M70 126 L100 178 L130 126 L116 120 Q100 134 84 120 Z', c) + line('M72 128 L100 176 L128 128', '#ffffff', 3, 'stroke-dasharray="2 4"') + ring(100, 166, 4, GOLD);
  });
  world('vyshyvanka', 3, function (c) {
    var w = '#ffffff';
    var stitch = function (x, y) { return line('M' + (x - 4) + ' ' + (y - 4) + ' l8 8 M' + (x + 4) + ' ' + (y - 4) + ' l-8 8', c, 2.5); };
    var s = path(TORSO, w) + path('M82 180 H118 L134 292 Q100 302 66 292 Z', w) + line('M90 122 L100 140 L110 122', c, 4);
    for (var y = 150; y < 176; y += 10) s += stitch(100, y);
    for (var x = 74; x <= 126; x += 13) s += stitch(x, 282);
    [[86, 132], [114, 132]].forEach(function (p) { s += stitch(p[0], p[1]) + stitch(p[0], p[1] + 12); });
    return s + sash(c, 176, 10) + path('M106 184 l6 30 l-8 -4 Z', c);
  });
  world('dutch', 1, function (c) {
    return path(TORSO, '#2b2b35') + path(LONG, c) + line('M70 312 Q100 322 130 312', '#e8323f', 6) + path('M84 186 H116 L124 290 H76 Z', '#ffffff') +
      [90, 100, 110].map(function (x) { return line('M' + x + ' 190 L' + (x + (x - 100) * 0.6) + ' 286', c, 2); }).join('') + path('M84 122 Q100 146 116 122 L122 136 L100 172 L78 136 Z', '#ffffff') + flower(100, 160, 5, '#e8323f') + sash('#e8323f', 178, 8);
  });
  world('folklorico', 3, function (c) {
    var cols = ['#52c46b', '#ffd23f', '#3d8bfd', '#ff9138'];
    var s = path(TORSO, '#ffffff') + path('M82 180 H118 C150 220 168 280 176 318 Q100 352 24 318 C32 280 50 220 82 180 Z', c);
    cols.forEach(function (col, i) { s += hem(314 - i * 16, 68 - i * 9, col, 8); });
    return s + path('M78 126 Q100 158 122 126 L124 140 Q100 176 76 140 Z', c) + blooms([[86, 142], [100, 152], [114, 142]], '#ffd23f', 4) + sash('#52c46b', 176, 9);
  });
  world('pollera', 2, function (c) {
    var j = '#e8323f';
    var s = path(TORSO, j) + path('M80 182 H120 L150 272 Q100 288 50 272 Z', c);
    ['#3d8bfd', '#52c46b', '#ffd23f'].forEach(function (col, i) { s += hem(264 - i * 13, 46 - i * 6, col, 6); });
    return s + line('M88 122 L100 148 L112 122', '#ffd23f', 4) + line('M84 152 H116 M84 166 H116', '#2fc4c9', 4, 'stroke-dasharray="5 4"') + sash('#8b5cf6', 176, 12) + line('M84 182 H116', '#ffffff', 3, 'stroke-dasharray="3 5"');
  });
  world('muumuu', 1, function (c) {
    return path('M84 122 Q100 134 116 122 L124 134 L140 310 Q100 322 60 310 L76 134 Z', c) + [[92, 154], [112, 184], [84, 220], [110, 244], [78, 272], [100, 292], [126, 286]].map(function (p) { return flower(p[0], p[1], 7, '#ffffff'); }).join('') +
      [[104, 160], [96, 196], [120, 218], [94, 262]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="10" ry="4" fill="#52c46b" transform="rotate(-35 ' + p[0] + ' ' + p[1] + ')"/>'; }).join('') + line('M86 123 Q100 136 114 123', '#ffffff', 5);
  });
  world('quadrille', 1, function (c) {
    var w = '#ffffff';
    var s = path(TORSO, w) + path('M82 180 H118 L146 300 Q100 314 54 300 Z', c);
    [204, 232, 260].forEach(function (y) { var h = 24 + (y - 180) * 0.2; s += line('M' + (100 - h) + ' ' + y + ' Q100 ' + (y + 9) + ' ' + (100 + h) + ' ' + y, '#ffd23f', 3); });
    s += line('M86 192 L72 298 M100 192 V306 M114 192 L128 298', w, 2.5) + hem(294, 44, w, 9);
    return s + path('M76 124 Q100 156 124 124 L126 138 Q100 172 74 138 Z', c) + line('M76 137 Q100 170 124 137', w, 4) + sash(c, 176, 10);
  });
  world('samba', 0, function (c) {
    var cols = ['#2fc4c9', '#ffd23f', '#8b5cf6', '#52c46b', '#ff9138'];
    var s = '';
    [56, 72, 88, 104, 120].forEach(function (x, i) { s += path('M' + (84 + i * 6) + ' 186 Q' + (x - 6) + ' 240 ' + (x + 12) + ' 282 Q' + (x + 30) + ' 236 ' + (96 + i * 6) + ' 186 Z', cols[i]); });
    return s + path(VEST, c) + sash(GOLD, 178, 12) + sparkles(c, [[90, 142], [110, 148, 3], [100, 162, 5], [94, 174, 3], [112, 172]]) + dotsAt([[86, 184], [96, 184], [106, 184], [116, 184]], '#ffffff', 2.5);
  });

  // ---- hair from around the world ----
  function plait(x, y, n, c, step) { var s = ''; for (var i = 0; i < n; i++) s += ring(x, y + i * (step || 12), 7.5 - i * 0.25, c); return s; }
  var SCALP = 'M60 74 C58 38 80 27 100 27 C120 27 142 38 140 74 C132 52 118 46 100 46 C82 46 68 52 60 74 Z';
  function rows(c) { var s = path(SCALP, c); [72, 86, 100, 114, 128].forEach(function (x) { s += line('M' + x + ' 48 Q' + (100 + (x - 100) * 0.7) + ' 34 ' + (100 + (x - 100) * 0.4) + ' 29', shade(c, 0.45), 2, 'stroke-dasharray="4 3"'); }); return s; }
  HAIR['hair-boxbraids'] = function (c) {
    var back = '';
    [50, 62, 74, 126, 138, 150].forEach(function (x) { back += line('M' + x + ' 70 V178', INK, 10) + line('M' + x + ' 70 V178', c, 8) + line('M' + x + ' 74 V176', shade(c, 0.35), 3, 'stroke-dasharray="3 5"') + circle(x, 180, 4, GOLD); });
    return [path(CAP, c) + back, rows(c)];
  };
  HAIR['hair-cornrows'] = function (c) { return [path(CAP, c) + plait(66, 100, 5, c, 11) + plait(134, 100, 5, c, 11), rows(c)]; };
  HAIR['hair-locs'] = function (c) {
    var back = '';
    [[54, 140], [63, 162], [73, 150], [127, 154], [137, 164], [147, 138]].forEach(function (p) { back += line('M' + (100 + (p[0] - 100) * 0.7) + ' 48 Q' + p[0] + ' 80 ' + p[0] + ' ' + p[1], INK, 12) + line('M' + (100 + (p[0] - 100) * 0.7) + ' 48 Q' + p[0] + ' 80 ' + p[0] + ' ' + p[1], c, 9.5); });
    return [path(CAP, c) + back, path('M60 70 C58 38 80 27 100 27 C120 27 142 38 140 70 C134 50 122 44 112 48 C96 40 74 48 60 70 Z', c)];
  };
  HAIR['hair-bantu'] = function (c) { return [path(CAP, c), rows(c) + [[68, 42], [86, 28], [114, 28], [132, 42], [58, 66], [142, 66]].map(function (p) { return ring(p[0], p[1], 10, c) + circle(p[0], p[1], 4, shade(c, 0.35)); }).join('')]; };
  HAIR['hair-puffs'] = function (c) { return [ring(56, 40, 27, c) + ring(144, 40, 27, c) + path(CAP, c), path(SCALP, c) + line('M70 40 L82 52 M130 40 L118 52', '#ffd23f', 6)]; };
  HAIR['hair-french'] = function (c) { return [path(CAP, c) + plait(134, 96, 8, c), path(FRINGE, c)]; };
  HAIR['hair-ribbons'] = function (c) {
    var bow = function (x, y) { return path('M' + x + ' ' + y + ' l-12 -8 v16 Z M' + x + ' ' + y + ' l12 -8 v16 Z', '#e8323f') + ring(x, y, 3.5, '#e8323f'); };
    return [path(CAP, c) + plait(58, 90, 6, c) + plait(142, 90, 6, c), path('M60 72 C58 38 78 28 100 28 C122 28 142 38 140 72 C130 60 70 60 60 72 Z', c) + bow(58, 162) + bow(142, 162)];
  };
  HAIR['hair-hijab'] = function (c) {
    return [path('M100 18 C50 18 48 66 52 96 C56 128 46 150 50 166 Q100 190 150 166 C154 150 144 128 148 96 C152 66 150 18 100 18 Z', c),
      path('M100 24 C54 24 52 72 58 100 C64 126 82 138 100 138 C118 138 136 126 142 100 C148 72 146 24 100 24 Z M100 43 C74 43 64 62 65 82 C66 104 82 118 100 118 C118 118 134 104 135 82 C136 62 126 43 100 43 Z', c, 'fill-rule="evenodd"') +
      line('M100 30 C68 32 59 60 60 84', shade(c, 0.35), 3) + line('M78 132 Q100 146 130 122', shade(c, -0.25), 2.5)];
  };
  HAIR['hair-wrap'] = function (c) {
    var p = shade(c, 0.45);
    return [path('M58 62 C30 30 58 4 84 14 C96 -6 134 0 134 16 C162 16 166 48 142 62 Z', c), path('M60 66 C56 36 78 24 100 24 C122 24 144 36 140 66 C128 50 72 50 60 66 Z', c) + line('M66 48 Q100 30 134 48 M74 34 Q100 22 126 34', p, 3) + dotsAt([[78, 20], [116, 14], [96, 40], [142, 40], [58, 40]], p, 4)];
  };
  HAIR['hair-highpony'] = function (c) { return [path('M112 30 C130 -2 172 8 166 50 C162 90 176 130 160 178 C150 150 140 110 146 70 C148 36 132 32 118 42 Z', c) + path(CAP, c), path(SCALP, c) + ring(122, 30, 7, '#8b5cf6')]; };
  HAIR['hair-flowerbun'] = function (c) { return [ring(134, 110, 20, c) + path(CAP, c), path(FRINGE, c) + flower(132, 96, 6, '#ffffff') + flower(146, 108, 6, '#ff9ecb') + flower(144, 124, 5, '#ffffff')]; };
  HAIR['hair-waves'] = function (c) { return [path('M100 26 C58 26 50 60 58 80 C46 92 60 102 52 112 C46 130 70 136 82 122 L118 122 C130 136 154 130 148 112 C140 102 154 92 142 80 C150 60 142 26 100 26 Z', c), path('M60 76 C56 40 78 28 100 28 C122 28 144 40 140 76 C130 60 134 50 120 46 C112 58 96 42 86 52 C76 60 70 52 60 76 Z', c)]; };
  HAIR['hair-fishtail'] = function (c) {
    var t = '';
    for (var i = 0; i < 7; i++) t += path('M' + (56 + i) + ' ' + (92 + i * 13) + ' L' + (68 + i) + ' ' + (104 + i * 13) + ' L' + (80 + i) + ' ' + (92 + i * 13) + ' L' + (68 + i) + ' ' + (98 + i * 13) + ' Z', c) + ring(68 + i, 104 + i * 13, 6, c);
    return [path(CAP, c), path(FRINGE, c) + t + ring(74, 190, 4, '#2fc4c9')];
  };
  HAIR['hair-crownbraid'] = function (c) {
    var crown = '';
    for (var i = 0; i <= 10; i++) { var a = Math.PI + Math.PI * i / 10; crown += ring(Math.round(100 + 38 * Math.cos(a)), Math.round(60 + 30 * Math.sin(a)), 7.5, c); }
    return [path(CAP, c), path(SCALP, c) + crown + flower(132, 44, 5, '#ffffff')];
  };
  HAIR['hair-messybun'] = function (c) { return [ring(106, 24, 20, c) + ring(92, 18, 10, c) + ring(122, 30, 9, c) + path(CAP, c), path(FRINGE, c) + line('M62 66 Q52 92 62 112 M138 66 Q148 92 138 112', c, 4)]; };

  // ---- extras and shoes to go with them ----
  ACC['head-kanzashi'] = function (c) { return flower(132, 42, 8, c) + flower(142, 56, 6, '#ffffff') + line('M142 60 V84', GOLD, 2) + dotsAt([[142, 72], [142, 84]], c, 3); };
  ACC['head-gele'] = function (c) { var p = shade(c, 0.4); return path('M56 52 C26 40 40 -2 76 16 C78 -14 130 -12 130 14 C168 -2 180 46 144 52 Q100 34 56 52 Z', c) + line('M76 18 Q100 34 132 16 M58 46 Q70 26 86 36 M142 46 Q128 26 114 36', p, 3) + line('M58 50 Q100 34 142 50', GOLD, 4); };
  ACC['head-tikka'] = function (c) { return line('M100 28 V54', GOLD, 2.5) + ring(100, 58, 5.5, c) + circle(100, 58, 2.2, '#e8323f') + circle(100, 66, 2, '#ffffff'); };
  ACC['head-comb'] = function (c) { return path('M108 36 Q126 14 142 40 Z', '#2b2b35') + flower(134, 44, 9, c) + '<ellipse cx="147" cy="56" rx="8" ry="4" fill="#3e9b52"/>'; };
  ACC['head-welsh'] = function (c) { return path('M58 54 Q100 44 142 54 L140 66 Q100 54 60 66 Z', '#ffffff') + path('M76 46 L82 -10 H118 L124 46 Z', c) + '<ellipse cx="100" cy="46" rx="46" ry="8" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>'; };
  ACC['head-bonnet'] = function (c) { return path('M58 74 C50 30 78 10 100 6 C122 10 150 30 142 74 L162 56 C150 40 140 44 134 48 Q100 24 66 48 C60 44 50 40 38 56 Z', c) + line('M68 46 Q100 24 132 46', '#b9c1cf', 2, 'stroke-dasharray="3 3"'); };
  ACC['head-blossom'] = function (c) { return line('M58 60 Q72 40 92 36', '#6e4430', 3) + flower(62, 58, 7, c) + flower(76, 42, 6, '#ffffff') + flower(92, 36, 6, c); };
  ACC['head-feathers'] = function (c) { return [[-40, '#ff5fa2'], [-20, '#ffd23f'], [0, c], [20, '#8b5cf6'], [40, '#52c46b']].map(function (f) { return '<g transform="rotate(' + f[0] + ' 100 56)"><ellipse cx="100" cy="8" rx="10" ry="30" fill="' + f[1] + '" stroke="' + INK + '" stroke-width="1.4"/></g>'; }).join('') + line('M64 50 Q100 26 136 50', GOLD, 7) + ring(100, 38, 6, '#e8323f'); };
  ACC['head-safari'] = function (c) { return path('M66 46 C66 2 134 2 134 46 Z', c) + '<ellipse cx="100" cy="47" rx="52" ry="9" fill="' + shade(c, 0.2) + '" stroke="' + INK + '" stroke-width="1.6"/>' + line('M68 40 H132', shade(c, -0.35), 5); };
  ACC['face-bindi'] = function (c) { return circle(100, 62, 3.6, c) + circle(100, 56, 1.5, GOLD); };
  ACC['hand-fan'] = function (c) { return path('M136 212 L98 176 A52 52 0 0 1 174 176 Z', c) + line('M136 210 L104 172 M136 210 L120 160 M136 210 L136 156 M136 210 L152 160 M136 210 L168 172', GOLD, 1.8) + flower(136, 172, 6, '#ffffff'); };
  ACC['hand-lantern'] = function (c) { return line('M136 208 V222', '#6e4430', 3) + '<ellipse cx="136" cy="240" rx="18" ry="19" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>' + line('M136 222 V258 M126 226 q-7 14 0 28 M146 226 q7 14 0 28', GOLD, 2) + line('M136 260 v14', GOLD, 5); };
  ACC['hand-diya'] = function (c) { return path('M116 196 Q136 224 158 194 Q146 204 116 196 Z', c) + path('M138 196 C126 184 138 176 137 166 C150 178 150 190 138 196 Z', '#ffd23f') + circle(138, 190, 3, '#ffffff'); };
  ACC['hand-brush'] = function (c) { return line('M130 228 L158 168', '#e8b06a', 6) + line('M156 172 L161 162', '#b9c1cf', 9) + path('M157 164 Q162 144 176 138 Q178 156 166 168 Z', c); };
  ACC['hand-binoculars'] = function (c) { return ring(126, 214, 12, c) + ring(148, 214, 12, c) + circle(126, 214, 6, '#bfeaff') + circle(148, 214, 6, '#bfeaff') + path('M132 200 H142 V212 H132 Z', c); };
  SHOES['shoe-geta'] = function (c) { return path('M80 328 H98 V344 H80 Z', '#ffffff') + path('M72 340 H101 V345 H72 Z', '#c98f5a') + path('M76 345 H83 V352 H76 Z M89 345 H96 V352 H89 Z', '#c98f5a') + line('M78 340 L87 330 L96 340', c, 3.5); };
  SHOES['shoe-jutti'] = function (c) { return path('M82 332 Q90 340 97 332 L98 343 Q86 349 72 346 Q66 340 68 332 Q74 340 82 332 Z', c) + dotsAt([[84, 342], [90, 341], [78, 342]], '#e8323f', 1.8); };
  SHOES['shoe-clogs'] = function (c) { return path('M80 328 H98 Q100 350 88 349 Q70 350 66 336 Q72 338 80 328 Z', c) + flower(86, 340, 3, '#e8323f'); };
  SHOES['shoe-hiking'] = function (c) { return path('M80 310 H99 L98 342 H72 Q68 332 82 328 Z', c) + path('M70 341 H100 V348 H70 Z', '#4a3a50') + line('M84 316 L95 322 M95 316 L84 322', '#ffd23f', 2) + line('M80 310 H99', '#e8323f', 5); };

  function arm(o, side, angle, sleeve, sleeveColor, hand) {
    var x = side < 0 ? 76 : 124;
    var hx = side < 0 ? 64 : 136;
    var d = 'M' + x + ' 130 L' + hx + ' 208';
    var s = line(d, INK, 15) + line(d, o.skin, 12) + ring(hx, 209, 7.5, o.skin);
    if (sleeve === 3) {
      // A wide sleeve that hangs down below the arm.
      var out = side < 0 ? -1 : 1;
      s += path('M' + (x - out * 6) + ' 124 L' + (x + out * 8) + ' 128 L' + (hx + out * 11) + ' 196 L' + (hx + out * 8) + ' 226 Q' + (hx - out * 6) + ' 234 ' + (hx - out * 12) + ' 220 L' + (hx - out * 9) + ' 186 L' + (x - out * 6) + ' 152 Z', sleeveColor);
    } else if (sleeve) {
      var t = sleeve === 1 ? 0.34 : 0.9;
      var sd = 'M' + x + ' 130 L' + (x + (hx - x) * t).toFixed(1) + ' ' + (130 + 78 * t).toFixed(1);
      s += line(sd, INK, 20) + line(sd, sleeveColor, 17);
    }
    s += bracelets(o, side);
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
      face(o) + acc('neck') + acc('face') + hair[1] + acc('ears') + acc('head') +
      arm(o, -1, pose.l, sleeve, upperColor, '') +
      arm(o, 1, pose.r, sleeve, upperColor, acc('hand')) +
      (has('pet') ? petAt(o) : '');
    return svg('-30 -12 260 372', s);
  }

  var THUMB_BOX = { hair: '38 16 124 124', top: '58 108 84 96', bottom: '42 176 116 168', dress: '26 114 148 236',
    shoes: '62 268 76 86', head: '40 -14 120 120', ears: '46 76 108 44', wrist: '-14 -14 28 28', face: '54 36 92 70', neck: '66 104 68 92', back: '10 70 180 260' };
  var HAND_BOX = { 'hand-balloon': '126 36 68 180', 'hand-umbrella': '84 68 104 170', 'hand-cocoa': '116 172 52 58',
    'hand-wand': '124 132 66 90', 'hand-bag': '108 196 56 62', 'hand-icecream': '116 150 40 86', 'hand-bouquet': '110 156 52 78', 'hand-mic': '124 160 42 68', 'hand-fan': '92 150 88 68', 'hand-lantern': '110 200 52 80', 'hand-diya': '108 160 58 56', 'hand-brush': '124 132 58 100', 'hand-binoculars': '110 196 54 34', 'hand-lolly': '130 132 48 96', 'hand-spyglass': '104 174 66 68', 'hand-teddy': '116 196 48 56', 'hand-guitar': '82 112 120 160' };

  function renderThumb(id, color) {
    var it = L.item(id);
    var c = color || it.color;
    var inner, box = THUMB_BOX[it.slot];
    if (it.slot === 'hair') {
      var h = HAIR[id](c);
      inner = h[0] + ring(100, 74, 40, '#f5c6a0') + h[1];
      if (id === 'hair-mermaid' || id === 'hair-braids' || id === 'hair-sidebraid') box = '24 18 152 198';
      else if (id === 'hair-twin' || id === 'hair-straight') box = '18 14 164 178';
      else if (id === 'hair-boxbraids' || id === 'hair-locs' || id === 'hair-french' || id === 'hair-fishtail' || id === 'hair-ribbons' || id === 'hair-highpony' || id === 'hair-hijab') box = '24 8 152 186';
      else if (id === 'hair-wrap' || id === 'hair-puffs') box = '22 -8 156 150';
      else box = '42 14 136 140';
    } else if (it.slot === 'pet') { inner = PETS[id](c); box = '-36 -52 72 90'; }
    else if (it.slot === 'top') inner = TOPS[id].body(c) + thumbSleeves(TOPS[id].sleeve, c);
    else if (it.slot === 'dress') inner = DRESSES[id].body(c) + thumbSleeves(DRESSES[id].sleeve, c);
    else if (it.slot === 'bottom') inner = BOTTOMS[id](c);
    else if (it.slot === 'shoes') inner = pair(SHOES[id](c));
    else if (it.slot === 'wrist') inner = WRIST[id](c);
    else {
      inner = ACC[id](c);
      if (it.slot === 'hand') box = HAND_BOX[id];
    }
    return svg(box, inner);
  }
  function thumbSleeves(len, c) {
    if (!len) return '';
    if (len === 3) return pair(path('M84 122 L74 130 L58 196 L62 226 Q76 232 80 218 L80 160 Z', c));
    var end = len === 1 ? 'L72 154' : 'L66 196';
    return pair(line('M77 130 ' + end, INK, 18) + line('M77 130 ' + end, c, 15));
  }

  var api = { POSES: POSES, renderDoll: renderDoll, renderThumb: renderThumb };
  if (typeof module !== 'undefined') module.exports = api; else root.RS_ART = api;
})(this);
