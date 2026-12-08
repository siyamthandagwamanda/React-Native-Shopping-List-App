import { SafeAreaView } from 'react-native-safe-area-context';
import ShoppingList from '../components/ShoppingList';

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ShoppingList />
    </SafeAreaView>
  );
}