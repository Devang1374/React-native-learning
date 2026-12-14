import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { BackButton } from "@/components/back-button";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <View style={style.container}>
            <BackButton />
            <View style={style.content}>
                <Text style={style.countText}>{count}</Text>
                <Pressable style={style.button} onPress={() => setCount(count + 1)}>
                    <Text style={style.buttonText}>Add +</Text>
                </Pressable>
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#111827',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    countText: {
        color: '#FFFFFF',
        fontSize: 48,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#3B82F6',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
})