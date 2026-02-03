import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { usePasswordResetHandler } from "../../../authentication/PasswordResetHandler";

export function ResetPasswordView({ navigation }) {
  const [email, setEmail] = React.useState("");
  const { resetPassword, loading, message, setMessage } = usePasswordResetHandler();

  const handleReset = async () => {
    await resetPassword(email);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.subtitle}>
          Enter your registered email address. We'll send you instructions to reset your password.
        </Text>
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          mode="outlined"
          outlineColor="#f1a471"
          activeOutlineColor="#E87C4A"
          theme={{ roundness: 12 }}
        />
        <Button
          mode="contained"
          onPress={handleReset}
          loading={loading}
          style={styles.button}
          labelStyle={styles.buttonLabel}
          contentStyle={{ paddingVertical: 8 }}
        >
          Send Reset Link
        </Button>
        {message ? (
          <Text style={styles.message}>{message}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#FEFBEF",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 24,
    width: "100%",
    maxWidth: 380,
    elevation: 6,
    shadowColor: "#E87C4A",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#E87C4A",
    marginBottom: 8,
    fontFamily: "Arial",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#7a2e13",
    marginBottom: 18,
    textAlign: "center",
    fontFamily: "Arial",
  },
  input: {
    width: "100%",
    marginBottom: 18,
    backgroundColor: "#ffeabfff",
    fontFamily: "Arial",
  },
  button: {
    backgroundColor: "#E87C4A",
    borderRadius: 12,
    width: "100%",
    marginBottom: 10,
    elevation: 2,
  },
  buttonLabel: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Arial",
  },
  message: {
    marginTop: 12,
    fontSize: 15,
    color: "#7a2e13",
    textAlign: "center",
    fontFamily: "Arial",
  },
});