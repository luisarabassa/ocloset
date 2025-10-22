import { View, Image } from "react-native"
import { DrawerContentComponentProps } from "@react-navigation/drawer"

export function DrawerContent(drawerProps: DrawerContentComponentProps) {
    return (
        <View className="flex-1 bg-magenta">
            <View className="p-4">
                <Image source={require("@/src/assets/ocloset branco.png")} />
                <View className="h-px w-48 bg-white my-2" />
            </View>

        </View>
    )
}