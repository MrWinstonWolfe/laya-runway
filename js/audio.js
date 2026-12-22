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
    stop: function () { clearInterval(loop); loop = null; },
    setMuted: function (m) { muted = m; if (m) api.stop(); }
  };
  root.RS_AUDIO = api;
})(this);
