import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { wixCient } from "../../authentication/wixClient";
import { Ionicons } from "@expo/vector-icons";

export function AnnadanamScreen({navigation}) {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState("");
  const queryClient = useQueryClient();

  const insertAnanadanam = useMutation(
    (newData) => wixCient.items.insert("AnnadanamData", newData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["AnnadanamData"]);
      },
    }
  );

function validateFields() {
    if (!name.trim()) {
      setValidationError("Name is required.");
      return false;
    }
    if (!/^[a-zA-Z ]{2,}$/.test(name.trim())) {
      setValidationError("Name must be at least 2 letters and contain only letters and spaces.");
      return false;
    }
    if (!address.trim()) {
      setValidationError("Address is required.");
      return false;
    }
    if (address.trim().length < 5) {
      setValidationError("Address must be at least 5 characters.");
      return false;
    }
    if (!message.trim()) {
      setValidationError("Message or items to donate is required.");
      return false;
    }
    if (message.trim().length < 10) {
      setValidationError("Message must be at least 10 characters.");
      return false;
    }
    setValidationError("");
    return true;
  }

  const handleSubmit = async () => {
    if (!validateFields()) {
      return;
    }
    setLoading(true);
    try {
      await insertAnanadanam.mutateAsync({
        message,
        name,
        address,
      });
      Alert.alert(
        "Thank You!",
        "Your interest in Annadanam has been received. We will contact you soon."
      );
      setMessage("");
      setName("");
      setAddress("");
    } catch (error) {
      Alert.alert("Error", "There was an error submitting your interest.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("../../assets/heroImages/temple-bg.png")}
        style={styles.banner}
        resizeMode="cover"
      />
      <TouchableOpacity onPress={() => navigation && navigation.goBack()} style={styles.backIcon}>
        <Ionicons name="arrow-back" size={28} color="#c57a32" />
      </TouchableOpacity>
      <Text style={styles.title}>Annadanam</Text>
      <Text style={styles.shloka}>
        “अन्नदानं परमं दानं” {"\n"}
        <Text style={styles.shlokaTrans}>
          (Offering food is the highest form of charity)
        </Text>
      </Text>
      <Text style={styles.desc}>
        Annadanam, the sacred tradition of offering food, is considered the greatest of all charities in Sanatan Dharma. By sponsoring Annadanam, you help nourish devotees and the needy, spreading love and compassion.
      </Text>
      <View style={styles.ctaBox}>
        <Text style={styles.ctaText}>
          Would you like to sponsor an Annadanam?
        </Text>

        <Text style={styles.ctaSub}>
          Enter items to be donated or a message for the temple community.
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Address"
          value={address}
          onChangeText={setAddress}
        />
        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Enter your message or items to donate"
          value={message}
          onChangeText={setMessage}
        />

        {validationError ? (
          <Text style={{ color: "#B22D1D", marginBottom: 8, fontWeight: "bold" }}>
            {validationError}
          </Text>
        ) : null}

        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          <Text style={styles.buttonText}>
            {loading ? "Submitting..." : "Submit Interest"}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Why Annadanam?</Text>
        <Text style={styles.infoText}>
          - It is believed to purify the soul and bring blessings to the donor.{"\n"}
          - Your support helps us serve wholesome meals to all visitors, especially during festivals and special occasions.{"\n"}
          - Every contribution, big or small, makes a difference!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FEFBEF",
    alignItems: "center",
    padding: 0,
    paddingBottom: 40,
  },
    backIcon: {
    marginRight: 8,
    padding: 4,
    width: 32,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  banner: {
    width: "100%",
    height: 180,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    color: "#c57a32",
    fontWeight: "bold",
    fontFamily: "Arial",
    marginTop: 10,
    marginBottom: 4,
    textAlign: "center",
    letterSpacing: 1,
  },
  shloka: {
    fontSize: 18,
    color: "#a05a1f",
    fontFamily: "Arial",
    fontStyle: "italic",
    textAlign: "center",
    marginBottom: 6,
  },
  shlokaTrans: {
    fontSize: 13,
    color: "#c57a32",
    fontFamily: "Arial",
    fontStyle: "normal",
  },
  desc: {
    fontSize: 15,
    color: "#403f2b",
    fontFamily: "Arial",
    textAlign: "center",
    marginHorizontal: 18,
    marginBottom: 18,
    lineHeight: 22,
  },
  ctaBox: {
    backgroundColor: "#fffbe7",
    borderRadius: 18,
    padding: 18,
    width: "90%",
    alignItems: "center",
    marginBottom: 18,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  ctaText: {
    fontSize: 16,
    color: "#c57a32",
    fontFamily: "Arial",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
  },
  ctaSub: {
    fontSize: 13,
    color: "#403f2b",
    fontFamily: "Arial",
    textAlign: "center",
    marginBottom: 10,
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e8e59b",
    padding: 10,
    marginBottom: 10,
    fontSize: 15,
    color: "#403f2b",
    fontFamily: "Arial",
  },
  button: {
    backgroundColor: "#c57a32",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 4,
    alignItems: "center",
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Arial",
    fontWeight: "bold",
    textAlign: "center",
  },
  infoBox: {
    backgroundColor: "#f7e6c4",
    borderRadius: 14,
    padding: 14,
    width: "90%",
    marginTop: 10,
    elevation: 1,
  },
  infoTitle: {
    fontSize: 16,
    color: "#a05a1f",
    fontFamily: "Arial",
    fontWeight: "bold",
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: "#403f2b",
    fontFamily: "Arial",
    lineHeight: 20,
  },
});