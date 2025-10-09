import { Controller, Get, Query } from '@nestjs/common';
import { ExperiencesService } from './experiences.service';
import { ExperienceType } from './const/experienceType.const';
import { ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { GetExperiencesDto } from './dto/get-experiences.dto';
import { plainToInstance } from 'class-transformer';

@Controller('experiences')
export class ExperiencesController {
  constructor(private readonly experiencesService: ExperiencesService) {}

  @Get()
  @ApiOperation({ summary: '경험 전체 조회' })
  @ApiQuery({ name: 'type', required: false, enum: ExperienceType })
  @ApiResponse({ type: GetExperiencesDto, isArray: true })
  getExperiences(@Query('type') type?: ExperienceType) {
    const experiences = this.experiencesService.getExperiences(type);
    return plainToInstance(GetExperiencesDto, experiences, {});
  }
}
