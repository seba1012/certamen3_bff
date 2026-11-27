import { Controller, Get, Param } from '@nestjs/common';
import { Atencion } from '../dto/atencion';
import { AtencionesService } from './atenciones.service';
import { AtencionesMapper } from '../utils/atenciones-mapper';

// Capa de controladores: expone los endpoints REST para el cliente,
// aplicando el mapper sobre lo que entrega el servicio.
@Controller('atenciones')
export class AtencionesController {
  private readonly mapper = new AtencionesMapper();

  constructor(private readonly atencionesService: AtencionesService) {}

  // GET /atenciones -> lista simplificada (200 OK)
  @Get()
  async getAtenciones(): Promise<Atencion[]> {
    const atencionesApi = await this.atencionesService.getAtenciones();
    return atencionesApi.map((a) => this.mapper.toAtencion(a));
  }

  // GET /atenciones/:id -> detalle simplificado (200 OK) o 404 Not Found
  @Get(':id')
  async getAtencion(@Param('id') id: string): Promise<Atencion> {
    const atencionApi = await this.atencionesService.getAtencionById(id);
    return this.mapper.toAtencion(atencionApi);
  }
}
