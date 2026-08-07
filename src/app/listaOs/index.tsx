// "import" = Aqui estamos trazendo o componente "Text" 
// para poder usar ele neste arquivo.
//
// "Text" = componente do React Native usado para mostrar texto na tela.
// Sem esse import, o <Text> abaixo não seria reconhecido.
import { Text } from "react-native"


// "export" = disponibiliza alguma coisa para outros arquivos poderem importar.
//
// "const" = cria um um nome que recebe um valor e não muda.
//
// "ListaOs" = nome que demos para o componente.
//
// "() =>" = função escrita usando a chamada "arrow function".
// "()" = indica que a função não está recebendo nenhum parâmetro.
// "=>" = indica o começo do que a função vai executar.
//
// Essa linha criaria um componente chamado ListaOs.

// export const ListaOs = () => {


// "export default" = diz que este é o principal item que este arquivo
// está disponibilizando para outros arquivos.
// "ListaOs" = nome da função.
//
// "()" = significa que a função não recebe nenhum parâmetro.
//
// Aqui estamos criando um componente React chamado ListaOs.
export default function ListaOs(){


  // função vai devolver uma parte da interface.
  //
  // No React/React Native, o return normalmente contém o que deve
  // aparecer na tela.
  //
  // "(" = abre um grupo de conteúdo que será mostrado.
  return (


    // Coloca texto na tela.
    <Text>Tela de listagem</Text>


  )
  

}