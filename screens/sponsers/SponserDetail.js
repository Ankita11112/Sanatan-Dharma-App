import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  FlatList,
} from "react-native";
import RenderHtml from "react-native-render-html";
import { Video } from "expo-av";
import { Ionicons } from "@expo/vector-icons";
import { WebView } from "react-native-webview";

const { width } = Dimensions.get("window");

const tagsStyles = {
  p: { marginTop: 0, marginBottom: 0, padding: 0, lineHeight: 20 },
  div: { margin: 0, padding: 0 },
  span: { lineHeight: 20 },
};

// ✅ Convert Wix Image URL to Static URL
function wixImageToUrl(wixUri) {
  if (!wixUri || typeof wixUri !== "string") {
    console.error("Invalid wixUri:", wixUri);
    return null;
  }
  if (wixUri.startsWith("http")) return wixUri;
  let cleaned = wixUri.replace("wix:image://v1/", "");
  cleaned = cleaned.split("/")[0];
  const fileName = cleaned.split("#")[0];
  return `https://static.wixstatic.com/media/${fileName}`;
}

export default function SponserDetail({ route, navigation }) {
  const sponsor = route?.params?.sponsor;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [videoStates, setVideoStates] = useState({});
  const videoRefs = useRef({});
  const flatListRef = useRef(null);

  if (!sponsor) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Sponsor not found.</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 🖼️ Image Gallery - Get from sponsor and convert URLs
  const imageGallery = (sponsor.mediagallery || sponsor.mediaGallery || [])
    .map((uri) => {
      // Handle both string URLs and object with src property
      const imageUri = typeof uri === 'string' ? uri : uri?.src;
      return wixImageToUrl(imageUri);
    })
    .filter(Boolean);

  console.log("Processed Image Gallery:", imageGallery);

  const videoGallery = (sponsor.mediaGalleryVideos || [])
    .map((video) => {
      if (!video || !video.slug) return null;
      return video.slug.startsWith("https")
        ? video.slug
        : `https://video.wixstatic.com/video/${video.slug}`;
    })
    .filter(Boolean);

  // 🖼️ Image Carousel Functions
  const onImageScroll = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / width);
    setCurrentImageIndex(currentIndex);
  };

  const goToImage = (index) => {
    flatListRef.current?.scrollToIndex({ index, animated: true });
    setCurrentImageIndex(index);
  };

  // 🎥 Video Control Functions
  const handleVideoPlayPause = (index) => {
    const currentState = videoStates[index] || { isPlaying: false };
    const newPlaying = !currentState.isPlaying;

    Object.keys(videoRefs.current).forEach((key) => {
      if (key !== index.toString() && videoRefs.current[key]) {
        videoRefs.current[key].pauseAsync();
      }
    });

    if (newPlaying) {
      videoRefs.current[index]?.playAsync();
    } else {
      videoRefs.current[index]?.pauseAsync();
    }

    setVideoStates((prev) => ({
      ...Object.keys(prev).reduce(
        (acc, i) => ({ ...acc, [i]: { ...prev[i], isPlaying: false } }),
        {}
      ),
      [index]: { ...prev[index], isPlaying: newPlaying },
    }));
  };

  const handleVideoLoadStart = (index) =>
    setVideoStates((p) => ({ ...p, [index]: { ...p[index], isLoading: true } }));
  
  const handleVideoLoad = (index) =>
    setVideoStates((p) => ({ ...p, [index]: { ...p[index], isLoading: false } }));

  const handleVideoProgress = (index, data) =>
    setVideoStates((p) => ({
      ...p,
      [index]: {
        ...p[index],
        currentTime: data.currentTime,
        duration: data.seekableDuration,
      },
    }));

  const handleVideoEnd = (index) =>
    setVideoStates((p) => ({
      ...p,
      [index]: { ...p[index], isPlaying: false },
    }));

  const handleCarouselChange = (index) => {
    setCurrentVideoIndex(index);
    Object.keys(videoRefs.current).forEach((key) => {
      videoRefs.current[key]?.pauseAsync();
    });
  };

  // 🖼️ RENDER IMAGE ITEM - Using WebView for AVIF support
  const renderImageItem = ({ item, index }) => (
    <View style={styles.imageSlide}>
      <WebView
        style={styles.webviewImage}
        originWhitelist={["*"]}
        source={{
          html: `<html>
                   <body style="margin:0;padding:0;overflow:hidden;">
                     <img src="${item}" style="width:100%;height:100%;object-fit:cover;" />
                   </body>
                 </html>`,
        }}
        scrollEnabled={false}
      />
    </View>
  );

  // 🎥 Render Video Item
  const renderVideoItem = ({ item, index }) => (
    <View style={styles.videoContainer}>
      <Video
        ref={(ref) => (videoRefs.current[index] = ref)}
        source={{ uri: item }}
        style={styles.galleryVideo}
        resizeMode="cover"
        shouldPlay={videoStates[index]?.isPlaying}
        useNativeControls={false}
        isLooping={false}
        onLoadStart={() => handleVideoLoadStart(index)}
        onLoad={() => handleVideoLoad(index)}
        onPlaybackStatusUpdate={(status) => {
          if (status.isLoaded) {
            handleVideoProgress(index, {
              currentTime: status.positionMillis / 1000,
              seekableDuration: status.durationMillis / 1000,
            });
            if (status.didJustFinish) handleVideoEnd(index);
          }
        }}
      />

      {videoStates[index]?.isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ffffff" />
          <Text style={styles.loadingText}>Loading video...</Text>
        </View>
      )}

      {!videoStates[index]?.isLoading && (
        <TouchableOpacity
          style={styles.videoOverlay}
          onPress={() => handleVideoPlayPause(index)}
          activeOpacity={0.8}
        >
          <View style={styles.playButton}>
            <Ionicons
              name={videoStates[index]?.isPlaying ? "pause" : "play"}
              size={36}
              color="white"
            />
          </View>
        </TouchableOpacity>
      )}

      {videoStates[index]?.duration && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${((videoStates[index]?.currentTime || 0) / videoStates[index]?.duration) * 100}%`,
                },
              ]}
            />
          </View>
        </View>
      )}

      <View style={styles.videoIndex}>
        <Text style={styles.videoIndexText}>{index + 1} / {videoGallery.length}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header Section */}
      <View style={styles.headerBox}>
        <Image
          source={{
            uri: wixImageToUrl(sponsor.companyLogo || sponsor.sponsorImage),
          }}
          style={styles.headerImage}
          resizeMode="cover"
        />
        <Text style={styles.title}>{sponsor.name}</Text>
        <Text style={styles.org}>{sponsor.organization}</Text>
      </View>

      {/* 🖼️ Image Gallery - FROM SPONSOR DATA */}
      {imageGallery.length > 0 ? (
        <View style={styles.carouselContainer}>
          <Text style={styles.sectionTitle}>Gallery ({imageGallery.length} images)</Text>
          
          <FlatList
            ref={flatListRef}
            data={imageGallery}
            renderItem={renderImageItem}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onImageScroll}
            style={styles.flatList}
          />
          
          {/* Image Pagination Dots */}
          <View style={styles.pagination}>
            {imageGallery.map((_, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dot,
                  currentImageIndex === index && styles.activeDot
                ]}
                onPress={() => goToImage(index)}
              />
            ))}
          </View>
          
          <Text style={styles.imageIndexText}>
            {currentImageIndex + 1} / {imageGallery.length}
          </Text>
        </View>
      ) : (
        <View style={styles.noGalleryContainer}>
          <Text style={styles.noGalleryText}>No gallery images available</Text>
        </View>
      )}

      {/* Description and Contact Info Section */}
      <View style={styles.detailBox}>
        <Text style={styles.sectionTitle}>Description</Text>
        <RenderHtml
          contentWidth={width - 72}
          source={{ html: sponsor.description1 || "<p>No description available.</p>" }}
          tagsStyles={tagsStyles}
          baseStyle={{
            fontSize: 15,
            color: "#685334ff",
            fontFamily: "Arial",
            textAlign: "left",
            fontWeight: "bold",
          }}
        />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Contact:</Text>
          <Text style={styles.infoValue}>{sponsor.phoneNumber || "Not provided"}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email:</Text>
          <Text style={styles.infoValue}>{sponsor.email || "Not provided"}</Text>
        </View>
      </View>

        {/* 🎬 Video Gallery */}
      {videoGallery.length > 0 && (
        <View style={styles.carouselContainer}>
          <Text style={styles.sectionTitle}>Videos ({videoGallery.length} videos)</Text>
          
          <FlatList
            data={videoGallery}
            renderItem={renderVideoItem}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onSnapToItem={handleCarouselChange}
            style={styles.flatList}
          />
          
          <Text style={styles.instructionsText}>
            Tap video to play/pause • Swipe to change
          </Text>
        </View>
      )}

      {/* Back Button */}
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate("Sponsors")}
      >
        <Text style={styles.secondaryButtonText}>Back to Sponsors</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  container: { 
    backgroundColor: "#FEFBEF", 
    alignItems: "center", 
    paddingBottom: 32,
  },
  headerBox: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "#fffbe7",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingTop: 36,
    paddingBottom: 24,
    marginBottom: 18,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  headerImage: {
    width: width * 0.32,
    height: width * 0.32,
    borderRadius: 80,
    marginBottom: 12,
    backgroundColor: "#f8e6aaff",
  },
  title: { 
    fontSize: 24, 
    fontWeight: "bold", 
    color: "#c57a32",
    textAlign: "center",
    marginBottom: 2,
  },
  org: { 
    fontSize: 17, 
    color: "#a05a1f",
    textAlign: "center",
  },
  carouselContainer: { 
    marginBottom: 24, 
    alignItems: "center", 
    width: "100%",
  },
  sectionTitle: {
    fontSize: 20,
    color: "#c57a32",
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  // 🖼️ Image Carousel Styles
  flatList: {
    width: width,
  },
  imageSlide: {
    width: width,
    alignItems: "center",
    justifyContent: "center",
    height: 220,
  },
  webviewImage: {
    width: width - 40,
    height: 220,
    borderRadius: 12,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#c57a32",
    width: 12,
  },
  imageIndexText: {
    marginTop: 8,
    color: "#685334",
    fontSize: 14,
    fontWeight: "bold",
  },
  noGalleryContainer: {
    padding: 20,
    alignItems: "center",
  },
  noGalleryText: {
    color: "#685334",
    fontSize: 14,
    fontStyle: "italic",
  },
  // 🎥 Video Styles
  videoContainer: {
    width: width,
    height: 220,
    alignItems: "center",
    justifyContent: "center",
  },
  galleryVideo: {
    width: width - 40,
    height: 220,
    borderRadius: 12,
  },
  videoOverlay: {
    position: "absolute",
    top: 0,
    left: (width - (width - 40)) / 2,
    width: width - 40,
    height: 220,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 12,
  },
  playButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(197, 122, 50, 0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: (width - (width - 40)) / 2,
    width: width - 40,
    height: 220,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 12,
  },
  loadingText: { 
    color: "white", 
    marginTop: 10, 
    fontSize: 14 
  },
  progressContainer: { 
    position: "absolute", 
    bottom: 0, 
    left: (width - (width - 40)) / 2,
    width: width - 40,
    padding: 10,
  },
  progressBar: {
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: { 
    height: "100%", 
    backgroundColor: "#c57a32", 
  },
  videoIndex: {
    position: "absolute",
    top: 10,
    right: (width - (width - 40)) / 2 + 10,
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  videoIndexText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  instructionsText: {
    marginTop: 8,
    color: "#685334",
    fontSize: 12,
    textAlign: "center",
    fontStyle: "italic",
  },
  // Other Styles
  detailBox: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 22,
    marginHorizontal: 18,
    marginBottom: 18,
    width: width - 36,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  infoRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  infoLabel: {
    fontWeight: "bold",
    color: "#a05a1f",
    fontSize: 15,
    width: 90,
  },
  infoValue: {
    fontSize: 15,
    color: "#403f2b",
    flex: 1,
  },
  secondaryButton: {
    backgroundColor: "#fffbe7",
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderWidth: 1,
    borderColor: "#c57a32",
  },
  secondaryButtonText: {
    color: "#c57a32",
    fontWeight: "bold",
    fontSize: 15,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FEFBEF",
  },
  errorText: {
    color: "#c57a32",
    fontSize: 18,
    marginBottom: 18,
  },
  backButton: {
    backgroundColor: "#c57a32",
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 32,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
});