import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { SeekerType } from '@/constants/questions';

type Answers = Record<string, string | string[]>;

type OnboardingState = {
  seekerType: SeekerType | null;
  setSeekerType: (type: SeekerType) => void;
  personality: Answers;
  setPersonalityAnswer: (id: string, value: string | string[]) => void;
  logistics: Answers;
  setLogisticsAnswer: (id: string, value: string | string[]) => void;
  reset: () => void;
};

const OnboardingContext = createContext<OnboardingState | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [seekerType, setSeekerType] = useState<SeekerType | null>(null);
  const [personality, setPersonality] = useState<Answers>({});
  const [logistics, setLogistics] = useState<Answers>({});

  const value = useMemo<OnboardingState>(
    () => ({
      seekerType,
      setSeekerType,
      personality,
      setPersonalityAnswer: (id, answer) => {
        setPersonality((prev) => ({ ...prev, [id]: answer }));
      },
      logistics,
      setLogisticsAnswer: (id, answer) => {
        setLogistics((prev) => ({ ...prev, [id]: answer }));
      },
      reset: () => {
        setSeekerType(null);
        setPersonality({});
        setLogistics({});
      },
    }),
    [seekerType, personality, logistics],
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error('useOnboarding must be used within OnboardingProvider');
  }
  return ctx;
}
