import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={styles.row}>
      <TouchableOpacity 
      onPress={onToggle} 
      style={styles.checkbox}>
        <Text>{task.completed ? "✔" : ""}</Text>
      </TouchableOpacity>
      <Text 
      style={[styles.text, task.completed && styles.done]}>
        {task.text}
        </Text>
      <TouchableOpacity 
      onPress={onDelete}>
        <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "#fff", 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 8 
},
  checkbox: { 
    width: 30, 
    height: 30, 
    borderWidth: 1, 
    borderRadius: 6, 
    justifyContent: "center", 
    alignItems: "center", 
    marginRight: 12 
},
  text: { 
    flex: 1 
},
  done: { 
    textDecorationLine: "line-through", 
    color: "#999" 
},
  delete: { 
    color: "#ef4444", 
    marginLeft: 8 
},
});
