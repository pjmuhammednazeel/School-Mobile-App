import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function DashboardScreen({ route }) {
  const { schoolId, schoolName } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text>School ID: {schoolId}</Text>
      <Text>School: {schoolName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
});