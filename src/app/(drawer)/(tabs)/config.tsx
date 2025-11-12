import { colors } from "@/src/styles/colors";
import { AntDesign } from "@expo/vector-icons";
import { navigate } from "expo-router/build/global-state/routing";
import { Text, TouchableOpacity, View } from "react-native";

export default function Config() {
    return (
        <View className="flex-1 bg-white">
            <View className="px-6 py-4 flex-1">
                <Text className='text-magenta font-heading text-3xl'>
                    configurações
                </Text>
                <View className="mt-10">
                    <TouchableOpacity className="flex-row items-center mb-3 gap-1">
                        <Text className="text-magenta font-subtitle text-lg">
                            pemissões
                        </Text>
                        <AntDesign name="arrow-right" size={13} color={colors.magenta} className="pt-[2.5px]" />
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-row items-center mb-3 gap-1">
                        <Text className="text-magenta font-subtitle text-lg">
                            acessibilidade
                        </Text>
                        <AntDesign name="arrow-right" size={13} color={colors.magenta} className="pt-[2.5px]" />
                    </TouchableOpacity>
                </View>
                <View className="mt-auto mb-6">
                    <View className="border-t border-magenta mb-4 w-52" />
                    <View className="flex gap-4">
                        <TouchableOpacity onPress={() => navigate("/termos")}>
                            <Text className="text-magenta font-subtitle text-lg">termos e condições</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    )
}