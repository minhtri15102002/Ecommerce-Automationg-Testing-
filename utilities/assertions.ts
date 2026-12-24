import { expect } from '@playwright/test';

/** One-shot checks for in-memory values. For DOM/Page state use AssertHelper, which retries. */
export class Assertions {
  static assertEqual<T>(actual: T, expected: T, message?: string): void {
    expect(actual, message).toBe(expected);
  }

  static assertDeepEqual<T>(actual: T, expected: T, message?: string): void {
    expect<unknown>(actual, message).toEqual(expected);
  }

  static assertContains(actual: string, expected: string, message?: string): void;
  static assertContains<T>(actual: T[], expected: T, message?: string): void;
  static assertContains(actual: string | unknown[], expected: unknown, message?: string): void {
    expect(actual, message).toContain(expected);
  }

  static assertTextMatch(actual: string, pattern: RegExp, message?: string): void {
    expect(actual, message).toMatch(pattern);
  }

  static assertAlmostEqual(
    actual: number,
    expected: number,
    delta: number,
    message?: string,
  ): void {
    expect(Math.abs(actual - expected), message).toBeLessThanOrEqual(delta);
  }

  static assertToBeGreaterThan(actual: number, expected: number, message?: string): void {
    expect(actual, message).toBeGreaterThan(expected);
  }

  static assertToBeTruthy(condition: unknown, message?: string): void {
    expect(condition, message).toBeTruthy();
  }

  static assertToBeFalsy(condition: unknown, message?: string): void {
    expect(condition, message).toBeFalsy();
  }
}
