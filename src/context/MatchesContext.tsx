import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { MockProfile } from '@/data/mockProfiles';

export type ReportReason =
  | 'spam'
  | 'harassment'
  | 'fake'
  | 'inappropriate'
  | 'other';

export type MatchRecord = {
  id: string;
  profile: MockProfile;
  matchedAt: string;
  reported?: boolean;
  reportReason?: ReportReason;
};

type MatchesState = {
  matches: MatchRecord[];
  blockedIds: string[];
  addMatch: (profile: MockProfile) => void;
  unmatch: (profileId: string) => void;
  report: (profileId: string, reason: ReportReason) => void;
  isBlockedOrMatched: (profileId: string) => boolean;
  reset: () => void;
};

const MatchesContext = createContext<MatchesState | null>(null);

export function MatchesProvider({ children }: { children: ReactNode }) {
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [blockedIds, setBlockedIds] = useState<string[]>([]);

  const value = useMemo<MatchesState>(
    () => ({
      matches,
      blockedIds,
      addMatch: (profile) => {
        setMatches((prev) => {
          if (prev.some((item) => item.profile.id === profile.id)) return prev;
          return [
            {
              id: `match-${profile.id}-${Date.now()}`,
              profile,
              matchedAt: new Date().toISOString(),
            },
            ...prev,
          ];
        });
      },
      unmatch: (profileId) => {
        setMatches((prev) => prev.filter((item) => item.profile.id !== profileId));
      },
      report: (profileId, _reason) => {
        setBlockedIds((prev) => (prev.includes(profileId) ? prev : [...prev, profileId]));
        setMatches((prev) => prev.filter((item) => item.profile.id !== profileId));
      },
      isBlockedOrMatched: (profileId) =>
        blockedIds.includes(profileId) || matches.some((item) => item.profile.id === profileId),
      reset: () => {
        setMatches([]);
        setBlockedIds([]);
      },
    }),
    [matches, blockedIds],
  );

  return <MatchesContext.Provider value={value}>{children}</MatchesContext.Provider>;
}

export function useMatches() {
  const ctx = useContext(MatchesContext);
  if (!ctx) {
    throw new Error('useMatches must be used within MatchesProvider');
  }
  return ctx;
}

export const reportReasons: { id: ReportReason; label: string }[] = [
  { id: 'spam', label: 'Spam or scam' },
  { id: 'harassment', label: 'Harassment' },
  { id: 'fake', label: 'Fake profile' },
  { id: 'inappropriate', label: 'Inappropriate content' },
  { id: 'other', label: 'Something else' },
];
