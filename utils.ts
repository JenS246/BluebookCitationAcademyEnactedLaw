import { RankTitle, UserProgress } from './types';

export const getRank = (xp: number): RankTitle => {
  if (xp >= 2500) return RankTitle.NamePartner;
  if (xp >= 1500) return RankTitle.SeniorPartner;
  if (xp >= 800) return RankTitle.JuniorPartner;
  if (xp >= 400) return RankTitle.SeniorAssociate;
  if (xp >= 100) return RankTitle.Associate;
  return RankTitle.Candidate;
};

export const getProgressPercentage = (xp: number): number => {
  // Simple visual cap for progress bars based on next tier
  if (xp >= 2500) return 100;
  if (xp >= 1500) return ((xp - 1500) / 1000) * 100;
  if (xp >= 800) return ((xp - 800) / 700) * 100;
  if (xp >= 400) return ((xp - 400) / 400) * 100;
  if (xp >= 100) return ((xp - 100) / 300) * 100;
  return (xp / 100) * 100;
};

export const loadProgress = (): UserProgress => {
  const saved = localStorage.getItem('citation_academy_progress');
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    xp: 0,
    levelCompleted: 0,
    rank: RankTitle.Candidate
  };
};

export const saveProgress = (progress: UserProgress) => {
  localStorage.setItem('citation_academy_progress', JSON.stringify(progress));
};