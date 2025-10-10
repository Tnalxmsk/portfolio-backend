import { Column, Entity } from 'typeorm';
import { BaseModel } from '../../common/entities/base.entity';
import { IsEmail, IsString } from 'class-validator';
import { Exclude } from 'class-transformer';

@Entity()
export class UsersModel extends BaseModel {
  @Column({
    nullable: true,
  })
  @IsString()
  name: string;

  @Column()
  @IsEmail()
  email: string;

  @Column()
  @IsString()
  @Exclude({
    toPlainOnly: true,
  })
  password: string;

  @Column({
    nullable: true,
  })
  @IsString()
  phoneNumber: string;

  @Column({
    nullable: true,
  })
  @IsString()
  address: string;
}
