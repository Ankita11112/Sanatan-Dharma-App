// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   Image,
//   Dimensions,
// } from "react-native";
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { wixCient } from "../../authentication/wixClient";
// import { Ionicons } from "@expo/vector-icons";

// const { width } = Dimensions.get("window");

// export default function SponserForm({ navigation }) {
//   const [name, setName] = useState("");
//   const [organization, setOrganization] = useState("");
//   const [description, setDescription] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [validationError, setValidationError] = useState("");

//   const queryClient = useQueryClient();

//   // Use mutation for inserting sponsor data
//   const insertSponsor = useMutation(
//     (newData) => wixCient.items.insert("Sponsors", newData),
//     {
//       onSuccess: () => {
//         queryClient.invalidateQueries(["Sponsors"]);
//       },
//     }
//   );

//   function validateFields() {
//     if (!name.trim()) {
//       setValidationError("Name is required.");
//       return false;
//     }
//     if (!/^[a-zA-Z ]{2,}$/.test(name.trim())) {
//       setValidationError("Name must be at least 2 letters and contain only letters and spaces.");
//       return false;
//     }
//     if (!organization.trim()) {
//       setValidationError("Organization is required.");
//       return false;
//     }
//     if (organization.trim().length < 2) {
//       setValidationError("Organization must be at least 2 characters.");
//       return false;
//     }
//     if (!description.trim()) {
//       setValidationError("Description is required.");
//       return false;
//     }
//     if (description.trim().length < 10) {
//       setValidationError("Description must be at least 10 characters.");
//       return false;
//     }
//     if (!phoneNumber.trim()) {
//       setValidationError("Phone number is required.");
//       return false;
//     }
//     if (!/^\d{10}$/.test(phoneNumber.trim())) {
//       setValidationError("Phone number must be 10 digits.");
//       return false;
//     }
//     if (!email.trim()) {
//       setValidationError("Email is required.");
//       return false;
//     }
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
//       setValidationError("Please enter a valid email address.");
//       return false;
//     }
//     setValidationError("");
//     return true;
//   }

//   const handleSubmit = async () => {
//     if (!validateFields()) return;
//     setLoading(true);
//     try {
//       await insertSponsor.mutateAsync({
//         name,
//         organization,
//         description1: description,
//         phoneNumber: Number(phoneNumber),
//         email,
//       });
//       Alert.alert(
//         "Thank You!",
//         "Your sponsorship details have been submitted successfully."
//       );
//       setName("");
//       setOrganization("");
//       setDescription("");
//       setPhoneNumber("");
//       setEmail("");
//       navigation.goBack();
//     } catch (err) {
//       Alert.alert("Error", "Could not submit your details. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
//       <Image
//         source={require("../../assets/heroImages/aarti-lamp.png")}
//         style={styles.banner}
//         resizeMode="contain"
//       />
//             <View style={{ width: "100%" }}>
//         <TouchableOpacity
//           onPress={() => navigation && navigation.goBack()}
//           style={styles.backIcon}
//         >
//           <Ionicons name="arrow-back" size={28} color="#c57a32" />
//         </TouchableOpacity>
//       </View>
//       <Text style={styles.title}>Sponsor Registration</Text>
//       <Text style={styles.subtitle}>
//         Fill in your details below to become a proud sponsor of our temple and community events.
//       </Text>
//       <View style={styles.formBox}>
//         <Text style={styles.label}>Name</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Your Name"
//           value={name}
//           onChangeText={setName}
//         />
//         <Text style={styles.label}>Organization</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Organization Name"
//           value={organization}
//           onChangeText={setOrganization}
//         />
//         <Text style={styles.label}>Description</Text>
//         <TextInput
//           style={[styles.input, { height: 80 }]}
//           placeholder="Describe your sponsorship or organization"
//           value={description}
//           onChangeText={setDescription}
//           multiline
//         />
//         <Text style={styles.label}>Contact Phone Number</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Phone Number"
//           value={phoneNumber}
//           onChangeText={setPhoneNumber}
//           keyboardType="phone-pad"
//         />
//         <Text style={styles.label}>Contact Email</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Email Address"
//           value={email}
//           onChangeText={setEmail}
//           keyboardType="email-address"
//         />
//         {validationError ? (
//           <Text style={{ color: "#B22D1D", marginVertical: 8, fontWeight: "bold" }}>
//             {validationError}
//           </Text>
//         ) : null}
//         <TouchableOpacity
//           style={styles.button}
//           onPress={handleSubmit}
//           disabled={loading}
//         >
//           <Text style={styles.buttonText}>
//             {loading ? "Submitting..." : "Sponsor's Now"}
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: "#FEFBEF",
//     alignItems: "center",
//     paddingBottom: 40,
//     paddingTop: 24,
//     minHeight: "100%",
//   },
//   banner: {
//     width: width * 0.45,
//     height: width * 0.45,
//     borderRadius: 80,
//     marginBottom: 12,
//     backgroundColor: "#f8e6aaff",
//   },
//     backIcon: {
//       marginRight: 8,
//       padding: 4,
//       width: 32,
//       alignItems: "flex-start",
//       justifyContent: "center",
//     },
//   title: {
//     fontSize: 28,
//     color: "#c57a32",
//     fontWeight: "bold",
//     fontFamily: "Arial",
//     textAlign: "center",
//     marginBottom: 2,
//     letterSpacing: 1,
//   },
//   subtitle: {
//     fontSize: 15,
//     color: "#403f2b",
//     fontFamily: "Arial",
//     textAlign: "center",
//     marginBottom: 18,
//     lineHeight: 22,
//     marginHorizontal: 18,
//   },
//   formBox: {
//     backgroundColor: "#fffbe7",
//     borderRadius: 18,
//     padding: 22,
//     width: width - 36,
//     elevation: 2,
//     shadowColor: "#fac991ff",
//     shadowOpacity: 0.08,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 },
//   },
//   label: {
//     fontSize: 16,
//     color: "#c57a32",
//     fontWeight: "bold",
//     fontFamily: "Arial",
//     marginBottom: 6,
//     marginTop: 12,
//   },
//   input: {
//     backgroundColor: "#fff",
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: "#e8e59b",
//     padding: 12,
//     marginBottom: 4,
//     fontSize: 15,
//     color: "#403f2b",
//     fontFamily: "Arial",
//   },
//   button: {
//     backgroundColor: "#c57a32",
//     borderRadius: 18,
//     paddingVertical: 14,
//     paddingHorizontal: 40,
//     alignItems: "center",
//     justifyContent: "center",
//     marginTop: 18,
//     elevation: 2,
//     shadowColor: "#fac991ff",
//     shadowOpacity: 0.10,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 },
//   },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "bold",
//     fontSize: 18,
//     letterSpacing: 1,
//        fontFamily: "Arial",
//   },
// });

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  Dimensions,
  FlatList,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { wixCient } from "../../authentication/wixClient";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function SponsorForm({ navigation }) {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [description, setDescription] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [sponsorType, setSponsorType] = useState("");
  const [ctaLabel, setCtaLabel] = useState("");
  const [ctaLink, setCtaLink] = useState("");
  const [sponsorImage, setSponsorImage] = useState(null);
  const [companyLogo, setCompanyLogo] = useState(null);
  const [mediaGallery, setMediaGallery] = useState([]);
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState("");

  const queryClient = useQueryClient();

  // Upload function for Wix Media Manager
  async function uploadToWix(fileUri) {
    const response = await fetch(fileUri);
    const blob = await response.blob();
    const fileName = fileUri.split("/").pop();
    const uploadRes = await wixCient.media.upload(
      `Sponsors/${fileName}`,
      blob,
      { mediaOptions: { mimeType: blob.type } }
    );
    return uploadRes.fileUrl; // returns wix:image://v1/... style URL
  }

  // Mutation for inserting sponsor data
  const insertSponsor = useMutation(
    (newData) => wixCient.items.insert("Sponsors", newData),
    {
      onSuccess: () => queryClient.invalidateQueries(["Sponsors"]),
    }
  );

  const pickImage = async (setImage) => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow gallery access.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const pickMultipleImages = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow gallery access.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      quality: 0.7,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });
    if (!result.canceled) {
      setMediaGallery(result.assets.map((a) => a.uri));
    }
  };

  function validateFields() {
    if (!name.trim() || !organization.trim() || !description.trim() || !email.trim()) {
      setValidationError("All fields marked * are required.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setValidationError("Invalid email address.");
      return false;
    }
    setValidationError("");
    return true;
  }

  const handleSubmit = async () => {
    if (!validateFields()) return;
    setLoading(true);
    try {
      // Upload images if present
      const sponsorImgUrl = sponsorImage ? await uploadToWix(sponsorImage) : null;
      const logoUrl = companyLogo ? await uploadToWix(companyLogo) : null;
      const galleryUrls = await Promise.all(
        mediaGallery.map(async (uri) => await uploadToWix(uri))
      );

      await insertSponsor.mutateAsync({
        title: name,
        sponsorType,
        organization,
        description,
        phoneNumber: Number(phoneNumber),
        email,
        ctaLabel,
        ctaLink,
        sponsorImage: sponsorImgUrl,
        companyLogo: logoUrl,
        mediaGallery: galleryUrls,
        sponsorApproved: false, // Default false
      });

      Alert.alert("Success", "Your sponsorship details have been submitted!");
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Could not submit details. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backIcon}>
        <Ionicons name="arrow-back" size={26} color="#c57a32" />
      </TouchableOpacity>

      <Text style={styles.title}>Sponsor Registration</Text>

      <View style={styles.formBox}>
        {/* Basic Info */}
        <Text style={styles.label}>Name *</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Full Name" />

        <Text style={styles.label}>Organization *</Text>
        <TextInput style={styles.input} value={organization} onChangeText={setOrganization} placeholder="Organization Name" />

        <Text style={styles.label}>Sponsor Type</Text>
        <TextInput style={styles.input} value={sponsorType} onChangeText={setSponsorType} placeholder="Platinum / Gold / Silver" />

        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          value={description}
          onChangeText={setDescription}
          multiline
          placeholder="Describe your sponsorship"
        />

        <Text style={styles.label}>CTA Label</Text>
        <TextInput style={styles.input} value={ctaLabel} onChangeText={setCtaLabel} placeholder="Learn More / See More" />

        <Text style={styles.label}>CTA Link</Text>
        <TextInput style={styles.input} value={ctaLink} onChangeText={setCtaLink} placeholder="https://example.com" />

        {/* Contact Info */}
        <Text style={styles.label}>Phone</Text>
        <TextInput style={styles.input} value={phoneNumber} onChangeText={setPhoneNumber} keyboardType="phone-pad" />

        <Text style={styles.label}>Email *</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />

        {/* Image Uploads */}
        <Text style={styles.label}>Sponsor Image</Text>
        <TouchableOpacity style={styles.imageUpload} onPress={() => pickImage(setSponsorImage)}>
          {sponsorImage ? (
            <Image source={{ uri: sponsorImage }} style={styles.imagePreview} />
          ) : (
            <Text style={styles.uploadText}>Upload Sponsor Image</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.label}>Company Logo</Text>
        <TouchableOpacity style={styles.imageUpload} onPress={() => pickImage(setCompanyLogo)}>
          {companyLogo ? (
            <Image source={{ uri: companyLogo }} style={styles.imagePreview} />
          ) : (
            <Text style={styles.uploadText}>Upload Company Logo</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.label}>Media Gallery</Text>
        <TouchableOpacity style={styles.imageUpload} onPress={pickMultipleImages}>
          <Text style={styles.uploadText}>Upload Multiple Images</Text>
        </TouchableOpacity>
        {mediaGallery.length > 0 && (
          <FlatList
            horizontal
            data={mediaGallery}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.galleryPreview} />
            )}
            keyExtractor={(item, index) => index.toString()}
          />
        )}

        {validationError ? <Text style={styles.errorText}>{validationError}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? "Submitting..." : "Submit Sponsor"}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fffbe9" },
  backIcon: { marginBottom: 10 },
  title: { fontSize: 24, color: "#c57a32", fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  formBox: { backgroundColor: "#fff", borderRadius: 12, padding: 20, elevation: 3 },
  label: { fontSize: 15, color: "#c57a32", marginTop: 10, fontWeight: "bold" },
  input: { borderWidth: 1, borderColor: "#e8e59b", borderRadius: 8, padding: 10, fontSize: 14, marginTop: 5 },
  imageUpload: {
    borderWidth: 1,
    borderColor: "#e8e59b",
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  uploadText: { color: "#999" },
  imagePreview: { width: 100, height: 100, borderRadius: 10 },
  galleryPreview: { width: 80, height: 80, borderRadius: 8, marginRight: 8, marginTop: 6 },
  button: {
    backgroundColor: "#c57a32",
    borderRadius: 10,
    marginTop: 20,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  errorText: { color: "red", marginTop: 10, textAlign: "center" },
});
