import { PickType } from '@nestjs/mapped-types';
import { SkillsModel } from '../entities/skills.entity';
import { ApiProperty } from '@nestjs/swagger';
import { CategoryEnum } from '../const/category.const';

export class CreateSkillDto extends PickType(SkillsModel, [
  'category',
  'name',
]) {
  @ApiProperty({
    enum: [...Object.values(CategoryEnum)],
    example: 'FRONTEND',
  })
  category: CategoryEnum;

  @ApiProperty({
    example: 'React',
  })
  name: string;
}
