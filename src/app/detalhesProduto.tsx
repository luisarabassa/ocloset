import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native"
import { Feather } from "@expo/vector-icons"

export default function Detalhes() {
  const produto = {
    nome: "vestido longo vermelho",
    marca: "zara",
    tamanho: "m",
    local: "pelotas, areal",
    descricao:
      "vestido longo vermelho, usado pouquíssimas vezes. foi ajustado na cintura, então ele modela super o corpo. ideal para festas de dia!",
    imagem: {
      uri: "https://i.pinimg.com/736x/2a/91/ce/2a91ce050ea4e0b8d3f0b7996152ee39.jpg",
    },
    usuario: {
      nome: "@minerva",
      avatar: { uri: "https://i.pinimg.com/564x/56/d3/3c/56d33c5d0cfb30c20846e15d1d692ca2.jpg" },
      avaliacoes: 10,
      estrelas: 5,
    },
    comentarios: [
      {
        id: 1,
        nome: "@amora",
        avatar: { uri: "https://i.pinimg.com/564x/63/d2/5b/63d25b9b5f93ccf4b1b2c80b38c5e222.jpg" },
        texto: "amei o vestido, me caiu super bem!",
      },
      {
        id: 2,
        nome: "@melissa",
        avatar: { uri: "https://i.pinimg.com/564x/1d/89/53/1d89533e414f32e4fbb9cb7c1d97f24a.jpg" },
        texto: "chegou cheirosinho, muito caprichosa!",
      },
    ],
  }

  return (
    <ScrollView className="flex-1 bg-pink-50">
      {/* HEADER */}
      <View className="bg-magenta flex-row items-center justify-between px-4 pt-10 pb-3">
        <Feather name="menu" size={28} color="#fff" />
        <Feather name="search" size={26} color="#fff" />
      </View>

      {/* IMAGEM DO PRODUTO */}
      <Image source={produto.imagem} className="w-full h-96" resizeMode="cover" />

      {/* CONTEÚDO */}
      <View className="px-5 py-4">
        <View className="flex-row justify-between items-center mb-3">
          <View>
            <Text className="text-lg font-bold text-gray-900 capitalize">
              {produto.nome}
            </Text>
            <Text className="text-gray-600">{produto.tamanho} · {produto.marca}</Text>
            <Text className="text-pink-600 font-semibold">
              disponível em: {produto.local}
            </Text>
          </View>
          <Feather name="heart" size={24} color="#d63384" />
        </View>

        {/* DESCRIÇÃO */}
        <Text className="text-pink-600 font-semibold mb-1">
          descrição do produto
        </Text>
        <Text className="text-gray-700 mb-4">{produto.descricao}</Text>

        {/* USUÁRIO */}
        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center">
            <Image
              source={produto.usuario.avatar}
              className="w-10 h-10 rounded-full mr-2"
            />
            <View>
              <Text className="text-magenta font-semibold">
                {produto.usuario.nome}
              </Text>
              <Text className="text-yellow-500">
                {"★".repeat(produto.usuario.estrelas)}{" "}
                <Text className="text-gray-500 text-xs">
                  {produto.usuario.avaliacoes} avaliações
                </Text>
              </Text>
            </View>
          </View>

          <TouchableOpacity className="bg-magenta px-4 py-2 rounded-full">
            <Text className="text-white font-semibold">ver disponibilidade</Text>
          </TouchableOpacity>
        </View>

        {/* COMENTÁRIOS */}
        <View className="border-t border-pink-300 pt-3">
          <Text className="text-magenta font-bold text-lg mb-4">
            comentários
          </Text>
          {produto.comentarios.map((coment) => (
            <View key={coment.id} className="flex-row items-start mb-4">
              <Image
                source={coment.avatar}
                className="w-10 h-10 rounded-full mr-3"
              />
              <View className="flex-1">
                <Text className="text-pink-600 font-semibold">{coment.nome}</Text>
                <Text className="text-gray-700">{coment.texto}</Text>
                <Text className="text-yellow-500">★★★★★</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* BARRA INFERIOR */}
      <View className="flex-row justify-between items-center px-6 py-3 bg-magenta">
        <Feather name="home" size={24} color="#fff" />
        <Feather name="compass" size={24} color="#fff" />
        <View className="bg-white rounded-full p-3 -mt-8 shadow">
          <Feather name="plus" size={28} color="#d63384" />
        </View>
        <Feather name="message-circle" size={24} color="#fff" />
        <Feather name="user" size={24} color="#fff" />
      </View>
    </ScrollView>
  )
}
