import React, { useState, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { Button, HelperText, TextInput, Checkbox } from "react-native-paper";
import { useRegisterHandler } from "../../authentication/RegisterHandler"; // <-- use RegisterHandler
import { useWixSession } from "../../authentication/session";
import Routes from "../../routes/routes";
// import Recaptcha from "react-native-recaptcha-that-works"; // <-- Add this import


const { width } = Dimensions.get("window");
export function RegisterForm({ navigation, loading, disabled, onWixLogin, onSwitchToLogin }) {
  const { register } = useRegisterHandler();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState(false);
  const { sessionLoading } = useWixSession();
  const [errorMessage, setErrorMessage] = useState("");
  const [validationError, setValidationError] = useState("");

function validateFields() {
    if (!fullName.trim()) {
      setValidationError("Full Name is required.");
      return false;
    }
    if (!/^[a-zA-Z ]{2,}$/.test(fullName.trim())) {
      setValidationError("Full Name must be at least 2 letters and contain only letters and spaces.");
      return false;
    }
    if (!phone.trim()) {
      setValidationError("Phone number is required.");
      return false;
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setValidationError("Phone number must be 10 digits.");
      return false;
    }
    if (!email.trim()) {
      setValidationError("Email is required.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setValidationError("Please enter a valid email address.");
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
    if (!confirmPassword) {
      setValidationError("Please confirm your password.");
      return false;
    }
    if (password !== confirmPassword) {
      setValidationError("Passwords do not match.");
      return false;
    }
    setValidationError("");
    return true;
  }

  const registerHandler = async () => {
    setError(false);
    if (!validateFields()) {
      setError(true);
      setErrorMessage(validationError);
      return;
    }
    try {
      await register(email, password, { fullName, phone });
      if (typeof onSwitchToLogin === "function") {
        onSwitchToLogin();
      }
    } catch (e) {
      setErrorMessage(e?.message || e?.error || e.toString());
      setError(true);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Register</Text>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={fullName}
          mode="outlined"
          placeholder="Your full name"
          onChangeText={setFullName}
        />
        {/* Add Phone field */}
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          value={phone}
          mode="outlined"
          placeholder="Your phone number"
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <Text style={styles.label}>Email </Text>
        <TextInput
          style={styles.input}
          value={email}
          mode="outlined"
          placeholder="example.name@gmail.com"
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
        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          value={confirmPassword}
          mode="outlined"
          placeholder="Confirm Password"
          secureTextEntry={!showConfirmPassword}
          onChangeText={setConfirmPassword}
          right={
            <TextInput.Icon
              icon={showConfirmPassword ? "eye-off" : "eye"}
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          }
        />
        {validationError ? (
          <Text style={{ color: "#B22D1D", marginBottom: 8, fontWeight: "bold" }}>
            {validationError}
          </Text>
        ) : null}
        <Button
          mode="contained"
          style={styles.registerButton}
          onPress={registerHandler}
          loading={sessionLoading}
          disabled={disabled}
        >
          Register
        </Button>
        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity
            onPress={() => {
              if (typeof onSwitchToLogin === "function") {
                onSwitchToLogin();
              } else {
                navigation.navigate(Routes.Profile);
              }
            }}
          >
            <Text style={styles.loginLink}>Log In</Text>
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
            Continue With Facebook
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
    fontFamily: "Arial",
    color: "#222",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
    color: "#222",
    fontFamily: "Arial",
  },
  input: {
    backgroundColor: "#F6F6F6",
    borderRadius: 10,
    marginBottom: 8,
    fontSize: 16,
    paddingHorizontal: 16,
    fontFamily: "Arial",
  },
  registerButton: {
    backgroundColor: "#E87C4A",
    marginVertical: 16,
    borderRadius: 6,
    paddingVertical: 12,
    width: "100%",
    alignSelf: "center",
  },
  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
    marginTop: 8,
  },
  loginText: {
    fontSize: 14,
    color: "#222",
    fontFamily: "Arial",
  },
  loginLink: {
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