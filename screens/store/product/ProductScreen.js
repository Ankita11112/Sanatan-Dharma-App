import { useMutation, useQueryClient } from "@tanstack/react-query";
import { checkout } from "@wix/ecom";
import { products } from "@wix/stores";
import * as Linking from "expo-linking";
import React, { useState, useEffect, useRef } from "react";
import { Pressable, ScrollView, useWindowDimensions, Animated, Alert, View, TextInput, Modal, TouchableOpacity } from "react-native";
import {
  Button,
  Card,
  IconButton,
  List,
  Portal,
  Snackbar,
  Text,
  useTheme,
} from "react-native-paper";
import { Dropdown } from "react-native-paper-dropdown";
import RenderHtml from "react-native-render-html";
import { wixCient } from "../../../authentication/wixClient";
import { SimpleContainer } from "../../../components/Container/SimpleContainer";
import { NumericInput } from "../../../components/Input/NumericInput";
import Routes from "../../../routes/routes";
import { styles } from "../../../styles/store/product/styles";
import { WixMediaImage } from "../../../WixMediaImage";
import { CommonActions } from "@react-navigation/native";
import { Calendar } from 'react-native-calendars';
import { addDays, startOfWeek, endOfWeek, format } from "date-fns";
import * as WebBrowser from "expo-web-browser";

function useBookedDates(collectionName) {
  const [bookedDates, setBookedDates] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (!collectionName) return;

    setLoading(true);
    wixCient.items.query("OrderDetails")
      .eq("category", collectionName)
      .eq("status", "approved")
      .find()
      .then((results) => {
        const dates = {};
        results.items.forEach(item => {
          if (item.selectedDate) {
            // Ensure only the date part (YYYY-MM-DD)
            const dateStr = item.selectedDate.split("T")[0];
            dates[dateStr] = {
              disabled: true,
              disableTouchEvent: true,
              marked: true,
              dotColor: "red"
            };
          }
        });
        if (isMounted) setBookedDates(dates);
      })
      .catch(err => {
        console.error("Failed to fetch booked dates:", err);
        if (isMounted) setBookedDates({});
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, [collectionName]);

  return { bookedDates, loading };
}



export function ProductScreen({ route, navigation }) {
  const { product, cameFrom } = route.params;
  const [collectionName, setCollectionName] = useState();

  useEffect(() => {
    // if (!passedCollectionName && product?.collectionIds?.length > 0) {
    wixCient.collections.getCollection(product.collectionIds[0])
      .then(col => setCollectionName(col.name))
      .catch(err => console.error("Failed to fetch collection", err));
    // }
  }, []);
  console.log("product >>>>>", product)
  const { width } = useWindowDimensions();
  const theme = useTheme();
  const queryClient = useQueryClient();
  const [requestedQuantity, setRequestQuantity] = React.useState(1);
  const [selectedProductOptions, setSelectedProductOptions] = React.useState(
    {},
  );
  const [validationError, setValidationError] = useState("");
  const [wholeWeek, setWholeWeek] = React.useState(false);
  const [selectedDates, setSelectedDates] = React.useState({});
  const [selectedDate, setSelectedDate] = React.useState(new Date());
  const [calendarVisible, setCalendarVisible] = React.useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = React.useState("Morning");
  const [groupBooking, setGroupBooking] = React.useState(false);
  const [poojaLocation, setPoojaLocation] = React.useState("Mandir");
  const colorAnim = useRef(new Animated.Value(0)).current;
  const [addToCartSnackBarVisible, setAddToCartSnackBarVisible] =
    React.useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const { bookedDates, loading: bookedDatesLoading } = useBookedDates(collectionName);

  let markedDates = { ...bookedDates };


  if (collectionName === "Flower Offer") {
    if (wholeWeek) {
      // Mark the whole week
      const start = startOfWeek(selectedDate, { weekStartsOn: 1 });
      const end = endOfWeek(selectedDate, { weekStartsOn: 1 });
      for (let d = start; d <= end; d = addDays(d, 1)) {
        const dateStr = format(d, "yyyy-MM-dd");
        markedDates[dateStr] = {
          selected: true,
          selectedColor: "#c57a32",
          ...(bookedDates[dateStr] || {}),
        };
      }
    } else {
      // Mark all individually selected dates
      Object.keys(selectedDates).forEach(dateStr => {
        markedDates[dateStr] = {
          selected: true,
          selectedColor: "#c57a32",
          ...(bookedDates[dateStr] || {}),
        };
      });
    }
  } else {
    // Default single date selection for other collections
    markedDates[selectedDate.toISOString().split("T")[0]] = {
      selected: true,
      selectedColor: "#c57a32",
      ...(bookedDates[selectedDate.toISOString().split("T")[0]] || {}),
    };
  }

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(colorAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: false,
        }),
        Animated.timing(colorAnim, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [colorAnim]);

  const animatedColor = colorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#c57a32", "#403f2b"],
  });

  const selectedVariant =
    Object.entries(selectedProductOptions).length > 0
      ? product.variants?.find((variant) =>
        Object.entries(selectedProductOptions).every(
          ([key, value]) => variant.choices[key] === value
        )
      )
      : product.variants?.[0]; // fallback to first variant

  console.log("selectedVariant>>>>>>>>>", selectedVariant);

  const description = product?.description ?? "";
  const price = product?.price?.formatted?.discountedPrice ?? "";

  const buyNowMutation = useMutation(
    async (quantity) => {
      console.log("🛒 Starting Buy Now flow...");

      // 1. Clear the current cart
      let currentCart;
      try {
        currentCart = await wixCient.currentCart.getCurrentCart();
        console.log("Current cart before clearing:", currentCart);
      } catch (e) {
        if (e?.message?.includes("OWNED_CART_NOT_FOUND")) {
          console.log("No existing cart found. Proceeding to add item.");
          currentCart = null;
        } else {
          throw e; // re-throw for other errors
        }
      }

      if (currentCart?.lineItems?.length > 0) {
        await wixCient.currentCart.removeLineItemsFromCurrentCart(
          currentCart.lineItems.map(item => item._id)
        );
        console.log("✅ Cleared cart line items");
      } else {
        console.log("ℹ️ Cart already empty or no cart");
      }

      function cartCatalogReference(product, selectedVariant, selectedProductOptions, customFields) {
        const baseOptions = product.manageVariants
          ? { variantId: selectedVariant?._id }
          : { ...selectedProductOptions };

        return {
          catalogItemId: product._id,
          appId: "215238eb-22a5-4c36-9e7b-e7c08025e04e",
          options: {
            ...baseOptions,
            // Convert Date object to YYYY-MM-DD string
            customTextFields: {
              "Preferred Date(DD/MM/YYYY)": customFields.selectedDate,
              "Preferred Time(Morning, Afternoon or Evening)": customFields.selectedTimeSlot
            }
          },
        };
      }


      let catRef = cartCatalogReference(
        product,
        selectedVariant,
        selectedProductOptions,
        {
          selectedDate,
          selectedTimeSlot,
        }
      );

      console.log("Catalog Reference for Add to Cart item:", catRef);

      const item = {
        quantity,
        catalogReference: catRef,

      };

      console.log("Adding item to cart:", item);

      // Add to cart via SDK
      let cartResponse;
      try {
        cartResponse = await wixCient.currentCart.addToCurrentCart({
          lineItems: [item],
        });
        console.log("✅ Cart after adding item:", cartResponse);
      } catch (err) {
        console.error("❌ Failed to add item to cart:", err);
        throw err;
      }

      navigation.navigate(Routes.Cart);

      return cartResponse;
    },

    {
      onSuccess: (result, variables, context) => {
        // Invalidate the cart query so it refetches when navigating to Cart
        queryClient.invalidateQueries(["currentCart"]);
        console.log("✅ Checkout started successfully", result.cart);
      },
      onError: (err) => {
        console.error("❌ Buy Now flow failed:", err);
      },
    },
  );

  const addToCurrentCartMutation = useMutation(
    async (quantity) => {
      console.log("🛒 Starting Add to Cart flow...");

      function cartCatalogReference(product, selectedVariant, selectedProductOptions, customFields) {
        const baseOptions = product.manageVariants
          ? { variantId: selectedVariant?._id }
          : { ...selectedProductOptions };

        return {
          catalogItemId: product._id,
          appId: "215238eb-22a5-4c36-9e7b-e7c08025e04e",
          options: {
            ...baseOptions,
            // Convert Date object to YYYY-MM-DD string
            customTextFields: {
              "Preferred Date(DD/MM/YYYY)": customFields.selectedDate,
              "Preferred Time(Morning, Afternoon or Evening)": customFields.selectedTimeSlot
            }
          },
        };
      }


      let catRef = cartCatalogReference(
        product,
        selectedVariant,
        selectedProductOptions,
        {
          selectedDate,
          selectedTimeSlot,
        }
      );

      console.log("Catalog Reference for Add to Cart item:", catRef);

      const item = {
        quantity,
        catalogReference: catRef,
      };

      console.log("Adding item to cart:", item);

      // Add to cart via SDK
      let response;
      try {
        response = await wixCient.currentCart.addToCurrentCart({
          lineItems: [item],
        });
        console.log("✅ Cart after adding item:", response);
      } catch (err) {
        console.error("❌ Failed to add item to cart:", err);
        throw err;
      }

      // Save to CMS (optional)
      // if (response.cart && response.cart._id) {
      //   console.log("Saving cartId to CMS:", response.cart._id);
      //   try {
      //     await addToOrderDetailsCMS({
      //       ...item.customData.customFields,
      //       cartId: response.cart._id,
      //       status: "pending",
      //     });
      //     console.log("✅ Saved cart details to CMS");
      //   } catch (cmsErr) {
      //     console.error("⚠️ Failed to save cart details to CMS:", cmsErr);
      //   }
      // } else {
      //   console.warn("⚠️ No cart ID returned after adding item!");
      // }

      return response;
    },
    {
      onSuccess: (response) => {
        console.log("✅ Item added to cart successfully", response);
        queryClient.setQueryData(["currentCart"], response.cart);
        setAddToCartSnackBarVisible(true);
      },
      onError: (err) => {
        console.error("❌ Add to Cart flow failed:", err);
      },
    },
  );



  const inStock = productInStock(product, selectedVariant, requestedQuantity);
  const allProductOptionsSelected = (product.productOptions ?? []).every(
    (productOption) => productOption.name in selectedProductOptions,
  );

  const canBeAddedToCart = inStock && allProductOptionsSelected;

  const isLangarSeva = collectionName?.trim().toLowerCase() === "langar seva";

  function validateFields() {
    if (!allProductOptionsSelected) {
      setValidationError("Please select all product options.");
      return false;
    }
    if (!inStock) {
      setValidationError("Requested quantity is out of stock.");
      return false;
    }
    if (requestedQuantity < 1 || requestedQuantity > 5) {
      setValidationError("Quantity must be between 1 and 5.");
      return false;
    }
    if (collectionName === "Flower Offer" && Object.keys(selectedDates).length === 0 && !wholeWeek) {
      setValidationError("Please select at least one date for Flower Offer.");
      return false;
    }
    if (!selectedDate || isNaN(selectedDate.getTime())) {
      setValidationError("Please select a valid date.");
      return false;
    }
    if (collectionName === "Pooja Booking" && !selectedTimeSlot) {
      setValidationError("Please select a time slot.");
      return false;
    }
    if (collectionName === "Pooja Booking" && !poojaLocation) {
      setValidationError("Please select a pooja location.");
      return false;
    }
    setValidationError("");
    return true;
  }

  return (
    <SimpleContainer
      navigation={navigation}
      title={collectionName}
      backIcon={true}
    >
      <ScrollView
        keyboardShouldPersistTaps="always"
        alwaysBounceVertical={false}
        showsVerticalScrollIndicator={false}
        styles={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.backContainer}>
          <Pressable
            onPress={() => {
              console.log("Back button pressed: navigating to Store > Collections");
              // navigation.navigate("Store", { screen: "Collections" });
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [
                    { name: "Store", state: { routes: [{ name: "Collection" }] } },
                  ],
                })
              );
            }}
            style={styles.backButton}
          >
            <IconButton
              icon={"chevron-left"}
              onPress={() => {
                console.log("Back button pressed: navigating to Store >>>> Collections");
                // navigation.navigate("Store", { screen: "Collections" });
                navigation.dispatch(
                  CommonActions.reset({
                    index: 0,
                    routes: [
                      { name: "Store", state: { routes: [{ name: "Collection" }] } },
                    ],
                  })
                );
              }}
            />
            <Text style={styles.backButtonText}>Back To {collectionName}</Text>
          </Pressable>
        </View>

        <Card style={styles.card} mode={"elevated"} elevation={0}>
          <WixMediaImage
            media={product.media.mainMedia.image.url}
            height={400}
            width={300}
          >
            {({ url }) => (
              <Card.Cover source={{ uri: url }} style={styles.cardImage} />
            )}
          </WixMediaImage>
          {selectedVariant?.variant?.sku && (
            <Card.Title
              title={""}
              subtitle={`SKU: ${selectedVariant?.variant?.sku}`}
              subtitleStyle={styles.productSku}
            />
          )}
          {product.productOptions.map((productOption) => (
            <View style={styles.variantsContainer}>
              <Dropdown
                label={productOption.name}
                options={productOption.choices.map((choice) => ({
                  label: choice.description,
                  value: choice.description,
                }))}
                value={selectedProductOptions[productOption.name]}
                onSelect={(value) => {
                  setSelectedProductOptions((selectedProductOptions) => {
                    const newSelectedProductOptions = {
                      ...selectedProductOptions,
                      [productOption.name]: value,
                    };
                    if (typeof value === "undefined") {
                      delete newSelectedProductOptions[productOption.name];
                    }
                    return newSelectedProductOptions;
                  });
                }}
                mode="outlined"
              />
            </View>
          ))}

          <View style={{ paddingHorizontal: 15, paddingTop: 5, paddingBottom: 2 }}>
            <Text style={styles.productTitle}>{product.name}</Text>
            <Text
              style={{
                fontSize: 20,
                color: "#a05a1f",
                fontWeight: "bold",
                fontFamily: "Arial",
                marginBottom: 4,
                textAlign: "left",
              }}
            >
              {selectedVariant?.variant?.convertedPriceData?.formatted?.discountedPrice ||
                product.convertedPriceData?.formatted?.price ||
                ""}
            </Text>
            <View style={{ marginTop: 2 }}>
              {!showFullDescription ? (
                <>
                  <RenderHtml
                    contentWidth={width}
                    source={{ html: product.description }}
                    baseStyle={{
                      fontSize: 15,
                      color: "#685334ff",
                      fontFamily: "Arial",
                      textAlign: "left",
                      fontWeight: "bold",
                      lineHeight: 20,
                    }}
                    tagsStyles={{
                      p: { margin: 0 }, // remove extra paragraph spacing
                    }}
                    defaultTextProps={{
                      numberOfLines: 2,
                      ellipsizeMode: "tail",
                    }}
                  />

                  {product.description?.length > 60 && (
                    <Text
                      style={{
                        color: "#c57a32",
                        fontWeight: "bold",
                        marginTop: 2,
                        fontSize: 15,
                        fontFamily: "Arial",
                        textAlign: "left",
                      }}
                      onPress={() => setShowFullDescription(true)}
                    >
                      Read more
                    </Text>
                  )}
                </>
              ) : (
                <>
                  <RenderHtml
                    contentWidth={width}
                    source={{ html: product.description }}
                    baseStyle={{
                      fontSize: 15,
                      color: "#685334ff",
                      fontFamily: "Arial",
                      textAlign: "left",
                      fontWeight: "bold",
                      lineHeight: 20,
                    }}
                    tagsStyles={{
                      p: { margin: 0 },
                    }}
                  />

                  <Text
                    style={{
                      color: "#c57a32",
                      fontWeight: "bold",
                      marginTop: 2,
                      fontSize: 15,
                      textAlign: "left",
                    }}
                    onPress={() => setShowFullDescription(false)}
                  >
                    Show less
                  </Text>
                </>
              )}
            </View>

          </View>

          <Card.Content>
            <View style={styles.flexJustifyStart}>
              {!allProductOptionsSelected ? (
                <Text style={{ color: "#B22D1D" }}>
                  Please select all product options
                </Text>
              ) : !inStock ? (
                <Text style={{ color: "#B22D1D" }}>Out of Stock</Text>
              ) : (
                <>
                  {collectionName === "Aarti Sponser" && (
                    <View
                      style={{
                        marginBottom: 14,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#fffbe7",
                        borderRadius: 12,
                        padding: 8,
                        shadowColor: "#c57a32",
                        shadowOpacity: 0.4,
                        shadowRadius: 8,
                        shadowOffset: { width: 0, height: 2 },
                        elevation: 4,
                      }}
                    >
                      <Animated.Text
                        style={{
                          color: animatedColor,
                          fontWeight: "bold",
                          fontSize: 18,
                          textShadowColor: "#fac991",
                          textShadowOffset: { width: 0, height: 2 },
                          textShadowRadius: 8,
                          letterSpacing: 1,
                          textAlign: "center",
                        }}
                      >
                        🪔 Aarti booking only one time a day in the evening 🪔
                      </Animated.Text>
                    </View>
                  )}
                  <Text style={{ fontSize: 16, marginBottom: 6, color: "#403f2b" }}>
                    Quantity (Max 5):
                  </Text>
                  <NumericInput
                    value={requestedQuantity}
                    onChange={(val) => setRequestQuantity(Math.min(val, 5))}
                    min={1}
                    max={5}
                    style={{
                      width: 100,
                      borderColor: "#af5f14ff",
                      borderWidth: 1,
                      borderRadius: 10,
                    }}
                  />
                </>
              )}
            </View>
            {isLangarSeva && (
              <View
                style={{
                  backgroundColor: "rgba(197, 122, 50, 0.2)",
                  borderLeftWidth: 6,
                  borderLeftColor: "rgba(197, 122, 50, 0.8)",
                  padding: 20,
                  marginVertical: 12,
                  borderRadius: 16,
                  shadowColor: "#000",
                  shadowOpacity: 0.1,
                  shadowRadius: 10,
                  shadowOffset: { width: 0, height: 4 },
                }}
              >
                {/* Header Row with Close Icon */}
                <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
                  <Text style={{ fontSize: 32, marginRight: 12 }}>🍛</Text>
                  <Text style={{ fontSize: 18, fontWeight: "bold", color: "#c57a32", flex: 1 }}>
                    Langar Seva Information
                  </Text>
                </View>

                {/* Langar Description */}
                <Text
                  style={{
                    fontSize: 16,
                    color: "#5d4037",
                    marginBottom: 16,
                    lineHeight: 22,
                  }}
                >
                  The Langar meal includes:{" "}
                  <Text style={{ fontWeight: "600" }}>
                    Mixed Pulao, Raita, Achar, and Fresh Salad.
                  </Text>
                  <Text
                    style={{
                      fontSize: 15,
                      color: "#8a4c12ff",
                      marginBottom: 8,
                      lineHeight: 22,
                      fontStyle: "italic",
                    }}
                  >
                    Langar meal to be served in evening except Sunday.{"\n"}
                    Sunday langar meal to be available in morning and evening.
                  </Text>
                </Text>
              </View>
            )}


            <Card
              style={{
                marginVertical: 10,
                backgroundColor: "#fffbe7",
                borderRadius: 14,
                padding: 16,
                elevation: 3,
                shadowColor: "#fac991ff",
                shadowOpacity: 0.10,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 2 },
              }}
            >
              <View style={{ marginVertical: 16 }}>
                <View style={{ marginBottom: 10 }}>
                  <Text style={{ fontSize: 16, marginBottom: 6, color: "#403f2b" }}>
                    Select Date:
                  </Text>
                  <TouchableOpacity
                    onPress={() => setCalendarVisible(true)}
                    style={{
                      borderWidth: 1,
                      borderColor: "#c57a32",
                      borderRadius: 8,
                      padding: 10,
                      backgroundColor: "#fffbe7",
                      marginBottom: 10,
                    }}
                  >
                    <Text style={{ fontSize: 15, color: "#403f2b" }}>
                      {selectedDate.toDateString()}
                    </Text>
                  </TouchableOpacity>
                  <Modal
                    visible={calendarVisible}
                    transparent={true}
                    animationType="fade"
                    onRequestClose={() => setCalendarVisible(false)}
                  >
                    <View style={{
                      flex: 1,
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: "rgba(0,0,0,0.5)"
                    }}>
                      <View style={{
                        backgroundColor: "#fdf4ddff",
                        borderRadius: 12,
                        padding: 16,
                        width: "90%",
                        elevation: 6,
                      }}>
                        <Calendar
                          markedDates={markedDates}
                          onDayPress={day => {
                            if (collectionName === "Flower Offer" && !wholeWeek) {
                              setSelectedDates(prev => {
                                const newDates = { ...prev };
                                if (newDates[day.dateString]) {
                                  delete newDates[day.dateString];
                                } else {
                                  newDates[day.dateString] = true;
                                }
                                return newDates;
                              });
                            } else {
                              setSelectedDate(new Date(day.dateString));
                            }
                          }}
                        />
                        <Button
                          mode="contained"
                          onPress={() => setCalendarVisible(false)}
                          style={{ marginTop: 12, backgroundColor: "#c57a32" }}
                        >
                          Close
                        </Button>
                      </View>
                    </View>
                  </Modal>
                </View>

                {collectionName === "Flower Offer" && !wholeWeek && Object.keys(selectedDates).length > 0 && (
                  <View
                    style={{
                      marginBottom: 5,
                      backgroundColor: "#fffbe7",
                      borderRadius: 14,
                      padding: 1,
                      shadowColor: "#fac991ff",
                      shadowOpacity: 0.10,
                      shadowRadius: 8,
                      shadowOffset: { width: 0, height: 2 },
                      elevation: 2,
                      alignItems: "flex-start",
                    }}
                  >
                    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
                      <Text style={{ fontSize: 20, marginRight: 8 }}>🌸</Text>
                      <Text style={{ color: "#c57a32", fontWeight: "bold", fontSize: 16 }}>
                        Booking Dates for Flowers:
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                      {Object.keys(selectedDates).map(dateStr => (
                        <View
                          key={dateStr}
                          style={{
                            backgroundColor: "#c57a32",
                            borderRadius: 16,
                            paddingVertical: 4,
                            paddingHorizontal: 12,
                            margin: 4,
                          }}
                        >
                          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 14 }}>
                            {dateStr}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                {collectionName === "Pooja Booking" && (
                  <View style={{ marginBottom: 10 }}>
                    <Text style={{ fontSize: 16, marginBottom: 6, color: "#403f2b" }}>
                      Select Time:
                    </Text>
                    <Dropdown
                      label="Time Slot"
                      options={[
                        // { label: "Morning (6am-10am)", value: "Morning" },
                        // { label: "Afternoon (11am-3pm)", value: "Afternoon" },
                        { label: "Evening (4pm-8pm)", value: "Evening" },
                      ]}
                      value={selectedTimeSlot}
                      onSelect={setSelectedTimeSlot}
                      mode="outlined"
                    />
                    {/* Pooja Location Dropdown */}
                    <Text style={{ fontSize: 16, marginBottom: 6, color: "#403f2b" }}>
                      Pooja Location:
                    </Text>
                    <Dropdown
                      label="Location"
                      options={[
                        { label: "Home", value: "Home" },
                        { label: "Mandir", value: "Mandir" },
                      ]}
                      value={poojaLocation}
                      onSelect={setPoojaLocation}
                      mode="outlined"
                    />

                    {/* Conditional Info based on Location */}
                    {poojaLocation === "Mandir" ? (
                      <View
                        style={{
                          marginTop: 10,
                          shadowColor: "#c57a32",
                          shadowOffset: { width: 0, height: 2 },
                        }}
                      >
                        <Animated.Text
                          style={{
                            color: animatedColor,
                            fontSize: 15,
                            textShadowColor: "#fac991",
                            textShadowOffset: { width: 0, height: 2 },
                            textShadowRadius: 8,
                            textAlign: "left",
                          }}
                        >
                          We provide Pandit ji and Pooja Samagari. You have to bring Flower and Parshad.
                        </Animated.Text>
                      </View>
                    ) : (
                      <View
                        style={{
                          marginTop: 10,
                          shadowColor: "#c57a32",
                          shadowOffset: { width: 0, height: 2 },
                        }}
                      >
                        <Animated.Text
                          style={{
                            color: animatedColor,
                            fontSize: 15,
                            textShadowColor: "#fac991",
                            textShadowOffset: { width: 0, height: 2 },
                            textShadowRadius: 8,
                            textAlign: "left",
                          }}
                        >
                          We provide Pandit ji. You have to bring Pooja Samagari, Flower and Parshad.
                        </Animated.Text>
                      </View>
                    )}
                  </View>
                )}
                {/* Group Booking Section */}
                <View style={{ marginTop: 10 }}>
                  <TouchableOpacity
                    style={{
                      backgroundColor: groupBooking ? "#c57a32" : "#fffbe7",
                      borderRadius: 8,
                      padding: 10,
                      borderWidth: 1,
                      borderColor: "#c57a32",
                      marginBottom: 6,
                    }}
                    onPress={() => setGroupBooking(!groupBooking)}
                  >
                    <Text style={{ color: groupBooking ? "#fff" : "#c57a32", fontWeight: "bold" }}>
                      {groupBooking ? "Group Booking Selected" : "Book for Group"}
                    </Text>
                  </TouchableOpacity>
                  {groupBooking && (
                    <View style={{ marginTop: 4 }}>
                      <Text style={{ color: "#403f2b", fontSize: 15 }}>
                        For group booking call: <Text style={{ color: "#c57a32", fontWeight: "bold" }}>+91-9876543210</Text>
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </Card>

            {validationError ? (
              <Text style={{ color: "#B22D1D", marginVertical: 8, fontWeight: "bold" }}>
                {validationError}
              </Text>
            ) : null}

            <Button
              mode="contained"
              onPress={() => {
                if (validateFields()) {
                  addToCurrentCartMutation.mutateAsync(requestedQuantity);
                }
              }}
              loading={addToCurrentCartMutation.isLoading}
              style={[
                styles.flexGrow1Button,
                {
                  backgroundColor: !canBeAddedToCart
                    ? theme.colors.surfaceDisabled
                    : "#403f2a",
                },
              ]}
              buttonColor={theme.colors.secondary}
              disabled={!canBeAddedToCart}
            >
              Add to Cart
            </Button>
            <Button
              mode="contained"
              onPress={() => {
                if (validateFields()) {
                  buyNowMutation.mutateAsync(requestedQuantity);
                }
              }}
              loading={buyNowMutation.isLoading}
              style={[
                styles.flexGrow1Button,
                {
                  // backgroundColor: "transparent",
                  borderColor: !canBeAddedToCart
                    ? theme.colors.surfaceDisabled
                    : "#403f2a",
                  marginTop: 0,
                },
              ]}
              icon={"shopping-outline"}
              textColor={theme.colors.surface}
              contentStyle={{
                backgroundColor: canBeAddedToCart
                  ? theme.colors.secondary
                  : theme.colors.surfaceVariant,
              }}
              disabled={!canBeAddedToCart}
            >
              Buy Now
            </Button>
          </Card.Content>
        </Card>

        {product.additionalInfoSections.map((section) => (
          <List.Accordion
            title={section.title}
            key={section.title}
            style={{ paddingHorizontal: 20, backgroundColor: "#fdfbef" }}
            right={(props) => (
              <IconButton
                icon={`${props.isExpanded ? "minus" : "plus"}`}
                {...props}
              />
            )}
            titleStyle={{ fontSize: 20, fontFamily: "Arial" }}
          >
            <RenderHtml
              contentWidth={width}
              baseStyle={{ paddingHorizontal: 35 }}
              source={{ html: section.description ?? "" }}
            />
          </List.Accordion>
        ))}

        <Portal>
          <Snackbar
            visible={addToCartSnackBarVisible}
            onDismiss={() => setAddToCartSnackBarVisible(false)}
            style={{ backgroundColor: "#FDFBEF" }}
            action={{
              label: "View Cart",
              labelStyle: { color: "#403F2B" },
              onPress: () => {
                navigation.navigate(Routes.Cart);
              },
            }}
            label
            duration={5000}
          >
            <Text style={{ color: "#403F2B" }}>Added to Cart</Text>
          </Snackbar>
        </Portal>
      </ScrollView>
    </SimpleContainer>
  );
}



function productInStock(product, selectedVariant, requestedQuantity) {
  console.log("🔍 Checking product stock...");
  console.log("Product:", product);
  console.log("Selected Variant:", selectedVariant);
  console.log("Requested Quantity:", requestedQuantity);

  if (product.stock.inventoryStatus === products.InventoryStatus.OUT_OF_STOCK) {
    console.log("❌ Product is out of stock.", products.InventoryStatus);
    return false;
  }

  if (!product.manageVariants) {
    console.log("✅ Product does not manage variants. In stock.");
    return true;
  }

  if (!selectedVariant) {
    console.log("❌ No variant selected.");
    return false;
  }

  console.log("Variant Stock Status:", selectedVariant.stock.inStock);
  console.log("Variant Stock Quantity:", selectedVariant.stock.quantity);

  const isInStock =
    selectedVariant.stock.inStock ||
    selectedVariant.stock.quantity >= requestedQuantity;

  if (isInStock) {
    console.log("✅ Variant is in stock and meets the requested quantity.");
  } else {
    console.log("❌ Variant is either out of stock or does not meet the requested quantity.");
  }

  return isInStock;
}

// return true;

