import { Text, View } from "react-native";

export default function Favoritos() {
    return (
        <View className="flex-row gap-2">
            <Text className='text-magenta font-heading text-3xl pl-12 pt-4'>
                favs
            </Text>
            <View className="flex-row items-center pt-2">
            </View>
        </View>
    )
}