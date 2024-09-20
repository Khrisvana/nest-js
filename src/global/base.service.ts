import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { PaginationMetaDto } from './base.dto';

@Injectable()
export class BaseService<T> {
  constructor(private readonly model: Model<T>) {}

  filter(_args: any): { [P in keyof T]?: any } {
    return {};
  }

  async list(queries: any): Promise<{ result: T[]; meta: PaginationMetaDto }> {
    const { limit = 10, page = 1, ...args } = queries;

    const filters = this.filter(args);

    const totalItems = await this.model.countDocuments(filters).exec();

    const result = await this.model
      .find(filters)
      .skip(page)
      .limit(Number(limit))
      .exec();

    // Create pagination metadata
    const meta = new PaginationMetaDto(page, limit, totalItems);

    // Return response with data and meta
    return { result, meta };
  }

  async detail(id: string): Promise<T> {
    const result = await this.model.findOne({ id });
    return result;
  }

  async create(dto: any): Promise<T> {
    const entity: any = new this.model(dto);
    return await entity.save();
  }

  async update(id: string, updateDto: any, _user?: any): Promise<T> {
    const updatedEntity = await this.model
      .findByIdAndUpdate(id, updateDto, {
        new: true,
      })
      .exec();

    if (!updatedEntity) {
      throw new NotFoundException(`Not Found`);
    }

    return updatedEntity;
  }

  async delete(id: string): Promise<void> {
    const result = await this.model.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Not Found`);
    }
  }
}
