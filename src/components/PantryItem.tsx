import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { deleteItem, setLevel } from '../redux/actions';
import { Level, ShoppingItem } from '../redux/types';

type Props = {
  item: ShoppingItem;
  showMessage: (text: string) => void;
};

const levels: { value: Level; label: string }[] = [
  { value: 'full', label: 'Full' },
  { value: 'half', label: 'Half' },
  { value: 'low', label: 'Low' },
  { value: 'empty', label: 'Empty' },
];

export default function PantryItem({ item, showMessage }: Props) {
  const dispatch = useDispatch();

  const handleLevel = (level: Level) => {
    dispatch(setLevel(item.id, level));
    if (level === 'low' || level === 'empty') {
      showMessage(item.name + ' is running out. Added to your list.');
    }
  };

  const handleRemove = () => {
    dispatch(deleteItem(item.id));
    showMessage(item.name + ' removed');
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.qty}>Qty: {item.quantity}</Text>
        </View>
        <Pressable onPress={handleRemove} accessibilityRole="button">
          <Text style={styles.remove}>Remove</Text>
        </Pressable>
      </View>

      <View style={styles.levels}>
        {levels.map((option) => {
          const selected = item.level === option.value;
          const warning = option.value === 'low' || option.value === 'empty';
          return (
            <Pressable
              key={option.value}
              onPress={() => handleLevel(option.value)}
              style={[
                styles.levelButton,
                warning && styles.levelWarning,
                selected && styles.levelSelected,
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: selected }}
              accessibilityLabel={item.name + ' ' + option.label}
            >
              <Text style={[styles.levelText, selected && styles.levelTextSelected]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
  },
  qty: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  remove: {
    color: '#dc2626',
    padding: 8,
  },
  levels: {
    flexDirection: 'row',
  },
  levelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingVertical: 8,
    marginRight: 6,
    alignItems: 'center',
  },
  levelWarning: {
    borderColor: '#f59e0b',
  },
  levelSelected: {
    backgroundColor: '#374151',
    borderColor: '#374151',
  },
  levelText: {
    fontSize: 14,
  },
  levelTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
});