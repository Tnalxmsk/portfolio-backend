import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectsModel } from './entities/projects.entity';
import { Repository } from 'typeorm';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(ProjectsModel)
    private readonly projectsRepository: Repository<ProjectsModel>,
  ) {}

  async getAllProjects() {
    const projects = await this.projectsRepository.find();
    return projects.map((project) => ({
      id: project.id,
      title: project.title,
      subTitle: project.subTitle,
      skills: project.skills,
    }));
  }

  async createProject(body: CreateProjectDto) {
    const project = this.projectsRepository.create(body);
    return await this.projectsRepository.save(project);
  }

  async getProjectDetailById(id: number) {
    const project = await this.projectsRepository.findOne({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException(`존재하지 않은 프로젝트 번호입니다. ${id}`);
    }

    return project;
  }

  async updateProject(id: number, body: UpdateProjectDto) {
    const project = await this.projectsRepository.findOne({
      where: { id },
    });
    if (!project) {
      throw new NotFoundException(`존재하지 않는 프로젝트입니다. id: ${id}`);
    }
    Object.assign(project, body);
    return await this.projectsRepository.save(project);
  }

  async deleteProject(id: number) {
    const project = await this.projectsRepository.findOne({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException(`존재하지 않는 프로젝트 ID입니다. id: ${id}`);
    }

    await this.projectsRepository.delete(id);
    return id;
  }
}
