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
  photos: string[];
  addPhoto: (uri: string) => void;
  removePhoto: (uri: string) => void;
  emailConsent: boolean;
  setEmailConsent: (value: boolean) => void;
  reset: () => void;
};

const OnboardingContext = createContext<OnboardingState | null>(null);

const MAX_PHOTOS = 4;

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [seekerType, setSeekerType] = useState<SeekerType | null>(null);
  const [personality, setPersonality] = useState<Answers>({});
  const [logistics, setLogistics] = useState<Answers>({});
  const [photos, setPhotos] = useState<string[]>([]);
  const [emailConsent, setEmailConsent] = useState(false);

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
      photos,
      addPhoto: (uri) => {
        setPhotos((prev) => (prev.length >= MAX_PHOTOS ? prev : [...prev, uri]));
      },
      removePhoto: (uri) => {
        setPhotos((prev) => prev.filter((photo) => photo !== uri));
      },
      emailConsent,
      setEmailConsent,
      reset: () => {
        setSeekerType(null);
        setPersonality({});
        setLogistics({});
        setPhotos([]);
        setEmailConsent(false);
      },
    }),
    [seekerType, personality, logistics, photos, emailConsent],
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

export { MAX_PHOTOS };
