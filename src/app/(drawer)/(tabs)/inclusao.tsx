import { Text, View, TextInput, ScrollView, TouchableOpacity } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import { Ionicons } from '@expo/vector-icons'

const ICON_SIZE = 40;
const MAGENTA_COLOR = '#ff007f'; 

export default function Inclusao() {
  const handleAddPhoto = () => {
    console.log('Abrir galeria para selecionar fotos')
  }

  const handleAddVideo = () => {
    console.log('Abrir galeria ou câmera para selecionar vídeos')
  }

  return (
    <ScrollView className="flex-1 bg-white px-4 pt-4">
      <Text className="text-magenta font-heading text-3xl mb-4">
        Anúnciar
      </Text>

      <Text className="text-magenta mb-1">título *</Text>
      <TextInput
        className="border border-magenta rounded-full px-3 py-2 mb-4"
        placeholder="escreva aqui"
      />

      <Text className="text-magenta mb-1">o que é? *</Text>
      <View className="border border-magenta rounded-full mb-4">
        <Picker>
          <Picker.Item label="selecione" value="" />
          <Picker.Item label="Roupa" value="roupa" />
          <Picker.Item label="Acessório" value="acessorio" />
        </Picker>
      </View>

      <Text className="text-magenta mb-1">cor *</Text>
      <View className="border border-magenta rounded-full mb-4">
        <Picker>
          <Picker.Item label="selecione" value="" />
          <Picker.Item label="Rosa" value="rosa" />
          <Picker.Item label="Azul" value="azul" />
        </Picker>
      </View>

      <Text className="text-magenta mb-1">tamanho *</Text>
      <View className="border border-magenta rounded-full mb-4">
        <Picker>
          <Picker.Item label="selecione" value="" />
          <Picker.Item label="P" value="P" />
          <Picker.Item label="M" value="M" />
          <Picker.Item label="G" value="G" />
        </Picker>
      </View>

      <Text className="text-magenta mb-1">ocasião</Text>
      <View className="border border-magenta rounded-full mb-4">
        <Picker>
          <Picker.Item label="selecione" value="" />
          <Picker.Item label="Casual" value="casual" />
          <Picker.Item label="Festa" value="festa" />
        </Picker>
      </View>

      <Text className="text-magenta mb-1">marca</Text>
      <TextInput
        className="border border-magenta rounded-full px-3 py-2 mb-4"
        placeholder="escreva aqui"
        
      />

      <Text className="text-magenta mb-1">cuidados</Text>
      <TextInput
        className="border border-magenta rounded-full px-3 py-2 mb-4"
        placeholder="escreva aqui"
      />

      <Text className="text-magenta mb-1">descrição *</Text>
      <TextInput
        className="border border-magenta rounded-xl px-3 py-2 mb-4 h-20"
        placeholder="escreva aqui"
        multiline
      />

      <Text style={{ color: MAGENTA_COLOR }} className="mb-2">
        adicione fotos e/ou vídeos: *
      </Text>
      <View className="flex-row justify-between mb-8">
        <TouchableOpacity
          onPress={handleAddPhoto}
          style={{
            flex: 1,
            marginRight: 8,
            borderWidth: 2,
            borderColor: MAGENTA_COLOR,
            borderRadius: 16,
            height: 120,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Ionicons name="image-outline" size={ICON_SIZE} color={MAGENTA_COLOR} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleAddVideo}
          style={{
            flex: 1,
            marginLeft: 8,
            borderWidth: 2,
            borderColor: MAGENTA_COLOR,
            borderRadius: 16,
            height: 120,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Ionicons name="videocam-outline" size={ICON_SIZE} color={MAGENTA_COLOR} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity className="bg-magenta rounded-full py-3 mb-8 items-center">
        <Text className="text-white font-bold text-lg">Públicar</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}