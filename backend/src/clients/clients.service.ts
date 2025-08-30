import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './client.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
  ) {}

  async createClient(client: CreateClientDto) {
    const newClient = this.clientRepository.create(client);
    return this.clientRepository.save(newClient);
  }

  getClients() {
    return this.clientRepository.find();
  }

  async getClient(id: number) {
    const clientFound = await this.clientRepository.findOne({ where: { id } });

    if (!clientFound) {
      throw new HttpException('Cliente no encontrado', HttpStatus.NOT_FOUND);
    }

    return clientFound;
  }

  async deleteClient(id: number) {
    const clientFound = await this.clientRepository.findOne({ where: { id } });

    if (!clientFound) {
      throw new HttpException('Cliente no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.clientRepository.delete({ id });
  }

  async updateClient(id: number, client: UpdateClientDto) {
    const clientFound = await this.clientRepository.findOne({ where: { id } });

    if (!clientFound) {
      throw new HttpException('Cliente no encontrado', HttpStatus.NOT_FOUND);
    }

    const updateClient = Object.assign(clientFound, client);
    return this.clientRepository.save(updateClient);
  }
}