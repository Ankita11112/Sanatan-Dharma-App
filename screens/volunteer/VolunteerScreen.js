import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { wixCient } from "../../authentication/wixClient";
import { Ionicons } from "@expo/vector-icons";

export function VolunteerScreen({navigation}) {
  const [name, setName] = useState("");
  const [date, setDate] = useState(new Date());
  const [fromTime, setFromTime] = useState(new Date());
  const [toTime, setToTime] = useState(new Date());
  const [picker, setPicker] = useState(null);
  const [validationError, setValidationError] = useState("");

  const queryClient = useQueryClient();

  // Use mutation for inserting volunteer data
  const insertVolunteer = useMutation(
    (newData) => wixCient.items.insert("VolunteerData", newData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["VolunteerData"]);
      },
    }
  );

 function validateFields() {
    if (!name.trim()) {
      setValidationError("Full Name is required.");
      return false;
    }
    if (!/^[a-zA-Z ]{2,}$/.test(name.trim())) {
      setValidationError("Name must be at least 2 letters and contain only letters and spaces.");
      return false;
    }
    if (!date || isNaN(date.getTime())) {
      setValidationError("Please select a valid date.");
      return false;
    }
    if (!fromTime || isNaN(fromTime.getTime())) {
      setValidationError("Please select a valid start time.");
      return false;
    }
    if (!toTime || isNaN(toTime.getTime())) {
      setValidationError("Please select a valid end time.");
      return false;
    }
    // Ensure fromTime is before toTime
    const from = new Date(date);
    from.setHours(fromTime.getHours(), fromTime.getMinutes(), 0, 0);
    const to = new Date(date);
    to.setHours(toTime.getHours(), toTime.getMinutes(), 0, 0);
    if (from >= to) {
      setValidationError("End time must be after start time.");
      return false;
    }
    setValidationError("");
    return true;
  }

  const handleSubmit = async () => {
    if (!validateFields()) {
      return;
    }

    const volunteerData = {
      name: name.trim(),
      date: date.toISOString(),
      startTime: fromTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      endTime: toTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    try {
      // ✅ Insert into Wix Volunteers collection
      const result = await insertVolunteer.mutateAsync(volunteerData);
      console.log("result :: ", result);

      Alert.alert(
        "Thank You!",
        `Your volunteering request has been saved.\n\n` +
        `Name: ${result.name}\n` +
        `Date: ${new Date(result.date).toLocaleDateString()}\n` +
        `From: ${result.startTime}\n` +
        `To: ${result.endTime}`
      );

      setName("");
    } catch (err) {
      console.error("Volunteer insert failed:", err);
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  };


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("../../assets/heroImages/temple-bg.png")}
        style={styles.banner}
        resizeMode="cover"
      />
      <TouchableOpacity onPress={() => navigation && navigation.goBack()} style={styles.backIcon}>
        <Ionicons name="arrow-back" size={28} color="#c57a32" />
      </TouchableOpacity>

      <Text style={styles.title}>Volunteer With Us</Text>
      <Text style={styles.shloka}>
        “सेवा परमो धर्मः” {"\n"}
        <Text style={styles.shlokaTrans}>
          (Service is the highest duty)
        </Text>
      </Text>

      <Text style={styles.desc}>
        Volunteers are the heart of Sanatan Dharma Temple. Join us in serving the
        community, organizing events, and spreading the message of compassion and
        unity. Your time and skills can make a real difference!
      </Text>

      <View style={styles.ctaBox}>
        <Text style={styles.ctaText}>Fill out the form below to volunteer:</Text>

        <TextInput
          style={styles.input}
          placeholder="Your Full Name"
          value={name}
          onChangeText={setName}
          placeholderTextColor="#a9a9a9"
        />

        <TouchableOpacity
          style={styles.timeButton}
          onPress={() => setPicker("date")}
        >
          <Text style={styles.timeButtonText}>
            📅 Date: {date.toLocaleDateString()}
          </Text>
        </TouchableOpacity>

        <View style={styles.timeRow}>
          <TouchableOpacity
            style={styles.timeButton}
            onPress={() => setPicker("from")}
          >
            <Text style={styles.timeButtonText}>
              🕒 From: {fromTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.timeButton}
            onPress={() => setPicker("to")}
          >
            <Text style={styles.timeButtonText}>
              🕔 To: {toTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </TouchableOpacity>
        </View>

        {picker === "date" && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={(_, selectedDate) => {
              setPicker(null);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}
        {picker === "from" && (
          <DateTimePicker
            value={fromTime}
            mode="time"
            is24Hour={false}
            display="default"
            onChange={(_, selectedTime) => {
              setPicker(null);
              if (selectedTime) setFromTime(selectedTime);
            }}
          />
        )}
        {picker === "to" && (
          <DateTimePicker
            value={toTime}
            mode="time"
            is24Hour={false}
            display="default"
            onChange={(_, selectedTime) => {
              setPicker(null);
              if (selectedTime) setToTime(selectedTime);
            }}
          />
        )}
        {validationError ? (
          <Text style={{ color: "#B22D1D", marginBottom: 8, fontWeight: "bold" }}>
            {validationError}
          </Text>
        ) : null}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Ways You Can Contribute</Text>
        <Text style={styles.infoText}>
          • Annadanam (Food Service){"\n"}
          • Festival & Event Planning{"\n"}
          • Teaching & Workshops{"\n"}
          • Temple Cleaning & Decoration{"\n"}
          • Community Outreach & Support{"\n"}
          • And more!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FEFBEF",
    alignItems: "center",
    paddingBottom: 40,
  },
  banner: {
    width: "100%",
    height: 200,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 28,
    color: "#c57a32",
    fontWeight: "bold",
    marginVertical: 20,
    textAlign: "center",
    letterSpacing: 1,
  },
  shloka: {
    fontSize: 18,
    color: "#a05a1f",
    fontStyle: "italic",
    textAlign: "center",
    marginBottom: 8,
  },
  shlokaTrans: {
    fontSize: 14,
    color: "#c57a32",
  },
  desc: {
    fontSize: 15,
    color: "#403f2b",
    textAlign: "center",
    marginHorizontal: 18,
    marginBottom: 18,
    lineHeight: 22,
  },
  ctaBox: {
    backgroundColor: "#fffbe7",
    borderRadius: 18,
    padding: 18,
    width: "90%",
    alignItems: "center",
    marginBottom: 24,
    elevation: 2,
    shadowColor: "#fac991ff",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  ctaText: {
    fontSize: 16,
    color: "#c57a32",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 14,
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e8e59b",
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
    color: "#403f2b",
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 16,
  },
  timeButton: {
    backgroundColor: "#fffdf2",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "#c57a32",
    flex: 1,
    alignItems: "center",
    marginHorizontal: 5,
    marginBottom: 10,
  },
  timeButtonText: {
    color: "#c57a32",
    fontSize: 15,
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#c57a32",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: "center",
    width: "100%",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  infoBox: {
    backgroundColor: "#f7e6c4",
    borderRadius: 14,
    padding: 16,
    width: "90%",
    elevation: 1,
  },
    backIcon: {
    marginRight: 8,
    padding: 4,
    width: 32,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  infoTitle: {
    fontSize: 16,
    color: "#a05a1f",
    fontWeight: "bold",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#403f2b",
    lineHeight: 20,
  },
});
