import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SkillsModule } from './skills/skills.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommonModule } from './common/common.module';
import { SkillsModel } from './skills/entities/skills.entity';
import { ProjectsModule } from './projects/projects.module';
import { ProjectsModel } from './projects/entities/projects.entity';
import { UsersModule } from './users/users.module';
import { UsersModel } from './users/entity/users.entity';
import { ExperiencesModule } from './experiences/experiences.module';
import { ExperiencesModel } from './experiences/entities/experiences.dto';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'postgres',
      entities: [SkillsModel, ProjectsModel, UsersModel, ExperiencesModel],
      // nest.js에서 db를 자동으로 생성해줌
      // 개발 환경에서는 true가 좋으나
      // 프로덕션 환경에서는 false가 좋음
      synchronize: true,
    }),
    SkillsModule,
    CommonModule,
    ProjectsModule,
    UsersModule,
    ExperiencesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
