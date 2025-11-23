import { View, Text, Image, ScrollView, TouchableOpacity, Dimensions, ActivityIndicator, Alert } from "react-native"
import { AntDesign, Entypo, Ionicons, FontAwesome } from "@expo/vector-icons"
import { colors } from "../../../styles/colors"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { RoupaService, AvaliacaoService } from "@/src/services/api"

export default function DetalhesProduto() {
  const { id } = useLocalSearchParams();
  const [produto, setProduto] = useState<any | null>(null);
  const [comentarios, setComentarios] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorito, setIsFavorito] = useState<boolean>(false);
  const [loadingFavorito, setLoadingFavorito] = useState<boolean>(false);
  
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;

  useEffect(() => {
    async function loadData() {
      try {
        if (id) {
          const dadosRoupa = await RoupaService.getRoupaDetail(id as string);
          setProduto(dadosRoupa);

          const listaFavoritos = await RoupaService.getFavoritos();
          const estaFavoritado = listaFavoritos.some((fav: any) => fav.roupa.id === dadosRoupa.id);
          setIsFavorito(estaFavoritado);

          const listaAvaliacoes = await AvaliacaoService.getAvaliacoesDaRoupa(id as string);
          setComentarios(listaAvaliacoes);
        }
      } catch (error) {
        console.log("Erro ao carregar dados:", error);
        router.back();
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  async function handleToggleFavorito() {
    if (!produto) return;
    try {
        setLoadingFavorito(true);
        await RoupaService.toggleFavorito(produto.id);
        setIsFavorito(!isFavorito);
    } catch (error) {
        Alert.alert("Erro", "Faça login para favoritar.");
    } finally {
        setLoadingFavorito(false);
    }
  }

  function handleVerDisponibilidade() {
      if (!produto) return;
      router.push({
          pathname: "/disponibilidade",
          params: {
              roupaId: produto.id,
              foto: produto.imagens && produto.imagens.length > 0 ? produto.imagens[0].url : null,
              titulo: produto.marca, 
              tamanho: produto.tamanho,
              usuarioNome: produto.usuario?.nome,
              valor: produto.valor
          }
      });
  }

  function handleConversar() {
      if (!produto || !produto.usuario) return;
      
      router.push({
          pathname: "/chatIndividual",
          params: {
              id: produto.usuario.id,
              nome: produto.usuario.nome,
              foto: produto.usuario.foto
          }
      });
  }

  const onScroll = (nativeEvent: any) => {
      if (nativeEvent) {
          const slide = Math.ceil(nativeEvent.contentOffset.x / nativeEvent.layoutMeasurement.width);
          if (slide !== activeImage) {
              setActiveImage(slide);
          }
      }
  }

  if (loading) return <ActivityIndicator size="large" color={colors.magenta} className="flex-1" />;
  if (!produto) return null;

  const listaImagens = (produto.imagens && produto.imagens.length > 0) 
      ? produto.imagens 
      : [{ id: 0, url: null }]; 

  const fotoUsuario = produto.usuario?.foto ? { uri: produto.usuario.foto } : require("@/src/assets/minerva.png");
  const localizacao = produto.usuario?.cidade ? `${produto.usuario.cidade}` : "Localização não informada";

  return (
    <ScrollView className="flex-1 bg-white">
      <View>
        <TouchableOpacity onPress={() => router.back()} className="absolute top-4 left-4 z-10 bg-white/70 p-2 rounded-full">
            <View className='flex-row gap-1 items-center'>
                <AntDesign name="arrow-left" size={20} color={colors.magenta} />
                <Text className='text-magenta font-medium text-xs'>voltar</Text>
            </View>
        </TouchableOpacity>
        
        <ScrollView
            pagingEnabled
            horizontal
            onScroll={({nativeEvent}) => onScroll(nativeEvent)}
            scrollEventThrottle={400}
            showsHorizontalScrollIndicator={false}
            style={{ width: windowWidth, height: windowHeight * 0.55 }}
        >
            {listaImagens.map((img: any, index: number) => (
                <Image
                    key={index}
                    source={img.url ? { uri: img.url } : require("@/src/assets/vestido.png")}
                    style={{ width: windowWidth, height: windowHeight * 0.55 }}
                    resizeMode="cover"
                />
            ))}
        </ScrollView>

        {listaImagens.length > 1 && (
            <View className="flex-row justify-center gap-2 -mt-8 mb-4">
                {listaImagens.map((_: any, index: number) => (
                    <Entypo 
                        key={index} 
                        name="controller-record" 
                        size={10} 
                        color={activeImage === index ? colors.magenta : 'white'} 
                    />
                ))}
            </View>
        )}
      </View>

      <View className="px-5 py-1 mt-2">
        <View className="mb-3">
          <View className="flex-row justify-between items-start">
            <Text className="text-2xl font-bold text-black flex-1 mr-2">
              {produto.marca} {produto.tamanho}
            </Text>
            
            <TouchableOpacity onPress={handleToggleFavorito} disabled={loadingFavorito}>
                {loadingFavorito ? (
                    <ActivityIndicator size="small" color={colors.magenta} />
                ) : (
                    <Ionicons 
                        name={isFavorito ? "heart" : "heart-outline"} 
                        size={28} 
                        color={colors.magenta} 
                        style={{ paddingRight: 3 }} 
                    />
                )}
            </TouchableOpacity>
          </View>
          
          <View className="flex-row mt-1 items-center">
             <Text className="text-magenta font-bold text-xl">R$ {produto.valor}</Text>
          </View>

          <View className="flex-row gap-1 mt-2">
              <Entypo name="location-pin" size={16} color={colors.magenta} />
              <Text className="text-gray-600 font-medium text-sm">{localizacao}</Text>
          </View>
          <View className="flex-row mt-2 items-center">
            <Text className="text-black font-medium">Tamanho: {produto.tamanho} </Text>
            <Entypo name="controller-record" size={6} className="mx-2" color={colors.black} />
            <Text className="text-black"> Cor: {produto.cor}</Text>
          </View>
          <View className="flex-row gap-1 mt-1">
            <Text className="text-magenta font-medium">Ocasião:</Text>
            <Text className="text-black font">{produto.ocasiao}</Text>
          </View>
        </View>

        <Text className="text-magenta font-medium text-lg mt-2">descrição do produto</Text>
        <Text className="text-black mb-4 font-body leading-5">{produto.descricao}</Text>
        
        {produto.cuidados && (
            <>
                <Text className="text-magenta font-medium mt-1">cuidados</Text>
                <Text className="text-black mb-4 font-body">{produto.cuidados}</Text>
            </>
        )}

        <View className="flex-row items-center justify-between mb-6 mt-4 bg-pink-50 p-4 rounded-xl">
          
          <View className="flex-row items-center flex-1">
            <Image source={fotoUsuario} className="w-12 h-12 rounded-full mr-3" />
            <View>
              <Text className="text-magenta font-bold text-sm numberOfLines={1}">{produto.usuario?.nome}</Text>
              <Text className="text-yellow-500 text-xs">★★★★★</Text> 
            </View>
          </View>

          <View className="flex-row gap-2 items-center">
             <TouchableOpacity 
                className="bg-white p-3 rounded-full border border-magenta items-center justify-center"
                onPress={handleConversar}
             >
                 <FontAwesome name="comment" size={20} color={colors.magenta} />
             </TouchableOpacity>

             <TouchableOpacity 
                className="bg-magenta px-4 py-3 rounded-full shadow-sm"
                onPress={handleVerDisponibilidade}
             >
                <Text className="text-white font-semibold text-xs">ver disponibilidade</Text>
             </TouchableOpacity>
          </View>

        </View>

        <View className="items-center">
          <View className="h-px w-80 bg-magenta my-4" />
        </View>
        
        <View className="mx-4 pt-1 pb-10">
          <Text className="text-magenta font-heading text-2xl mb-4">comentários ({comentarios.length})</Text>
          
          {comentarios.length === 0 ? (
             <Text className="text-gray-400 font-body italic text-center">
               Ainda não há comentários para esta peça.
             </Text>
          ) : (
             comentarios.map((item) => (
                <View key={item.id} className="mb-6 bg-pink-50 p-4 rounded-xl">
                    <View className="flex-row items-center mb-2">
                        <Image 
                            source={item.usuario_foto ? { uri: item.usuario_foto } : require("@/src/assets/minerva.png")} 
                            className="w-10 h-10 rounded-full mr-3"
                        />
                        <View>
                            <Text className="text-magenta font-bold text-sm">@{item.usuario_nome || 'Anônimo'}</Text>
                            <View className="flex-row">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <AntDesign 
                                        key={star} 
                                        name={(star <= item.nota ? "star" : "staro") as any} 
                                        size={12} 
                                        color="#FBBF24" 
                                    />
                                ))}
                            </View>
                        </View>
                    </View>
                    <Text className="text-gray-600 font-body text-sm pl-1">{item.comentario}</Text>
                </View>
             ))
          )}
        </View>

      </View>
    </ScrollView>
  )
}