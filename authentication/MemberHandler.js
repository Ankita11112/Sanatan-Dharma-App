import * as React from "react";
import "react-native-gesture-handler";
import "react-native-url-polyfill/auto";

const MemberHandlerContext = React.createContext(null);

export function useMemberHandler() {
  return React.useContext(MemberHandlerContext);
}

export function MemberHandler(props) {
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [currentMember, setCurrentMember] = React.useState(null);

  // Update fullName and phone from a contact object safely
  const updateContact = React.useCallback((contact = {}) => {
    setFullName(contact?.fullName || "");
    setPhone(contact?.phone || contact?.phones?.[0] || "");
  }, []);

  return (
    <MemberHandlerContext.Provider
      value={{ updateContact, currentMember, setCurrentMember, fullName, phone }}
    >
      {props.children}
    </MemberHandlerContext.Provider>
  );
}