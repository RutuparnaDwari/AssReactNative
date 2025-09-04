import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LOGGED_IN_KEY, USERS_KEY } from "./utils/storage";


export default function AuthScreen({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mode, setMode] = useState("login");

    const normalizeEmail = (e) => e.trim().toLowerCase();

    const handleSignup = async () => {
        const e = normalizeEmail(email);
        if (!e || !password) return Alert.alert("Please enter email and password");

        const raw = await AsyncStorage.getItem(USERS_KEY);
        const users = raw ? JSON.parse(raw) : {};
        if (users[e]) return Alert.alert("User already exists. Please login.");

        users[e] = { password };
        await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
        await AsyncStorage.setItem(LOGGED_IN_KEY, e);
        onLogin(e);
    };

    const handleLogin = async () => {
        const e = normalizeEmail(email);
        if (!e || !password) return Alert.alert("Please enter email and password");

        const raw = await AsyncStorage.getItem(USERS_KEY);
        const users = raw ? JSON.parse(raw) : {};
        if (!users[e] || users[e].password !== password) return Alert.alert("Please Signup First");

        await AsyncStorage.setItem(LOGGED_IN_KEY, e);
        onLogin(e);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Simple To-Do</Text>
            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                style={styles.input}
                secureTextEntry
            />
            <TouchableOpacity
                style={styles.primaryBtn}
                onPress={mode === "login" ? handleLogin : handleSignup}
            >
                <Text style={styles.btnText}>
                    {mode === "login" ? "Login" : "Sign Up"}
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() => setMode(mode === "login" ? "signup" : "login")}>
                <Text style={styles.link}>
                    {mode === "login" ? "No account? Sign Up" : "Have an account? Login"}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        flex: 1,
        justifyContent: "center"
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        marginBottom: 20,
        textAlign: "center"
    },
    input: {
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        marginBottom: 12
    },
    primaryBtn: {
        backgroundColor: "#2563eb",
        padding: 12,
        borderRadius: 8,
        alignItems: "center"
    },
    btnText: {
        color: "#fff",
        fontWeight: "600"
    },
    link: {
        marginTop: 12,
        color: "#2563eb",
        textAlign: "center"
    },
});
