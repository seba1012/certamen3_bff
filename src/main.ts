import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Habilita CORS para permitir peticiones desde clientes web.
  app.enableCors();
  // El BFF se expone en el puerto 3000.
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
