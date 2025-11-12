import { colors } from "@/src/styles/colors"
import { router, useRouter } from "expo-router"
import { AntDesign } from "@expo/vector-icons"
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native"

export default function Config() {
  return (
    <View className="flex-1 bg-white">
      <Text className="text-magenta font-heading text-3xl pl-12 pt-4">
        configurações
      </Text>

      <TouchableOpacity className="flex-row items-center mb-3 gap-1 pl-6 pt-10 ">
        <Text className="text-magenta text-lg font-light">permissões</Text>
        <AntDesign
          name="arrow-right"
          size={13}
          color={colors.magenta}
          className="pt-[2.5px]"
        />
      </TouchableOpacity>
      <TouchableOpacity className="flex-row items-center mb-3 gap-1 pl-6 pt-2 ">
        <Text className="text-magenta e text-lg font-light">acessibilidade</Text>
        <AntDesign
          name="arrow-right"
          size={13}
          color={colors.magenta}
          className="pt-[2.5px]"
        />
      </TouchableOpacity>

   <View className="pt-96 pl-6 ">
          <View className="border-t border-magenta mb-4 w-52" />
          <View className="flex gap-4">
            <TouchableOpacity onPress={() => router.push("/termos")}>
            <Text className="text-magenta text-lg font-light">termos e condições</Text>
            </TouchableOpacity>
            
          </View>
        </View>
    </View>
  );
}