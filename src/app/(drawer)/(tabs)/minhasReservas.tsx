import { View, Text, ScrollView, ActivityIndicator, Image, TouchableOpacity, Modal } from "react-native";
import { useEffect, useState, useCallback } from "react";
import { ReservaService, AluguelService } from "@/src/services/api";
import { colors } from "@/src/styles/colors";
import { MaterialIcons, AntDesign } from "@expo/vector-icons";
import { useFocusEffect, router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function MinhasReservas() {
    const [reservas, setReservas] = useState<any[]>([]);
    const [alugueis, setAlugueis] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [avaliados, setAvaliados] = useState<number[]>([]);

    const [modalVisible, setModalVisible] = useState(false);
    const [selectedReserva, setSelectedReserva] = useState<any>(null);
    const [loadingPagamento, setLoadingPagamento] = useState(false);

    const [alertVisible, setAlertVisible] = useState(false);
    const [alertConfig, setAlertConfig] = useState<{
        title: string; 
        message: string; 
        type: "success" | "error" | "confirm";
        action?: () => void;
        secondaryAction?: () => void; 
    }>({ title: "", message: "", type: "success" });

    useFocusEffect(
        useCallback(() => {
            loadData();
            loadAvaliados();
        }, [])
    );

    async function loadAvaliados() {
        const salvos = await AsyncStorage.getItem("@ocloset:avaliados");
        if (salvos) setAvaliados(JSON.parse(salvos));
    }

    async function loadData() {
        setLoading(true);
        try {
            const dadosReservas = await ReservaService.getMinhasReservas();
            const dadosAlugueis = await AluguelService.getMeusAlugueis();
            setReservas(dadosReservas || []);
            setAlugueis(dadosAlugueis || []);
        } catch (error) { console.log("Erro:", error); } 
        finally { setLoading(false); }
    }

    const mostrarAlerta = (title: string, message: string, type: "success" | "error" | "confirm", action?: () => void) => {
        setAlertConfig({ title, message, type, action });
        setAlertVisible(true);
    };

    const handleAvaliacaoConcluida = async (roupaId: number) => {
        const novosAvaliados = [...avaliados, roupaId];
        setAvaliados(novosAvaliados);
        await AsyncStorage.setItem("@ocloset:avaliados", JSON.stringify(novosAvaliados));
    };

    const irParaAvaliar = (item: any) => {
        router.push({
            pathname: "/avaliar",
            params: {
                roupaId: item.roupa.id,
                foto: item.roupa.imagens?.[0]?.url,
                marca: item.roupa.marca
            }
        });
        handleAvaliacaoConcluida(item.roupa.id);
    }

    const handleCancelar = (item: any) => {
        setAlertConfig({
            title: "Cancelar Reserva",
            message: "Tem certeza que deseja cancelar? Os dias ficarão disponíveis para outros usuários.",
            type: "confirm",
            action: async () => {
                try {
                    await ReservaService.cancelarReserva(item.id);
                    setAlertVisible(false); 
                    setTimeout(() => mostrarAlerta("Cancelado", "Sua reserva foi cancelada.", "success", loadData), 300);
                } catch (error) {
                    setAlertVisible(false);
                    setTimeout(() => mostrarAlerta("Erro", "Não foi possível cancelar.", "error"), 300);
                }
            },
            secondaryAction: () => setAlertVisible(false)
        });
        setAlertVisible(true);
    }

    const handlePagar = (item: any) => {
        setSelectedReserva(item);
        setModalVisible(true);
    }

    const confirmarPagamento = async (metodo: string) => {
        setLoadingPagamento(true);
        try {
            await AluguelService.confirmarAluguel({ reserva: selectedReserva.id, metodo });
            setModalVisible(false);
            mostrarAlerta("Sucesso", "Aluguel confirmado!", "success", loadData);
        } catch (e) { 
            mostrarAlerta("Erro", "Falha no pagamento", "error"); 
        } finally { 
            setLoadingPagamento(false); 
        }
    }

    async function handleAluguelAction(id: number, action: 'receber' | 'devolver') {
        try {
            if (action === 'receber') await AluguelService.confirmarRecebimento(id);
            if (action === 'devolver') await AluguelService.devolver(id);
            mostrarAlerta("Sucesso", "Status atualizado!", "success", loadData);
        } catch (e) { 
            mostrarAlerta("Erro", "Não foi possível atualizar.", "error"); 
        }
    }

    const formatDate = (date: string) => date ? date.split('-').reverse().join('/') : '-';

    const listaMista = [
        ...reservas.filter(r => r.status === 'pendente').map(r => ({ ...r, tipo: 'reserva' })),
        ...alugueis.map(a => ({ ...a, tipo: 'aluguel' }))
    ];

    return (
        <ScrollView className="flex-1 bg-pink-50/30">
            
            <Modal transparent visible={alertVisible} animationType="fade" onRequestClose={() => setAlertVisible(false)}>
                <View className="flex-1 justify-center items-center bg-black/50 px-6">
                    <View className="bg-white w-full rounded-3xl p-6 items-center shadow-lg border-2 border-pink-100">
                        <View className={`w-16 h-16 rounded-full items-center justify-center mb-4 ${alertConfig.type === 'success' ? 'bg-green-100' : alertConfig.type === 'error' ? 'bg-red-100' : 'bg-yellow-100'}`}>
                            <AntDesign 
                                name={alertConfig.type === 'success' ? "check" : alertConfig.type === 'error' ? "close" : "question"} 
                                size={32} 
                                color={alertConfig.type === 'success' ? "green" : alertConfig.type === 'error' ? "red" : "orange"} 
                            />
                        </View>
                        <Text className="text-magenta font-heading text-2xl mb-2 text-center">
                            {alertConfig.title}
                        </Text>
                        <Text className="text-gray-500 font-body text-center mb-6 px-2">
                            {alertConfig.message}
                        </Text>

                        {alertConfig.type === 'confirm' ? (
                            <View className="flex-row gap-4 w-full">
                                <TouchableOpacity onPress={alertConfig.secondaryAction} className="flex-1 py-3 rounded-full items-center border border-gray-300">
                                    <Text className="text-gray-500 font-bold">Não</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={alertConfig.action} className="flex-1 bg-magenta py-3 rounded-full items-center">
                                    <Text className="text-white font-bold">Sim</Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <TouchableOpacity 
                                onPress={() => {
                                    setAlertVisible(false);
                                    if(alertConfig.action) alertConfig.action();
                                }}
                                className="bg-magenta w-full py-3 rounded-full items-center"
                            >
                                <Text className="text-white font-bold text-lg">fechar</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </Modal>

            <Modal transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                 <View className="flex-1 justify-center items-center bg-black/60 px-4">
                    <View className="bg-white w-full rounded-3xl p-6 items-center">
                        <Text className="text-magenta font-heading text-2xl mb-6">Pagamento</Text>
                        <TouchableOpacity onPress={() => confirmarPagamento('pix')} className="bg-magenta px-6 py-3 rounded-full mb-2 w-full items-center"><Text className="text-white font-bold">Pagar com Pix</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => confirmarPagamento('cartao')} className="bg-magenta px-6 py-3 rounded-full mb-2 w-full items-center"><Text className="text-white font-bold">Cartão de Crédito</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => confirmarPagamento('boleto')} className="bg-magenta px-6 py-3 rounded-full mb-2 w-full items-center"><Text className="text-white font-bold">Boleto</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => setModalVisible(false)} className="mt-4"><Text className="text-gray-400">Cancelar</Text></TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <View className="px-6 mt-6 mb-2">
                 <Text className="text-magenta font-heading text-3xl">minhas reservas</Text>
            </View>

            <View className="px-6 pb-10 pt-2">
                {loading ? <ActivityIndicator size="large" color={colors.magenta} className="mt-10" /> : listaMista.length === 0 ? (
                    <Text className="text-center text-gray-400 mt-10">Você não tem reservas ativas.</Text>
                ) : listaMista.map((item) => (
                    <View key={`${item.tipo}-${item.id}`} className="mb-6">
                        <View className="flex-row justify-between">
                            <View className="flex-1 pr-3 pt-1">
                                <Text className="text-black text-lg font-body mb-1">{item.roupa.marca}</Text>
                                <View className="mb-2"><Text className="text-xs font-bold text-magenta uppercase">{item.status}</Text></View>
                                <View className="mb-3">
                                    <Text className="text-xs mb-1">Check-in: {formatDate(item.data_inicio)}</Text>
                                    <Text className="text-xs">Check-out: {formatDate(item.data_fim)}</Text>
                                </View>

                                {item.status === 'pendente' && (
                                    <View className="flex-row gap-2">
                                        <TouchableOpacity onPress={() => handlePagar(item)} className="bg-magenta rounded-full py-2 px-4 items-center shadow-sm flex-1">
                                            <Text className="text-white font-bold text-xs text-center">pagar</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => handleCancelar(item)} className="bg-white border border-red-400 rounded-full py-2 px-3 items-center shadow-sm">
                                            <Text className="text-red-400 font-bold text-xs">cancelar</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                                {item.status === 'ativo' && <Text className="text-gray-400 text-xs italic">Aguardando envio...</Text>}
                                {item.status === 'enviado' && (
                                    <TouchableOpacity onPress={() => handleAluguelAction(item.id, 'receber')} className="bg-green-500 rounded-full py-2 px-4 items-center shadow-sm">
                                        <Text className="text-white font-bold text-sm">confirmar recebimento</Text>
                                    </TouchableOpacity>
                                )}
                                {item.status === 'recebido' && (
                                    <TouchableOpacity onPress={() => handleAluguelAction(item.id, 'devolver')} className="bg-blue-500 rounded-full py-2 px-4 items-center shadow-sm">
                                        <Text className="text-white font-bold text-sm">devolver produto</Text>
                                    </TouchableOpacity>
                                )}
                                {item.status === 'devolvido' && <Text className="text-gray-400 text-xs italic">Aguardando confirmação do dono...</Text>}
                                {item.status === 'finalizado' && (
                                    avaliados.includes(item.roupa.id) ? (
                                        <TouchableOpacity disabled className="bg-gray-300 rounded-full py-2 px-4 items-center">
                                            <Text className="text-gray-500 font-bold text-sm">avaliado</Text>
                                        </TouchableOpacity>
                                    ) : (
                                        <TouchableOpacity className="bg-magenta rounded-full py-2 px-4 items-center shadow-sm" onPress={() => irParaAvaliar(item)}>
                                            <Text className="text-white font-bold text-sm">avaliar</Text>
                                        </TouchableOpacity>
                                    )
                                )}
                            </View>
                            <Image source={item.roupa.imagens?.[0]?.url ? { uri: item.roupa.imagens[0].url } : require("@/src/assets/vestido.png")} className="w-36 h-40 rounded-xl bg-gray-200" resizeMode="cover" />
                        </View>
                        <View className="h-[1px] bg-magenta/20 w-full mt-6" />
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}