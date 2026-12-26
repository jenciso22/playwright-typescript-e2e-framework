/** Turns a product name into SauceDemo's data-test slug, e.g. "Sauce Labs Backpack" -> "sauce-labs-backpack" */
export function toSlug(itemName: string): string {
  return itemName.toLowerCase().replace(/\s+/g, '-');
}
