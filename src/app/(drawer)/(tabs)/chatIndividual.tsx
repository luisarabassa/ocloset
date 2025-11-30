import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, Image, SafeAreaViewBase } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useState, useEffect, useRef } from "react";
import { ChatService, UsuarioService } from "@/src/services/api";
import { colors } from "@/src/styles/colors";
import { Ionicons, AntDesign } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ChatIndividual() {
    const params = useLocalSearchParams(); 
    const [mensagens, setMensagens] = useState<any[]>([]);
    const [texto, setTexto] = useState("");
    const [eu, setEu] = useState<any>(null);
    const flatListRef = useRef<FlatList>(null);

    useEffect(() => {
        async function init() {
            try {
                const meuPerfil = await UsuarioService.getPerfil();
                setEu(meuPerfil);
                loadMensagens();
            } catch (error) {
                console.log("Erro ao iniciar chat", error);
            }
        }
        init();

        const interval = setInterval(loadMensagens, 3000);
        return () => clearInterval(interval);
    }, []);

    async function loadMensagens() {
        try {
            if (!params.id) return;
            const dados = await ChatService.getConversa(Number(params.id));
            setMensagens(dados);
        } catch (e) { console.log(e); }
    }

    async function handleEnviar() {
        if (!texto.trim()) return;
        try {
            await ChatService.enviar(Number(params.id), texto);
            setTexto("");
            loadMensagens(); 
        } catch (e: any) {
            console.log("Erro ao enviar:", e.response?.data || e.message); 
        }
    }

    const fotoUri = typeof params.foto === 'string' && params.foto !== 'null' && params.foto !== '' 
        ? { uri: params.foto } 
        : require("@/src/assets/minerva.png");

    return (
        <KeyboardAvoidingView 
            style={{ flex: 1, backgroundColor: '#FFF8F6' }} 
            behavior={Platform.OS === "ios" ? "padding" : undefined} 
            keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
        >
            <View className="bg-magenta pt-2 pb-4 px-6 flex-row items-center shadow-sm">
                <TouchableOpacity onPress={() => router.back()} className="mr-4">
                    <AntDesign name="left" size={20} color="white" />
                </TouchableOpacity>
                
                <Image 
                    source={fotoUri} 
                    className="w-10 h-10 rounded-full mr-3"
                />
                
                <Text className="text-white font-subtitle text-xl flex-1" numberOfLines={1}>
                    {params.nome || 'Usuário'}
                </Text>
            </View>

            <FlatList
                ref={flatListRef}
                data={mensagens}
                keyExtractor={(item) => item.id.toString()}
                className="flex-1 px-4"
                contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
                renderItem={({ item }) => {
                    const souEu = item.remetente === eu?.id;
                    return (
                        <View 
                            className={`mb-3 max-w-[80%] p-3 rounded-2xl shadow-sm ${souEu ? 'self-end rounded-tr-none' : 'bg-white self-start rounded-tl-none'}`}
                            style={souEu ? { backgroundColor: '#F062C0' } : {}} 
                        >
                            <Text className={`${souEu ? 'text-white' : 'text-gray-700'} text-base`}>{item.texto}</Text>
                            <Text className={`text-[10px] mt-1 text-right ${souEu ? 'text-white/80' : 'text-gray-400'}`}>
                                {new Date(item.criado_em).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </Text>
                        </View>
                    )
                }}
            />

            <View className="p-4 mb-4 flex-row items-center gap-3">
                <TextInput
                    className="flex-1 bg-gray-100 rounded-full px-8 py-4 text-black text-base"
                    placeholder="digite uma mensagem..."
                    placeholderTextColor="#999"
                    value={texto}
                    onChangeText={setTexto}
                    multiline
                    maxLength={500}
                />
                <TouchableOpacity onPress={handleEnviar} className="bg-magenta p-3 rounded-full shadow-md">
                    <Ionicons name="send" size={20} color="white" />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}