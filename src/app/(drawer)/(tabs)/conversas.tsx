import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Input } from '@/src/components/input';
import Chat from '@/src/components/chat';

export default function Chats() {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View className='flex-1 bg-white'>
        <Text className='text-magenta font-heading text-3xl pl-12 pt-4'>
          conversas
        </Text>
        <View className='flex items-center'>
          <Input>
            <Input.Field className='px-1' placeholder='quem vc tá procurando?' />
          </Input>
          <Chat />
        </View >
      </View >
    </TouchableWithoutFeedback>
  );
}