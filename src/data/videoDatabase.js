/**
 * CULTURAL DATABASE — Unified export
 * Merges all decades into one lookup: db[year][genre]
 */
import { culturalDb1960s1980s } from './culturalDb_1960s';
import { culturalDb1990s2000s } from './culturalDb_1990s';
import { culturalDb2010s2026 } from './culturalDb_2010s';

export const culturalDatabase = {
  ...culturalDb1960s1980s,
  ...culturalDb1990s2000s,
  ...culturalDb2010s2026,
};

export const GENRES = [
  { id: 'pop',        label: 'Pop',        icon: '🎵' },
  { id: 'rock',       label: 'Rock',       icon: '🎸' },
  { id: 'hiphop',     label: 'Hip-Hop',    icon: '🎤' },
  { id: 'electronic', label: 'Electronic', icon: '🎛️' },
  { id: 'rb',         label: 'R&B',        icon: '🎶' },
  { id: 'indie',      label: 'Indie',      icon: '🌿' },
];

export function getVideoId(year, genre) {
  const entry = culturalDatabase[String(year)]?.[genre];
  if (entry?.primary?.videoId) return entry.primary.videoId;
  for (let d = 1; d <= 4; d++) {
    for (const y of [year - d, year + d]) {
      const adj = culturalDatabase[String(y)]?.[genre];
      if (adj?.primary?.videoId) return adj.primary.videoId;
    }
  }
  const yearData = culturalDatabase[String(year)];
  if (yearData) {
    for (const g of Object.keys(yearData)) {
      if (yearData[g]?.primary?.videoId) return yearData[g].primary.videoId;
    }
  }
  return null;
}
