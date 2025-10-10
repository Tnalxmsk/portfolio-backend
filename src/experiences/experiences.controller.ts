import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ExperiencesService } from './experiences.service';
import { ExperienceType } from './const/experienceType.const';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { GetExperiencesDto } from './dto/get-experiences.dto';
import { plainToInstance } from 'class-transformer';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { GetCountsEachTypeDto } from './dto/get-counts-each-type.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { IsPublic } from '../common/decorator/is-public.decorator';

@Controller('experiences')
export class ExperiencesController {
  constructor(private readonly experiencesService: ExperiencesService) {}

  @Get()
  @IsPublic()
  @ApiOperation({ summary: '경험 전체 조회' })
  @ApiQuery({ name: 'type', required: false, enum: ExperienceType })
  @ApiResponse({ type: GetExperiencesDto, isArray: true })
  getExperiences(@Query('type') type?: ExperienceType) {
    const experiences = this.experiencesService.getExperiences(type);
    return plainToInstance(GetExperiencesDto, experiences, {});
  }

  @Post()
  @ApiBearerAuth('access-token')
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
  @IsPublic()
  @ApiOperation({ summary: '타입별 count 조회' })
  @ApiResponse({ type: GetCountsEachTypeDto })
  getCountsEachType() {
    const result = this.experiencesService.getCountsEachType();
    return plainToInstance(GetCountsEachTypeDto, result, {});
  }

  @Patch(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: '경험 수정' })
  @ApiBody({ type: UpdateExperienceDto })
  @ApiResponse({ type: UpdateExperienceDto })
  patchExperience(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateExperienceDto,
  ) {
    const result = this.experiencesService.updateExperience(id, body);
    return plainToInstance(UpdateExperienceDto, result, {});
  }

  @Delete(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: '경험 삭제' })
  @ApiResponse({ type: Number })
  deleteExperience(@Param('id', ParseIntPipe) id: number) {
    const deletedExperienceId = this.experiencesService.deleteExperience(id);
    return deletedExperienceId;
  }
}
