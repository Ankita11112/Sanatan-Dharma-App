// import React, { useEffect, useState } from "react";
// import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
// import { WebView } from "react-native-webview";
// import { useQuery } from "@tanstack/react-query";
// import { wixCient } from "../../authentication/wixClient";

// const screenWidth = Dimensions.get("window").width;
// const VIDEO_HEIGHT = screenWidth * 0.56; // 16:9 ratio

// const HeaderVideoSection = ({ welcomeText = "Welcome Guest" }) => {
//   const [liveVideoId, setLiveVideoId] = useState(null);
//   const [fallbackVideoUrl, setFallbackVideoUrl] = useState(null);

//   // Fetch data from Wix collection
//   const { data, isLoading, isError } = useQuery(["WatchLive"], () =>
//     wixCient.items.query("WatchLive").ascending("date").find()
//   );

//   useEffect(() => {
//     fetchLiveVideo();
//     // Optional: refresh every 60s in case stream starts later
//     const interval = setInterval(fetchLiveVideo, 60000);
//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     // Set fallback video URL from Wix collection if available
//     if (data?.items?.length > 0) {
//       const fallbackVideo = data.items[0]?.liveVideoUrl; // Assuming `liveVideoUrl` is the field in the Wix collection
//       setFallbackVideoUrl(fallbackVideo);
//     }
//   }, [data]);

//   const fetchLiveVideo = async () => {
//     try {
//       const API_KEY = "AIzaSyAxszm_BWCuvdUAPwM3RHU9zRIOJU2SdFU";
//       const CHANNEL_ID = "UCaF3MVnBYNnjAKF16k3mUjw";

//       const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&eventType=live&type=video&key=${API_KEY}`;
//       const res = await fetch(url);
//       const data = await res.json();

//       if (data.items && data.items.length > 0) {
//         setLiveVideoId(data.items[0].id.videoId); // Live video detected
//       } else {
//         setLiveVideoId(null); // No live stream
//       }
//     } catch (err) {
//       console.error("Error fetching live video:", err);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.welcome}>{welcomeText}</Text>

//       {liveVideoId ? (
//         // ✅ Show live video when available
//         <WebView
//           style={styles.video}
//           source={{ uri: `https://www.youtube.com/embed/${liveVideoId}?autoplay=1&mute=1` }}
//           allowsInlineMediaPlayback
//           mediaPlaybackRequiresUserAction={false}
//         />
//       ) : fallbackVideoUrl ? (
//         // 🔄 Show fallback video from Wix collection
//         <WebView
//           style={styles.video}
//           source={{ uri: fallbackVideoUrl }}
//           allowsInlineMediaPlayback
//           mediaPlaybackRequiresUserAction={false}
//         />
//       ) : (
//         // ❌ Show placeholder when no live or fallback video is available
//         <View style={styles.videoContainer}>
//           <Image
//             source={require("../../assets/heroImages/video-placeholder.png")}
//             style={styles.videoImage}
//           />
//           <View style={styles.liveBadge}>
//             <Text style={styles.liveText}>OFFLINE</Text>
//           </View>
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     paddingTop: 20,
//     paddingHorizontal: 16,
//     backgroundColor: "#FEFBEF",
//   },
//   welcome: {
//     fontSize: 22,
//     color: "#403f2b",
//     marginBottom: 8,
//     marginLeft: 4,
//   },
//   video: {
//     width: "100%",
//     height: VIDEO_HEIGHT,
//     borderRadius: 16,
//   },
//   videoContainer: {
//     borderRadius: 16,
//     overflow: "hidden",
//     marginBottom: 16,
//     backgroundColor: "#eee",
//     width: "100%",
//   },
//   videoImage: {
//     width: "100%",
//     height: VIDEO_HEIGHT,
//     borderRadius: 16,
//   },
//   liveBadge: {
//     position: "absolute",
//     top: 10,
//     left: 10,
//     backgroundColor: "#E74C3C",
//     borderRadius: 6,
//     paddingHorizontal: 10,
//     paddingVertical: 2,
//     zIndex: 2,
//   },
//   liveText: {
//     color: "#fff",
//     fontWeight: "bold",
//     fontSize: 14,
//     letterSpacing: 1,
//   },
// });

// export default HeaderVideoSection;

import React from "react";
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  StyleSheet, 
  Dimensions 
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const screenWidth = Dimensions.get("window").width;
const VIDEO_HEIGHT = screenWidth * 0.55;

const HeaderVideoSection = ({
  welcomeText = "Welcome Guest",
  videoImage = require("../../assets/heroImages/video-placeholder.png"),
  navigation
}) => {
  return (
    <View style={styles.container}>
      {/* Welcome text */}
      <Text style={styles.welcome}>{welcomeText}</Text>

      {/* Video Preview */}
      <View style={styles.videoContainer}>
        <Image source={videoImage} style={styles.videoImage} />

        {/* Overlay Gradient */}
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.5)"]}
          style={styles.overlay}
        />

        {/* LIVE Badge */}
        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>● LIVE</Text>
        </View>
      </View>

      {/* Watch Live Button */}
      <TouchableOpacity
        style={styles.watchLiveButton}
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate("Store", {
            screen: "WatchLive",
          })
        }
      >
        <LinearGradient
          colors={["#D07A3A", "#E67E22"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.watchLiveGradient}
        >
          <Ionicons name="play-circle" size={22} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.watchLiveText}>WATCH LIVE</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingHorizontal: 16,
    backgroundColor: "#FEFBEF",
  },
  welcome: {
    fontSize: 22,
    color: "#403f2b",
    fontWeight: "600",
    marginBottom: 12,
    marginLeft: 4,
  },
  videoContainer: {
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
    backgroundColor: "#eee",
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  videoImage: {
    width: "100%",
    height: VIDEO_HEIGHT,
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    height: "35%",
    width: "100%",
  },
  liveBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "#E74C3C",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    elevation: 3,
  },
  liveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
    letterSpacing: 1,
  },
  watchLiveButton: {
    alignSelf: "center",
    borderRadius: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  watchLiveGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  watchLiveText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 1,
  },
});

export default HeaderVideoSection;
