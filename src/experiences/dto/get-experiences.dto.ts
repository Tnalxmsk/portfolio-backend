import { OmitType } from '@nestjs/mapped-types';
import { ExperiencesModel } from '../entities/experiences.dto';
import { ExperienceType } from '../const/experienceType.const';
import { ApiProperty } from '@nestjs/swagger';

export class GetExperiencesDto extends OmitType(ExperiencesModel, [
  'id',
  'createdAt',
  'updatedAt',
]) {
  @ApiProperty()
  title: string;

  @ApiProperty()
  organization: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  startDate: string;

  @ApiProperty()
  endDate: string;

  @ApiProperty()
  location: string;

  @ApiProperty()
  achievement: string;

  @ApiProperty({
    enum: Object.values(ExperienceType),
    isArray: true,
  })
  experienceType: ExperienceType[] = [];

  @ApiProperty()
  tags: string[];
}
