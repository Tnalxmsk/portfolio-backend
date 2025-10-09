import { PickType } from '@nestjs/mapped-types';
import { ProjectsModel } from '../entities/projects.entity';
import { ApiProperty } from '@nestjs/swagger';

export class GetAllProjectDto extends PickType(ProjectsModel, [
  'id',
  'title',
  'subTitle',
  'skills',
  'image',
]) {
  @ApiProperty({
    description: '프로젝트 ID',
    example: 1,
    required: true,
  })
  id: number;

  @ApiProperty({
    description: '프로젝트 이미지',
    example: 'https://example.com/image.jpg',
    required: false,
  })
  image: string;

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
  })
  skills: string[];
}
