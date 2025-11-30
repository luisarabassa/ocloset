import { colors } from '@/src/styles/colors';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { RoupaService, api } from '../../../services/api';

const TIPOS_ROUPAS = ["blusas", "calças", "camisas", "casacos e jaquetas", "saias", "shorts e bermudas", "vestidos", "macacões"];
const TIPOS_ACESSORIOS = ["cintos", "acessórios para cabeça", "bolsas"];
const TIPOS_SAPATOS = ["botas", "saltos", "sandálias e rasteirinhas", "sapatilhas", "mules", "tênis"];
const CORES = ["Rosa", "Azul", "Preto", "Branco", "Vermelho", "Verde", "Amarelo", "Estampado", "Bege", "Cinza"];
const TAMANHOS = ["PP", "P", "M", "G", "GG", "Único", "34", "35", "36", "37", "38", "39", "40"];
const OCASIOES = ["Casual", "Festa", "Trabalho", "Praia", "Esporte", "Noite"];
const CATEGORIAS = [
    { label: "Roupas", value: "roupas" },
    { label: "Acessórios", value: "acessorios" },
    { label: "Sapatos", value: "sapatos" }
];

type SelectProps = {
    label: string;
    value: string;
    options: string[] | { label: string, value: string }[];
    onChange: (val: string) => void;
    placeholder?: string;
}

function CustomSelect({ label, value, options, onChange, placeholder = "selecione" }: SelectProps) {
    const [modalVisible, setModalVisible] = useState(false);

    const getLabel = (val: string) => {
        if (!val) return null;
        const found = options.find((opt: any) => (typeof opt === 'string' ? opt === val : opt.value === val));
        if (typeof found === 'string') return found;
        return found ? found.label : val;
    };

    return (
        <View className="mb-4">
            <Text className="text-magenta ml-4 mb-1 text-sm font-medium">{label}</Text>

            <TouchableOpacity
                onPress={() => setModalVisible(true)}
                className="border border-magenta rounded-full px-5 h-12 bg-transparent flex-row items-center justify-between"
            >
                <Text className={value ? "text-magenta font-medium" : "text-[#E596C8]"}>
                    {getLabel(value) || placeholder}
                </Text>
                <AntDesign name="down" size={14} color={colors.magenta} />
            </TouchableOpacity>

            <Modal visible={modalVisible} transparent animationType="fade">
                <TouchableOpacity
                    className="flex-1 bg-black/30 justify-center px-6"
                    activeOpacity={1}
                    onPress={() => setModalVisible(false)}
                >
                    <View className="bg-white rounded-3xl border border-magenta max-h-[60%] overflow-hidden py-2">
                        <View className="border-b border-magenta/30 pb-2 mb-2 px-5 flex-row justify-between items-center">
                            <Text className="text-magenta font-bold text-lg">{placeholder}</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <AntDesign name="close" size={20} color={colors.magenta} />
                            </TouchableOpacity>
                        </View>

                        <FlatList
                            data={options as any}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item }) => {
                                const itemValue = typeof item === 'string' ? item : item.value;
                                const itemLabel = typeof item === 'string' ? item : item.label;
                                return (
                                    <TouchableOpacity
                                        className="py-3 px-5 border-b border-magenta/10"
                                        onPress={() => {
                                            onChange(itemValue);
                                            setModalVisible(false);
                                        }}
                                    >
                                        <Text className="text-magenta text-base font-body">{itemLabel}</Text>
                                    </TouchableOpacity>
                                )
                            }}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
}

export default function Inclusao() {
    const [titulo, setTitulo] = useState('');
    const [categoria, setCategoria] = useState('');
    const [tipo, setTipo] = useState('');
    const [cor, setCor] = useState('');
    const [tamanho, setTamanho] = useState('');
    const [marca, setMarca] = useState('');
    const [descricao, setDescricao] = useState('');
    const [valor, setValor] = useState('');
    const [cuidados, setCuidados] = useState('');
    const [ocasiao, setOcasiao] = useState('');
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<string[]>([]);

    const [alertVisible, setAlertVisible] = useState(false);
    const [alertConfig, setAlertConfig] = useState({ title: "", message: "", type: "success" });

    useEffect(() => { setTipo(''); }, [categoria]);

    const resetForm = () => {
        setTitulo(''); setCategoria(''); setTipo(''); setCor(''); setTamanho('');
        setMarca(''); setDescricao(''); setValor(''); setCuidados(''); setOcasiao(''); setImages([]);
    };

    const mostrarAlerta = (title: string, message: string, type: "success" | "error") => {
        setAlertConfig({ title, message, type });
        setAlertVisible(true);
    };

    const getListaTipos = () => {
        if (categoria === 'roupas') return TIPOS_ROUPAS;
        if (categoria === 'acessorios') return TIPOS_ACESSORIOS;
        if (categoria === 'sapatos') return TIPOS_SAPATOS;
        return [];
    };

    const handleAddPhoto = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [4, 4], quality: 0.5, allowsMultipleSelection: true,
            });
            if (!result.canceled) { setImages(prev => [...prev, ...result.assets.map(asset => asset.uri)]); }
        } catch (error) { mostrarAlerta("Erro", "Não foi possível abrir a galeria.", "error"); }
    }

    const handleAddCamera = async () => {
        try {
            const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
            if (permissionResult.granted === false) { mostrarAlerta("Permissão necessária", "Acesso à câmera negado.", "error"); return; }
            const result = await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [4, 4], quality: 0.5, });
            if (!result.canceled) { setImages(prev => [...prev, result.assets[0].uri]); }
        } catch (error) { mostrarAlerta("Erro", "Não foi possível abrir a câmera.", "error"); }
    }

    const removeImage = (indexToRemove: number) => { setImages(prev => prev.filter((_, index) => index !== indexToRemove)); }

    const getBase64 = async (uri: string) => {
        try { const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 }); return `data:image/jpeg;base64,${base64}`; } catch (e) { return null; }
    }

    const handlePublicarRoupa = async () => {
        if (!titulo || !categoria || !tipo || !valor || images.length === 0) {
            mostrarAlerta("Campos obrigatórios", "Preencha título, categoria, tipo, valor e adicione fotos.", "error");
            return;
        }

        setLoading(true);

        const dadosDaRoupa = {
            marca: marca || 'Não Informada',
            cor: cor,
            tamanho: tamanho,
            descricao: `${titulo}\n\n${descricao}`,
            categoria, tipo,
            cuidados: cuidados || 'Instruções não fornecidas',
            ocasiao: ocasiao || 'Outra',
            valor: parseFloat(valor.replace(',', '.')),
            status: "disponivel",
        };

        try {
            const roupaCriada = await RoupaService.createRoupa(dadosDaRoupa);

            try {
                for (const uri of images) {
                    const base64 = await getBase64(uri);
                    if (base64) {
                        await api.post('/roupas-imagens/', {
                            roupa: roupaCriada.id,
                            url: base64
                        });
                    }
                }
            } catch (imgError) {
                console.log("Erro upload imagem (não crítico):", imgError);
            }

            mostrarAlerta("Sucesso!", "Peça publicada!", "success");
            resetForm();

        } catch (error: any) {
            console.error("Erro na Publicação:", error);
            mostrarAlerta("Ops!", "Falha ao conectar com o servidor.", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView className="flex-1 bg-white px-6">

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

            <View className="px-2 py-6">
                <Text className="text-magenta font-heading text-3xl mb-6">anunciar</Text>
                <View className='px-6'>

                    <View className="mb-4">
                        <Text className="text-magenta ml-4 mb-1 text-sm font-medium">título *</Text>
                        <TextInput
                            className="border border-magenta rounded-full px-5 py-2 text-magenta font-medium bg-transparent h-12"
                            placeholder="ex: Vestido Floral Zara" placeholderTextColor="#E596C8"
                            onChangeText={setTitulo} value={titulo}
                        />
                    </View>

                    <CustomSelect label="o que é? *" value={categoria} onChange={setCategoria} options={CATEGORIAS} />

                    {categoria !== '' && (
                        <CustomSelect label="qual tipo? *" value={tipo} onChange={setTipo} options={getListaTipos()} placeholder="selecione o tipo" />
                    )}

                    <CustomSelect label="cor *" value={cor} onChange={setCor} options={CORES} />
                    <CustomSelect label="tamanho *" value={tamanho} onChange={setTamanho} options={TAMANHOS} />
                    <CustomSelect label="ocasião" value={ocasiao} onChange={setOcasiao} options={OCASIOES} />

                    <View className="mb-4">
                        <Text className="text-magenta ml-4 mb-1 text-sm font-medium">marca</Text>
                        <TextInput
                            className="border border-magenta rounded-full px-5 py-2 text-magenta font-medium bg-transparent h-12"
                            placeholder="escreva aqui" placeholderTextColor="#E596C8" onChangeText={setMarca} value={marca}
                        />
                    </View>

                    <View className="mb-4">
                        <Text className="text-magenta ml-4 mb-1 text-sm font-medium">cuidados</Text>
                        <TextInput
                            className="border border-magenta rounded-full px-5 py-2 text-magenta font-medium bg-transparent h-12"
                            placeholder="escreva aqui" placeholderTextColor="#E596C8" onChangeText={setCuidados} value={cuidados}
                        />
                    </View>

                    <View className="mb-4">
                        <Text className="text-magenta ml-4 mb-1 text-sm font-medium">valor (R$) *</Text>
                        <TextInput
                            className="border border-magenta rounded-full px-5 py-2 text-magenta font-medium bg-transparent h-12"
                            placeholder="ex: 150.00" placeholderTextColor="#E596C8" onChangeText={setValor} value={valor} keyboardType='numeric'
                        />
                    </View>

                    <View className="mb-6">
                        <Text className="text-magenta ml-4 mb-1 text-sm font-medium">descrição *</Text>
                        <TextInput
                            className="border border-magenta rounded-2xl px-5 py-3 h-32 text-magenta font-medium bg-transparent"
                            placeholder="conte mais detalhes..." placeholderTextColor="#E596C8" multiline textAlignVertical="top" onChangeText={setDescricao} value={descricao}
                        />
                    </View>

                    <Text className="mb-2 text-magenta font-medium text-sm ml-4">adicione fotos e/ou vídeos: *</Text>

                    {images.length > 0 && (
                        <ScrollView horizontal className="mb-4 ml-2 pt-3 pr-3" showsHorizontalScrollIndicator={false}>
                            {images.map((uri, index) => (
                                <View key={index} className="mr-3 relative">
                                    <Image source={{ uri: uri }} className="w-20 h-20 rounded-xl border border-magenta" />
                                    <TouchableOpacity onPress={() => removeImage(index)} className="absolute -top-2 -right-2 bg-magenta rounded-full w-6 h-6 items-center justify-center border border-white">
                                        <AntDesign name="close" size={12} color="white" />
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </ScrollView>
                    )}

                    <View className="flex-row gap-4 mb-10 px-1">
                        <TouchableOpacity onPress={handleAddPhoto} className="flex-1 aspect-square border border-magenta rounded-2xl justify-center items-center bg-transparent">
                            <Ionicons name="image" size={40} color={colors.magenta} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleAddCamera} className="flex-1 aspect-square border border-magenta rounded-2xl justify-center items-center bg-transparent">
                            <Ionicons name="videocam" size={40} color={colors.magenta} />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity className="bg-magenta rounded-full py-4 mb-10 items-center mx-10" onPress={handlePublicarRoupa} disabled={loading}>
                        {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-bold text-xl">publicar</Text>}
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    )
}