import { Page } from '@playwright/test';
import { ProductLocators } from '@locators/product-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';
import { Product } from '@models/product';
import { Review } from '@models/review';
import { Routes } from '@utilities/constants';
import { Assertions } from '@utilities/assertions';

export class ProductPage extends ProductLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open product page')
  async open(product: Product): Promise<void> {
    await this.openById(product.id);
  }

  @step('Open product page by ID')
  async openById(id: number | string): Promise<void> {
    await this.commonPage.goto(Routes.product(id));
  }

  @step('Click Add to Cart')
  async clickAddToCart(): Promise<void> {
    await this.commonPage.click(this.btnAddToCart);
  }

  @step('Add product to cart with quantity')
  async submitQuantity(quantity: string): Promise<void> {
    await this.commonPage.fill(this.inputQuantity, quantity);
    await this.clickAddToCart();
  }

  @step('Add product to cart')
  async addToCart(product: Product, quantity = 1): Promise<void> {
    await this.open(product);
    await this.submitQuantity(`${quantity}`);
    await this.verifyAddedToCart(product);
  }

  @step('Add product to wish list')
  async addToWishList(): Promise<void> {
    await this.commonPage.click(this.btnAddToWishList);
  }

  // The header link drops the login session, so go through the confirmation toast.
  @step('Open wish list from the confirmation toast')
  async openWishListFromToast(): Promise<void> {
    await this.commonPage.click(this.linkToastWishList);
  }

  @step('Add product to comparison')
  async addToCompare(product: Product, expectedTotal: number): Promise<void> {
    await this.open(product);
    await this.commonPage.click(this.btnCompare);
    await this.assertHelper.assertElementContainsText(
      this.toast,
      `Product Compare (${expectedTotal})`,
      'Compare toast',
    );
  }

  @step('Open main image')
  async openMainImage(): Promise<void> {
    await this.commonPage.click(this.linkMainImage);
  }

  @step('Show next image')
  async showNextImage(): Promise<void> {
    await this.commonPage.click(this.btnNextImage);
  }

  @step('Close image viewer')
  async closeImage(): Promise<void> {
    await this.commonPage.click(this.btnCloseImage);
  }

  @step('Open Reviews tab')
  async openReviews(): Promise<void> {
    await this.commonPage.click(this.tabReviews);
  }

  @step('Submit review')
  async submitReview(review: Review): Promise<void> {
    await this.commonPage.fill(this.inputReviewAuthor, review.author);
    await this.commonPage.fill(this.inputReviewText, review.text);
    if (review.rating) {
      await this.commonPage.check(this.radioRating(review.rating));
    }
    await this.commonPage.click(this.btnSubmitReview);
  }

  @step('Verify product details')
  async verifyDetails(expectedTexts: string[]): Promise<void> {
    for (const text of expectedTexts) {
      await this.assertHelper.assertElementContainsText(this.details, text, 'Product details');
    }
  }

  @step('Verify product price')
  async verifyPrice(expectedPrice: string): Promise<void> {
    await this.assertHelper.assertElementHasText(this.textPrice, expectedPrice, 'Product price');
  }

  @step('Verify product was added to cart')
  async verifyAddedToCart(product: Product): Promise<void> {
    await this.commonPage.verifySuccessAlert(Messages.addedToCart(product.name));
  }

  @step('Verify quantity is rejected')
  async verifyQuantityRejected(): Promise<void> {
    await this.assertHelper.assertElementVisible(this.msgQuantityError, 'Quantity error');
  }

  @step('Verify there is a size to choose')
  async verifySizeAvailable(): Promise<void> {
    await this.commonPage.waitForVisible(this.selectSize);
    const sizes = await this.commonPage.count(this.optionsSize);
    Assertions.assertToBeGreaterThan(sizes, 0, 'Number of sizes');
  }

  @step('Verify size is required')
  async verifySizeRequired(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgSizeError, Messages.SIZE_REQUIRED);
  }

  @step('Verify login is required to save to wish list')
  async verifyWishListRequiresLogin(product: Product): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.alerts,
      Messages.loginToSaveWishlist(product.name),
      'Wish list alert',
    );
  }

  @step('Verify user is told about the comparison limit')
  async verifyCompareLimitMessage(): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.toast,
      Messages.COMPARE_LIMIT,
      'Compare toast',
    );
  }

  @step('Verify image shown in the viewer')
  async verifyImagePosition(position: number): Promise<void> {
    const total = (await this.commonPage.count(this.imageThumbnails)) + 1;
    await this.assertHelper.assertElementHasText(
      this.textImageCounter,
      `${position} of ${total}`,
      'Image counter',
    );
  }

  @step('Verify image viewer is closed')
  async verifyImageViewerClosed(): Promise<void> {
    await this.assertHelper.assertElementHidden(this.imageViewer, 'Image viewer');
  }

  @step('Verify review was submitted')
  async verifyReviewSubmitted(): Promise<void> {
    await this.commonPage.verifySuccessAlert(Messages.REVIEW_SUBMITTED);
  }

  @step('Verify review author error')
  async verifyReviewAuthorError(): Promise<void> {
    await this.assertHelper.assertElementHasText(
      this.msgReviewAuthorError,
      Messages.REVIEW_AUTHOR_INVALID,
    );
  }

  @step('Verify review text error')
  async verifyReviewTextError(): Promise<void> {
    await this.assertHelper.assertElementHasText(
      this.msgReviewTextError,
      Messages.REVIEW_TEXT_INVALID,
    );
  }

  @step('Verify review rating error')
  async verifyReviewRatingError(): Promise<void> {
    await this.assertHelper.assertElementHasText(
      this.msgReviewRatingError,
      Messages.REVIEW_RATING_REQUIRED,
    );
  }
}
