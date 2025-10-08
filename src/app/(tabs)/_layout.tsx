import { colors } from "@/src/styles/colors";
import { Octicons, MaterialIcons, FontAwesome } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarStyle: {
                backgroundColor: colors.magenta,
                borderTopWidth: 0,
                minHeight: 74,

            },
            tabBarItemStyle: {
                paddingBottom: 34,
                paddingTop: 14,
            },
            tabBarShowLabel: false,
            tabBarActiveTintColor: colors.lemon,
            tabBarInactiveTintColor: colors.white
        }}>
            <Tabs.Screen name="index" options={{
                tabBarIcon: ({ size, color }) => (
                    <Octicons name="home-fill" size={size} color={color} />
                )
            }} />
            <Tabs.Screen name="explorar" options={{
                tabBarIcon: ({ size, color }) => (
                    <MaterialIcons name="explore" size={size} color={color} />
                )
            }} />
            <Tabs.Screen name="inclusao" options={{
                tabBarIcon: ({ size, color }) => (
                    <MaterialIcons name="add-circle" size={size} color={color} />
                )
            }} />
            <Tabs.Screen name="conversas" options={{
                tabBarIcon: ({ size, color }) => (
                    <FontAwesome name="comment" size={size} color={color} />
                )
            }} />
            <Tabs.Screen name="perfil" options={{
                tabBarIcon: ({ size, color }) => (
                    <MaterialIcons name="person" size={size} color={color} />
                )
            }} />
        </Tabs>
    )
}