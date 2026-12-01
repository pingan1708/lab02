
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { menus, Menu } from './menus.data.js';
import { CreateMenuDto } from './dto/create-menus.dto.js';
import { UpdateMenuDto } from './dto/update-menus.dto.js';

@Injectable()
export class MenusService {

  private menus: Menu[] = menus;

  // ตรวจสอบข้อมูล
  validate(data: any) {

    // ตรวจสอบชื่ออาหาร
    if (data.name !== undefined) {
      if (
        typeof data.name !== 'string' ||
        data.name.length < 1 ||
        data.name.length > 120
      ) {
        throw new BadRequestException('Invalid name');
      }
    }

    // ตรวจสอบชื่อร้าน
    if (data.shop !== undefined) {
      if (
        typeof data.shop !== 'string' ||
        data.shop.length < 1 ||
        data.shop.length > 60
      ) {
        throw new BadRequestException('Invalid shop');
      }
    }

    // ตรวจสอบประเภทอาหาร
    if (data.category !== undefined) {
      if (
        !['rice', 'noodle', 'drink', 'dessert'].includes(data.category)
      ) {
        throw new BadRequestException('Invalid category');
      }
    }

    // ตรวจสอบราคา
    if (data.price !== undefined) {
      if (
        !Number.isInteger(data.price) ||
        data.price < 10 ||
        data.price > 500
      ) {
        throw new BadRequestException('Invalid price');
      }
    }

    // ตรวจสอบระดับความเผ็ด
    if (data.spicyLevel !== undefined) {
      if (
        !Number.isInteger(data.spicyLevel) ||
        data.spicyLevel < 0 ||
        data.spicyLevel > 5
      ) {
        throw new BadRequestException('Invalid spicyLevel');
      }
    }
  }

  // แสดงรายการอาหารและกรองข้อมูล
  findAll(shop?: string, maxPrice?: number) {
    return this.menus.filter((item) => {
      return (
        (shop === undefined || item.shop === shop) &&
        (maxPrice === undefined || item.price <= maxPrice)
      );
    });
  }

  // ค้นหารายการอาหารตาม ID
  findOne(id: number) {
    const menu = this.menus.find((item) => item.id === id);

    if (!menu) {
      throw new NotFoundException('Menu not found');
    }

    return menu;
  }

  // ค้นหาจากชื่ออาหารและชื่อร้าน
  // ไม่สนใจตัวพิมพ์เล็กใหญ่
  search(q: string) {
    const keyword = q.toLowerCase();

    return this.menus.filter((item) =>
      item.name.toLowerCase().includes(keyword) ||
      item.shop.toLowerCase().includes(keyword),
    );
  }

  // เพิ่มรายการอาหาร
  create(data: CreateMenuDto) {

    // ตรวจสอบว่ากรอกข้อมูลครบ
    if (
      data.id === undefined ||
      data.name === undefined ||
      data.shop === undefined ||
      data.category === undefined ||
      data.price === undefined ||
      data.spicyLevel === undefined
    ) {
      throw new BadRequestException('All fields are required');
    }

    // ตรวจสอบข้อมูล
    this.validate(data);

    // ตรวจสอบ ID
    if (!Number.isInteger(data.id) || data.id < 1) {
      throw new BadRequestException('Invalid id');
    }

    // ตรวจสอบ ID ซ้ำ
    if (this.menus.some((item) => item.id === data.id)) {
      throw new BadRequestException('ID already exists');
    }

    const newMenu: Menu = { ...data };

    this.menus.push(newMenu);

    return newMenu;
  }

  // แก้ไขรายการอาหาร
  update(id: number, data: UpdateMenuDto) {

    const menu = this.findOne(id);

    // ไม่อนุญาตให้แก้ไข ID
    if (data.id !== undefined) {
      throw new BadRequestException('Cannot change id');
    }

    // ตรวจสอบข้อมูล
    this.validate(data);

    Object.assign(menu, data);

    return menu;
  }

  // ลบรายการอาหาร
  remove(id: number) {

    const menu = this.findOne(id);

    this.menus = this.menus.filter(
      (item) => item.id !== id,
    );

    return {
      message: 'Deleted successfully',
      menu,
    };
  }
}
