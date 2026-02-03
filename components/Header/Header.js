import { useNavigation } from "@react-navigation/native";
import * as React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export const Header = ({ title }) => {
  const navigation = useNavigation();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 15,
        backgroundColor: "#F5E6CC",
      }}
    >
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
        <Ionicons name="menu" size={24} color="#C57A32" />
      </TouchableOpacity>
      <Text
        style={{
          color: "#C57A32",
          fontSize: 20,
          marginLeft: 10,
          fontWeight: "bold",
        }}
      >
        {title}
      </Text>
    </View>
  );
};
