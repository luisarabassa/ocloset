import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { navigate } from "expo-router/build/global-state/routing";


export default function Cadastro() {
  return (
    <ScrollView className="flex-1 bg-pink-50 px-6 pt-10">
      <Text className="text-magenta font-heading text-3xl mb-6">criar conta</Text>

      {[
        "nome + sobrenome *",
        "usuário *",
        "celular *",
        "data de nasc. *",
        "e-mail *",
        "confirme seu e-mail *",
        "senha *",
        "confirme sua senha *",
        "CEP",
        "cidade",
        "UF",
        "logradouro",
        "bairro",
        "nº",
        "complemento",
      ].map((label, i) => (
        <TextInput
          key={i}
          placeholder={label}
          className="border border-magenta rounded-md px-3 py-2 mb-4"
          secureTextEntry={label.toLowerCase().includes("senha")}
        />
      ))}

      <Text className="text-xs text-magenta mb-4">
        sua senha deve ter 8 caracteres, sendo 1 letra minúscula, 1 maiúscula, 1 número e 1 caractere especial.
      </Text>

      <TouchableOpacity
        onPress={() => navigate("/termos")}
        className="bg-magenta rounded-full py-3 mb-6 items-center"
      >
        <Text className="text-white font-bold text-lg">continuar</Text>
      </TouchableOpacity>

      <View className="mb-10">
        <Text className="text-magenta text-sm mb-1">
          ao clicar em continuar, vc concorda com nossos termos e condições.
        </Text>
        <Text className="text-magenta text-sm">
          fica tranquila! seus dados estão seguros com a gente 💖
        </Text>
      </View>
    </ScrollView>
  );
}
