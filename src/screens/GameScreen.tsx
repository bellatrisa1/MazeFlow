import { StyleSheet, View, Text } from "react-native";
import GameBoard from "../game/renderer/GameBoard";
import { StatusBar } from "expo-status-bar";

export default function GameScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.title}>🌸 Maze Flow</Text>
      <Text style={styles.subtitle}>Spring Garden</Text>
      <GameBoard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F0EB",
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#7BA87B",
    textAlign: "center",
    marginTop: 60,
  },
  subtitle: {
    fontSize: 14,
    color: "#B8D4B8",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 20,
  },
});