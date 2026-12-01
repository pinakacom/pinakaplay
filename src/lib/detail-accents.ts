/** Three restrained, Triple-Whale-inspired accents for icons and small UI details only. */
export const DETAIL_ACCENTS = [
  { bg: "var(--color-ice)", ink: "var(--color-night)" },
  { bg: "var(--color-whale-lilac)", ink: "var(--color-whale-violet)" },
  { bg: "var(--color-whale-peach)", ink: "var(--color-whale-coral)" },
] as const;

export const detailAccent = (index: number) => DETAIL_ACCENTS[index % DETAIL_ACCENTS.length];
