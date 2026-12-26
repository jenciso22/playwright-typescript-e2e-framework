/** Checkout "Your Information" form data */
export const customers = {
  default: { firstName: 'John', lastName: 'Doe', postalCode: '12345' },
  alternate: { firstName: 'Jane', lastName: 'Doe', postalCode: '54321' },
} as const;

export type Customer = (typeof customers)[keyof typeof customers];
