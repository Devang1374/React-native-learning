import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function aboutUs() {
    const router = useRouter();

    return (
        <View style={style.container}>
            <Text style={style.title}>This is about us page.</Text>
            <Button title="Dashboard" onPress={() => { router.push('/dashboard') }} />
            <TouchableOpacity style={style.menuBtn} onPress={() => router.push('/dashboard')}><Text>Dashboard</Text></TouchableOpacity>
            <TouchableOpacity style={[{ backgroundColor: 'black' }, style.menuBtn]} onPress={() => router.push('/users/1')}><Text style={{ color: 'white' }}>User One</Text></TouchableOpacity>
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
    menuBtn: {
        padding: 10,
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 5,
        margin: 10,
    }
});