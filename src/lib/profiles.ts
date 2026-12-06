import type { SeekerType } from '@/constants/questions';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

type Answers = Record<string, string | string[]>;

export type ProfilePayload = {
  userId: string;
  email: string;
  seekerType: SeekerType | null;
  personality: Answers;
  logistics: Answers;
  photos: string[];
  emailConsent: boolean;
};

function asString(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value.join(', ');
  return value?.toString() ?? '';
}

function asNumber(value: string | string[] | undefined) {
  const raw = asString(value);
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

export async function upsertMyProfile(payload: ProfilePayload) {
  if (!isSupabaseConfigured) {
    return { skipped: true as const };
  }

  const { error } = await supabase.from('profiles').upsert(
    {
      id: payload.userId,
      email: payload.email,
      seeker_type: payload.seekerType,
      display_name: asString(payload.personality.name) || null,
      age: asNumber(payload.personality.age),
      work: asString(payload.personality.work) || null,
      sunday_prompt: asString(payload.personality.sunday) || null,
      personality: payload.personality,
      logistics: payload.logistics,
      photo_urls: payload.photos,
      email_consent: payload.emailConsent,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' },
  );

  if (error) {
    return { skipped: false as const, error: error.message };
  }

  return { skipped: false as const };
}
