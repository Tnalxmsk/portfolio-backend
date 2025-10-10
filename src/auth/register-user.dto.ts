import { PickType } from '@nestjs/mapped-types';
import { UsersModel } from '../users/entity/users.entity';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterUserDto extends PickType(UsersModel, [
  'email',
  'password',
]) {
  @ApiProperty()
  email: string;

  @ApiProperty()
  password: string;
}
