// Importa a biblioteca React.
import React from 'react'



// Importa alguns componentes (elementos, peças, blocos, arquivo com coisas nele) prontos da biblioteca React Native.
// Cada nome entre as chaves {} representa um componente diferente.
//
// Image
// → Serve para mostrar imagens.
//
// StyleSheet
// → Serve para criar estilos (cores, tamanhos, posições, etc.).
//
// Text
// → Serve para mostrar textos na tela.
//
// View
// → Serve para criar uma área ou um bloco onde outros componentes ficam organizados.
//
// "react-native" =  biblioteca principal do React Native.
import { Image, StyleSheet, Text, View } from 'react-native'



// Cria um componente chamado "login".
//
// "export" --> poderá ser utilizado em outros arquivos.
//
// "const"
// Cria uma constante.
//
// const = variável, nome não pode ser reutilizado para guardar
// outro valor.
//
// "login"
// É o nome do componente.
//
// "()"
// Indica que esta função não recebe parâmetros (padrão, medida, modelo).
//
// "=>"
// É apenas uma forma mais curta de escrever funções.
//
// const
// - Constante
// - Valor fixo
//
// Function
// - Função
// - Método (embora método tenha um significado diferente na programação)
//
export const login = () => {
  // Tudo que estiver dentro do return será desenhado
  // (renderizado) na tela.
  //
  // Se algo estiver fora do return,
  // normalmente não aparecerá para o usuário.
  // - Entregar
  // - Comando
  // - Instrução
  return (



    // "<>" Um Fragment. Serve para agrupar vários componentes
    // sem criar uma View extra.
    //
    // Ele é invisível.
    //
    // - Agrupador
    // - Contêiner invisível

    <>
    
    
        {/*

        View - Muito importante
        A View funciona como uma área,
        uma caixa,
        um espaço de organização.

        */}
        
          {/* estilos.container
            
            "estilos" é o objeto criado mais abaixo.

            "container" é um conjunto de configurações.

            
            O React Native pega todas essas configurações
            e aplica nesta View. 
          */}

        <View style={estilos.container}>

           {/* Quadrado vermelho */}
            <View style={estilos.quadrado}/>

            {/* Retângulo vermelho */}
            <View style={estilos.retangulo}/>

            <Image source={require('../../../assets/logo.svg')} />
            {/* <Image source={require('../../../../assets/logo.svg')} /> */}
            {/* <Image source={require('../../../assets/logo.svg')} /> */}

        </View>



    </>



  )

}



// Exporta novamente o componente,
// mas agora como exportação padrão (default export).
//
// Isso permite importar este componente
// sem precisar usar chaves.
//
// Exemplo:
//
// import Login from './login'
//
// Em vez de:
//
// import { login } from './login'
//
// Sinônimos:
//
// padrão
//
// principal
//
// Antônimo:
//
// exportação nomeada
//
// Hiperônimo:
//
// exportação
//
// compartilhamento de módulo
export default login

const estilos = StyleSheet.create({
    container:{


        // Ocupa toda a tela.
        flex:1,


        // Cor do fundo.
        backgroundColor:"#d9d9d9",


        // Centraliza horizontalmente.
        alignItems:"center",


        // Começa no topo.
        justifyContent:"flex-start"

    },


    // Estilo do quadrado.
    quadrado:{


        // Largura.
        width:220,


        // Altura.
        height:220,


        // Cor.
        backgroundColor:"red",


        // Distância do topo.
        marginTop:70

    },


    // Estilo do retângulo.
    retangulo:{


        // Largura.
        width:320,


        // Altura.
        height:420,


        // Cor.
        backgroundColor:"red",


        // Espaço entre o quadrado
        // e o retângulo.
        marginTop:15

    }

})