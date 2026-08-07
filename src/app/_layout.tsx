// "{ Stack }" = estamos pegando especificamente o componente chamado Stack.
// "expo-router" = pacote que fornece o sistema de rotas/navegação
// usado neste projeto.
import { Stack } from "expo-router"


// "export" = permite que outro arquivo use o que foi criado aqui.
//
// "default" = diz que este é o principal item exportado deste arquivo.

export default function RootLayout() {


  // "return" = devolve o conteúdo que o componente vai mostrar/executar.
  // O RootLayout vai devolver um Stack.
  return (


    // <Stack> = abre o componente Stack.   
    // Stack = sistema de navegação em formato de pilha de telas.
    // As telas podem ser colocadas dentro dele através de <Stack.Screen>.
    <Stack>


      {/* 
        Esse é um comentário JSX.

        "Stack.Screen" representa uma tela/rota que será configurada
        dentro do Stack.

        "name" = informa o nome/caminho da rota.

        "options" = configurações dessa tela.
      */}


      <Stack.Screen
        name="login/index"
        options={{
          title: "login",
          headerShown: false
        }}
      />


      {/*
        Segundo Stack.Screen.

        name="listaOs/index"
        = informa a rota da tela de lista de OS.

        No seu projeto, isso corresponde a:

        app/
        └── listaOs/
            └── index.tsx

        title: "Lista de OS"
        = define o título dessa tela.
      */}
      <Stack.Screen
        name="listaOs/index"
        options={{
          title: "Lista de OS"
        }}
      />


    {/* Fecha o componente Stack. */}
    </Stack>


  // Fecha o conteúdo do return.
  )


// Fecha a função RootLayout.
}