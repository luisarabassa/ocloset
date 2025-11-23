import { DrawerButton } from "@/src/components/drawer-button"
import { AntDesign } from "@expo/vector-icons"
import { DrawerContentComponentProps } from "@react-navigation/drawer"
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { colors } from "../styles/colors"
import { useNavigationState } from "@react-navigation/native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useState } from 'react';
import { router } from "expo-router"; // Importante

export function DrawerContent(drawerProps: DrawerContentComponentProps) {
    const [roupasVisible, setRoupasVisible] = useState(false);
    const [acessoriosVisible, setAcessoriosVisible] = useState(false);
    const [sapatosVisible, setSapatosVisible] = useState(false);

    const navigateToFilter = (categoria: string, tipo: string) => {
        drawerProps.navigation.closeDrawer();
        
        router.push({
            pathname: "/explorar",
            params: { categoria, tipo }
        });
    }
    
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
            <View className="px-7 py-5">
                <TouchableOpacity onPress={() => navigate("explorar")}>
                    <Text className="text-white font-medium text-xl pb-4 mt-10">
                        ver todos os produtos
                    </Text>
                </TouchableOpacity>
                
                <ScrollView className="h-[374px]" showsVerticalScrollIndicator={false}>
                    
                    {/* ROUPAS */}
                    <View className="mb-2">
                        <TouchableOpacity className="flex-row gap-2 items-center" onPress={() => setRoupasVisible(!roupasVisible)}>
                            <AntDesign name={roupasVisible ? "down" : "right"} size={15} color={colors.white} className="pt-[2.5px]"/>
                            <Text className="text-white font-medium text-xl">roupas</Text>
                        </TouchableOpacity>
                        {roupasVisible && (
                            <View className="ml-6 my-2">
                                <TouchableOpacity onPress={() => navigateToFilter('roupas', 'blusas')} className="py-1">
                                    <Text className="text-white text-xl font-body">blusas</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('roupas', 'calças')} className="py-1">
                                    <Text className="text-white text-xl font-body">calças</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('roupas', 'camisas')} className="py-1">
                                    <Text className="text-white text-xl font-body">camisas</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('roupas', 'casacos e jaquetas')} className="py-1">
                                    <Text className="text-white text-xl font-body">casacos e jaquetas</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('roupas', 'saias')} className="py-1">
                                    <Text className="text-white text-xl font-body">saias</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('roupas', 'shorts e bermudas')} className="py-1">
                                    <Text className="text-white text-xl font-body">shorts e bermudas</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('roupas', 'vestidos')} className="py-1">
                                    <Text className="text-white text-xl font-body">vestidos</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('roupas', 'macacões')} className="py-1">
                                    <Text className="text-white text-xl font-body">macacões</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>

                    <View className="mb-2">
                        <TouchableOpacity className="flex-row gap-2 items-center" onPress={() => setAcessoriosVisible(!acessoriosVisible)}>
                            <AntDesign name={acessoriosVisible ? "down" : "right"} size={15} color={colors.white} className="pt-[2.5px]"/>
                            <Text className="text-white font-medium text-xl">acessórios</Text>
                        </TouchableOpacity>
                        {acessoriosVisible && (
                            <View className="ml-6 my-2">
                                <TouchableOpacity onPress={() => navigateToFilter('acessorios', 'acessórios para cabeça')} className="py-1">
                                    <Text className="text-white text-xl font-body">acessórios para cabeça</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('acessorios', 'bolsas')} className="py-1">
                                    <Text className="text-white text-xl font-body">bolsas</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('acessorios', 'cintos')} className="py-1">
                                    <Text className="text-white text-xl font-body">cintos</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>

                    <View className="mb-2">
                        <TouchableOpacity className="flex-row gap-2 items-center" onPress={() => setSapatosVisible(!sapatosVisible)}>
                            <AntDesign name={sapatosVisible ? "down" : "right"} size={15} color={colors.white} className="pt-[2.5px]" />
                            <Text className="text-white font-medium text-xl">sapatos</Text>
                        </TouchableOpacity>
                        {sapatosVisible && (
                            <View className="ml-8 mt-2">
                                <TouchableOpacity onPress={() => navigateToFilter('sapatos', 'botas')} className="py-1">
                                    <Text className="text-white text-xl font-body">botas</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('sapatos', 'saltos')} className="py-1">
                                    <Text className="text-white text-xl font-body">saltos</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('sapatos', 'sandálias e rasteirinhas')} className="py-1">
                                    <Text className="text-white text-xl font-body">sandálias e rasteirinhas</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('sapatos', 'sapatilhas')} className="py-1">
                                    <Text className="text-white text-xl font-body">sapatilhas</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('sapatos', 'mules')} className="py-1">
                                    <Text className="text-white text-xl font-body">mules</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => navigateToFilter('sapatos', 'tênis')} className="py-1">
                                    <Text className="text-white text-xl font-body">tênis</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </ScrollView>

                <Image source={require("@/src/assets/ocloset-branco.png")} className="w-40 h-10 mt-4" />
                <View className="h-[0.5px] w-48 bg-white my-4" />
                <View>
                    <DrawerButton title="explorar" isFocused={activeRouteName === "explorar"} onPress={() => navigate("explorar")} />
                    <DrawerButton title="favoritos" isFocused={activeRouteName === "favoritos"} onPress={() => navigate("favoritos")} />
                    <DrawerButton title="conta" isFocused={activeRouteName === "perfil"} onPress={() => navigate("perfil")} />
                    <DrawerButton title="conversas" isFocused={activeRouteName === "conversas"} onPress={() => navigate("conversas")} />
                    <DrawerButton title="configurações" isFocused={activeRouteName === "config"} onPress={() => navigate("config")} />
                </View>
            </View>
        </SafeAreaView>
    )
}