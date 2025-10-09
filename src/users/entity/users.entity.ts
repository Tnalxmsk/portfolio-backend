import { Column, Entity } from 'typeorm';
import { BaseModel } from '../../common/entities/base.entity';
import { IsEmail, IsString } from 'class-validator';

@Entity()
export class UsersModel extends BaseModel {
  @Column()
  @IsString()
  name: string;

  @Column()
  @IsEmail()
  email: string;

  @Column()
  @IsString()
  phoneNumber: string;

  @Column()
  @IsString()
  address: string;
}
