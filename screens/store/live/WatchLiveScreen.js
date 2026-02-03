import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Dimensions, TouchableOpacity } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { useQuery } from "@tanstack/react-query";
import { wixCient } from "../../../authentication/wixClient";

const { width } = Dimensions.get("window");
const VIDEO_HEIGHT = width *  0.56; // 16:9 ratio

export default function WatchLiveScreen({ navigation }) {
  const [liveVideoId, setLiveVideoId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch fallback video URL from Wix collection (optional)
  const { data, isLoading: wixLoading, isError } = useQuery(["WatchLive"], () =>
    wixCient.items.query("WatchLive").find()
  );

  // Default fallback video ID (from your provided URL)
  const defaultFallbackVideoId = "y8U8yp8sogg";

  // Function to fetch live video ID from YouTube API
  const fetchLiveVideo = useCallback(async () => {
    try {
      setLoading(true);
      const API_KEY = "AIzaSyBUm5S8DHNWUiDiUjDFrxe-b5rT5zyRmMk"; // replace with your API key
      const CHANNEL_ID = "UCYPvAwZP8pZhSMW8qs7cVCw"; // your channel ID //UCYPvAwZP8pZhSMW8qs7cVCw
      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&eventType=live&type=video&key=${API_KEY}`;
      console.log("Fetching live video from URL:", url);

      const res = await fetch(url);
      const data = await res.json();
      console.log("YouTube API response:", data);

      if (data.items && data.items.length > 0) {
        const videoId = data.items[0].id.videoId;
        console.log("Live video found:", videoId);
        setLiveVideoId(videoId);
      } else {
        setLiveVideoId(null); // No live video
      }
    } catch (err) {
      console.error("Error fetching live video:", err);
      setLiveVideoId(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveVideo();
    const interval = setInterval(fetchLiveVideo, 60000); // refresh every 60s
    return () => clearInterval(interval);
  }, [fetchLiveVideo]);

  if (loading || wixLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#c57a32" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load video data. Please try again later.</Text>
      </View>
    );
  }

  // Use live video if available, otherwise fallback
  const finalVideoId = liveVideoId || defaultFallbackVideoId;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Watch Live Pooja</Text>
      <View style={styles.videoBox}>
        {finalVideoId ? (
          <YoutubePlayer
            height={VIDEO_HEIGHT}
            play={true}
            videoId={finalVideoId}
            mute={false} // Set true if you want autoplay muted
          />
        ) : (
          <Text style={styles.comingSoonText}>No video available at the moment.</Text>
        )}
      </View>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate("Welcome")}>
        <Text style={styles.backBtnText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fffbe7", paddingTop: 50 },
  header: { fontSize: 28, fontWeight: "bold", color: "#c57a32", marginBottom: 24, textAlign: "center" },
  videoBox: { width: width * 0.9, borderRadius: 16, overflow: "hidden", marginBottom: 24 },
  comingSoonText: { fontSize: 16, color: "#403f2b", textAlign: "center" },
  backBtn: { backgroundColor: "#c57a32", borderRadius: 12, paddingVertical: 12, paddingHorizontal: 32 },
  backBtnText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fffbe7" },
  loadingText: { marginTop: 10, fontSize: 16, color: "#403f2b" },
  errorContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fffbe7" },
  errorText: { fontSize: 16, color: "#B22D1D", textAlign: "center", paddingHorizontal: 20 },
});
