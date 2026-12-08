import { useState } from 'react';
import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { finishShopping } from '../redux/actions';
import { RootState } from '../redux/store';
import AddItemForm from './AddItemForm';
import ProgressBar from './ProgressBar';
import ShoppingItem from './ShoppingItem';

export default function ShoppingList() {
  const allItems = useSelector((state: RootState) => state.items);
  const [message, setMessage] = useState('');
  const dispatch = useDispatch();

  
  const items = allItems.filter((item) => item.status !== 'inPantry');


  const toBuy = items.filter((item) => !item.purchased);
  const inCart = items.filter((item) => item.purchased);

  const sections = [];
  if (toBuy.length > 0) {
    sections.push({ title: 'To buy', data: toBuy });
  }
  if (inCart.length > 0) {
    sections.push({ title: 'In cart', data: inCart });
  }

  
  const showMessage = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 2000);
  };

  const handleFinishShopping = () => {
    dispatch(finishShopping());
    showMessage(inCart.length + ' item(s) moved to your pantry');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping List</Text>

      {items.length > 0 && <ProgressBar bought={inCart.length} total={items.length} />}

      <AddItemForm showMessage={showMessage} />

      {message !== '' && <Text style={styles.message}>{message}</Text>}

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ShoppingItem item={item} showMessage={showMessage} />}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              {section.title}
            </Text>
            <Text style={styles.sectionCount}>{section.data.length}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Your list is empty.</Text>}
        ListFooterComponent={
          inCart.length > 0 ? (
            <Pressable
              style={styles.finishButton}
              onPress={handleFinishShopping}
              accessibilityRole="button"
            >
              <Text style={styles.finishText}>Finish shopping</Text>
            </Pressable>
          ) : undefined
        }
        stickySectionHeadersEnabled={false}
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#d1d5db',
    paddingBottom: 6,
    marginTop: 8,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionCount: {
    fontSize: 14,
    color: '#16a34a',
  },
  finishButton: {
    backgroundColor: '#16a34a',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  finishText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  empty: {
    textAlign: 'center',
    color: '#666',
    marginTop: 32,
  },
});