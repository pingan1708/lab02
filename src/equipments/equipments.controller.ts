
import {Controller,Get,Post,Patch,Delete,Body,Param,Query,ParseIntPipe,BadRequestException,} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

@Controller('v1/equipments')
export class EquipmentsController {

  constructor(
    private readonly equipmentsService: EquipmentsService,
  ) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
  ) {

    const types = ['camera', 'laptop', 'sensor', 'projector'];
    const statuses = ['available', 'borrowed', 'repair'];

    if (type !== undefined && !types.includes(type)) {
      throw new BadRequestException('Invalid type');
    }

    if (status !== undefined && !statuses.includes(status)) {
      throw new BadRequestException('Invalid status');
    }

    return this.equipmentsService.findAll(type, status);
  }

  @Get('search')
  search(@Query('q') q: string) {

    if (!q || q.trim() === '') {
      throw new BadRequestException('Query q is required');
    }

    return this.equipmentsService.search(q.trim());
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(@Body() data: CreateEquipmentDto) {
    return this.equipmentsService.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.remove(id);
  }
}
