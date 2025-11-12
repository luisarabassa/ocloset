import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native"
import { Ionicons, MaterialIcons } from "@expo/vector-icons"
import { colors } from "../../../styles/colors"
import { useRouter } from "expo-router"

export default function MinhasReservas() {
    const router = useRouter()

  return (
    <ScrollView className="flex-1 bg-white px-6">
      <Text className="text-magenta font-heading text-3xl pt-10 mb-8">
        minhas reservas
      </Text>

      <View className="flex-row bg-white rounded-2xl  mb-10">
        <View className="flex-1 pr-3 justify-between">
          <View>
            <Text className="text-lg font-subtitle text-gray-800">
              vestido longo vermelho
            </Text>
            <View className="flex-row items-center mt-1">
              <MaterialIcons
                name="person"
                size={19}
                color={colors.magenta}
                style={{ paddingRight: 1 }}
              />
              <Text className="text-gray-600">@minerva</Text>
              <Ionicons
                name="heart"
                size={16}
                color={colors.magenta}
                className="ml-11"
              />
            </View>
          </View>

          <View className="mt-4">
            <Text className="text-sm text-gray-700">
              <Text className="text-magenta">check-in:</Text> 20/09/2025
            </Text>
            <Text className="text-sm text-gray-700">
              <Text className="text-magenta">check-out:</Text> 25/09/2025
            </Text>
          </View>

          <TouchableOpacity className="bg-magenta rounded-full py-2 mt-4 items-center">
            <Text className="text-white font-semibold" onPress={() => router.push("/avaliar")}>avaliar</Text>
          </TouchableOpacity>
        </View>

        <Image
          className="rounded-sm"
          source={require("@/src/assets/vestido.png")}
        />
      </View>

      <View className="items-center">
        <View className="h-px w-80 bg-magenta my-4" />
      </View>
    </ScrollView>
  )
}
