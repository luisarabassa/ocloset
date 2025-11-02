import { Text, View } from 'react-native';
import { Input } from '@/src/components/input';
import { ScrollView } from 'react-native-gesture-handler';
import Card from '@/src/components/card';

export default function Explorar() {
  return (
    <ScrollView className='flex-1 bg-white'>
      <View className="px-7 py-5">
        <Text className='text-magenta font-heading text-3xl'>
          explore
        </Text>
        <View className='flex items-center'>
          <Input>
            <Input.Field className='px-1' placeholder='o que vc tá procurando?' />
          </Input>
        </View >
      <Card/>
      <Card/>
      </View>
    </ScrollView>
  );
}