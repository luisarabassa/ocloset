import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native"

export default function Perfil() {
  const usuario = {
    nome: "Minerva Zanotta Pouey",
    email: "minerva@gmail.com",
    username: "@minerva",
    foto: require("@/src/assets/minerva.png"),
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-4">
        <Text className="text-2xl font-bold text-magenta mb-4">
          oie, {usuario.username}
        </Text>

        <View className="flex-row mb-8">
          <Image
            source={usuario.foto}
            className="w-24 h-24 rounded-full"
          />
          <View className="gap-1 pl-3 pt-5">
            <Text className="text-magenta font-medium">{usuario.email}</Text>
            <Text className="text-magenta font-medium">{usuario.nome}</Text>
          </View>
        </View>

        <View className="mb-8">
          <TouchableOpacity className="flex-row items-center justify-between mb-3">
            <Text className="text-magenta font-subtitle text-base">
              minhas informações →
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between mb-3">
            <Text className="text-magenta font-subtitle text-base">
              minhas reservas →
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between">
            <Text className="text-magenta font-subtitle text-base">
              meus anúncios →
            </Text>
          </TouchableOpacity>
        </View>
        <View className="mt-64">
          <View className="border-t border-pink-300 mb-4 w-60" />
          <View>
            <Text className="text-magenta font-subtitle mb-2">explorar</Text>
            <Text className="text-magenta font-subtitle mb-2">favoritos</Text>
            <Text className="text-magenta font-subtitle mb-2">conversas</Text>
            <Text className="text-magenta font-subtitle">configurações</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
