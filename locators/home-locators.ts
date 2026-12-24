import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';

export class HomeLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  sliderHero!: Locator;
  slides!: Locator;
  slideDots!: Locator;
  countdownParts!: Locator;
  countdownSeconds!: Locator;
  brandLogos!: Locator;
  inputNewsletter!: Locator;
  inputNewsletterInvalid!: Locator;
  btnSubscribe!: Locator;

  headingSection!: (name: string) => Locator;
  linkTrendingCategory!: (name: string) => Locator;
  cardDeal!: (productName: string) => Locator;
  linkBrand!: (name: string) => Locator;

  locatorInitialization(): void {
    super.locatorInitialization();

    this.sliderHero = this.page.locator('#pgHero');
    this.slides = this.sliderHero.locator('.carousel-item');
    this.slideDots = this.sliderHero.locator('.carousel-indicators button');
    this.countdownParts = this.page.locator('#pgCountdown [data-d]');
    this.countdownSeconds = this.page.locator('#pgCountdown [data-d="s"]');
    this.brandLogos = this.page.locator('.pg-brand-card img');
    const formNewsletter = this.page.locator('.pg-newsletter-form');
    this.inputNewsletter = formNewsletter.locator('input[type="email"]');
    this.inputNewsletterInvalid = formNewsletter.locator('input[type="email"]:invalid');
    // Matched by type because the page renames the button after a click.
    this.btnSubscribe = formNewsletter.locator('button[type="submit"]');

    this.headingSection = (name: string) =>
      this.page.getByRole('heading', { level: 2, name, exact: true });
    this.linkTrendingCategory = (name: string) =>
      this.page.locator('.pg-cat-card').filter({ hasText: name });
    this.cardDeal = (productName: string) =>
      this.page.locator('.pg-deal-card').filter({ hasText: productName });
    this.linkBrand = (name: string) =>
      this.page.locator('.pg-brand-card').filter({ has: this.page.getByAltText(name) });
  }
}
