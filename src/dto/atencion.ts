// Modelo del Frontend (BFF): estructura REDUCIDA y optimizada que se expone
// al cliente. Elimina información interna/confidencial y agrega valores derivados.
export class Atencion {
  id: string;
  paciente: string; // inicial del nombre + apellido, ej: "C. Valenzuela"
  medico: string; // inicial del nombre + apellido, ej: "R. Munoz"
  especialidad: string; // en minúsculas
  fechaHora: string;
  prevision: string;
  estado: string;
  copago: number; // valor estimado que paga el paciente según su previsión
}
