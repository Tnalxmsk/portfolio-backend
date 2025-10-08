import { PickType } from '@nestjs/mapped-types';
import { ProjectsModel } from '../entities/projects.entity';
import { IsOptional } from 'class-validator';

export class CreateProjectDto extends PickType(ProjectsModel, [
  'title',
  'subTitle',
  'skills',
  'description',
  'keyFeatures',
  'contributionsAndRoles',
  'learned',
  'gitHubLink',
  'demoLink',
  'image',
]) {
  @IsOptional()
  image: string;
}
