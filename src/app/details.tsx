import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function DetailsScreen() {
    const { name, email } = useLocalSearchParams();

    return (
        <View style={style.container}>
            <Text style={style.title}>Name: {name}</Text>
            <Text style={style.subtitle}>Email: {email}</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#111827',
        padding: 20,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 26,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#9CA3AF',
        fontSize: 16,
        marginTop: 8,
    },
});