import './styles/main.css';
import {
  CHARACTERS,
  CATEGORIES,
  CATEGORY_MAP,
  HOST_INFO,
  HOST_QUIPS,
  PLAYER_COLORS,
  pickQuip
} from './data/charactersData.js';
import { getImageRoundSvg } from './data/imageRoundArt.js';
import { sound } from './audio/sound.js';
import { loadSettings, saveSettings, resetQuestionHistory } from './game/storage.js';
import {
  ROUND_TIME,
  createMatchState,
  getActivePlayerIndex,
  getCurrentRound,
  getCurrentQuestion,
  computeScoreGain,
  computePodiumAwards
} from './game/gameEngine.js';
import { QuizStudio, renderCharacterPortraits } from './scene/studio.js';

const uiRoot = document.getElementById('ui-root');
const sceneCanvas = document.getElementById('scene-canvas');
const fallbackStage = document.getElementById('fallback-stage');
const confettiLayer = document.getElementById('confetti-layer');

const settings = loadSettings();
sound.setMuted(settings.muted);

// Initialize 3D TV Studio with safe fallback
const studio = new QuizStudio(sceneCanvas);
if (!studio.active) {
  sceneCanvas.style.display = 'none';
  fallbackStage.classList.remove('hidden');
}

// Render matching 3D portraits directly from the clay models (once!)
const charPortraits = studio.active
  ? renderCharacterPortraits(CHARACTERS.map(c => c.id))
  : {};

const charMap = Object.fromEntries(CHARACTERS.map(c => [c.id, c]));

// App state
let screen = 'landing'; // landing | setup | roundIntro | wager | question | steal | reveal | scoreboard | podium
let match = null;
let timerId = null;
let timeLeft = ROUND_TIME;
let questionStartMs = 0;
let lastWholeSec = ROUND_TIME;
let currentHostQuip = pickQuip(HOST_QUIPS.welcome);
let currentRevealInfo = null;
let numericValue = 0;
let pendingQuestionOverride = null;

function avatarHtml(characterId, className = 'avatar-mini') {
  const url = charPortraits[characterId];
  const ch = charMap[characterId];
  if (url) {
    return `<img class="${className}" src="${url}" alt="${ch ? ch.name : ''}" />`;
  }
  return `<div class="${className}">${ch ? ch.emoji : '🙂'}</div>`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[s]));
}

function syncStudioPlayers(players) {
  if (studio.active) {
    studio.setPlayers(players);
  } else {
    renderFallbackStage(players, -1);
  }
}

function renderFallbackStage(players, activeIdx = -1) {
  if (studio.active) return;
  fallbackStage.innerHTML = `
    <div style="font-family:var(--font-display);color:var(--gold);font-size:1.3rem;">🎤 Μίστερ Μπαζ Studio</div>
    <div class="fallback-players">
      ${players.map((p, idx) => {
        const ch = charMap[p.characterId];
        const cls = activeIdx === -1 ? '' : (idx === activeIdx ? 'active' : 'dim');
        return `
          <div class="fallback-actor ${cls}" style="--actor-color:${p.color || '#2ee8ff'}">
            <div class="emoji">${ch ? ch.emoji : '🙂'}</div>
            <div class="name">${escapeHtml(p.name)}</div>
          </div>`;
      }).join('')}
    </div>`;
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function spawnConfetti(count = 75) {
  confettiLayer.innerHTML = '';
  const colors = ['#ffd447', '#ff4ec2', '#2ee8ff', '#2ef27b', '#ff6e52', '#ffffff'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${2.2 + Math.random() * 2.4}s`;
    piece.style.animationDelay = `${Math.random() * 0.9}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    confettiLayer.appendChild(piece);
  }
  setTimeout(() => { confettiLayer.innerHTML = ''; }, 5600);
}

function toggleFullscreen() {
  sound.click();
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

function toggleMute() {
  settings.muted = !settings.muted;
  sound.setMuted(settings.muted);
  saveSettings(settings);
  if (!settings.muted) sound.click();
  render();
}

function topBarHtml() {
  return `
    <div class="top-controls">
      <div class="brand-pill">🎤 <span>${HOST_INFO.name}</span></div>
      <div class="utility-btns">
        <button class="icon-btn" id="btn-mute" title="Ήχος">${settings.muted ? '🔇' : '🔊'}</button>
        <button class="icon-btn" id="btn-fullscreen" title="Πλήρης οθόνη / TV">⛶ <span style="font-size:0.78rem;">TV</span></button>
        ${screen !== 'landing' ? `<button class="icon-btn" id="btn-home" title="Αρχική">🏠</button>` : ''}
      </div>
    </div>`;
}

function wireTopBar() {
  document.getElementById('btn-mute')?.addEventListener('click', toggleMute);
  document.getElementById('btn-fullscreen')?.addEventListener('click', toggleFullscreen);
  document.getElementById('btn-home')?.addEventListener('click', () => {
    sound.click();
    stopTimer();
    if (studio.active) {
      studio.clearPodium();
      studio.setRoundBanner('');
      studio.setCameraMode('wide');
      studio.resetStands(-1);
    }
    screen = 'landing';
    currentHostQuip = pickQuip(HOST_QUIPS.welcome);
    render();
  });
}

function startNewGame() {
  sound.intro();
  saveSettings(settings);
  match = createMatchState(settings);
  saveSettings(settings); // persist updated usedIds
  syncStudioPlayers(match.players);
  if (studio.active) studio.clearPodium();
  enterRoundIntro();
}

function enterRoundIntro() {
  stopTimer();
  const round = getCurrentRound(match);
  if (!round) {
    enterPodium();
    return;
  }
  screen = 'roundIntro';
  currentHostQuip = pickQuip(HOST_QUIPS.roundIntro[round.type] || HOST_QUIPS.welcome);
  if (studio.active) {
    studio.setRoundBanner(`ΓΥΡΟΣ ${match.roundIndex + 1}: ${round.label.title.toUpperCase()}`, round.label.subtitle);
    studio.setCameraMode('hostIntro');
    studio.resetStands(-1);
    studio.setAllMood('idle');
  }
  sound.applause();
  render();
}

function beginTurn() {
  stopTimer();
  const round = getCurrentRound(match);
  if (!round) {
    enterPodium();
    return;
  }
  match.doubleActive = false;
  match.eliminatedOptions = [];
  match.frozen = false;
  match.stealState = null;
  pendingQuestionOverride = null;

  const totalTurns = match.players.length * round.turnsPerPlayer;
  if (match.turnIndex >= totalTurns) {
    if (round.type === 'numeric') {
      resolveNumericRound();
      return;
    }
    if (match.roundIndex >= match.rounds.length - 1) {
      enterPodium();
    } else {
      screen = 'scoreboard';
      if (studio.active) {
        studio.setRoundBanner('ΠΙΝΑΚΑΣ ΣΚΟΡ', `Μετά τον Γύρο ${match.roundIndex + 1}`);
        studio.setCameraMode('reveal');
        studio.resetStands(-1);
      }
      sound.applause();
      render();
    }
    return;
  }

  const pIdx = getActivePlayerIndex(match);
  const player = match.players[pIdx];

  if (round.type === 'final') {
    screen = 'wager';
    const maxWager = Math.max(100, player.score);
    match.currentWager = Math.min(maxWager, Math.max(100, Math.round(maxWager * 0.5 / 50) * 50));
    if (studio.active) {
      studio.setRoundBanner('');
      studio.setCameraMode('question', pIdx);
      studio.setPlayerMood(pIdx, 'thinking');
    } else {
      renderFallbackStage(match.players, pIdx);
    }
    render();
    return;
  }

  startQuestionPhase();
}

function startQuestionPhase() {
  stopTimer();
  const round = getCurrentRound(match);
  const pIdx = getActivePlayerIndex(match);
  const q = pendingQuestionOverride || getCurrentQuestion(match);

  screen = 'question';
  timeLeft = ROUND_TIME;
  lastWholeSec = ROUND_TIME;
  questionStartMs = performance.now();

  if (round.type === 'numeric') {
    numericValue = Math.round((q.min + q.max) / 2);
  }

  if (studio.active) {
    studio.setRoundBanner('');
    studio.setCameraMode('question', pIdx); // Host completely disappears!
    studio.setPlayerMood(pIdx, 'thinking');
  } else {
    renderFallbackStage(match.players, pIdx);
  }

  render();

  timerId = setInterval(() => {
    if (match.frozen) return;
    const elapsed = (performance.now() - questionStartMs) / 1000;
    timeLeft = Math.max(0, ROUND_TIME - elapsed);
    const whole = Math.ceil(timeLeft);

    if (whole !== lastWholeSec) {
      lastWholeSec = whole;
      if (whole > 0 && whole <= 5) sound.tick(true);
      else if (whole > 5) sound.tick(false);
    }

    updateTimerVisual();
    updateImageBlur();

    if (timeLeft <= 0) {
      stopTimer();
      handleTimeout();
    }
  }, 80);
}

function updateTimerVisual() {
  const numEl = document.getElementById('timer-num');
  const ringEl = document.getElementById('timer-circle');
  const boxEl = document.getElementById('timer-box');
  if (!numEl || !ringEl || !boxEl) return;
  const whole = Math.ceil(timeLeft);
  numEl.textContent = String(whole);
  const circumference = 2 * Math.PI * 36;
  const progress = Math.max(0, Math.min(1, timeLeft / ROUND_TIME));
  ringEl.style.strokeDashoffset = String(circumference * (1 - progress));
  ringEl.style.stroke = match.frozen ? '#2ee8ff' : (whole <= 5 ? '#ff546d' : '#ffd447');
  boxEl.classList.toggle('urgent', !match.frozen && whole <= 5);
  boxEl.classList.toggle('frozen', match.frozen);
}

function updateImageBlur() {
  const svgEl = document.querySelector('#image-round-svg svg');
  if (!svgEl) return;
  const progress = Math.max(0, Math.min(1, 1 - timeLeft / ROUND_TIME));
  const blurPx = (1 - progress) * 18;
  svgEl.style.filter = `blur(${blurPx.toFixed(1)}px)`;
}

function handleTimeout() {
  const pIdx = getActivePlayerIndex(match);
  const player = match.players[pIdx];
  const round = getCurrentRound(match);
  const q = pendingQuestionOverride || getCurrentQuestion(match);

  if (round.type === 'numeric') {
    submitNumericGuess(numericValue);
    return;
  }

  sound.timeout();
  player.streak = 0;
  player.wrongCount++;

  if (studio.active) {
    studio.setStandStatus(pIdx, 'wrong');
    studio.setPlayerMood(pIdx, 'sad');
  }

  showReveal({
    correct: false,
    timeout: true,
    playerIndex: pIdx,
    title: '⏰ Ο χρόνος έληξε!',
    subtitle: round.type === 'tf'
      ? `Σωστή απάντηση: ${q.answer ? 'Αληθές' : 'Ψευδές'}`
      : `Σωστή απάντηση: ${q.options[q.answer]}`,
    quip: pickQuip(HOST_QUIPS.timeout)
  });
}

function handleOptionAnswer(selectedIndex) {
  stopTimer();
  const round = getCurrentRound(match);
  const pIdx = getActivePlayerIndex(match);
  const player = match.players[pIdx];
  const q = pendingQuestionOverride || getCurrentQuestion(match);
  const elapsedMs = Math.max(150, performance.now() - questionStartMs);

  const isCorrect = selectedIndex === q.answer;
  player.answersGiven++;
  player.totalResponseMs += elapsedMs;

  if (isCorrect) {
    player.correctCount++;
    player.streak++;
    player.bestStreak = Math.max(player.bestStreak, player.streak);
    player.fastestMs = Math.min(player.fastestMs, elapsedMs);
    const gain = computeScoreGain(round.type, timeLeft, ROUND_TIME, player.streak, match.doubleActive, match.currentWager);
    player.score += gain;

    sound.correct();
    if (studio.active) {
      studio.setStandStatus(pIdx, 'correct');
      studio.setPlayerMood(pIdx, 'celebrate');
    }

    const quip = player.streak >= 3
      ? pickQuip(HOST_QUIPS.streak)
      : (elapsedMs < 4000 ? pickQuip(HOST_QUIPS.correctFast) : pickQuip(HOST_QUIPS.correct));

    showReveal({
      correct: true,
      playerIndex: pIdx,
      title: `✅ Σωστά! +${gain} πόντοι`,
      subtitle: `${player.name}${player.streak >= 2 ? ` • 🔥 Σερί ${player.streak}!` : ''}`,
      quip
    });
  } else {
    player.wrongCount++;
    player.streak = 0;
    if (elapsedMs < 4500) player.confidentWrong++;
    if (round.type === 'final' && match.currentWager > 0) {
      player.score = Math.max(0, player.score - match.currentWager);
    }

    sound.wrong();
    if (studio.active) {
      studio.setStandStatus(pIdx, 'wrong');
      studio.setPlayerMood(pIdx, 'sad');
    }

    // STEAL ROUND mechanic!
    if (round.type === 'steal' && match.players.length >= 2) {
      const thiefIdx = (pIdx + 1) % match.players.length;
      const basePts = 120;
      const halfPts = Math.round(basePts * 0.5);
      match.stealState = {
        victimIndex: pIdx,
        thiefIndex: thiefIdx,
        amount: halfPts + 40,
        question: q,
        disabledIdx: selectedIndex
      };
      screen = 'steal';
      if (studio.active) {
        studio.setCameraMode('question', thiefIdx);
        studio.setPlayerMood(thiefIdx, 'thinking');
      }
      render();
      return;
    }

    const sub = round.type === 'tf'
      ? `Σωστό: ${q.answer ? 'Αληθές' : 'Ψευδές'}${q.fact ? ` • ${q.fact}` : ''}`
      : `Σωστή απάντηση: ${q.options[q.answer]}`;

    showReveal({
      correct: false,
      playerIndex: pIdx,
      title: round.type === 'final' ? `❌ Λάθος! -${match.currentWager} πόντοι` : '❌ Λάθος απάντηση!',
      subtitle: sub,
      quip: pickQuip(HOST_QUIPS.wrong)
    });
  }
}

function handleStealAnswer(choiceIdx) {
  const st = match.stealState;
  if (!st) return;
  const thief = match.players[st.thiefIndex];

  if (choiceIdx === -1) {
    sound.click();
    showReveal({
      correct: false,
      neutral: true,
      playerIndex: st.thiefIndex,
      title: `🤝 Πάσο από ${thief.name}`,
      subtitle: `Σωστή απάντηση: ${st.question.options[st.question.answer]}`,
      quip: pickQuip(HOST_QUIPS.stealPass)
    });
    return;
  }

  if (choiceIdx === st.question.answer) {
    thief.score += st.amount;
    thief.steals++;
    thief.correctCount++;
    sound.steal();
    if (studio.active) {
      studio.setStandStatus(st.thiefIndex, 'correct');
      studio.setPlayerMood(st.thiefIndex, 'celebrate');
    }
    showReveal({
      correct: true,
      playerIndex: st.thiefIndex,
      title: `🦊 Κλοπή! +${st.amount} πόντοι για ${thief.name}!`,
      subtitle: `Σωστή απάντηση: ${st.question.options[st.question.answer]}`,
      quip: pickQuip(HOST_QUIPS.stealSuccess)
    });
  } else {
    sound.wrong();
    if (studio.active) {
      studio.setStandStatus(st.thiefIndex, 'wrong');
      studio.setPlayerMood(st.thiefIndex, 'sad');
    }
    showReveal({
      correct: false,
      playerIndex: st.thiefIndex,
      title: `❌ Αποτυχημένο κλέψιμο!`,
      subtitle: `Σωστή απάντηση: ${st.question.options[st.question.answer]}`,
      quip: pickQuip(HOST_QUIPS.stealFail)
    });
  }
}

function submitNumericGuess(val) {
  stopTimer();
  const pIdx = getActivePlayerIndex(match);
  const q = getCurrentQuestion(match);
  const guess = Number(val);
  match.numericGuesses.push({ playerIndex: pIdx, guess, diff: Math.abs(guess - q.answer) });
  sound.click();

  match.turnIndex++;
  const round = getCurrentRound(match);
  const totalTurns = match.players.length * round.turnsPerPlayer;
  if (match.turnIndex >= totalTurns) {
    resolveNumericRound();
  } else {
    beginTurn();
  }
}

function resolveNumericRound() {
  const q = getCurrentQuestion(match);
  const sorted = [...match.numericGuesses].sort((a, b) => a.diff - b.diff);
  match.numericGuesses = [];
  if (!sorted.length) {
    enterScoreboardOrNext();
    return;
  }

  const bestDiff = sorted[0].diff;
  const winners = sorted.filter(g => g.diff === bestDiff);
  winners.forEach(w => {
    match.players[w.playerIndex].score += 220;
    match.players[w.playerIndex].correctCount++;
    if (studio.active) {
      studio.setStandStatus(w.playerIndex, 'correct');
      studio.setPlayerMood(w.playerIndex, 'celebrate');
    }
  });

  sound.correct();
  const names = winners.map(w => `${match.players[w.playerIndex].name} (${w.guess}${q.unit ? ' ' + q.unit : ''})`).join(', ');
  showReveal({
    correct: true,
    playerIndex: winners[0].playerIndex,
    title: `🎯 Σωστός αριθμός: ${q.answer}${q.unit ? ' ' + q.unit : ''}`,
    subtitle: `Πιο κοντά: ${names} (+220 πόντοι)`,
    quip: pickQuip(HOST_QUIPS.correct),
    numericEnd: true
  });
}

function useLifeline(type) {
  const pIdx = getActivePlayerIndex(match);
  const player = match.players[pIdx];
  const q = pendingQuestionOverride || getCurrentQuestion(match);
  const round = getCurrentRound(match);
  if (!player.lifelines[type] || round.type === 'numeric') return;

  player.lifelines[type] = 0;
  sound.lifeline();

  if (type === 'fifty' && Array.isArray(q.options)) {
    const wrongIdxs = q.options.map((_, i) => i).filter(i => i !== q.answer);
    wrongIdxs.sort(() => Math.random() - 0.5);
    match.eliminatedOptions = wrongIdxs.slice(0, 2);
  } else if (type === 'double') {
    match.doubleActive = true;
  } else if (type === 'freeze') {
    match.frozen = true;
  } else if (type === 'swap' && match.swapPool.length > 0 && round.type !== 'tf') {
    pendingQuestionOverride = match.swapPool.pop();
    match.eliminatedOptions = [];
    questionStartMs = performance.now();
    timeLeft = ROUND_TIME;
    lastWholeSec = ROUND_TIME;
  }

  render();
}

function showReveal(info) {
  screen = 'reveal';
  currentRevealInfo = info;
  if (studio.active) {
    studio.setCameraMode('reveal');
  }
  render();
}

function enterScoreboardOrNext() {
  if (match.roundIndex >= match.rounds.length - 1) {
    enterPodium();
    return;
  }
  screen = 'scoreboard';
  if (studio.active) {
    studio.setRoundBanner('ΠΙΝΑΚΑΣ ΣΚΟΡ', `Μετά τον Γύρο ${match.roundIndex + 1}`);
    studio.setCameraMode('reveal');
    studio.resetStands(-1);
  }
  sound.applause();
  render();
}

function enterPodium() {
  stopTimer();
  screen = 'podium';
  const ordered = [...match.players].sort((a, b) => b.score - a.score);
  if (studio.active) {
    studio.setRoundBanner('ΤΕΛΟΣ ΠΑΙΧΝΙΔΙΟΥ!', `Νικητής: ${ordered[0].name}`);
    studio.setPodiumRanking(ordered.map(p => p.index));
    studio.setCameraMode('podium');
  }
  sound.fanfare();
  spawnConfetti(90);
  render();
}

/* ==================== RENDER FUNCTIONS ==================== */

function renderLanding() {
  return `
    ${topBarHtml()}
    <div class="landing-shell">
      <div class="hero-card interactive">
        <h1>Μίστερ Μπαζ</h1>
        <p>Το ελληνικό τηλεοπτικό παιχνίδι γνώσεων για παρέα 2–6 παικτών στην ίδια οθόνη ή σε τηλεόραση!</p>
      </div>
      <div class="landing-actions">
        <div class="host-bubble">
          <div class="host-name">🎤 ${HOST_INFO.name}</div>
          <div class="host-text">«${escapeHtml(currentHostQuip)}»</div>
        </div>
        <div class="landing-btns">
          <button class="btn-primary" id="btn-play-now">▶ Παίξε Τώρα</button>
          <button class="btn-secondary" id="btn-open-setup">⚙ Παίκτες &amp; Ρυθμίσεις</button>
        </div>
      </div>
    </div>`;
}

function renderSetup() {
  const activeCount = settings.playerCount;
  const durLabels = [
    { id: 'quick', label: '⚡ Γρήγορο (~6′)' },
    { id: 'normal', label: '🎬 Κανονικό (12–15′)' },
    { id: 'long', label: '🏆 Μεγάλο (~20′)' }
  ];

  return `
    ${topBarHtml()}
    <div class="setup-panel">
      <div class="setup-header">
        <h2>⚙ Ρυθμίσεις Σόου</h2>
        <button class="btn-secondary" id="btn-reset-history" style="padding:6px 12px;font-size:0.8rem;">🔄 Μηδενισμός ιστορικού</button>
      </div>
      <div class="setup-body">
        <div>
          <div class="setup-section-title">Αριθμός παικτών (2–6)</div>
          <div class="chip-row">
            ${[2, 3, 4, 5, 6].map(n => `
              <button class="chip-btn ${activeCount === n ? 'selected' : ''}" data-count="${n}">${n} παίκτες</button>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="setup-section-title">Διάρκεια παιχνιδιού</div>
          <div class="chip-row">
            ${durLabels.map(d => `
              <button class="chip-btn ${settings.duration === d.id ? 'selected' : ''}" data-duration="${d.id}">${d.label}</button>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="setup-section-title">Ενεργές κατηγορίες</div>
          <div class="chip-row">
            ${CATEGORIES.map(c => {
              const on = settings.enabledCategories.includes(c.id);
              return `<button class="chip-btn ${on ? 'selected' : ''}" data-cat="${c.id}">${c.emoji} ${c.name}</button>`;
            }).join('')}
          </div>
        </div>

        <div>
          <div class="setup-section-title">Παίκτες &amp; Χαρακτήρες</div>
          <div class="players-grid">
            ${settings.players.slice(0, activeCount).map((p, idx) => {
              const color = PLAYER_COLORS[idx].hex;
              return `
                <div class="player-edit-card">
                  <div class="player-edit-top">
                    <div style="--p-color:${color}">${avatarHtml(p.characterId, 'player-avatar-preview')}</div>
                    <input class="player-name-input" type="text" maxlength="16" value="${escapeHtml(p.name)}" data-name-idx="${idx}" placeholder="Όνομα παίκτη ${idx + 1}" />
                  </div>
                  <div class="char-picker-strip">
                    ${CHARACTERS.map(ch => `
                      <button class="char-thumb-btn ${p.characterId === ch.id ? 'selected' : ''}" title="${ch.name}" data-pick-player="${idx}" data-pick-char="${ch.id}">
                        ${charPortraits[ch.id] ? `<img src="${charPortraits[ch.id]}" alt="${ch.name}" />` : ch.emoji}
                      </button>
                    `).join('')}
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>
      </div>
      <div class="setup-footer">
        <button class="btn-secondary" id="btn-setup-back">← Πίσω</button>
        <button class="btn-primary" id="btn-start-show">🎬 Έναρξη Σόου!</button>
      </div>
    </div>`;
}

function renderRoundIntro() {
  const round = getCurrentRound(match);
  return `
    ${topBarHtml()}
    <div class="round-intro-wrap">
      <div class="round-badge">
        <div class="round-num">Γύρος ${match.roundIndex + 1} από ${match.rounds.length}</div>
        <h2>${round.label.emoji} ${round.label.title}</h2>
        <p>${round.label.subtitle}</p>
      </div>
      <div class="landing-actions">
        <div class="host-bubble">
          <div class="host-name">🎤 ${HOST_INFO.name}</div>
          <div class="host-text">«${escapeHtml(currentHostQuip)}»</div>
        </div>
        <button class="btn-primary" id="btn-begin-round">Πάμε! →</button>
      </div>
    </div>`;
}

function renderWager() {
  const pIdx = getActivePlayerIndex(match);
  const player = match.players[pIdx];
  const maxWager = Math.max(100, player.score);
  return `
    ${topBarHtml()}
    <div class="hud-layout">
      <div class="hud-top">
        <div class="question-card" style="text-align:center;">
          <div class="q-meta" style="justify-content:center;">👑 Τελικός Γύρος • Διπλοί Πόντοι</div>
          <div class="q-text">Σειρά: ${escapeHtml(player.name)} (Τρέχον σκορ: ${player.score})</div>
        </div>
      </div>
      <div class="stage-center-window"></div>
      <div class="hud-bottom">
        <div class="wager-box">
          <div style="font-weight:700;color:var(--cyan);">Πόσους πόντους ποντάρεις;</div>
          <div class="numeric-value" id="wager-display">${match.currentWager}</div>
          <input class="numeric-slider" id="wager-slider" type="range" min="0" max="${maxWager}" step="50" value="${match.currentWager}" />
          <div style="font-size:0.84rem;color:var(--text-soft);">Αν απαντήσεις σωστά κερδίζεις <strong>×2</strong>!</div>
          <button class="btn-primary" id="btn-confirm-wager">Κλείδωμα &amp; Δες την Ερώτηση</button>
        </div>
      </div>
    </div>`;
}

function renderQuestion() {
  const round = getCurrentRound(match);
  const pIdx = getActivePlayerIndex(match);
  const player = match.players[pIdx];
  const q = pendingQuestionOverride || getCurrentQuestion(match);
  const cat = CATEGORY_MAP[q.category] || { name: 'Γενικές γνώσεις', emoji: '✨' };
  const totalTurns = match.players.length * round.turnsPerPlayer;
  const circumference = 2 * Math.PI * 36;
  const letters = ['Α', 'Β', 'Γ', 'Δ'];
  const whole = Math.ceil(timeLeft);

  let centerExtra = '';
  if (round.type === 'image') {
    const progress = Math.max(0, Math.min(1, 1 - timeLeft / ROUND_TIME));
    const blurPx = (1 - progress) * 18;
    centerExtra = `
      <div class="image-round-frame" id="image-round-svg">
        ${getImageRoundSvg(q.artId).replace('<svg ', `<svg style="filter:blur(${blurPx.toFixed(1)}px)" `)}
      </div>`;
  }

  let controlsHtml = '';
  if (round.type === 'tf') {
    controlsHtml = `
      <div class="answers-grid">
        <button class="ans-btn tf-btn" data-tf="true">✅ Αληθές</button>
        <button class="ans-btn tf-btn" data-tf="false">❌ Ψευδές</button>
      </div>`;
  } else if (round.type === 'numeric') {
    controlsHtml = `
      <div class="numeric-box">
        <div class="numeric-value" id="num-val-display">${numericValue}${q.unit ? ' ' + q.unit : ''}</div>
        <input class="numeric-slider" id="num-slider" type="range" min="${q.min}" max="${q.max}" step="1" value="${numericValue}" />
        <div style="display:flex;gap:8px;align-items:center;">
          <input class="numeric-input" id="num-input" type="number" min="${q.min}" max="${q.max}" value="${numericValue}" />
          <button class="btn-primary" id="btn-submit-num" style="padding:10px 18px;font-size:1rem;">Υποβολή ✓</button>
        </div>
      </div>`;
  } else {
    controlsHtml = `
      <div class="answers-grid">
        ${q.options.map((opt, i) => `
          <button class="ans-btn" data-opt="${i}" ${match.eliminatedOptions.includes(i) ? 'disabled' : ''}>
            <span class="ans-letter">${letters[i]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `).join('')}
      </div>`;
  }

  const lifelinesHtml = round.type === 'numeric' ? '' : `
    <div class="lifelines-bar">
      <button class="life-btn" data-life="fifty" ${(!player.lifelines.fifty || round.type === 'tf') ? 'disabled' : ''}>50:50</button>
      <button class="life-btn" data-life="swap" ${(!player.lifelines.swap || round.type === 'tf') ? 'disabled' : ''}>🔄 Αλλαγή</button>
      <button class="life-btn" data-life="double" ${!player.lifelines.double || match.doubleActive ? 'disabled' : ''}>×2 Διπλοί</button>
      <button class="life-btn" data-life="freeze" ${!player.lifelines.freeze || match.frozen ? 'disabled' : ''}>❄️ Πάγωμα</button>
    </div>`;

  return `
    ${topBarHtml()}
    <div class="hud-layout">
      <div class="hud-top">
        <div class="question-row">
          <div class="question-card">
            <div class="q-meta">
              <span>${round.label.emoji} Γύρος ${match.roundIndex + 1}</span>
              <span>• ${cat.emoji} ${cat.name}</span>
              <span>• ${match.turnIndex + 1}/${totalTurns}</span>
              <span class="q-turn-tag">Σειρά: ${escapeHtml(player.name)}${match.doubleActive ? ' (×2!)' : ''}</span>
            </div>
            <div class="q-text">${escapeHtml(q.q)}</div>
          </div>
          <div class="timer-ring-box ${match.frozen ? 'frozen' : (whole <= 5 ? 'urgent' : '')}" id="timer-box">
            <svg viewBox="0 0 84 84">
              <circle cx="42" cy="42" r="36" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="7"/>
              <circle id="timer-circle" cx="42" cy="42" r="36" fill="none" stroke="${match.frozen ? '#2ee8ff' : '#ffd447'}" stroke-width="7"
                stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${circumference * (1 - timeLeft / ROUND_TIME)}"/>
            </svg>
            <div class="timer-num" id="timer-num">${whole}</div>
          </div>
        </div>
        <div class="scores-strip">
          ${match.players.map((p, idx) => `
            <div class="score-pill ${idx === pIdx ? 'active' : ''}">
              ${avatarHtml(p.characterId, 'avatar-mini')}
              <div>
                <div class="s-name">${escapeHtml(p.name)}</div>
                <div class="s-pts">${p.score}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>

      <div class="stage-center-window">${centerExtra}</div>

      <div class="hud-bottom">
        ${lifelinesHtml}
        ${controlsHtml}
      </div>
    </div>`;
}

function renderSteal() {
  const st = match.stealState;
  const thief = match.players[st.thiefIndex];
  const victim = match.players[st.victimIndex];
  const letters = ['Α', 'Β', 'Γ', 'Δ'];
  return `
    ${topBarHtml()}
    <div class="hud-layout">
      <div class="hud-top">
        <div class="steal-banner">
          <div style="font-family:var(--font-display);font-size:1.25rem;color:var(--gold);">🦊 Ευκαιρία Κλεψίματος!</div>
          <div style="font-size:0.95rem;margin-top:2px;">Ο/Η <strong>${escapeHtml(victim.name)}</strong> έχασε. <strong>${escapeHtml(thief.name)}</strong>, κλέψε <strong>+${st.amount}</strong> πόντους ή πήγαινε πάσο!</div>
          <div style="margin-top:8px;font-weight:700;">${escapeHtml(st.question.q)}</div>
        </div>
      </div>
      <div class="stage-center-window"></div>
      <div class="hud-bottom">
        <div class="answers-grid">
          ${st.question.options.map((opt, i) => `
            <button class="ans-btn" data-steal="${i}" ${i === st.disabledIdx ? 'disabled' : ''}>
              <span class="ans-letter">${letters[i]}</span>
              <span>${escapeHtml(opt)}</span>
            </button>`).join('')}
        </div>
        <button class="btn-secondary" id="btn-steal-pass" style="align-self:center;">🤝 Πάσο (μηδέν ρίσκο)</button>
      </div>
    </div>`;
}

function renderReveal() {
  const info = currentRevealInfo;
  const badgeCls = info.neutral ? 'neutral' : (info.correct ? 'good' : 'bad');
  return `
    ${topBarHtml()}
    <div class="reveal-wrap">
      <div class="reveal-result-badge ${badgeCls}">
        <div>${escapeHtml(info.title)}</div>
        ${info.subtitle ? `<div style="font-family:var(--font-body);font-size:0.94rem;font-weight:600;margin-top:4px;opacity:0.95;">${escapeHtml(info.subtitle)}</div>` : ''}
      </div>
      <div class="landing-actions">
        <div class="host-bubble">
          <div class="host-name">🎤 ${HOST_INFO.name}</div>
          <div class="host-text">«${escapeHtml(info.quip)}»</div>
        </div>
        <button class="btn-primary" id="btn-next-turn">${info.numericEnd ? 'Πίνακας Σκορ →' : 'Επόμενη Ερώτηση →'}</button>
      </div>
    </div>`;
}

function renderScoreboard() {
  const ordered = [...match.players].sort((a, b) => b.score - a.score);
  return `
    ${topBarHtml()}
    <div class="modal-card">
      <h2>📊 Πίνακας Σκορ</h2>
      <div class="rank-list">
        ${ordered.map((p, i) => `
          <div class="rank-row ${i === 0 ? 'first' : ''}">
            <div class="rank-num">${i === 0 ? '👑' : i + 1}</div>
            ${avatarHtml(p.characterId, 'rank-avatar')}
            <div class="rank-name">${escapeHtml(p.name)}</div>
            <div class="rank-score">${p.score}</div>
          </div>`).join('')}
      </div>
      <button class="btn-primary" id="btn-next-round" style="align-self:center;margin-top:4px;">Επόμενος Γύρος →</button>
    </div>`;
}

function renderPodium() {
  const ordered = [...match.players].sort((a, b) => b.score - a.score);
  const awards = computePodiumAwards(match.players);
  return `
    ${topBarHtml()}
    <div class="modal-card">
      <h2>🏆 Τελικό Βάθρο!</h2>
      <div class="host-bubble" style="margin:0 auto;padding:10px 16px;">
        <div class="host-name">🎤 ${HOST_INFO.name}</div>
        <div class="host-text">«${escapeHtml(pickQuip(HOST_QUIPS.podium))}»</div>
      </div>
      <div class="rank-list">
        ${ordered.map((p, i) => `
          <div class="rank-row ${i === 0 ? 'first' : ''}">
            <div class="rank-num">${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</div>
            ${avatarHtml(p.characterId, 'rank-avatar')}
            <div class="rank-name">${escapeHtml(p.name)}</div>
            <div class="rank-score">${p.score}</div>
          </div>`).join('')}
      </div>
      ${awards.length ? `
        <div class="setup-section-title" style="text-align:center;margin:2px 0 0;">🎖️ Αστεία Βραβεία</div>
        <div class="awards-grid">
          ${awards.map(a => `
            <div class="award-card">
              <div class="a-emoji">${a.emoji}</div>
              <div class="a-title">${a.title}</div>
              <div class="a-winner">${escapeHtml(a.playerName)}</div>
              <div class="a-detail">${a.detail}</div>
            </div>`).join('')}
        </div>` : ''}
      <div class="landing-btns" style="margin-top:6px;">
        <button class="btn-primary" id="btn-play-again">🔄 Παίξτε Ξανά</button>
        <button class="btn-secondary" id="btn-podium-setup">⚙ Αλλαγή Παικτών</button>
      </div>
    </div>`;
}

function render() {
  if (screen === 'landing') uiRoot.innerHTML = renderLanding();
  else if (screen === 'setup') uiRoot.innerHTML = renderSetup();
  else if (screen === 'roundIntro') uiRoot.innerHTML = renderRoundIntro();
  else if (screen === 'wager') uiRoot.innerHTML = renderWager();
  else if (screen === 'question') uiRoot.innerHTML = renderQuestion();
  else if (screen === 'steal') uiRoot.innerHTML = renderSteal();
  else if (screen === 'reveal') uiRoot.innerHTML = renderReveal();
  else if (screen === 'scoreboard') uiRoot.innerHTML = renderScoreboard();
  else if (screen === 'podium') uiRoot.innerHTML = renderPodium();

  wireTopBar();
  wireEvents();
}

function wireEvents() {
  if (screen === 'landing') {
    document.getElementById('btn-play-now')?.addEventListener('click', startNewGame);
    document.getElementById('btn-open-setup')?.addEventListener('click', () => {
      sound.click();
      screen = 'setup';
      render();
    });
  } else if (screen === 'setup') {
    document.querySelectorAll('[data-count]').forEach(btn => {
      btn.addEventListener('click', () => {
        sound.click();
        settings.playerCount = Number(btn.dataset.count);
        saveSettings(settings);
        syncStudioPlayers(settings.players.slice(0, settings.playerCount).map((p, i) => ({
          id: `p-${i}`, name: p.name, characterId: p.characterId, color: PLAYER_COLORS[i].hex
        })));
        render();
      });
    });
    document.querySelectorAll('[data-duration]').forEach(btn => {
      btn.addEventListener('click', () => {
        sound.click();
        settings.duration = btn.dataset.duration;
        saveSettings(settings);
        render();
      });
    });
    document.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        sound.click();
        const cat = btn.dataset.cat;
        const idx = settings.enabledCategories.indexOf(cat);
        if (idx >= 0) {
          if (settings.enabledCategories.length > 1) settings.enabledCategories.splice(idx, 1);
        } else {
          settings.enabledCategories.push(cat);
        }
        saveSettings(settings);
        render();
      });
    });
    document.querySelectorAll('[data-name-idx]').forEach(inp => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.nameIdx);
        settings.players[idx].name = inp.value;
        saveSettings(settings);
      });
    });
    document.querySelectorAll('[data-pick-player]').forEach(btn => {
      btn.addEventListener('click', () => {
        sound.click();
        const idx = Number(btn.dataset.pickPlayer);
        const charId = btn.dataset.pickChar;
        settings.players[idx].characterId = charId;
        saveSettings(settings);
        syncStudioPlayers(settings.players.slice(0, settings.playerCount).map((p, i) => ({
          id: `p-${i}`, name: p.name, characterId: p.characterId, color: PLAYER_COLORS[i].hex
        })));
        render();
      });
    });
    document.getElementById('btn-reset-history')?.addEventListener('click', () => {
      sound.click();
      resetQuestionHistory(settings);
      alert('Το ιστορικό ερωτήσεων μηδενίστηκε!');
    });
    document.getElementById('btn-setup-back')?.addEventListener('click', () => {
      sound.click();
      screen = 'landing';
      render();
    });
    document.getElementById('btn-start-show')?.addEventListener('click', startNewGame);
  } else if (screen === 'roundIntro') {
    document.getElementById('btn-begin-round')?.addEventListener('click', () => {
      sound.click();
      match.turnIndex = 0;
      beginTurn();
    });
  } else if (screen === 'wager') {
    const slider = document.getElementById('wager-slider');
    const disp = document.getElementById('wager-display');
    slider?.addEventListener('input', () => {
      match.currentWager = Number(slider.value);
      if (disp) disp.textContent = String(match.currentWager);
    });
    document.getElementById('btn-confirm-wager')?.addEventListener('click', () => {
      sound.click();
      startQuestionPhase();
    });
  } else if (screen === 'question') {
    document.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.opt);
        handleOptionAnswer(idx);
      });
    });
    document.querySelectorAll('[data-tf]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.tf === 'true';
        handleOptionAnswer(val);
      });
    });
    document.querySelectorAll('[data-life]').forEach(btn => {
      btn.addEventListener('click', () => useLifeline(btn.dataset.life));
    });
    const slider = document.getElementById('num-slider');
    const inp = document.getElementById('num-input');
    const disp = document.getElementById('num-val-display');
    const q = getCurrentQuestion(match);
    const updateNum = v => {
      numericValue = Number(v);
      if (slider) slider.value = String(numericValue);
      if (inp) inp.value = String(numericValue);
      if (disp) disp.textContent = `${numericValue}${q.unit ? ' ' + q.unit : ''}`;
    };
    slider?.addEventListener('input', () => updateNum(slider.value));
    inp?.addEventListener('input', () => updateNum(inp.value));
    document.getElementById('btn-submit-num')?.addEventListener('click', () => submitNumericGuess(numericValue));
  } else if (screen === 'steal') {
    document.querySelectorAll('[data-steal]').forEach(btn => {
      btn.addEventListener('click', () => handleStealAnswer(Number(btn.dataset.steal)));
    });
    document.getElementById('btn-steal-pass')?.addEventListener('click', () => handleStealAnswer(-1));
  } else if (screen === 'reveal') {
    document.getElementById('btn-next-turn')?.addEventListener('click', () => {
      sound.click();
      if (currentRevealInfo?.numericEnd) {
        enterScoreboardOrNext();
      } else {
        match.turnIndex++;
        beginTurn();
      }
    });
  } else if (screen === 'scoreboard') {
    document.getElementById('btn-next-round')?.addEventListener('click', () => {
      sound.click();
      match.roundIndex++;
      match.turnIndex = 0;
      enterRoundIntro();
    });
  } else if (screen === 'podium') {
    document.getElementById('btn-play-again')?.addEventListener('click', startNewGame);
    document.getElementById('btn-podium-setup')?.addEventListener('click', () => {
      sound.click();
      if (studio.active) studio.clearPodium();
      screen = 'setup';
      render();
    });
  }
}

// Initial studio lineup from saved settings
syncStudioPlayers(settings.players.slice(0, settings.playerCount).map((p, i) => ({
  id: `p-${i}`,
  name: p.name,
  characterId: p.characterId,
  color: PLAYER_COLORS[i].hex
})));
render();
