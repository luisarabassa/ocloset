import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { colors } from "../../../styles/colors"

export default function Detalhes() {
  const produto = {
    nome: "vestido longo vermelho",
    marca: "zara",
    tamanho: "m",
    local: "pelotas, areal",
    descricao:
      "vestido longo vermelho, usado pouquíssimas vezes. foi ajustado na cintura, então ele modela super o corpo. ideal para festas de dia!",
    usuario: {
      nome: "@minerva",
      avatar: require("@/src/assets/minerva.png"),
      avaliacoes: 10,
      estrelas: 5,
    },
    comentarios: [
      {
        id: 1,
        nome: "@amora",
        avatar: require("@/src/assets/amora.png"),
        texto: "amei o vestido, me caiu super bem!",
      },
      {
        id: 2,
        nome: "@melissa",
        avatar: require("@/src/assets/melissa.png"),
        texto: "chegou cheirosinho, muito caprichosa!",
      },
    ],
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <Image source={require("@/src/assets/vestido.png")} className="w-full h-96" resizeMode="cover" />
      <View className="px-5 py-4">
        <View className="mb-3">
          <View>
            <View className="flex-row justify-between">
              <Text className="text-lg font-bold text-black">
                {produto.nome}
              </Text>
              <Ionicons
                name="heart-outline"
                size={25}
                color={colors.magenta}
                style={{ paddingRight: 3 }}
              />
            </View>
            <Text className="text-black">{produto.tamanho} · {produto.marca}</Text>
            <View className="flex-row gap-1">
              <Text className="text-magenta font-medium">
                disponível em:
              </Text>
              <Text className="text-black font">
                {produto.local}
              </Text>
            </View>
          </View>
        </View>

        <Text className="text-magenta font-medium">
          descrição do produto
        </Text>
        <Text className="text-black mb-4">{produto.descricao}</Text>

        <View className="flex-row items-center justify-around mb-6 mt-4">
          <View className="flex items-center">
            <Image
              source={produto.usuario.avatar}
              className="w-20 h-20 rounded-full mr-2"
            />
            <View>
              <Text className="text-magenta font-semibold">
                {produto.usuario.nome}
              </Text>
              <View className="flex">
                <Text className="text-yellow-500">
                  {"★".repeat(produto.usuario.estrelas)}{" "}
                </Text>
                <Text className="text-black text-xs">
                  {produto.usuario.avaliacoes} avaliações
                </Text>
              </View>
            </View>
          </View>

          <TouchableOpacity className="bg-magenta px-4 py-2 rounded-full">
            <Text className="text-white font-semibold">ver disponibilidade</Text>
          </TouchableOpacity>
        </View>
        <View className="items-center">
          <View className="h-px w-80 bg-magenta my-4" />
        </View>
        <View className="mx-4 pt-1">

          <Text className="text-magenta font-heading text-2xl mb-4">
            comentários
          </Text>
          <View className="mx-1">
            {produto.comentarios.map((coment) => (
              <View key={coment.id} className="flex-row items-start mb-4">
                <Image
                  source={coment.avatar}
                  className="w-16 h-16 rounded-full mr-3"
                />
                <View className="flex">
                  <Text className="text-magenta font-subtitle">{coment.nome}</Text>
                  <Text className="text-black">{coment.texto}</Text>
                  <Text className="text-yellow-500">★★★★★</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
