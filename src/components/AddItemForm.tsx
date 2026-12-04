import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useDispatch } from "react-redux";
import { addItem } from "@/redux/actions";

type Props = {
    showMessage: (text: string) => void;
}

export default function AddItemForm({ showMessage }: Props){
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('1');
    const [error, setError] = useState('');
    const dispatch = useDispatch();

    const handleAdd = () => {
        if (name.trim() === ''){
            setError('Please enter an item name.');
            return;
        }
        const qty = parseInt(quantity, 10);
        if (isNaN(qty) || qty < 1){
            setError('Quantity must be a number of 1 or more.');
            return;
        }

        dispatch(addItem(name.trim(), qty));
        showMessage(name.trim() + 'added');
        setName('');
        setQuantity('1');
        setError('');
    };

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <TextInput
                    style={[styles.input, styles.nameInput]}
                    placeholder="Item name"
                    value={name}
                    onChangeText={setName}
                    accessibilityLabel="Item name"
                />
                <TextInput
                    style={[styles.input, styles.qtyInput]}
                    value={quantity}
                    onChangeText={setQuantity}
                    keyboardType="numeric"
                    accessibilityLabel="Quantity"
                />

                <Pressable style={styles.button} onPress={handleAdd} accessibilityRole="button">
                    <Text style={styles.buttonText}>Add</Text>
                </Pressable>
            </View>
            {error !== '' && <Text style={styles.error}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    row: {
        flexDirection: 'row',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        backgroundColor: '#fff',
        marginRight: 8,
    },
    nameInput: {
        flex: 1,
    },
    qtyInput: {
        width: 60,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#2563eb',
        borderRadius: 8,
        paddingHorizontal: 16,
        justifyContent: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    error: {
        color: '#dc2626',
        marginTop: 8,
    }
})