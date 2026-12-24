import { NavigationItem } from '@models/navigation-item';

export const TRENDING_CATEGORIES: NavigationItem[] = [
  { link: 'Desktops', expected: 'Desktops' },
  { link: 'Laptops', expected: 'Laptops' },
  { link: 'Components', expected: 'Components' },
  { link: 'Tablets', expected: 'Tablets' },
  { link: 'Software', expected: 'Software' },
  { link: 'Phones', expected: 'Phones & PDAs' },
  { link: 'Cameras', expected: 'Cameras' },
  { link: 'MP3 Players', expected: 'MP3 Players' },
];

export const MEGA_MENU = 'Mega Menu';
export const MEGA_MENU_ITEMS: NavigationItem[] = [
  { link: 'Desktops', expected: 'Desktops' },
  { link: 'Laptops', expected: 'Laptops' },
  { link: 'Components', expected: 'Components' },
  { link: 'Tablets', expected: 'Tablets' },
  { link: 'Phones & PDAs', expected: 'Phones & PDAs' },
  { link: 'Cameras', expected: 'Cameras' },
  { link: 'MP3 Players', expected: 'MP3 Players' },
  { link: 'Software', expected: 'Software' },
];

export const ADDONS_MENU = 'AddOns';
export const ADDONS_MENU_ITEMS: NavigationItem[] = [
  { link: 'All Brands', expected: 'Find Your Favorite Brand' },
  { link: 'Deals & Specials', expected: 'Special Offers' },
  { link: 'Compare Products', expected: 'Product Comparison' },
];

export const BLOG_LINK = 'Blog';
export const SPECIAL_LINK = 'Special';
export const GIFT_CERTIFICATES_LINK = 'Gift Certificates';

export const FOOTER_LINKS: NavigationItem[] = [
  { link: 'About Us', expected: 'About Us' },
  { link: 'Delivery Information', expected: 'Delivery Information' },
  { link: 'Privacy Policy', expected: 'Privacy Policy' },
  { link: 'Terms & Conditions', expected: 'Terms & Conditions' },
  { link: 'Site Map', expected: 'Site Map' },
  { link: 'Contact Us', expected: 'Contact Us' },
];

export const HOME_SECTIONS = [
  'Top Trending Categories',
  'Deals of the Day',
  'Top Products',
  'On Sale',
];

export const BRAND = 'Apple';
export const BLOG_TITLE = /blog/i;
export const GIFT_CERTIFICATES_TITLE = /gift certificate/i;
export const BRANDS = ['Apple', 'HTC', 'Canon', 'Sony', 'HP', 'Nikon'];
