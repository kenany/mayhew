/**
 * Estimates a one-repetition maximum using Mayhew's formula.
 *
 * @param weight The weight lifted.
 * @param reps The number of repetitions performed with `weight`.
 * @returns The estimated one-repetition maximum.
 *
 * @example
 * ```ts
 * mayhew(100, 10);
 * // => 130.93427342753154
 * ```
 */
export function mayhew(weight: number, reps: number): number {
  return (100 * weight) / (52.2 + 41.9 * Math.exp(-0.055 * reps));
}
