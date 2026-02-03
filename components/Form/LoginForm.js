import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { Button, HelperText, TextInput, Checkbox } from "react-native-paper";
import { useLoginHandler } from "../../authentication/LoginHandler";
import { useWixSession } from "../../authentication/session";
import Routes from "../../routes/routes";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get("window");

export function LoginForm({ loading, disabled, onWixLogin, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [saveMe, setSaveMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState("");
  const { sessionLoading, newVisitorSession } = useWixSession();
  const { login } = useLoginHandler();
  const navigation = useNavigation();


  function validateFields() {
    if (!email.trim()) {
      setValidationError("Email is required.");
      return false;
    }
    // Accept either email or 10-digit phone number
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setValidationError("Enter a valid email address.");
      return false;
    }
    if (!password) {
      setValidationError("Password is required.");
      return false;
    }
    if (password.length < 6) {
      setValidationError("Password must be at least 6 characters.");
      return false;
    }
    setValidationError("");
    return true;
  }

  const loginHandler = async () => {
    setError(false);
    if (!validateFields()) {
      setError(true);
      setErrorMessage(validationError);
      return;
    }
    try {
      await login(email, password);
      if (saveMe) {
        await AsyncStorage.setItem("savedEmail", email);
        await AsyncStorage.setItem("savedPassword", password);
      }
      navigation.navigate(Routes.Home);
    } catch (e) {
      setErrorMessage(e.toString());
      setError(true);
    }
  };

  useEffect(() => {
    const loadSaved = async () => {
      const savedEmail = await AsyncStorage.getItem("savedEmail");
      const savedPassword = await AsyncStorage.getItem("savedPassword");
      if (savedEmail) setEmail(savedEmail);
      if (savedPassword) setPassword(savedPassword);
    };
    loadSaved();
  }, []);

  const handleGuestLogin = async () => {
    await newVisitorSession();
    navigation.navigate(Routes.Home);
  };


  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Log In</Text>
        <Text style={styles.label}>Email or Phone’s numbers</Text>
        <TextInput
          style={styles.input}
          value={email}
          mode="outlined"
          placeholder="Inputyouremail@hmail.com"
          onChangeText={setEmail}
          right={email ? <TextInput.Icon icon="check" color="#4BB543" /> : null}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <Text style={styles.label}>Your password</Text>
        <TextInput
          style={styles.input}
          value={password}
          mode="outlined"
          placeholder="********"
          secureTextEntry={!showPassword}
          onChangeText={setPassword}
          right={
            <TextInput.Icon
              icon={showPassword ? "eye-off" : "eye"}
              onPress={() => setShowPassword(!showPassword)}
            />
          }
        />
        <View style={styles.optionsRow}>
          <View style={styles.saveMeRow}>
            <Checkbox
              status={saveMe ? "checked" : "unchecked"}
              onPress={() => setSaveMe(!saveMe)}
            />
            <Text style={styles.saveMeText}>Save me</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate("ResetPassword")}>
            <Text style={styles.forgotText}>Forgot your password?</Text>
          </TouchableOpacity>
        </View>
        {validationError ? (
          <Text style={{ color: "#B22D1D", marginBottom: 8, fontWeight: "bold" }}>
            {validationError}
          </Text>
        ) : null}
        <Button
          mode="contained"
          style={styles.loginButton}
          onPress={loginHandler}
          loading={sessionLoading}
          disabled={disabled}
        >
          Log In
        </Button>
        
        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Don’t have an account? </Text>
          <TouchableOpacity
            onPress={() => {
              if (typeof onSwitchToRegister === "function") {
                onSwitchToRegister();
              }
            }}
          >
            <Text style={styles.registerLink}>Register</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.socialContainer}>
          <Button
            icon="apple"
            mode="outlined"
            style={styles.socialButton}
            labelStyle={styles.socialLabel}
            onPress={() => { }}
          >
            Continue With Apple ID
          </Button>
          {/* <Button
            icon="facebook"
            mode="outlined"
            style={styles.socialButton}
            labelStyle={styles.socialLabel}
            onPress={() => { }}
          >
            Continue With facebook
          </Button> */}
          <Button
            icon="google"
            mode="outlined"
            style={styles.socialButton}
            labelStyle={styles.socialLabel}
            onPress={() => { }}
          >
            Continue With Google
          </Button>
        </View>
        <HelperText type="error" visible={error}>
          {errorMessage}
        </HelperText>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#fff",
    minHeight: "100%",
    paddingVertical: 24,
  },
  container: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 0,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 32,
    fontFamily: "",
    color: "#222",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
    color: "#222",
    fontFamily: "",
  },
  input: {
    backgroundColor: "#F6F6F6",
    borderRadius: 10,
    marginBottom: 8,
    fontSize: 16,
    paddingHorizontal: 16,
    fontFamily: "Arial",
  },
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
  saveMeRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  saveMeText: {
    fontSize: 14,
    marginLeft: 4,
    color: "#222",
    fontFamily: "Arial",
  },
  forgotText: {
    fontSize: 14,
    color: "#888",
    textDecorationLine: "underline",
    fontFamily: "Arial",
  },
  loginButton: {
    backgroundColor: "#E87C4A",
    marginVertical: 16,
    borderRadius: 6,
    paddingVertical: 12,
    width: "100%",
    alignSelf: "center",
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
    marginTop: 8,
  },
  registerText: {
    fontSize: 14,
    color: "#222",
    fontFamily: "Arial",
  },
  registerLink: {
    fontSize: 14,
    color: "#007AFF",
    fontWeight: "bold",
    textDecorationLine: "underline",
    fontFamily: "Arial",
  },
  socialContainer: {
    marginTop: 8,
    marginBottom: 16,
    width: "100%",
    alignSelf: "center",
  },
  socialButton: {
    marginVertical: 6,
    borderRadius: 8,
    borderColor: "#eee",
    backgroundColor: "#fff",
    width: "100%",
    alignSelf: "center",
    justifyContent: "center",
    borderWidth: 1,
    elevation: 0,
  },
  socialLabel: {
    fontSize: 16,
    color: "#222",
    fontFamily: "Arial",
    textAlign: "left",
  },
});