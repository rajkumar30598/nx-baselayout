import type { Paginated } from './api.js';

interface Item {
  id: string;
  name: string;
}

describe('@org/types/common', () => {
  it('Paginated envelope is structurally usable', () => {
    const page: Paginated<Item> = {
      items: [{ id: '1', name: 'Ada' }],
      total: 1,
      page: 1,
      pageSize: 10,
    };
    expect(page.items[0].name).toBe('Ada');
  });
});
