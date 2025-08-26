// Tipos para barberos
export const createBarbero = (data) => ({
  nombre: data.nombre,
  apellido: data.apellido,
  telefono: data.telefono,
  tipo_identificacion: data.tipo_identificacion,
  numero_identificacion: data.numero_identificacion,
  correo: data.correo,
  especialidad: data.especialidad,
});

export const updateBarbero = (data) => ({
  nombre: data.nombre,
  apellido: data.apellido,
  telefono: data.telefono,
  tipo_identificacion: data.tipo_identificacion,
  numero_identificacion: data.numero_identificacion,
  correo: data.correo,
  especialidad: data.especialidad,
});

export const TIPOS_IDENTIFICACION = [
  { value: 'CC', label: 'Cédula de Ciudadanía' },
  { value: 'CE', label: 'Cédula de Extranjería' },
  { value: 'TI', label: 'Tarjeta de Identidad' },
  { value: 'PP', label: 'Pasaporte' },
];

