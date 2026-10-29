import type { CoverTone } from "@/components/ui/card";

const tones: CoverTone[] = ["lavender", "sage", "butter", "blush"];

/**
 * A stable avatar color for a user, picked from the cover colors by hashing
 * their id. Milestone 3 stores a chosen color on the profile instead.
 */
export function avatarColorFor(userId: string): CoverTone {
  let hash = 0;
  for (const char of userId) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return tones[hash % tones.length];
}
