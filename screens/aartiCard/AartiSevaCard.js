import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export function AartiSevaCard({ onSponsor }) {
  return (
    <View style={styles.cardWrapper}>
      <Image
        source={require("../../assets/heroImages/aarti-lamp.png")}
        style={styles.bgImage}
        resizeMode="cover"
        blurRadius={2}
      />
      <View style={styles.overlay} />
      <View style={styles.cardContent}>
        <View style={styles.headerRow}>
          <Image
            source={require("../../assets/heroImages/aarti-lamp.png")}
            style={styles.icon}
            resizeMode="contain"
          />
          <Text style={styles.title}>Aarti Seva Sponsorship</Text>
        </View>
        <Text style={styles.price}>$51</Text>
        <Text style={styles.desc}>
          <Text style={styles.emoji}>🙏</Text> Sponsor the Daily Aarti at Sanatan Dharam Temple and receive divine blessings for you and your family.
        </Text>
        <View style={styles.includesBox}>
          <Text style={styles.includesTitle}>Includes:</Text>
          <Text style={styles.includesItem}>• Your name and/or family name recited during Aarti</Text>
          <Text style={styles.includesItem}>• Participation in the Aarti (if attending in person)</Text>
          <Text style={styles.includesItem}>• A small prasad packet can be collected</Text>
        </View>
        <Text style={styles.ideal}>🎉 Ideal for birthdays, anniversaries, or any auspicious day</Text>
        <Text style={styles.timings}>📿 Aarti Timings: <Text style={{ fontWeight: "bold" }}>[Insert Time]</Text></Text>
        <Text style={styles.invite}>🌸 Be part of this sacred ritual and light the lamp of devotion.</Text>
        <TouchableOpacity style={styles.button} onPress={onSponsor}>
          <Text style={styles.buttonText}>Sponsor Aarti</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    width: width - 32,
    alignSelf: "center",
    borderRadius: 22,
    overflow: "hidden",
    marginVertical: 24,
    elevation: 4,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    backgroundColor: "#fffbe7",
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
    opacity: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#FFF4DE",
       opacity: 0.5,
  },
  cardContent: {
    padding: 24,
    alignItems: "center",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 10,
  },
  icon: {
    width: 48,
    height: 48,
    marginRight: 8,
  },
  title: {
    fontSize: 24,
    color: "#c57a32",
    fontWeight: "bold",
    fontFamily: "Arial",
    letterSpacing: 1,
  },
  price: {
    fontSize: 22,
    color: "#a05a1f",
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 2,
  },
  desc: {
    fontSize: 16,
    color: "#403f2b",
    textAlign: "center",
    marginBottom: 10,
    fontFamily: "Arial",
  },
  emoji: {
    fontSize: 18,
  },
  includesBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    width: "100%",
    elevation: 1,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.06,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  includesTitle: {
    fontWeight: "bold",
    color: "#c57a32",
    marginBottom: 4,
    fontSize: 15,
  },
  includesItem: {
    fontSize: 14,
    color: "#403f2b",
    marginBottom: 2,
  },
  ideal: {
    fontSize: 15,
    color: "#c57a32",
    marginBottom: 6,
    fontStyle: "italic",
    textAlign: "center",
  },
  timings: {
    fontSize: 15,
    color: "#a05a1f",
    marginBottom: 4,
    textAlign: "center",
  },
  invite: {
    fontSize: 15,
    color: "#c57a32",
    marginBottom: 14,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#c57a32",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 40,
    alignItems: "center",
    marginTop: 8,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },
});