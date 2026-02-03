import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { Ionicons } from "@expo/vector-icons";

export function SettingScreen({ navigation }) {
  // Dummy user data, replace with real user info if available
  const user = {
    name: "Leslie Alexander",
    email: "yourinformations@email.com",
    avatar: require("../../assets/icon.png"),
  };

  const settings = [
    {
      icon: "account-edit",
      label: "Edit Profile",
      onPress: () => navigation.navigate("Account"),
    },
    {
      icon: "lock-outline",
      label: "Change Password",
      onPress: () => Alert.alert("Change Password", "Feature coming soon!"),
    },
    {
      icon: "bell-outline",
      label: "Notifications",
      onPress: () => Alert.alert("Notifications", "Feature coming soon!"),
    },
    {
      icon: "palette-outline",
      label: "Theme",
      onPress: () => Alert.alert("Theme", "Feature coming soon!"),
    },
    {
      icon: "information-outline",
      label: "About",
      onPress: () => Alert.alert("About", "Sanatan Dharam Temple App v1.0"),
    },
  ];

  const handleLogout = () => {
    // Add your logout logic here
    Alert.alert("Log Out", "You have been logged out.");
    // navigation.replace("Home" );
navigation.navigate("Dashboard", {
  screen: "Profile",
});
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>
      <View style={{ width: "100%" }}>
        <TouchableOpacity
          onPress={() => navigation && navigation.goBack()}
          style={styles.backIcon}
        >
          <Ionicons name="arrow-back" size={28} color="#c57a32" />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileSection}>
          <Image source={user.avatar} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>
        <View style={styles.optionsSection}>
          {settings.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              style={styles.optionRow}
              activeOpacity={0.7}
              onPress={item.onPress}
            >
              <Icon name={item.icon} size={24} color="#c57a32" style={styles.optionIcon} />
              <Text style={styles.optionLabel}>{item.label}</Text>
              <Icon name="chevron-right" size={24} color="#bbb" style={styles.chevron} />
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout" size={22} color="#fff" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FEFBEF",
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#f2e6d8",
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#c57a32",
    fontFamily: "Arial",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#eee",
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#403f2b",
    marginBottom: 2,
    fontFamily: "Arial",
  },
  email: {
    fontSize: 14,
    color: "#aaa",
    marginBottom: 8,
    fontFamily: "Arial",
  },
  optionsSection: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 8,
    marginBottom: 30,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderColor: "#f2e6d8",
  },
  optionIcon: {
    marginRight: 16,
  },
  optionLabel: {
    fontSize: 16,
    color: "#403f2b",
    flex: 1,
    fontFamily: "Arial",
  },
  chevron: {
    marginLeft: 8,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#c57a32",
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignSelf: "center",
    marginTop: 10,
    elevation: 2,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 10,
    fontWeight: "bold",
    fontFamily: "Arial",
  },
});