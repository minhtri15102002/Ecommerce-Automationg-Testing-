import { Page } from '@playwright/test';
import { HomeLocators } from '@locators/home-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';
import { HOME_SECTIONS } from '@data/navigation.data';
import { Product } from '@models/product';
import { Routes } from '@utilities/constants';
import { Assertions } from '@utilities/assertions';

export class HomePage extends HomeLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open Home page')
  async open(): Promise<void> {
    await this.commonPage.goto(Routes.HOME);
  }

  @step('Open Home page and verify HTTP status 200')
  async openAndVerifyStatus(): Promise<void> {
    const response = await this.commonPage.goto(Routes.HOME);
    Assertions.assertEqual(response?.status(), 200, 'Home page HTTP status');
  }

  @step('Click carousel dot')
  async clickSlideDot(index: number): Promise<void> {
    await this.commonPage.click(this.slideDots.nth(index));
  }

  @step('Move the mouse away from the carousel')
  async leaveCarousel(): Promise<void> {
    await this.commonPage.hover(this.linkLogo);
  }

  @step('Open trending category')
  async openTrendingCategory(name: string): Promise<void> {
    await this.commonPage.click(this.linkTrendingCategory(name));
  }

  @step('Click Add to Cart in Deals of the Day')
  async addDealToCart(product: Product): Promise<void> {
    await this.commonPage.click(this.cardDeal(product.name).locator('.pg-btn-primary'));
  }

  @step('Read price in Deals of the Day')
  async getDealPrice(product: Product): Promise<string> {
    const price = this.cardDeal(product.name).locator('.pg-price-new');
    // innerText is empty while the section has not been rendered yet.
    return (await this.commonPage.textContent(price)) ?? '';
  }

  @step('Open brand from Shop by Brand')
  async openBrand(name: string): Promise<void> {
    await this.commonPage.click(this.linkBrand(name));
  }

  /** Returns whether the email was actually sent to the server. */
  @step('Subscribe to the newsletter')
  async subscribeNewsletter(email: string): Promise<boolean> {
    await this.commonPage.fill(this.inputNewsletter, email);
    return this.commonPage.sendsRequest(
      () => this.commonPage.click(this.btnSubscribe),
      (request) => request.method() === 'POST',
    );
  }

  @step('Verify Home page is displayed')
  async verifyHomePageDisplayed(expectedTitle: string = Messages.HOME_TITLE): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, expectedTitle);
    await this.assertHelper.assertElementVisible(this.sliderHero, 'Home hero slider');
  }

  @step('Verify Home page sections and footer are displayed')
  async verifySectionsDisplayed(sections: string[] = HOME_SECTIONS): Promise<void> {
    for (const section of sections) {
      await this.assertHelper.assertElementVisible(this.headingSection(section), section);
    }
    await this.assertHelper.assertElementVisible(this.footer, 'Footer');
  }

  @step('Verify active carousel slide')
  async verifyActiveSlide(index: number): Promise<void> {
    await this.assertHelper.assertElementHasAttribute(
      this.slides.nth(index),
      'class',
      /\bactive\b/,
      `Slide ${index + 1}`,
    );
  }

  @step('Verify countdown is decreasing')
  async verifyCountdownDecreasing(): Promise<void> {
    const before = await this.readCountdown();
    await this.assertHelper.assertElementNotHasText(
      this.countdownSeconds,
      `${before[3]}`.padStart(2, '0'),
      'Countdown seconds',
    );
    const after = await this.readCountdown();
    const toSeconds = ([days, hours, minutes, seconds]: number[]): number =>
      ((days * 24 + hours) * 60 + minutes) * 60 + seconds;
    Assertions.assertToBeGreaterThan(toSeconds(before), toSeconds(after), 'Countdown decreases');
    Assertions.assertToBeGreaterThan(toSeconds(after), -1, 'Countdown is not negative');
  }

  @step('Verify brand logos are loaded')
  async verifyBrandLogosLoaded(brands: string[]): Promise<void> {
    await this.assertHelper.assertElementCount(this.brandLogos, brands.length, 'Brand logos');
    const broken: string[] = [];
    for (const brand of brands) {
      const logo = this.linkBrand(brand).locator('img');
      await this.commonPage.scrollTo(this.linkBrand(brand));
      if (!(await this.commonPage.isImageLoaded(logo))) {
        broken.push(brand);
      }
    }
    Assertions.assertDeepEqual(broken, [], 'Brands with a broken logo');
  }

  @step('Verify there is no horizontal scroll')
  async verifyNoHorizontalScroll(): Promise<void> {
    Assertions.assertToBeFalsy(await this.commonPage.hasHorizontalScroll(), 'Horizontal scroll');
  }

  @step('Verify newsletter email was sent to the server')
  async verifyNewsletterSent(isSent: boolean): Promise<void> {
    Assertions.assertToBeTruthy(isSent, 'Newsletter request was sent');
  }

  @step('Verify newsletter email is rejected by the browser')
  async verifyNewsletterEmailInvalid(): Promise<void> {
    await this.assertHelper.assertElementVisible(this.inputNewsletterInvalid, 'Invalid email');
    await this.assertHelper.assertElementHasText(this.btnSubscribe, 'Subscribe');
  }

  private async readCountdown(): Promise<number[]> {
    return (await this.commonPage.allTextContents(this.countdownParts)).map(Number);
  }
}
