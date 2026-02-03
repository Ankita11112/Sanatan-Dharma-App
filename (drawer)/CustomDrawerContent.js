import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useWixSession } from "../authentication/session";
import jwtDecode from "jwt-decode";

const drawerItems = [
  {
    label: "Home",
    icon: "home-outline",
    color: "#E87C4A",
    nav: "Dashboard",
  },
  {
    label: "Search",
    icon: "magnify",
    color: "#403f2b",
    nav: "Search",
  },
  {
    label: "Sponsors",
    icon: "star-outline",
    color: "#403f2b",
    nav: "Sponsors",
  },
  {
    label: "Events",
    icon: "account-star-outline",
    color: "#403f2b",
    nav: "Events",
  },
  //   {
  //   label: "Sponser Form",
  //   icon: "form-select",
  //   color: "#403f2b",
  //   nav: "SponserForm",
  // },
  {
    label: "Cart",
    icon: "cart-outline",
    color: "#403f2b",
    nav: "Cart",
  },
  // {
  //   label: "Payment",
  //   icon: "credit-card-outline",
  //   color: "#403f2b",
  //   nav: "Payment",
  // },
  {
    label: "Donate",
    icon: "hand-heart-outline",
    color: "#403f2b",
    nav: "Donate",
  },
  {
    label: "Volunteer",
    icon: "account-group-outline",
    color: "#403f2b",
    nav: "Volunteer",
  },
  {
    label: "Annadanam",
    icon: "food-variant",
    color: "#403f2b",
    nav: "Annadanam",
  },
  {
    label: "Setting",
    icon: "cog-outline",
    color: "#403f2b",
    nav: "Setting",
  },
  {
    label: "Support",
    icon: "help-circle-outline",
    color: "#403f2b",
    nav: "Support",
  },
  // {
  //   label: "Reset Password",
  //   icon: "lock-reset",
  //   color: "#403f2b",
  //   nav: "ResetPassword",
  // },
  {
    label: "Calendar",
    icon: "calendar-month-outline", // new screen and icon
    color: "#403f2b",
    nav: "Calendar",
  },
];

export function CustomDrawerContent(props) {
  const { newVisitorSession, session } = useWixSession();

  let member = {};
  if (session?.accessToken?.value) {
    try {
      const decoded = jwtDecode(session.accessToken.value);
      const instanceData = JSON.parse(decoded.data).instance;
      member = {
        name: instanceData?.uid || "Guest",
        email: "From Wix API", // you can later fetch this
      };
    } catch (err) {
      console.log("JWT decode error:", err);
    }
  }

  const name = member.name || "Guest";
  const email = member.email || "Please Register";

  const handleLogout = async () => {
    await newVisitorSession();
    props.navigation.replace("Dashboard");
  };
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View style={styles.profileSection}>
        {/* <Image
          source={member.avatarUrl ? { uri: member.avatarUrl } : require("../assets/icon.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
        <View style={styles.divider} /> */}
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.menuSection}>
          {drawerItems.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              style={styles.drawerRow}
              activeOpacity={0.7}
              onPress={() => props.navigation.navigate(item.nav)}
            >
              <Icon name={item.icon} size={26} color={item.color} style={styles.drawerIcon} />
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.drawerRow, styles.logoutRow]}
            activeOpacity={0.7}
            onPress={handleLogout}
          >
            <Icon name="logout" size={26} color="#403f2b" style={styles.drawerIcon} />
            <Text style={[styles.menuLabel, styles.logoutLabel]}>Log out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 0,
    backgroundColor: "#FFF4DE",
  },
  profileSection: {
    alignItems: "flex-start",
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 16,
    backgroundColor: "#FFF4DE",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#e0e0e0",
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 2,
  },
  email: {
    fontSize: 13,
    color: "#aaa",
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    width: "100%",
    marginVertical: 12,
  },
  menuSection: {
    flex: 1,
    paddingTop: 0,
  },
  drawerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 8,
    marginBottom: 2,
  },
  drawerIcon: {
    marginRight: 20,
    opacity: 0.9,
  },
  menuLabel: {
    fontSize: 16,
    color: "#222",
    fontWeight: "500",
    fontFamily: "Arial",
    letterSpacing: 0.5,
  },
  logoutRow: {
    marginTop: 16,
    backgroundColor: "#E67542",
  },
  logoutLabel: {
    color: "Black",
    fontWeight: "bold",
  },
});