// import { useLoginByWixManagedPages } from "../../../authentication/LoginHandler";
// import { useWixSession } from "../../../authentication/session";
// import { LoginForm } from "../../../components/Form/LoginForm";

// export const SignInView = () => {
//   const { sessionLoading } = useWixSession();
//   const { openBrowser } = useLoginByWixManagedPages();

//   return (
//     <LoginForm
//       loading={sessionLoading}
//       disabled={sessionLoading}
//       onWixLogin={() => {
//         openBrowser();
//       }}
//     />
//   );
// };

import { LoginForm } from "../../../components/Form/LoginForm";
import { useLoginByWixManagedPages } from "../../../authentication/LoginHandler";
import { useWixSession } from "../../../authentication/session";
import React, { useState } from "react";
import { RegisterView } from "./RegisterView";

export const SignInView = ({ navigation }) => {
  const { sessionLoading } = useWixSession();
  const { openBrowser } = useLoginByWixManagedPages();
  const [showRegister, setShowRegister] = useState(false);

  if (showRegister) {
    return <RegisterView onSwitchToLogin={() => setShowRegister(false)} />;
  }

  return (
    <LoginForm
      navigation={navigation}
      loading={sessionLoading}
      disabled={sessionLoading}
      onWixLogin={openBrowser}
      onSwitchToRegister={() => setShowRegister(true)}
    />
  );
};