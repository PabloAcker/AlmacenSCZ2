import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Unit } from './unit.entity';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';

@Injectable()
export class UnitService {
  constructor(
    @InjectRepository(Unit)
    private readonly unitRepository: Repository<Unit>,
  ) {}

  async createUnit(unit: CreateUnitDto) {
    const unitFound = await this.unitRepository.findOne({
      where: { name: unit.name },
    });

    if (unitFound) {
      throw new HttpException('La unidad ya existe', HttpStatus.CONFLICT);
    }

    const newUnit = this.unitRepository.create(unit);
    return this.unitRepository.save(newUnit);
  }

  getUnits() {
    return this.unitRepository.find();
  }

  async getUnit(id: number) {
    const unitFound = await this.unitRepository.findOne({ where: { id } });

    if (!unitFound) {
      throw new HttpException('Unidad no encontrada', HttpStatus.NOT_FOUND);
    }

    return unitFound;
  }

  async deleteUnit(id: number) {
    const unitFound = await this.unitRepository.findOne({ where: { id } });

    if (!unitFound) {
      throw new HttpException('Unidad no encontrada', HttpStatus.NOT_FOUND);
    }

    return this.unitRepository.delete({ id });
  }

  async updateUnit(id: number, unit: UpdateUnitDto) {
    const unitFound = await this.unitRepository.findOne({ where: { id } });

    if (!unitFound) {
      throw new HttpException('Unidad no encontrada', HttpStatus.NOT_FOUND);
    }

    const updateUnit = Object.assign(unitFound, unit);
    return this.unitRepository.save(updateUnit);
  }
}