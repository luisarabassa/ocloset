import { View, Text, Image, TouchableOpacity, ScrollView, TextInput } from "react-native"
import { Ionicons, MaterialIcons } from "@expo/vector-icons"
import { colors } from "../../../styles/colors"

export default function Avaliar() {
  return (
    <ScrollView className="flex-1 bg-white px-6">
      <Text className="text-magenta font-heading text-3xl pt-10 mb-8">
        avalie
      </Text>
      <View className="flex-row bg-white -lg p-3">
        <View className="flex-1 justify-between pr-3">
          <View className="flex-row items-center mt-32">
            <MaterialIcons
              name="person"
              size={19}
              color={colors.magenta}
              style={{ paddingRight: 1 }}
            />
            <Text className="text-gray-600">@minerva</Text>
          </View>
          <Text className="text-lg text-gray-800">vestido longo vermelho</Text>
        </View>
        <Image
          className="rounded-sm w-32 h-48"
          source={require("@/src/assets/vestido.png")}
        />
      </View>
      <View className="mt-8 px-4">
        <View className="flex-row items-center justify-between mb-6">
            <Text className="text-lg text-gray-800">
                quantas estrelas valeu?
            </Text>
            <View className="flex-row">
                {Array.from({ length: 5 }).map((_, index) => (
                    <TouchableOpacity key={index} className="pl-1">
                        <Ionicons 
                            name="star-outline" 
                            size={28}
                            color={colors.magenta}
                        />
                    </TouchableOpacity>
                ))}
            </View>
        </View>
        <Text className="text-lg text-gray-800 mb-4">
            adicione fotos ou vídeos:
        </Text>
        <View className="flex-row justify-start gap-4 mb-8">
            <TouchableOpacity 
                className="border-2 border-magenta rounded-lg items-center justify-center p-6"
                style={{ width: 140, height: 100 }}
            >
                <MaterialIcons 
                    name="insert-photo" 
                    size={40} 
                    color={colors.magenta}
                />
            </TouchableOpacity>
            <TouchableOpacity 
                className="border-2 border-magenta rounded-lg items-center justify-center p-6"
                style={{ width: 140, height: 100 }}
            >
                <MaterialIcons 
                    name="videocam" 
                    size={40} 
                    color={colors.magenta}
                />
            </TouchableOpacity>
        </View>
        <Text className="text-lg text-gray-800 mb-2">
          como foi a sua experiência com{" "}
          <Text className="font-bold text-magenta">@minerva</Text>?
        </Text>
        <View
          className="border-2 border-magenta rounded-lg p-3" 
          style={{ height: 120 }} 
        >
          <TextInput
            placeholder="conta pra gente"
            placeholderTextColor={colors.magenta} 
            className="text-gray-800 text-base"
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top" 
          />
        </View>
        <TouchableOpacity className="mt-4 bg-magenta p-3 rounded-lg items-center">
          <Text className="text-white font-bold">enviar</Text>
        </TouchableOpacity>
        
      </View>
    </ScrollView>
  )
}