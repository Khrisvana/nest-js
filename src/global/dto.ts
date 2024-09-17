import { IsOptional, IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class BaseQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = 10;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;
}

export class PaginationMetaDto {
  readonly page: number;
  readonly limit: number;
  readonly totalPages: number;
  readonly totalItems: number;

  constructor(page: number, limit: number, totalItems: number) {
    this.page = page;
    this.limit = limit;
    this.totalItems = totalItems;
    this.totalPages = Math.ceil(totalItems / limit);
  }
}

export class BaseResponseDto<T> {
  readonly data: T;
  readonly meta: PaginationMetaDto | null;

  constructor(data: T, meta?: PaginationMetaDto | undefined) {
    this.data = data;
    this.meta = meta ?? null;
  }
}
