export interface User {
  id: number;
  correo: string;
  estado: boolean;
  rol: string;
  persona?: {
    id: number;
    nombre: string;
    app: string;
    apm: string;
    telefono?: string;
    foto_path?: string;
  };
  created?: string;
  updated?: string;
}

export interface AuthResponse {
  token: string;
  user: any;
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
