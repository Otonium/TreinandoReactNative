import Login from "./src/pages/login/login";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Text, View } from 'react-native';

//  Cria componente principal do aplicativo: compartilha, 
//pode ser usada por outro arquivo.
//Default: principal do arquivo
export default function App() {
  return ( 
    //Protege areas com cameras frontais do celular
    <SafeAreaProvider>
      <Login />
    </SafeAreaProvider>
    
  );

  
}


