import { Column, Entity } from 'typeorm';
import { BaseModel } from '../../common/entities/base.entity';
import { IsArray, IsEnum, IsString } from 'class-validator';
import { ExperienceType } from '../const/experienceType.const';

@Entity()
export class ExperiencesModel extends BaseModel {
  @Column()
  @IsString()
  title: string;

  @Column()
  @IsString()
  organization: string;

  @Column()
  @IsString()
  description: string;

  @Column()
  @IsString()
  startDate: string;

  @Column()
  @IsString()
  endDate: string;

  @Column()
  @IsString()
  location: string;

  @Column()
  @IsString()
  achievement: string;

  @Column({
    type: 'enum',
    array: true,
    default: [],
    enum: Object.values(ExperienceType),
  })
  @IsEnum(ExperienceType, {
    each: true,
    message: `올바르지 않은 값입니다. 가능한 값: ${Object.values(ExperienceType).join(',')}`,
  })
  experienceType: ExperienceType[] = [];

  @Column({
    type: 'text',
    array: true,
    default: [],
  })
  @IsArray()
  tags: string[];
}
