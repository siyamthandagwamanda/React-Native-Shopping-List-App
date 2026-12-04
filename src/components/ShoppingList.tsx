import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import AddItemForm from './AddItemForm';

export default function ShoppingList() {
  const items = useSelector((state: RootState) => state.items);
  const [message, setMessage] = useState('');


  const showMessage = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping List</Text>

      <AddItemForm showMessage={showMessage} />

      {message !== '' && <Text style={styles.message}>{message}</Text>}

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>
            {item.name} (x{item.quantity})
          </Text>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Your list is empty.</Text>}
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
    marginBottom: 16,
  },
  message: {
    backgroundColor: '#dcfce7',
    color: '#166534',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  item: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    fontSize: 16,
  },
  empty: {
    textAlign: 'center',
    color: '#666',
    marginTop: 32,
  },
});