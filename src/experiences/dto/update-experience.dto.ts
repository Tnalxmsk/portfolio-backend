import { PartialType } from '@nestjs/mapped-types';
import { ExperiencesModel } from '../entities/experiences.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';
import { ExperienceType } from '../const/experienceType.const';

export class UpdateExperienceDto extends PartialType(ExperiencesModel) {
  @ApiProperty({
    description: '제목',
    example: 'SOPT 37기 web 파트',
  })
  @IsOptional()
  title?: string;

  @ApiProperty({
    description: '기관명',
    example: 'SOPT',
  })
  @IsOptional()
  organization?: string;

  @ApiProperty({
    description: '활동 내용',
    example: '37기 SOPT web 파트 YB로 활동중입니다.',
  })
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: '시작 날짜',
    example: '2025-09',
  })
  @IsOptional()
  startDate?: string;

  @ApiProperty({
    description: '종료 날짜',
    example: '2025-12',
  })
  @IsOptional()
  endDate?: string;

  @ApiProperty({
    description: '활동 장소',
    example: '대학교',
  })
  @IsOptional()
  location?: string;

  @ApiProperty({
    description: '성취 내용',
    example: 'React 심화 학습 및 공유',
  })
  @IsOptional()
  achievement?: string;

  @ApiProperty({
    enum: Object.values(ExperienceType),
    isArray: true,
    example: [ExperienceType.CLUB],
  })
  @IsOptional()
  experienceType?: ExperienceType[] = [];

  @ApiProperty({
    example: ['react', 'nextjs', '팀장'],
  })
  @IsOptional()
  tags?: string[];
}
