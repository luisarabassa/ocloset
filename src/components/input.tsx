import { colors } from "../styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { TextInputProps, View, TextInput } from "react-native";

type InputProps = {
    children: ReactNode
}

function Input({ children }: InputProps) {
    return (
        <View className="w-[90%] h-13 rounded-2xl m-2 border-magenta border-[1.3px] flex-row px-4 p-2 mb-4 items-center">
            <MaterialIcons name="search" size={28} color={colors.magenta} style={{ marginRight: 8 }} />
            {children}
        </View>
    )
}

function InputField({ ...rest }: TextInputProps) {
    return (
        <TextInput
            className="flex-1 font-medium text-lg h-full" 
            placeholderTextColor={colors.magenta}
            cursorColor={colors.magenta}
            style={{ color: colors.magenta }} 
            {...rest} />
    )
}

Input.Field = InputField

export { Input }