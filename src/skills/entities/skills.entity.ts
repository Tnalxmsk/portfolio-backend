import { Column, Entity } from 'typeorm';
import { BaseModel } from '../../common/entities/base.entity';
import { CategoryEnum } from '../const/category.const';
import { IsEnum, IsString } from 'class-validator';

@Entity()
export class SkillsModel extends BaseModel {
  @Column({
    enum: Object.values(CategoryEnum),
  })
  @IsEnum(CategoryEnum, {
    message: `올바르지 않은 카테고리입니다. 가능한 카테고리: ${Object.values(CategoryEnum).join(',')}`,
  })
  category: CategoryEnum;

  @Column()
  @IsString()
  name: string;
}
