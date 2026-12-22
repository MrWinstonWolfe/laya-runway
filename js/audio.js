// Tiny synthesised sounds, so there are no audio files.
(function (root) {
  'use strict';
  var ctx = null;
  var muted = false;
  var loop = null;

  // tune 0 is a rest; a bass note plays every `every` beats.
  var TRACKS = {
    pop: { ms: 250, wave: 'triangle', length: 0.18, volume: 0.12, every: 2, tune: [523, 659, 784, 659, 587, 740, 880, 740], bass: [131, 196, 147, 220] },
    disco: { ms: 180, wave: 'square', length: 0.1, volume: 0.04, every: 2, tune: [440, 0, 440, 523, 0, 659, 587, 523, 392, 0, 392, 440, 0, 523, 440, 0], bass: [110, 220, 110, 220, 98, 196, 98, 196] },
    royal: { ms: 320, wave: 'triangle', length: 0.34, volume: 0.12, every: 3, tune: [392, 523, 659, 784, 659, 523, 440, 587, 698, 880, 698, 587], bass: [131, 131, 147, 147] },
    rock: { ms: 200, wave: 'sawtooth', length: 0.14, volume: 0.045, every: 2, tune: [330, 330, 392, 330, 440, 330, 392, 0, 294, 294, 349, 294, 392, 294, 330, 0], bass: [82, 82, 98, 73] },
    chill: { ms: 420, wave: 'sine', length: 0.6, volume: 0.14, every: 4, tune: [523, 659, 784, 988, 880, 0, 698, 784, 440, 523, 659, 784, 698, 0, 587, 0], bass: [131, 175, 110, 147] },
    island: { ms: 210, wave: 'triangle', length: 0.16, volume: 0.13, every: 3, tune: [659, 0, 784, 880, 0, 784, 659, 587, 0, 523, 587, 659], bass: [131, 175, 196, 175] },
    samba: { ms: 150, wave: 'triangle', length: 0.1, volume: 0.12, every: 3, tune: [784, 0, 880, 784, 0, 659, 784, 0, 988, 880, 0, 784], bass: [196, 262, 220, 262] },
    lullaby: { ms: 460, wave: 'sine', length: 0.7, volume: 0.13, every: 3, tune: [659, 587, 523, 659, 587, 523, 784, 698, 659, 698, 659, 587], bass: [131, 98, 110, 98] },
    arcade: { ms: 140, wave: 'square', length: 0.08, volume: 0.035, every: 2, tune: [523, 659, 784, 1047, 784, 659, 523, 0, 587, 740, 880, 1175, 880, 740, 587, 0], bass: [131, 131, 147, 147] },
    jazz: { ms: 280, wave: 'triangle', length: 0.22, volume: 0.12, every: 2, tune: [523, 0, 622, 698, 740, 784, 0, 622, 523, 466, 523, 0], bass: [131, 165, 196, 220] },
    march: { ms: 240, wave: 'square', length: 0.12, volume: 0.04, every: 2, tune: [392, 392, 523, 523, 587, 587, 659, 0, 659, 587, 523, 587, 523, 0, 392, 0], bass: [131, 98] },
    fairytale: { ms: 230, wave: 'sine', length: 0.5, volume: 0.11, every: 4, tune: [1047, 1319, 1568, 1319, 1175, 1397, 1760, 1397, 988, 1175, 1568, 1175], bass: [262, 294, 247] },
    spooky: { ms: 340, wave: 'triangle', length: 0.3, volume: 0.12, every: 2, tune: [440, 523, 659, 622, 659, 523, 440, 0, 415, 494, 587, 554, 587, 494, 415, 0], bass: [110, 110, 104, 104] },
    dreamy: { ms: 300, wave: 'sine', length: 0.8, volume: 0.11, every: 6, tune: [784, 988, 1175, 1319, 1175, 988, 740, 880, 1047, 1175, 1047, 880], bass: [196, 185, 165, 175] }
  };

  function note(freq, start, length, type, volume) {
    var t = ctx.currentTime + start;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume || 0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + length);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + length);
  }
  function ready() {
    if (muted) return false;
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return false;
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function play(notes) { if (ready()) notes.forEach(function (n) { note(n[0], n[1], n[2], n[3], n[4]); }); }

  var api = {
    tap: function () { play([[660, 0, 0.08]]); },
    tick: function () { play([[880, 0, 0.1, 'square', 0.05]]); },
    theme: function () { play([[523, 0, 0.15], [659, 0.12, 0.15], [784, 0.24, 0.3]]); },
    stars: function () { play([[659, 0, 0.15], [784, 0.15, 0.15], [988, 0.3, 0.15], [1319, 0.45, 0.45]]); },
    music: function (id) {
      api.stop();
      var t = TRACKS[id || 'pop'];
      if (!t || !ready()) return;
      var beat = 0;
      loop = setInterval(function () {
        var n = t.tune[beat % t.tune.length];
        if (n) play([[n, 0, t.length, t.wave, t.volume]]);
        if (beat % t.every === 0) play([[t.bass[(beat / t.every) % t.bass.length], 0, t.length + 0.08, 'sine', 0.2]]);
        beat++;
      }, t.ms);
    },
    // A different little sound for each kind of thing you put on.
    wear: function (cat) {
      var fx = {
        dress: [[392, 0, 0.12, 'sine'], [523, 0.06, 0.12, 'sine'], [784, 0.12, 0.2, 'sine']],
        top: [[440, 0, 0.1, 'sine'], [660, 0.07, 0.14, 'sine']],
        bottom: [[370, 0, 0.1, 'sine'], [554, 0.07, 0.14, 'sine']],
        shoes: [[220, 0, 0.05, 'square', 0.08], [220, 0.13, 0.05, 'square', 0.08]],
        jewel: [[1568, 0, 0.12, 'sine', 0.09], [2093, 0.07, 0.14, 'sine', 0.08], [2637, 0.14, 0.3, 'sine', 0.07]],
        hair: [[880, 0, 0.06], [988, 0.06, 0.06], [1175, 0.12, 0.1]],
        acc: [[698, 0, 0.08], [932, 0.08, 0.12]]
      };
      play(fx[cat] || fx.acc);
    },
    pet: function (id) {
      var calls = {
        bird: [[1760, 0, 0.07, 'sine'], [2349, 0.09, 0.07, 'sine'], [1976, 0.18, 0.12, 'sine']],
        small: [[1319, 0, 0.06, 'triangle'], [1568, 0.1, 0.1, 'triangle']],
        cat: [[740, 0, 0.12, 'triangle'], [880, 0.1, 0.14, 'triangle'], [622, 0.23, 0.22, 'triangle']],
        dog: [[294, 0, 0.09, 'sawtooth', 0.08], [330, 0.16, 0.12, 'sawtooth', 0.08]],
        big: [[196, 0, 0.18, 'square', 0.05], [247, 0.16, 0.25, 'square', 0.05]],
        water: [[523, 0, 0.08, 'sine'], [784, 0.08, 0.08, 'sine'], [1047, 0.16, 0.12, 'sine']],
        magic: [[1047, 0, 0.15, 'sine'], [1319, 0.1, 0.15, 'sine'], [1568, 0.2, 0.15, 'sine'], [2093, 0.3, 0.4, 'sine']]
      };
      var groups = { bird: 'parrot duck owl penguin', small: 'bunny hamster hedgehog', cat: 'kitten fox', dog: 'puppy seal', big: 'pony pig lamb tiger panda koala monkey', water: 'fish turtle frog axolotl', magic: 'unicorn dragon' };
      var name = String(id).replace('pet-', '');
      var kind = Object.keys(groups).filter(function (k) { return groups[k].split(' ').indexOf(name) >= 0; })[0];
      play(calls[kind || 'small']);
    },
    camera: function () { play([[2200, 0, 0.03, 'square', 0.08], [1400, 0.07, 0.05, 'square', 0.08]]); },
    cheer: function () {
      if (!ready()) return;
      // Applause: lots of tiny quiet claps.
      for (var i = 0; i < 70; i++) note(900 + (i * 389) % 1700, (i * 0.618) % 1.4, 0.025, 'square', 0.015);
      note(784, 0.1, 0.3, 'triangle', 0.1);
      note(1047, 0.4, 0.6, 'triangle', 0.1);
    },
    tracks: Object.keys(TRACKS),
    stop: function () { clearInterval(loop); loop = null; },
    setMuted: function (m) { muted = m; if (m) api.stop(); }
  };
  root.RS_AUDIO = api;
})(this);
