import { test } from '@playwright/test';

/** Reports the decorated async method as a named step in the Playwright report. */
export function step(name: string) {
  return function <This, Args extends unknown[], Return>(
    target: (this: This, ...args: Args) => Promise<Return>,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- required by the decorator signature
    _context: ClassMethodDecoratorContext,
  ) {
    return function (this: This, ...args: Args): Promise<Return> {
      return test.step(name, () => target.apply(this, args), { box: true });
    };
  };
}
