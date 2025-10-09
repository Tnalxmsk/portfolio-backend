import { BadRequestException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { SkillsModel } from './entities/skills.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateSkillDto } from './dto/create-skill.dto';
import { CategoryEnum } from './const/category.const';

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(SkillsModel)
    private readonly skillsRepository: Repository<SkillsModel>,
  ) {}

  // todo: 중복 카테고리 넣을 때 예외처리 어노테이션 만들기
  async getSkills(categories: CategoryEnum[]) {
    if (!categories) {
      return await this.skillsRepository.find();
    }
    return this.getSkillsGroupedByCategory(categories);
  }

  async saveSkill(body: CreateSkillDto) {
    const existingSkill = await this.skillsRepository.exists({
      where: { name: body.name, category: body.category },
    });

    if (existingSkill) {
      throw new BadRequestException('이미 존재하는 스킬입니다.');
    }

    const skill = this.skillsRepository.create({
      category: body.category,
      name: body.name,
    });

    return await this.skillsRepository.save(skill);
  }

  async getSkillsGroupedByCategory(categories: CategoryEnum[]) {
    const groupedSkills = await this.skillsRepository.find({
      where: categories.map((category) => ({ category })),
    });

    return groupedSkills;
  }

  async deleteSkill(id: number) {
    const existingSkill = await this.skillsRepository.findOne({
      where: { id },
    });

    if (!existingSkill) {
      throw new BadRequestException('존재하지 않는 스킬입니다.');
    }
    await this.skillsRepository.delete(id);
    return id;
  }
}
