import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native"
import { Feather } from "@expo/vector-icons"

export default function Perfil() {
  const usuario = {
    nome: "Minerva Zanotta Pouey",
    email: "minerva@gmail.com",
    username: "@minerva",
    foto: { uri: "https://i.pinimg.com/564x/56/d3/3c/56d33c5d0cfb30c20846e15d1d692ca2.jpg" }, // pode trocar pela sua
  }

  return (
    <ScrollView className="flex-1 bg-pink-50">
      {/* HEADER */}
      <View className="bg-magenta flex-row items-center justify-between px-4 pt-10 pb-3">
        <Feather name="menu" size={28} color="#fff" />
        <Feather name="search" size={26} color="#fff" />
      </View>

      {/* CONTEÚDO */}
      <View className="px-6 py-4">
        <Text className="text-2xl font-bold text-magenta mb-4">
          oie, {usuario.username}
        </Text>

        <View className="items-center mb-4">
          <Image
            source={usuario.foto}
            className="w-24 h-24 rounded-full border-4 border-magenta mb-2"
          />
          <Text className="text-gray-700">{usuario.email}</Text>
          <Text className="text-gray-800 font-semibold">{usuario.nome}</Text>
        </View>

        {/* LINKS PRINCIPAIS */}
        <View className="mb-8">
          <TouchableOpacity className="flex-row items-center justify-between mb-3">
            <Text className="text-pink-600 font-semibold text-base">
              minhas informações →
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between mb-3">
            <Text className="text-pink-600 font-semibold text-base">
              minhas reservas →
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between">
            <Text className="text-pink-600 font-semibold text-base">
              meus anúncios →
            </Text>
          </TouchableOpacity>
        </View>

        {/* DIVISOR */}
        <View className="border-t border-pink-300 mb-4" />

        {/* MENU INFERIOR */}
        <View>
          <Text className="text-pink-600 font-semibold mb-2">explorar</Text>
          <Text className="text-pink-600 font-semibold mb-2">favoritos</Text>
          <Text className="text-pink-600 font-semibold mb-2">conversas</Text>
          <Text className="text-pink-600 font-semibold">configurações</Text>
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
