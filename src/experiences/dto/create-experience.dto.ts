import { OmitType } from '@nestjs/mapped-types';
import { ExperiencesModel } from '../entities/experiences.dto';
import { ApiProperty } from '@nestjs/swagger';
import { ExperienceType } from '../const/experienceType.const';
import { IsOptional } from 'class-validator';

export class CreateExperienceDto extends OmitType(ExperiencesModel, [
  'id',
  'createdAt',
  'updatedAt',
]) {
  @ApiProperty({
    description: '제목',
    example: 'SOPT 37기 web 파트',
    required: true,
  })
  title: string;

  @ApiProperty({
    description: '기관명',
    example: 'SOPT',
    required: true,
  })
  organization: string;

  @ApiProperty({
    description: '활동 내용',
    example: '37기 SOPT web 파트 YB로 활동중입니다.',
    required: true,
  })
  description: string;

  @ApiProperty({
    description: '시작 날짜',
    example: '2025-09',
    required: true,
  })
  startDate: string;

  @ApiProperty({
    description: '종료 날짜',
    example: '2025-12',
    required: false,
  })
  @IsOptional()
  endDate: string;

  @ApiProperty({
    description: '활동 장소',
    example: '대학교',
    required: true,
  })
  location: string;

  @ApiProperty({
    description: '성취 내용',
    example: 'React 심화 학습 및 공유',
    required: true,
  })
  achievement: string;

  @ApiProperty({
    enum: Object.values(ExperienceType),
    isArray: true,
    example: [ExperienceType.CLUB],
  })
  experienceType: ExperienceType[] = [];

  @ApiProperty({
    example: ['react', 'nextjs', '팀장'],
  })
  tags: string[];
}
