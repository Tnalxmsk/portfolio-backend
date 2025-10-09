import { Injectable, NotFoundException } from '@nestjs/common';
import { ExperienceType } from './const/experienceType.const';
import { InjectRepository } from '@nestjs/typeorm';
import { ArrayOverlap, Repository } from 'typeorm';
import { ExperiencesModel } from './entities/experiences.dto';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';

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
        experienceType: ArrayOverlap([type]),
      },
    });
    return experiences;
  }

  createExperience(body: CreateExperienceDto) {
    const experience = this.experiencesRepository.create(body);
    return this.experiencesRepository.save(experience);
  }

  async getCountsEachType() {
    const counts = {} as Record<ExperienceType, number>;

    for (const type of Object.values(ExperienceType)) {
      counts[type] = await this.experiencesRepository.count({
        where: {
          experienceType: ArrayOverlap([type]),
        },
      });
    }
    const all = await this.experiencesRepository.count();

    return {
      all,
      competition: counts[ExperienceType.COMPETITION] ?? 0,
      club: counts[ExperienceType.CLUB] ?? 0,
      contest: counts[ExperienceType.CONTEST] ?? 0,
      startup: counts[ExperienceType.STARTUP] ?? 0,
      program: counts[ExperienceType.PROGRAM] ?? 0,
    };
  }

  async updateExperience(id: number, body: UpdateExperienceDto) {
    const experience = await this.experiencesRepository.findOne({
      where: { id },
    });

    if (!experience) {
      throw new NotFoundException(`존재하지 않는 id입니다. ${id}`);
    }

    Object.assign(experience, body);
    return await this.experiencesRepository.save(experience);
  }

  async deleteExperience(id: number) {
    const experience = await this.experiencesRepository.findOne({
      where: { id },
    });

    if (!experience) {
      throw new NotFoundException(`존재하지 않는 id입니다 ${id}`);
    }

    await this.experiencesRepository.delete(id);
    return id;
  }
}
