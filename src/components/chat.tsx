import { View, Text } from 'react-native';
import Avatar from '@/src/components/avatar';

export default function Chat() {
  return (
    <View className='items-center'>
      <View className='w-96 flex-row gap-4 items-center py-3'>
        <Avatar source={require("../assets/melissa.png")} />
        <View className='flex-1'>
          <View className='flex-row items-center justify-between'>
            <Text className='font-heading text-magenta text-lg'>
              @melissa
            </Text>
            <Text className='font-medium text-magenta text-sm'>
              9:00
            </Text>
          </View>
          <Text className='font-body' numberOfLines={2} ellipsizeMode='tail'>
            <Text className='font-subtitle'>
              você:
            </Text>
            {' aumei!'}
          </Text>
        </View>
      </View>
      <View className="h-px w-80 bg-magenta my-2" />
      <View className='w-96 flex-row gap-4 items-center py-3'>
        <Avatar source={require("../assets/amora.png")} />
        <View className='flex-1'>
          <View className='flex-row items-center justify-between'>
            <Text className='font-heading text-magenta text-lg'>
              @amora
            </Text>
            <Text className='font-medium text-magenta text-sm'>
              07:11
            </Text>
          </View>
          <Text className='font-body' numberOfLines={2} ellipsizeMode='tail'>
            <Text className='font-subtitle'>
            </Text>
            {' preciso de um look pra apresentar meu projeto integrador em dezembro e gostei muito'}
          </Text>
        </View>
      </View>
      <View className="h-px w-80 bg-magenta my-2" />
    </View>
  )
}