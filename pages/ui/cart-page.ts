import { Page } from '@playwright/test';
import { CartLocators } from '@locators/cart-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';
import { Address } from '@models/address';
import { Product } from '@models/product';
import { Routes } from '@utilities/constants';
import { Assertions } from '@utilities/assertions';
import { Currency } from '@utilities/currency';

export class CartPage extends CartLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open Shopping Cart')
  async open(): Promise<void> {
    await this.commonPage.goto(Routes.CART);
  }

  @step('Update quantity in cart')
  async updateQuantity(product: Product, quantity: number): Promise<void> {
    await this.commonPage.fill(this.inputQuantity(product.name), `${quantity}`);
    await this.commonPage.click(this.btnUpdate(product.name));
  }

  @step('Remove product from cart')
  async remove(product: Product): Promise<void> {
    await this.commonPage.click(this.btnRemove(product.name));
  }

  @step('Apply coupon')
  async applyCoupon(code: string): Promise<void> {
    await this.commonPage.click(this.btnUseCoupon);
    await this.commonPage.fill(this.inputCoupon, code);
    await this.commonPage.click(this.btnApplyCoupon);
  }

  @step('Read cart total')
  async getGrandTotal(): Promise<string> {
    return this.commonPage.innerText(this.textGrandTotal);
  }

  @step('Open Estimate Shipping & Taxes')
  async openEstimateShipping(): Promise<void> {
    await this.commonPage.click(this.btnEstimateShipping);
  }

  @step('Choose shipping destination')
  async chooseDestination(address: Pick<Address, 'country' | 'region'>): Promise<void> {
    await this.commonPage.selectOption(this.selectCountry, address.country);
    await this.commonPage.selectOption(this.selectRegion, address.region);
  }

  @step('Clear shipping country')
  async clearCountry(): Promise<void> {
    await this.commonPage.selectOption(this.selectCountry, '');
    // Changing the country reloads the regions; quotes sent before that are incomplete.
    await this.assertHelper.assertElementEnabled(this.selectRegion, 'Region');
  }

  @step('Fill shipping post code')
  async fillPostcode(postcode: string): Promise<void> {
    await this.commonPage.fill(this.inputPostcode, postcode);
  }

  @step('Get shipping quotes')
  async getQuotes(): Promise<void> {
    await this.commonPage.click(this.btnGetQuotes);
  }

  @step('Verify cart is empty')
  async verifyEmpty(): Promise<void> {
    await this.assertHelper.assertElementContainsText(this.cart, Messages.CART_EMPTY, 'Cart');
    await this.assertHelper.assertElementVisible(this.btnContentContinue, 'Continue button');
  }

  @step('Verify product quantity in cart')
  async verifyQuantity(product: Product, expectedQuantity: number): Promise<void> {
    await this.assertHelper.assertElementHasValue(
      this.inputQuantity(product.name),
      `${expectedQuantity}`,
      `Quantity of ${product.name}`,
    );
  }

  @step('Verify number of cart lines')
  async verifyLineCount(expectedCount: number): Promise<void> {
    await this.assertHelper.assertElementCount(this.rows, expectedCount, 'Cart lines');
  }

  @step('Verify line total equals unit price x quantity')
  async verifyLineTotal(product: Product): Promise<void> {
    const unitPrice = await this.commonPage.innerText(this.textUnitPrice(product.name));
    const total = await this.commonPage.innerText(this.textLineTotal(product.name));
    const quantity = Number(await this.commonPage.inputValue(this.inputQuantity(product.name)));
    Assertions.assertAlmostEqual(
      Currency.parse(total),
      Currency.parse(unitPrice) * quantity,
      0.01,
      `Line total ${total} for ${quantity} x ${unitPrice}`,
    );
  }

  @step('Verify line totals add up to the cart total')
  async verifyLineTotalsMatchGrandTotal(): Promise<void> {
    const grandTotal = await this.getGrandTotal();
    const lines = await this.commonPage.allTextContents(this.lineTotals);
    const sum = lines.reduce((total, line) => total + Currency.parse(line), 0);
    Assertions.assertAlmostEqual(
      sum,
      Currency.parse(grandTotal),
      0.01,
      `Lines ${lines.join(' + ')} and total ${grandTotal}`,
    );
  }

  @step('Verify cart total')
  async verifyGrandTotal(expectedTotal: string): Promise<void> {
    await this.assertHelper.assertElementHasText(this.textGrandTotal, expectedTotal, 'Cart total');
  }

  @step('Verify cart was updated')
  async verifyUpdated(): Promise<void> {
    await this.commonPage.verifySuccessAlert(Messages.CART_UPDATED);
  }

  @step('Verify quantity is rejected')
  async verifyQuantityRejected(): Promise<void> {
    await this.assertHelper.assertElementVisible(this.msgAlertDanger, 'Quantity error');
  }

  @step('Verify out of stock warning')
  async verifyOutOfStockWarning(): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.msgOutOfStock,
      Messages.CART_OUT_OF_STOCK,
      'Stock warning',
    );
  }

  @step('Verify user is on the cart page')
  async verifyCartPageDisplayed(): Promise<void> {
    await this.assertHelper.assertPageHasURL(this.page, /route=checkout\/cart/);
  }

  @step('Verify shipping rate')
  async verifyShippingRate(expectedRate: string): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.modalShipping,
      expectedRate,
      'Shipping methods',
    );
  }

  @step('Verify country is required')
  async verifyCountryRequired(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgCountryError, Messages.COUNTRY_REQUIRED);
  }

  @step('Verify post code is required')
  async verifyPostcodeRequired(): Promise<void> {
    await this.assertHelper.assertElementHasText(this.msgPostcodeError, Messages.POSTCODE_INVALID);
  }
}
