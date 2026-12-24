import { APIResponse, expect, Locator, Page } from '@playwright/test';

/** Auto-retrying soft assertions for Locator, Page and APIResponse state. */
export class AssertHelper {
  async assertElementVisible(locator: Locator, message?: string): Promise<void> {
    await expect.soft(locator, message).toBeVisible();
  }

  async assertElementHidden(locator: Locator, message?: string): Promise<void> {
    await expect.soft(locator, message).toBeHidden();
  }

  async assertElementHasText(
    locator: Locator,
    text: string | RegExp,
    message?: string,
  ): Promise<void> {
    await expect.soft(locator, message).toHaveText(text);
  }

  async assertElementNotHasText(
    locator: Locator,
    text: string | RegExp,
    message?: string,
  ): Promise<void> {
    await expect.soft(locator, message).not.toHaveText(text);
  }

  async assertElementContainsText(
    locator: Locator,
    text: string | RegExp,
    message?: string,
  ): Promise<void> {
    await expect.soft(locator, message).toContainText(text);
  }

  async assertElementHasValue(
    locator: Locator,
    value: string | RegExp,
    message?: string,
  ): Promise<void> {
    await expect.soft(locator, message).toHaveValue(value);
  }

  async assertElementHasAttribute(
    locator: Locator,
    name: string,
    value: string | RegExp,
    message?: string,
  ): Promise<void> {
    await expect.soft(locator, message).toHaveAttribute(name, value);
  }

  async assertElementCount(locator: Locator, count: number, message?: string): Promise<void> {
    await expect.soft(locator, message).toHaveCount(count);
  }

  async assertElementEnabled(locator: Locator, message?: string): Promise<void> {
    await expect.soft(locator, message).toBeEnabled();
  }

  async assertElementDisabled(locator: Locator, message?: string): Promise<void> {
    await expect.soft(locator, message).toBeDisabled();
  }

  async assertCheckboxChecked(locator: Locator, message?: string): Promise<void> {
    await expect.soft(locator, message).toBeChecked();
  }

  async assertPageHasURL(page: Page, url: string | RegExp, message?: string): Promise<void> {
    await expect.soft(page, message).toHaveURL(url);
  }

  async assertPageHasTitle(page: Page, title: string | RegExp, message?: string): Promise<void> {
    await expect.soft(page, message).toHaveTitle(title);
  }

  async assertResponseOK(response: APIResponse, message?: string): Promise<void> {
    await expect.soft(response, message).toBeOK();
  }
}
