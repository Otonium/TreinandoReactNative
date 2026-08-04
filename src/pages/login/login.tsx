// Importa a biblioteca React.
import React from 'react'



// Importa componentes (elementos, peças, blocos, arquivo com coisas nele) prontos da biblioteca React Native.
// Cada nome entre as chaves {} representa um componente diferente. Imagem, Estilo (cores, formas), Texto
//
// View
// → Serve para criar uma área ou um bloco
//
// "react-native" =  biblioteca principal do React Native.
import { Image, StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native'


//===============================================================================
                       
//                                ELEMENTOS

//===============================================================================
// Cria um componente chamado "login".
//
// "export" --> utilizado em outros arquivos.
//
// const = uma variável que não varia, nome não pode ser reutilizado para guardar
// outro valor.
// "()"
// Indica que esta função não recebe parâmetros (padrão, medida, modelo).
//
// "=>"
// Forma mais curta de escrever funções.
//
// const
// - Constante
// - Valor fixo
//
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



    // O elemento "<>" do codigo é Um Fragment. Serve para agrupar vários componentes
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

           {/* Quadrado vermelho --> Mudar para branco */}
            {/* <View style={estilos.quadrado}/> */}

            <Image source={require('../../../assets/logo.svg')} />
            {/* <Image source={require('../../../../assets/logo.svg')} /> */}
            {/* <Image source={require('../../../assets/logo.svg')} /> */}

            {/* Retângulo vermelho --> Mudar para branco */}
            <View style={estilos.retangulo}>
                <Text>Chama jussa</Text>
                <Text>Gerenciamento de Ordens de Serviço</Text>
                <View style={estilos.camposPreencher}>
                  <View style={estilos.campoEmail}>
                    <Text>E-Mail</Text>
                    <TextInput/>
                  </View>
                  <View style={estilos.campoSenha}>
                    <Text>Senha</Text>
                    <TextInput/>
                  </View>
                </View>
            </View>

            

        </View>



    </>



  )

}


//======================================================================
                   
//                                  ESTILOS

//======================================================================
// Exporta novamente o componente,
// mas agora como exportação padrão (default export).
//
// Isso permite importar este componente
// sem precisar usar chaves.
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


    // // Estilo do quadrado.
    // quadrado:{


    //     // Largura.
    //     width:220,


    //     // Altura.
    //     height:220,


    //     // Cor.
    //     backgroundColor:"white",


    //     // Distância do topo.
    //     marginTop:70

    // },

    camposPreencher:{
        margin:10,
        backgroundColor:"red"
    },

    // Estilo do retângulo.
    retangulo:{


        // Largura.
        width:320,


        // Altura.
        height:420,


        // Cor.
        backgroundColor:"white",


        // Espaço entre o quadrado
        // e o retângulo.
        marginTop:15

    },

    campoEmail:{
    width:"90%",
    marginTop:20
},

campoSenha:{
    width:"90%",
    marginTop:15
}

})