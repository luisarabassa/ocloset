import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image, View, Text, TouchableOpacity, Alert } from "react-native";
import { colors } from "../styles/colors";
import { router, useFocusEffect } from "expo-router"; 
import { RoupaService } from "../services/api"; 
import { useState, useCallback } from "react";

type RoupaProps = {
  id: number;
  titulo?: string; 
  marca: string;
  valor: string | number;
  tamanho: string;
  usuario: {
    nome: string;
    foto?: string;
  };
  imagens: {
    id: number;
    url: string;
  }[];
}

type CardProps = {
  dados: RoupaProps[];
}

export default function Card({ dados }: CardProps) {
  const [likedIds, setLikedIds] = useState<number[]>([]);

  useFocusEffect(
    useCallback(() => {
      checkFavoritos();
    }, [])
  );

  async function checkFavoritos() {
    try {
      const listaFavoritos = await RoupaService.getFavoritos();
      const ids = listaFavoritos.map((fav: any) => fav.roupa.id);
      setLikedIds(ids);
    } catch (error) {
      console.log("Não foi possível carregar favoritos no card");
    }
  }

  const handleLike = async (id: number) => {
    try {
      await RoupaService.toggleFavorito(id);

      if (likedIds.includes(id)) {
        setLikedIds(likedIds.filter(itemId => itemId !== id));
      } else {
        setLikedIds([...likedIds, id]);
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Atenção", "Faça login para favoritar.");
    }
  }

  if (!dados || dados.length === 0) {
    return (
      <View className="w-full p-4">
        <Text className="text-center text-gray-400 font-body">
          Nenhuma peça encontrada.
        </Text>
      </View>
    )
  }

  return (
    <View className="flex-row flex-wrap">
      {dados.map((prod) => (
        <View className="w-1/2 p-2" key={prod.id}>
          <TouchableOpacity onPress={() => {
            router.push({ pathname: "/detalhesProduto", params: { id: prod.id } });
          }}>
            <Image
              source={
                prod.imagens && prod.imagens.length > 0
                  ? { uri: prod.imagens[0].url }
                  : require("@/src/assets/vestido.png")
              }
              className="w-full h-48 rounded-lg"
              resizeMode="cover"
            />
          </TouchableOpacity>
          
          <Text className="font-medium text-black mb-1 text-base mt-2" numberOfLines={1}>
            {prod.titulo || prod.marca} - {prod.tamanho}
          </Text>
          
          <Text className="font-bold text-magenta mb-2 text-sm">
            R$ {prod.valor}
          </Text>

          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center flex-1">
              <MaterialIcons
                name="person"
                size={16}
                color={colors.magenta}
                style={{ paddingRight: 2 }}
              />
              <Text className="font-body text-black text-xs" numberOfLines={1}>
                {prod.usuario.nome}
              </Text>
            </View>
            <TouchableOpacity onPress={() => handleLike(prod.id)}>
              <Ionicons
                name={likedIds.includes(prod.id) ? "heart" : "heart-outline"}
                size={24}
                color={colors.magenta}
              />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}