import {
  Body,
  Controller,
  Get,
  ParseArrayPipe,
  Post,
  Query,
} from '@nestjs/common';
import { SkillsService } from './skills.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { CategoryEnum } from './const/category.const';

@Controller('skills')
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get()
  getAllSkills(
    @Query('categories', new ParseArrayPipe({ items: String, separator: ',' }))
    categories: CategoryEnum[],
  ) {
    return this.skillsService.getSkills(categories);
  }

  @Post()
  postSkill(@Body() body: CreateSkillDto) {
    return this.skillsService.saveSkill(body);
  }
}
