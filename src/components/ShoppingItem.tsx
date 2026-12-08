import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { deleteItem, editItem, toggleItem } from '../redux/actions';
import { ShoppingItem as Item } from '../redux/types';

type Props = {
  item: Item;
  showMessage: (text: string) => void;
};

export default function ShoppingItem({ item, showMessage }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(item.name);
  const [quantity, setQuantity] = useState(String(item.quantity));
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleSave = () => {
    if (name.trim() === '') {
      setError("Item name can't be empty.");
      return;
    }
    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty < 1) {
      setError('Quantity must be a number of 1 or more.');
      return;
    }

    dispatch(editItem(item.id, name.trim(), qty));
    showMessage(name.trim() + ' updated');
    setIsEditing(false);
    setError('');
  };

  const handleCancel = () => {
    setName(item.name);
    setQuantity(String(item.quantity));
    setIsEditing(false);
    setError('');
  };

  const handleDelete = () => {
    dispatch(deleteItem(item.id));
    showMessage(item.name + ' deleted');
  };

  if (isEditing) {
    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.nameInput]}
            value={name}
            onChangeText={setName}
            accessibilityLabel="Edit item name"
          />
          <TextInput
            style={[styles.input, styles.qtyInput]}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
            accessibilityLabel="Edit quantity"
          />
        </View>
        {error !== '' && <Text style={styles.error}>{error}</Text>}
        <View style={styles.row}>
          <Pressable onPress={handleSave} accessibilityRole="button">
            <Text style={styles.link}>Save</Text>
          </Pressable>
          <Pressable onPress={handleCancel} accessibilityRole="button">
            <Text style={styles.link}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.card, styles.row]}>
      <Pressable
        style={styles.checkArea}
        onPress={() => dispatch(toggleItem(item.id))}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={item.name}
      >
        <View style={[styles.checkbox, item.purchased && styles.checkboxChecked]}>
          {item.purchased && <Text style={styles.tick}>✓</Text>}
        </View>
        <View>
          <Text style={[styles.name, item.purchased && styles.purchased]}>{item.name}</Text>
          <Text style={styles.qty}>Qty: {item.quantity}</Text>
          {(item.level === 'low' || item.level === 'empty') && !item.purchased && (
            <Text style={styles.lowTag}>Running low</Text>
          )}
        </View>
      </Pressable>
      <Pressable onPress={() => setIsEditing(true)} accessibilityRole="button">
        <Text style={styles.link}>Edit</Text>
      </Pressable>
      <Pressable onPress={handleDelete} accessibilityRole="button">
        <Text style={[styles.link, styles.delete]}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#999',
    borderRadius: 4,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#16a34a',
    borderColor: '#16a34a',
  },
  tick: {
    color: '#fff',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 16,
  },
  qty: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  lowTag: {
    fontSize: 12,
    color: '#b45309',
    marginTop: 2,
  },
  purchased: {
    color: '#999',
    textDecorationLine: 'line-through',
  },
  link: {
    color: '#2563eb',
    padding: 8,
  },
  delete: {
    color: '#dc2626',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  nameInput: {
    flex: 1,
  },
  qtyInput: {
    width: 60,
    textAlign: 'center',
  },
  error: {
    color: '#dc2626',
    marginBottom: 8,
  },
});