import { View, Text, TouchableOpacity, ActivityIndicator, Alert, ScrollView, Modal } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { AntDesign, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { colors } from "@/src/styles/colors";
import { AluguelService } from "@/src/services/api";
import { useState } from "react";

export default function Pagamento() {
    const params = useLocalSearchParams();
    const [loading, setLoading] = useState(false);
    const [metodo, setMetodo] = useState<'pix' | 'cartao' | 'boleto' | null>(null);

    const [alertVisible, setAlertVisible] = useState(false);
    const [alertConfig, setAlertConfig] = useState<{
        title: string; 
        message: string; 
        type: "success" | "error";
        callback?: () => void; 
    }>({ title: "", message: "", type: "success" });

    const mostrarAlerta = (title: string, message: string, type: "success" | "error", callback?: () => void) => {
        setAlertConfig({ title, message, type, callback });
        setAlertVisible(true);
    };

    const handleFecharAlerta = () => {
        setAlertVisible(false);
        if (alertConfig.callback) {
            alertConfig.callback();
        }
    };

    async function handleFinalizar() {
        if (!metodo) {
            mostrarAlerta("Atenção", "Selecione uma forma de pagamento.", "error");
            return;
        }

        setLoading(true);
        try {
            await AluguelService.confirmarAluguel({
                reserva: Number(params.reservaId),
                metodo: metodo
            });

            mostrarAlerta(
                "Sucesso!", 
                "Pagamento realizado e aluguel confirmado!", 
                "success", 
                () => router.push("/minhasReservas")
            );

        } catch (error) {
            console.log(error);
            mostrarAlerta("Erro", "Falha ao processar pagamento. Tente novamente.", "error");
            setLoading(false);
        }
    }

    return (
        <ScrollView className="flex-1 bg-[#FFF8F6]">
            
            <Modal transparent visible={alertVisible} animationType="fade" onRequestClose={handleFecharAlerta}>
                <View className="flex-1 justify-center items-center bg-black/50 px-6">
                    <View className="bg-white w-full rounded-3xl p-6 items-center shadow-lg border-2 border-pink-100">
                        <View className={`w-16 h-16 rounded-full items-center justify-center mb-4 ${alertConfig.type === 'success' ? 'bg-green-100' : 'bg-red-100'}`}>
                            <AntDesign 
                                name={alertConfig.type === 'success' ? "check" : "close"} 
                                size={32} 
                                color={alertConfig.type === 'success' ? "green" : "red"} 
                            />
                        </View>
                        <Text className="text-magenta font-heading text-2xl mb-2 text-center">
                            {alertConfig.title}
                        </Text>
                        <Text className="text-gray-500 font-body text-center mb-6 px-2">
                            {alertConfig.message}
                        </Text>
                        <TouchableOpacity 
                            onPress={handleFecharAlerta}
                            className="bg-magenta w-full py-3 rounded-full items-center"
                        >
                            <Text className="text-white font-bold text-lg">fechar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <View className="p-6 flex-1 min-h-screen">
                
                <View className="flex-row justify-between items-center mb-8 pt-4">
                    <Text className="text-magenta font-heading text-3xl">pagamento</Text>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Text className="text-magenta font-medium">voltar</Text>
                    </TouchableOpacity>
                </View>

                <View className="items-center mb-10">
                    <Text className="text-gray-500 font-body text-lg">Valor total a pagar:</Text>
                    <Text className="text-magenta font-heading text-4xl mt-1">R$ {params.valorTotal}</Text>
                </View>

                <View className="gap-4 mb-10">
                    <Text className="text-magenta font-medium text-sm ml-2">escolha a forma de pagamento:</Text>
                    
                    <TouchableOpacity 
                        onPress={() => setMetodo('pix')}
                        className={`flex-row items-center p-4 rounded-2xl border ${metodo === 'pix' ? 'bg-white border-magenta' : 'border-magenta/30 bg-transparent'}`}
                    >
                        <MaterialIcons name="qr-code-2" size={24} color={colors.magenta} />
                        <Text className="ml-3 text-lg font-medium text-gray-600">Pix</Text>
                        {metodo === 'pix' && <AntDesign className="checkcircle" size={20} color={colors.magenta} style={{marginLeft: 'auto'}}/>}
                    </TouchableOpacity>

                    <TouchableOpacity 
                        onPress={() => setMetodo('cartao')}
                        className={`flex-row items-center p-4 rounded-2xl border ${metodo === 'cartao' ? 'bg-white border-magenta' : 'border-magenta/30 bg-transparent'}`}
                    >
                        <FontAwesome5 name="credit-card" size={20} color={colors.magenta} />
                        <Text className="ml-3 text-lg font-medium text-gray-600">Cartão de Crédito</Text>
                        {metodo === 'cartao' && <AntDesign ClassNeme="checkcircle" size={20} color={colors.magenta} style={{marginLeft: 'auto'}}/>}
                    </TouchableOpacity>

                    <TouchableOpacity 
                        onPress={() => setMetodo('boleto')}
                        className={`flex-row items-center p-4 rounded-2xl border ${metodo === 'boleto' ? 'bg-white border-magenta' : 'border-magenta/30 bg-transparent'}`}
                    >
                        <FontAwesome5 name="barcode" size={20} color={colors.magenta} />
                        <Text className="ml-4 text-lg font-medium text-gray-600">Boleto Bancário</Text>
                        {metodo === 'boleto' && <AntDesign className="checkcircle" size={20} color={colors.magenta} style={{marginLeft: 'auto'}}/>}
                    </TouchableOpacity>
                </View>

                <View className="mt-auto mb-6">
                    <TouchableOpacity 
                        className={`bg-magenta py-4 rounded-full items-center shadow-sm ${!metodo ? 'opacity-50' : ''}`}
                        onPress={handleFinalizar}
                        disabled={loading || !metodo}
                    >
                        {loading ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <Text className="text-white font-bold text-xl">feito!</Text>
                        )}
                    </TouchableOpacity>
                </View>

            </View>
        </ScrollView>
    )
}