import Card from "@/src/components/card";
import { Input } from "@/src/components/input";
import { Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export default function Favoritos() {
    return (
        <ScrollView className="flex-1 bg-white">
            <View className="px-7 py-5">
                <Text className='text-magenta font-heading text-3xl'>
                    {"favs <3"}
                </Text>
                <View className='flex items-center'>
                    <Input>
                        <Input.Field className='px-1' placeholder='o que vc tá procurando?' />
                    </Input>
                </View >
                <Card />
            </View>
        </ScrollView>
    )
}