import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Alert } from "react-native";

export default function App() {
  const [message, setMessage] = useState<string>("");

  const handleButtonPress = () => {
    setMessage("Кнопку було натиснуто");
    Alert.alert("Повідомлення", "Кнопку було натиснуто");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Привіт, Світ!</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={handleButtonPress}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>Натисни мене</Text>
      </TouchableOpacity>

      {message !== "" && <Text style={styles.message}>{message}</Text>}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  message: {
    marginTop: 20,
    fontSize: 16,
    color: "#28a745",
    fontWeight: "500",
  },
});
