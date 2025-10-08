import { Column, Entity } from 'typeorm';
import { BaseModel } from '../../common/entities/base.entity';
import { IsArray, IsString } from 'class-validator';

@Entity()
export class ProjectsModel extends BaseModel {
  @Column()
  @IsString()
  title: string;

  @Column()
  @IsString()
  subTitle: string;

  @Column('text', { array: true, default: [] })
  @IsArray()
  skills: string[];

  @Column()
  @IsString()
  description: string;

  @Column({
    nullable: true,
  })
  @IsString()
  image?: string;

  @Column()
  @IsString()
  keyFeatures: string;

  @Column()
  @IsString()
  contributionsAndRoles: string;

  @Column()
  @IsString()
  learned: string;

  @Column({
    nullable: true,
  })
  @IsString()
  gitHubLink?: string;

  @Column({
    nullable: true,
  })
  @IsString()
  demoLink?: string;
}
