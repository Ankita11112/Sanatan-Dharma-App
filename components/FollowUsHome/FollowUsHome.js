import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export const FollowUsHome = () => {
  return (
    <View style={styles.section}>
      {/* Temple Icon and Title */}
      <View style={styles.headerRow}>
        {/* <MaterialCommunityIcons name="temple-hindu" size={38} color="#c57a32" /> */}
        <Text style={styles.title}>Sanatan Dharma Temple</Text>
      </View>
      <Text style={styles.subtitle}>
        Welcome to the spiritual home of peace, devotion, and timeless wisdom.
      </Text>
      {/* Decorative Motif */}
      <MaterialCommunityIcons
        name="flower-tulip"
        size={32}
        color="#e8e59b"
        style={{ alignSelf: "center", marginVertical: 12 }}
      />
      {/* Spiritual Quote */}
      <Text style={styles.quote}>
        “May all be happy, may all be free from illness.” {"\n"}
        <Text style={styles.quoteTrans}>
          सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः
        </Text>
      </Text>
      {/* Unique Section: Temple Message */}
      <View style={styles.messageBox}>
        <Text style={styles.messageText}>
          Experience the essence of Sanatan Dharma through rituals, meditation, and community. Join us in celebrating the eternal path of truth and harmony.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    width: "95%",
    alignSelf: "center",
    marginVertical: 28,
    borderRadius: 28,
    paddingVertical: 32,
    paddingHorizontal: 10,
    alignItems: "center",
    backgroundColor: "#FEFBEF",
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    gap: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#c57a32",
    fontFamily: "Arial",
    marginLeft: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: "#403f2b",
    fontFamily: "Arial",
    marginBottom: 8,
    letterSpacing: 0.5,
    textAlign: "center",
  },
  quote: {
    marginTop: 18,
    fontSize: 15,
    color: "#a05a1f",
    fontFamily: "Arial",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 22,
  },
  quoteTrans: {
    fontSize: 13,
    color: "#c57a32",
    fontFamily: "Arial",
    fontStyle: "normal",
  },
  messageBox: {
    marginTop: 24,
    backgroundColor: "#fffbe7",
    borderRadius: 16,
    padding: 18,
    width: "92%",
    alignItems: "center",
    shadowColor: "#fac991ff",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  messageText: {
    fontSize: 15,
    color: "#403f2b",
    fontFamily: "Arial",
    textAlign: "center",
    lineHeight: 22,
  },
});