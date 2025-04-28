import { InjectRepository } from '@nestjs/typeorm';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { Category as CategoryEntity } from '../../entities/categories.entity';
import { prodCargaInicial } from '../../assets/archivoCargaInicial';
import { CategoriesDTO } from './categories.DTO';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriesRepository {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
  ) {}

  async getCategories(): Promise<CategoryEntity[]> {
    const categorias = await this.categoryRepository.find({
      order: { name: 'ASC' },
    });

    if (categorias.length === 0) {
      throw new NotFoundException('❌ No Categories found');
    }
    return categorias;
  }

  async getCategoryById(id: string): Promise<CategoryEntity | null> {
    const categoria = await this.categoryRepository.findOne({
      where: { id },
    });

    if (!categoria) {
      throw new NotFoundException('❌ No Categories found');
    }
    return categoria;
  }

  async getCategoryByName(name): Promise<CategoryEntity> {
    const categoria = await this.categoryRepository.findOne({
      where: { name },
    });

    if (!categoria) {
      console.log('No existe la categoria', name);
      throw new NotFoundException('❌ No Categories found');
    }
    return categoria;
  }

  async addCategories(): Promise<string> {
    const registros = prodCargaInicial.map((producto) => ({
      name: producto.category,
    }));

    console.log(`Cantidad de registros:`, registros.length);
    console.log(registros);

    await this.categoryRepository
      .createQueryBuilder()
      .insert()
      .into(CategoryEntity)
      .values(registros)
      .orIgnore()
      .execute();

    return 'Categories added';
  }

  async addOneCategory(name: string): Promise<string> {
    if (!name) {
      throw new BadRequestException(
        '❌ The category could not have an empty name.!!',
      );
    }
    const existing = await this.categoryRepository.findOneBy({ name });

    if (existing) {
      throw new ConflictException('❌ This category already exists!!');
    }

    const newCategory = new CategoryEntity();
    newCategory.name = name;
    this.categoryRepository.create(newCategory);
    const categoria = await this.categoryRepository.save(newCategory);
    return categoria.id;
  }
}
