import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { UserActionLogService } from './user-actions-log.service';
import { CreateUserActionLogDto } from './dto/create-user-action-log.dto';
import { UpdateUserActionLogDto } from './dto/update-user-action-log.dto';
import { UserActionLog } from './user-action-log.entity';

@Controller('user-actions-log')
export class UserActionLogController {
  constructor(private readonly userActionLogService: UserActionLogService) {}

  @Get()
  getUserActionLogs(): Promise<UserActionLog[]> {
    return this.userActionLogService.getUserActionLogs();
  }

  @Get(':id')
  getUserActionLog(@Param('id', ParseIntPipe) id: number) {
    return this.userActionLogService.getUserActionLog(id);
  }

  @Post()
  createUserActionLog(@Body() newLog: CreateUserActionLogDto) {
    return this.userActionLogService.createUserActionLog(newLog);
  }

  @Delete(':id')
  deleteUserActionLog(@Param('id', ParseIntPipe) id: number) {
    return this.userActionLogService.deleteUserActionLog(id);
  }

  @Patch(':id')
  updateUserActionLog(@Param('id', ParseIntPipe) id: number, @Body() log: UpdateUserActionLogDto) {
    return this.userActionLogService.updateUserActionLog(id, log);
  }
}