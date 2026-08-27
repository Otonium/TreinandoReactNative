import { useEffect, useState } from "react";
import { Fila } from "../@types/fila";
import { FilaService } from "../services/filaService";

export function useFila(){
    const[fila, setFila] = useState<Fila[]>([]);

    async function carregarItensFila(){
        try {
            const dados = await FilaService.listar();
            setFila(dados);
            console.log(dados)
        } catch (error) {
            console.error('Erro ao carregar itens da fila:', error)
        }
    }

    useEffect(() =>{
        carregarItensFila();
    }, [])

    return fila;

}