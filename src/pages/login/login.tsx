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
        ///////////////////////////////////////////////////
        | View - Muito importante
        | A View funciona como uma área,
        | uma caixa,
        | um espaço de organização.
        //////////////////////////////////////////////////    
        */}
        
          {/*///////////////////////////////////////////////
          | estilos.container
          |  
          |  "estilos" é o objeto criado mais abaixo.
          |
          | "container" é um conjunto de configurações.
          |
          | 
          | O React Native pega todas essas configurações
          | e aplica nesta View. 
          ///////////////////////////////////////////////////*/}

        <View style={estilos.container}>
            {/*  Imagem do jussinha  */}
            <Image source={require('../../../assets/logo.svg')} />

            {/* Container principal */}
            <View style={estilos.retangulo}>
                <Text style={estilos.tituloContainer}>Chama jussa</Text>
                <Text style={estilos.subTituloContainer}>Gerenciamento de Ordens de Serviço</Text>
                {/*Container de campos*/}
                <View style={estilos.camposPreencher}>
                  <View style={estilos.campoEmail}>
                    <Text>E-Mail</Text>
                    <TextInput style={estilos.input} placeholder="email@email.com" />
                  </View>
                  <View style={estilos.campoSenha}>
                    <Text>Senha</Text>
                    <TextInput style={estilos.input} placeholder="Digite sua senha" secureTextEntry={true}/>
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

    tituloContainer:{

    },

    subTituloContainer:{

    },

      camposPreencher:{
      margin:10,
      alignItems: "center",
      marginTop: 20
    },

    campoEmail:{
    width:"90%",
    marginTop:20
  },

  campoSenha:{
    width:"90%",
    marginTop:15
  },

  input:{
    margin:5,
    backgroundColor:"#F3F4F6",
    borderWidth:1,
    borderColor:"DDDDDD",
    borderRadius:5,
    paddingHorizontal:12,
    height:42,
    fontSize:16
  }

})