import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function UsersScreen() {
    const router = useRouter();

    function redirectToDashboard() {
        alert('Redirecting to dashboard');
        router.push('/dashboard');
    }

    return (
        <View style={style.container}>
            <Text style={style.title}>Usaers Screen</Text>
            <Text>Wellcome to users screen!</Text>

            <View>
                <Button title="Go to Dashboard" onPress={() => redirectToDashboard()} />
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