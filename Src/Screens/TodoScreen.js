import React, { useState, useEffect, useCallback } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert, Keyboard } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TaskItem from "./Components/TaskItem";


export default function TodoScreen({ userEmail, onLogout }) {
  const TASKS_KEY = `@todoapp:tasks:${userEmail}`;
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(TASKS_KEY);
      setTasks(raw ? JSON.parse(raw) : []);
    })();
  }, [TASKS_KEY]);

  const persist = useCallback(async (next) => {
    setTasks(next);
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(next));
  }, [TASKS_KEY]);

  const addTask = async () => {
    const text = newTask.trim();
    if (!text) return;
    const next = [...tasks, { id: Date.now().toString(), text, completed: false }];
    setNewTask("");
    Keyboard.dismiss();
    await persist(next);
  };

  const toggleComplete = async (id) => {
    const next = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    await persist(next);
  };

  const deleteTask = async (id) => {
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel" },
      { text: "Delete", style: "destructive", onPress: async () => persist(tasks.filter((t) => t.id !== id)) },
    ]);
  };

  return (
    <View style={{ flex: 1, padding: 16 ,marginTop:'8%'}}>
      <View style={styles.header}>
        <Text style={styles.title}>Hello, {userEmail}</Text>
        <TouchableOpacity 
        onPress={onLogout}>
            <Text style={styles.logout}>Logout</Text>
            </TouchableOpacity>
      </View>
      <View style={styles.addRow}>
        <TextInput 
        placeholder="Add task..." 
        value={newTask} 
        onChangeText={setNewTask} 
        style={styles.input} 
        onSubmitEditing={addTask} 
        />
        <TouchableOpacity 
        style={styles.addBtn} 
        onPress={addTask}>
            <Text style={{ color: "#fff" }}>Add</Text>
            </TouchableOpacity>
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem 
          task={item} 
          onToggle={() => toggleComplete(item.id)} 
          onDelete={() => deleteTask(item.id)} 
          />
        )}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>No tasks yet!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginBottom: 12 
},
  title: { 
    fontSize: 18, 
    fontWeight: "600" 
},
  logout: { 
    color: "#ef4444" 
},
  addRow: { 
    flexDirection: "row", 
    marginBottom: 12 
},
  input: { 
    flex: 1, 
    backgroundColor: "#fff", 
    padding: 12, 
    borderRadius: 8, 
    borderWidth: 1, 
    marginRight: 8 
},
  addBtn: { 
    backgroundColor: "#10b981", 
    padding: 12, 
    borderRadius: 8 
},
});
