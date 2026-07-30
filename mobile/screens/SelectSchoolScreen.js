import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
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
        <ActivityIndicator size="large" color="#5f28d6" />
        <Text style={styles.message}>Loading schools...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.page}>
        <View style={styles.container}>
          <Text style={styles.title}>Select School</Text>
          <Text style={styles.subtitle}>Choose a school to proceed</Text>

          {schools.length === 0 ? (
            <Text style={styles.emptyText}>No schools found.</Text>
          ) : (
            <>
              {schools.map((school) => {
                const isSelected = selectedSchool?.id === school.id;

                return (
                  <TouchableOpacity
                    key={school.id}
                    style={[styles.card, isSelected && styles.selectedCard]}
                    onPress={() => setSelectedSchool(school)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.row}>
                      <View style={[styles.radio, isSelected && styles.radioSelected]}>
                        {isSelected ? <View style={styles.radioDot} /> : null}
                      </View>

                      <View style={styles.schoolBody}>
                        <Text style={styles.schoolName}>{school.school_name || "School Name"}</Text>
                        <Text style={styles.schoolMeta}>School ID: {school.id}</Text>
                        <Text style={styles.address}>{school.address}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}

              <TouchableOpacity
                style={[styles.button, !selectedSchool && styles.buttonDisabled]}
                disabled={!selectedSchool}
                onPress={() => {
                  navigation.navigate("Dashboard", {
                    schoolId: selectedSchool.id,
                    schoolName: selectedSchool.school_name,
                  });
                }}
              >
                <Text style={styles.buttonText}>CONTINUE</Text>
              </TouchableOpacity>

              <Text style={styles.supportText}>
                Having issues? <Text style={styles.supportLink}>Contact Support</Text>
              </Text>
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f3f4fb",
  },

  page: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f3f4fb",
  },

  container: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 18,
    shadowColor: "#5f6397",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 14,
    elevation: 4,
  },

  title: {
    fontSize: 31,
    fontWeight: "700",
    color: "#202335",
    textAlign: "center",
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 16,
    textAlign: "center",
    color: "#6f738f",
    fontSize: 12,
  },

  message: {
    marginTop: 10,
    fontSize: 14,
    color: "#4b4e69",
  },

  emptyText: {
    textAlign: "center",
    color: "#6f738f",
    paddingVertical: 12,
  },

  card: {
    borderWidth: 1,
    borderColor: "#ece9fa",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: "#fff",
  },

  selectedCard: {
    borderColor: "#cfbdf9",
    backgroundColor: "#fcfbff",
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#d3d5e5",
    marginRight: 10,
    marginTop: 2,
    justifyContent: "center",
    alignItems: "center",
  },

  radioSelected: {
    borderColor: "#5f28d6",
  },

  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#5f28d6",
  },

  schoolBody: {
    flex: 1,
  },

  schoolName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#202335",
  },

  schoolMeta: {
    marginTop: 4,
    color: "#8a8ea9",
    fontSize: 11,
  },

  address: {
    marginTop: 4,
    color: "#2f365b",
    fontSize: 12,
  },

  button: {
    backgroundColor: "#5f28d6",
    height: 40,
    borderRadius: 20,
    marginTop: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonDisabled: {
    backgroundColor: "#b7a4e4",
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 11,
    letterSpacing: 0.6,
    fontWeight: "700",
  },

  supportText: {
    marginTop: 12,
    textAlign: "center",
    color: "#676b87",
    fontSize: 12,
  },

  supportLink: {
    color: "#5f28d6",
    fontWeight: "600",
  },
});