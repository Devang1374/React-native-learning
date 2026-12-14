import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Greating() {
    const [name, setName] = useState('');

    return (
        <View style={style.container}>
            <Text style={style.greeting}>Hello, {name ? name : 'Stranger'}</Text>

            <TextInput style={style.input} onChangeText={setName} value={name} placeholder="Eneter Your Name.." />
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#111827',
    },
    greeting: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    input: {
        flex: 1, // takes up all available spac
        backgroundColor: '#1F2937',
        color: '#FFFFFF',
        fontSize: 16,
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#374151',
    },
})