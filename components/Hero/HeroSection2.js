import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import Routes from "../../routes/routes";
import { wixCient } from "../../authentication/wixClient";
import { sponsorCards } from "../../data/sponsorCards";
// import SponsorDetail from "../screens/sponsers/SponserDetail";

const screenWidth = Dimensions.get("window").width;

const menuItems = [
  { icon: require("../../assets/heroImages/puja-boohan.png"), label: "Pooja Booking", collection: "Pooja Booking" },
  { icon: require("../../assets/heroImages/puja-calendar.png"), label: "Pooja Calendar", screen: Routes.Calendar },
  { icon: require("../../assets/heroImages/aarti-sponser.png"), label: "Aarti Sponser", collection: "Aarti Sponser" },
  { icon: require("../../assets/heroImages/langar-seva.png"), label: "Langar seva", collection: "Langar seva" },
  { icon: require("../../assets/heroImages/member-area.png"), label: "Member Area", screen: Routes.Profile },
  { icon: require("../../assets/heroImages/flower-sponser.png"), label: "Flower Offer", collection: "Flower Offer" },
];

export const HeroSection2 = ({ navigation}) => {

    const { data: currentMember, isLoading: memberLoading } = useQuery(
    ["currentMember"],
    () => wixCient.members.getCurrentMember(),
    {
      enabled: true, // Only run if user is logged in
    }
  );
  console.log("Current Member Data:", currentMember);

  const collectionsResponse = useQuery(["collections"], () =>
    wixCient.collections.queryCollections().find(),
  );

  if (collectionsResponse.isLoading) return null;
  if (collectionsResponse.isError) return null;

  const collections = collectionsResponse.data.items;

  // const sponsorsCards = dataFromApi || [];

    const getWelcomeText = () => {
    if (currentMember?.member) {
      // Use the member's name - adjust property name based on your Wix member schema
      const firstName = currentMember.member.contact?.firstName || 
                        currentMember.member.profile?.firstName || 
                        currentMember.member.name?.first || 
                        "Member";
      return `Welcome ${firstName}`;
    }
    return "Welcome Guest";
  };

  const handleMenuPress = (item) => {
    if (item.collection) {
      const collection = collections.find(
        (col) => col.name.toLowerCase() === item.collection.toLowerCase()
      );
      if (collection) {
        navigation.navigate(Routes.Store, {
          screen: Routes.Products,
          params: { items: collection },
        });
      } else {
        alert(`No collection found for "${item.collection}".`);
      }
    } else if (item.screen) {
      navigation.navigate(item.screen);
    } else {
      alert("No navigation target defined for this card.");
    }
  };

  const DebugInfo = () => {
  const { data: auth } = useQuery(['auth'], () => wixCient.auth.getCurrentUser());
  const { data: member, error } = useQuery(['member'], () => wixCient.members.getCurrentMember());

  return (
    <View style={{ padding: 10, backgroundColor: '#f0f0f0', marginBottom: 10 }}>
      <Text>Auth: {JSON.stringify(auth)}</Text>
      <Text>Member: {JSON.stringify(member)}</Text>
      <Text>Error: {error?.message}</Text>
    </View>
  );
};

  return (
    <View style={{ flex: 1, backgroundColor: "#FEFBEF" }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.welcome}>{getWelcomeText()}</Text>
        <DebugInfo />
        {/* Menu Grid */}
        <View style={styles.menuGrid}>
          {menuItems.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuCard}
              onPress={() => handleMenuPress(item)}
              activeOpacity={0.7}
            >
              <Image source={item.icon} style={styles.menuIcon} />
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const CARD_SIZE = (screenWidth - 64) / 3;
const CARD_WIDTH = 150;
const CARD_HEIGHT = 180;

const styles = StyleSheet.create({
  welcome: {
    fontSize: 22,
    color: "#403f2b",
    fontFamily: "Arial",
    marginBottom: 16,
    marginTop: 20,
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  menuCard: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D07A3A",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    elevation: 6,
    shadowColor: "#D07A3A",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  menuIcon: {
    width: 40,
    height: 40,
    marginBottom: 8,
  },
  menuLabel: {
    fontSize: 14,
    color: "#c57a32",
    fontFamily: "Arial",
    textAlign: "center",
  },
  sponsorTitle: {
    fontSize: 18,
    color: "#403f2b",
    fontFamily: "Arial",
    marginBottom: 12,
    marginTop: 8,
  },
  sponsorCardsRow: {
    flexDirection: "row",
    marginBottom: 24,
  },
  sponsorMiniCard: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginRight: 16,
    alignItems: "center",
    padding: 12,
    elevation: 3,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.10,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  sponsorMiniImg: {
    width: "100%",
    height: 80,
    borderRadius: 12,
    marginBottom: 10,
  },
  sponsorMiniTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#c57a32",
    marginBottom: 4,
    textAlign: "center",
  },
  sponsorMiniButton: {
    backgroundColor: "#D07A3A",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
    alignSelf: "center",
    marginTop: "auto",
  },
  sponsorMiniButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },
  seeAllSponsorsButton: {
    backgroundColor: "#D07A3A",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 36,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.10,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  seeAllSponsorsButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 1,
  },
});