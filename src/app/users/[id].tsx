import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function UserScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();

    return (
        <View style={style.container}>
            <Text style={style.title}>User Details</Text>
            <Text>User ID: {id}</Text>
            <Button title="Go Back" onPress={() => router.back()} />
        </View>
    );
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