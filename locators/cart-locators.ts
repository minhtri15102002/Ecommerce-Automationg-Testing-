import { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { TRANSLATIONS } from '@translations/translations';
import { Constants } from '@utilities/constants';

export class CartLocators extends CommonLocators {
  constructor(page: Page) {
    super(page);
    this.locatorInitialization();
  }

  cart!: Locator;
  rows!: Locator;
  lineTotals!: Locator;
  textGrandTotal!: Locator;
  msgOutOfStock!: Locator;
  btnEstimateShipping!: Locator;
  selectCountry!: Locator;
  selectRegion!: Locator;
  inputPostcode!: Locator;
  btnGetQuotes!: Locator;
  msgCountryError!: Locator;
  msgPostcodeError!: Locator;
  modalShipping!: Locator;
  btnUseCoupon!: Locator;
  inputCoupon!: Locator;
  btnApplyCoupon!: Locator;

  rowProduct!: (productName: string) => Locator;
  inputQuantity!: (productName: string) => Locator;
  btnUpdate!: (productName: string) => Locator;
  btnRemove!: (productName: string) => Locator;
  textUnitPrice!: (productName: string) => Locator;
  textLineTotal!: (productName: string) => Locator;

  locatorInitialization(): void {
    super.locatorInitialization();
    const labels = TRANSLATIONS.labels[Constants.LANGUAGE];

    this.cart = this.page.locator('#shopping-cart');
    this.rows = this.cart.locator('#output-cart tbody tr');
    this.lineTotals = this.rows.locator('td:last-child');
    this.textGrandTotal = this.cart.locator('#checkout-total tr:last-child td:last-child');
    this.msgOutOfStock = this.page.locator('.alert').filter({ hasText: '***' }).first();
    this.btnEstimateShipping = this.cart.getByRole('button', { name: labels.estimateShipping });
    const formQuote = this.page.locator('#form-quote');
    this.selectCountry = formQuote.getByLabel(labels.country);
    this.selectRegion = formQuote.getByLabel(labels.region);
    this.inputPostcode = formQuote.getByLabel(labels.postcode);
    this.btnGetQuotes = formQuote.getByRole('button', { name: labels.getQuotes });
    this.msgCountryError = this.page.locator('#error-country');
    this.msgPostcodeError = this.page.locator('#error-postcode');
    this.modalShipping = this.page.locator('#modal-shipping');
    this.btnUseCoupon = this.cart.getByRole('button', { name: labels.useCoupon });
    this.inputCoupon = this.cart.getByLabel(labels.couponInput);
    this.btnApplyCoupon = this.cart.getByRole('button', { name: labels.applyCoupon });

    this.rowProduct = (productName: string) =>
      this.rows.filter({ has: this.page.getByRole('link', { name: productName, exact: true }) });
    this.inputQuantity = (productName: string) =>
      this.rowProduct(productName).locator('input[name="quantity"]');
    this.btnUpdate = (productName: string) =>
      this.rowProduct(productName).getByRole('button', { name: labels.update });
    // An <a> element, possibly given role="button" by scripts, so match the label attribute.
    this.btnRemove = (productName: string) =>
      this.rowProduct(productName).locator(`[aria-label="${labels.remove}"]`);
    this.textUnitPrice = (productName: string) =>
      this.rowProduct(productName).locator('td:nth-last-child(2)');
    this.textLineTotal = (productName: string) =>
      this.rowProduct(productName).locator('td:last-child');
  }
}
