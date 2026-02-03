import { StatusBar, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: "column",
    height: "100%",
    width: "100%",
    backgroundColor: "transparent",
  },
  scrollView: {
    flexGrow: 1,
    flex: 1,
  },
  spacer: {
    marginTop: 100 + StatusBar.currentHeight,
  },
});
