import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserActionLogController } from './user-actions-log.controller';
import { UserActionLogService } from './user-actions-log.service';
import { UserActionLog } from './user-action-log.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserActionLog])],
  controllers: [UserActionLogController],
  providers: [UserActionLogService],
})
export class UserActionLogModule {}