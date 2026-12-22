// Tiny synthesised sounds, so there are no audio files.
(function (root) {
  'use strict';
  var ctx = null;
  var muted = false;
  var loop = null;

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
    music: function () {
      api.stop();
      if (!ready()) return;
      var beat = 0;
      var tune = [523, 659, 784, 659, 587, 740, 880, 740];
      loop = setInterval(function () {
        play([[tune[beat % tune.length], 0, 0.18], [beat % 2 ? 196 : 131, 0, 0.2, 'sine', 0.2]]);
        beat++;
      }, 250);
    },
    stop: function () { clearInterval(loop); loop = null; },
    setMuted: function (m) { muted = m; if (m) api.stop(); }
  };
  root.RS_AUDIO = api;
})(this);
