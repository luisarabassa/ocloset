import Card from '@/src/components/card';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '@/src/styles/colors';
import { AntDesign } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function Home() {
  return (
    <ScrollView className='flex-1 bg-white'>
      <View className="px-7 py-5">
        <View className='flex-row items-center justify-between mb-4'>
          <Text className='text-magenta font-heading text-3xl'>
            new in
          </Text>
          <TouchableOpacity onPress={() => router.push("/explorar")}>
            <View className='flex-row gap-2 items-center'>
              <Text className='text-magenta font-medium'>
                ver mais
              </Text>
              <AntDesign name="arrow-right" size={15} color={colors.magenta} />
            </View>
          </TouchableOpacity>
        </View>
        <Card />
      </View>
    </ScrollView >
  );
}