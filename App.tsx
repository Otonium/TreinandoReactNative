// Importa o componente StatusBar da biblioteca "expo-status-bar".
// StatusBar permite controlar a aparência da barra de status do celular
import { StatusBar } from 'expo-status-bar';

// Importa o StyleSheet da biblioteca React Native.
// StyleSheet permite criar e organizar estilos dos componentes.
import { StyleSheet, Text, View } from 'react-native';

// Importa o componente Login.
// "./" significa que o caminho começa na pasta onde este arquivo App.tsx está.
import Login from './src/app/login';

// Importa dois componentes da biblioteca "react-native-safe-area-context":
//
// SafeAreaProvider:
// fornece à aplicação as informações necessárias sobre a área segura
// da tela do dispositivo.
//
// SafeAreaView:
// cria uma área que respeita os espaços ocupados pelo sistema,
// como região da câmera, notch e barra inferior.
import {
  SafeAreaProvider,
  SafeAreaView
} from 'react-native-safe-area-context';

// Importa três fontes Montserrat:
//
// Montserrat_400Regular:
// versão regular da fonte Montserrat.
//
// Montserrat_600SemiBold:
// versão SemiBold da fonte Montserrat.
//
// Montserrat_700Bold:
// versão Bold da fonte Montserrat.
//
// Também importa "useFonts", que é um Hook utilizado para carregar
// as fontes antes de utilizá-las na aplicação.
import {
  Montserrat_400Regular,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  useFonts
} from '@expo-google-fonts/montserrat';

// "export default" significa que esta é a exportação principal deste arquivo.
//
// "function" cria uma função.
//
// "App" é o nome da função.
//
// Os parênteses "()" indicam que esta função não recebe parâmetros.
export default function App() {

  // "const" cria uma variável que não será reatribuída.
  //
  // "[loaded]" é uma desestruturação de array.
  //
  // O useFonts retorna um array.
  // O primeiro valor desse array informa se as fontes terminaram de carregar.
  //
  // Exemplo conceitual:
  // [true]  -> fontes carregadas
  // [false] -> fontes ainda não carregadas
  //
  // "useFonts(...)" chama o Hook responsável pelo carregamento das fontes.
  const [loaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Montserrat_700Bold

  });

  // enquanto as fontes NÃO estiverem carregadas, entra neste bloco.
  if (!loaded) {

    // Portanto, enquanto as fontes estiverem carregando,
    // a tela não mostra conteúdo deste componente.
    return null;
  }

  // Depois que as fontes terminarem de carregar,
  // o código chega ao return abaixo.
  //
  // "return" define o conteúdo que o componente App irá renderizar.
  return (

    // SafeAreaProvider é o componente externo responsável por fornecer
    // informações sobre a área segura do dispositivo.
    //
    // Ele deve envolver os componentes que precisam dessas informações.
    <SafeAreaProvider>

      // SafeAreaView cria uma área que respeita os limites seguros
      // da tela do dispositivo.
      //
      // aplica o estilo chamado "safeareaview".
      <SafeAreaView style={styles.safeareaview}>

        // StatusBar controla a aparência da barra de status do sistema.
        //
        // "style='dark'" define conteúdo escuro na barra de status.
        //
        // Exemplo:
        // números, horário e ícones aparecem escuros.
        <StatusBar style="dark" />

        // "light" faria os elementos da barra de status aparecerem claros.
        // É útil normalmente quando o fundo da barra é escuro.
        {/* <StatusBar style="light" /> */}

        // "auto" permite que a biblioteca escolha automaticamente
        // uma aparência apropriada para a barra de status.
        {/* <StatusBar style="auto" /> */}

        // Renderiza o componente Login.
        //
        // Como Login foi importado anteriormente:
        //
        // import Login from './src/app/login';
        //
        // o React Native irá executar/renderizar esse componente aqui.
        //
        // O componente Login será mostrado dentro do SafeAreaView.
        <Login />

      </SafeAreaView>

    </SafeAreaProvider>
  );
}

// "const" cria uma constante chamada "styles".
//
// StyleSheet.create() cria um objeto de estilos que será utilizado
// pelos componentes React Native.
const styles = StyleSheet.create({

  // Cria um estilo chamado "safeareaview".
  safeareaview: {

    // "flex: 1" permite que o SafeAreaView ocupe todo o espaço disponível
    // dentro do seu elemento pai.
    flex: 1,
    backgroundColor: '#F3F4F6'
  }
});