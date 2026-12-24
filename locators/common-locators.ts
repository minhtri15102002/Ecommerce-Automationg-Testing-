import { Locator, Page } from '@playwright/test';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

/** Elements shared by every page (header, footer, content area and alerts). */
export class CommonLocators {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.locatorInitialization();
  }

  body!: Locator;
  header!: Locator;
  footer!: Locator;
  content!: Locator;
  heading!: Locator;
  linkLogo!: Locator;
  inputHeaderSearch!: Locator;
  btnHeaderSearch!: Locator;
  btnHeaderCategories!: Locator;
  linkCart!: Locator;
  badgeCart!: Locator;
  linkMyAccount!: Locator;
  linkWishList!: Locator;
  navigation!: Locator;
  btnContentContinue!: Locator;
  msgAlertSuccess!: Locator;
  msgAlertDanger!: Locator;
  toast!: Locator;
  alerts!: Locator;

  linkHeaderCategory!: (name: string) => Locator;
  linkNavigation!: (name: string) => Locator;
  menuDropdown!: (name: string) => Locator;
  linkInDropdown!: (menu: string, name: string) => Locator;
  linkFooter!: (name: string) => Locator;

  locatorInitialization(): void {
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.body = this.page.locator('body');
    this.header = this.page.getByRole('banner');
    this.footer = this.page.getByRole('contentinfo');
    this.content = this.page.locator('#content').first();
    this.heading = this.page.getByRole('heading', { level: 1 }).first();
    this.linkLogo = this.header.locator('.pg-logo');
    this.inputHeaderSearch = this.header.getByPlaceholder(labels.searchPlaceholder);
    this.btnHeaderSearch = this.header.getByRole('button', { name: labels.search });
    this.btnHeaderCategories = this.header.getByRole('button', { name: labels.allCategories });
    // Icon-only links: the icon glyph or cart count overrides `title` as the accessible name.
    this.linkCart = this.header.locator('a[title="Shopping Cart"]');
    this.badgeCart = this.linkCart.locator('span');
    this.linkMyAccount = this.header.locator('a[title="My Account"]');
    this.linkWishList = this.header.locator('a[title="Wish List"]');
    this.navigation = this.header.getByRole('navigation');
    this.btnContentContinue = this.content.getByRole('link', {
      name: labels.continue,
      exact: true,
    });
    // New alerts are prepended, so the first one is the latest.
    this.msgAlertSuccess = this.page.locator('#alert .alert-success').first();
    this.msgAlertDanger = this.page.locator('#alert .alert-danger').first();
    this.toast = this.page.locator('.toast').last();
    this.alerts = this.page.locator('#alert');

    this.linkHeaderCategory = (name: string) =>
      this.header.locator('.pg-search-cat').getByRole('link', { name, exact: true });
    this.linkNavigation = (name: string) => this.navigation.getByRole('link', { name });
    this.menuDropdown = (name: string) =>
      this.navigation.locator('li.pg-dd').filter({ hasText: name });
    this.linkInDropdown = (menu: string, name: string) =>
      this.menuDropdown(menu).locator('.pg-dd-panel').getByRole('link', { name, exact: true });
    this.linkFooter = (name: string) => this.footer.getByRole('link', { name, exact: true });
  }
}
