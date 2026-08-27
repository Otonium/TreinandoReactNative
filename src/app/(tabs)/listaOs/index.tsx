import { FlatList, Pressable, Text, TouchableOpacity, View } from "react-native"
import { styles } from "./listaOs.styles"
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../../../components/footer/Footer";
import CardOs from "../../../components/cardOs";
import { useOrdemServico } from "../../../hooks/useOrdemServico";
import { OrdemServico } from "../../../@types";
import { useAuth } from "../../../contexts/AuthContext";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";

// const ordens = [
//   {
//     id: "1",
//     numero: "OS-001",
//     status: "Aberta",
//     titulo: "Vazamento hidráulico no Bloco B",
//     descricao:
//       "Há um vazamento constante de água por baixo da pia do banheiro masculino do segundo andar...",
//   },
//   {
//     id: "2",
//     numero: "OS-002",
//     status: "Em Andamento",
//     titulo: "Computador sem internet",
//     descricao:
//       "O computador do laboratório 4 não está conseguindo acessar a internet.",
//   },
//   {
//     id: "3",
//     numero: "OS-003",
//     status: "Concluída",
//     titulo: "Projetor queimado",
//     descricao:
//       "Foi realizada a troca da lâmpada do projetor.",
//   },
//   {
//     id: "4",
//     numero: "OS-003",
//     status: "Concluída",
//     titulo: "Projetor queimado",
//     descricao:
//       "Foi realizada a troca da lâmpada do projetor.",
//   },
//   {
//     id: "5",
//     numero: "OS-003",
//     status: "Concluída",
//     titulo: "Projetor queimado",
//     descricao:
//       "Foi realizada a troca da lâmpada do projetor.",
//   },
//   {
//     id: "6",
//     numero: "OS-003",
//     status: "Concluída",
//     titulo: "Projetor queimado",
//     descricao:
//       "Foi realizada a troca da lâmpada do projetor.",
//   },
//   {
//     id: "7",
//     numero: "OS-003",
//     status: "Concluída",
//     titulo: "Projetor queimado",
//     descricao:
//       "Foi realizada a troca da lâmpada do projetor.",
//   },
//   {
//     id: "8",
//     numero: "OS-003",
//     status: "Concluída",
//     titulo: "Projetor queimado",
//     descricao:
//       "Foi realizada a troca da lâmpada do projetor.",
//   },
// ];

// export const ListaOs = () => {
export default function ListaOs() {

  const {usuario} = useAuth();

  const {os, listarOs} = useOrdemServico();
// O problema do useEffect comum: Só executa quando a tela "nasce" pela primeira vez. Se você for para o formulário de cadastro, criar uma OS e voltar para a listagem, o useEffect não roda de novo porque a tela já estava montada.

// O que o useFocusEffect faz: Executa toda vez que a tela ganha o foco (quando o usuário entra ou volta para ela). É o hook ideal para atualizar listas, recarregar dados ou reiniciar animações.
useFocusEffect(
    // O que ele faz: O useCallback "guarda na memória" (memoriza) a definição da função e só a recria se alguma variável do array de dependências mudar.
    
    // Por que usar junto com useFocusEffect? O useFocusEffect exige que a função passada para ele seja estável. Se você passar uma função sem useCallback, ela será recriada a cada render, disparando o efeito em um loop constante.
    useCallback(() => {
      listarOs();
    }, [])
  );
  
  return (
    <SafeAreaView style={styles.safearea}>
      <View style={styles.container}>
        <View style={styles.superior}>
          <View>
            <Text style={styles.titulo}>Olá, {usuario?.nome}</Text>
            <Text style={styles.titulo_lista}>Minhas OSs</Text>
          </View>
        </View>
        <View style={styles.filtros}>
          <Pressable style={styles.filterbtn}>
            <Text style={styles.filterbtntxt}>Todos</Text>
          </Pressable>
          <Pressable style={styles.filterbtn}>
            <Text style={styles.filterbtntxt}>Aberto</Text>
          </Pressable>
          <Pressable style={styles.filterbtn}>
            <Text style={styles.filterbtntxt}>Em Andamento</Text>
          </Pressable>
          <Pressable style={styles.filterbtn}>
            <Text style={styles.filterbtntxt}>Concluídas</Text>
          </Pressable>
        </View>
        <FlatList
          data={os}
          keyExtractor={(item) => String(item.osId)}
          // keyExtractor={(item: OrdemServico) => String(item.osId)}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            //card:
            <CardOs 
            numOs={item.osId}
            status={item.statusNome}
            titulo={item.nomeItem}
            descricao={item.descricao}/>
          )}
        />
      </View>
      {/* <Footer /> */}
    </SafeAreaView>
  )
}