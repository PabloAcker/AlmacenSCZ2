import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { UnitService } from './units.service';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { Unit } from './unit.entity';

@Controller('units')
export class UnitController {
  constructor(private readonly unitService: UnitService) {}

  @Get()
  getUnits(): Promise<Unit[]> {
    return this.unitService.getUnits();
  }

  @Get(':id')
  getUnit(@Param('id', ParseIntPipe) id: number) {
    return this.unitService.getUnit(id);
  }

  @Post()
  createUnit(@Body() newUnit: CreateUnitDto) {
    return this.unitService.createUnit(newUnit);
  }

  @Delete(':id')
  deleteUnit(@Param('id', ParseIntPipe) id: number) {
    return this.unitService.deleteUnit(id);
  }

  @Patch(':id')
  updateUnit(@Param('id', ParseIntPipe) id: number, @Body() unit: UpdateUnitDto) {
    return this.unitService.updateUnit(id, unit);
  }
}