import * as React from "react";
import { wixClient } from "./wixClient"; // Assuming wixClient is properly initialized with OAuthStrategy

const PasswordResetHandlerContext = React.createContext(null);

export function usePasswordResetHandler() {
  return React.useContext(PasswordResetHandlerContext);
}

export function PasswordResetHandler({ children }) {
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState("");

  const resetPassword = async (email, redirectUri) => { // Added redirectUri parameter
    setLoading(true);
    setMessage("");
    try {
      await wixClient.auth.sendPasswordResetEmail(email, redirectUri); // Corrected method name and added redirectUri
      setMessage("If your email is registered, you'll receive reset instructions.");
    } catch (e) {
      setMessage("Failed to send reset link. Please try again.");
      setMessage(
        e?.message ||
        e?.error ||
        (typeof e === "string" ? e : JSON.stringify(e)) ||
        "Failed to send reset link. Please try again."
      );
    }
    setLoading(false);
  };

  return (
    <PasswordResetHandlerContext.Provider value={{ resetPassword, loading, message, setMessage }}>
      {children}
    </PasswordResetHandlerContext.Provider>
  );
}
