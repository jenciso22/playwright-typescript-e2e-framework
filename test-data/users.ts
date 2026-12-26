export const PASSWORD = 'secret_sauce';

/** Credentials that don't match any account, for negative login tests */
export const invalidCredentials = { username: 'invalid_user', password: 'invalid_password' } as const;

export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  /** Broken on purpose: wrong product images, some cart/checkout actions don't work */
  problem: 'problem_user',
  /** Same as standard but with artificial delays on login/navigation */
  performanceGlitch: 'performance_glitch_user',
  /** Some actions throw errors (e.g. sorting, removing items, finishing checkout) */
  error: 'error_user',
  /** Visual regressions: misaligned elements, wrong images */
  visual: 'visual_user',
} as const;
