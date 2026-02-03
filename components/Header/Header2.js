import { Platform, StatusBar, StyleSheet, Text, View, TouchableOpacity, Image} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";
import Retuallylogo from "../../assets/splash.png";
import { useNavigation } from "@react-navigation/native";

export const Header2 = ({
  title,
}) => {
  const navigation = useNavigation();
  useEffect(() => {
    navigation.addListener("focus", () => {
      Platform.OS === "android" &&
        StatusBar.setBackgroundColor("#f3a282ff", false);
      StatusBar.setBarStyle("dark-content", false);
    });
  }, [navigation]);
  return (
    <>
      <View style={styles.headerWrapper}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.drawerIcon}>
            <Ionicons name="menu" size={28} color="#403f2b" />
          </TouchableOpacity>
          <View style={styles.spacer} />
          <Image
            source={Retuallylogo}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <View style={styles.titleContainer}>
          <Text style={styles.headerTitle}>{title}</Text>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  headerWrapper: {
    backgroundColor: "#ffeabfff",
    background:"transparent",
    paddingTop: StatusBar.currentHeight,
    zIndex: 10,
  },
  titleContainer: {
    width: "100%",
    paddingVertical: 15,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 16,
    height: 58,
    elevation: 10,
  },
  drawerIcon: {
    width: 80,
    alignItems: "flex-start",
  },
  spacer: {
    flex: 1,
  },
  logo: {
    width: 100,
    height: 75,
  },
  headerTitle: {
    color: "#7a2e13",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "Arial",
    marginTop: 1,
    marginBottom: 10,
  },
});