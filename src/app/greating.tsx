import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { BackButton } from "@/components/back-button";

export default function Greating() {
    const [name, setName] = useState('');

    return (
        <View style={style.screen}>
            <BackButton />
            <View style={style.container}>
                <Text style={style.greeting}>Hello, {name ? name : 'Stranger'}</Text>

                <TextInput style={style.input} onChangeText={setName} value={name} placeholder="Eneter Your Name.." />
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    screen: {
        flex: 1,
        padding: 16,
        backgroundColor: '#111827',
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        justifyContent: 'center',
        paddingVertical: 24,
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