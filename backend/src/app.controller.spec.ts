import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return status message', () => {
      expect(appController.getHello()).toBe('SSE Demo API is running!');
    });
  });

  describe('products', () => {
    it('should return empty array initially', () => {
      expect(appController.getProducts()).toEqual([]);
    });

    it('should create a product with given name', () => {
      const result = appController.createProduct('Test Item');
      expect(result.product.name).toBe('Test Item');
      expect(result.product.id).toBeDefined();
    });

    it('should create product with default name if none provided', () => {
      const result = appController.createProduct(undefined);
      expect(result.product.name).toBe('New Product');
    });

    it('should list all created products', () => {
      appController.createProduct('A');
      appController.createProduct('B');
      const products = appController.getProducts();
      expect(products).toHaveLength(2);
    });
  });
});
