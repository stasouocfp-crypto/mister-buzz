import {
  MCQ_QUESTIONS,
  TF_QUESTIONS,
  NUMERIC_QUESTIONS,
  IMAGE_QUESTIONS,
  FINAL_QUESTIONS
} from '../data/questions.js';
import { PLAYER_COLORS, ROUND_LABELS } from '../data/charactersData.js';

export const ROUND_TIME = 15; // seconds

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleMcqOptions(item) {
  const indexed = item.options.map((text, idx) => ({ text, isCorrect: idx === item.answer }));
  const shuffled = shuffle(indexed);
  return {
    ...item,
    options: shuffled.map(o => o.text),
    answer: shuffled.findIndex(o => o.isCorrect)
  };
}

function pickFresh(pool, count, enabledCategories, usedSet, roundUsedIds) {
  let filtered = pool.filter(q => enabledCategories.includes(q.category));
  if (filtered.length < count) filtered = [...pool];

  const fresh = filtered.filter(q => !usedSet.has(q.id) && !roundUsedIds.has(q.id));
  const fallback = filtered.filter(q => !roundUsedIds.has(q.id));
  const source = fresh.length >= count ? fresh : (fallback.length >= count ? fallback : filtered);

  const picked = shuffle(source).slice(0, count);
  for (const p of picked) {
    roundUsedIds.add(p.id);
    usedSet.add(p.id);
  }
  return picked;
}

export function buildGamePlan(duration) {
  if (duration === 'quick') {
    return [
      { type: 'mcq', label: ROUND_LABELS.mcq, turnsPerPlayer: 1 },
      { type: 'image', label: ROUND_LABELS.image, turnsPerPlayer: 1 },
      { type: 'steal', label: ROUND_LABELS.steal, turnsPerPlayer: 1 },
      { type: 'final', label: ROUND_LABELS.final, turnsPerPlayer: 1 }
    ];
  }
  if (duration === 'long') {
    return [
      { type: 'mcq', label: ROUND_LABELS.mcq, turnsPerPlayer: 2 },
      { type: 'image', label: ROUND_LABELS.image, turnsPerPlayer: 1 },
      { type: 'tf', label: ROUND_LABELS.tf, turnsPerPlayer: 2 },
      { type: 'numeric', label: ROUND_LABELS.numeric, turnsPerPlayer: 1 },
      { type: 'steal', label: ROUND_LABELS.steal, turnsPerPlayer: 2 },
      { type: 'final', label: ROUND_LABELS.final, turnsPerPlayer: 1 }
    ];
  }
  // normal (~12-15 min party game)
  return [
    { type: 'mcq', label: ROUND_LABELS.mcq, turnsPerPlayer: 1 },
    { type: 'image', label: ROUND_LABELS.image, turnsPerPlayer: 1 },
    { type: 'tf', label: ROUND_LABELS.tf, turnsPerPlayer: 1 },
    { type: 'numeric', label: ROUND_LABELS.numeric, turnsPerPlayer: 1 },
    { type: 'steal', label: ROUND_LABELS.steal, turnsPerPlayer: 1 },
    { type: 'final', label: ROUND_LABELS.final, turnsPerPlayer: 1 }
  ];
}

export function createMatchState(settings) {
  const players = settings.players.slice(0, settings.playerCount).map((p, i) => ({
    id: `p-${i}`,
    index: i,
    name: (p.name || `Παίκτης ${i + 1}`).trim(),
    characterId: p.characterId,
    color: PLAYER_COLORS[i % PLAYER_COLORS.length].hex,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    wrongCount: 0,
    steals: 0,
    fastestMs: Infinity,
    confidentWrong: 0,
    totalResponseMs: 0,
    answersGiven: 0,
    lifelines: {
      fifty: 1,
      swap: 1,
      double: 1,
      freeze: 1
    }
  }));

  const rounds = buildGamePlan(settings.duration);
  const usedSet = new Set(settings.usedIds || []);
  const roundUsedIds = new Set();

  // Pre-build unique question lists for every round!
  const preparedRounds = rounds.map(round => {
    const totalTurns = players.length * round.turnsPerPlayer;
    if (round.type === 'mcq' || round.type === 'steal') {
      const qs = pickFresh(MCQ_QUESTIONS, totalTurns + 4, settings.enabledCategories, usedSet, roundUsedIds)
        .map(shuffleMcqOptions);
      return { ...round, questions: qs };
    }
    if (round.type === 'image') {
      // Every player gets a distinct image!
      const qs = pickFresh(IMAGE_QUESTIONS, totalTurns + 3, settings.enabledCategories, usedSet, roundUsedIds)
        .map(shuffleMcqOptions);
      return { ...round, questions: qs };
    }
    if (round.type === 'tf') {
      const qs = pickFresh(TF_QUESTIONS, totalTurns + 3, settings.enabledCategories, usedSet, roundUsedIds);
      return { ...round, questions: qs };
    }
    if (round.type === 'numeric') {
      const qs = pickFresh(NUMERIC_QUESTIONS, totalTurns + 2, settings.enabledCategories, usedSet, roundUsedIds);
      return { ...round, questions: qs };
    }
    // final
    const qs = pickFresh(FINAL_QUESTIONS, totalTurns + 3, settings.enabledCategories, usedSet, roundUsedIds)
      .map(shuffleMcqOptions);
    return { ...round, questions: qs };
  });

  // Update persisted history
  settings.usedIds = Array.from(usedSet).slice(-180);

  return {
    players,
    rounds: preparedRounds,
    roundIndex: 0,
    turnIndex: 0,
    swapPool: pickFresh(MCQ_QUESTIONS, 8, settings.enabledCategories, usedSet, roundUsedIds).map(shuffleMcqOptions),
    numericGuesses: [],
    currentWager: 0,
    doubleActive: false,
    eliminatedOptions: [],
    frozen: false,
    stealState: null // { playerIndex, amount, question, disabledIdx }
  };
}

export function getActivePlayerIndex(match) {
  return match.turnIndex % match.players.length;
}

export function getCurrentRound(match) {
  return match.rounds[match.roundIndex];
}

export function getCurrentQuestion(match) {
  const round = getCurrentRound(match);
  if (!round) return null;
  if (round.type === 'numeric') {
    // Everyone estimates the same numeric question inside a round pass
    const pass = Math.floor(match.turnIndex / match.players.length);
    return round.questions[pass % round.questions.length];
  }
  return round.questions[match.turnIndex % round.questions.length];
}

export function computeScoreGain(roundType, timeLeft, totalTime, streak, doubleActive, wager = 0) {
  if (roundType === 'final') {
    const base = wager > 0 ? wager * 2 : 300;
    return base;
  }
  const base = roundType === 'image' ? 220 : 120;
  const ratio = Math.max(0, Math.min(1, timeLeft / totalTime));
  const speedBonus = Math.round((roundType === 'image' ? 240 : 110) * ratio);
  const streakBonus = streak >= 2 ? Math.min(120, streak * 30) : 0;
  const raw = base + speedBonus + streakBonus;
  return doubleActive ? raw * 2 : raw;
}

export function computePodiumAwards(players) {
  const awards = [];
  if (!players.length) return awards;

  const sortedBySpeed = [...players].filter(p => p.fastestMs < Infinity).sort((a, b) => a.fastestMs - b.fastestMs);
  if (sortedBySpeed.length) {
    awards.push({
      emoji: '⚡',
      title: 'Γρηγορότερο δάχτυλο',
      playerName: sortedBySpeed[0].name,
      detail: `${(sortedBySpeed[0].fastestMs / 1000).toFixed(1)} δευτ.`
    });
  }

  const sortedByStreak = [...players].sort((a, b) => b.bestStreak - a.bestStreak);
  if (sortedByStreak[0] && sortedByStreak[0].bestStreak >= 2) {
    awards.push({
      emoji: '🔥',
      title: 'Άρχοντας του σερί',
      playerName: sortedByStreak[0].name,
      detail: `${sortedByStreak[0].bestStreak} σερί σωστές`
    });
  }

  const sortedByConfident = [...players].sort((a, b) => b.confidentWrong - a.confidentWrong);
  if (sortedByConfident[0] && sortedByConfident[0].confidentWrong > 0) {
    awards.push({
      emoji: '😎',
      title: 'Μεγαλύτερη αυτοπεποίθηση σε λάθος',
      playerName: sortedByConfident[0].name,
      detail: `${sortedByConfident[0].confidentWrong}× γρήγορο λάθος`
    });
  }

  const sortedBySteals = [...players].sort((a, b) => b.steals - a.steals);
  if (sortedBySteals[0] && sortedBySteals[0].steals > 0) {
    awards.push({
      emoji: '🦊',
      title: 'Μάστορας του κλεψίματος',
      playerName: sortedBySteals[0].name,
      detail: `${sortedBySteals[0].steals} επιτυχημένες κλοπές`
    });
  }

  return awards.slice(0, 4);
}
