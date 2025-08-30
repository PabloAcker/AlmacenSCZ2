import { Module, OnModuleInit } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { TestEntity } from './test.entity';
import { Repository } from 'typeorm';
import { TestController } from './test.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TestEntity])],
  controllers: [TestController],
})
export class TestModule implements OnModuleInit {
  constructor(
    @InjectRepository(TestEntity)
    private readonly testRepo: Repository<TestEntity>,
  ) {}

  async onModuleInit() {
    console.log('🚀 Testing DB connection...');

    // Insert test
    const saved = await this.testRepo.save({ name: 'DB Test' });

    // Fetch test
    const loaded = await this.testRepo.find();

    console.log('✅ Inserted:', saved);
    console.log('📦 Loaded from DB:', loaded);
  }
}
