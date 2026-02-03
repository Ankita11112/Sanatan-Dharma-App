import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  TextInput,
  ScrollView,
  Alert,
  Image,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { wixCient } from "../../authentication/wixClient";
import { Ionicons } from "@expo/vector-icons";

export function SupportScreen({navigation}) {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [validationError, setValidationError] = useState("");

  const queryClient = useQueryClient();

  // Use mutation for inserting support data
  const insertSupport = useMutation(
    (newData) => wixCient.items.insert("SupportData", newData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["SupportData"]);
      },
    }
  );

  function validateFields() {
    if (!email.trim()) {
      setValidationError("Email is required.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setValidationError("Please enter a valid email address.");
      return false;
    }
    if (!message.trim()) {
      setValidationError("Message is required.");
      return false;
    }
    if (message.trim().length < 10) {
      setValidationError("Message must be at least 10 characters.");
      return false;
    }
    setValidationError("");
    return true;
  }

  const handleSend = async () => {
    if (!validateFields()) {
      return;
    }

    try {
      // ✅ Insert into Wix Support collection
      const result = await insertSupport.mutateAsync(
        {
          email: email.trim(),
          message: message.trim(),
        });

      Alert.alert(
        "Thank You!",
        `Your support request has been saved.\n\n` +
        `Email: ${result.email}\n` +
        `Message: ${result.message}\n`
      );

      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Support insert failed:", err);
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Icon name="headset" size={36} color="#c57a32" />
        <Text style={styles.headerTitle}>Support</Text>
        <Text style={styles.headerSubtitle}>
          We're here to help you. Reach out to us anytime!
        </Text>
      </View>
      <View style={{ width: "100%" }}>
        <TouchableOpacity
          onPress={() => navigation && navigation.goBack()}
          style={styles.backIcon}
        >
          <Ionicons name="arrow-back" size={28} color="#c57a32" />
        </TouchableOpacity>
      </View>

      <View style={styles.contactSection}>
        <TouchableOpacity
          style={styles.contactRow}
          onPress={() => Linking.openURL("mailto:support@sanatandharamtemple.com")}
        >
          <Icon name="email-outline" size={24} color="#c57a32" />
          <Text style={styles.contactText}>support@sanatandharamtemple.com</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.contactRow}
          onPress={() => Linking.openURL("tel:+911234567890")}
        >
          <Icon name="phone-outline" size={24} color="#c57a32" />
          <Text style={styles.contactText}>+91 12345 67890</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.contactRow}
          onPress={() => Linking.openURL("https://wa.me/911234567890")}
        >
          <Icon name="whatsapp" size={24} color="#25D366" />
          <Text style={styles.contactText}>WhatsApp Support</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.formTitle}>Send us a message</Text>
        <TextInput
          style={styles.input}
          placeholder="Your email"
          placeholderTextColor="#aaa"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Type your message..."
          placeholderTextColor="#aaa"
          value={message}
          onChangeText={setMessage}
          multiline
        />
        {validationError ? (
          <Text style={{ color: "#B22D1D", marginBottom: 8, fontWeight: "bold" }}>
            {validationError}
          </Text>
        ) : null}
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Image
          source={require("../../assets/heroImages/sponsor1.png")}
          style={styles.footerImage}
          resizeMode="contain"
        />
        <Text style={styles.footerText}>
          Sanatan Dharam Temple © {new Date().getFullYear()}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FEFBEF",
    flexGrow: 1,
    padding: 0,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  header: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#c57a32",
    fontFamily: "Arial",
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#403f2b",
    textAlign: "center",
    marginTop: 8,
    fontFamily: "Arial",
  },
  contactSection: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  contactText: {
    fontSize: 16,
    color: "#403f2b",
    marginLeft: 12,
    fontFamily: "Arial",
  },
  formSection: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#c57a32",
    marginBottom: 12,
    fontFamily: "Arial",
  },
  input: {
    backgroundColor: "#f7f7f7",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#fac991ff",
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: "#403f2b",
    marginBottom: 14,
    fontFamily: "Arial",
  },
  sendButton: {
    backgroundColor: "#c57a32",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
    elevation: 2,
  },
  sendButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "Arial",
  },
  footer: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 20,
  },
    backIcon: {
    marginRight: 8,
    padding: 4,
    width: 32,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  footerImage: {
    width: 80,
    height: 40,
    marginBottom: 8,
  },
  footerText: {
    fontSize: 14,
    color: "#aaa",
    fontFamily: "Arial",
  },
});