import { Pressable, PressableProps, View, Text } from "react-native";
import clsx from "clsx";

export type DrawerButtonProps = PressableProps & {
    title: string
    isFocused?: boolean
    isOpen?: boolean
}

export function DrawerButton({ title, isFocused, ...rest }: DrawerButtonProps) {
    return (
        <Pressable {...rest}>
            <View>
                <Text className={clsx("font-medium text-xl pb-4", {
                    "text-lemon": isFocused,
                    "text-white": !isFocused
                })}>
                    {title}
                </Text>
            </View>
        </Pressable>
    )
}