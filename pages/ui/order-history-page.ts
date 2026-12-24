import { Page } from '@playwright/test';
import { OrderHistoryLocators } from '@locators/order-history-locators';
import { AssertHelper } from '@pages/assert-helper-page';
import { CommonPage } from '@pages/common-page';
import { step } from '@utilities/logging';

import { Routes } from '@utilities/constants';
import { Assertions } from '@utilities/assertions';

export class OrderHistoryPage extends OrderHistoryLocators {
  commonPage: CommonPage;
  assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper();
  }

  @step('View latest order')
  async viewLatestOrder(): Promise<void> {
    await this.commonPage.click(this.linkViewOrder);
    await this.assertHelper.assertPageHasURL(this.page, /order_id=\d+/);
  }

  /** Must be called on an order details page. */
  getOrderId(): string {
    return this.getUrlParameter('order_id');
  }

  @step('Open an order by changing its ID in the URL')
  async openOrderById(orderId: string): Promise<void> {
    await this.commonPage.goto(Routes.orderInfo(orderId, this.getUrlParameter('customer_token')));
  }

  @step('Verify number of orders')
  async verifyOrderCount(expectedCount: number): Promise<void> {
    await this.assertHelper.assertElementCount(this.linksViewOrder, expectedCount, 'Orders');
  }

  @step('Verify order is displayed')
  async verifyOrderDisplayed(orderId: string): Promise<void> {
    await this.assertHelper.assertPageHasTitle(this.page, new RegExp(`#${orderId}`));
  }

  @step('Verify order comment')
  async verifyComment(expectedComment: string): Promise<void> {
    await this.assertHelper.assertElementContainsText(
      this.content,
      expectedComment,
      'Order details',
    );
  }

  private getUrlParameter(name: string): string {
    const value = new URL(this.commonPage.currentUrl()).searchParams.get(name);
    Assertions.assertToBeTruthy(value, `URL parameter ${name}`);
    return value ?? '';
  }
}
