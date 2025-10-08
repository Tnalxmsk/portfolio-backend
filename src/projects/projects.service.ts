import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectsModel } from './entities/projects.entity';
import { Repository } from 'typeorm';
import { CreateProjectDto } from './dto/create-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(ProjectsModel)
    private readonly projectsRepository: Repository<ProjectsModel>,
  ) {}

  async getAllProjects() {
    const projects = await this.projectsRepository.find();
    return projects.map((project) => ({
      title: project.title,
      subTitle: project.subTitle,
      skills: project.skills,
    }));
  }

  async createProject(body: CreateProjectDto) {
    const project = this.projectsRepository.create(body);
    return await this.projectsRepository.save(project);
  }
}
