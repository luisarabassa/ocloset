import { colors } from "@/src/styles/colors"
import { AntDesign, MaterialIcons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { View, Text, Image, TouchableOpacity, ScrollView, Modal } from "react-native"
import { useState, useCallback } from "react"
import { api } from "@/src/services/api"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useFocusEffect } from "@react-navigation/native"
import { Loading } from "@/src/components/loading"
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';

export default function Perfil() {
  const router = useRouter();
  const [perfil, setPerfil] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertConfig, setAlertConfig] = useState({ title: "", message: "", type: "success" });

  useFocusEffect(
    useCallback(() => {
      loadPerfil();
    }, [])
  );

  const mostrarAlerta = (title: string, message: string, type: "success" | "error") => {
      setAlertConfig({ title, message, type });
      setAlertVisible(true);
  };

  async function loadPerfil() {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("@ocloset:token");

      if (!token) {
        setPerfil(null);
        return;
      }

      const response = await api.get("/perfil/");
      setPerfil(response.data);

    } catch (error: any) {
      console.log("Erro ao carregar perfil:", error);
      if (error.response?.status === 401) {
        await AsyncStorage.removeItem("@ocloset:token");
        setPerfil(null);
      } 
      else if (error.response) {
        mostrarAlerta("Erro no Servidor", `Status: ${error.response.status}`, "error");
      }
      setPerfil(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleChangeProfilePicture() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1], 
        quality: 0.5,   
      });

      if (!result.canceled) {
        setLoading(true);
        const uri = result.assets[0].uri;
        const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
        const imageString = `data:image/jpeg;base64,${base64}`;

        await api.patch('/perfil/', { foto: imageString });

        mostrarAlerta("Sucesso!", "Sua foto de perfil foi atualizada.", "success");

        await loadPerfil();
      }
    } catch (error) {
      mostrarAlerta("Erro", "Não foi possível atualizar a foto.", "error");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await AsyncStorage.removeItem("@ocloset:token");
      setPerfil(null);
      router.replace("/(drawer)/(tabs)/login");
    } catch (e) {
      console.log("Erro ao sair", e);
    }
  }

  if (loading) {
    return <Loading />
  }

  if (!perfil) {
    return (
      <View className="flex-1 bg-white justify-center items-center px-6">
        <MaterialIcons name="account-circle" size={100} color={colors.magenta} />
        <Text className="text-2xl font-heading text-magenta mt-6 text-center">olá, visitante!</Text>
        <Text className="text-black font-body text-lg text-center mt-2 mb-10">
          faça login para ver seus dados.
        </Text>
        <TouchableOpacity onPress={() => router.push("/(drawer)/(tabs)/login")} className="bg-magenta w-full py-4 rounded-full items-center mb-4">
          <Text className="text-white font-bold text-lg">fazer login</Text>
        </TouchableOpacity>
      </View>
    )
  }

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

      <View className="px-6 py-4">
        <Text className="text-3xl font-bold text-magenta mb-4">
          oie, {perfil.nome}
        </Text>

        <View className="flex-row mb-8">
          <TouchableOpacity onPress={handleChangeProfilePicture} className="items-center">
            <Image
              source={
                perfil.foto
                  ? { uri: perfil.foto } 
                  : require("@/src/assets/minerva.png") 
              }
              className="w-24 h-24 rounded-full"
            />
            <Text className="text-xs text-magenta mt-1 font-medium">trocar foto</Text>
          </TouchableOpacity>
          <View className="gap-1 pl-3 pt-5">
            <Text className="text-magenta font-medium">{perfil.email}</Text>
            <Text className="text-magenta font-medium">{perfil.nome}</Text>
          </View>
        </View>

        <View className="mb-8">
          <TouchableOpacity 
            className="flex-row items-center mb-3 gap-1"
            onPress={() => router.push("/minhasInformacoes")}
          >
            <Text className="text-magenta font-subtitle text-lg">
              minhas informações
            </Text>
            <AntDesign name="arrow-right" size={13} color={colors.magenta} className="pt-[2.5px]" />
          </TouchableOpacity>
          
          <TouchableOpacity className="flex-row items-center gap-1 mb-3" onPress={() => router.push("/minhasReservas" as any)}>
            <Text className="text-magenta font-subtitle text-lg">
              minhas reservas
            </Text>
            <AntDesign name="arrow-right" size={13} color={colors.magenta} className="pt-[2.5px]" />
          </TouchableOpacity>

          <TouchableOpacity 
            className="flex-row items-center gap-1"
            onPress={() => router.push("/meusAnuncios")}
          >
            <Text className="text-magenta font-subtitle text-lg">
              meus anúncios
            </Text>
            <AntDesign name="arrow-right" size={13} color={colors.magenta} className="pt-[2.5px]" />
          </TouchableOpacity>
        </View>
        
        <View className="pt-48">
          <View className="border-t border-magenta mb-4 w-52" />
          <View className="flex gap-4">
            <TouchableOpacity onPress={() => router.push("/explorar")}>
              <Text className="text-magenta font-subtitle text-lg">explorar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/favoritos")}>
              <Text className="text-magenta font-subtitle text-lg">favoritos</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/conversas")}>
              <Text className="text-magenta font-subtitle text-lg">conversas</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/config")}>
              <Text className="text-magenta font-subtitle text-lg">configurações</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleLogout}>
              <Text className="text-magenta font-subtitle text-lg absolute bottom-8 right-0">sair</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    
    </ScrollView>
  )
}