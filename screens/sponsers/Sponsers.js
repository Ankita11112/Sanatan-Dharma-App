import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import { wixCient } from "../../authentication/wixClient";
import temple from "../../assets/splash.png";
import { Ionicons } from "@expo/vector-icons";

const CARD_WIDTH = Dimensions.get("window").width - 40;
const CARD_HEIGHT = 200;

// Convert Wix image URI into usable URL
function wixImageToUrl(wixUri) {
  if (!wixUri) return url;
  // Step 1: remove prefix
  let cleaned = wixUri.replace("wix:image://v1/", "");

  cleaned = cleaned.split("/")[0];

  const fileName = cleaned.split("#")[0];

  const url = `https://static.wixstatic.com/media/${fileName}`;

  return url // { fileName, url };
}

export default function Sponsors({ navigation }) {
  const { data, isLoading, isError } = useQuery(["Sponsors"], () =>
    wixCient.items.query("Sponsors").find()
  );

 const wixUri =
  "wix:image://v1/d8d7c0_5bdfd28d140343b8ac18968c80715366~mv2.png/RITUALLY.png#originWidth=500&originHeight=500";

const url = wixImageToUrl(wixUri);


console.log("Static URL:", url);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerBox}>
        <Image source={temple} style={styles.headerIcon} />
        <View style={styles.headerTextBox}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backIcon}
          >
            <Ionicons name="arrow-back" size={28} color="#c57a32" />
          </TouchableOpacity>
          <Text style={styles.title}>Our Honored Sponsors</Text>
          <Text style={styles.subtitle}>
            We gratefully acknowledge our contributors who support temple
            services and community events.
          </Text>
        </View>
      </View>

      {/* Sponsor Button */}
      {/* <TouchableOpacity
        style={styles.sponsorButton}
        onPress={() => navigation.navigate("SponserForm")}
      >
        <Text style={styles.sponsorButtonText}>I want to Sponsor</Text>
      </TouchableOpacity> */}

      {/* Sponsors List */}
      <ScrollView
        contentContainerStyle={styles.cardsGrid}
        showsVerticalScrollIndicator={false}
      >
        {isLoading && <Text style={styles.loadingText}>Loading...</Text>}
        {isError && <Text style={styles.loadingText}>Error loading sponsors.</Text>}
        {data?.items?.length === 0 && <Text style={styles.loadingText}>No sponsors yet.</Text>}

        {data?.items?.map(
          (sponsor, idx) =>
            sponsor.sponsorApproved && (
              <TouchableOpacity
                key={sponsor._id || idx}
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate("SponserDetail", { sponsor })
                }
                style={styles.sponsorCard}
              >
                <Image
                  source={{
                     uri: wixImageToUrl(sponsor.companyLogo || sponsor.sponsorImage),
                  }}
                  style={styles.sponsorImg}
                  resizeMode="cover"
                />
                <Text style={styles.sponsorName}>{sponsor.name}</Text>
                <Text style={styles.sponsorOrg}>{sponsor.organization}</Text>
                <Text style={styles.sponsorDesc}>{sponsor.description}</Text>
                <Text style={styles.sponsorContact}>📞 {sponsor.phoneNumber}</Text>
                <Text style={styles.sponsorContact}>✉️ {sponsor.email}</Text>
              </TouchableOpacity>
            )
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FEFBEF",
  },
  headerBox: {
    backgroundColor: "#f7e6c4",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingTop: 50,
    paddingBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  headerIcon: {
    width: 64,
    height: 64,
    marginRight: 18,
    borderRadius: 16,
    backgroundColor: "#fffbe7",
    borderWidth: 2,
    borderColor: "#c57a32",
  },
  headerTextBox: {
    flex: 1,
  },
  backIcon: {
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#c57a32",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#403f2b",
    lineHeight: 20,
  },
  sponsorButton: {
    backgroundColor: "#c57a32",
    borderRadius: 20,
    paddingVertical: 14,
    marginHorizontal: 20,
    marginTop: 16,
    alignItems: "center",
    shadowColor: "#c57a32",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  sponsorButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  cardsGrid: {
    padding: 20,
    paddingBottom: 40,
    alignItems: "center",
  },
  sponsorCard: {
    width: CARD_WIDTH,
    minHeight: CARD_HEIGHT,
    borderRadius: 20,
    padding: 16,
    backgroundColor: "#f7e6c4",
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#755a40ff",
    shadowOpacity: 12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  sponsorImg: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#c57a32",
  },
  sponsorName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#c57a32",
    textAlign: "center",
  },
  sponsorOrg: {
    fontSize: 14,
    color: "#a05a1f",
    marginBottom: 8,
    textAlign: "center",
  },
  sponsorDesc: {
    fontSize: 14,
    color: "#403f2b",
    textAlign: "center",
    marginBottom: 8,
  },
  sponsorContact: {
    fontSize: 15,
    color: "#c57a32",
    marginBottom: 2,
  },
  loadingText: {
    fontSize: 16,
    color: "#777",
    marginVertical: 20,
  },
});
