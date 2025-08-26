// Tipos para autenticación
export const USER_ROLES = {
  ADMIN: 'admin',
  BARBERO: 'barbero',
  CLIENTE: 'cliente',
};

export const createUser = (userData) => ({
  id_usuario: userData.id_usuario,
  usuario: userData.usuario,
  correo: userData.correo,
  rol: userData.rol,
});

export const createLoginRequest = (email, password) => ({
  email,
  password,
});

