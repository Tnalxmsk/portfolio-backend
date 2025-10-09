import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setUpSwagger } from './config/swagger.config';
import { setUpPipe } from './config/pipe.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  setUpSwagger(app);
  setUpPipe(app);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
