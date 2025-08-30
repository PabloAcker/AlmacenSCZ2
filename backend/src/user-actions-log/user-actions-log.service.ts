import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserActionLog } from './user-action-log.entity';
import { CreateUserActionLogDto } from './dto/create-user-action-log.dto';
import { UpdateUserActionLogDto } from './dto/update-user-action-log.dto';

@Injectable()
export class UserActionLogService {
  constructor(
    @InjectRepository(UserActionLog)
    private readonly userActionLogRepository: Repository<UserActionLog>,
  ) {}

  async createUserActionLog(log: CreateUserActionLogDto) {
    const newLog = this.userActionLogRepository.create(log);
    return this.userActionLogRepository.save(newLog);
  }

  getUserActionLogs() {
    return this.userActionLogRepository.find({ relations: ['user'] });
  }

  async getUserActionLog(id: number) {
    const logFound = await this.userActionLogRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!logFound) {
      throw new HttpException('Log de acción no encontrado', HttpStatus.NOT_FOUND);
    }

    return logFound;
  }

  async deleteUserActionLog(id: number) {
    const logFound = await this.userActionLogRepository.findOne({ where: { id } });

    if (!logFound) {
      throw new HttpException('Log de acción no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.userActionLogRepository.delete({ id });
  }

  async updateUserActionLog(id: number, log: UpdateUserActionLogDto) {
    const logFound = await this.userActionLogRepository.findOne({ where: { id } });

    if (!logFound) {
      throw new HttpException('Log de acción no encontrado', HttpStatus.NOT_FOUND);
    }

    const updateLog = Object.assign(logFound, log);
    return this.userActionLogRepository.save(updateLog);
  }
}