import { View, Text, TextInput, TouchableOpacity, Image, ActivityIndicator, ScrollView, Modal } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useState } from "react";
import { colors } from "@/src/styles/colors";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { AvaliacaoService } from "@/src/services/api";


export default function Avaliar() {
    const params = useLocalSearchParams();
    const [nota, setNota] = useState(0);
    const [comentario, setComentario] = useState("");
    const [loading, setLoading] = useState(false);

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

    async function handleEnviar() {
        if (nota === 0) {
            mostrarAlerta("Avaliação", "Por favor, selecione uma nota de 1 a 5 estrelas.", "error");
            return;
        }

        setLoading(true);
        try {
            await AvaliacaoService.createAvaliacao({
                roupa: Number(params.roupaId),
                nota: nota,
                comentario: comentario
            });

            mostrarAlerta(
                "Obrigado!", 
                "Sua avaliação foi enviada com sucesso.", 
                "success", 
                () => router.push("/minhasReservas")
            );
        } catch (error) {
            console.log(error);
            mostrarAlerta("Erro", "Não foi possível enviar a avaliação.", "error");
        } finally {
            setLoading(false);
        }
    }

    return (
        <ScrollView className="flex-1 bg-pink-50">
             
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

            <View className="p-6">
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="text-magenta font-heading text-3xl">avaliar produto</Text>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Text className="text-magenta font-medium">voltar</Text>
                    </TouchableOpacity>
                </View>

                <View className="flex-row items-center bg-white p-4 rounded-2xl mb-8 shadow-sm">
                    <Image 
                        source={params.foto ? { uri: params.foto as string } : require("@/src/assets/vestido.png")}
                        className="w-20 h-20 rounded-xl bg-gray-200 mr-4"
                    />
                    <View>
                        <Text className="text-black font-bold text-lg">{params.marca}</Text>
                        <Text className="text-gray-500 text-sm">Como foi sua experiência?</Text>
                    </View>
                </View>

                <View className="items-center mb-8">
                    <Text className="text-magenta font-medium mb-2">selecione sua nota:</Text>
                    <View className="flex-row gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <TouchableOpacity key={star} onPress={() => setNota(star)}>
                                <AntDesign 
                                    name={star <= nota ? "star" : "staro" as any} 
                                    size={40} 
                                    color={colors.magenta} 
                                />
                            </TouchableOpacity> 
                        ))}
                    </View>
                </View>

                <View className="mb-8">
                    <Text className="text-magenta font-medium mb-2 ml-2">deixe um comentário (opcional):</Text>
                    <TextInput
                        className="bg-white rounded-2xl p-4 text-gray-600 h-40 border border-pink-100"
                        multiline
                        textAlignVertical="top"
                        placeholder="Escreva aqui o que achou da peça, do caimento, etc..."
                        placeholderTextColor="#E596C8"
                        value={comentario}
                        onChangeText={setComentario}
                    />
                </View>

                <TouchableOpacity 
                    className="bg-magenta py-4 rounded-full items-center shadow-sm"
                    onPress={handleEnviar}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white font-bold text-xl">enviar avaliação</Text>
                    )}
                </TouchableOpacity>
            </View>
        </ScrollView>
    )
}