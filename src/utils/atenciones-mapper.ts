import { Atencion } from '../dto/atencion';
import { AtencionApi } from '../dto/atencion-api';

// Capa de transformación: el BFF NO es un passthrough.
// Reduce campos sensibles, unifica nombres, normaliza especialidad y
// calcula el copago derivado según la previsión del paciente.
export class AtencionesMapper {
  public toAtencion(api: AtencionApi): Atencion {
    const atencion = new Atencion();

    atencion.id = api?.id;
    atencion.paciente = this.formatearNombre(api?.pacienteNombre, api?.pacienteApellido);
    atencion.medico = this.formatearNombre(api?.medicoNombre, api?.medicoApellido);
    atencion.especialidad = api?.especialidad?.toLowerCase();
    atencion.fechaHora = api?.fechaHora;
    atencion.prevision = api?.prevision;
    atencion.estado = api?.estado;
    atencion.copago = this.calcularCopago(api?.prevision, api?.valorConsulta);

    // Campos descartados deliberadamente (información interna/confidencial):
    // pacienteRut, boxAtencion, observacionesInternas, sucursal, codigoArancelario,
    // valorConsulta (se reemplaza por el copago calculado).

    return atencion;
  }

  // "Constanza" + "Valenzuela" => "C. Valenzuela"
  private formatearNombre(nombre: string, apellido: string): string {
    if (!nombre || !apellido) {
      return `${nombre ?? ''} ${apellido ?? ''}`.trim();
    }
    return `${nombre.charAt(0).toUpperCase()}. ${apellido}`;
  }

  // Copago según previsión: FONASA 20%, ISAPRE 30%, PARTICULAR 100%.
  private calcularCopago(prevision: string, valorConsulta: number): number {
    const valor = valorConsulta ?? 0;

    switch ((prevision ?? '').toUpperCase()) {
      case 'FONASA':
        return Math.round(valor * 0.2);
      case 'ISAPRE':
        return Math.round(valor * 0.3);
      case 'PARTICULAR':
        return Math.round(valor * 1.0);
      default:
        return valor;
    }
  }
}
