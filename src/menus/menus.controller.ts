
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';

import { MenusService } from './menus.service.js';
import { CreateMenuDto } from './dto/create-menus.dto.js';
import { UpdateMenuDto } from './dto/update-menus.dto.js';

@Controller('v1/menus')
export class MenusController {

  constructor(
    private readonly menusService: MenusService,
  ) {}

  // GET /v1/menus
  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
  ) {

    let price: number | undefined;

    // ตรวจสอบ maxPrice
    if (maxPrice !== undefined) {

      if (maxPrice.trim() === '') {
        throw new BadRequestException('Invalid maxPrice');
      }

      price = Number(maxPrice);

      if (!Number.isInteger(price) || price < 0) {
        throw new BadRequestException('Invalid maxPrice');
      }
    }

    return this.menusService.findAll(shop, price);
  }

  // GET /v1/menus/search?q=ข้าวผัด
  @Get('search')
  search(@Query('q') q: string) {

    if (!q || q.trim() === '') {
      throw new BadRequestException('Query q is required');
    }

    return this.menusService.search(q.trim());
  }

  // GET /v1/menus/1
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {

    return this.menusService.findOne(id);
  }

  // POST /v1/menus
  @Post()
  create(@Body() data: CreateMenuDto) {

    return this.menusService.create(data);
  }

  // PATCH /v1/menus/1
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateMenuDto,
  ) {

    return this.menusService.update(id, data);
  }

  // DELETE /v1/menus/1
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {

    return this.menusService.remove(id);
  }
}
