/**
 * Development fixtures (src/content/projects/fixtures/) are test data for the case study page.
 * They load only when the build runs with PORTFOLIO_FIXTURES=true (see README.md),
 * so a normal build never reads them.
 */
export const fixturesEnabled = import.meta.env.PORTFOLIO_FIXTURES === 'true';
