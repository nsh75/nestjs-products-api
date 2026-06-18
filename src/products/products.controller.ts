import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProductsService } from './products.service';
import type { Product } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // GET /products
  @Get()
  findAll(): Product[] {
    return this.productsService.findAll();
  }

  // GET /products/available
  @Get('available')
  findAvailable(): Product[] {
    return this.productsService.findAvailable();
  }

  // GET /products/category/:category
  @Get('category/:category')
  findByCategory(@Param('category') category: string): Product[] {
    return this.productsService.findByCategory(category);
  }

  // GET /products/:id
  @Get(':id')
  findOne(@Param('id') id: string): Product {
    return this.productsService.findOne(parseInt(id));
  }

  // POST /products
  @Post()
  create(@Body() productData: Omit<Product, 'id' | 'createdAt'>): Product {
    return this.productsService.create(productData);
  }

  // PUT /products/:id
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<Omit<Product, 'id' | 'createdAt'>>,
  ): Product {
    return this.productsService.update(parseInt(id), updateData);
  }

  // DELETE /products/:id
  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    return this.productsService.remove(parseInt(id));
  }
}