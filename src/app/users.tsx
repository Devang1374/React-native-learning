import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, SafeAreaView, StyleSheet, Text } from "react-native";

type User = {
    id: number,
    name: string,
    email: string
}

export default function users() {
    const [users, setUser] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    async function loadUser() {
        await fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => res.json())
            .then((data) => setUser(data))
            .finally(() => setLoading(false));
        // try {
        //     const res = await fetch('https://jsonplaceholder.typicode.com/users');
        //     const data = await res.json();
        //     setUser(data);
        // } catch (error) {
        //     console.log('Failed to load', error);
        // } finally {
        //     setLoading(false);
        // }
    }

    useEffect(() => { loadUser() }, []);

    return (
        <SafeAreaView style={style.container}>
            <Text style={style.header}>User API List</Text>

            {loading ? (
                <ActivityIndicator size="large" color="#3B82F6" />
            ) : (
                <FlatList
                    data={users}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <Pressable onPress={() => router.push({
                            pathname: '/details',
                            params: {
                                name: item.name,
                                email: item.email
                            }
                        })} style={style.card}>
                            <Text style={style.name}>{item.name}</Text>
                            <Text style={style.email}>{item.email}</Text>
                        </Pressable>
                    )}
                />
            )}
        </SafeAreaView>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 16,
        backgroundColor: '#111827',
    },
    header: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    card: {
        backgroundColor: '#1F2937',
        padding: 16,
        borderRadius: 8,
        marginBottom: 10,
    },
    name: {
        color: '#F9FAFB',
        fontSize: 16,
        fontWeight: '600',
    },
    email: {
        color: '#9CA3AF',
        fontSize: 14,
        marginTop: 4,
    },
});
