export interface User {
  id: number,
  correo: string,
  estado: "ACTIVO" | "DESACTIVADO",
  name: string,
  password: null,
  lastName: string,
  roles: "CLIENTE"[]
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  correo: string;
  password: string;
  origin: "DELIVERY_APP"
}

export interface RegisterUserData {
  correo: string;
  password: string;
  nombre: string;
  app: string;
  apm: string;
}

export enum ObjetivoCode {
    RECOVERY_PASSWORD,
    CREATE_ACCOUNT
}
