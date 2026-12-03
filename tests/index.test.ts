import { mayhew } from 'mayhew';
import { describe, expect, it } from 'vitest';

describe('mayhew', () => {
  it('should be a function', () => {
    expect(mayhew).toBeTypeOf('function');
  });

  it('should estimate 100 for 10', () => {
    expect(Math.abs(mayhew(100, 10) - 130)).toBeLessThanOrEqual(1);
  });

  it('should estimate 100 for 6', () => {
    expect(Math.abs(mayhew(100, 6) - 121)).toBeLessThanOrEqual(1);
  });
});
