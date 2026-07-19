import { PAGINATION } from './pagination.js';

describe('pagination constants', () => {
  it('caps page size', () => {
    expect(PAGINATION.maxPageSize).toBeGreaterThanOrEqual(
      PAGINATION.defaultPageSize,
    );
  });
});
