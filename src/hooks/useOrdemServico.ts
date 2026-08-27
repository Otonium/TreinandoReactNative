import { useEffect, useState } from "react";
import { CriarOrdemServico, OrdemServico } from "../@types";
import { ordemServicoService } from "../services/ordemServicoService";
import { Alert } from "react-native";
import { api } from "../services/api";

export function useOrdemServico() {
    const [os, setOs] = useState<OrdemServico[]>([]);

    async function listarOs() {
        try {
            const dados = await ordemServicoService.listar();
            setOs(dados);
        } catch (error) {
            Alert.alert("Errisssiimooo!", "Listagem deu ruim 😥")
        }
    }

    async function cadastrarOs(dados: CriarOrdemServico){
        try {
            const novaOs = await ordemServicoService.cadastrar(dados);

            // os nova + as os antigas
            //Spread ... -> 
            setOs((antigas) => [novaOs, ...antigas])
            console.log("LOG DA REQUICAO DO USEOS"+novaOs.filaNome)
            return novaOs;

        } catch (error) {
            Alert.alert("Erro!", "Problema ao cadastrar a OS!")
        }
    }

    useEffect(() => {
        listarOs();
    }, [])

    return {
        os,
        cadastrarOs,
        listarOs
    };
}