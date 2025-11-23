import { Text, View, ScrollView, ActivityIndicator } from "react-native";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { RoupaService } from "@/src/services/api";
import Card from "@/src/components/card";
import { colors } from "@/src/styles/colors";

export default function Favoritos() {
    const [favoritos, setFavoritos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
            loadFavoritos();
        }, [])
    );

    async function loadFavoritos() {
        try {
            setLoading(true);
            const data = await RoupaService.getFavoritos();
            const roupasFormatadas = data.map((fav: any) => fav.roupa);
            
            setFavoritos(roupasFormatadas);
        } catch (error) {
            console.log("Erro ao carregar favoritos", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <ScrollView className="flex-1 bg-white">
            <View className="px-7 py-5">
                <Text className='text-magenta font-heading text-3xl mb-4'>
                    meus favoritos
                </Text>

                {loading ? (
                    <ActivityIndicator size="large" color={colors.magenta} className="mt-10" />
                ) : (
                    <Card dados={favoritos} />
                )}
            </View>
        </ScrollView>
    )
}