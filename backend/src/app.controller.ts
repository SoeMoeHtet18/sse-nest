import { Controller, Get, Post, Sse, Body } from '@nestjs/common';
import { AppService, Product } from './app.service';
import { Subject, Observable, map, merge, of } from 'rxjs';

export interface MessageEvent {
  data: string | object;
}

@Controller()
export class AppController {
  private productEvents = new Subject<Product>();

  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('products')
  getProducts(): Product[] {
    return this.appService.getProducts();
  }

  @Post('products')
  createProduct(@Body('name') name: string): { message: string; product: Product } {
    const product = this.appService.createProduct(name || 'New Product');
    this.productEvents.next(product);
    return { message: 'Product created!', product };
  }

  @Sse('sse')
  sse(): Observable<MessageEvent> {
    return merge(
      of({ data: { status: 'connected', timestamp: new Date().toISOString() } }),
      this.productEvents.asObservable().pipe(
        map((product) => ({
          data: { type: 'new_product', message: 'New product added!', product },
        })),
      ),
    );
  }
}
