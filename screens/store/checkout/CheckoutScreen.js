import * as React from "react";
import { useEffect, useRef } from "react";
import { Platform, Text, View, Linking } from "react-native";
import { Button } from "react-native-paper";
import { SimpleContainer } from "../../../components/Container/SimpleContainer";
import Routes from "../../../routes/routes";

export function CheckoutScreen({ navigation, route }) {
  const { redirectSession, cameFrom } = route?.params || {};
  const webviewRef = useRef(null);

  const goBack = () => {
    if (webviewRef.current) {
      webviewRef.current.stopLoading();
    }
    if (cameFrom && cameFrom !== "CartView") {
      navigation.replace(cameFrom);
    } else {
      navigation.goBack();
    }
  };

  // If no redirectSession, send user to Cart
  useEffect(() => {
    if (!redirectSession) {
      navigation.navigate("Cart", { screen: "Store" });
    }
  }, [redirectSession, navigation]);

  // Open checkout in browser for both Android & iOS
  useEffect(() => {
    if ((Platform.OS === "android" || Platform.OS === "ios") && redirectSession?.fullUrl) {
      Linking.openURL(redirectSession.fullUrl);
    }
  }, [redirectSession]);

  if (!redirectSession) {
    return (
      <SimpleContainer
        title={"Checkout"}
        navigation={navigation}
        onBackPress={() => navigation.navigate("Cart", { screen: "Store" })}
        backIcon={true}
        styles={{ backgroundColor: "white" }}
      >
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24 }}>
          <Text style={{ fontSize: 18, color: "#403f2b", textAlign: "center", marginBottom: 24 }}>
            Please start your checkout from the cart page.
          </Text>
          <Button
            mode="contained"
            onPress={() => navigation.navigate("Cart", { screen: "Store" })}
          >
            Go to Cart
          </Button>
        </View>
      </SimpleContainer>
    );
  }

  // Show same message for Android & iOS after opening browser
  if (Platform.OS === "android" || Platform.OS === "ios") {
    return (
      // ...existing code...
      <SimpleContainer
        title={"Checkout"}
        navigation={navigation}
        onBackPress={goBack}
        backIcon={true}
        styles={{ backgroundColor: "white" }}
      >
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24 }}>
          <Text style={{ fontSize: 18, color: "#403f2b", textAlign: "center", marginBottom: 24 }}>
            Checkout is opened in your browser. Please complete your payment there and return to the app.
            {"\n\n"}
            When you are done, you can view your cart or continue shopping.
          </Text>
          <Button
            mode="contained"
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: "Cart", params: { screen: "Store" } }],
              })
            }
            style={{ marginBottom: 12 }}
          >
            Back to Cart
          </Button>

          <Button
            mode="outlined"
            onPress={() => navigation.navigate("Dashboard", { screen: "Store" })}
          >
            Continue Shopping
          </Button>
        </View>
      </SimpleContainer>
      // ...existing code...
    );
  }

  return null;
}