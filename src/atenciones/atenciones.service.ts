import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionApi } from '../dto/atencion-api';

// Capa de servicios: encapsula el consumo de la API simulada en Mockoon
// (puerto 3001) con Axios y captura de excepciones.
@Injectable()
export class AtencionesService {
  private readonly apiUrl = 'http://localhost:3001/api/atenciones';

  async getAtenciones(): Promise<AtencionApi[]> {
    try {
      const respuesta = await axios.get<AtencionApi[]>(this.apiUrl);
      return respuesta.data;
    } catch {
      // Servicio caído o error interno del backend central => 500 controlado.
      throw new InternalServerErrorException(
        'No fue posible obtener las atenciones desde el sistema central',
      );
    }
  }

  async getAtencionById(id: string): Promise<AtencionApi> {
    try {
      const respuesta = await axios.get<AtencionApi>(`${this.apiUrl}/${id}`);
      return respuesta.data;
    } catch (error) {
      // Si el mock responde 404, propagamos un 404 semántico.
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundException('Atención médica no encontrada');
      }
      // Cualquier otra falla (servicio caído, 500, etc.) => 500 controlado.
      throw new InternalServerErrorException(
        'No fue posible obtener la atención desde el sistema central',
      );
    }
  }
}
