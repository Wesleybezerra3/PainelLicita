import api from "./api";

export async function criarInformativos() {
  try {
    const response = await api.post("/informativo");
    console.log(response)
    return response.data?.data;
  } catch (error) {
    console.error("Falha ao criar informativos:", error.message);
    console.error("URL chamada:", error.config?.baseURL + error.config?.url);
    console.error(
      "Resposta do servidor:",
      error.response?.status,
      error.response?.data,
    );
    throw error;
  }
}
