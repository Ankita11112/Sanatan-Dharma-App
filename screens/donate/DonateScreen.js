
import { useNavigation } from '@react-navigation/native';
import { useQuery } from "@tanstack/react-query";
import { wixCient } from "../../authentication/wixClient";
import Routes from "../../routes/routes";
import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function DonateScreen({ navigation }) {
  const collectionsResponse = useQuery(["collections"], () =>
    wixCient.collections.queryCollections().find()
  );

  const handleNavigateToDonations = () => {
    if (!collectionsResponse.data) return;
    const collections = collectionsResponse.data.items;
    const donationCollection = collections.find(
      (col) => col.name.toLowerCase() === "donate"
    );
    if (donationCollection) {
      // First, navigate to the Store screen
      navigation.navigate("Dashboard", {
        screen: "Store", // Tab name inside MainTabs
        params: {
          screen: Routes.Products,
          params: { items: donationCollection }
        }
      });

    } else {
      alert("Donation collection not found.");
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation && navigation.goBack()} style={styles.backIcon}>
        <Ionicons name="arrow-back" size={28} color="#c57a32" />
      </TouchableOpacity>
      <Image
        source={require("../../assets/heroImages/temple-bg.png")}
        style={styles.banner}
      />
      <TouchableOpacity onPress={() => navigation && navigation.goBack()} style={styles.backIcon}>
        <Ionicons name="arrow-back" size={28} color="#c57a32" />
      </TouchableOpacity>
      <Text style={styles.title}>Support Our Temple</Text>
      <Text style={styles.shloka}>
        देयं दातुं स्वशक्तितः कर्तव्यं देशकालानुसारतः। पात्रे विशेषतः पुण्यं फलदायकं भवेत्॥
      </Text>
      <Text style={styles.shlokaTrans}>
        One should donate according to one's capacity, place, and time. A
        donation to a worthy person is especially virtuous and fruitful.
      </Text>
      <Text style={styles.desc}>
        Your generous donations help us maintain and improve our temple,
        allowing us to continue serving the community and preserving our
        cultural heritage.
      </Text>
      <View style={styles.donateBox}>
        <Text style={styles.donateLabel}>Donate Online</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={handleNavigateToDonations}
        >
          <Text style={styles.buttonText}>Donate Now</Text>
        </TouchableOpacity>
        {/* <Text style={styles.orText}>OR</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Scan QR Code</Text>
        </TouchableOpacity> */}
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Why Donate?</Text>
        <Text style={styles.infoText}>
          Your donations support various temple activities, including daily
          rituals, festivals, community events, and maintenance of the temple
          premises.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FEFBEF",
    alignItems: "center",
    padding: 0,
    paddingBottom: 40,
  },
  banner: {
    width: "100%",
    height: 180,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 10,
  },
    backIcon: {
    marginRight: 8,
    padding: 4,
    width: 32,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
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
  donateBox: {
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
  donateLabel: {
    fontSize: 16,
    color: "#c57a32",
    fontFamily: "Arial",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  orText: {
    fontSize: 13,
    color: "#403f2b",
    fontFamily: "Arial",
    marginVertical: 6,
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