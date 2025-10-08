import { colors } from "../styles/colors";
import { Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";

export function MenuButton() {
    return (
        <Pressable>
            <Feather name="menu" size={32} color={colors.white} />
        </Pressable>
    )
}