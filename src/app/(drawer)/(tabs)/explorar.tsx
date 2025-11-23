import { Text, View, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Input } from '@/src/components/input';
import { ScrollView } from 'react-native-gesture-handler';
import Card from '@/src/components/card';
import { useState, useCallback } from 'react';
import { RoupaService } from '@/src/services/api';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { colors } from '@/src/styles/colors';
import { AntDesign } from '@expo/vector-icons';

export default function Explorar() {
  const [roupas, setRoupas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const params = useLocalSearchParams();
  const filtroCategoria = params.categoria as string;
  const filtroTipo = params.tipo as string;

  async function fetchRoupas() {
    try {
      setLoading(true);
      const dados = await RoupaService.getListaRoupas();
      setRoupas(dados);
    } catch (error) {
      console.log("Erro ao buscar roupas:", error);
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      fetchRoupas();
    }, [])
  );

  const roupasFiltradas = roupas.filter((item: any) => {
    const textoDigitado = search.toLowerCase();
    const matchesSearch = search === "" ||
      item.marca?.toLowerCase().includes(textoDigitado) ||
      item.descricao?.toLowerCase().includes(textoDigitado) ||
      item.tipo?.toLowerCase().includes(textoDigitado);

    const matchesCategoria = !filtroCategoria || item.categoria === filtroCategoria;
    const matchesTipo = !filtroTipo || item.tipo === filtroTipo;

    return matchesSearch && matchesCategoria && matchesTipo;
  });

  const limparFiltros = () => {
    router.setParams({ categoria: '', tipo: '' });
    setSearch('');
  };

  const temFiltroAtivo = filtroCategoria || filtroTipo;

  return (
    <ScrollView className='flex-1 bg-white'>
      <View className="px-7 py-5">
        <Text className='text-magenta font-heading text-3xl'>
          explore
        </Text>

        <View className='flex items-center mb-4'>
          <Input>
            <Input.Field
              className='px-1'
              placeholder='o que vc tá procurando?'
              value={search}
              onChangeText={setSearch}
            />
          </Input>
        </View >

        {temFiltroAtivo && (
          <View className="flex-row items-center mb-6 bg-pink-50 self-start px-4 py-2 rounded-full border border-pink-100">
            <Text className="text-magenta text-sm mr-2 font-body">
              Filtrando por: <Text className="font-bold capitalize">{filtroTipo || filtroCategoria}</Text>
            </Text>
            <TouchableOpacity onPress={limparFiltros}>
              <AntDesign name="close-circle" size={18} color={colors.magenta} />
            </TouchableOpacity>
          </View>
        )}

        {loading ? (
          <ActivityIndicator size="large" color={colors.magenta} className="mt-10" />
        ) : (
          <Card dados={roupasFiltradas} />
        )}
      </View>
    </ScrollView>
  );
}