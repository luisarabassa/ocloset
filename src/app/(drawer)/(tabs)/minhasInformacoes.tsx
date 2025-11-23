import { View, Text, ScrollView, ActivityIndicator, Image, TouchableOpacity, Modal } from "react-native";
import { useEffect, useState } from "react";
import { UsuarioService, api } from "@/src/services/api";
import { colors } from "@/src/styles/colors";
import { MaterialIcons, FontAwesome, Entypo, AntDesign } from "@expo/vector-icons";
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';

export default function MinhasInformacoes() {
    const [perfil, setPerfil] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [loadingFoto, setLoadingFoto] = useState(false);

    const [alertVisible, setAlertVisible] = useState(false);
    const [alertConfig, setAlertConfig] = useState({ title: "", message: "", type: "success" });

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        try {
            const dados = await UsuarioService.getPerfil();
            setPerfil(dados);
        } catch (error) {
            console.log("Erro ao carregar perfil:", error);
        } finally {
            setLoading(false);
        }
    }

    const mostrarAlerta = (title: string, message: string, type: "success" | "error") => {
        setAlertConfig({ title, message, type });
        setAlertVisible(true);
    };

    async function handleChangeProfilePicture() {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.5,
            });
   
            if (!result.canceled) {
                setLoadingFoto(true);
                const uri = result.assets[0].uri;
                const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
                const imageString = `data:image/jpeg;base64,${base64}`;
   
                await api.patch('/perfil/', { foto: imageString });
                
                mostrarAlerta("Sucesso!", "Sua nova foto de perfil ficou ótima.", "success");
                
                await loadData();
            }
        } catch (error) {
            mostrarAlerta("Ops!", "Não foi possível atualizar a foto. Tente novamente.", "error");
            console.log(error);
        } finally {
            setLoadingFoto(false);
        }
     }

    if (loading) {
        return <ActivityIndicator size="large" color={colors.magenta} className="mt-20" />;
    }

    if (!perfil) return null;

    const fotoUsuario = perfil.foto ? { uri: perfil.foto } : require("@/src/assets/minerva.png");

    return (
        <ScrollView className="flex-1 bg-white">
            
            <Modal transparent visible={alertVisible} animationType="fade" onRequestClose={() => setAlertVisible(false)}>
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
                            onPress={() => setAlertVisible(false)}
                            className="bg-magenta w-full py-3 rounded-full items-center"
                        >
                            <Text className="text-white font-bold text-lg">fechar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <View className="px-6 mt-6 mb-6">
                 <Text className="text-magenta font-heading text-3xl">minhas informações</Text>
            </View>

            <View className="px-6 pb-10">
                <View className="items-center mb-8">
                    <TouchableOpacity onPress={handleChangeProfilePicture} disabled={loadingFoto} className="relative">
                        {loadingFoto ? (
                            <View className="w-32 h-32 rounded-full mb-3 border-2 border-magenta items-center justify-center bg-gray-100">
                                <ActivityIndicator color={colors.magenta} />
                            </View>
                        ) : (
                            <>
                                <Image source={fotoUsuario} className="w-32 h-32 rounded-full mb-3 border-2 border-magenta" />
                                <View className="absolute bottom-3 right-0 bg-magenta rounded-full p-2 border-2 border-white">
                                    <MaterialIcons name="edit" size={16} color="white" />
                                </View>
                            </>
                        )}
                    </TouchableOpacity>
                    <Text className="text-2xl font-bold text-magenta">{perfil.nome}</Text>
                    <Text className="text-gray-500 font-body">@{perfil.username || perfil.email.split('@')[0]}</Text>
                </View>

                <View className="gap-4">
                    <View className="flex-row items-center bg-pink-50 p-4 rounded-xl">
                        <MaterialIcons name="email" size={24} color={colors.magenta} />
                        <View className="ml-4">
                            <Text className="text-xs text-gray-500 uppercase font-bold">E-mail</Text>
                            <Text className="text-black font-body text-base">{perfil.email}</Text>
                        </View>
                    </View>

                    <View className="flex-row items-center bg-pink-50 p-4 rounded-xl">
                        <FontAwesome name="phone" size={24} color={colors.magenta} />
                        <View className="ml-4">
                            <Text className="text-xs text-gray-500 uppercase font-bold">Celular</Text>
                            <Text className="text-black font-body text-base">{perfil.telefone || "Não informado"}</Text>
                        </View>
                    </View>

                    <View className="flex-row items-center bg-pink-50 p-4 rounded-xl">
                        <FontAwesome name="id-card-o" size={20} color={colors.magenta} />
                        <View className="ml-4">
                            <Text className="text-xs text-gray-500 uppercase font-bold">CPF</Text>
                            <Text className="text-black font-body text-base">{perfil.cpf || "Não informado"}</Text>
                        </View>
                    </View>

                    <View className="flex-row items-start bg-pink-50 p-4 rounded-xl">
                        <Entypo name="location-pin" size={24} color={colors.magenta} />
                        <View className="ml-4 flex-1">
                            <Text className="text-xs text-gray-500 uppercase font-bold mb-1">Endereço</Text>
                            <Text className="text-black font-body text-base">{perfil.endereco ? perfil.endereco : "Rua não informada"}</Text>
                            <View className="flex-row mt-1">
                                <Text className="text-gray-600 font-body mr-2">{perfil.bairro || "Bairro --"}</Text>
                                <Text className="text-gray-400">•</Text>
                                <Text className="text-gray-600 font-body ml-2">{perfil.cidade || "Cidade --"}</Text>
                            </View>
                        </View>
                    </View>
                </View>
                
                <View className="mt-10 items-center">
                    <Text className="text-gray-400 text-xs">
                        Membro desde {new Date(perfil.criado_em).toLocaleDateString('pt-BR')}
                    </Text>
                </View>
            </View>
        </ScrollView>
    )
}