import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function task() {
    type Task = {
        id: string,
        title: string
    }

    const [task, setTask] = useState('');
    const [savedTask, setSavedTask] = useState<Task[]>([
        { id: '1', title: 'Learning React' }
    ]);

    function saveTask() {
        if (!task.trim()) return;
        const newTask: Task = {
            id: Date.now().toString(),
            title: task.trim()
        }
        setSavedTask([newTask, ...savedTask]);
        setTask('');
    }

    return (
        <View style={style.container}>
            <View style={style.row}>
                <TextInput value={task} style={style.input} onChangeText={setTask} placeholder="Enter Your Task..." />
                <Pressable style={style.addButton} onPress={saveTask}>
                    <Text style={style.addText}>Add Task</Text>
                </Pressable>
            </View>
            <FlatList
                style={style.list}
                data={savedTask}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={style.taskCard}>
                        <Text style={style.taskText}>{item.title}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 60, // keeps content below the phone's top status bar
        paddingHorizontal: 20,
        backgroundColor: '#111827',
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
    list: {
        flex: 1,
    },
    taskCard: {
        backgroundColor: '#1F2937',
        padding: 16,
        borderRadius: 8,
        marginBottom: 10,
    },
    taskText: {
        color: '#F9FAFB',
        fontSize: 16,
    },
});