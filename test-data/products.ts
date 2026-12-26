export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
  onesie: 'Sauce Labs Onesie',
  redTShirt: 'Test.allTheThings() T-Shirt (Red)',
} as const;

export type ProductName = (typeof products)[keyof typeof products];

/** Part of each product's real image file name, e.g. /static/media/sauce-backpack-1200x1500.jpg */
export const productImageKeys: Record<ProductName, string> = {
  [products.backpack]: 'sauce-backpack',
  [products.bikeLight]: 'bike-light',
  [products.boltTShirt]: 'bolt-shirt',
  [products.fleeceJacket]: 'sauce-pullover',
  [products.onesie]: 'red-onesie',
  [products.redTShirt]: 'red-tatt',
};
