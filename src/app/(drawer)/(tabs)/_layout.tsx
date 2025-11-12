import { colors } from "@/src/styles/colors";
import { Octicons, MaterialIcons, FontAwesome } from "@expo/vector-icons";
import { Header } from "@/src/components/header";
import { Tabs } from "expo-router";
import { View, StyleSheet } from "react-native";

const styles = StyleSheet.create({
    fabContainer: {
        position: 'absolute',
        bottom: 0.1,
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: colors.magenta,
        justifyContent: 'center',
        alignItems: 'center',

    }
})

export default function TabLayout() {
    return (
        <Tabs screenOptions={{
            headerShown: true,
            header: () => <Header />,
            tabBarStyle: {
                backgroundColor: colors.magenta,
                borderTopWidth: 0,
                minHeight: 75,
            },
            tabBarItemStyle: {
                paddingTop: 10,
            },
            tabBarShowLabel: false,
            tabBarActiveTintColor: colors.lemon,
            tabBarInactiveTintColor: colors.white
        }}>

            <Tabs.Screen
                name="index"
                options={{
                    tabBarIcon: ({ color }) => (
                        <Octicons
                            name="home-fill"
                            size={25}
                            color={color}
                            className="pt-1" />
                    )
                }} />
            <Tabs.Screen
                name="explorar"
                options={{
                    title: "explorar",
                    tabBarIcon: ({ color }) => (
                        <MaterialIcons
                            name="explore"
                            size={30}
                            color={color} />
                    )
                }} />
            <Tabs.Screen
                name="inclusao"
                options={{
                    tabBarIcon: ({ color }) => (
                        <View
                            style={styles.fabContainer}>
                            <MaterialIcons
                                name="add-circle"
                                size={50}
                                color={color}
                            />
                        </View>
                    )
                }} />
            <Tabs.Screen
                name="conversas"
                options={{
                    title:"conversas",
                    tabBarIcon: ({ size, color }) => (
                        <FontAwesome
                            name="comment"
                            size={size}
                            color={color} />
                    )
                }} />
            <Tabs.Screen
                name="perfil"
                options={{
                    title: "conta",
                    tabBarIcon: ({ color }) => (
                        <MaterialIcons
                            name="person"
                            size={35}
                            color={color}
                             />
                    )
                }} />
            <Tabs.Screen
                name="config"
                options={{
                    title: "configurações",
                    href: null,
                }}
            />
            <Tabs.Screen
                name="favoritos"
                options={{
                    title: "favoritos",
                    href: null,
                }}
            />
            <Tabs.Screen
                name="detalhesProduto"
                options={{
                    href: null
                }}
            />
            <Tabs.Screen
                name="cadastro"
                options={{
                    href: null
                }}
            />
            <Tabs.Screen
                name="termos"
                options={{
                    href: null
                }}
            />
        </Tabs>
    )
}