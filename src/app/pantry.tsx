import { SafeAreaView } from 'react-native-safe-area-context';
import PantryList from '../components/PantryList';

export default function Pantry() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <PantryList />
    </SafeAreaView>
  );
}