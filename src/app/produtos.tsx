import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native';
 
export default function Produtos() {
  return (
      <SafeAreaView className=" bg-white">
      <Text className="text-xl font-bold text-magenta">
        produtos/ver todos os produtos
      </Text>
      </SafeAreaView>
  );
}