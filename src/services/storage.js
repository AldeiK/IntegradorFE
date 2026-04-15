const PROGRESS_KEY = 'manubu_progress';
const ORDER_PREFIX = 'manubu_order_';

export function readProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : { stars: 0, completed: [] };
  } catch {
    return { stars: 0, completed: [] };
  }
}

export function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function winStar(activityKey) {
  const progress = readProgress();
  if (!progress.completed.includes(activityKey)) {
    progress.completed.push(activityKey);
    progress.stars += 1;
    saveProgress(progress);
  }
  return progress;
}

export function getOrCreateShuffledOrder(level) {
  const key = `${ORDER_PREFIX}${level.code}`;
  const saved = sessionStorage.getItem(key);

  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    } catch {
      // ignore
    }
  }

  const items = [...level.activities]
    .map((activity, index) => ({ id: index, title: activity }))
    .sort(() => Math.random() - 0.5);

  sessionStorage.setItem(key, JSON.stringify(items));
  return items;
}
