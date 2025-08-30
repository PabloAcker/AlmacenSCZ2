import { Controller, Get } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TestEntity } from './test.entity';

@Controller('test-db')
export class TestController {
  constructor(
    @InjectRepository(TestEntity)
    private readonly testRepo: Repository<TestEntity>,
  ) {}

  @Get()
  async runTest() {
    try {
      const inserted = await this.testRepo.save({ name: 'Check DB' });
      const all = await this.testRepo.find();
      return {
        success: true,
        message: 'Database connection successful!',
        inserted,
        all,
      };
    } catch (err) {
      return {
        success: false,
        message: '❌ Database connection failed',
        error: err.message,
      };
    }
  }
}
