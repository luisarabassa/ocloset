import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Modal, Keyboard } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { UsuarioService } from "@/src/services/api";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/styles/colors";

export default function Cadastro() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadingCep, setLoadingCep] = useState(false); 

  const [nome, setNome] = useState("");
  const [usuario, setUsuario] = useState("");
  const [celular, setCelular] = useState("");
  const [dataNasc, setDataNasc] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [confirmaEmail, setConfirmaEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmaSenha, setConfirmaSenha] = useState("");
  
  const [cep, setCep] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [numero, setNumero] = useState("");
  const [complemento, setComplemento] = useState("");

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

  const buscarCep = async (texto: string) => {
    const cepLimpo = texto.replace(/\D/g, '');
    setCep(texto); 

    if (cepLimpo.length === 8) {
        setLoadingCep(true);
        try {
            const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
            const data = await response.json();

            if (data.erro) {
                mostrarAlerta("Erro", "CEP não encontrado.", "error");
                return;
            }

            setLogradouro(data.logradouro);
            setBairro(data.bairro);
            setCidade(data.localidade);
            setUf(data.uf);
            
            Keyboard.dismiss();

        } catch (error) {
            console.log(error);
        } finally {
            setLoadingCep(false);
        }
    }
  };

  async function handleCadastro() {
    if (!nome || !email || !senha || !cpf) {
      mostrarAlerta("Atenção", "Preencha os campos obrigatórios (*)", "error");
      return;
    }
    if (email !== confirmaEmail) {
      mostrarAlerta("Erro", "Os e-mails não coincidem.", "error");
      return;
    }
    if (senha !== confirmaSenha) {
      mostrarAlerta("Erro", "As senhas não coincidem.", "error");
      return;
    }

    setLoading(true);

    try {
      const dadosCadastro = {
        email: email,
        nome: nome,
        cpf: cpf, 
        telefone: celular,
        password: senha,
        password2: confirmaSenha,
        cidade: cidade,
        bairro: bairro,
        endereco: `${logradouro}, ${numero} ${complemento ? '- ' + complemento : ''}`
      };

      await UsuarioService.cadastrar(dadosCadastro);

      mostrarAlerta(
        "Sucesso!", 
        "Conta criada com sucesso. Faça login.", 
        "success", 
        () => router.push("/login")
      );

    } catch (error: any) {
      console.log(error.response?.data);
      let msg = "Não foi possível criar a conta.";
      if (error.response?.data) {
          const chaves = Object.keys(error.response.data);
          if (chaves.length > 0) {
              const primeiraChave = chaves[0];
              const erroMsg = error.response.data[primeiraChave];
              msg = `${primeiraChave}: ${Array.isArray(erroMsg) ? erroMsg[0] : erroMsg}`;
          }
      }
      mostrarAlerta("Erro", msg, "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView className="flex-1 bg-pink-50">
      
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
                    onPress={() => {
                        setAlertVisible(false);
                        if (alertConfig.callback) alertConfig.callback();
                    }}
                    className="bg-magenta w-full py-3 rounded-full items-center"
                >
                    <Text className="text-white font-bold text-lg">fechar</Text>
                </TouchableOpacity>
            </View>
        </View>
      </Modal>

      <View className="px-8 py-6 pb-10">
        
        <View className="flex-row justify-between items-center mb-6">
            <Text className="text-magenta font-heading text-3xl">criar conta</Text>
            <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-magenta font-medium">voltar</Text>
            </TouchableOpacity>
        </View>

        <Text className="text-magenta ml-2 mb-1 text-sm">nome + sobrenome *</Text>
        <TextInput 
          className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
          value={nome}
          onChangeText={setNome}
        />

        <Text className="text-magenta ml-2 mb-1 text-sm">usuário *</Text>
        <TextInput 
          className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
          value={usuario}
          onChangeText={setUsuario}
        />

        <Text className="text-magenta ml-2 mb-1 text-sm">CPF *</Text>
        <TextInput 
          className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
          value={cpf}
          onChangeText={setCpf}
          keyboardType="numeric"
          placeholder="000.000.000-00"
        />

        <View className="flex-row justify-between gap-2">
            <View className="flex-1">
                <Text className="text-magenta ml-2 mb-1 text-sm">celular *</Text>
                <TextInput 
                  className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
                  value={celular}
                  onChangeText={setCelular}
                  keyboardType="phone-pad"
                />
            </View>
            <View className="flex-1">
                <Text className="text-magenta ml-2 mb-1 text-sm">data de nasc. *</Text>
                <TextInput 
                  className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
                  value={dataNasc}
                  onChangeText={setDataNasc}
                  placeholder="DD/MM/AAAA"
                />
            </View>
        </View>

        <Text className="text-magenta ml-2 mb-1 text-sm">e-mail *</Text>
        <TextInput 
          className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text className="text-magenta ml-2 mb-1 text-sm">confirme seu e-mail *</Text>
        <TextInput 
          className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
          value={confirmaEmail}
          onChangeText={setConfirmaEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text className="text-magenta ml-2 mb-1 text-sm">senha *</Text>
        <TextInput 
          className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />

        <Text className="text-magenta ml-2 mb-1 text-sm">confirme sua senha *</Text>
        <TextInput 
          className="border border-magenta rounded-full px-4 py-2 mb-2 bg-pink-50"
          value={confirmaSenha}
          onChangeText={setConfirmaSenha}
          secureTextEntry
        />

        <Text className="text-xs text-magenta mb-6 pl-2">
          sua senha deve ter 8 caracteres, sendo 1 letra minúscula, 1 maiúscula, 1 número e 1 caractere especial.
        </Text>

        <View className="h-[1px] bg-magenta/30 w-full my-4" />

        <Text className="text-magenta ml-2 mb-1 text-sm">CEP</Text>
        <View className="relative justify-center">
            <TextInput 
              className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
              value={cep}
              onChangeText={buscarCep} 
              keyboardType="numeric"
              maxLength={8}
            />
            {loadingCep && (
                <ActivityIndicator size="small" color={colors.magenta} className="absolute right-4 top-3" />
            )}
        </View>

        <View className="flex-row justify-between gap-2">
            <View className="flex-[0.7]">
                <Text className="text-magenta ml-2 mb-1 text-sm">cidade</Text>
                <TextInput 
                  className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
                  value={cidade}
                  onChangeText={setCidade}
                />
            </View>
            <View className="flex-[0.3]">
                <Text className="text-magenta ml-2 mb-1 text-sm">UF</Text>
                <TextInput 
                  className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
                  value={uf}
                  onChangeText={setUf}
                />
            </View>
        </View>

        <Text className="text-magenta ml-2 mb-1 text-sm">logradouro</Text>
        <TextInput 
          className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
          value={logradouro}
          onChangeText={setLogradouro}
        />

        <View className="flex-row justify-between gap-2">
            <View className="flex-[0.7]">
                <Text className="text-magenta ml-2 mb-1 text-sm">bairro</Text>
                <TextInput 
                  className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
                  value={bairro}
                  onChangeText={setBairro}
                />
            </View>
            <View className="flex-[0.3]">
                <Text className="text-magenta ml-2 mb-1 text-sm">nº</Text>
                <TextInput 
                  className="border border-magenta rounded-full px-4 py-2 mb-4 bg-pink-50"
                  value={numero}
                  onChangeText={setNumero}
                />
            </View>
        </View>

        <Text className="text-magenta ml-2 mb-1 text-sm">complemento</Text>
        <TextInput 
          className="border border-magenta rounded-full px-4 py-2 mb-6 bg-pink-50"
          value={complemento}
          onChangeText={setComplemento}
        />

        <Text className="text-magenta text-center text-xs mb-6 px-4">
            ao clicar em continuar, vc concorda com nossos <Text className="font-bold">termos e condições</Text>
        </Text>

        <TouchableOpacity
            onPress={handleCadastro}
            disabled={loading}
            className="bg-magenta rounded-full py-3 items-center mb-6 shadow-sm"
        >
            {loading ? (
                <ActivityIndicator color="white" />
            ) : (
                <Text className="text-white font-bold text-xl">continuar</Text>
            )}
        </TouchableOpacity>
        
        <View className="items-center mb-10">
            <Text className="text-magenta font-bold text-sm">por que queremos saber seu endereço?</Text>
            <Text className="text-magenta text-center text-xs px-2">
                para podermos personalizar nossas recomendações e te mostrar produtos legais pertinho de vc
            </Text>
            <Text className="text-magenta font-bold text-sm mt-2">fica tranquila! <Text className="font-normal">seus dados estão seguros com a gente &lt;3</Text></Text>
        </View>

      </View>
    </ScrollView>
  );
}