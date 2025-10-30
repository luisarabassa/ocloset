import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image, View, Text, TouchableOpacity } from "react-native";
import { colors } from "../styles/colors";
// Importação correta do router
import { router } from "expo-router"; 

// 1. Movi os dados para fora do componente.
// Isso evita que o objeto seja recriado a cada renderização.
const dados = {
  produtos: [
    {
      id: 1,
      nome: "vestido longo vermelho",
      usuario: {
        nome: "@minerva",
      },
    },
    {
      id: 2,
      nome: "vestido longo vermelho",
      usuario: {
        nome: "@minerva",
      },
    },
    {
      id: 3,
      nome: "vestido longo vermelho",
      usuario: {
        nome: "@minerva",
      },
    },
    {
      id: 4,
      nome: "vestido longo vermelho",
      usuario: {
        nome: "@minerva",
      },
    },
  ],
};

export default function Card() {
  return (
    <View className="flex-row flex-wrap">
      {dados.produtos.map((prod) => (
        <View className="w-1/2 p-2" key={prod.id}>
          <TouchableOpacity onPress={() => router.push("/detalhesProduto")}>
            <Image
              source={require("@/src/assets/vestido.png")}
              className="w-full h-48"
              resizeMode="cover"
            />
          </TouchableOpacity>
          <Text className="font-medium text-black mb-2 text-base mt-2">
            {prod.nome}
          </Text>
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <MaterialIcons
                name="person"
                size={19}
                color={colors.magenta}
                style={{ paddingRight: 1 }}
              />
              <Text className="font-body text-black">{prod.usuario.nome}</Text>
            </View>
            <Ionicons
              name="heart-outline"
              size={20}
              color={colors.magenta}
            />
          </View>
        </View>
      ))}
    </View>
  );
}