import { Ionicons, MaterialIcons } from "@expo/vector-icons"
import { Image, View, Text } from "react-native"
import { colors } from "../styles/colors"
import { Link } from "expo-router"

export default function Card() {
    return (
        <View className="flex-row gap-4 justify-center">

            <View>
                <Link href={"/detalhesProduto"}>
                    <Image source={require("@/src/assets/vestido.png")} />
                </Link>
                <Text className="font-medium text-black mb-2 text-base">
                    vestido longo vermelho
                </Text>
                <View className="flex-row justify-between">
                    <View className="flex-row items-center">
                        <MaterialIcons
                            name="person"
                            size={19}
                            color={colors.magenta}
                            style={{ paddingRight: 1 }}
                        />
                        <Text className="font-body text-black">
                            @minerva
                        </Text>
                    </View>
                    <Ionicons
                        name="heart-outline"
                        size={20}
                        color={colors.magenta}
                        style={{ paddingRight: 3 }}
                    />
                </View>
            </View>

            <View>
                <Image source={require("@/src/assets/image 6.png")} />
                <Text className="font-medium text-black mb-2 text-base">
                    vestido midi rosa
                </Text>
                <View className="flex-row justify-between">
                    <View className="flex-row items-center">
                        <MaterialIcons
                            name="person"
                            size={20}
                            color={colors.magenta}
                            style={{ paddingRight: 1 }}
                        />
                        <Text className="font-body text-black">
                            @minerva
                        </Text>
                    </View>
                    <Ionicons
                        name="heart-outline"
                        size={19}
                        color={colors.magenta}
                        style={{ paddingRight: 3 }}
                    />
                </View>
            </View>

        </View>
    )
}