import { Module } from '@nestjs/common';
import { AtencionesController } from './atenciones/atenciones.controller';
import { AtencionesService } from './atenciones/atenciones.service';

@Module({
  imports: [],
  controllers: [AtencionesController],
  providers: [AtencionesService],
})
export class AppModule {}
