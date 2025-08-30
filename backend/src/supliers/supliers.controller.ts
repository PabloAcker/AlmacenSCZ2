import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { SupplierService } from './supliers.service';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { Supplier } from './supplier.entity';

@Controller('suppliers')
export class SupplierController {
  constructor(private readonly supplierService: SupplierService) {}

  @Get()
  getSuppliers(): Promise<Supplier[]> {
    return this.supplierService.getSuppliers();
  }

  @Get(':id')
  getSupplier(@Param('id', ParseIntPipe) id: number) {
    return this.supplierService.getSupplier(id);
  }

  @Post()
  createSupplier(@Body() newSupplier: CreateSupplierDto) {
    return this.supplierService.createSupplier(newSupplier);
  }

  @Delete(':id')
  deleteSupplier(@Param('id', ParseIntPipe) id: number) {
    return this.supplierService.deleteSupplier(id);
  }

  @Patch(':id')
  updateSupplier(@Param('id', ParseIntPipe) id: number, @Body() supplier: UpdateSupplierDto) {
    return this.supplierService.updateSupplier(id, supplier);
  }
}