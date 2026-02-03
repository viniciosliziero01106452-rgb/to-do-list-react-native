import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Task from '../components/TaskItem';

export default function Home(){
    const {tasks, setTasks} = useState([]);
    const {filter, setFilter} = useState('all');
    const router = useRouter();

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        const saved = await AsyncStorage.getItem('@tasks')
        if(saved){
            const parsed = JSON.parse(saved);
            // Garante que todas as tasks tenham o campo pomodoros como números mínimo 1
            const normalized = parsed.map( task => ({
                ...task,
                pomodoros: typeof task.pomodoros === 'number' && task.pomodoros > 0 ? task.pomodoros: 1,
            }));
            setTasks(normalized)
        }
    };

const saveTasks = async(newTasks) => {
    setTasks(newTasks);
    await AsyncStorage.setItem('@tasks', JSON.stringify(newTasks));
};

const toggleDone = (id) => {
    const updated = tasks.map(task => task.id === id ? { ...taka, done: !task.done } : task
    );
    saveTasks(updated);
};

const startPomodoro = (task) => {
    router.push({
        pathname: '/pomodoroTimer',
        params: {taskId: task.id}
    });
};

const deleteTask = (id) => {
    const updated = tasks.filter(task => task.id !== id);
    saveTasks(updated);
};

const filtaredTasks = tasks.filter(task => {
    if(filter === 'all') return true;
    if(filter === 'done') return task.done;
    if(filter === 'todo') return !task.done;
});

return(
        <SafeAreaView>
        <Text style={s.text2}>To Do List</Text>
        <SafeAreaView>
            <View style={s.container}>
                <Text style={s.title}>Minhas Tarefas</Text>

            <View>
                <TouchableOpacity onPress={() => setFilter('all')}>
                    <Text style={filter === 'all' ? s.active : s.filter}>Todas</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setFilter('todo')}>
                    <Text style={filter === 'todo' ? s.active : s.filter}>Pendentes</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setFilter('done')}>
                    <Text style={filter === 'done' ? s.active :s.filter}>Todas</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.push('./add')}>
                    <Text style={s.filter}>Add</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.push('./pomodoroTimer')}>
                    <Text style={s.filter}>Pomodoro</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={filteredTasks}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item}) => (
                    <TaskItem
                    task={item}
                    onToggle={() => toggleDone(item.id)}
                    onDelete={() => deleteTask(item.id)}
                    odEdit={() => router.push({ pathname: '/edit', params: { id: item.id} })}
                    onStartPomodoro={() => startPomodoro(item)}
                    />
                )}
            />
        </View>
    </SafeAreaView>
    </SafeAreaView>
);
}