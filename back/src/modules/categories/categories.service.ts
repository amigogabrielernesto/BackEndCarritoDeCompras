import { Injectable } from '@nestjs/common';
import { CategoriesRepository } from './categories.repository';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoriesRepository: CategoriesRepository) {}

  getCategories() {
    return this.categoriesRepository.getCategories();
  }

  addCategories() {
    return this.categoriesRepository.addCategories();
  }

  //_________________________________________________________
  getCategoryById(id: string) {
    return this.categoriesRepository.getCategoryById(id);
  }

  getCategoryByName(name: string) {
    return this.categoriesRepository.getCategoryByName(name);
  }

  addOneCategory(name): Promise<string> {
    return this.categoriesRepository.addOneCategory(name);
  }
}
