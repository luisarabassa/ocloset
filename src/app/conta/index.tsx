import { View, Text, TextInput, TouchableOpacity } from "react-native"
import { useRouter } from "expo-router"

//COLOCAR NO MENU LATERAL
//<TouchableOpacity onPress={() => router.push("/conta")}>
  //<Text className="text-white text-lg">conta</Text>
//</TouchableOpacity>


export default function Conta() {
  const router = useRouter()

  return (
    <View className="flex-1 bg-pink-50 px-6 pt-10">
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
          onPress={() => router.push("/conta/cadastro")}
        >
          crie uma aqui
        </Text>
      </Text>
    </View>
  );
}
