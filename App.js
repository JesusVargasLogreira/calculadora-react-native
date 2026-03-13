import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [input, setInput] = useState("");

  const handlePress = (value) => {
    setInput(input + value);
  };

  const clear = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const Button = ({ title, onPress }) => (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText}>{input || "0"}</Text>
      </View>

      <View style={styles.row}>
        <Button title="7" onPress={() => handlePress("7")} />
        <Button title="8" onPress={() => handlePress("8")} />
        <Button title="9" onPress={() => handlePress("9")} />
        <Button title="/" onPress={() => handlePress("/")} />
      </View>

      <View style={styles.row}>
        <Button title="4" onPress={() => handlePress("4")} />
        <Button title="5" onPress={() => handlePress("5")} />
        <Button title="6" onPress={() => handlePress("6")} />
        <Button title="*" onPress={() => handlePress("*")} />
      </View>

      <View style={styles.row}>
        <Button title="1" onPress={() => handlePress("1")} />
        <Button title="2" onPress={() => handlePress("2")} />
        <Button title="3" onPress={() => handlePress("3")} />
        <Button title="-" onPress={() => handlePress("-")} />
      </View>

      <View style={styles.row}>
        <Button title="0" onPress={() => handlePress("0")} />
        <Button title="C" onPress={clear} />
        <Button title="=" onPress={calculate} />
        <Button title="+" onPress={() => handlePress("+")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222",
    justifyContent: "flex-end",
  },
  display: {
    padding: 20,
    backgroundColor: "#000",
  },
  displayText: {
    color: "#fff",
    fontSize: 40,
    textAlign: "right",
  },
  row: {
    flexDirection: "row",
  },
  button: {
    flex: 1,
    padding: 25,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "#444",
    backgroundColor: "#333",
  },
  buttonText: {
    fontSize: 22,
    color: "#fff",
  },
});