import api from "./api";

export async function buscarInformativosById(id) {
  const response = await api.get("/informativoById",{
    params:{
        id:id
    }
  });

  return response.data;
}