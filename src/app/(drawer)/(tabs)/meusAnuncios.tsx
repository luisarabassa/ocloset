import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, Image, Modal } from "react-native";
import { useEffect, useState, useCallback } from "react";
import { RoupaService, AluguelService } from "@/src/services/api";
import { colors } from "@/src/styles/colors";
import { AntDesign, MaterialIcons, Ionicons, Entypo } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import Card from "@/src/components/card";

export default function MeusAnuncios() {
    const [activeTab, setActiveTab] = useState<'itens' | 'vendas'>('itens');
    
    const [anuncios, setAnuncios] = useState<any[]>([]);
    const [vendas, setVendas] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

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
            if (activeTab === 'itens') loadAnuncios();
            else loadVendas();
        }, [activeTab])
    );

    const mostrarAlerta = (title: string, message: string, type: "success" | "error" | "confirm", action?: () => void) => {
        setAlertConfig({ 
            title, message, type, action,
            secondaryAction: () => setAlertVisible(false) 
        });
        setAlertVisible(true);
    };

    async function loadAnuncios() {
        setLoading(true);
        try {
            const dados = await RoupaService.getMeusAnuncios();
            const lista = Array.isArray(dados) ? dados : dados.results;
            setAnuncios(lista || []);
        } catch (error) { console.log(error); } 
        finally { setLoading(false); }
    }

    async function loadVendas() {
        setLoading(true);
        try {
            const dados = await AluguelService.getAlugueisRecebidos();
            setVendas(dados || []);
        } catch (error) { console.log(error); } 
        finally { setLoading(false); }
    }

    async function handleStatusAction(id: number, action: 'enviar' | 'finalizar') {
        try {
            if (action === 'enviar') await AluguelService.marcarEnviado(id);
            if (action === 'finalizar') await AluguelService.finalizar(id);
            
            mostrarAlerta("Sucesso", "Status atualizado!", "success", loadVendas);
        } catch (e) {
            mostrarAlerta("Erro", "Não foi possível atualizar.", "error");
        }
    }

    const handleRemoverAnuncio = (id: number) => {
        mostrarAlerta(
            "Remover Anúncio",
            "Tem certeza? Isso impedirá novas reservas.",
            "confirm",
            async () => {
                try {
                    await RoupaService.deleteRoupa(id);
                    setAlertVisible(false);
                    setTimeout(() => mostrarAlerta("Sucesso", "Anúncio removido.", "success", loadAnuncios), 300);
                } catch (error: any) {
                    setAlertVisible(false);
                    setTimeout(() => mostrarAlerta("Atenção", "Não foi possível remover. Verifique se há aluguéis ativos.", "error"), 300);
                }
            }
        );
    };

    const irParaChat = (usuario: any) => {
        router.push({
            pathname: "/chatIndividual",
            params: { id: usuario.id, nome: usuario.nome, foto: usuario.foto }
        });
    }

    const formatDate = (date: string) => {
        if (!date) return "-";
        const d = new Date(date);
        if (date.includes('T')) {
             return d.toLocaleDateString('pt-BR');
        }
        const [year, month, day] = date.split('-');
        return `${day}/${month}/${year}`;
    };

    return (
        <ScrollView className="flex-1 bg-white">
            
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
                                    <Text className="text-gray-500 font-bold">Cancelar</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={alertConfig.action} className="flex-1 bg-magenta py-3 rounded-full items-center">
                                    <Text className="text-white font-bold">Confirmar</Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <TouchableOpacity onPress={() => { setAlertVisible(false); if(alertConfig.action) alertConfig.action(); }} className="bg-magenta w-full py-3 rounded-full items-center">
                                <Text className="text-white font-bold text-lg">fechar</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </Modal>

            <View className="px-6 mt-6 mb-4">
                 <Text className="text-magenta font-heading text-3xl">painel do anunciante</Text>
            </View>

            <View className="flex-row px-6 mb-6">
                <TouchableOpacity onPress={() => setActiveTab('itens')} className={`mr-4 pb-2 ${activeTab === 'itens' ? 'border-b-2 border-magenta' : ''}`}>
                    <Text className={`text-lg ${activeTab === 'itens' ? 'text-magenta font-bold' : 'text-gray-400'}`}>Meus Itens</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setActiveTab('vendas')} className={`pb-2 ${activeTab === 'vendas' ? 'border-b-2 border-magenta' : ''}`}>
                    <Text className={`text-lg ${activeTab === 'vendas' ? 'text-magenta font-bold' : 'text-gray-400'}`}>Aluguéis</Text>
                </TouchableOpacity>
            </View>

            <View className="px-4 pb-10">
                {loading ? (
                    <ActivityIndicator size="large" color={colors.magenta} className="mt-10" />
                ) : activeTab === 'itens' ? (
                    anuncios.length === 0 ? (
                        <View className="items-center mt-10">
                             <Text className="text-gray-400">Você ainda não anunciou nada.</Text>
                             <TouchableOpacity onPress={() => router.push("/inclusao")} className="mt-4 bg-magenta px-6 py-2 rounded-full">
                                <Text className="text-white font-bold">Anunciar</Text>
                             </TouchableOpacity>
                        </View>
                    ) : (
                        <View className="flex-row flex-wrap">
                            {anuncios.map((item) => (
                                <View key={item.id} className="w-1/2 p-2 relative">
                                    <TouchableOpacity onPress={() => handleRemoverAnuncio(item.id)} className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-sm">
                                        <Ionicons name="trash-outline" size={20} color="red" />
                                    </TouchableOpacity>
                                    <Image source={item.imagens?.[0]?.url ? { uri: item.imagens[0].url } : require("@/src/assets/vestido.png")} className="w-full h-48 rounded-xl mb-2 bg-gray-200" resizeMode="cover" />
                                    <Text className="font-bold text-black" numberOfLines={1}>{item.marca}</Text>
                                    <Text className="text-magenta font-bold text-xs">R$ {item.valor}</Text>
                                </View>
                            ))}
                        </View>
                    )
                ) : (
                    vendas.length === 0 ? (
                        <Text className="text-center text-gray-400 mt-10">Nenhum aluguel ativo no momento.</Text>
                    ) : (
                        vendas.map((item) => (
                            <View key={item.id} className="bg-pink-50 rounded-xl p-4 mb-4 border border-pink-100">
                                <View className="flex-row justify-between">
                                    <View className="flex-1 pr-2">
                                        
                                        <Text className="font-bold text-lg text-black mb-1">{item.roupa.marca}</Text>
                                        
                                        <TouchableOpacity 
                                            onPress={() => irParaChat(item.usuario)}
                                            className="flex-row items-center mb-2 bg-white self-start px-2 py-1 rounded-lg border border-gray-100"
                                        >
                                            <MaterialIcons name="person" size={16} color={colors.magenta} />
                                            <Text className="text-sm text-magenta font-bold ml-1">{item.usuario.nome}</Text>
                                        </TouchableOpacity>

                                        <View className="mb-3 bg-white/60 p-2 rounded-lg">
                                            <View className="flex-row items-center mb-1">
                                                <Entypo name="location-pin" size={14} color="gray" />
                                                <Text className="text-xs text-gray-500 font-bold ml-1">Enviar para:</Text>
                                            </View>
                                            <Text className="text-xs text-gray-700 pl-4 font-medium">
                                                {item.usuario.endereco ? item.usuario.endereco : "Endereço não cadastrado"}
                                            </Text>
                                            <Text className="text-xs text-gray-500 pl-4">
                                                {item.usuario.bairro ? `${item.usuario.bairro} - ` : ''}{item.usuario.cidade}
                                            </Text>
                                        </View>

                                        <Text className="text-xs text-gray-500 mb-1">
                                            De: <Text className="font-bold">{formatDate(item.data_inicio)}</Text> Até: <Text className="font-bold">{formatDate(item.data_fim)}</Text>
                                        </Text>
                                        
                                        <Text className="mt-1 font-bold text-magenta uppercase text-xs tracking-widest">
                                            Status: {item.status}
                                        </Text>

                                        <View className="flex-row mt-3 gap-2">
                                            {item.status === 'ativo' && (
                                                <TouchableOpacity onPress={() => handleStatusAction(item.id, 'enviar')} className="bg-magenta px-4 py-2 rounded-full">
                                                    <Text className="text-white text-xs font-bold">Marcar Enviado</Text>
                                                </TouchableOpacity>
                                            )}
                                            {item.status === 'devolvido' && (
                                                <TouchableOpacity onPress={() => handleStatusAction(item.id, 'finalizar')} className="bg-green-500 px-4 py-2 rounded-full">
                                                    <Text className="text-white text-xs font-bold">Recebi de Volta</Text>
                                                </TouchableOpacity>
                                            )}
                                            {item.status === 'enviado' && <Text className="text-gray-400 text-xs italic mt-1">Aguardando cliente receber...</Text>}
                                            {item.status === 'recebido' && <Text className="text-gray-400 text-xs italic mt-1">Em uso pelo cliente...</Text>}
                                        </View>
                                    </View>

                                    <Image 
                                        source={item.roupa.imagens?.[0]?.url ? { uri: item.roupa.imagens[0].url } : require("@/src/assets/vestido.png")} 
                                        className="w-20 h-24 rounded-lg bg-gray-200" 
                                        resizeMode="cover"
                                    />
                                </View>
                            </View>
                        ))
                    )
                )}
            </View>
        </ScrollView>
    );
}