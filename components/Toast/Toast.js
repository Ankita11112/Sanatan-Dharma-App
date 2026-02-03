import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";
import { IconButton } from "react-native-paper";

export const Toast = ({ message, duration = 2500 }) => {
  const [visible, setVisible] = useState(true);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(30)).current;

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 60,
        duration: 400,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => setVisible(false));
  };

  useEffect(() => {
    // Auto-dismiss after duration
    const timer = setTimeout(handleClose, duration);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Slide in animation
    Animated.timing(translateY, {
      toValue: 0,
      duration: 350,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, []);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY }],
        },
      ]}
      pointerEvents={visible ? "auto" : "none"}
    >
      <View style={styles.toastBox}>
        <Text style={styles.toastText}>{message}</Text>
        <IconButton
          icon="close"
          size={20}
          style={styles.closeButton}
          onPress={handleClose}
        />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: "10%",
    left: 0,
    right: 0,
    zIndex: 9999,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  toastBox: {
    backgroundColor: "#ebb94dff",
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 32,
    minWidth: 300,
    alignItems: "center",
    flexDirection: "row",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  toastText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    paddingHorizontal: 10,
    flex: 1,
  },
  closeButton: {
    padding: 8,
    borderRadius: 5,
    marginLeft: 10,
    position: "relative",
    right: 0,
  },
});