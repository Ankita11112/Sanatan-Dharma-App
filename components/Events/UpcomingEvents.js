import { useQuery } from "@tanstack/react-query";
import React, { useRef, useState, useEffect } from "react";
import {
  Dimensions,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  ScrollView,
  Linking
} from "react-native";
import { IconButton } from "react-native-paper";
import Carousel from "react-native-reanimated-carousel";
import { wixCient } from "../../authentication/wixClient";
import { media } from "@wix/sdk";
import { styles as baseStyles } from "../../styles/home/shop-collection/shop-collection";
import { ErrorView } from "../ErrorView/ErrorView";
import { LoadingIndicator } from "../LoadingIndicator/LoadingIndicator";
import { useFocusEffect } from "@react-navigation/native";

const screenWidth = Dimensions.get("window").width;
const carouselWidth = Math.round(screenWidth * 0.85);
const imageSize = Math.round(carouselWidth * 0.7);

async function getImageUrl(wixImageId) {
  try {
    const { url } = await media.getImageUrl(wixImageId);
    return url;
  } catch (error) {
    console.error("Error getting image URL:", error);
    return null;
  }
}

export const UpcomingEvents = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [eventImages, setEventImages] = useState({});
  const [expandedDescriptions, setExpandedDescriptions] = useState({});

  // Fetch events from Wix Events database with proper filtering and sorting
  const { data, isLoading, isError, error, refetch } = useQuery(["events"], async () => {
    try {
      const result = await wixCient.wixEventsV2.queryEvents()
        .eq('status', 'UPCOMING') // Filter only UPCOMING events
        .ascending("dateAndTimeSettings.startDate")
        .limit(7) // Get 7 most recently updated events
        .find();
      
      return result;
    } catch (err) {
      console.error("Error fetching events:", err);
      throw err;
    }
  });

  console.log("Fetched events data:", data);

    useFocusEffect(
    React.useCallback(() => {
      refetch();
    }, [])
  );

  useEffect(() => {
    if (data?.items) {
      const fetchImages = async () => {
        const images = {};
        // Filter events that have mainImage and do client-side filtering
        const eventsWithImages = data.items.filter(event => event.mainImage);
        
        for (const event of eventsWithImages.slice(0, 7)) {
          if (event.mainImage) {
            images[event._id] = await getImageUrl(event.mainImage);
          }
        }
        setEventImages(images);
      };
      fetchImages();
    }
  }, [data]);

  if (isLoading) {
    return <LoadingIndicator />;
  }

  if (isError) {
    return <ErrorView message={error.message} />;
  }

  // Filter events client-side to ensure they have images and limit to 7
  const events = (data?.items || [])
    .filter(event => event.mainImage && event.title)
    .slice(0, 7);

  console.log("Fetched events:", events);
  console.log("Total events found:", events.length);

  if (!events.length) {
    return (
      <View style={{ padding: 20, alignItems: "center" }}>
        <Text style={{ fontFamily: "Arial", fontSize: 18, color: "#B22D1D" }}>
          No upcoming events found.
        </Text>
      </View>
    );
  }

  const handleNext = () => {
    carouselRef.current?.next();
  };

  const handlePrev = () => {
    carouselRef.current?.prev();
  };

  const handleCardPress = (eventUrl) => {
    const url = eventUrl || "https://www.sanatansydney.org/events";
    Linking.openURL(url).catch(err => console.error("Failed to open URL:", err));
  };

  const toggleDescription = (eventId) => {
    setExpandedDescriptions((prev) => ({
      ...prev,
      [eventId]: !prev[eventId],
    }));
  };

  const readMoreStyle = {
    color: "#c57a32",
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 4,
    textDecorationLine: "underline",
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={baseStyles.view}>
        <View style={localStyles.carouselContainer}>
          <Text style={localStyles.heading}>Upcoming Events</Text>
          <View style={localStyles.carouselWrapper}>
            <TouchableOpacity onPress={handlePrev} style={localStyles.arrowButton}>
              <IconButton icon="chevron-left" size={32} color="#c57a32" />
            </TouchableOpacity>
            <Carousel
              loop
              ref={carouselRef}
              width={carouselWidth}
              height={imageSize + 180}
              autoPlay={false}
              data={events}
              scrollAnimationDuration={900}
              snapEnabled
              onSnapToItem={setActiveIndex}
              renderItem={({ index }) => {
                const event = events[index];
                const imageUrl = eventImages[event._id] || `https://via.placeholder.com/${imageSize}`;
                const isExpanded = expandedDescriptions[event._id];
                const description = event.shortDescription || "No description available.";
                
                return (
                  <Pressable
                    key={event._id || index}
                    style={localStyles.card}
                    onPress={() => handleCardPress(event.eventPageUrl)}
                  >
                    <Image
                      style={localStyles.productImage}
                      source={{ uri: imageUrl }}
                      resizeMode="cover"
                    />
                    <Text style={localStyles.productName} numberOfLines={2}>
                      {event.title}
                    </Text>
                    <Text style={localStyles.eventDate}>
                      {new Date(event.dateAndTimeSettings.startDate).toLocaleString("en-AU", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: "Australia/Sydney",
                      })}
                    </Text>
                    {/* <Text style={localStyles.updatedDate}>
                      Updated: {new Date(event._updatedDate || event._createdDate).toLocaleDateString("en-AU")}
                    </Text> */}
                    <Text
                      style={localStyles.eventDescription}
                      numberOfLines={isExpanded ? undefined : 3}
                      ellipsizeMode={isExpanded ? undefined : "tail"}
                    >
                      {description}
                    </Text>
                    {description.length > 100 && (
                      <TouchableOpacity onPress={() => toggleDescription(event._id)}>
                        <Text style={readMoreStyle}>
                          {isExpanded ? "Show Less" : "Read More"}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </Pressable>
                );
              }}
            />
            <TouchableOpacity onPress={handleNext} style={localStyles.arrowButton}>
              <IconButton icon="chevron-right" size={32} color="#c57a32" />
            </TouchableOpacity>
          </View>
          <View style={localStyles.indicatorRow}>
            {events.map((_, idx) => (
              <View
                key={`indicator-dot-${idx}`}
                style={[
                  localStyles.indicator,
                  {
                    backgroundColor: idx === activeIndex ? "#c57a32" : "#f7e6c4",
                    width: idx === activeIndex ? 18 : 8,
                  },
                ]}
              />
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const localStyles = StyleSheet.create({
  carouselContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 34,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#c57a32",
    fontFamily: "Arial",
    marginBottom: 8,
    letterSpacing: 1,
    textAlign: "center",
  },
  subHeading: {
    fontSize: 14,
    color: "#666",
    fontFamily: "Arial",
    marginBottom: 18,
    textAlign: "center",
  },
  carouselWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  arrowButton: {
    zIndex: 2,
    backgroundColor: "#fffbe7",
    borderRadius: 24,
    elevation: 2,
    marginHorizontal: 2,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 16,
    marginHorizontal: 8,
    width: imageSize,
    height: "100%",
    elevation: 4,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    overflow: "hidden",
  },
  productImage: {
    width: imageSize - 24,
    height: imageSize - 24,
    borderRadius: 10,
    backgroundColor: "#f1ede6",
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    color: "#403f2b",
    fontFamily: "Arial",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
    minHeight: 38,
  },
  eventDate: {
    fontSize: 14,
    color: "#666",
    fontFamily: "Arial",
    marginBottom: 2,
    textAlign: "center",
  },
  updatedDate: {
    fontSize: 11,
    color: "#999",
    fontFamily: "Arial",
    marginBottom: 6,
    textAlign: "center",
    fontStyle: "italic",
  },
  eventDescription: {
    fontSize: 13,
    color: "#403f2b",
    fontFamily: "Arial",
    textAlign: "center",
    lineHeight: 16,
  },
  indicatorRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 4,
    gap: 6,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 2,
  },
});

export default UpcomingEvents; // Use default export

