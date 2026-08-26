import { useEffect, useState } from "react";
import { Localizacao } from "../@types/localizacao";
import { LocalizacaoService } from "../services/localizacaoService";

export function useLocalizacao(){
    const[local, setLocal] = useState<Localizacao[]>([]);

    async function carregarLocais(){
        try {
            const dados = await LocalizacaoService.listar();
            setLocal(dados);
        } catch (error) {
            console.error('Erro ao carregar locais:', error)
        }
    }

    useEffect(() =>{
        carregarLocais();
    }, [])

    return local;

}