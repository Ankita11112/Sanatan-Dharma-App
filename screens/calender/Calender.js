import React, { useState } from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from "react-native";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { Ionicons } from "@expo/vector-icons"; 
import { useQuery } from "@tanstack/react-query";
import { wixCient } from "../../authentication/wixClient";
import { useFocusEffect } from "@react-navigation/native";

// Locale configuration for Indian calendar
LocaleConfig.locales['en-IN'] = {
  monthNames: [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ],
  monthNamesShort: [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ],
  dayNames: [
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
  ],
  dayNamesShort: [
    "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"
  ],
  today: "Today"
};
LocaleConfig.defaultLocale = 'en-IN';


export default function Calender({navigation}) {
  const [selectedDate, setSelectedDate] = useState();
  const { data, isLoading, isError, refetch } = useQuery(["CulturalFestivals"], () =>
    wixCient.items.query("CulturalFestivals").ascending("date").find()
  );

    useFocusEffect(
    React.useCallback(() => {
      refetch();
    }, [])
  );

    const indianFestivals = {
    ...(data?.items?.reduce((acc, item) => {
      acc[item.date] = { marked: true, dotColor: "#c57a32", festival: item.festival1 };
      return acc;
    }, {}) || {}),
  };

  console.log("Festivals Data:", indianFestivals);

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  if (isError) {
    return <Text>Error loading festivals</Text>;
  }

  return (
    <View style={styles.container}>
      {/* Decorative Header */}
      <View style={styles.headerBox}>
               <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation && navigation.goBack()} style={styles.backIcon}>
            <Ionicons name="arrow-back" size={28} color="#c57a32" />
          </TouchableOpacity>
          <View style={styles.headerImageWrapper}>
            <Image
              source={require("../../assets/splash.png")}
              style={styles.headerImage}
              resizeMode="contain"
            />
          </View>
          {/* Right side empty for symmetry */}
          <View style={{ width: 32 }} />
        </View>
        <View style={styles.headerTextBox}>
          <Text style={styles.headerTitle}>Sanatan Dharma Calendar</Text>
          <Text style={styles.headerSubtitle}>Indian Festivals & Auspicious Days</Text>
        </View>
      </View>
      {/* Calendar */}
      <Calendar
        markedDates={Object.keys(indianFestivals).reduce((acc, date) => {
          acc[date] = {
            marked: true,
            dotColor: "#c57a32",
            selected: selectedDate === date,
            selectedColor: selectedDate === date ? "#c57a32" : undefined,
          };
          return acc;
        }, {})}
        onDayPress={day => setSelectedDate(day.dateString)}
        theme={{
          backgroundColor: "#fdfbef",
          calendarBackground: "#fff",
          textSectionTitleColor: "#c57a32",
          selectedDayBackgroundColor: "#c57a32",
          selectedDayTextColor: "#fff",
          todayTextColor: "#c57a32",
          dayTextColor: "#403f2b", 
          textDisabledColor: "#d9e1e8",
          dotColor: "#c57a32",
          arrowColor: "#c57a32",
          monthTextColor: "#c57a32",
          indicatorColor: "#c57a32",
          textDayFontFamily: "Arial",
          textMonthFontFamily: "Arial",
          textDayHeaderFontFamily: "Arial",
          textDayFontWeight: "500",
          textMonthFontWeight: "bold",
          textDayHeaderFontWeight: "500",
        }}
        style={styles.calendar}
      />
      {/* Festival Details */}
      <ScrollView style={styles.festivalList} contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={styles.festivalListTitle}>Upcoming Festivals</Text>
        {Object.entries(indianFestivals).map(([date, info]) => (
          <View
            key={date}
            style={[
              styles.festivalCard,
              selectedDate === date && styles.selectedFestivalCard,
            ]}
          >
            <Text style={styles.festivalDate}>{date}</Text>
            <Text style={styles.festivalName}>{info.festival}</Text>
          </View>
        ))}
      </ScrollView>
      {/* Selected Festival Details */}
      {selectedDate && indianFestivals[selectedDate] && (
        <View style={styles.detailBox}>
          <Text style={styles.detailTitle}>Event Details</Text>
          <Text style={styles.detailText}>{indianFestivals[selectedDate].festival}</Text>
          <Text style={styles.detailDate}>{selectedDate}</Text>
          <Text style={styles.detailDate}>{indianFestivals[selectedDate].festival}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fdfbef" },
headerBox: {
    backgroundColor: "#fff3bfff",
    paddingTop: 32,
    paddingBottom: 18,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    marginBottom: 8,
    elevation: 2,
  },
   headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 2,
    paddingHorizontal: 8,
  },
  backIcon: {
    marginRight: 8,
    padding: 4,
    width: 32,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  headerImageWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  headerImage: {
    width: 70,
    height: 70,
    marginBottom: 0,
  },
  headerTextBox: {
    alignItems: "center",
    marginTop: 6,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#c57a32",
    marginBottom: 2,
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 15,
    color: "#403f2b",
    fontFamily: "Arial",
    marginBottom: 2,
    textAlign: "center",
  },
  calendar: {
    marginHorizontal: 12,
    marginVertical: 8,
    borderRadius: 18,
    elevation: 2,
    backgroundColor: "#fff",
    padding: 8,
  },
  festivalList: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: "#fffbe7",
    borderRadius: 16,
    elevation: 1,
    padding: 8,
    maxHeight: 180,
  },
  festivalListTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#c57a32",
    marginBottom: 8,
    fontFamily: "Fraunces-Bold",
    textAlign: "center",
  },
  festivalCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginBottom: 6,
    elevation: 1,
  },
  selectedFestivalCard: {
    backgroundColor: "#fff3bfff",
    borderColor: "#c57a32",
    borderWidth: 2,
  },
  festivalDate: {
    fontSize: 14,
    color: "#a05a1f",
    fontFamily: "Arial",
  },
  festivalName: {
    fontSize: 15,
    color: "#403f2b",
    fontFamily: "Arial",
    fontWeight: "bold",
  },
  detailBox: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 22,
    elevation: 4,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    alignItems: "center",
  },
  detailTitle: {
    fontSize: 18,
    color: "#c57a32",
    fontWeight: "bold",
    marginBottom: 8,
    fontFamily: "Arial",
  },
  detailText: {
    fontSize: 15,
    color: "#403f2b",
    marginBottom: 14,
    fontFamily: "Arial",
    textAlign: "center",
  },
  detailDate: {
    fontSize: 14,
    color: "#a05a1f",
    fontFamily: "Arial",
  },
});