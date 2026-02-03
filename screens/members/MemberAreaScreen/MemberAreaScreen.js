// import { SafeAreaView, ScrollView, View } from "react-native";
// import { MemberHandler } from "../../../authentication/MemberHandler";
// import { useWixSession } from "../../../authentication/session";
// import { SimpleHeader } from "../../../components/Header/SimpleHeader";
// import { styles } from "../../../styles/members/styles";
// import { MemberView } from "./MemberView";
// import { SignInView } from "./SignInView";
// import { GestureHandlerRootView } from "react-native-gesture-handler";

// const MemberArea = () => {
//   const { session } = useWixSession();
//   if (session.refreshToken.role !== "member") {
//     return <SignInView />;
//   } else {
//     return (
//       <MemberHandler>
//         <MemberView />
//       </MemberHandler>
//     );
//   }
// };

// export const MemberAreaScreen = ({ navigation }) => {
//   return (
//     <GestureHandlerRootView style={{ flex: 1 }}>
//       <SafeAreaView style={{ flex: 0, backgroundColor: "#c3c198" }} />
//       <SimpleHeader
//         title={"My Account"}
//         backIcon={true}
//         navigation={navigation}
//         onBackPress={() => navigation.goBack()}
//       />
//       <View
//         keyboardShouldPersistTaps="always"
//         alwaysBounceVertical={false}
//         showsVerticalScrollIndicator={false}
//         style={{ height: "100%", flex: 1, backgroundColor: "#fdfbef" }}
//       >
//         <ScrollView
//           keyboardShouldPersistTaps="always"
//           alwaysBounceVertical={false}
//           showsVerticalScrollIndicator={false}
//           styles={styles.container}
//           contentContainerStyle={styles.content}
//         >
//           <MemberArea />
//         </ScrollView>
//       </View>
//     </GestureHandlerRootView>
//   );
// };


import { SafeAreaView, ScrollView, View } from "react-native";
import { Button, Text} from "react-native-paper";
import { MemberHandler } from "../../../authentication/MemberHandler";
import { useWixSession } from "../../../authentication/session";
import { SimpleHeader } from "../../../components/Header/SimpleHeader";
import { styles } from "../../../styles/members/styles";
import { MemberView } from "./MemberView";
import { SignInView } from "./SignInView";
import { RegisterView } from "./RegisterView"; // <-- import RegisterView
import { GestureHandlerRootView } from "react-native-gesture-handler";
import React, { useState } from "react";

// const MemberArea = ({ navigation }) => {
//   const { session } = useWixSession();
//   const [showRegister, setShowRegister] = useState(false);

//   if (session.refreshToken.role !== "member") {
//     return showRegister ? (
//       <RegisterView navigation={navigation} onSwitchToLogin={() => setShowRegister(false)} />
//     ) : (
//       <SignInView navigation={navigation} onSwitchToRegister={() => setShowRegister(true)} />
//     );
//   } else {
//     return (
//       <MemberHandler>
//         <MemberView />
//       </MemberHandler>
//     );
//   }
// };

export const MemberAreaScreen = ({ navigation }) => {
    const { session } = useWixSession();
  const [showRegister, setShowRegister] = useState(false);

  let content;
  if (session.refreshToken.role !== "member") {
    content = showRegister ? (
      <RegisterView navigation={navigation} onSwitchToLogin={() => setShowRegister(false)} />
    ) : (
      <>
      <SignInView navigation={navigation} onSwitchToRegister={() => setShowRegister(true)} />
        <View style={{ alignItems: "center", marginTop: 20, marginBottom: 24 }}>
          <Text style={{ color: "#403F2B", marginBottom: 12}}>Don't have an account?</Text>
          <Button mode="outlined" onPress={() => setShowRegister(true)}>
            Register Member
          </Button>
        </View>
      </>
    );
  } else {
    content = (
      <MemberHandler>
        <MemberView />
      </MemberHandler>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 0, backgroundColor: "#c3c198" }} />
      <SimpleHeader
        title={"My Account"}
        backIcon={true}
        navigation={navigation}
        onBackPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.navigate("Dashboard"); // or any default screen
          }
        }}
      />
      <View
        keyboardShouldPersistTaps="always"
        alwaysBounceVertical={false}
        showsVerticalScrollIndicator={false}
        style={{ height: "100%", flex: 1, backgroundColor: "#fdfbef" }}
      >
        <ScrollView
          keyboardShouldPersistTaps="always"
          alwaysBounceVertical={false}
          showsVerticalScrollIndicator={false}
          styles={styles.container}
          contentContainerStyle={styles.content}
        >
          {/* <MemberArea navigation={navigation} /> */}
            {content}
        </ScrollView>
      </View>
    </GestureHandlerRootView>
  );
};
