import Card from '@/src/components/card';
import { View, Text } from 'react-native';
import { Link } from 'expo-router';
import { colors } from '@/src/styles/colors';
import { AntDesign } from '@expo/vector-icons';

export default function Home() {
  return (
    <View className='flex-1 bg-white'>
      <View className='flex-row items-center justify-around gap-24'>
      <Text className='text-magenta font-heading text-3xl my-4'>
        new in
      </Text>
      <Link href={"/explorar"}>
      <View className='flex-row gap-2 items-center pt-1'>
      <Text className='text-magenta font-medium'>
        ver mais
      </Text>
      <AntDesign name="arrow-right" size={15} color={colors.magenta} className="pt-[3px]" />
      </View>
      </Link>
      </View>
        <Card/>
    </View >
  );
}
