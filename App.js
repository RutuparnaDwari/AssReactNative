import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AuthScreen from "./Src/Screens/AuthScreen";
import TodoScreen from "./Src/Screens/TodoScreen";


const LOGGED_IN_KEY = "@todoapp:loggedin";

export default function App() {
  const [userEmail, setUserEmail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const logged = await AsyncStorage.getItem(LOGGED_IN_KEY);
      if (logged) setUserEmail(logged);
      setLoading(false);
    })();
  }, []);

  if (loading) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f6f6f6" }}>
      {userEmail ? (
        <TodoScreen
          userEmail={userEmail}
          onLogout={async () => {
            await AsyncStorage.removeItem(LOGGED_IN_KEY);
            setUserEmail(null);
          }}
        />
      ) : (
        <AuthScreen onLogin={(email) => setUserEmail(email)} />
      )}
    </SafeAreaView>
  );
}

