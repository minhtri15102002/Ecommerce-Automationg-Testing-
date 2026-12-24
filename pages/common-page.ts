import { Locator, Page, Request, Response } from '@playwright/test';
import { Messages } from '@data/messages.data';
import { CommonLocators } from '@locators/common-locators';
import { Product } from '@models/product';
import { AssertHelper } from '@pages/assert-helper-page';
import { Constants } from '@utilities/constants';
import { step } from '@utilities/logging';

/** Wraps every Locator/Page interaction, plus the header actions available on all pages. */
export class CommonPage extends CommonLocators {
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Navigate to URL')
  async goto(url: string): Promise<Response | null> {
    return this.page.goto(url);
  }

  @step('Reload page')
  async reload(): Promise<void> {
    await this.page.reload();
  }

  @step('Go back in browser history')
  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  @step('Start a new browser session')
  async startNewSession(): Promise<void> {
    await this.page.context().clearCookies();
  }

  @step('Set browser offline state')
  async setOffline(offline: boolean): Promise<void> {
    await this.page.context().setOffline(offline);
  }

  currentUrl(): string {
    return this.page.url();
  }

  /** Runs the action and waits until the background request it triggers has finished. */
  async runAndWaitForResponse(action: () => Promise<void>, urlPart: string): Promise<void> {
    const response = this.page.waitForResponse((candidate) => candidate.url().includes(urlPart));
    await Promise.all([response.then((received) => received.finished()), action()]);
  }

  /** Runs the action and reports whether it made the page send a matching request. */
  async sendsRequest(
    action: () => Promise<void>,
    matches: (request: Request) => boolean,
  ): Promise<boolean> {
    const request = this.page
      .waitForRequest(matches, { timeout: Constants.REQUEST_TIMEOUT })
      .then(() => true)
      .catch(() => false);
    await action();
    return request;
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState();
  }

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async dblclick(locator: Locator): Promise<void> {
    await locator.dblclick();
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async clear(locator: Locator): Promise<void> {
    await locator.clear();
  }

  async check(locator: Locator): Promise<void> {
    await locator.check();
  }

  async uncheck(locator: Locator): Promise<void> {
    await locator.uncheck();
  }

  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  async press(locator: Locator, key: string): Promise<void> {
    await locator.press(key);
  }

  async selectOption(locator: Locator, value: string | string[]): Promise<void> {
    await locator.selectOption(value);
  }

  async scrollTo(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  async innerText(locator: Locator): Promise<string> {
    return locator.innerText();
  }

  async allTextContents(locator: Locator): Promise<string[]> {
    return locator.allTextContents();
  }

  async inputValue(locator: Locator): Promise<string> {
    return locator.inputValue();
  }

  async isImageLoaded(locator: Locator): Promise<boolean> {
    return locator.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0);
  }

  async boundingBox(locator: Locator): Promise<{ x: number; y: number }> {
    const box = await locator.boundingBox();
    if (!box) {
      throw new Error('Element is not visible, so it has no position');
    }
    return box;
  }

  /** Ignores a 1px difference, which comes from rounding fractional widths. */
  async hasHorizontalScroll(): Promise<boolean> {
    // The width is only final once styles, fonts and images are loaded.
    await this.page.waitForLoadState('load');
    return this.page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth > 1,
    );
  }

  async textContent(locator: Locator): Promise<string | null> {
    return locator.textContent();
  }

  async getAttribute(locator: Locator, name: string): Promise<string | null> {
    return locator.getAttribute(name);
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async isEnabled(locator: Locator): Promise<boolean> {
    return locator.isEnabled();
  }

  async isEditable(locator: Locator): Promise<boolean> {
    return locator.isEditable();
  }

  async isChecked(locator: Locator): Promise<boolean> {
    return locator.isChecked();
  }

  async count(locator: Locator): Promise<number> {
    return locator.count();
  }

  async waitForVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
  }

  async waitForHidden(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'hidden' });
  }

  async waitForAttached(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'attached' });
  }

  async waitForDetached(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'detached' });
  }

  @step('Open My Account from header')
  async openMyAccountFromHeader(): Promise<void> {
    await this.click(this.linkMyAccount);
  }

  @step('Search product from header')
  async searchProduct(product: Product): Promise<void> {
    await this.searchKeyword(product.name);
  }

  @step('Search keyword from header')
  async searchKeyword(keyword: string): Promise<void> {
    await this.fill(this.inputHeaderSearch, keyword);
    await this.click(this.btnHeaderSearch);
  }

  @step('Search keyword from header with Enter key')
  async searchKeywordWithEnter(keyword: string): Promise<void> {
    await this.fill(this.inputHeaderSearch, keyword);
    await this.press(this.inputHeaderSearch, 'Enter');
  }

  @step('Choose category in header search')
  async chooseSearchCategory(category: string): Promise<void> {
    await this.click(this.btnHeaderCategories);
    await this.click(this.linkHeaderCategory(category));
  }

  @step('Click site logo')
  async clickLogo(): Promise<void> {
    await this.click(this.linkLogo);
  }

  @step('Click navigation link')
  async clickNavigationLink(name: string): Promise<void> {
    await this.click(this.linkNavigation(name));
  }

  @step('Open item from dropdown menu')
  async openDropdownItem(menu: string, name: string): Promise<void> {
    await this.hover(this.menuDropdown(menu));
    await this.click(this.linkInDropdown(menu, name));
  }

  @step('Click footer link')
  async clickFooterLink(name: string): Promise<void> {
    await this.click(this.linkFooter(name));
  }

  @step('Click Continue in page content')
  async clickContinue(): Promise<void> {
    await this.click(this.btnContentContinue);
  }

  @step('Verify page title')
  async verifyPageTitle(expectedTitle: string | RegExp): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, expectedTitle);
  }

  @step('Verify page heading')
  async verifyHeading(expectedHeading: string | RegExp): Promise<void> {
    await this.assertHelper.assertElementHasText(this.heading, expectedHeading, 'Page heading');
  }

  @step('Verify 404 page is displayed')
  async verifyNotFoundPage(): Promise<void> {
    await this.verifyHeading(Messages.NOT_FOUND);
  }

  @step('Verify success alert')
  async verifySuccessAlert(expectedMessage: string | RegExp): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.msgAlertSuccess,
      expectedMessage,
      'Success alert',
    );
  }

  @step('Verify error alert')
  async verifyErrorAlert(expectedMessage: string | RegExp): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.msgAlertDanger,
      expectedMessage,
      'Error alert',
    );
  }

  @step('Verify cart badge')
  async verifyCartBadge(expectedCount: number): Promise<void> {
    await this.assertHelper.assertElementHasText(this.badgeCart, `${expectedCount}`, 'Cart badge');
  }

  @step('Verify header is displayed')
  async verifyHeaderDisplayed(): Promise<void> {
    await this.assertHelper.assertElementVisible(this.linkLogo, 'Site logo');
    await this.assertHelper.assertElementVisible(this.inputHeaderSearch, 'Header search input');
    await this.assertHelper.assertElementVisible(this.navigation, 'Navigation menu');
  }

  @step('Verify header links are displayed')
  async verifyHeaderLinksDisplayed(): Promise<void> {
    await this.assertHelper.assertElementVisible(this.linkCart, 'Cart link');
    await this.assertHelper.assertElementVisible(this.linkMyAccount, 'My Account link');
    await this.assertHelper.assertElementVisible(this.linkWishList, 'Wish List link');
  }
}
