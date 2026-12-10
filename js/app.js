/* ==========================================================================
   My Town — Main Application Controller
   Handles navigation, star/sticker persistence, accessibility, confetti,
   and Parent/Teacher guide modals.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'my_town_unit4_state_v1';

  let state = loadState();
  let activeActivity = 'explore';
  let currentGameInstance = null;
  let lastFocusedTrigger = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
          showVi: parsed.showVi !== false,
          visitedPlaces: parsed.visitedPlaces && typeof parsed.visitedPlaces === 'object' ? parsed.visitedPlaces : {},
          exploreBonusAwarded: Boolean(parsed.exploreBonusAwarded)
        };
      }
    } catch (e) {
      // Ignore storage failures
    }
    return { stars: 0, showVi: true, visitedPlaces: {}, exploreBonusAwarded: false };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage failures
    }
  }

  function updateStarUI() {
    const countEl = document.getElementById('star-count');
    if (countEl) countEl.textContent = String(state.stars);
  }

  function addStars(amount) {
    state.stars += amount;
    saveState();
    updateStarUI();
  }

  function launchConfetti(count) {
    const layer = document.getElementById('confetti-layer');
    if (!layer) return;
    const colors = ['#f4b41a', '#e5534b', '#2589d8', '#2e9d5b', '#ec7d2c', '#1d9a94'];
    const total = count || 28;

    for (let i = 0; i < total; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 96 + 'vw';
      piece.style.top = '-14px';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.25) + 's';
      layer.appendChild(piece);
      setTimeout(function () {
        if (piece.parentNode) piece.parentNode.removeChild(piece);
      }, 1700);
    }
  }

  function renderNav() {
    const navEl = document.getElementById('activity-nav');
    if (!navEl) return;

    navEl.innerHTML = TOWN_DATA.ACTIVITIES.map(function (act) {
      const isActive = act.id === activeActivity;
      return (
        '<button type="button" class="nav-card ' + (isActive ? 'is-active' : '') + '" ' +
          'data-activity="' + act.id + '" data-accent="' + act.accent + '" ' +
          'aria-current="' + (isActive ? 'page' : 'false') + '">' +
          '<span class="nav-card__icon" aria-hidden="true">' + TOWN_ART.getIcon(act.icon) + '</span>' +
          '<span>' +
            '<span class="nav-card__title">' + act.title + '</span>' +
            '<span class="nav-card__sub vi-hint">' + act.subtitleVi + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    navEl.querySelectorAll('[data-activity]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        TOWN_AUDIO.playEffect('pop');
        navigateTo(btn.getAttribute('data-activity'));
      });
    });
  }

  function navigateTo(activityId) {
    if (!TOWN_GAMES[activityId]) return;
    if (currentGameInstance && typeof currentGameInstance.destroy === 'function') {
      currentGameInstance.destroy();
    }
    activeActivity = activityId;
    renderNav();

    const stageEl = document.getElementById('game-stage');
    if (!stageEl) return;

    currentGameInstance = TOWN_GAMES[activityId](stageEl, {
      addStars: addStars,
      launchConfetti: launchConfetti,
      navigateTo: navigateTo,
      getVisitedPlaces: function () { return state.visitedPlaces; },
      markPlaceVisited: function (id) {
        const first = !state.visitedPlaces[id];
        state.visitedPlaces[id] = true;
        saveState();
        return first;
      },
      isExploreBonusAwarded: function () { return state.exploreBonusAwarded; },
      setExploreBonusAwarded: function () {
        state.exploreBonusAwarded = true;
        saveState();
      }
    });
  }

  function renderStickersModal() {
    const grid = document.getElementById('sticker-grid');
    if (!grid) return;

    grid.innerHTML = TOWN_DATA.VOCAB.map(function (item, idx) {
      const neededStars = (idx + 1) * 2;
      const unlocked = state.stars >= neededStars;
      return (
        '<div class="sticker-tile ' + (unlocked ? '' : 'is-locked') + '">' +
          '<div class="sticker-tile__art">' + TOWN_ART.getVocabSvg(item.id) + '</div>' +
          '<strong>' + item.display + '</strong>' +
          '<span style="font-size:0.82rem; font-weight:700; color:var(--ink-secondary);">' +
            (unlocked ? '⭐ Unlocked!' : '🔒 ' + neededStars + ' ⭐') +
          '</span>' +
        '</div>'
      );
    }).join('');
  }

  function openModal(modalId, triggerEl) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    if (modalId === 'modal-stickers') {
      renderStickersModal();
    }
    modal.hidden = false;
    const closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function applyViToggleUI() {
    document.body.classList.toggle('hide-vi', !state.showVi);
    const btnVi = document.getElementById('btn-vi');
    if (btnVi) btnVi.setAttribute('aria-pressed', String(state.showVi));
  }

  function initHeaderIconsAndControls() {
    const brandIcon = document.getElementById('brand-icon');
    if (brandIcon) brandIcon.innerHTML = TOWN_ART.getVocabSvg('bus');

    const starWrap = document.getElementById('star-icon-wrap');
    if (starWrap) starWrap.innerHTML = TOWN_ART.getIcon('star');

    updateStarUI();
    applyViToggleUI();

    const btnSound = document.getElementById('btn-sound');
    const soundLabel = document.getElementById('sound-label');
    if (btnSound) {
      btnSound.addEventListener('click', function () {
        const nextMuted = !TOWN_AUDIO.isMuted();
        TOWN_AUDIO.setMuted(nextMuted);
        btnSound.setAttribute('aria-pressed', String(nextMuted));
        if (soundLabel) soundLabel.textContent = nextMuted ? '🔇 Muted' : '🔊 Sound On';
        if (!nextMuted) TOWN_AUDIO.playEffect('pop');
      });
    }

    const btnSlow = document.getElementById('btn-slow');
    const slowLabel = document.getElementById('slow-label');
    if (btnSlow) {
      btnSlow.addEventListener('click', function () {
        const nextSlow = !TOWN_AUDIO.isSlowMode();
        TOWN_AUDIO.setSlowMode(nextSlow);
        btnSlow.setAttribute('aria-pressed', String(nextSlow));
        if (slowLabel) slowLabel.textContent = nextSlow ? '🐢 Slow' : '🐇 Normal';
        TOWN_AUDIO.speak(nextSlow ? 'Slow voice!' : 'Normal voice!');
      });
    }

    const btnVi = document.getElementById('btn-vi');
    if (btnVi) {
      btnVi.addEventListener('click', function () {
        state.showVi = !state.showVi;
        saveState();
        applyViToggleUI();
        TOWN_AUDIO.playEffect('pop');
      });
    }

    const btnStickers = document.getElementById('btn-stickers');
    if (btnStickers) {
      btnStickers.addEventListener('click', function () {
        TOWN_AUDIO.playEffect('pop');
        openModal('modal-stickers', btnStickers);
      });
    }

    const btnGuide = document.getElementById('btn-guide');
    if (btnGuide) {
      btnGuide.addEventListener('click', function () {
        TOWN_AUDIO.playEffect('pop');
        openModal('modal-guide', btnGuide);
      });
    }

    const btnReset = document.getElementById('btn-reset-progress');
    if (btnReset) {
      btnReset.addEventListener('click', function () {
        state.stars = 0;
        state.visitedPlaces = {};
        state.exploreBonusAwarded = false;
        saveState();
        updateStarUI();
        TOWN_AUDIO.playEffect('pop');
        closeModal('modal-guide');
        navigateTo(activeActivity);
      });
    }

    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeModal(btn.getAttribute('data-close-modal'));
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal('modal-stickers');
        closeModal('modal-guide');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderIconsAndControls();
    navigateTo('explore');
  });
})();
