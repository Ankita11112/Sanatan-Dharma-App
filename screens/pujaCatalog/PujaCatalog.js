import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";

const pujas = [
  {
    name: "Ganesh Puja",
    donation: "$101",
    occasion: "For removing obstacles, before new beginnings",
    available: "Temple / Home",
    icon: require("../../assets/heroImages/ganesh.png"),
  },
  {
    name: "Satyanarayan Katha",
    donation: "$151",
    occasion: "Family well-being, success, & prosperity",
    available: "Temple / Home",
    icon: require("../../assets/heroImages/satyanarayan.png"),
  },
  {
    name: "Maha Mrityunjaya Jaap",
    donation: "$251",
    occasion: "Health, healing, overcoming difficulties",
    available: "Temple",
    icon: require("../../assets/heroImages/mrityunjaya.png"),
  },
  {
    name: "Durga Saptashati Paath",
    donation: "$251",
    occasion: "Protection, victory, and blessings",
    available: "Temple",
    icon: require("../../assets/heroImages/durga.png"),
  },
];

export function PujaCatalog({ onBook }) {
  return (
    <View style={styles.catalogBox}>
      <Text style={styles.catalogTitle}>🕉️ Puja Booking Catalog</Text>
      <Text style={styles.catalogSubtitle}>
        Book sacred pujas with experienced Pandits, performed as per Vedic rituals.
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 10 }}
      >
        {pujas.map((puja) => (
          <View style={styles.card} key={puja.name}>
            <Image source={puja.icon} style={styles.icon} />
            <Text style={styles.pujaName}>{puja.name}</Text>
            <Text style={styles.donation}>{puja.donation}</Text>
            <Text style={styles.occasion}>{puja.occasion}</Text>
            <Text style={styles.available}>Available: {puja.available}</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => onBook && onBook(puja)}
              activeOpacity={0.85}
            >
              <Text style={styles.buttonText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  catalogBox: {
    backgroundColor: "#fffbe7",
    borderRadius: 22,
    padding: 18,
    margin: 16,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  catalogTitle: {
    fontSize: 26,
    color: "#c57a32",
    fontWeight: "bold",
    marginBottom: 2,
    textAlign: "center",
    letterSpacing: 1,
  },
  catalogSubtitle: {
    fontSize: 15,
    color: "#403f2b",
    marginBottom: 14,
    textAlign: "center",
  },
  card: {
    width: 220,
    backgroundColor: "#fff",
    borderRadius: 18,
    marginRight: 18,
    padding: 18,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  icon: {
    width: 54,
    height: 54,
    marginBottom: 10,
  },
  pujaName: {
    fontSize: 20,
    color: "#c57a32",
    fontWeight: "bold",
    marginBottom: 2,
    textAlign: "center",
    fontFamily: "Arial",
  },
  donation: {
    fontSize: 17,
    color: "#a05a1f",
    fontWeight: "bold",
    marginBottom: 6,
    textAlign: "center",
  },
  occasion: {
    fontSize: 14,
    color: "#403f2b",
    marginBottom: 6,
    textAlign: "center",
  },
  available: {
    fontSize: 13,
    color: "#c57a32",
    marginBottom: 10,
    textAlign: "center",
    fontStyle: "italic",
  },
  button: {
    backgroundColor: "#c57a32",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 32,
    alignItems: "center",
    marginTop: 4,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.10,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
    letterSpacing: 1,
  },
});