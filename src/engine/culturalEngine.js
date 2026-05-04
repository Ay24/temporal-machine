/**
 * CULTURAL ACCURACY ENGINE
 * Scores and selects the most nostalgically accurate video per year+genre.
 * Pipeline: Score → Rank → Select Primary → Fallback chain
 */

/**
 * Nostalgia Score Formula:
 * score = (chart_rank * 0.30) + (cultural_weight * 0.40) + (view_weight * 0.15) + (recognition * 0.15)
 */
export function computeNostalgiaScore({ chartRank, culturalWeight, viewWeight, recognition }) {
  const rankScore = chartRank ? Math.max(0, 1 - (chartRank - 1) / 100) : 0.5;
  return (
    rankScore * 0.30 +
    (culturalWeight ?? 0.5) * 0.40 +
    (viewWeight ?? 0.5) * 0.15 +
    (recognition ?? 0.5) * 0.15
  );
}

/**
 * Select the best video entry for year+genre+category.
 * Falls back through: primary → alternates → any genre → adjacent years
 */
export function selectVideo(db, year, genre, category = 'mainstream') {
  // Direct lookup
  const entry = db[String(year)]?.[genre];
  if (entry) {
    const vid = category === 'underrated' ? entry.underrated
      : category === 'regional' ? entry.regional
      : entry.primary;
    if (vid?.videoId) return { ...vid, genre, year, category };
    // Fall to primary
    if (entry.primary?.videoId) return { ...entry.primary, genre, year, category: 'mainstream' };
  }

  // Search adjacent years ±4
  for (let delta = 1; delta <= 4; delta++) {
    for (const y of [year - delta, year + delta]) {
      const adj = db[String(y)]?.[genre];
      if (adj?.primary?.videoId) return { ...adj.primary, genre, year: y, category: 'mainstream', fallback: true };
    }
  }

  // Any genre for this year
  const yearData = db[String(year)];
  if (yearData) {
    for (const g of Object.keys(yearData)) {
      if (yearData[g]?.primary?.videoId) return { ...yearData[g].primary, genre: g, year, category: 'mainstream', fallback: true };
    }
  }

  return null;
}

/** Get all alternates for year+genre */
export function getAlternates(db, year, genre) {
  return db[String(year)]?.[genre]?.alternates ?? [];
}

/** Get all categories available for year+genre */
export function getAvailableCategories(db, year, genre) {
  const entry = db[String(year)]?.[genre];
  if (!entry) return ['mainstream'];
  const cats = ['mainstream'];
  if (entry.underrated?.videoId) cats.push('underrated');
  if (entry.regional?.videoId) cats.push('regional');
  return cats;
}

/** Preload adjacent year video IDs (returns array of videoIds) */
export function getAdjacentVideoIds(db, year, genre, category = 'mainstream', range = 2) {
  const ids = [];
  for (let delta = 1; delta <= range; delta++) {
    for (const y of [year - delta, year + delta]) {
      const v = selectVideo(db, y, genre, category);
      if (v?.videoId) ids.push(v.videoId);
    }
  }
  return [...new Set(ids)];
}
