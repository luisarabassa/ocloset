import { DrawerButton } from "@/src/components/drawer-button"
import { AntDesign } from "@expo/vector-icons"
import { DrawerContentComponentProps } from "@react-navigation/drawer"
import { Image, ScrollView, Text, View } from "react-native"
import { colors } from "../styles/colors"
import { useNavigationState } from "@react-navigation/native"
import { SafeAreaView } from "react-native-safe-area-context"

export function DrawerContent(drawerProps: DrawerContentComponentProps) {
    const navigate = (routeName: string) => {
        drawerProps.navigation.navigate("(tabs)", { screen: routeName });
        drawerProps.navigation.closeDrawer();
    }

    const state = useNavigationState(state => state);

    let activeRouteName = ""
    if (state) {
        const drawerState = state.routes[state.index];
        if (drawerState.state) {
            const tabState = drawerState.state as { routes?: { name?: string }[]; index?: number };
            const tabIndex = typeof tabState.index === "number" ? tabState.index : 0;
            activeRouteName = tabState.routes?.[tabIndex]?.name ?? "";
        }
    }

    return (
        <SafeAreaView className="flex-1 bg-magenta">
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        paddingLeft: 28,
                        paddingTop: 20,
                        paddingBottom: 42
                    }}
                >
                    <Text className="text-white font-medium text-xl pb-4 mt-10">
                        ver todos os produtos
                    </Text>
                    <View className="flex-row gap-2">
                        <Text className="text-white font-medium text-xl pb-4">
                            roupas
                        </Text>
                        <AntDesign name="arrow-right" size={15} color={colors.white} className="pt-[6px]" />
                    </View>
                    <View className="flex-row gap-2">
                        <Text className="text-white font-medium text-xl pb-4">
                            acessórios
                        </Text>
                        <AntDesign name="arrow-right" size={15} color={colors.white} className="pt-[6px]" />
                    </View>
                    <View className="flex-row gap-2">
                        <Text className="text-white font-medium text-xl pb-4">
                            sapatos
                        </Text>
                        <AntDesign name="arrow-right" size={15} color={colors.white} className="pt-[6px]" />
                    </View>
                    <Image source={require("@/src/assets/ocloset branco.png")} className="mt-72" />
                    <View className="h-[0.5px] w-48 bg-white my-4" />
                    <View>
                        <DrawerButton
                            title="explorar"
                            isFocused={activeRouteName === "explorar"}
                            onPress={() => navigate("explorar")}
                        />
                        <DrawerButton
                            title="favoritos"
                            isFocused={activeRouteName === "favoritos"}
                            onPress={() => navigate("favoritos")}
                        />

                        <DrawerButton
                            title="conta"
                            isFocused={activeRouteName === "perfil"}
                            onPress={() => navigate("perfil")}
                        />
                        <DrawerButton
                            title="conversas"
                            isFocused={activeRouteName === "conversas"}
                            onPress={() => navigate("conversas")}
                        />
                        <DrawerButton
                            title="configurações"
                            isFocused={activeRouteName === "config"}
                            onPress={() => navigate("config")}
                        />
                    </View>
                </ScrollView>
        </SafeAreaView>
    )
}