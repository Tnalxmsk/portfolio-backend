import { PickType } from '@nestjs/mapped-types';
import { SkillsModel } from '../entities/skills.entity';

export class CreateSkillDto extends PickType(SkillsModel, [
  'category',
  'name',
]) {}
