import { Text, View } from 'react-native';
import { Input } from '@/src/components/input';

export default function Explorar() {
  return (
    <View className='flex-1 bg-white'>
      <Text className='text-magenta font-heading text-3xl pl-12 pt-4'>
        explore
      </Text>
      <View className='flex items-center'>
        <Input>
          <Input.Field className='px-1' placeholder='o que vc tá procurando?' />
        </Input>
      </View >
    </View>
  );
}