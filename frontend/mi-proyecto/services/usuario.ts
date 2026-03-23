import{api} from "./api";

interface Usuario {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  edad: number;
}

export interface CreateUsuarioData {
  nombre: string;
  email: string;
  telefono: string;
  edad: number;
}

export const getUsuarios = async (): Promise<Usuario[]> => {
  const response = await api.get("/usuarios");
  return response.data;
};

export const getUsurioId = async (id: number): Promise<Usuario> => {
  const response = await api.get(`/usuarios/${id}`);
  return response.data;
}

export const createUsuario = async (data: CreateUsuarioData): Promise<Usuario> => {
  const response = await api.post("/usuarios", data);
  return response.data;
};

export const updateUsuario = async (id: number, data: CreateUsuarioData): Promise<Usuario> => {
  const response = await api.put(`/usuarios/${id}`, data);
  return response.data;
};

export const deleteUsuario = async (id: number): Promise<void> => {
  await api.delete(`/usuarios/${id}`);
};