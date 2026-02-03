// import { useLoginByWixManagedPages } from "../../../authentication/LoginHandler";
// import { useWixSession } from "../../../authentication/session";
// import { RegisterForm } from "../../../components/Form/RegisterForm";

// export const RegisterView = () => {
//   const { sessionLoading } = useWixSession();
//   const { openBrowser } = useLoginByWixManagedPages();

//   return (
//     <RegisterForm
//       loading={sessionLoading}
//       disabled={sessionLoading}
//       onWixLogin={() => {
//         openBrowser();
//       }}
//     />
//   );
// };


import { useLoginByWixManagedPages } from "../../../authentication/LoginHandler";
import { useWixSession } from "../../../authentication/session";
import { RegisterForm } from "../../../components/Form/RegisterForm";

export const RegisterView = ({ navigation, onSwitchToLogin }) => {
  const { sessionLoading } = useWixSession();
  const { openBrowser } = useLoginByWixManagedPages();

  return (
    <RegisterForm
      navigation={navigation}
      loading={sessionLoading}
      disabled={sessionLoading}
      onWixLogin={openBrowser}
      // Add a prop to switch to login when "Already have an account? Log In" is pressed
      onSwitchToLogin={onSwitchToLogin}
    />
  );
};

