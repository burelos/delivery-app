export interface User {
  id: number,
  correo: string,
  estado: "ACTIVO" | "DESACTIVADO",
  name: string,
  password: null,
  lastName: string,
  roles: "ADMIN_NEGOCIO" | "CLIENTE" | "ENCARGADO" | "REPARTIDOR" [],
  rolActivo?: "ADMIN_NEGOCIO" | "CLIENTE" | "ENCARGADO" | "REPARTIDOR"
}

export interface AuthResponse {
  token: string;
  user:   User;
}

export interface LoginCredentials {
  correo: string;
  password: string;
}

export interface RegisterUserData {
  correo: string;
  password: string;
  rol?: string;
  personaDTO: {
    nombre: string;
    app: string;
    apm: string;
  };
}
