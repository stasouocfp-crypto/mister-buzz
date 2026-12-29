import { CATEGORIES, CHARACTERS } from '../data/charactersData.js';

const STORAGE_KEY = 'mister_buzz_state_v1';

export function getDefaultSettings() {
  return {
    playerCount: 3,
    players: [
      { name: 'Σταύρος', characterId: 'farmer' },
      { name: 'Βίβιαν', characterId: 'tourist' },
      { name: 'Μάρκος', characterId: 'detective' },
      { name: 'Κατερίνα', characterId: 'grandma' },
      { name: 'Μάριο', characterId: 'chef' },
      { name: 'Κλέλια', characterId: 'influencer' }
    ],
    enabledCategories: CATEGORIES.map(c => c.id),
    duration: 'normal', // quick | normal | long
    muted: false,
    usedIds: []
  };
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultSettings();
    const parsed = JSON.parse(raw);
    const def = getDefaultSettings();
    const validCharIds = new Set(CHARACTERS.map(c => c.id));
    const players = Array.isArray(parsed.players) && parsed.players.length >= 2
      ? def.players.map((dp, i) => {
          const p = parsed.players[i];
          if (!p) return dp;
          return {
            name: String(p.name || dp.name).slice(0, 16),
            characterId: validCharIds.has(p.characterId) ? p.characterId : dp.characterId
          };
        })
      : def.players;
    const enabledCategories = Array.isArray(parsed.enabledCategories) && parsed.enabledCategories.length > 0
      ? parsed.enabledCategories
      : def.enabledCategories;

    return {
      playerCount: Math.min(6, Math.max(2, Number(parsed.playerCount) || 3)),
      players,
      enabledCategories,
      duration: ['quick', 'normal', 'long'].includes(parsed.duration) ? parsed.duration : 'normal',
      muted: Boolean(parsed.muted),
      usedIds: Array.isArray(parsed.usedIds) ? parsed.usedIds.slice(-180) : []
    };
  } catch {
    return getDefaultSettings();
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      playerCount: settings.playerCount,
      players: settings.players,
      enabledCategories: settings.enabledCategories,
      duration: settings.duration,
      muted: settings.muted,
      usedIds: (settings.usedIds || []).slice(-180)
    }));
  } catch {
    // Ignore quota errors
  }
}

export function resetQuestionHistory(settings) {
  settings.usedIds = [];
  saveSettings(settings);
}
