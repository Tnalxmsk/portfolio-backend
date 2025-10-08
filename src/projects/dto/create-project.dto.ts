import { PickType } from '@nestjs/mapped-types';
import { ProjectsModel } from '../entities/projects.entity';
import { IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectDto extends PickType(ProjectsModel, [
  'title',
  'subTitle',
  'skills',
  'description',
  'keyFeatures',
  'contributionsAndRoles',
  'learned',
  'gitHubLink',
  'demoLink',
  'image',
]) {
  @ApiProperty({
    description: '프로젝트 제목',
    example: '다시온',
    required: true,
  })
  title: string;

  @ApiProperty({
    description: '프로젝트 부제',
    example:
      '2025 Kakao X Goorm 시즌톤 사장님만을 위한 단골 관리 솔루션 서비스',
    required: true,
  })
  subTitle: string;

  @ApiProperty({
    description: '프로젝트 사용 기술',
    example: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    required: true,
  })
  skills: string[];

  @ApiProperty({
    description: '프로젝트 설명',
    example:
      '다시온은 단골 고객을 체계적으로 관리하고, 고객과의 소통을 강화하여 재방문율을 높이는 솔루션입니다. 가게 운영자들은 고객의 방문 이력과 선호도를 쉽게 파악할 수 있어 맞춤형 서비스를 제공할 수 있습니다. 또한, 다양한 마케팅 도구를 통해 고객과의 관계를 강화하고, 매출 증대를 도모할 수 있습니다.',
    required: true,
  })
  description: string;

  @ApiProperty({
    description: '프로젝트 주요 기능',
    example:
      '1. 고객 관리: 고객의 방문 이력, 선호도, 연락처 등을 체계적으로 관리할 수 있습니다.\n2. 맞춤형 서비스 제공: 고객의 선호도를 기반으로 맞춤형 혜택과 서비스를 제공합니다.\n3. 마케팅 도구: SMS, 이메일 등을 통한 다양한 마케팅 캠페인을 쉽게 실행할 수 있습니다.\n4. 통계 및 분석: 고객 행동 분석을 통해 효과적인 마케팅 전략을 수립할 수 있습니다.',
    required: true,
  })
  keyFeatures: string;

  @ApiProperty({
    description: '기여도 및 역할',
    example:
      '프론트엔드 개발 및 UI/UX 디자인 담당, Next.js와 Tailwind CSS를 활용한 반응형 웹 구현',
    required: true,
  })
  contributionsAndRoles: string;

  @ApiProperty({
    description: '프로젝트를 통해 배운 점',
    example:
      'Next.js와 Tailwind CSS를 활용한 반응형 웹 개발 경험, 팀 협업 및 프로젝트 관리 능력 향상',
    required: true,
  })
  learned: string;

  @ApiProperty({
    description: '프로젝트 GitHub 링크',
    example: 'https://github.com/example/project',
    required: true,
  })
  gitHubLink: string;

  @ApiProperty({
    description: '프로젝트 데모 링크',
    example: 'https://example.com/demo',
    required: true,
  })
  demoLink: string;

  @ApiProperty({
    description: '프로젝트 이미지',
    example: 'https://example.com/image.jpg',
    required: false,
  })
  @IsOptional()
  image: string;
}
