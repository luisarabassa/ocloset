import { colors } from "../styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { TextInputProps, View, TextInput } from "react-native";

type InputProps = {
    children: ReactNode
}

function Input({ children }: InputProps) {
    return (
        <View className="w-[90%] h-11 rounded-2xl m-2 border-magenta border-[1.3px] flex-row px-4 p-2 mb-4">
            <MaterialIcons name="search" size={25} color={colors.magenta} />
            {children}
        </View>
    )
}

function InputField({ ...rest }: TextInputProps) {
    return (
        <TextInput
            className="flex-1 font-regular text-base"
            placeholderTextColor={colors.magenta}
            cursorColor={colors.magenta}
            {...rest} />
    )
}

Input.Field = InputField

export { Input }