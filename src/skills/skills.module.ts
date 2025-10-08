import { Module } from '@nestjs/common';
import { SkillsService } from './skills.service';
import { SkillsController } from './skills.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SkillsModel } from './entities/skills.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SkillsModel])],
  controllers: [SkillsController],
  providers: [SkillsService],
})
export class SkillsModule {}
