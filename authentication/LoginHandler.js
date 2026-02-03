import {
  exchangeCodeAsync,
  makeRedirectUri,
  useAuthRequest,
} from "expo-auth-session";
import * as Linking from "expo-linking";
import * as React from "react";
import "react-native-gesture-handler";
import "react-native-url-polyfill/auto";
import { WebView } from "react-native-webview";
import validator from "validator";
import { useWixSession } from "./session";
import { wixCient } from "./wixClient";
import { Toast } from "../components/Toast/Toast";

const LoginHandlerContext = React.createContext(null);

export function useLoginHandler() {
  return React.useContext(LoginHandlerContext);
}

export function LoginHandler(props) {
  const { session, setSession, setSessionLoading } = useWixSession();
  const [loginState, setLoginState] = React.useState(null);
  const [toastMsg, setToastMsg] = React.useState("");

  // const redirectUri = makeRedirectUri({
  //   path: "myapp://oauth/wix/callback",
  // });

   const redirectUri = makeRedirectUri({
    native: "myapp://oauth/wix/callback", // this is the correct custom URI
    useProxy: false, // ensures no Expo proxy is used
  });
  
  console.log("Redirect URI", redirectUri); 

  const silentLogin = React.useCallback(
    async (sessionToken) => {

      const data = wixCient.auth.generateOAuthData(
        redirectUri
      );
      console.log("[LoginHandler] OAuth data generated:", data);

      const { authUrl } = await wixCient.auth.getAuthUrl(data, {
        prompt: "none",
        sessionToken,
      });
      console.log("[LoginHandler] Auth URL generated:", authUrl);

      // const result = await fetch(authUrl, {
      //   method: "GET",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      // });
      // console.log("[LoginHandler] Silent login result:", result);

      // if (result.status === 400) {
      //   setSessionLoading(false);
      //   console.log("[LoginHandler] Invalid redirect URI during silent login");
      //   return Promise.reject(
      //     "Invalid redirect URI. Please add an allowed URI to your Oauth App",
      //   );
      // }

      setLoginState({
        url: authUrl,
        data,
      });
    },
    [wixCient.auth, setSessionLoading],
  );

  const login = React.useCallback(
    async (email, password) => {
      setSessionLoading(true);
      if (!validator.isEmail(email)) {
        setSessionLoading(false);
        console.log("[LoginHandler] Invalid email address!");
        return Promise.reject("Invalid email address!");
      }
      try {
        const result = await wixCient.auth.login({
          email,
          password,
        });
        console.log("[LoginHandler] Login result:", result);

        if (!result?.data?.sessionToken) {
          setSessionLoading(false);
          if (result?.loginState === "FAILURE") {
            console.log("[LoginHandler] Login failed: incorrect credentials");
            return Promise.reject("Email address or password is incorrect!");
          }
          console.log("[LoginHandler] Login failed: unknown error");
        }

        await silentLogin(result.data.sessionToken);
        setSessionLoading(false);
      } catch (error) {
        setSessionLoading(false);
        console.log("[LoginHandler] Login error:", error);
        return Promise.reject(error?.message || "An error occurred during login");
      }
    },
    [wixCient.auth, setSessionLoading, setSession, silentLogin],
  );

  React.useEffect(() => {
    const subscription = Linking.addEventListener("url", async (event) => {
      const url = new URL(event.url);
      const wixMemberLoggedIn = url.searchParams.get("wixMemberLoggedIn");
      const requiresSilentLogin =
        wixMemberLoggedIn === "true" && session.refreshToken.role !== "member";
      if (requiresSilentLogin) {
        silentLogin();
      }
    });

    return () => subscription.remove();
  }, [session, silentLogin]);

  return (
    <LoginHandlerContext.Provider value={{ login }}>
      <LoginHandlerInvisibleWebview
        loginState={loginState}
        setLoginState={setLoginState}
        setToastMsg={setToastMsg}
      />
      {toastMsg ? <Toast message={toastMsg} /> : null}
      {props.children}
    </LoginHandlerContext.Provider>
  );
}

function LoginHandlerInvisibleWebview(props) {
  const { setSession, setSessionLoading } = useWixSession(); // Added setSessionLoading

  if (!props.loginState) {
    return null;
  }

  console.log("[WebView] Rendering invisible WebView for:", props.loginState.url);

  return (
    <WebView
      source={{ uri: props.loginState.url }}
      originWhitelist={["*"]}
      // containerStyle={{ display: "none" }}
      onShouldStartLoadWithRequest={(request) => {
        console.log("[WebView] Navigation request intercepted:", request.url);

        // Check if the URL starts with your app's custom scheme and path.
        if (request.url.startsWith("myapp://oauth/wix/callback")) {
          console.log("[WebView] OAuth redirect URL detected:", request.url);

          const url = new URL(request.url);
          // Parse the fragment part of the URL (after the #)
          const fragmentParams = new URLSearchParams(url.hash.substring(1));
          const code = fragmentParams.get("code");
          const state = fragmentParams.get("state");

          if (code && state) {
            setSessionLoading(true); // Start loading state
            console.log("[WebView] Found code and state:", { code, state });

            wixCient.auth
              .getMemberTokens(code, state, props.loginState.data)
              .then((tokens) => {
                console.log("[WebView] Tokens received successfully:", tokens);
                return setSession(tokens);
              })
              .then(() => {
                console.log("[WebView] Session updated, login successful.");
                props.setToastMsg?.("Login successfully!");
              })
              .catch((err) => {
                console.error("[WebView] Error getting member tokens:", err);
                props.setToastMsg?.("Login failed. Please try again.");
              })
              .finally(() => {
                props.setLoginState(null); // Close the WebView
                setSessionLoading(false); // End loading state
              });
          } else {
            console.error("[WebView] Redirect URL is missing code or state in fragment.");
            props.setToastMsg?.("Login failed. Missing authorization data.");
            props.setLoginState(null);
          }
          return false; // Prevent the WebView from navigating to the deep link
        }
        return true; // Allow other URLs to load inside the WebView
      }}
    />
  );
}


export function useLoginByWixManagedPages() {
  const redirectUri = makeRedirectUri({
    path: "exp://192.168.1.5:19000/Home",
  });

  const { setSession, setSessionLoading } = useWixSession();
  const [error, setError] = React.useState(null);

  const [
    { authorizationEndpoint, sessionToken, used: sessionTokenUsed },
    setAuthorizationEndpoint,
  ] = React.useState({
    authorizationEndpoint: null,
    sessionToken: null,
    used: true,
  });

  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId: process.env.EXPO_PUBLIC_WIX_CLIENT_ID,
      redirectUri,
      scopes: ["offline_access"],
      extraParams: {
        sessionToken,
      },
      usePKCE: true,
      prompt: "login",
    },
    {
      authorizationEndpoint,
      tokenEndpoint: "https://www.wixapis.com/oauth2/token",
    },
  );

  React.useEffect(() => {
    if (!sessionTokenUsed && request?.url.startsWith(authorizationEndpoint)) {
      promptAsync().then(() => {
        setAuthorizationEndpoint({
          authorizationEndpoint: null,
          sessionToken: null,
          used: true,
        });
      });
    }
  }, [sessionTokenUsed, authorizationEndpoint, request?.url]);

  React.useEffect(() => {
    let aborted = false;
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
        },
      )
        .then((response) => {
          if (!aborted) {
            setSession({
              accessToken: {
                value: response.accessToken,
                expiresAt: (response.issuedAt + response.expiresIn) * 1000,
              },
              refreshToken: {
                value: response.refreshToken,
                role: "member",
              },
            });
          }
        })
        .catch((error) => {
          setError(error);
        })
        .finally(() => {
          setSessionLoading(false);
        });

      return () => {
        aborted = true;
      };
    }
  }, [response]);

  return {
    error,
    openBrowser: async () => {
      const { authorizationEndpoint, sessionToken } =
        await wixCient.auth.getAuthUrl();
      setAuthorizationEndpoint({
        authorizationEndpoint,
        sessionToken,
        used: false,
      });
    },
  };
}


