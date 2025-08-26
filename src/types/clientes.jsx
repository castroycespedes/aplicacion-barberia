// Tipos para clientes
export const createCliente = (data) => ({
  nombre: data.nombre,
  apellido: data.apellido,
  tipo_identificacion: data.tipo_identificacion,
  numero_identificacion: data.numero_identificacion,
  telefono: data.telefono,
  correo: data.correo,
});

export const updateCliente = (data) => ({
  nombre: data.nombre,
  apellido: data.apellido,
  tipo_identificacion: data.tipo_identificacion,
  numero_identificacion: data.numero_identificacion,
  telefono: data.telefono,
  correo: data.correo,
});

export const TIPOS_IDENTIFICACION = [
  { value: 'CC', label: 'Cédula de Ciudadanía' },
  { value: 'CE', label: 'Cédula de Extranjería' },
  { value: 'TI', label: 'Tarjeta de Identidad' },
  { value: 'PP', label: 'Pasaporte' },
];

