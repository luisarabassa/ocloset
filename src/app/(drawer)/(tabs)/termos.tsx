import { navigate } from "expo-router/build/global-state/routing";
import { Text, ScrollView, TouchableOpacity, View } from "react-native";

export default function Termos() {
    return (
        <ScrollView className='flex-1 bg-white'>
            <View className="px-7 py-5">
                <View className='flex-row items-center justify-between mb-4'>
                    <Text className='text-magenta font-heading text-3xl'>
                        termos e condições
                    </Text>
                    <TouchableOpacity onPress={() => navigate("/config")}>
                        <View className='flex-row gap-1 items-center pt-1'>
                            <Text className='text-magenta font-medium'>
                                voltar
                            </Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView >
    );
}
