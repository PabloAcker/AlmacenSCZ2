import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(user: CreateUserDto) {
    const userFound = await this.userRepository.findOne({
      where: { username: user.username },
    });

    if (userFound) {
      throw new HttpException('El usuario ya existe', HttpStatus.CONFLICT);
    }

    const hashedPassword = await bcrypt.hash(user.password_hash, 10);

    const newUser = this.userRepository.create({
      username: user.username,
      password_hash: hashedPassword,
      role: { id: user.role_id },
    });

    return this.userRepository.save(newUser);
  }

  getUsers() {
    return this.userRepository.find({ relations: ['role'] });
  }

  async getUser(id: number) {
    const userFound = await this.userRepository.findOne({
      where: { id },
      relations: ['role'],
    });

    if (!userFound) {
      throw new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }

    return userFound;
  }

  async deleteUser(id: number) {
    const userFound = await this.userRepository.findOne({ where: { id } });

    if (!userFound) {
      throw new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.userRepository.delete({ id });
  }

  async updateUser(id: number, user: UpdateUserDto) {
    const userFound = await this.userRepository.findOne({ where: { id } });

    if (!userFound) {
      throw new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }

    // Hashear nueva contraseña si se envía
    if (user.password_hash) {
      const hashed = await bcrypt.hash(user.password_hash, 10);
      user.password_hash = hashed;
    }

    // Vincular nuevo rol si se envía
    if (user.role_id) {
      userFound.role = { id: user.role_id } as any;
    }

    const updatedUser = Object.assign(userFound, user);
    return this.userRepository.save(updatedUser);
  }

  async changeStatus(id: number, status: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }

    if (status === 0) user.active = false;       // desactivar
    else if (status === 1) user.active = true;   // activar
    else if (status === 2) user.active = false;  // "eliminar" lógico
    else {
      throw new HttpException('Estado inválido', HttpStatus.BAD_REQUEST);
    }

    return this.userRepository.save(user);
  }

  async getUserByName(username: string) {
    return await this.userRepository.findOne({ where: { username } });
  }

  async tenerUsuarioPorUsername(username: string) {
    return await this.userRepository.findOne({
      where: { username },
      relations: ['role'],
    });
  }

  async obtenerUsuario(id: number) {
    const usuarioEncontrado = await this.userRepository.findOne({
      where: { id },
    });

    if (!usuarioEncontrado) {
      throw new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }

    return usuarioEncontrado;
  }
}
