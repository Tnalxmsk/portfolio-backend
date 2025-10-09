import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ExperiencesService } from './experiences.service';
import { ExperienceType } from './const/experienceType.const';
import { ApiBody, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { GetExperiencesDto } from './dto/get-experiences.dto';
import { plainToInstance } from 'class-transformer';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { GetCountsEachTypeDto } from './dto/get-counts-each-type.dto';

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

  @Post()
  @ApiOperation({ summary: '경험 생성' })
  @ApiBody({
    type: CreateExperienceDto,
    description: '경험 생성 Request Body',
  })
  @ApiResponse({ type: CreateExperienceDto })
  postExperience(@Body() body: CreateExperienceDto) {
    const experience = this.experiencesService.createExperience(body);
    return plainToInstance(CreateExperienceDto, experience, {});
  }

  @Get('counts')
  @ApiOperation({ summary: '타입별 count 조회' })
  @ApiResponse({ type: GetCountsEachTypeDto })
  getCountsEachType() {
    const result = this.experiencesService.getCountsEachType();
    return plainToInstance(GetCountsEachTypeDto, result, {});
  }
}
