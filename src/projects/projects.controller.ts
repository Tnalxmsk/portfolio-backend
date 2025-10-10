import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { plainToInstance } from 'class-transformer';
import { GetAllProjectDto } from './dto/get-all-project.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ProjectDetailDto } from './dto/project-detail.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { IsPublic } from '../common/decorator/is-public.decorator';

@ApiTags('프로젝트')
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  @IsPublic()
  @ApiOperation({ summary: '프로젝트 전체 조회' })
  @ApiResponse({ type: GetAllProjectDto, isArray: true })
  getAllProjects() {
    const projects = this.projectsService.getAllProjects();
    return plainToInstance(GetAllProjectDto, projects, {});
  }

  @Post()
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: '프로젝트 생성' })
  @ApiBody({
    type: CreateProjectDto,
    description: '프로젝트 생성 Request Body',
    required: true,
  })
  postProject(@Body() body: CreateProjectDto) {
    return this.projectsService.createProject(body);
  }

  @Get(':id')
  @IsPublic()
  @ApiOperation({ summary: '프로젝트 상세 조회' })
  @ApiResponse({ type: ProjectDetailDto })
  getProjectDetailById(@Param('id', ParseIntPipe) id: number) {
    const project = this.projectsService.getProjectDetailById(id);
    return plainToInstance(ProjectDetailDto, project, {});
  }

  @Patch(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: '프로젝트 수정' })
  @ApiBody({
    type: UpdateProjectDto,
    description: '게시글 수정 Request Body',
    required: true,
  })
  patchProject(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateProjectDto,
  ) {
    const updatedProject = this.projectsService.updateProject(id, body);
    return plainToInstance(ProjectDetailDto, updatedProject, {});
  }

  @Delete(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: '프로젝트 삭제' })
  @ApiResponse({ type: Number })
  deleteProject(@Param('id', ParseIntPipe) id: number) {
    const deletedProjectId = this.projectsService.deleteProject(id);
    return deletedProjectId;
  }
}
