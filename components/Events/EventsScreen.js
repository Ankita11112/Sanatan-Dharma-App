import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
  Linking,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import { wixCient } from "../../authentication/wixClient";
import { media } from "@wix/sdk";
import { LoadingIndicator } from "../LoadingIndicator/LoadingIndicator";
import { ErrorView } from "../ErrorView/ErrorView";
import { useFocusEffect } from "@react-navigation/native";

const screenWidth = Dimensions.get("window").width;
const imageSize = Math.round(screenWidth * 0.8);

async function getImageUrl(wixImageId) {
  try {
    const { url } = await media.getImageUrl(wixImageId);
    return url;
  } catch (error) {
    console.error("Error getting image URL:", error);
    return null;
  }
}

export const EventsScreen = ({ navigation }) => {
  const [eventImages, setEventImages] = useState({});
  const [expandedDescriptions, setExpandedDescriptions] = useState({});
  const [visibleCount, setVisibleCount] = useState(10); // Initially show 10 events

  const { data, isLoading, isError, error, refetch } = useQuery(["events"], async () => {
    try {
      const result = await wixCient.wixEventsV2
        .queryEvents()
        .eq("status", "UPCOMING")
        .ascending("dateAndTimeSettings.startDate")
        .limit(50) // Fetch up to 50 events
        .find();
      return result;
    } catch (err) {
      console.error("Error fetching events:", err);
      throw err;
    }
  });

      useFocusEffect(
      React.useCallback(() => {
        refetch();
      }, [])
    );

  useEffect(() => {
    if (data?.items) {
      const fetchImages = async () => {
        const images = {};
        const eventsWithImages = data.items.filter((event) => event.mainImage);
        for (const event of eventsWithImages) {
          images[event._id] = await getImageUrl(event.mainImage);
        }
        setEventImages(images);
      };
      fetchImages();
    }
  }, [data]);

  if (isLoading) return <LoadingIndicator />;
  if (isError) return <ErrorView message={error.message} />;

  const events = (data?.items || []).filter((event) => event.mainImage && event.title);
  const visibleEvents = events.slice(0, visibleCount); // Show only visibleCount events

  const handleCardPress = (url) => {
    const link = url || "https://www.sanatansydney.org/events";
    Linking.openURL(link).catch((err) => console.error(err));
  };

  const toggleDescription = (eventId) => {
    setExpandedDescriptions((prev) => ({
      ...prev,
      [eventId]: !prev[eventId],
    }));
  };

  const loadMore = () => setVisibleCount(events.length); // Show all events

  return (
    <View style={{ flex: 1, backgroundColor: "#FEFBEF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1a471" />
      {/* Header with Back */}
      <View style={localStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={localStyles.backButton}>
          <Text style={localStyles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={localStyles.headerTitle}>Upcoming Events</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40, paddingTop: 10 }}>
        {visibleEvents.map((event) => {
          const imageUrl = eventImages[event._id] || `https://via.placeholder.com/${imageSize}`;
          const isExpanded = expandedDescriptions[event._id];
          const description = event.shortDescription || "No description available.";

          return (
            <Pressable
              key={event._id}
              style={localStyles.fullCard}
              onPress={() => handleCardPress(event.eventPageUrl)}
            >
              <Image style={localStyles.fullCardImage} source={{ uri: imageUrl }} resizeMode="cover" />
              <Text style={localStyles.fullCardTitle}>{event.title}</Text>
              <Text style={localStyles.fullCardDate}>
                {new Date(event.dateAndTimeSettings.startDate).toLocaleString("en-AU")}
              </Text>
              <Text style={localStyles.fullCardDescription} numberOfLines={isExpanded ? undefined : 4}>
                {description}
              </Text>
              {description.length > 100 && (
                <TouchableOpacity onPress={() => toggleDescription(event._id)}>
                  <Text style={localStyles.readMore}>{isExpanded ? "Show Less" : "Read More"}</Text>
                </TouchableOpacity>
              )}
            </Pressable>
          );
        })}

        {visibleCount < events.length && (
          <TouchableOpacity style={localStyles.loadMoreButton} onPress={loadMore}>
            <Text style={localStyles.loadMoreText}>Load More</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};

const localStyles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", padding: 16, backgroundColor: "#FFF4DE" },
  backButton: { marginRight: 12 },
  backText: { fontSize: 16, color: "#403f2b" },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#403f2b" },
  fullCard: { backgroundColor: "#fff", borderRadius: 14, padding: 16, marginBottom: 16, elevation: 3, shadowColor: "#fac991ff", shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  fullCardImage: { width: "85%", height: 250, borderRadius: 10, marginBottom: 10, alignSelf: "center" },
  fullCardTitle: { fontSize: 18, fontWeight: "bold", color: "#403f2b", marginBottom: 4 },
  fullCardDate: { fontSize: 14, color: "#666", marginBottom: 6 },
  fullCardDescription: { fontSize: 14, color: "#403f2b", lineHeight: 18 },
  readMore: { color: "#c57a32", fontWeight: "bold", textAlign: "center", marginTop: 4, textDecorationLine: "underline", fontSize: 12 },
  loadMoreButton: { padding: 14, marginHorizontal: 40, marginTop: 10, borderRadius: 8, backgroundColor: "#c57a32", alignItems: "center" },
  loadMoreText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default EventsScreen;
