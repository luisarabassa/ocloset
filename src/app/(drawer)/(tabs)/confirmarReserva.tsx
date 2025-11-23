import { View, Text, Image, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/styles/colors";
import { ReservaService } from "@/src/services/api";
import { useState } from "react";

export default function ConfirmarReserva() {
    const params = useLocalSearchParams();
    const [loading, setLoading] = useState(false);

    const formatDate = (dateString: string) => {
        if (!dateString) return "-";
        const [year, month, day] = dateString.split("-");
        return `${day}/${month}/${year}`;
    }

    const calcularPrecoTotal = () => {
        if (!params.dataInicio || !params.dataFim || !params.valor) return "0.00";
        
        const [y1, m1, d1] = (params.dataInicio as string).split('-').map(Number);
        const [y2, m2, d2] = (params.dataFim as string).split('-').map(Number);
        
        const inicio = new Date(y1, m1 - 1, d1);
        const fim = new Date(y2, m2 - 1, d2);

        const diffTime = Math.abs(fim.getTime() - inicio.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

        const valorUnitario = parseFloat(params.valor as string);
        const total = diffDays * valorUnitario;

        return total.toFixed(2); 
    }

    async function handleConfirmar() {
        setLoading(true);
        try {
            const reservaCriada = await ReservaService.createReserva({
                roupa: Number(params.roupaId),
                data_inicio: params.dataInicio as string,
                data_fim: params.dataFim as string
            });

            const valorTotalCalculado = calcularPrecoTotal();

            router.push({
                pathname: "/pagamento",
                params: {
                    reservaId: reservaCriada.id,
                    valorTotal: valorTotalCalculado 
                }
            });

        } catch (error: any) {
            console.log(error.response?.data);
            const msg = error.response?.data?.non_field_errors?.[0] || "Erro ao criar reserva. Tente outras datas.";
            Alert.alert("Ops!", msg);
            setLoading(false);
        }
    }

    return (
        <ScrollView className="flex-1 bg-pink-50">
            <View className="p-6">
                <View className="flex-row justify-between items-center mb-2">
                    <Text className="text-magenta font-heading text-3xl">confirmar reserva</Text>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Text className="text-magenta font-medium">voltar</Text>
                    </TouchableOpacity>
                </View>
                
                <Text className="text-gray-600 font-body mb-6 pr-10 leading-5">
                    revise todas as informações antes de confirmar sua reserva :)
                </Text>

                <View className="items-center mb-6">
                    <Image 
                        source={params.foto ? { uri: params.foto as string } : require("@/src/assets/vestido.png")}
                        className="w-full h-96 rounded-lg mb-4 bg-gray-200"
                        resizeMode="cover"
                    />
                </View>
                
                <View className="flex-row items-center mb-1">
                    <MaterialIcons name="person" size={16} color={colors.magenta} />
                    <Text className="text-magenta font-medium ml-1">@{params.usuarioNome}</Text>
                </View>
                
                <Text className="text-black font-bold text-xl mb-1">{params.titulo}</Text>
                <Text className="text-magenta font-medium mb-6 lowercase">
                    {params.tamanho} • {params.titulo}
                </Text>

                <View className="mb-4">
                    <Text className="text-gray-500 font-body mb-1">
                        <Text className="text-magenta font-bold">check-in: </Text>
                        {formatDate(params.dataInicio as string)}
                    </Text>
                    <Text className="text-gray-500 font-body">
                        <Text className="text-magenta font-bold">check-out: </Text>
                        {formatDate(params.dataFim as string)}
                    </Text>
                </View>

                <View className="mb-8 p-4 bg-white rounded-xl border border-pink-100">
                    <Text className="text-gray-600 font-body text-center">
                        Valor total estimado: <Text className="text-magenta font-bold text-xl">R$ {calcularPrecoTotal()}</Text>
                    </Text>
                </View>

                <TouchableOpacity 
                    className="bg-magenta py-4 rounded-full items-center mb-10 shadow-sm"
                    onPress={handleConfirmar}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white font-bold text-xl">confirmar</Text>
                    )}
                </TouchableOpacity>
            </View>
        </ScrollView>
    )
}