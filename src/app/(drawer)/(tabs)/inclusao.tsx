import { Text, View, TextInput, ScrollView, TouchableOpacity } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import { Ionicons } from '@expo/vector-icons'
import { colors } from '@/src/styles/colors'

export default function Inclusao() {
  const handleAddPhoto = () => {
    console.log('Abrir galeria para selecionar fotos')
  }

  const handleAddVideo = () => {
    console.log('Abrir galeria ou câmera para selecionar vídeos')
  }

  return (
    <ScrollView className="flex-1 bg-white px-8 pt-4">
      <Text className="text-magenta font-heading text-3xl mb-4">
        anunciar
      </Text>
      <View className='px-8'>
        <Text className="text-magenta mb-1">título *</Text>
        <TextInput
          className="border border-magenta rounded-full px-3 py-2 mb-4"
          placeholder="escreva aqui"
        />

        <Text className="text-magenta mb-1">o que é? *</Text>
        <View className="border border-magenta rounded-full mb-4">
          <Picker className='h-3'>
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

        <Text className="mb-2 text-magenta">
          adicione fotos e/ou vídeos: *
        </Text>
        <View className="flex-row justify-between mb-8">
          <TouchableOpacity
            onPress={handleAddPhoto}
            style={{
              flex: 1,
              marginRight: 8,
              borderWidth: 1.3,
              borderColor: colors.magenta,
              borderRadius: 16,
              height: 120,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Ionicons name="image-outline" size={40} color={colors.magenta} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleAddVideo}
            style={{
              flex: 1,
              marginLeft: 8,
              borderWidth: 1.3,
              borderColor: colors.magenta,
              borderRadius: 16,
              height: 120,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Ionicons name="videocam-outline" size={40} color={colors.magenta} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity className="bg-magenta rounded-full py-3 mb-16 items-center">
          <Text className="text-white font-bold text-lg">Públicar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}