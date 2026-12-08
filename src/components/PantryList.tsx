import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import PantryItem from './PantryItem';

export default function PantryList() {
  const items = useSelector((state: RootState) => state.items);
  const [message, setMessage] = useState('');

  const pantryItems = items.filter((item) => item.status === 'inPantry');

 
  const showMessage = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantry</Text>
      <Text style={styles.subtitle}>Update how much is left. Low or empty adds it to your list.</Text>

      {message !== '' && <Text style={styles.message}>{message}</Text>}

      <FlatList
        data={pantryItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PantryItem item={item} showMessage={showMessage} />}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Nothing in your pantry yet. Tick items while shopping, then tap Finish shopping.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f3f4f6',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#666',
    marginTop: 4,
    marginBottom: 16,
  },
  message: {
    backgroundColor: '#dcfce7',
    color: '#166534',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  empty: {
    textAlign: 'center',
    color: '#666',
    marginTop: 32,
    paddingHorizontal: 16,
  },
});