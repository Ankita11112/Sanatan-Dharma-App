import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { MainTabs } from "../components/Tabs/MainTabs";
import { MemberAreaScreen } from "../screens/members/MemberAreaScreen/MemberAreaScreen";
import { CustomDrawerContent } from "./CustomDrawerContent";
import { CartScreen } from "../screens/store/cart/CartScreen";
import { CheckoutScreen } from "../screens/store/checkout/CheckoutScreen";
import { SearchScreen } from "../screens/store/search/SearchScreen";    
import { SettingScreen } from "../screens/settings/SettingScreen";
import { SupportScreen } from "../screens/support/SupportScreen";
import { DonateScreen } from "../screens/donate/DonateScreen";
import { VolunteerScreen } from "../screens/volunteer/VolunteerScreen";
import { AnnadanamScreen } from "../screens/annadanam/AnnadanamScreen";
import { AuthGuard } from "../authentication/AuthGuard";
import { ResetPasswordView } from "../screens/members/MemberAreaScreen/ResetPasswordView";
import Sponsers from "../screens/sponsers/Sponsers";
import SponserDetail from "../screens/sponsers/SponserDetail";
import Calendar from "../screens/calender/Calender";
import EventsScreen from "../components/Events/EventsScreen";
// import SponserForm from "../screens/sponsers/SponserForm";


const Drawer = createDrawerNavigator();

export function AppDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: "front",
        drawerStyle: { width: 280 },
      }}
    >
      {/* Home/Dashboard is public */}
      <Drawer.Screen name="Dashboard" component={MainTabs} />
      <Drawer.Screen name="Account" component={MemberAreaScreen} />
      {/* All other screens are protected */}
      <Drawer.Screen name="Search" component={SearchScreen} />
      <Drawer.Screen name="Sponsors" component={Sponsers} />
      <Drawer.Screen name="SponserDetail" component={SponserDetail} />
      <Drawer.Screen name="Events" component={EventsScreen} />
      {/* <Drawer.Screen name="SponserForm" component={SponserForm} /> */}
      <Drawer.Screen name="Cart" children={() => <AuthGuard><CartScreen /></AuthGuard>} />
      <Drawer.Screen name="Payment" children={() => <AuthGuard><CheckoutScreen /></AuthGuard>} />
      <Drawer.Screen name="Donate" component={DonateScreen} />
      <Drawer.Screen name="Volunteer" component={VolunteerScreen} />
      <Drawer.Screen name="Annadanam" component={AnnadanamScreen} />
      <Drawer.Screen name="Setting" component={SettingScreen} />
      <Drawer.Screen name="Support" component={SupportScreen} />
      <Drawer.Screen name="ResetPassword" component={ResetPasswordView} />
      <Drawer.Screen name="Calendar" component={Calendar} />

    </Drawer.Navigator>
  );
}