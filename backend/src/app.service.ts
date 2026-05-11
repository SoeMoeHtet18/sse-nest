import { Injectable } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  createdAt: Date;
}

@Injectable()
export class AppService {
  private products: Product[] = [];
  private nextId = 1;

  getHello(): string {
    return 'SSE Demo API is running!';
  }

  getProducts(): Product[] {
    return this.products;
  }

  createProduct(name: string): Product {
    const product: Product = {
      id: this.nextId++,
      name,
      createdAt: new Date(),
    };
    this.products.push(product);
    return product;
  }
}
