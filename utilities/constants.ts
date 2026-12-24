export type Language = 'en';

export class Constants {
  static readonly BASE_URL = process.env.BASE_URL ?? 'https://ecommerce-playground.lambdatest.io/';
  static readonly LANGUAGE: Language = 'en';
  static readonly MOBILE_VIEWPORT = { width: 375, height: 812 };
  /** How long to watch for a request that is expected to be sent right after an action. */
  static readonly REQUEST_TIMEOUT = 5_000;
}

export class Routes {
  static readonly HOME = 'index.php?route=common/home';
  static readonly LOGIN = 'index.php?route=account/login';
  static readonly REGISTER = 'index.php?route=account/register';
  static readonly ACCOUNT = 'index.php?route=account/account';
  static readonly FORGOTTEN_PASSWORD = 'index.php?route=account/forgotten';
  static readonly WISHLIST = 'index.php?route=account/wishlist';
  static readonly ORDERS = 'index.php?route=account/order';
  static readonly RETURNS = 'index.php?route=account/returns';
  static readonly NEWSLETTER = 'index.php?route=account/newsletter';
  static readonly SEARCH = 'index.php?route=product/search';
  static readonly COMPARE = 'index.php?route=product/compare';
  static readonly CART = 'index.php?route=checkout/cart';
  static readonly CHECKOUT = 'index.php?route=checkout/checkout';
  /** Background requests sent by the checkout page. */
  static readonly CHECKOUT_SUMMARY_API = 'route=checkout/confirm.confirm';
  static readonly CHECKOUT_COMMENT_API = 'route=checkout/payment_method.comment';
  static readonly CONTACT = 'index.php?route=information/contact';
  static readonly NOT_FOUND = 'index.php?route=error/nope';

  static product(id: number | string): string {
    return `index.php?route=product/product&product_id=${id}`;
  }

  static category(path: number | string, query = ''): string {
    return `index.php?route=product/category&path=${path}${query}`;
  }

  static orderInfo(orderId: string, customerToken: string): string {
    return `index.php?route=account/order.info&customer_token=${customerToken}&order_id=${orderId}`;
  }
}
