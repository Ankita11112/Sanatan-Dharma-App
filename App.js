import { LogBox } from "react-native";
LogBox.ignoreLogs([
  "Warning: bound renderChildren: Support for defaultProps will be removed from function components",
]);
import "./polyfills";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import * as Linking from "expo-linking";
import * as React from "react";
import "react-native-gesture-handler";
import { Provider as PaperProvider, DefaultTheme } from 'react-native-paper';
import "react-native-url-polyfill/auto";
import { LoginHandler } from "./authentication/LoginHandler";
import { RegisterHandler } from "./authentication/RegisterHandler";
import { WixSessionProvider } from "./authentication/session";
import { LoadingIndicator } from "./components/LoadingIndicator/LoadingIndicator";
import { TabBar } from "./components/Tabs/Tabs";
import { tabs } from "./data/tabs/data";
import { configureReanimatedLogger, ReanimatedLogLevel } from "react-native-reanimated";
import { AppDrawer } from "./(drawer)/AppDrawer";
import { PasswordResetHandler } from "./authentication/PasswordResetHandler";



configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false, // or false to disable strict mode warnings
});
// const Tab = createBottomTabNavigator();
const queryClient = new QueryClient();

function App() {
  const [fontsLoaded] = useFonts({
    "Fraunces-Regular": require("./assets/fonts/static/Fraunces_144pt-Regular.ttf"),
    "Fraunces-Bold": require("./assets/fonts/static/Fraunces_144pt-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return <LoadingIndicator />;
  }

  const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#fff",
    text: "#222", // set your preferred text color
  },
};

  const clientId = process.env.EXPO_PUBLIC_WIX_CLIENT_ID || "";

  return (
    <PaperProvider theme={theme}>
      <QueryClientProvider client={queryClient}>
        <WixSessionProvider clientId={clientId}>
          <PasswordResetHandler>
          <RegisterHandler>
          <LoginHandler>
            <NavigationContainer
              linking={{
                prefixes: [Linking.createURL("/")],
                config: {
                  screens: {
                    Store: {
                      path: "store",
                      screens: {
                        CheckoutThankYou: "checkout/thank-you",
                        Cart: "cart",
                        Products: "products",
                        Product: "products/product",
                        Collections: "collections",
                      },
                    },
                  },
                },
              }}
            >
               <AppDrawer />
            </NavigationContainer>
          </LoginHandler>
          </RegisterHandler> 
          </PasswordResetHandler>
        </WixSessionProvider>
      </QueryClientProvider>
    </PaperProvider>
  );
}

export default App;

