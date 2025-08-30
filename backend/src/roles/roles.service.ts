import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './role.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async createRole(role: CreateRoleDto) {
    const roleFound = await this.roleRepository.findOne({
      where: { name: role.name },
    });

    if (roleFound) {
      throw new HttpException('El rol ya existe', HttpStatus.CONFLICT);
    }

    const newRole = this.roleRepository.create(role);
    return this.roleRepository.save(newRole);
  }

  getRoles() {
    return this.roleRepository.find();
  }

  async getRole(id: number) {
    const roleFound = await this.roleRepository.findOne({ where: { id } });

    if (!roleFound) {
      throw new HttpException('Rol no encontrado', HttpStatus.NOT_FOUND);
    }

    return roleFound;
  }

  async deleteRole(id: number) {
    const roleFound = await this.roleRepository.findOne({ where: { id } });

    if (!roleFound) {
      throw new HttpException('Rol no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.roleRepository.delete({ id });
  }

  async updateRole(id: number, role: UpdateRoleDto) {
    const roleFound = await this.roleRepository.findOne({ where: { id } });

    if (!roleFound) {
      throw new HttpException('Rol no encontrado', HttpStatus.NOT_FOUND);
    }

    const updateRole = Object.assign(roleFound, role);
    return this.roleRepository.save(updateRole);
  }
}