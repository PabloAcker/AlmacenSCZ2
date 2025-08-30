import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { ClientService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { Client } from './client.entity';

@Controller('clients')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Get()
  getClients(): Promise<Client[]> {
    return this.clientService.getClients();
  }

  @Get(':id')
  getClient(@Param('id', ParseIntPipe) id: number) {
    return this.clientService.getClient(id);
  }

  @Post()
  createClient(@Body() newClient: CreateClientDto) {
    return this.clientService.createClient(newClient);
  }

  @Delete(':id')
  deleteClient(@Param('id', ParseIntPipe) id: number) {
    return this.clientService.deleteClient(id);
  }

  @Patch(':id')
  updateClient(@Param('id', ParseIntPipe) id: number, @Body() client: UpdateClientDto) {
    return this.clientService.updateClient(id, client);
  }
}