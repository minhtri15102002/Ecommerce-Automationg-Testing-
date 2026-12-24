import { Page } from '@playwright/test';
import { CompareLocators } from '@locators/compare-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';
import { Product } from '@models/product';
import { Routes } from '@utilities/constants';

export class ComparePage extends CompareLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Open Product Comparison')
  async open(): Promise<void> {
    await this.commonPage.goto(Routes.COMPARE);
  }

  @step('Verify products are compared')
  async verifyProducts(products: Product[]): Promise<void> {
    for (const product of products) {
      await this.assertHelper.assertElementVisible(this.linkProduct(product.name), product.name);
    }
  }

  @step('Verify product is not compared')
  async verifyProductNotCompared(product: Product): Promise<void> {
    await this.assertHelper.assertElementHidden(this.linkProduct(product.name), product.name);
  }

  @step('Verify comparison attributes')
  async verifyAttributes(names: string[]): Promise<void> {
    for (const name of names) {
      await this.assertHelper.assertElementVisible(this.rowAttribute(name), name);
    }
  }

  @step('Verify comparison is empty')
  async verifyEmpty(): Promise<void> {
    await this.assertHelper.assertElementContainsText(this.content, Messages.COMPARE_EMPTY);
  }
}
