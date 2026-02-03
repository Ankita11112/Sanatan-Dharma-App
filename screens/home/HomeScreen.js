import {
  Animated,
  Platform,
  SafeAreaView,
  StatusBar,
  View,
  Image,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { styles } from "../../styles/home/styles";
import { ShopCollectionsHome } from "../../components/ShopCollectionsHome/ShopCollectionsHome";
import { MissionSectionHome } from "../../components/MissionSectionHome/MissionSectionHome";
import { FollowUsHome } from "../../components/FollowUsHome/FollowUsHome";
import { Footer } from "../../components/Footer/Footer";
import { useEffect, useRef } from "react";
import {
  GestureHandlerRootView,
  ScrollView,
} from "react-native-gesture-handler";
import React from "react";
import { Header2 } from "../../components/Header/Header2";
import { UpcomingEvents } from "../../components/Events/UpcomingEvents";
import { HeroSection2 } from "../../components/Hero/HeroSection2";
import HeaderVideoSection from "../../components/Hero/HeaderVideoSection";
import { AartiSevaCard } from "../aartiCard/AartiSevaCard";
import { PujaCatalog } from "../pujaCatalog/PujaCatalog";

export const HomeScreen = ({ navigation }) => {
  const searchRef = useRef(null);
   const scrollViewRef = useRef();
  const aartiRef = useRef();
  const pujaRef = useRef();
  const scrollY = new Animated.Value(0);
  const diffClamp = Animated.diffClamp(scrollY, 0, 200);
    const [animationState, setAnimationState] = React.useState({
    animation: new Animated.Value(0),
    visible: true,
  });

  const scrollOffsetY = useRef(animationState.animation).current;

  useEffect(() => {
    navigation.addListener("focus", () => {
      Platform.OS === "android" &&
        StatusBar.setBackgroundColor("#f1a471", false);
      StatusBar.setBarStyle("dark-content", false);
    });
  }, [navigation]);

  const scrollToSection = (section) => {
    let ref = null;
    if (section === "aarti") ref = aartiRef;
    if (section === "puja") ref = pujaRef;
    if (ref && ref.current && scrollViewRef.current) {
      ref.current.measureLayout(
        scrollViewRef.current.getScrollableNode
          ? scrollViewRef.current.getScrollableNode()
          : scrollViewRef.current.getInnerViewNode(),
        (x, y) => {
          scrollViewRef.current.scrollTo({ y: y - 20, animated: true });
        }
      );
    }
  };


  return (
    <GestureHandlerRootView style={{ flex: 1 }}>

      <Header2 navigation={navigation} title="Sanatan Dharam Temple" />

      {/* Floating Buttons */}
      <View
        style={{
          position: "absolute",
          bottom: 40,
          right: 8,
          zIndex: 1000,
          backgroundColor: "transparent",
          alignItems: "center",
        }}
        pointerEvents="box-none"
      >
        <View>
          
          <TouchableOpacity
            style={localStyles.actionButton}
            onPress={() => navigation.navigate("Donate")}
          >
            <Text style={localStyles.actionButtonText}>Donate now</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={localStyles.actionButton}
            onPress={() => navigation.navigate("Volunteer")}
          >
            <Text style={localStyles.actionButtonText}>Be a volunteer</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={localStyles.actionButton}
            onPress={() => navigation.navigate("Annadanam")}
          >
            <Text style={localStyles.actionButtonText}>Annadanam</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        alwaysBounceVertical={false}
        bounces={false}
        showsVerticalScrollIndicator={false}
        onScroll={(e) => {
          scrollY.setValue(e.nativeEvent.contentOffset.y);
        }}
        scrollEventThrottle={16}
        contentContainerStyle={{ flexGrow: 1, backgroundColor: "#FEFBEF" }}
      >
        <HeroSection2 navigation={navigation} />
        
        <UpcomingEvents />
        <HeaderVideoSection navigation={navigation} />
        <ShopCollectionsHome navigation={navigation} />
             <View ref={aartiRef} collapsable={false} style={{ minHeight: 1 }}>
          <AartiSevaCard onSponsor={() => navigation.navigate("Donate", { seva: "Aarti" })} />
        </View>
        <MissionSectionHome />
        <FollowUsHome />
        <Footer />
      </ScrollView>
    </GestureHandlerRootView>

  );
};

const localStyles = StyleSheet.create({
  // ...other styles...
  actionButton: {
    backgroundColor: "#D07A3A",
    borderRadius: 4,
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginBottom: 8,
    minWidth: 160,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Arial",
  },
});
