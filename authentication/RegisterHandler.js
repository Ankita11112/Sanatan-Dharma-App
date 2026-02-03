import {
  exchangeCodeAsync,
  makeRedirectUri,
  useAuthRequest,
} from "expo-auth-session";
import * as Linking from "expo-linking";
import * as React from "react";
import "react-native-gesture-handler";
import "react-native-url-polyfill/auto";
import validator from "validator";
import { useWixSession } from "./session";
import { wixCient } from "./wixClient";
import { Toast } from "../components/Toast/Toast";

const RegisterHandlerContext = React.createContext(null);

export function useRegisterHandler() {
  return React.useContext(RegisterHandlerContext);
}

export function RegisterHandler(props) {
  const { setSession, setSessionLoading, session } = useWixSession();
  const [registerState, setRegisterState] = React.useState(null);
  const [toastMsg, setToastMsg] = React.useState("");

  // const redirectUri = makeRedirectUri({
  //   path: "myapp://oauth/wix/callback",
  // });

  const redirectUri = makeRedirectUri({
  native: "myapp://oauth/wix/callback", // this is the correct custom URI
  useProxy: false, // ensures no Expo proxy is used
});

  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId: process.env.EXPO_PUBLIC_WIX_CLIENT_ID,
      redirectUri,
      scopes: ["offline_access"],
      usePKCE: true,
      prompt: "login",
    },
    {
      authorizationEndpoint: "https://www.wixapis.com/oauth2/authorize",
      tokenEndpoint: "https://www.wixapis.com/oauth2/token",
    }
  );

  // Registration logic
  const register = React.useCallback(
    async (email, password, profile = undefined) => {
      setSessionLoading(true);
      if (!validator.isEmail(email)) {
        setSessionLoading(false);
        return Promise.reject("Invalid email address!");
      }
      try {
        const result = await wixCient.auth.register({
          email,
          password,
          fullName: profile?.fullName || "",
          phone: profile?.phone || "",
        });
        if (!result?.data?.sessionToken) {
          setSessionLoading(false);
          if (result?.registerState === "FAILURE") {
            return Promise.reject("Registration failed!");
          }
          return Promise.reject("An error occurred!");
        }
        // Start OAuth flow using expo-auth-session
        await promptAsync();
        setSessionLoading(false);
      } catch (error) {
        setSessionLoading(false);
        return Promise.reject(error?.message || "An error occurred during registration");
      }
    },
    [wixCient.auth, setSessionLoading, promptAsync]
  );

  // Handle OAuth response
  React.useEffect(() => {
    if (response?.type === "success") {
      const { code } = response.params;
      exchangeCodeAsync(
        {
          code,
          clientId: process.env.EXPO_PUBLIC_WIX_CLIENT_ID,
          redirectUri,
          extraParams: {
            code_verifier: request?.codeVerifier,
          },
        },
        {
          tokenEndpoint: "https://www.wixapis.com/oauth2/token",
        }
      ).then((tokenResponse) => {
        setSession({
          accessToken: {
            value: tokenResponse.accessToken,
            expiresAt: (tokenResponse.issuedAt + tokenResponse.expiresIn) * 1000,
          },
          refreshToken: {
            value: tokenResponse.refreshToken,
            role: "member",
          },
        });
        setToastMsg("Registration successfully!");
      });
    }
  }, [response, request, setSession, redirectUri]);

  return (
    <RegisterHandlerContext.Provider value={{ register }}>
            {toastMsg ? <Toast message={toastMsg} /> : null}
      {props.children}
    </RegisterHandlerContext.Provider>
  );
}