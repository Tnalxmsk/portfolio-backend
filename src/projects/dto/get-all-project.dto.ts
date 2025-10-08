import { PickType } from '@nestjs/mapped-types';
import { ProjectsModel } from '../entities/projects.entity';

export class GetAllProjectDto extends PickType(ProjectsModel, [
  'id',
  'title',
  'subTitle',
  'skills',
]) {}
