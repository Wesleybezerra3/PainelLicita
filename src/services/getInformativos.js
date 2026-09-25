import api from "./api";

export async function buscarInformativos() {
  const response = await api.get("/informativo");

  return response.data.data;
}