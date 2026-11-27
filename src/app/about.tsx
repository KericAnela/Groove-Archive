import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Groove Archive</Text>
      <Text style={styles.description}>
        An archive for cataloging physical music.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: '#000',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#000',
  },
});