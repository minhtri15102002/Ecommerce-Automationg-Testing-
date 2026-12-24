import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class ProductLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  details!: Locator;
  textPrice!: Locator;
  inputQuantity!: Locator;
  btnAddToCart!: Locator;
  msgQuantityError!: Locator;
  selectSize!: Locator;
  optionsSize!: Locator;
  msgSizeError!: Locator;
  btnAddToWishList!: Locator;
  btnCompare!: Locator;
  linkToastWishList!: Locator;
  linkMainImage!: Locator;
  imageThumbnails!: Locator;
  imageViewer!: Locator;
  textImageCounter!: Locator;
  btnNextImage!: Locator;
  btnCloseImage!: Locator;
  tabReviews!: Locator;
  inputReviewAuthor!: Locator;
  inputReviewText!: Locator;
  btnSubmitReview!: Locator;
  msgReviewAuthorError!: Locator;
  msgReviewTextError!: Locator;
  msgReviewRatingError!: Locator;

  radioRating!: (rating: number) => Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.details = this.page.locator('#product-info');
    this.textPrice = this.details.locator('h2 .price-new');
    this.inputQuantity = this.page.locator('#input-quantity');
    this.btnAddToCart = this.page.locator('#button-cart');
    // The site may report a bad quantity next to the field or as an alert.
    this.msgQuantityError = this.page
      .locator('#error-quantity, #alert .alert-danger')
      .filter({ hasText: /\S/ })
      .first();
    this.selectSize = this.page.locator('#product select');
    this.optionsSize = this.selectSize.locator('option:not([value=""])');
    this.msgSizeError = this.page.locator('[id^="error-option-"]');
    // Bootstrap moves `title` to another attribute, so match the form action instead.
    this.btnAddToWishList = this.details.locator('button[formaction*="wishlist.add"]').first();
    this.btnCompare = this.details.locator('button[formaction*="compare.add"]').first();
    this.linkToastWishList = this.toast.getByRole('link', {
      name: labels.wishList,
      exact: true,
    });
    this.linkMainImage = this.page.locator('.magnific-popup > a').first();
    this.imageThumbnails = this.page.locator('.magnific-popup > div a');
    this.imageViewer = this.page.locator('.mfp-content');
    this.textImageCounter = this.page.locator('.mfp-counter');
    this.btnNextImage = this.page.locator('.mfp-arrow-right');
    this.btnCloseImage = this.page.locator('.mfp-close');
    this.tabReviews = this.details.getByRole('tab', { name: labels.reviews });
    const formReview = this.page.locator('#form-review');
    this.inputReviewAuthor = formReview.getByLabel(labels.yourName);
    this.inputReviewText = formReview.getByLabel(labels.yourReview);
    this.btnSubmitReview = formReview.getByRole('button', { name: labels.continue });
    this.msgReviewAuthorError = this.page.locator('#error-author');
    this.msgReviewTextError = this.page.locator('#error-text');
    this.msgReviewRatingError = this.page.locator('#error-rating');

    this.radioRating = (rating: number) =>
      formReview.locator(`input[name="rating"][value="${rating}"]`);
  }
}
