import { colors } from "../styles/colors";
import { Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import {useNavigation} from "expo-router"
import {DrawerActions} from "@react-navigation/native"

export function MenuButton() {
    const navigation = useNavigation()
    const toggleMenu = () => navigation.dispatch(DrawerActions.toggleDrawer())
    return (
        <Pressable onPress={toggleMenu}>
            <Feather name="menu" size={32} color={colors.white} />
        </Pressable>
    )
}