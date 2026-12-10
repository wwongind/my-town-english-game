/* ==========================================================================
   My Town — Five Interactive Preschool Mini-Games
   Aligned with Pearson My Little Island 3, Unit 4: My Town
   ========================================================================== */

window.TOWN_GAMES = (function () {
  'use strict';

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function pickDistractors(pool, excludeId, count) {
    const filtered = pool.filter(function (item) { return item.id !== excludeId; });
    return shuffle(filtered).slice(0, count);
  }

  function renderProgressDots(total, currentIdx) {
    let html = '<div class="progress-dots" aria-label="Progress ' + Math.min(currentIdx + 1, total) + ' of ' + total + '">';
    for (let i = 0; i < total; i++) {
      const cls = i < currentIdx ? 'is-done' : (i === currentIdx ? 'is-current' : '');
      html += '<span class="progress-dot ' + cls + '"></span>';
    }
    html += '</div>';
    return html;
  }

  function renderCelebration(title, viText, onReplayLabel, nextActivityId, nextLabel) {
    return (
      '<div class="celebration-card">' +
        '<div class="celebration-stars" aria-hidden="true">' +
          TOWN_ART.getIcon('star') + TOWN_ART.getIcon('star') + TOWN_ART.getIcon('star') +
        '</div>' +
        '<h2 class="stage-title">' + title + '</h2>' +
        '<p class="stage-subtitle vi-hint">' + viText + '</p>' +
        '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.75rem;">' +
          '<button type="button" class="pill-btn pill-btn--sun" data-action="replay">🔁 ' + onReplayLabel + '</button>' +
          '<button type="button" class="pill-btn pill-btn--primary" data-goto="' + nextActivityId + '">➡ ' + nextLabel + '</button>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     ACTIVITY 1: Interactive Town Map & Flashcards (8 Core Words)
     ======================================================================== */
  function createExploreGame(container, helpers) {
    let selectedId = 'fire_station';
    const visited = (helpers.getVisitedPlaces && helpers.getVisitedPlaces()) || {};

    const topRowIds = ['fire_station', 'hospital', 'police_station'];
    const roadIds = ['bus', 'taxi'];
    const bottomRowIds = ['post_office', 'school', 'store'];

    function renderSpot(id, isVehicle) {
      const item = TOWN_DATA.getVocabById(id);
      const isSelected = selectedId === id;
      const isVisited = Boolean(visited[id]);
      return (
        '<button type="button" class="map-spot ' +
          (isVehicle ? 'map-spot--vehicle ' : '') +
          (isSelected ? 'is-selected ' : '') +
          (isVisited ? 'is-visited' : '') +
          '" data-vocab-id="' + item.id + '" aria-label="' + item.display + '">' +
          '<span class="map-spot__art">' + TOWN_ART.getVocabSvg(item.id) + '</span>' +
          '<span class="map-spot__label">' + item.display + '</span>' +
        '</button>'
      );
    }

    function render() {
      const current = TOWN_DATA.getVocabById(selectedId);
      const visitedCount = Object.keys(visited).length;

      container.innerHTML =
        '<div class="stage-header">' +
          '<div>' +
            '<h2 class="stage-title">Explore My Town!</h2>' +
            '<p class="stage-subtitle vi-hint">Chạm vào từng tòa nhà và xe để nghe tiếng Anh (' + visitedCount + '/8 địa điểm)</p>' +
          '</div>' +
          renderProgressDots(8, visitedCount) +
        '</div>' +
        '<div class="town-map-wrapper">' +
          '<div class="town-scene" role="region" aria-label="Interactive Town Map">' +
            '<div class="scene-sun" aria-hidden="true"></div>' +
            '<div class="scene-cloud" aria-hidden="true"></div>' +
            '<div class="scene-cloud scene-cloud--two" aria-hidden="true"></div>' +
            '<div class="town-row">' + topRowIds.map(function (id) { return renderSpot(id, false); }).join('') + '</div>' +
            '<div class="town-road-band">' + roadIds.map(function (id) { return renderSpot(id, true); }).join('') + '</div>' +
            '<div class="town-row">' + bottomRowIds.map(function (id) { return renderSpot(id, false); }).join('') + '</div>' +
          '</div>' +
          '<section class="spotlight-panel" aria-label="Selected word card">' +
            '<div class="spotlight-art">' + TOWN_ART.getVocabSvg(current.id) + '</div>' +
            '<div class="spotlight-body">' +
              '<div class="spotlight-word">' + current.display + '</div>' +
              '<div class="spotlight-vi vi-hint">' + current.vi + '</div>' +
              '<div class="spotlight-sentence">“' + current.sentence + '”</div>' +
              '<p class="prompt-vi vi-hint">' + current.sentenceVi + '</p>' +
              '<div class="spotlight-actions">' +
                '<button type="button" class="pill-btn pill-btn--primary" id="btn-say-word">🔊 Say Word</button>' +
                '<button type="button" class="pill-btn pill-btn--sun" id="btn-say-sentence">💬 Say Sentence</button>' +
                '<button type="button" class="pill-btn" id="btn-say-slow">🐢 Slow</button>' +
              '</div>' +
            '</div>' +
          '</section>' +
        '</div>';

      bindEvents();
    }

    function bindEvents() {
      container.querySelectorAll('[data-vocab-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-vocab-id');
          selectedId = id;
          const item = TOWN_DATA.getVocabById(id);
          const firstVisit = helpers.markPlaceVisited ? helpers.markPlaceVisited(id) : !visited[id];
          visited[id] = true;

          TOWN_AUDIO.playEffect(item.soundType);
          setTimeout(function () {
            TOWN_AUDIO.speak(item.display + '! ' + item.sentence);
          }, 260);

          if (firstVisit) {
            helpers.addStars(1);
          }

          const alreadyAwarded = helpers.isExploreBonusAwarded ? helpers.isExploreBonusAwarded() : false;
          if (!alreadyAwarded && Object.keys(visited).length === TOWN_DATA.VOCAB.length) {
            if (helpers.setExploreBonusAwarded) helpers.setExploreBonusAwarded();
            setTimeout(function () {
              TOWN_AUDIO.playEffect('celebrate');
              helpers.launchConfetti();
              helpers.addStars(2);
            }, 600);
          }

          render();
        });
      });

      const current = TOWN_DATA.getVocabById(selectedId);
      const sayWordBtn = container.querySelector('#btn-say-word');
      const saySentBtn = container.querySelector('#btn-say-sentence');
      const saySlowBtn = container.querySelector('#btn-say-slow');

      if (sayWordBtn) {
        sayWordBtn.addEventListener('click', function () {
          TOWN_AUDIO.playEffect(current.soundType);
          setTimeout(function () { TOWN_AUDIO.speak(current.display); }, 180);
        });
      }
      if (saySentBtn) {
        saySentBtn.addEventListener('click', function () {
          TOWN_AUDIO.speak(current.sentence);
        });
      }
      if (saySlowBtn) {
        saySlowBtn.addEventListener('click', function () {
          TOWN_AUDIO.speak(current.display + '. ' + current.sentence, { rate: 0.7 });
        });
      }
    }

    render();
    return { destroy: function () {} };
  }

  /* ========================================================================
     ACTIVITY 2: Listen & Find (Audio Vocabulary Quiz)
     ======================================================================== */
  function createListenGame(container, helpers) {
    let difficulty = 3; // 3 cards (Easy for age 4) or 4 cards (Normal for age 5-6)
    let showLabels = false; // Default pure-listening mode for preschoolers
    let rounds = [];
    let roundIdx = 0;
    let locked = false;
    let feedback = { type: 'neutral', text: 'Tap the picture you hear!', vi: 'Bé hãy nghe và chạm vào hình đúng nhé!' };
    let currentChoices = [];
    let timerId = null;

    function startNewSession() {
      rounds = shuffle(TOWN_DATA.VOCAB);
      roundIdx = 0;
      locked = false;
      setupRound();
    }

    function setupRound() {
      if (roundIdx >= rounds.length) {
        renderDone();
        return;
      }
      locked = false;
      const target = rounds[roundIdx];
      const distractors = pickDistractors(TOWN_DATA.VOCAB, target.id, difficulty - 1);
      currentChoices = shuffle([target].concat(distractors));
      feedback = {
        type: 'neutral',
        text: 'Listen and tap the matching picture!',
        vi: 'Nghe thật kỹ rồi chọn hình đúng nào!'
      };
      render();
      speakPrompt();
    }

    function speakPrompt() {
      if (roundIdx >= rounds.length) return;
      const target = rounds[roundIdx];
      TOWN_AUDIO.speak('Find the ' + target.word + '!');
    }

    function renderDone() {
      TOWN_AUDIO.playEffect('celebrate');
      helpers.launchConfetti();
      TOWN_AUDIO.speak('Amazing job! You found every place in town!');
      container.innerHTML = renderCelebration(
        'Great Listening! 🎉',
        'Bé thật siêu! Bé đã nhận diện đúng cả 8 từ vựng chủ đề My Town!',
        'Play Again',
        'workers',
        'Next: Who Works Here?'
      );
      const replay = container.querySelector('[data-action="replay"]');
      if (replay) replay.addEventListener('click', startNewSession);
      const nextBtn = container.querySelector('[data-goto]');
      if (nextBtn) nextBtn.addEventListener('click', function () { helpers.navigateTo(nextBtn.getAttribute('data-goto')); });
    }

    function render() {
      const target = rounds[roundIdx];
      const gridClass = difficulty === 4 ? 'choice-grid choice-grid--4' : 'choice-grid choice-grid--3';

      container.innerHTML =
        '<div class="stage-header">' +
          '<div>' +
            '<h2 class="stage-title">Listen &amp; Find</h2>' +
            '<p class="stage-subtitle vi-hint">Nghe câu tiếng Anh và chọn bức tranh tương ứng</p>' +
          '</div>' +
          '<div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">' +
            '<button type="button" class="pill-btn" id="btn-toggle-labels" aria-pressed="' + showLabels + '">🔤 Hiện chữ</button>' +
            '<button type="button" class="pill-btn" id="btn-diff-3" aria-pressed="' + (difficulty === 3) + '">3 Hình (Dễ)</button>' +
            '<button type="button" class="pill-btn" id="btn-diff-4" aria-pressed="' + (difficulty === 4) + '">4 Hình</button>' +
            renderProgressDots(rounds.length, roundIdx) +
          '</div>' +
        '</div>' +
        '<div class="prompt-banner">' +
          '<button type="button" class="speaker-hero is-pulsing" id="btn-replay-prompt" aria-label="Listen to the word again">' +
            TOWN_ART.getIcon('speaker') +
          '</button>' +
          '<div class="prompt-text-wrap">' +
            '<div class="prompt-english">Find the <span style="color:var(--color-coral-dark)">' + target.display + '</span>!</div>' +
            '<div class="prompt-vi vi-hint">Hãy tìm: ' + target.vi + ' (Bấm nút loa để nghe lại)</div>' +
          '</div>' +
        '</div>' +
        '<div class="' + gridClass + '">' +
          currentChoices.map(function (item) {
            return (
              '<button type="button" class="choice-card" data-choice-id="' + item.id + '" aria-label="' + item.display + '">' +
                '<span class="choice-card__art">' + TOWN_ART.getVocabSvg(item.id) + '</span>' +
                (showLabels ? '<span class="choice-card__label">' + item.display + '</span>' : '') +
              '</button>'
            );
          }).join('') +
        '</div>' +
        '<div class="feedback-bar feedback-bar--' + feedback.type + '" id="listen-feedback">' +
          '<span>' + feedback.text + '</span>' +
          '<span class="vi-hint" style="font-size:0.9rem; opacity:0.85;">(' + feedback.vi + ')</span>' +
        '</div>';

      bindEvents();
    }

    function bindEvents() {
      const replayBtn = container.querySelector('#btn-replay-prompt');
      if (replayBtn) replayBtn.addEventListener('click', speakPrompt);

      const labelBtn = container.querySelector('#btn-toggle-labels');
      if (labelBtn) labelBtn.addEventListener('click', function () {
        showLabels = !showLabels;
        render();
      });

      const diff3 = container.querySelector('#btn-diff-3');
      const diff4 = container.querySelector('#btn-diff-4');
      if (diff3) diff3.addEventListener('click', function () {
        if (difficulty !== 3) { difficulty = 3; setupRound(); }
      });
      if (diff4) diff4.addEventListener('click', function () {
        if (difficulty !== 4) { difficulty = 4; setupRound(); }
      });

      const target = rounds[roundIdx];
      container.querySelectorAll('[data-choice-id]').forEach(function (card) {
        card.addEventListener('click', function () {
          if (locked) return;
          const pickedId = card.getAttribute('data-choice-id');
          const picked = TOWN_DATA.getVocabById(pickedId);

          if (pickedId === target.id) {
            locked = true;
            card.classList.add('is-correct');
            TOWN_AUDIO.playEffect('correct');
            helpers.addStars(1);
            helpers.launchConfetti(16);
            TOWN_AUDIO.speak('Yes! ' + target.display + '!');
            const fb = container.querySelector('#listen-feedback');
            if (fb) {
              fb.className = 'feedback-bar feedback-bar--success';
              fb.innerHTML = '⭐ Yay! That is the ' + target.display + '! <span class="vi-hint">(Chính xác! Bé giỏi quá!)</span>';
            }
            timerId = setTimeout(function () {
              roundIdx += 1;
              setupRound();
            }, 1350);
          } else {
            card.classList.remove('is-wrong');
            void card.offsetWidth;
            card.classList.add('is-wrong');
            TOWN_AUDIO.playEffect('tryAgain');
            TOWN_AUDIO.speak('Oops, that is the ' + picked.word + '. Find the ' + target.word + '!');
            const fb = container.querySelector('#listen-feedback');
            if (fb) {
              fb.className = 'feedback-bar feedback-bar--hint';
              fb.innerHTML = 'Try again! That is the ' + picked.display + '. <span class="vi-hint">(Đó là ' + picked.vi + ', bé tìm lại nhé!)</span>';
            }
          }
        });
      });
    }

    startNewSession();
    return {
      destroy: function () {
        if (timerId) clearTimeout(timerId);
      }
    };
  }

  /* ========================================================================
     ACTIVITY 3: Where Do They Work? (Unit 4 Core Sentence Structure)
     ======================================================================== */
  function createWorkersGame(container, helpers) {
    const placesPool = TOWN_DATA.VOCAB.filter(function (v) { return v.category === 'place'; });
    let rounds = [];
    let roundIdx = 0;
    let locked = false;
    let solved = false;
    let currentOptions = [];
    let timerId = null;

    function startNewSession() {
      rounds = shuffle(TOWN_DATA.WORKERS);
      roundIdx = 0;
      setupRound();
    }

    function setupRound() {
      if (roundIdx >= rounds.length) {
        renderDone();
        return;
      }
      locked = false;
      solved = false;
      const worker = rounds[roundIdx];
      const correctPlace = TOWN_DATA.getVocabById(worker.placeId);
      const others = pickDistractors(placesPool, worker.placeId, 2);
      currentOptions = shuffle([correctPlace].concat(others));
      render();
      TOWN_AUDIO.speak(worker.question);
    }

    function renderDone() {
      TOWN_AUDIO.playEffect('celebrate');
      helpers.launchConfetti();
      TOWN_AUDIO.speak('Wonderful! You know where everybody works in town!');
      container.innerHTML = renderCelebration(
        'Super Town Helper! 🏆',
        'Bé đã nói thành thạo mẫu câu "Where does ... work? — He/She works at the ..."!',
        'Play Again',
        'drive',
        'Next: Drive the Town'
      );
      const replay = container.querySelector('[data-action="replay"]');
      if (replay) replay.addEventListener('click', startNewSession);
      const nextBtn = container.querySelector('[data-goto]');
      if (nextBtn) nextBtn.addEventListener('click', function () { helpers.navigateTo(nextBtn.getAttribute('data-goto')); });
    }

    function render() {
      const worker = rounds[roundIdx];
      container.innerHTML =
        '<div class="stage-header">' +
          '<div>' +
            '<h2 class="stage-title">Where Do They Work?</h2>' +
            '<p class="stage-subtitle vi-hint">Chọn nơi làm việc đúng để hoàn thành câu tiếng Anh Unit 4</p>' +
          '</div>' +
          renderProgressDots(rounds.length, roundIdx) +
        '</div>' +
        '<div class="worker-stage">' +
          '<div class="worker-hero">' +
            '<div class="worker-avatar">' + TOWN_ART.getWorkerSvg(worker.id) + '</div>' +
            '<div class="speech-bubble">' +
              '<span class="speech-bubble__tag">' + worker.name + ' <span class="vi-hint">• ' + worker.vi + '</span></span>' +
              '<div class="prompt-english">' + worker.question + '</div>' +
              '<p class="prompt-vi vi-hint" style="margin-top:4px;">Values: “' + worker.helpPrompt + '”</p>' +
              '<div style="margin-top:0.75rem; display:flex; gap:0.5rem; flex-wrap:wrap;">' +
                '<button type="button" class="pill-btn pill-btn--primary" id="btn-ask-again">🔊 Hear Question</button>' +
              '</div>' +
              (solved
                ? '<div class="sentence-chips">' +
                    worker.answerParts.map(function (part) {
                      return '<span class="sentence-chip">' + part + '</span>';
                    }).join('') +
                  '</div>'
                : '') +
            '</div>' +
          '</div>' +
          '<div class="choice-grid choice-grid--3">' +
            currentOptions.map(function (place) {
              const cls = solved && place.id === worker.placeId ? 'choice-card is-correct' : 'choice-card';
              return (
                '<button type="button" class="' + cls + '" data-place-id="' + place.id + '" aria-label="' + place.display + '">' +
                  '<span class="choice-card__art">' + TOWN_ART.getVocabSvg(place.id) + '</span>' +
                  '<span class="choice-card__label">' + place.display + '</span>' +
                  '<span class="prompt-vi vi-hint">' + place.vi + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div class="feedback-bar ' + (solved ? 'feedback-bar--success' : 'feedback-bar--neutral') + '" id="worker-feedback">' +
            (solved
              ? '⭐ ' + worker.answer
              : 'Tap the place where the ' + worker.name.toLowerCase() + ' works! <span class="vi-hint">(Chạm vào nơi làm việc đúng nhé!)</span>') +
          '</div>' +
        '</div>';

      bindEvents();
    }

    function bindEvents() {
      const worker = rounds[roundIdx];
      const askBtn = container.querySelector('#btn-ask-again');
      if (askBtn) {
        askBtn.addEventListener('click', function () {
          TOWN_AUDIO.speak(solved ? worker.answer : worker.question);
        });
      }

      container.querySelectorAll('[data-place-id]').forEach(function (card) {
        card.addEventListener('click', function () {
          if (locked) return;
          const placeId = card.getAttribute('data-place-id');
          if (placeId === worker.placeId) {
            locked = true;
            solved = true;
            TOWN_AUDIO.playEffect('correct');
            helpers.addStars(1);
            helpers.launchConfetti(18);
            render();
            TOWN_AUDIO.speak('Yes! ' + worker.answer);
            timerId = setTimeout(function () {
              roundIdx += 1;
              setupRound();
            }, 2200);
          } else {
            const wrongPlace = TOWN_DATA.getVocabById(placeId);
            card.classList.remove('is-wrong');
            void card.offsetWidth;
            card.classList.add('is-wrong');
            TOWN_AUDIO.playEffect('tryAgain');
            TOWN_AUDIO.speak('That is the ' + wrongPlace.word + '. ' + worker.question);
            const fb = container.querySelector('#worker-feedback');
            if (fb) {
              fb.className = 'feedback-bar feedback-bar--hint';
              fb.innerHTML = 'Almost! Try another building! <span class="vi-hint">(Gần đúng rồi, bé thử tòa nhà khác nhé!)</span>';
            }
          }
        });
      });
    }

    startNewSession();
    return {
      destroy: function () {
        if (timerId) clearTimeout(timerId);
      }
    };
  }

  /* ========================================================================
     ACTIVITY 4: Drive the Town (Bus & Taxi + Beep Horn TPR)
     ======================================================================== */
  function createDriveGame(container, helpers) {
    const topPlaces = ['fire_station', 'hospital', 'police_station'];
    const bottomPlaces = ['post_office', 'school', 'store'];
    const xPosMap = {
      fire_station: 18,
      hospital: 50,
      police_station: 82,
      post_office: 18,
      school: 50,
      store: 82
    };

    let vehicle = 'bus';
    let vehicleX = 50;
    let facingLeft = false;
    let missions = [];
    let missionIdx = 0;
    let driving = false;
    let timerId = null;

    function startNewSession() {
      missions = shuffle(topPlaces.concat(bottomPlaces));
      missionIdx = 0;
      vehicleX = 50;
      facingLeft = false;
      driving = false;
      render();
      speakMission();
    }

    function speakMission() {
      if (missionIdx >= missions.length) return;
      const dest = TOWN_DATA.getVocabById(missions[missionIdx]);
      TOWN_AUDIO.speak('Drive the ' + vehicle + ' to the ' + dest.word + '!');
    }

    function renderDone() {
      TOWN_AUDIO.playEffect('celebrate');
      helpers.launchConfetti();
      TOWN_AUDIO.speak('Beep beep! You are a super town driver!');
      container.innerHTML = renderCelebration(
        'Beep, Beep! Super Driver! 🚌',
        'Bé đã lái xe đến đủ 6 địa điểm trong thị trấn rồi!',
        'Drive Again',
        'bonus',
        'Next: Phonics & Shapes'
      );
      const replay = container.querySelector('[data-action="replay"]');
      if (replay) replay.addEventListener('click', startNewSession);
      const nextBtn = container.querySelector('[data-goto]');
      if (nextBtn) nextBtn.addEventListener('click', function () { helpers.navigateTo(nextBtn.getAttribute('data-goto')); });
    }

    function renderBuildingButton(id) {
      const place = TOWN_DATA.getVocabById(id);
      return (
        '<button type="button" class="map-spot" data-dest-id="' + place.id + '" aria-label="Drive to ' + place.display + '">' +
          '<span class="map-spot__art">' + TOWN_ART.getVocabSvg(place.id) + '</span>' +
          '<span class="map-spot__label">' + place.display + '</span>' +
        '</button>'
      );
    }

    function render() {
      if (missionIdx >= missions.length) {
        renderDone();
        return;
      }
      const dest = TOWN_DATA.getVocabById(missions[missionIdx]);
      container.innerHTML =
        '<div class="stage-header">' +
          '<div>' +
            '<h2 class="stage-title">Drive the Town!</h2>' +
            '<p class="stage-subtitle vi-hint">Chọn xe Bus hoặc Taxi, bấm còi và lái đến đúng địa điểm</p>' +
          '</div>' +
          renderProgressDots(missions.length, missionIdx) +
        '</div>' +
        '<div class="drive-controls">' +
          '<div class="vehicle-switcher" role="group" aria-label="Choose vehicle">' +
            '<button type="button" class="pill-btn" id="btn-pick-bus" aria-pressed="' + (vehicle === 'bus') + '">🚌 Bus</button>' +
            '<button type="button" class="pill-btn" id="btn-pick-taxi" aria-pressed="' + (vehicle === 'taxi') + '">🚕 Taxi</button>' +
          '</div>' +
          '<button type="button" class="pill-btn pill-btn--coral" id="btn-beep-horn">📯 Beep Horn!</button>' +
        '</div>' +
        '<div class="prompt-banner">' +
          '<button type="button" class="speaker-hero is-pulsing" id="btn-hear-mission" aria-label="Hear destination again">' +
            TOWN_ART.getIcon('speaker') +
          '</button>' +
          '<div class="prompt-text-wrap">' +
            '<div class="prompt-english">Drive to the <span style="color:var(--color-sky-dark)">' + dest.display + '</span>!</div>' +
            '<div class="prompt-vi vi-hint">Lái xe đến: ' + dest.vi + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="drive-map">' +
          '<div class="drive-buildings-top">' + topPlaces.map(renderBuildingButton).join('') + '</div>' +
          '<div class="drive-road">' +
            '<div class="road-vehicle ' + (facingLeft ? 'is-flipped' : '') + '" id="road-vehicle" style="left:' + vehicleX + '%;">' +
              TOWN_ART.getVocabSvg(vehicle) +
            '</div>' +
          '</div>' +
          '<div class="drive-buildings-bottom">' + bottomPlaces.map(renderBuildingButton).join('') + '</div>' +
        '</div>' +
        '<div class="feedback-bar feedback-bar--neutral" id="drive-feedback">' +
          'Tap the building to drive there! <span class="vi-hint">(Chạm vào tòa nhà để lái xe tới đó!)</span>' +
        '</div>';

      bindEvents();
    }

    function bindEvents() {
      const busBtn = container.querySelector('#btn-pick-bus');
      const taxiBtn = container.querySelector('#btn-pick-taxi');
      const hornBtn = container.querySelector('#btn-beep-horn');
      const hearBtn = container.querySelector('#btn-hear-mission');

      if (busBtn) busBtn.addEventListener('click', function () {
        vehicle = 'bus';
        TOWN_AUDIO.playEffect('busHorn');
        TOWN_AUDIO.speak('This is a bus!');
        render();
      });

      if (taxiBtn) taxiBtn.addEventListener('click', function () {
        vehicle = 'taxi';
        TOWN_AUDIO.playEffect('taxiHorn');
        TOWN_AUDIO.speak('This is a taxi!');
        render();
      });

      if (hornBtn) hornBtn.addEventListener('click', function () {
        TOWN_AUDIO.playEffect(vehicle === 'bus' ? 'busHorn' : 'taxiHorn');
        TOWN_AUDIO.speak('Beep, beep!');
      });

      if (hearBtn) hearBtn.addEventListener('click', speakMission);

      const targetId = missions[missionIdx];
      const targetPlace = TOWN_DATA.getVocabById(targetId);

      container.querySelectorAll('[data-dest-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (driving) return;
          driving = true;
          const destId = btn.getAttribute('data-dest-id');
          const destPlace = TOWN_DATA.getVocabById(destId);
          const nextX = xPosMap[destId] || 50;

          if (nextX < vehicleX) facingLeft = true;
          else if (nextX > vehicleX) facingLeft = false;
          vehicleX = nextX;

          const carEl = container.querySelector('#road-vehicle');
          if (carEl) {
            carEl.classList.toggle('is-flipped', facingLeft);
            carEl.classList.add('is-driving');
            carEl.style.left = vehicleX + '%';
          }
          TOWN_AUDIO.playEffect(vehicle === 'bus' ? 'busHorn' : 'taxiHorn');

          timerId = setTimeout(function () {
            if (carEl) carEl.classList.remove('is-driving');
            const fb = container.querySelector('#drive-feedback');

            if (destId === targetId) {
              btn.classList.add('is-selected');
              TOWN_AUDIO.playEffect('correct');
              helpers.addStars(1);
              helpers.launchConfetti(18);
              TOWN_AUDIO.speak('Great driving! We are at the ' + destPlace.word + '!');
              if (fb) {
                fb.className = 'feedback-bar feedback-bar--success';
                fb.innerHTML = '⭐ Arrived at the ' + destPlace.display + '! <span class="vi-hint">(Đến nơi rồi! Tài xế cừ khôi!)</span>';
              }
              timerId = setTimeout(function () {
                missionIdx += 1;
                driving = false;
                if (missionIdx >= missions.length) {
                  renderDone();
                } else {
                  render();
                  speakMission();
                }
              }, 1450);
            } else {
              TOWN_AUDIO.playEffect('tryAgain');
              TOWN_AUDIO.speak('This is the ' + destPlace.word + '. Let us drive to the ' + targetPlace.word + '!');
              if (fb) {
                fb.className = 'feedback-bar feedback-bar--hint';
                fb.innerHTML = 'This is the ' + destPlace.display + '. Drive to the ' + targetPlace.display + '! <span class="vi-hint">(Đây là ' + destPlace.vi + ', hãy lái đến ' + targetPlace.vi + '!)</span>';
              }
              driving = false;
            }
          }, 880);
        });
      });
    }

    startNewSession();
    return {
      destroy: function () {
        if (timerId) clearTimeout(timerId);
      }
    };
  }

  /* ========================================================================
     ACTIVITY 5: Phonics (W, Y, X) & Shape Town Builder (Math Cross-Curricular)
     ======================================================================== */
  function createBonusGame(container, helpers) {
    let activeSubtab = 'phonics'; // 'phonics' or 'shapes'

    // Phonics state
    let phonicsRounds = [];
    let phonicsIdx = 0;
    let phonicsChoices = [];
    let phonicsLocked = false;
    let timerId = null;

    // Shapes state
    let puzzleIdx = 0;
    let stepIdx = 0;
    let placedSlots = {};

    function initPhonics() {
      phonicsRounds = shuffle(TOWN_DATA.PHONICS).slice(0, 6);
      phonicsIdx = 0;
      setupPhonicsRound();
    }

    function setupPhonicsRound() {
      if (phonicsIdx >= phonicsRounds.length) {
        renderBonus();
        TOWN_AUDIO.playEffect('celebrate');
        helpers.launchConfetti();
        TOWN_AUDIO.speak('Awesome phonics! W, Y, and X!');
        return;
      }
      phonicsLocked = false;
      const target = phonicsRounds[phonicsIdx];
      const others = shuffle(TOWN_DATA.PHONICS.filter(function (p) { return p.letter !== target.letter; })).slice(0, 2);
      phonicsChoices = shuffle([target].concat(others));
      renderBonus();
      const group = TOWN_DATA.PHONICS_GROUPS.find(function (g) { return g.letter === target.letter; });
      if (group) TOWN_AUDIO.speak(group.prompt);
    }

    function initShapes() {
      stepIdx = 0;
      placedSlots = {};
      renderBonus();
      speakShapeStep();
    }

    function speakShapeStep() {
      const puzzle = TOWN_DATA.SHAPE_PUZZLES[puzzleIdx];
      if (stepIdx < puzzle.steps.length) {
        TOWN_AUDIO.speak(puzzle.steps[stepIdx].speech);
      }
    }

    function renderBlueprintSvg(puzzle) {
      if (puzzle.id === 'build_school') {
        const roofFilled = Boolean(placedSlots.roof);
        const wallFilled = Boolean(placedSlots.wall);
        const winFilled = Boolean(placedSlots.window);
        const clockFilled = Boolean(placedSlots.clock);
        const activeSlot = puzzle.steps[stepIdx] ? puzzle.steps[stepIdx].slot : '';

        return (
          '<svg viewBox="0 0 280 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="School shape blueprint">' +
            '<ellipse cx="140" cy="215" rx="110" ry="10" fill="#1C3144" opacity="0.1"/>' +
            // Wall (Rectangle)
            '<rect x="46" y="102" width="188" height="106" rx="8" fill="' + (wallFilled ? '#F9C772' : '#FFFFFF') + '" stroke="' + (activeSlot === 'wall' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'wall' ? '5' : '3.5') + '" stroke-dasharray="' + (wallFilled ? 'none' : '10 6') + '"/>' +
            // Roof (Triangle)
            '<polygon points="140,22 246,102 34,102" fill="' + (roofFilled ? '#E5534B' : '#FFFFFF') + '" stroke="' + (activeSlot === 'roof' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'roof' ? '5' : '3.5') + '" stroke-linejoin="round" stroke-dasharray="' + (roofFilled ? 'none' : '10 6') + '"/>' +
            // Door (always visible guide)
            '<rect x="116" y="152" width="48" height="56" rx="6" fill="#2589D8" stroke="#1C3144" stroke-width="3"/>' +
            // Windows (Squares)
            '<rect x="64" y="122" width="38" height="38" rx="5" fill="' + (winFilled ? '#7CC6F5' : '#FFFFFF') + '" stroke="' + (activeSlot === 'window' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'window' ? '5' : '3') + '" stroke-dasharray="' + (winFilled ? 'none' : '8 5') + '"/>' +
            '<rect x="178" y="122" width="38" height="38" rx="5" fill="' + (winFilled ? '#7CC6F5' : '#FFFFFF') + '" stroke="' + (activeSlot === 'window' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'window' ? '5' : '3') + '" stroke-dasharray="' + (winFilled ? 'none' : '8 5') + '"/>' +
            // Clock (Circle)
            '<circle cx="140" cy="72" r="18" fill="' + (clockFilled ? '#FFFBF2' : '#FFFFFF') + '" stroke="' + (activeSlot === 'clock' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'clock' ? '5' : '3') + '" stroke-dasharray="' + (clockFilled ? 'none' : '7 5') + '"/>' +
            (clockFilled ? '<line x1="140" y1="72" x2="140" y2="60" stroke="#E5534B" stroke-width="3" stroke-linecap="round"/><line x1="140" y1="72" x2="150" y2="72" stroke="#1C3144" stroke-width="3" stroke-linecap="round"/>' : '') +
          '</svg>'
        );
      }

      // Build the Bus blueprint
      const bodyFilled = Boolean(placedSlots.body);
      const winFilled = Boolean(placedSlots.window);
      const wheelFilled = Boolean(placedSlots.wheel);
      const flagFilled = Boolean(placedSlots.flag);
      const activeSlot = puzzle.steps[stepIdx] ? puzzle.steps[stepIdx].slot : '';

      return (
        '<svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Bus shape blueprint">' +
          '<ellipse cx="140" cy="196" rx="114" ry="10" fill="#1C3144" opacity="0.1"/>' +
          // Flag (Triangle)
          '<polygon points="140,22 174,64 106,64" fill="' + (flagFilled ? '#E5534B' : '#FFFFFF') + '" stroke="' + (activeSlot === 'flag' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'flag' ? '5' : '3.5') + '" stroke-linejoin="round" stroke-dasharray="' + (flagFilled ? 'none' : '8 5') + '"/>' +
          // Bus body (Rectangle)
          '<rect x="30" y="64" width="220" height="106" rx="18" fill="' + (bodyFilled ? '#F4B41A' : '#FFFFFF') + '" stroke="' + (activeSlot === 'body' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'body' ? '5' : '3.5') + '" stroke-dasharray="' + (bodyFilled ? 'none' : '10 6') + '"/>' +
          // Windows (Squares)
          '<rect x="52" y="84" width="46" height="46" rx="6" fill="' + (winFilled ? '#BCE3F7' : '#FFFFFF') + '" stroke="' + (activeSlot === 'window' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'window' ? '5' : '3') + '" stroke-dasharray="' + (winFilled ? 'none' : '8 5') + '"/>' +
          '<rect x="116" y="84" width="46" height="46" rx="6" fill="' + (winFilled ? '#BCE3F7' : '#FFFFFF') + '" stroke="' + (activeSlot === 'window' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'window' ? '5' : '3') + '" stroke-dasharray="' + (winFilled ? 'none' : '8 5') + '"/>' +
          '<rect x="180" y="84" width="46" height="46" rx="6" fill="' + (winFilled ? '#BCE3F7' : '#FFFFFF') + '" stroke="' + (activeSlot === 'window' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'window' ? '5' : '3') + '" stroke-dasharray="' + (winFilled ? 'none' : '8 5') + '"/>' +
          // Wheels (Circles)
          '<circle cx="84" cy="172" r="24" fill="' + (wheelFilled ? '#334454' : '#FFFFFF') + '" stroke="' + (activeSlot === 'wheel' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'wheel' ? '5' : '3.5') + '" stroke-dasharray="' + (wheelFilled ? 'none' : '8 5') + '"/>' +
          '<circle cx="196" cy="172" r="24" fill="' + (wheelFilled ? '#334454' : '#FFFFFF') + '" stroke="' + (activeSlot === 'wheel' ? '#2589D8' : '#1C3144') + '" stroke-width="' + (activeSlot === 'wheel' ? '5' : '3.5') + '" stroke-dasharray="' + (wheelFilled ? 'none' : '8 5') + '"/>' +
          (wheelFilled ? '<circle cx="84" cy="172" r="9" fill="#E2E8F0"/><circle cx="196" cy="172" r="9" fill="#E2E8F0"/>' : '') +
        '</svg>'
      );
    }

    function renderBonus() {
      const subtabsHtml =
        '<div class="stage-header">' +
          '<div>' +
            '<h2 class="stage-title">Phonics &amp; Shape Town</h2>' +
            '<p class="stage-subtitle vi-hint">Mở rộng Unit 4: Âm W-Y-X &amp; Toán hình khối</p>' +
          '</div>' +
          '<div class="subtabs" role="tablist">' +
            '<button type="button" role="tab" class="pill-btn" id="tab-phonics" aria-pressed="' + (activeSubtab === 'phonics') + '">🔤 Phonics (W, Y, X)</button>' +
            '<button type="button" role="tab" class="pill-btn" id="tab-shapes" aria-pressed="' + (activeSubtab === 'shapes') + '">🔺 Shape Builder</button>' +
          '</div>' +
        '</div>';

      if (activeSubtab === 'phonics') {
        if (phonicsIdx >= phonicsRounds.length) {
          container.innerHTML = subtabsHtml + renderCelebration(
            'Phonics Star! W • Y • X 🌟',
            'Bé đã chinh phục hết các âm W, Y, X trong Unit 4 rồi!',
            'Play Phonics Again',
            'explore',
            'Back to Town Map'
          );
          bindCommonTabs();
          const replay = container.querySelector('[data-action="replay"]');
          if (replay) replay.addEventListener('click', initPhonics);
          const nextBtn = container.querySelector('[data-goto]');
          if (nextBtn) nextBtn.addEventListener('click', function () { helpers.navigateTo(nextBtn.getAttribute('data-goto')); });
          return;
        }

        const target = phonicsRounds[phonicsIdx];
        const group = TOWN_DATA.PHONICS_GROUPS.find(function (g) { return g.letter === target.letter; });

        container.innerHTML = subtabsHtml +
          '<div class="prompt-banner" style="background:' + group.softBg + ';">' +
            '<div class="phonics-letter-badge" style="background:' + group.color + '; color:#fff;">' + group.label + '</div>' +
            '<div class="prompt-text-wrap">' +
              '<div class="prompt-english">' + group.prompt + '</div>' +
              '<div class="prompt-vi vi-hint">Chọn hình có chứa âm <strong>' + group.label + '</strong> (' + group.soundHint + ')</div>' +
            '</div>' +
            '<button type="button" class="speaker-hero" id="btn-phonics-hear" aria-label="Hear sound again">' +
              TOWN_ART.getIcon('speaker') +
            '</button>' +
          '</div>' +
          '<div class="phonics-grid">' +
            phonicsChoices.map(function (item) {
              return (
                '<button type="button" class="choice-card" data-phonics-id="' + item.id + '" aria-label="' + item.displayWord + '">' +
                  '<span class="choice-card__art">' + TOWN_ART.getPhonicsSvg(item.id) + '</span>' +
                  '<span class="choice-card__label">' + item.displayWord + '</span>' +
                  '<span class="prompt-vi vi-hint">' + item.vi + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div class="feedback-bar feedback-bar--neutral" id="phonics-feedback">' +
            'Tap the matching picture! <span class="vi-hint">(' + (phonicsIdx + 1) + '/' + phonicsRounds.length + ')</span>' +
          '</div>';

        bindCommonTabs();
        bindPhonicsEvents(target, group);
      } else {
        const puzzle = TOWN_DATA.SHAPE_PUZZLES[puzzleIdx];
        const completed = stepIdx >= puzzle.steps.length;
        const currentStep = completed ? null : puzzle.steps[stepIdx];

        container.innerHTML = subtabsHtml +
          '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.75rem; margin-bottom:1rem;">' +
            '<div style="display:flex; gap:0.5rem;">' +
              '<button type="button" class="pill-btn" id="btn-puzzle-school" aria-pressed="' + (puzzleIdx === 0) + '">🏫 Build School</button>' +
              '<button type="button" class="pill-btn" id="btn-puzzle-bus" aria-pressed="' + (puzzleIdx === 1) + '">🚌 Build Bus</button>' +
            '</div>' +
            renderProgressDots(puzzle.steps.length, stepIdx) +
          '</div>' +
          '<div class="prompt-banner">' +
            '<button type="button" class="speaker-hero" id="btn-shape-hear" aria-label="Hear shape instruction">' +
              TOWN_ART.getIcon('speaker') +
            '</button>' +
            '<div class="prompt-text-wrap">' +
              '<div class="prompt-english">' + (completed ? 'Hooray! ' + puzzle.title + ' Done!' : currentStep.speech) + '</div>' +
              '<div class="prompt-vi vi-hint">' + (completed ? 'Bé đã ghép xong cả 4 hình khối thật tuyệt!' : 'Chọn đúng hình khối bên phải để lắp vào chỗ nét đứt!') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="shape-builder-layout">' +
            '<div class="shape-blueprint">' + renderBlueprintSvg(puzzle) + '</div>' +
            '<div>' +
              (completed
                ? '<div class="celebration-card">' +
                    '<h3>1, 2, 3, 4 Shapes! ⭐</h3>' +
                    '<button type="button" class="pill-btn pill-btn--sun" id="btn-next-puzzle">➡ Try Next Blueprint</button>' +
                  '</div>'
                : '<div class="shape-tray">' +
                    TOWN_DATA.SHAPES_INFO.map(function (sh) {
                      return (
                        '<button type="button" class="shape-btn" data-shape-id="' + sh.id + '" aria-label="' + sh.name + '">' +
                          TOWN_ART.getShapeSvg(sh.id, sh.color) +
                          '<span>' + sh.name + '</span>' +
                          '<span class="prompt-vi vi-hint" style="font-size:0.8rem;">' + sh.vi + '</span>' +
                        '</button>'
                      );
                    }).join('') +
                  '</div>') +
            '</div>' +
          '</div>' +
          '<div class="feedback-bar ' + (completed ? 'feedback-bar--success' : 'feedback-bar--neutral') + '" id="shape-feedback">' +
            (completed
              ? '⭐ Great builder! Count: 1, 2, 3, 4 shapes!'
              : 'Tap the ' + currentStep.shape + '!') +
          '</div>';

        bindCommonTabs();
        bindShapeEvents(puzzle, currentStep);
      }
    }

    function bindCommonTabs() {
      const tabPh = container.querySelector('#tab-phonics');
      const tabSh = container.querySelector('#tab-shapes');
      if (tabPh) tabPh.addEventListener('click', function () {
        if (activeSubtab !== 'phonics') {
          activeSubtab = 'phonics';
          initPhonics();
        }
      });
      if (tabSh) tabSh.addEventListener('click', function () {
        if (activeSubtab !== 'shapes') {
          activeSubtab = 'shapes';
          initShapes();
        }
      });
    }

    function bindPhonicsEvents(target, group) {
      const hearBtn = container.querySelector('#btn-phonics-hear');
      if (hearBtn) hearBtn.addEventListener('click', function () { TOWN_AUDIO.speak(group.prompt); });

      container.querySelectorAll('[data-phonics-id]').forEach(function (card) {
        card.addEventListener('click', function () {
          if (phonicsLocked) return;
          const id = card.getAttribute('data-phonics-id');
          const picked = TOWN_DATA.PHONICS.find(function (p) { return p.id === id; });

          if (id === target.id) {
            phonicsLocked = true;
            card.classList.add('is-correct');
            TOWN_AUDIO.playEffect('correct');
            helpers.addStars(1);
            helpers.launchConfetti(14);
            TOWN_AUDIO.speak(target.speech);
            const fb = container.querySelector('#phonics-feedback');
            if (fb) {
              fb.className = 'feedback-bar feedback-bar--success';
              fb.innerHTML = '⭐ ' + target.speech + ' <span class="vi-hint">(' + target.vi + ')</span>';
            }
            timerId = setTimeout(function () {
              phonicsIdx += 1;
              setupPhonicsRound();
            }, 1450);
          } else {
            card.classList.remove('is-wrong');
            void card.offsetWidth;
            card.classList.add('is-wrong');
            TOWN_AUDIO.playEffect('tryAgain');
            TOWN_AUDIO.speak('That is ' + picked.word + '. ' + group.prompt);
          }
        });
      });
    }

    function bindShapeEvents(puzzle, currentStep) {
      const pSchool = container.querySelector('#btn-puzzle-school');
      const pBus = container.querySelector('#btn-puzzle-bus');
      const hearBtn = container.querySelector('#btn-shape-hear');
      const nextPuzBtn = container.querySelector('#btn-next-puzzle');

      if (pSchool) pSchool.addEventListener('click', function () { puzzleIdx = 0; initShapes(); });
      if (pBus) pBus.addEventListener('click', function () { puzzleIdx = 1; initShapes(); });
      if (hearBtn) hearBtn.addEventListener('click', speakShapeStep);
      if (nextPuzBtn) nextPuzBtn.addEventListener('click', function () {
        puzzleIdx = (puzzleIdx + 1) % TOWN_DATA.SHAPE_PUZZLES.length;
        initShapes();
      });

      if (!currentStep) return;

      container.querySelectorAll('[data-shape-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const pickedShape = btn.getAttribute('data-shape-id');
          if (pickedShape === currentStep.shape) {
            placedSlots[currentStep.slot] = true;
            stepIdx += 1;
            TOWN_AUDIO.playEffect('correct');
            helpers.addStars(1);

            if (stepIdx >= puzzle.steps.length) {
              TOWN_AUDIO.playEffect('celebrate');
              helpers.launchConfetti(26);
              renderBonus();
              TOWN_AUDIO.speak('Hooray! One, two, three, four shapes! You built it!');
            } else {
              renderBonus();
              speakShapeStep();
            }
          } else {
            btn.classList.remove('is-wrong');
            void btn.offsetWidth;
            btn.classList.add('is-wrong');
            TOWN_AUDIO.playEffect('tryAgain');
            TOWN_AUDIO.speak('That is a ' + pickedShape + '. Tap the ' + currentStep.shape + '!');
            const fb = container.querySelector('#shape-feedback');
            if (fb) {
              fb.className = 'feedback-bar feedback-bar--hint';
              fb.innerHTML = 'Try the ' + currentStep.shape + '! <span class="vi-hint">(Thử chọn hình ' + currentStep.shape + ' nhé!)</span>';
            }
          }
        });
      });
    }

    initPhonics();
    return {
      destroy: function () {
        if (timerId) clearTimeout(timerId);
      }
    };
  }

  return {
    explore: createExploreGame,
    listen: createListenGame,
    workers: createWorkersGame,
    drive: createDriveGame,
    bonus: createBonusGame
  };
})();
