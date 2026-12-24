export const COMPONENTS = {
  path: 25,
  name: 'Components',
  firstPage: 'Showing 1 to 10 of 75 (8 Pages)',
  secondPage: 'Showing 11 to 20 of 75 (8 Pages)',
  lastPage: 'Showing 71 to 75 of 75 (8 Pages)',
  with25PerPage: 'Showing 1 to 25 of 75 (3 Pages)',
  pageSize: 10,
  lastPageSize: 5,
};

export const MONITORS = { link: 'Monitors (75)', name: 'Monitors', total: /of 75 \(/ };

export const UNKNOWN_CATEGORY_PATH = 99999;
export const PAGE_OUT_OF_RANGE = '&page=9999';
export const INVALID_PAGING_QUERIES = ['&page=-1', '&page=abc', '&limit=-5', '&limit=abc'];

export const ITEMS_PER_PAGE = '25';

export const SORT = {
  nameAsc: 'Name (A - Z)',
  nameDesc: 'Name (Z - A)',
  priceAsc: 'Price (Low > High)',
  priceDesc: 'Price (High > Low)',
};
