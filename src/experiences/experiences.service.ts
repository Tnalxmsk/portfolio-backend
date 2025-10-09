import { Injectable } from '@nestjs/common';
import { ExperienceType } from './const/experienceType.const';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExperiencesModel } from './entities/experiences.dto';

@Injectable()
export class ExperiencesService {
  constructor(
    @InjectRepository(ExperiencesModel)
    private readonly experiencesRepository: Repository<ExperiencesModel>,
  ) {}

  async getExperiences(type?: ExperienceType) {
    if (!type) {
      return await this.experiencesRepository.find();
    }
    return await this.getExperiencesByType(type);
  }

  async getExperiencesByType(type: ExperienceType) {
    const experiences = await this.experiencesRepository.find({
      where: {
        experienceType: type,
      },
    });
    return experiences;
  }
}
