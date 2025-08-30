import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Supplier } from './supplier.entity';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';

@Injectable()
export class SupplierService {
  constructor(
    @InjectRepository(Supplier)
    private readonly supplierRepository: Repository<Supplier>,
  ) {}

  async createSupplier(supplier: CreateSupplierDto) {
    const supplierFound = await this.supplierRepository.findOne({
      where: { name: supplier.name },
    });

    if (supplierFound) {
      throw new HttpException('El proveedor ya existe', HttpStatus.CONFLICT);
    }

    const newSupplier = this.supplierRepository.create(supplier);
    return this.supplierRepository.save(newSupplier);
  }

  getSuppliers() {
    return this.supplierRepository.find();
  }

  async getSupplier(id: number) {
    const supplierFound = await this.supplierRepository.findOne({ where: { id } });

    if (!supplierFound) {
      throw new HttpException('Proveedor no encontrado', HttpStatus.NOT_FOUND);
    }

    return supplierFound;
  }

  async deleteSupplier(id: number) {
    const supplierFound = await this.supplierRepository.findOne({ where: { id } });

    if (!supplierFound) {
      throw new HttpException('Proveedor no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.supplierRepository.delete({ id });
  }

  async updateSupplier(id: number, supplier: UpdateSupplierDto) {
    const supplierFound = await this.supplierRepository.findOne({ where: { id } });

    if (!supplierFound) {
      throw new HttpException('Proveedor no encontrado', HttpStatus.NOT_FOUND);
    }

    const updateSupplier = Object.assign(supplierFound, supplier);
    return this.supplierRepository.save(updateSupplier);
  }
}