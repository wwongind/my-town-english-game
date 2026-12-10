/* ==========================================================================
   My Town — Friendly Audio & Speech Engine
   - Web Speech API English pronunciation (kid-friendly pace, slow mode option)
   - Web Audio API joyful toy sound effects (zero external MP3 dependencies)
   ========================================================================== */

window.TOWN_AUDIO = (function () {
  'use strict';

  let audioCtx = null;
  let muted = false;
  let slowMode = false;
  let preferredVoice = null;

  function ensureContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function loadBestVoice() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;

    // Prefer clear US English voices suitable for young learners
    const priorities = [
      function (v) { return /en-US/i.test(v.lang) && /Samantha|Aria|Jenny|Google US English|Zira/i.test(v.name); },
      function (v) { return /en-US/i.test(v.lang); },
      function (v) { return /^en/i.test(v.lang); }
    ];

    for (let i = 0; i < priorities.length; i++) {
      const match = voices.find(priorities[i]);
      if (match) {
        preferredVoice = match;
        return;
      }
    }
  }

  if ('speechSynthesis' in window) {
    loadBestVoice();
    window.speechSynthesis.onvoiceschanged = loadBestVoice;
  }

  function speak(text, options) {
    if (muted || !text) return;
    if (!('speechSynthesis' in window)) return;

    const opts = options || {};
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      if (preferredVoice) utter.voice = preferredVoice;
      const baseRate = slowMode ? 0.74 : 0.92;
      utter.rate = opts.rate || baseRate;
      utter.pitch = opts.pitch || 1.08;
      utter.volume = 1;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // Fail silently if speech synthesis is unavailable
    }
  }

  function playTone(freq, startOffset, duration, type, volume) {
    if (muted) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + (startOffset || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const vol = volume || 0.16;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playEffect(type) {
    if (muted) return;
    switch (type) {
      case 'busHorn':
        playTone(290, 0, 0.18, 'sawtooth', 0.09);
        playTone(365, 0, 0.18, 'triangle', 0.12);
        playTone(290, 0.24, 0.22, 'sawtooth', 0.09);
        playTone(365, 0.24, 0.22, 'triangle', 0.12);
        break;
      case 'taxiHorn':
        playTone(460, 0, 0.12, 'triangle', 0.14);
        playTone(540, 0.15, 0.16, 'triangle', 0.14);
        break;
      case 'siren':
        playTone(580, 0, 0.18, 'sine', 0.12);
        playTone(760, 0.18, 0.18, 'sine', 0.12);
        playTone(580, 0.36, 0.18, 'sine', 0.11);
        break;
      case 'bell':
        playTone(880, 0, 0.28, 'sine', 0.14);
        playTone(1318, 0.12, 0.35, 'sine', 0.11);
        break;
      case 'chime':
        playTone(523.25, 0, 0.18, 'sine', 0.13);
        playTone(659.25, 0.12, 0.24, 'sine', 0.13);
        break;
      case 'whistle':
        playTone(980, 0, 0.1, 'sine', 0.1);
        playTone(1180, 0.11, 0.14, 'sine', 0.11);
        break;
      case 'mail':
        playTone(587.33, 0, 0.14, 'triangle', 0.13);
        playTone(880, 0.12, 0.2, 'triangle', 0.12);
        break;
      case 'cash':
        playTone(1046.5, 0, 0.12, 'sine', 0.13);
        playTone(1568, 0.09, 0.25, 'sine', 0.12);
        break;
      case 'correct':
        playTone(523.25, 0, 0.14, 'triangle', 0.16);
        playTone(659.25, 0.1, 0.14, 'triangle', 0.16);
        playTone(783.99, 0.2, 0.26, 'triangle', 0.18);
        break;
      case 'celebrate':
        playTone(523.25, 0, 0.12, 'triangle', 0.16);
        playTone(659.25, 0.1, 0.12, 'triangle', 0.16);
        playTone(783.99, 0.2, 0.14, 'triangle', 0.16);
        playTone(1046.5, 0.32, 0.36, 'triangle', 0.19);
        break;
      case 'tryAgain':
        // Gentle friendly boop — never scary for preschoolers
        playTone(330, 0, 0.14, 'sine', 0.11);
        playTone(280, 0.12, 0.18, 'sine', 0.1);
        break;
      case 'pop':
      default:
        playTone(620, 0, 0.09, 'sine', 0.12);
        break;
    }
  }

  function setMuted(val) {
    muted = Boolean(val);
    if (muted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function isMuted() {
    return muted;
  }

  function setSlowMode(val) {
    slowMode = Boolean(val);
  }

  function isSlowMode() {
    return slowMode;
  }

  return {
    speak: speak,
    playEffect: playEffect,
    setMuted: setMuted,
    isMuted: isMuted,
    setSlowMode: setSlowMode,
    isSlowMode: isSlowMode
  };
})();
