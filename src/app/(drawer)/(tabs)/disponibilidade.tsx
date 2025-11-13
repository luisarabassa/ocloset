import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import Calendario from "./Calendario";
import { router } from "expo-router";

export default function Disponibilidade() {
  return (
    <View className="flex-1 bg-white">
      <View className="flex-row items-center justify-between mb-4 pl-6 pt-6">
        <Text className="text-magenta font-heading text-3xl">
          disponibilidade
        </Text>

        <TouchableOpacity onPress={() => router.back()}>
          <View className="flex-row gap-1 items-center px-7">
            <Text className="text-magenta font-medium">voltar</Text>
          </View>
        </TouchableOpacity>
      </View>

      <Text className="pl-6 text-lg">vestido longo vermelho</Text>

      <ScrollView className="flex-1">
        <View className="flex-1 pb-24">
          <View className="pt-8">
            <Calendario />
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 w-full p-4 items-center bg-white">
        <TouchableOpacity className="bg-magenta rounded-full py-3 w-1/2">
          <Text className="text-white font-heading text-lg text-center ">
            prosseguir
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
