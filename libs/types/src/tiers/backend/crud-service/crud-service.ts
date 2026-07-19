import type { Paginated } from '../../common/index.js';

/**
 * Backend contract for a synchronous CRUD service (e.g. an in-memory or
 * repository-backed resource). API services should implement this so every
 * resource exposes the same shape.
 */
export interface CrudService<
  TEntity,
  TCreateInput,
  TUpdateInput,
  TId = string,
> {
  findAll(page?: number, pageSize?: number): Paginated<TEntity>;
  findOne(id: TId): TEntity;
  create(input: TCreateInput): TEntity;
  update(id: TId, input: TUpdateInput): TEntity;
  remove(id: TId): void;
}

/**
 * Backend persistence contract. Swap the implementation (in-memory, Prisma,
 * TypeORM, …) without changing the service that depends on it.
 */
export interface Repository<TEntity, TId = string> {
  findAll(): Promise<TEntity[]> | TEntity[];
  findById(id: TId): Promise<TEntity | null> | (TEntity | null);
  save(entity: TEntity): Promise<TEntity> | TEntity;
  delete(id: TId): Promise<boolean> | boolean;
}
