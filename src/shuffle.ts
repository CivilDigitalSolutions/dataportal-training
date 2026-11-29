/** Fisher–Yates shuffle. `rand` is injectable so tests are deterministic. */
export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * A new random order for the next round. Every item appears once per round, and the
 * first item is never the one just finished, so the officer never gets the same scenario twice in a row.
 */
export function nextRound<T>(items: readonly T[], last?: T, rand: () => number = Math.random): T[] {
  const deck = shuffle(items, rand);
  if (deck.length > 1 && deck[0] === last) [deck[0], deck[1]] = [deck[1], deck[0]];
  return deck;
}
