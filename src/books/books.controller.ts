import { Controller, Get, Param, Query, Delete, HttpCode, BadRequestException, NotFoundException, ParseIntPipe } from '@nestjs/common';
import { BooksService } from './books.service.js';
import { Book } from './books.data.js'

const MAX_LIMIT = 50;


@Controller({ path: 'books', version: '1' })
export class BooksController {
  items: any;
  constructor(private readonly booksServive: BooksService) { }



  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }
    return this.booksServive.findAll(category, pageNumber, limitNumber);
  }
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.booksServive.remove(id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksServive.findOne(id);
  }





}
