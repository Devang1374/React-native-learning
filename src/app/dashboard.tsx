import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function DashboardScreen() {
    const router = useRouter();
    const [id, setId] = useState('');

    return (
        <View style={style.container}>
            <View>
                <Text style={style.title}>Dashboard Screen</Text>
                <Text>Wellcome to dashboard screen!</Text>
                <Button title="<- Go Back" onPress={() => router.back()} />
            </View>
            <View>
                <Text>Enter User ID : {id ? id : '?'}</Text>
                <TextInput value={id} onChangeText={(id) => { setId(id) }} />
                <Button title="See This User Details" onPress={() => router.push(`/users/${id}`)} />
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    separator: {
        marginVertical: 30,
        height: 1,
        width: '80%',
    },
});