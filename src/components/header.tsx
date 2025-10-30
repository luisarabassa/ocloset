import { SafeAreaView } from 'react-native-safe-area-context';
import { Image, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { MenuButton } from '@/src/components/menu-button';
import { colors } from "../styles/colors";
import { Link, router } from 'expo-router';

export function Header() {
    return (
        <SafeAreaView className="flex-row items-center justify-between p-3 bg-magenta"
            edges={['top']}
        >
            <MenuButton />

            <TouchableOpacity onPress={() => router.push("/")}>
            <Image
                source={require('@/assets/images/icon.png')}
                className='w-10 h-10'
            />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/explorar")}>
                <MaterialIcons name="search" size={31} color={colors.white} />
            </TouchableOpacity>

        </SafeAreaView >
    );
}