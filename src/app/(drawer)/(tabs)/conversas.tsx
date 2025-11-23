import { View, Text, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useEffect, useState, useCallback } from 'react';
import { ChatService } from '@/src/services/api';
import { router, useFocusEffect } from 'expo-router';
import { colors } from '@/src/styles/colors';

export default function Conversas() {
  const [contatos, setContatos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadContatos();
    }, [])
  );

  async function loadContatos() {
    try {
      setLoading(true);
      const dados = await ChatService.getContatos();
      const dadosOrdenados = dados.sort((a: any, b: any) => {
          return new Date(b.data).getTime() - new Date(a.data).getTime();
      });
      setContatos(dadosOrdenados);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView className='flex-1 bg-white'>
      <View className="px-7 py-5">
        <Text className='text-magenta font-heading text-3xl mb-6'>conversas</Text>
        
        {loading ? (
            <ActivityIndicator color={colors.magenta} />
        ) : contatos.length === 0 ? (
            <Text className="text-gray-400 text-center mt-10">Nenhuma conversa iniciada.</Text>
        ) : (
            contatos.map((c) => (
                <TouchableOpacity 
                    key={c.id} 
                    className="flex-row items-center mb-6 border-b border-gray-100 pb-4"
                    onPress={() => router.push({ 
                        pathname: "/chatIndividual", 
                        params: { id: c.id, nome: c.nome, foto: c.foto } 
                    })}
                >
                    <Image 
                        source={c.foto ? { uri: c.foto } : require("@/src/assets/minerva.png")} 
                        className="w-14 h-14 rounded-full mr-4"
                    />
                    <View className="flex-1">
                        <View className="flex-row justify-between">
                            <Text className="font-bold text-lg text-magenta">{c.nome}</Text>
                            <Text className="text-gray-400 text-xs">
                                {c.data ? new Date(c.data).toLocaleDateString('pt-BR', {day: '2-digit', month: '2-digit'}) : ''}
                            </Text>
                        </View>
                        
                        <Text className="text-gray-500 font-body" numberOfLines={1}>
                            {c.fui_eu && (
                                <Text className="font-bold text-magenta font-subtitle">você: </Text>
                            )}
                            {c.ultima_mensagem}
                        </Text>
                    </View>
                </TouchableOpacity>
            ))
        )}
      </View>
    </ScrollView>
  );
}