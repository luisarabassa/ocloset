import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";

export default function Cadastro() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-white px-6 pt-10">
      <Text className="text-magenta font-heading text-3xl mb-6">
        criar conta
      </Text>

      <View className="mb-4">
        <Text className="text-magenta text-base mb-1">nome + sobrenome *</Text>
        <TextInput className="border border-magenta rounded-full px-3 py-2" />
      </View>

      <View className="mb-4">
        <Text className="text-magenta text-base mb-1">usuário *</Text>
        <TextInput className="border border-magenta rounded-full px-3 py-2" />
      </View>

      <View className="flex-row justify-between mb-4">
        <View className="w-[48%]">
          <Text className="text-magenta text-base mb-1">celular *</Text>
          <TextInput className="border border-magenta rounded-full px-3 py-2" />
        </View>
        <View className="w-[48%]">
          <Text className="text-magenta text-base mb-1">data de nasc. *</Text>
          <TextInput className="border border-magenta rounded-full px-3 py-2" />
        </View>
      </View>

      <View className="mb-4">
        <Text className="text-magenta text-base mb-1">e-mail *</Text>
        <TextInput className="border border-magenta rounded-full px-3 py-2" />
      </View>

      <View className="mb-4">
        <Text className="text-magenta text-base mb-1">
          confirme seu e-mail *
        </Text>
        <TextInput className="border border-magenta rounded-full px-3 py-2" />
      </View>

      <View className="mb-4">
        <Text className="text-magenta text-base mb-1">senha *</Text>
        <TextInput
          secureTextEntry
          className="border border-magenta rounded-full px-3 py-2"
        />
      </View>

      <View className="mb-2">
        <Text className="text-magenta text-base mb-1">
          confirme sua senha *
        </Text>
        <TextInput
          secureTextEntry
          className="border border-magenta rounded-full px-3 py-2"
        />
      </View>

      <Text className="text-[12px] text-magenta mb-4 font-light text-sm">
        sua senha deve ter 8 caracteres, sendo 1 letra minúscula, 1 letra
        maiúscula, 1 número e 1 caractere especial
      </Text>

      <View className="h-px w-full bg-pink-300 mb-5" />

      <View className="mb-4">
        <Text className="text-magenta text-base mb-1">CEP</Text>
        <TextInput className="border border-magenta rounded-full px-3 py-2" />
      </View>

      <View className="flex-row justify-between mb-4">
        <View className="w-[68%]">
          <Text className="text-magenta text-base mb-1">cidade</Text>
          <TextInput className="border border-magenta rounded-full px-3 py-2" />
        </View>
        <View className="w-[28%]">
          <Text className="text-magenta text-base mb-1">UF</Text>
          <TextInput className="border border-magenta rounded-full px-3 py-2" />
        </View>
      </View>

      <View className="mb-4">
        <Text className="text-magenta text-base mb-1">logradouro</Text>
        <TextInput className="border border-magenta rounded-full px-3 py-2" />
      </View>

      <View className="flex-row justify-between mb-4">
        <View className="w-[68%]">
          <Text className="text-magenta text-base mb-1">bairro</Text>
          <TextInput className="border border-magenta rounded-full px-3 py-2" />
        </View>
        <View className="w-[28%]">
          <Text className="text-magenta text-base mb-1">nº</Text>
          <TextInput className="border border-magenta rounded-full px-3 py-2" />
        </View>
      </View>

      <View className="mb-4">
        <Text className="text-magenta text-base mb-1">complemento</Text>
        <TextInput className="border border-magenta rounded-full px-3 py-2" />
      </View>

      <Text className="text-center text-magenta text-sm mb-6 font-light ">
        ao clicar em continuar, vc concorda com os nossos{" "}
        <Text className="font-bold">termos e condições</Text>
      </Text>

      <View className="w-full items-center mb-8">
        <TouchableOpacity
          onPress={() => router.push("/")}
          className="bg-magenta rounded-full w-56 py-3 items-center"
        >
          <Text className="text-white font-bold text-lg">continuar</Text>
        </TouchableOpacity>
      </View>

      <View className="mb-10 px-1">
        <Text className="text-magenta font-bold text-sm mb-1">
          por que queremos saber seu endereço?
        </Text>
        <Text className="text-magenta text-sm mb-4 font-light">
          para podermos personalizar nossas recomendações e te mostrar produtos
          legais pertinho de vc
        </Text>
        <Text className="text-magenta text-sm font-light">
          <Text className="font-bold">fica tranquila!</Text> seus dados estão
          seguros com a gente &lt;3
        </Text>
      </View>
    </ScrollView>
  );
}
