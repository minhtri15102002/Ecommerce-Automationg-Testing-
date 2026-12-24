import { test } from '@playwright/test';

/**
 * Marks the rest of the test as an expected failure caused by a known bug of the site.
 * Call it right before the check that reveals the bug, so that a broken setup is still reported.
 * When the site is fixed the test reports "Expected to fail, but passed": remove the call then.
 */
export function knownBug(description: string): void {
  if (test.info().errors.length > 0) {
    throw new Error(`Setup failed before reaching the known bug: ${description}`);
  }
  test.info().annotations.push({ type: 'bug', description });
  test.fail(true, description);
}
