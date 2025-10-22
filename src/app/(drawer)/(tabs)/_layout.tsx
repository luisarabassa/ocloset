import { colors } from "@/src/styles/colors";
import { Octicons, MaterialIcons, FontAwesome } from "@expo/vector-icons";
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
            headerShown: false,
            tabBarStyle: {
                backgroundColor: colors.magenta,
                borderTopWidth: 0,
                minHeight: 74,
            },
            tabBarItemStyle: {
                paddingBottom: 34,
                paddingTop: 10,
            },
            tabBarShowLabel: false,
            tabBarActiveTintColor: colors.lemon,
            tabBarInactiveTintColor: colors.white
        }}>

            <Tabs.Screen name="index" options={{
                tabBarIcon: ({ size, color }) => (
                    <Octicons name="home-fill" size={26} color={color} className="pt-[3px]" />
                )
            }} />
            <Tabs.Screen name="explorar" options={{
                tabBarIcon: ({ color }) => (
                    <MaterialIcons name="explore" size={30} color={color} />
                )
            }} />
            <Tabs.Screen name="inclusao" options={{
                tabBarIcon: ({ color }) => (
                    <View style={styles.fabContainer}>
                            <MaterialIcons 
                                name="add-circle" 
                                size={50} 
                                color={color}
                            />
                        </View>
                )
            }} />
            <Tabs.Screen name="conversas" options={{
                tabBarIcon: ({ size, color }) => (
                    <FontAwesome name="comment" size={size} color={color} />
                )
            }} />
            <Tabs.Screen name="perfil" options={{
                tabBarIcon: ({ color }) => (
                    <MaterialIcons name="person" size={33} color={color} style={{ paddingBottom: 29 }}/>
                )
            }} />
        </Tabs>
    )
}