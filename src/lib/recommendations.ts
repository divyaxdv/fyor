import type { SeekerType } from '@/constants/questions';
import type { MockProfile } from '@/data/mockProfiles';

type Answers = Record<string, string | string[]>;

export type RecoInput = {
  seekerType: SeekerType | null;
  logistics: Answers;
  blockedIds?: string[];
};

function asString(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value.join(', ');
  return value?.trim() ?? '';
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function parseMoney(value: string) {
  const digits = value.replace(/[^\d]/g, '');
  if (!digits) return null;
  return Number(digits);
}

function userAreas(logistics: Answers) {
  const raw = asString(logistics.areas || logistics.area);
  return raw
    .split(',')
    .map((part) => normalize(part))
    .filter(Boolean);
}

function areaScore(profile: MockProfile, areas: string[]) {
  if (areas.length === 0) return 1;
  const profileArea = normalize(profile.area);
  if (areas.some((area) => profileArea.includes(area) || area.includes(profileArea))) {
    return 3;
  }
  return 0;
}

function budgetScore(profile: MockProfile, seekerType: SeekerType | null, logistics: Answers) {
  const profileBudget = parseMoney(profile.budgetLabel);
  if (profileBudget == null) return 1;

  if (seekerType === 'looking') {
    const max = parseMoney(asString(logistics.budget));
    if (max == null) return 1;
    return profileBudget <= max ? 2 : -1;
  }

  if (seekerType === 'has_place') {
    const rent = parseMoney(asString(logistics.rent));
    if (rent == null) return 1;
    // Prefer seekers whose listed max is at/above what we ask.
    return profileBudget >= rent ? 2 : 0;
  }

  return 1;
}

export function recommendProfiles(profiles: MockProfile[], input: RecoInput): MockProfile[] {
  const blocked = new Set(input.blockedIds ?? []);
  const city = normalize(asString(input.logistics.city));
  const areas = userAreas(input.logistics);

  const scored = profiles
    .filter((profile) => !blocked.has(profile.id))
    .map((profile) => {
      let score = 0;

      // Hard: prefer opposite seeker type
      if (input.seekerType) {
        if (profile.type === input.seekerType) {
          return null;
        }
        score += 5;
      }

      // Hard: same city when user set one
      if (city) {
        if (normalize(profile.city) !== city) {
          return null;
        }
        score += 5;
      }

      const budget = budgetScore(profile, input.seekerType, input.logistics);
      if (budget < 0) return null;
      score += budget;
      score += areaScore(profile, areas);

      return { profile, score };
    })
    .filter((row): row is { profile: MockProfile; score: number } => row != null)
    .sort((a, b) => b.score - a.score);

  return scored.map((row) => row.profile);
}

export function recoSummary(input: RecoInput) {
  const city = asString(input.logistics.city) || 'any city';
  const type =
    input.seekerType === 'has_place'
      ? 'people looking to move in'
      : input.seekerType === 'looking'
        ? 'people with a place'
        : 'everyone';
  return `${type} in ${city}`;
}
