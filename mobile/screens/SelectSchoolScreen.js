import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";
import { getSchools } from "../services/api";

export default function SelectSchoolScreen({ navigation }) {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSchool, setSelectedSchool] = useState(null);

  useEffect(() => {
    const loadSchools = async () => {
      try {
        const data = await getSchools();
        setSchools(data);
      } catch (error) {
        console.log("Error loading schools", error);
      } finally {
        setLoading(false);
      }
    };

    loadSchools();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#1E88E5" />
        <Text style={styles.message}>Loading schools...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select School</Text>

      {schools.length === 0 ? (
        <Text>No schools found.</Text>
      ) : (
        <>
          {schools.map((school) => (
            <TouchableOpacity
              key={school.id}
              style={[
                styles.card,
                selectedSchool?.id === school.id && styles.selectedCard,
              ]}
              onPress={() => setSelectedSchool(school)}
            >
              <View style={styles.row}>
                <View
                  style={[
                    styles.radio,
                    selectedSchool?.id === school.id &&
                      styles.radioSelected,
                  ]}
                />

                <View style={{ flex: 1 }}>
                  <Text style={styles.schoolName}>
                    {school.school_name}
                  </Text>
                  <Text style={styles.address}>
                    {school.address}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[
              styles.button,
              !selectedSchool && styles.buttonDisabled,
            ]}
            disabled={!selectedSchool}
            onPress={() => {
  navigation.navigate("Dashboard", {
    schoolId: selectedSchool.id,
    schoolName: selectedSchool.school_name,
  });
}}
          >
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },

  message: {
    marginTop: 10,
    fontSize: 16,
  },

  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
  },

  selectedCard: {
    borderColor: "#1E88E5",
    backgroundColor: "#EAF4FF",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#1E88E5",
    marginRight: 15,
  },

  radioSelected: {
    backgroundColor: "#1E88E5",
  },

  schoolName: {
    fontSize: 17,
    fontWeight: "600",
  },

  address: {
    marginTop: 4,
    color: "#666",
  },

  button: {
    backgroundColor: "#1E88E5",
    padding: 16,
    borderRadius: 10,
    marginTop: 20,
  },

  buttonDisabled: {
    backgroundColor: "#BDBDBD",
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});