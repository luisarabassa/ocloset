import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, ScrollView, Modal } from "react-native"
import { useRouter } from "expo-router"
import { useState } from "react"
import { api } from "@/src/services/api"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { AntDesign } from "@expo/vector-icons"

export default function Login() {
  const router = useRouter()
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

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

  async function handleLogin() {
    if (!email.trim() || !password.trim()) {
      mostrarAlerta("Ops!", "Por favor, preencha todos os campos.", "error");
      return;
    }

    setLoading(true)

    try {
      const response = await api.post("/login/", {
        username: email, 
        password: password
      })

      const { token } = response.data;
      await AsyncStorage.setItem("@ocloset:token", token);
      
      mostrarAlerta("Bem-vindo(a)!", "Login realizado com sucesso.", "success", () => {
         router.replace("/(drawer)/(tabs)/perfil") 
      });

    } catch (error: any) {
      console.log(error)
      mostrarAlerta("Erro no Login", "Usuário ou senha incorretos.", "error");
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-pink-50">
      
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

      <View className="px-8 pt-10 flex-1">
        
        <Text className="text-magenta font-heading text-3xl mb-12">entre</Text>

        <View className="mb-6">
          <Text className="text-magenta font-body text-lg mb-2 ml-2">
            nome de usuário ou e-mail
          </Text>
          <TextInput
            className="border border-magenta rounded-full h-12 px-4 font-body text-base text-black"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            cursorColor="#DF23B6" 
          />
        </View>

        <View className="mb-10">
          <Text className="text-magenta font-body text-lg mb-2 ml-2">
            senha
          </Text>
          <TextInput
            secureTextEntry
            className="border border-magenta rounded-full h-12 px-4 font-body text-base text-black"
            value={password}
            onChangeText={setPassword}
            cursorColor="#DF23B6"
          />
        </View>

        <View className="items-center">
            <TouchableOpacity 
            className="bg-magenta rounded-full w-40 h-12 items-center justify-center mb-6"
            onPress={handleLogin}
            disabled={loading}
            >
            {loading ? (
                <ActivityIndicator color="#FFF" />
            ) : (
                <Text className="text-white font-bold text-xl">entrar</Text>
            )}
            </TouchableOpacity>
        </View>

        <View className="items-center mt-2">
          <Text className="text-center text-black font-body text-base">
            vc ainda não tem uma conta?
          </Text>
          <Text className="text-center text-black font-body text-base">
            não tem problema!
          </Text>
          <TouchableOpacity onPress={() => router.push("/cadastro")}>
            <Text className="text-magenta font-bold text-lg mt-1">
              crie uma aqui
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  );
}