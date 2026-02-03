import { Linking, Text, TouchableOpacity, View, Image } from "react-native";
import { StyleSheet } from "react-native";

export const Footer = () => {
  return (
    <View style={styles.footer}>
      <Image
        source={require("../../assets/hindu-temple.png")}
        style={styles.templeIcon}
        resizeMode="contain"
      />
      <Text style={styles.templeName}>Sanatan Dharma Temple</Text>
      <Text style={styles.shloka}>“सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः”</Text>
      <Text style={styles.shlokaTrans}>May all be happy, may all be free from illness.</Text>

      <View style={styles.divider} />

      <View style={styles.linksRow}>
        <FooterLink label="Contact" url="mailto:support@sanatandharmatemple.com" />
        <Text style={styles.dot}>|</Text>
        <FooterLink label="Find Us" url="https://maps.google.com/?q=Sanatan+Dharma+Temple" />
        <Text style={styles.dot}>|</Text>
        <FooterLink label="Website" url="https://www.sanatansydney.org" />
      </View>

      <Text style={styles.copyright}>
        © {new Date().getFullYear()} Sanatan Dharma Temple. All Rights Reserved.
      </Text>
    </View>
  );
};

const FooterLink = ({ label, url }) => (
  <TouchableOpacity onPress={() => Linking.openURL(url)}>
    <Text style={styles.link}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  footer: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 24,
    backgroundColor: "#FDF6EC", // soft cream
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderColor: "#e0c78f",
    borderTopWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  templeIcon: {
    width: 54,
    height: 54,
    marginBottom: 8,
  },
  templeName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#8B4513",
    fontFamily: "",
    marginBottom: 4,
    letterSpacing: 1.2,
  },
  shloka: {
    fontSize: 15,
    color: "#7B3F00",
    fontFamily: "",
    fontStyle: "italic",
    textAlign: "center",
    marginTop: 4,
  },
  shlokaTrans: {
    fontSize: 13,
    color: "#A0522D",
    fontFamily: "",
    textAlign: "center",
    marginBottom: 10,
  },
  divider: {
    width: "80%",
    height: 1,
    backgroundColor: "#d3b378",
    marginVertical: 12,
  },
  linksRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  link: {
    fontSize: 14,
    color: "#b15827",
    fontFamily: "Arial",
    textDecorationLine: "underline",
    marginHorizontal: 6,
  },
  dot: {
    color: "#b58b4b",
    fontSize: 16,
    marginHorizontal: 2,
  },
  copyright: {
    fontSize: 12,
    color: "#888",
    fontFamily: "Arial",
    textAlign: "center",
    marginTop: 4,
  },
});
