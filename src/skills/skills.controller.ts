import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseArrayPipe,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { SkillsService } from './skills.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { CategoryEnum } from './const/category.const';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { plainToInstance } from 'class-transformer';
import { GetAllSkillsDto } from './dto/get-all-skills.dto';
import { IsPublic } from '../common/decorator/is-public.decorator';

@Controller('skills')
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get()
  @IsPublic()
  @ApiOperation({ summary: '카테고리별 스킬 조회' })
  @ApiQuery({
    name: 'categories',
    required: false,
    description: '카테고리별 필터링 (콤마(,)로 구분)',
    example: 'FRONTEND,BACKEND,DESIGN',
  })
  @ApiResponse({ type: GetAllSkillsDto, isArray: true })
  getAllSkills(
    @Query(
      'categories',
      new ParseArrayPipe({ items: String, separator: ',', optional: true }),
    )
    categories: CategoryEnum[],
  ) {
    const skills = this.skillsService.getSkills(categories);
    return plainToInstance(GetAllSkillsDto, skills, {});
  }

  @Post()
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: '스킬 생성' })
  @ApiResponse({ type: CreateSkillDto })
  postSkill(@Body() body: CreateSkillDto) {
    return this.skillsService.saveSkill(body);
  }

  @Delete(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: '스킬 삭제' })
  @ApiResponse({ type: Number })
  deleteSkill(@Param('id', ParseIntPipe) id: number) {
    const deleteSkillId = this.skillsService.deleteSkill(id);
    return deleteSkillId;
  }
}
