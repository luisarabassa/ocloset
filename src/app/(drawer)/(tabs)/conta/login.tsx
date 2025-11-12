import { View, Text, TextInput, TouchableOpacity } from "react-native"
import { useRouter } from "expo-router"

export default function Login() {
  const router = useRouter()

  return (
    <View className="flex-1 bg-white px-6 justify-center">
      <Text className="text-magenta font-heading text-3xl mb-6 absolute top-10 left-6">entre</Text>
      
      <View>
        <Text className="text-magenta font-medium mb-2 pl-1">nome de usuário ou email</Text>
        <TextInput className="border border-magenta rounded-full px-3 py-2 mb-4"/>
      </View>
      
      <View>
      <Text className="text-magenta font-medium mb-2 pl-1">senha</Text>
      <TextInput className="border border-magenta rounded-full px-3 py-2 mb-6"/>
      </View>

      <View className="w-full items-center">
      <TouchableOpacity className="bg-magenta w-56 rounded-full py-3 mb-4 items-center">
        <Text className="text-white font-bold text-lg">entrar</Text>
      </TouchableOpacity>
      </View>

      <Text className="text-center font-light">
        vc ainda não tem uma conta?{"\n"} não tem problema!{"\n"}
        <Text
          className="font-bold underline text-magenta"
          onPress={() => router.push("/conta/cadastro")}
        >
          crie uma aqui
        </Text>
      </Text>
    </View>
  )
}
