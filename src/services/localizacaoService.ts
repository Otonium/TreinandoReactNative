import { Localizacao } from "../@types/localizacao";
import { api } from "./api";

export const LocalizacaoService = {
    async listar(): Promise<Localizacao[]>{
        const resposta = await api.get<Localizacao[]>("Local");
        return resposta.data;
    }
}