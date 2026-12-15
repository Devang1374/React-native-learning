import { BackButton } from "@/components/back-button";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from "react-native";

export default function task() {
    type Task = {
        id: string,
        title: string
    }

    const [task, setTask] = useState('');
    const [savedTask, setSavedTask] = useState<Task[]>([]);

    useEffect(() => {
        AsyncStorage.getItem('my_task').then((data) => {
            if (data) {
                const tasks = JSON.parse(data);
                if (tasks) setSavedTask(tasks);
            }
        })
    }, [])

    async function saveTask() {
        if (!task.trim()) return;
        const newTask: Task = {
            id: Date.now().toString(),
            title: task.trim()
        }

        const updatedTask = [newTask, ...savedTask];
        setSavedTask(updatedTask);

        await AsyncStorage.setItem('my_task', JSON.stringify(updatedTask));
        setTask('');
    }

    async function deleteTask(id: string) {
        const updatedTask = savedTask.filter((task) => task.id !== id);
        setSavedTask(updatedTask);
        await AsyncStorage.setItem('my_task', JSON.stringify(updatedTask));
    }

    return (
        <SafeAreaView style={style.container}>
            <BackButton style={style.backButton} />
            <View style={style.row}>
                <TextInput value={task} style={style.input} onChangeText={setTask} placeholder="Enter Your Task..." />
                <Pressable style={style.addButton} onPress={saveTask}>
                    <Text style={style.addText}>Add Task</Text>
                </Pressable>
            </View>
            <FlatList
                data={savedTask}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Pressable onPress={() => deleteTask(item.id)} style={style.taskCard}>
                        <Text style={style.taskText}>{item.title}</Text>
                        <Text style={style.deleteHint}>Tap To Delete</Text>
                    </Pressable>
                )}
            />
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
    backButton: {
        marginBottom: 12,
    },
    row: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    input: {
        flex: 1,
        backgroundColor: '#1F2937',
        color: '#FFFFFF',
        fontSize: 16,
        padding: 12,
        borderRadius: 8,
    },
    addButton: {
        backgroundColor: '#10B981',
        justifyContent: 'center',
        paddingHorizontal: 18,
        borderRadius: 8,
    },
    addText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    taskCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1F2937',
        padding: 16,
        borderRadius: 8,
        marginBottom: 10,
    },
    taskText: {
        color: '#F9FAFB',
        fontSize: 16,
    },
    deleteHint: {
        color: '#EF4444',
        fontSize: 12,
    },
});