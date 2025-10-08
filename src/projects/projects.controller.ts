import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { plainToInstance } from 'class-transformer';
import { GetAllProjectDto } from './dto/get-all-project.dto';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  getAllProjects() {
    const projects = this.projectsService.getAllProjects();
    return plainToInstance(GetAllProjectDto, projects, {});
  }

  @Post()
  postProject(@Body() body: CreateProjectDto) {
    return this.projectsService.createProject(body);
  }

  /*@Get(':id')
  getProjectDetailById(@Param('id', ParseIntPipe) id: number) {
    return this.projectsService.getProjectDetailById(id);
  }*/
}
