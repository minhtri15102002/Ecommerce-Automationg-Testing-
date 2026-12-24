import { Product } from '@models/product';

export const PRODUCTS = {
  htcTouchHd: { id: 28, name: 'HTC Touch HD' },
  /** Has a required "Size" option. */
  canonEos5d: { id: 30, name: 'Canon EOS 5D' },
  nikonD300: { id: 31, name: 'Nikon D300' },
  ipodTouch: { id: 32, name: 'iPod Touch' },
  ipodNano: { id: 36, name: 'iPod Nano' },
  iPhone: { id: 40, name: 'iPhone' },
  iMac: { id: 41, name: 'iMac' },
  /** Out of stock. */
  macBookAir: { id: 44, name: 'MacBook Air' },
} satisfies Record<string, Product>;

export const HTC_DETAILS = {
  brand: 'Brand: HTC',
  code: 'Product Code: Product 1',
  availability: 'Availability: In Stock',
  price: '$146.00',
  exTax: 'Ex Tax: $120.00',
};

export const UNKNOWN_PRODUCT_ID = 99999;
export const NON_NUMERIC_PRODUCT_ID = 'abc';
export const QUANTITY_OVER_STOCK = '99999999';

export const INVALID_QUANTITIES = [
  { id: 'PD-07', csvId: '@TC_PDP_007', title: 'zero', quantity: '0' },
  { id: 'PD-08', csvId: '@TC_PDP_008', title: 'negative', quantity: '-1' },
  { id: 'PD-09', csvId: '@TC_PDP_009', title: 'non-numeric', quantity: 'abc' },
  { id: 'PD-10', csvId: '@TC_PDP_010', title: 'empty', quantity: '' },
  { id: 'PD-11', csvId: '@TC_PDP_011', title: 'decimal', quantity: '1.5' },
];

export const COMPARE_ATTRIBUTES = ['Price', 'Model', 'Brand', 'Availability'];
