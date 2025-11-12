import { colors } from "@/src/styles/colors"
import { useRouter } from "expo-router"
import { AntDesign } from "@expo/vector-icons"
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native"

export default function Perfil() {
  const router = useRouter()
  
  const usuario = {
    nome: "Minerva Zanotta Pouey",
    email: "minerva@gmail.com",
    username: "@minerva",
    foto: require("@/src/assets/minerva.png"),
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-4">
        <Text className="text-3xl font-bold text-magenta mb-4">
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
          <TouchableOpacity className="flex-row items-center mb-3 gap-1">
            <Text className="text-magenta font-subtitle text-lg">
              minhas informações
            </Text>
            <AntDesign name="arrow-right" size={13} color={colors.magenta} className="pt-[2.5px]" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center gap-1 mb-3" onPress={() => router.push("/minhasReservas")}>
            <Text className="text-magenta font-subtitle text-lg">
              minhas reservas
            </Text>
            <AntDesign name="arrow-right" size={13} color={colors.magenta} className="pt-[2.5px]" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center gap-1">
            <Text className="text-magenta font-subtitle text-lg">
              meus anúncios
            </Text>
            <AntDesign name="arrow-right" size={13} color={colors.magenta} className="pt-[2.5px]" />
          </TouchableOpacity>
        </View>
        <View className="pt-48">
          <View className="border-t border-magenta mb-4 w-52" />
          <View className="flex gap-4">
            <TouchableOpacity onPress={() => router.push("/explorar")}>
            <Text className="text-magenta font-subtitle text-lg">explorar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/favoritos")}>
            <Text className="text-magenta font-subtitle text-lg">favoritos</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/conversas")}>
            <Text className="text-magenta font-subtitle text-lg">conversas</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/config")}>
            <Text className="text-magenta font-subtitle text-lg">configurações</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/conta/login")}>
            <Text className="text-magenta font-subtitle text-lg absolute bottom-8 right-0">sair</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
          {/* <View className="flex-1 bg-pink-50 px-6 pt-10">
      <Text className="text-magenta font-heading text-3xl mb-6">entre</Text>

      <TextInput
        placeholder="nome de usuário ou e-mail"
        className="border border-magenta rounded-md px-3 py-2 mb-4"
      />

      <TextInput
        placeholder="senha"
        secureTextEntry
        className="border border-magenta rounded-md px-3 py-2 mb-6"
      />

      <TouchableOpacity className="bg-magenta rounded-full py-3 mb-4 items-center">
        <Text className="text-white font-bold text-lg">entrar</Text>
      </TouchableOpacity>

      <Text className="text-center text-magenta">
        vc ainda não tem uma conta?{"\n"}
        <Text
          className="font-bold underline"
          onPress={() => navigate("/cadastro")}
        >
          crie uma aqui
        </Text>
      </Text>
    </View> */}
    </ScrollView>
  )
}
