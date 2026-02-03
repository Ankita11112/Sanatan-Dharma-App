import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { TabBar } from "./Tabs";
import { tabs } from "../../data/tabs/data";

const Tab = createBottomTabNavigator();

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={() => ({
        headerShown: false,
        tabBarLabelStyle: { fontSize: 11 },
        tabBarStyle: { backgroundColor: "#56d36b" },
        tabBarHideOnKeyboard: true,
      })}
      initialRouteName={tabs[0].name}
      tabBar={(props) => <TabBar {...props} />}
    >
      {tabs.map((tab) => (
        <Tab.Screen
          options={{ tabBarIcon: tab.icon }}
          name={tab.name}
          component={tab.component}
          navigationKey={tab.name}
          key={tab.name}
        />
      ))}
    </Tab.Navigator>
      );
}