import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Alert,
  SafeAreaView,
} from "react-native";

export default function LoginScreen({ navigation }) {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const passwordInputRef = useRef(null);

  const login = async () => {
    if (!mobile || !password) {
      Alert.alert("Error", "Please enter mobile and password");
      return;
    }

    try {
      const response = await fetch("http://192.168.1.3:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile,
          password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        navigation.navigate("SelectSchool");
      } else {
        Alert.alert("Login Failed", data.message);
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Cannot connect to server");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.page}>
        <View style={styles.card}>
          <Text style={styles.title}>Sign In</Text>
          <Text style={styles.subtitle}>
            Enter your phone no and password
          </Text>

          <View style={styles.mobileInputWrap}>
            <Text style={styles.phoneIcon}>📱</Text>

            <TextInput
              placeholder="Enter phone number"
              placeholderTextColor="#6d6f8d"
              keyboardType="phone-pad"
              value={mobile}
              onChangeText={setMobile}
              style={styles.mobileInput}
            />
          </View>

          <Pressable
            style={styles.passcodeRow}
            onPress={() => passwordInputRef.current?.focus()}
          >
            {[0, 1, 2, 3, 4, 5].map((index) => {
              const char = password[index] || "";

              return (
                <View key={index} style={styles.passcodeBox}>
                  <Text style={styles.passcodeChar}>
                    {char ? "•" : ""}
                  </Text>
                </View>
              );
            })}
          </Pressable>

          <TextInput
            ref={passwordInputRef}
            value={password}
            onChangeText={(text) => setPassword(text.slice(0, 6))}
            style={styles.hiddenInput}
            keyboardType="number-pad"
            secureTextEntry
            maxLength={6}
          />

          <TouchableOpacity style={styles.button} onPress={login}>
            <Text style={styles.buttonText}>SIGN IN</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.forgotText}>Forgot password ?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerWrap}>
          <Text style={styles.agreementText}>
            By continuing, you agree to our{"\n"}
            <Text style={styles.linkText}>Terms of Service</Text> and{" "}
            <Text style={styles.linkText}>Privacy Policy</Text>.
          </Text>

          <Text style={styles.brandText}>TUTOX</Text>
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
    paddingHorizontal: 14,
  },
  title: {
    fontSize: 29,
    fontWeight: "700",
    textAlign: "center",
    color: "#202335",
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 16,
    textAlign: "center",
    color: "#6f738f",
    fontSize: 12,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 16,
    shadowColor: "#5f6397",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 14,
    elevation: 4,
  },
  mobileInputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: "#f6f7fd",
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  phoneIcon: {
    color: "#4e5275",
    marginRight: 8,
    fontSize: 14,
  },
  mobileInput: {
    flex: 1,
    height: 40,
    color: "#2d3151",
    fontSize: 12,
  },
  passcodeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    marginBottom: 14,
  },
  passcodeBox: {
    width: 24,
    height: 30,
    borderRadius: 6,
    backgroundColor: "#f4f5fc",
    justifyContent: "center",
    alignItems: "center",
  },
  passcodeChar: {
    fontSize: 18,
    color: "#1d2137",
    lineHeight: 20,
    fontWeight: "700",
  },
  hiddenInput: {
    position: "absolute",
    opacity: 0,
    width: 1,
    height: 1,
  },
  button: {
    marginTop: 2,
    borderRadius: 20,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#5f28d6",
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  forgotText: {
    marginTop: 12,
    textAlign: "center",
    color: "#373955",
    fontSize: 12,
  },
  footerWrap: {
    marginTop: 22,
    alignItems: "center",
  },
  agreementText: {
    textAlign: "center",
    color: "#7d819f",
    fontSize: 10,
    lineHeight: 16,
  },
  linkText: {
    color: "#4f5390",
    textDecorationLine: "underline",
  },
  brandText: {
    marginTop: 36,
    color: "#562bd4",
    fontSize: 18,
    fontWeight: "800",
  },
});