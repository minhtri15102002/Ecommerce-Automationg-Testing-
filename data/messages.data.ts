export class Messages {
  static readonly HOME_TITLE = 'Your Store';
  static readonly NOT_FOUND = 'The page you requested cannot be found!';

  static readonly LOGIN_TITLE = 'Account Login';
  static readonly LOGIN_FAILED = 'Warning: No match for E-Mail Address and/or Password.';
  static readonly LOGIN_LOCKED = 'Your account has exceeded allowed number of login attempts.';
  static readonly LOGOUT_TITLE = 'Account Logout';
  static readonly FORGOTTEN_PASSWORD_TITLE = 'Forgot Your Password?';
  static readonly RESET_EMAIL_SENT = /e-?mail.*(confirmation|reset).*link.*sent|link.*sent/i;

  static readonly REGISTER_TITLE = 'Register Account';
  static readonly REGISTER_SUCCESS_TITLE = 'Your Account Has Been Created!';
  static readonly PRIVACY_REQUIRED = 'Warning: You must agree to the Privacy Policy!';
  static readonly EMAIL_REGISTERED = 'Warning: E-Mail Address is already registered!';
  static readonly FIRST_NAME_INVALID = 'First Name must be between 1 and 32 characters!';
  static readonly LAST_NAME_INVALID = 'Last Name must be between 1 and 32 characters!';
  static readonly EMAIL_INVALID = /E-Mail Address does not appear to be valid!/i;
  static readonly PASSWORD_INVALID = 'Password must be between 6 and 40 characters!';

  static readonly ACCOUNT_TITLE = 'My Account';
  static readonly ACCOUNT_UPDATED = 'Success: Your account has been successfully updated.';
  static readonly PASSWORD_UPDATED = 'Success: Your password has been successfully updated.';
  static readonly PASSWORD_MISMATCH = 'Password confirmation does not match password!';
  static readonly ADDRESS_INVALID = /Address( 1)? must be between 3 and 128 characters!/;
  static readonly CITY_INVALID = 'City must be between 2 and 128 characters!';
  static readonly POSTCODE_INVALID = 'Postcode must be between 2 and 10 characters!';

  static readonly SEARCH_NO_RESULT = 'There is no product that matches the search criteria.';
  static readonly CATEGORY_NO_PRODUCT = /There are no products/i;

  static readonly SIZE_REQUIRED = 'Size required!';
  static readonly REVIEW_SUBMITTED = /Thank you for your review/i;
  static readonly REVIEW_AUTHOR_INVALID = 'Review Name must be between 3 and 25 characters!';
  static readonly REVIEW_TEXT_INVALID = 'Review Text must be between 25 and 1000 characters!';
  static readonly REVIEW_RATING_REQUIRED = 'Please select a review rating!';

  static readonly CART_EMPTY = 'Your shopping cart is empty!';
  static readonly CART_UPDATED = 'Success: You have modified your shopping cart!';
  static readonly CART_OUT_OF_STOCK =
    'Products marked with *** are not available in the desired quantity or not in stock!';
  static readonly COUPON_INVALID =
    'Warning: Coupon is either invalid, expired or reached its usage limit!';
  static readonly COUPON_APPLIED = /Success/i;
  static readonly COUNTRY_REQUIRED = 'Please select a country!';

  static readonly WISHLIST_EMPTY = 'Your wish list is empty.';
  static readonly COMPARE_EMPTY = 'You have not chosen any products to compare.';
  static readonly COMPARE_LIMIT = /limit|maximum|removed|up to 4/i;

  static readonly ORDER_PLACED = 'Your order has been placed!';

  static readonly NAME_INVALID = 'Name must be between 3 and 32 characters!';
  static readonly ENQUIRY_INVALID = 'Enquiry must be between 10 and 3000 characters!';
  static readonly ENQUIRY_SENT = /enquiry has been successfully sent/i;

  static addedToCart(productName: string): string {
    return `Success: You have added ${productName} to your shopping cart!`;
  }

  static loginToSaveWishlist(productName: string): string {
    return `You must login or create an account to save ${productName} to your wish list!`;
  }

  static searchTitle(keyword: string): string {
    return `Search - ${keyword}`;
  }
}
