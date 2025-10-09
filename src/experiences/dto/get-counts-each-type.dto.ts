import { ApiProperty } from '@nestjs/swagger';

export class GetCountsEachTypeDto {
  @ApiProperty()
  all: number;

  @ApiProperty()
  competition: number;

  @ApiProperty()
  club: number;

  @ApiProperty()
  contest: number;

  @ApiProperty()
  startup: number;

  @ApiProperty()
  program: number;
}
