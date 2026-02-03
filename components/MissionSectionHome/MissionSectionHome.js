import { Text, View, StyleSheet, Image, Dimensions } from "react-native";
import { IconGrid } from "../Grid/IconGrid";
import TrashBagSvg from "../../Icons/TrashBag";
import ZeroWaste from "../../Icons/ZeroWaste";
import Vegan from "../../Icons/Vegan";
import Recycled from "../../Icons/Recycled";
import FairTrade from "../../Icons/FairTrade";

const screenWidth = Dimensions.get("window").width;

export const MissionSectionHome = () => {
  return (
    <View style={styles.section}>
      <Image
        source={require("../../assets/heroImages/temple-bg.png")}
        style={styles.bgImage}
        resizeMode="cover"
        blurRadius={2}
      />
      <View style={styles.overlay} />
      <View style={styles.content}>
        <Text style={styles.title}>Sanatan Dharma Temple Mission</Text>
        <Text style={styles.shloka}>
          {"“सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः”"}
        </Text>
        <Text style={styles.shlokaTrans}>
          “May all be happy, may all be free from illness.”
        </Text>
        <Text style={styles.desc}>
          Our mission is to preserve and share the eternal values of Sanatan Dharma—compassion, service, and harmony. We strive to create a sacred space for worship, learning, and community upliftment.
        </Text>
        <IconGrid
          data={[
            {
              svg: TrashBagSvg({ width: 60, height: 60 }),
              text: "Seva (Service)",
            },
            {
              svg: ZeroWaste({ width: 60, height: 60 }),
              text: "Cleanliness",
            },
            {
              svg: Vegan({ width: 60, height: 60 }),
              text: "Ahimsa (Non-violence)",
            },
            {
              svg: Recycled({ width: 60, height: 60 }),
              text: "Sustainability",
            },
            {
              svg: FairTrade({ width: 60, height: 60 }),
              text: "Equality",
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    width: "100%",
    minHeight: 420,
    marginVertical: 24,
    borderRadius: 24,
    overflow: "hidden",
    alignSelf: "center",
    backgroundColor: "#f7e6c4",
    elevation: 4,
    position: "relative", 
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
    opacity: 10, // Make it more visible
    alignSelf: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#fffbe7cc",
  },
  content: {
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    color: "#c57a32",
    fontWeight: "bold",
    fontFamily: "Arial",
    marginBottom: 8,
    textAlign: "center",
    letterSpacing: 1,
    textShadowColor: "#fff",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  shloka: {
    fontSize: 20,
    color: "#a05a1f",
    fontFamily: "Arial",
    fontStyle: "italic",
    marginBottom: 2,
    textAlign: "center",
  },
  shlokaTrans: {
    fontSize: 14,
    color: "#a05a1f",
    fontFamily: "Arial",
    marginBottom: 12,
    textAlign: "center",
  },
  desc: {
    fontSize: 16,
    color: "#403f2b",
    fontFamily: "Arial",
    textAlign: "center",
    marginBottom: 18,
    lineHeight: 22,
  },
});