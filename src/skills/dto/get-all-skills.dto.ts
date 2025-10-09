import { OmitType } from '@nestjs/mapped-types';
import { SkillsModel } from '../entities/skills.entity';
import { CategoryEnum } from '../const/category.const';
import { ApiProperty } from '@nestjs/swagger';

export class GetAllSkillsDto extends OmitType(SkillsModel, [
  'createdAt',
  'updatedAt',
]) {
  @ApiProperty({
    description: '스킬 ID',
    example: 1,
  })
  id: number;

  @ApiProperty({
    enum: [...Object.values(CategoryEnum)],
    example: 'FRONTEND',
  })
  category: CategoryEnum;

  @ApiProperty({
    description: '스킬 이름',
    example: 'React',
  })
  name: string;
}
