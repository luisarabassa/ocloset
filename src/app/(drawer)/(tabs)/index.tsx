import Card from '@/src/components/card';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { colors } from '@/src/styles/colors';
import { AntDesign } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useState, useCallback } from 'react';
import { RoupaService } from '@/src/services/api';

export default function Home() {
  const [roupas, setRoupas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [comoFuncionaVisible, setComoFuncionaVisible] = useState(false);
  const [pecaDanificadaVisible, setPecaDanificadaVisible] = useState(false);
  const [tamanhoQualidadeVisible, setTamanhoQualidadeVisible] = useState(false);
  const [entregaDevolucaoVisible, setEntregaDevolucaoVisible] = useState(false);
  const [pagamentoVisible, setPagamentoVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      async function loadHomeData() {
        try {
          const dados = await RoupaService.getListaRoupas();
          setRoupas(dados);
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      }
      loadHomeData();
    }, [])
  );

  return (
    <ScrollView className='flex-1 bg-white'>
      <View className="px-8 py-6">
        <View className='flex-row items-center justify-between mb-4'>
          <Text className='text-magenta font-heading text-3xl'>
            new in
          </Text>
          <TouchableOpacity onPress={() => router.push("/explorar")}>
            <View className='flex-row gap-2 items-center'>
              <Text className='text-magenta font-medium'>
                ver mais
              </Text>
              <AntDesign name="arrow-right" size={15} color={colors.magenta} />
            </View>
          </TouchableOpacity>
        </View>
        
        {loading ? (
           <ActivityIndicator color={colors.magenta} />
        ) : (
           <Card dados={roupas.slice(0, 4)} />
        )}
      </View>

      <View className='items-center'>
        <View className="h-px w-80 bg-magenta my-2" />
      </View>
      
      <View className="px-8 py-6">
        <View className='flex-row items-center justify-between mb-4'>
          <Text className='text-magenta font-heading text-3xl'>
            vc vai gostar
          </Text>
          <TouchableOpacity onPress={() => router.push("/explorar")}>
            <View className='flex-row gap-2 items-center'>
              <Text className='text-magenta font-medium'>
                ver mais
              </Text>
              <AntDesign name="arrow-right" size={15} color={colors.magenta} />
            </View>
          </TouchableOpacity>
        </View>
        
        {loading ? (
           <ActivityIndicator color={colors.magenta} />
        ) : (
           <Card dados={roupas.slice(4, 8)} />
        )}
      </View>

      <View className='items-center'>
        <View className="h-px w-80 bg-magenta my-2" />
      </View>

      <View className="px-8 py-6">
        <View className='flex-row items-center justify-between mb-4'>
          <Text className='text-magenta font-heading text-3xl'>
            tudo que vc quer saber
          </Text>
        </View>

         <View className='w-[95%] mb-5'>
          <View className='mb-4'>
            <TouchableOpacity
              className='flex-row gap-2 items-center'
              onPress={() => setComoFuncionaVisible(!comoFuncionaVisible)}
            >
              <AntDesign
                name={comoFuncionaVisible ? "down" : "right"}
                size={18}
                color={colors.magenta}
                className='pt-[3.5px]'
              />
              <Text className='font-medium text-xl'>
                como O Closet funciona?
              </Text>
            </TouchableOpacity>

            {comoFuncionaVisible && (
              <View className='mt-2 ml-6'>
                <Text className='text-black font-body text-lg leading-6'>
                  Conectamos pessoas! Alugue peças incríveis de pessoas reais ou ganhe uma renda extra com as suas.
                  Todo o processo, do aluguel ao pagamento, é feito com segurança pelo app.
                </Text>
              </View>
            )}
          </View>

          <View className='mb-4'>
            <TouchableOpacity
              className='flex-row gap-2 items-center'
              onPress={() => setPecaDanificadaVisible(!pecaDanificadaVisible)}
            >
              <AntDesign
                name={pecaDanificadaVisible ? "down" : "right"}
                size={18}
                color={colors.magenta}
                className='pb-[20px]'
              />
              <Text className='font-medium text-xl'>
                o que acontece se a minha peça for danificada?
              </Text>
            </TouchableOpacity>

            {pecaDanificadaVisible && (
              <View className='mt-2 ml-6'>
                <Text className='font-body text-lg leading-6 text-black'>
                  Sua peça está protegida. Utilizamos um sistema de caução de segurança e avaliações de usuários.
                  Em caso de problemas, nossa mediação garante o seu ressarcimento.
                </Text>
              </View>
            )}
          </View>

          <View className='mb-4'>
            <TouchableOpacity
              className='flex-row gap-2 items-center'
              onPress={() => setTamanhoQualidadeVisible(!tamanhoQualidadeVisible)}
            >
              <AntDesign
                name={tamanhoQualidadeVisible ? "down" : "right"}
                size={18}
                color={colors.magenta}
                className='pb-[20px]'
              />
              <Text className='font-medium text-xl'>
                como ter certeza do tamanho e qualidade?
              </Text>
            </TouchableOpacity>

            {tamanhoQualidadeVisible && (
              <View className='mt-2 ml-6'>
                <Text className='font-body text-lg leading-6 text-black'>
                  Veja fotos reais, medidas detalhadas e avaliações de quem já alugou.
                  Se ainda tiver dúvidas, use nosso chat para falar diretamente com a dona da peça!
                </Text>
              </View>
            )}
          </View>

          <View className='mb-4'>
            <TouchableOpacity
              className='flex-row gap-2 items-center'
              onPress={() => setEntregaDevolucaoVisible(!entregaDevolucaoVisible)}
            >
              <AntDesign
                name={entregaDevolucaoVisible ? "down" : "right"}
                size={18}
                color={colors.magenta}
                className='pb-[20px]'
              />
              <Text className='font-medium text-xl'>
                como funciona a entrega e a devolução?
              </Text>
            </TouchableOpacity>

            {entregaDevolucaoVisible && (
              <View className='mt-2 ml-6'>
                <Text className='font-body text-lg leading-6 text-black'>
                  A entrega é flexível e combinada entre os usuários (pessoalmente ou por apps de entrega).
                  Todo o processo é registrado na plataforma para a segurança de todos.
                </Text>
              </View>
            )}
          </View>

          <View className='mb-4'>
            <TouchableOpacity
              className='flex-row gap-2 items-center'
              onPress={() => setPagamentoVisible(!pagamentoVisible)}
            >
              <AntDesign
                name={pagamentoVisible ? "down" : "right"}
                size={18}
                color={colors.magenta}
                className='pb-[20px]'
              />
              <Text className='font-medium text-xl'>
                o pagamento pela plataforma é seguro?
              </Text>
            </TouchableOpacity>

            {pagamentoVisible && (
              <View className='mt-2 ml-6'>
                <Text className='font-body text-lg leading-6 text-black'>
                  Sim! O pagamento é processado em ambiente seguro e o valor só é liberado para o locador 24h após a confirmação da entrega. 
                  Segurança para quem aluga e para quem paga.
                </Text>
              </View>
            )}
          </View>

        </View>
      </View>
    </ScrollView >
  );
}