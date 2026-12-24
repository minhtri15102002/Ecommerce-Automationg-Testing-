import { Page } from '@playwright/test';
import { WishListLocators } from '@locators/wish-list-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';
import { Messages } from '@data/messages.data';
import { Product } from '@models/product';

export class WishListPage extends WishListLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('Remove product from wish list')
  async remove(product: Product): Promise<void> {
    await this.commonPage.click(this.btnRemove(product.name));
  }

  @step('Verify product is in wish list')
  async verifyProductListed(product: Product): Promise<void> {
    await this.assertHelper.assertElementVisible(this.rowProduct(product.name), product.name);
  }

  @step('Verify wish list is empty')
  async verifyEmpty(): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.list,
      Messages.WISHLIST_EMPTY,
      'Wish list',
    );
  }
}
