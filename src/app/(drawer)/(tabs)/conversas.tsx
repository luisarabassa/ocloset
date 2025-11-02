import { Keyboard, ScrollView, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Input } from '@/src/components/input';
import Chat from '@/src/components/chat';

export default function Chats() {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ScrollView className='flex-1 bg-white'>
        <View className="px-7 py-5">
          <Text className='text-magenta font-heading text-3xl'>
            conversas
          </Text>
          <View className='flex items-center'>
            <Input>
              <Input.Field className='px-1' placeholder='quem vc tá procurando?' />
            </Input>
            <Chat />
          </View >
        </View>
      </ScrollView >
    </TouchableWithoutFeedback>
  );
}