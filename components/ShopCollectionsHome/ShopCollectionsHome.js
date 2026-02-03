// import { useQuery } from "@tanstack/react-query";
// import { useRef } from "react";
// import {
//   Dimensions,
//   Image,
//   Pressable,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { IconButton } from "react-native-paper";
// import Carousel from "react-native-reanimated-carousel";
// import { WixMediaImage } from "../../WixMediaImage";
// import { wixCient } from "../../authentication/wixClient";
// import { data as StaticCollectionsData } from "../../data/staticCollectionsData/data";
// import { data as StaticProductsData } from "../../data/staticdProductsData/data";
// import Routes from "../../routes/routes";
// import { styles } from "../../styles/home/shop-collection/shop-collection";
// import { ImageCard } from "../Cards/ImageCard";
// import { ErrorView } from "../ErrorView/ErrorView";
// import { LoadingIndicator } from "../LoadingIndicator/LoadingIndicator";

// const screenWidth = Dimensions.get("window").width;

// export const ShopCollectionsHome = ({ navigation }) => {
//   const carouselRef = useRef(null);
//   const productsResponse = useQuery(["products"], () =>
//     wixCient.products.queryProducts().find(),
//   );
//   const collectionsResponse = useQuery(["collections"], () =>
//     wixCient.collections.queryCollections().find(),
//   );

//   if (productsResponse.isLoading || collectionsResponse.isLoading) {
//     return <LoadingIndicator />;
//   }

//   if (productsResponse.isError) {
//     return <ErrorView message={productsResponse.error.message} />;
//   }

//   if (collectionsResponse.isError) {
//     return <ErrorView message={collectionsResponse.error.message} />;
//   }

//   const handleNext = () => {
//     carouselRef.current?.next();
//   };
//   const handlePrev = () => {
//     carouselRef.current?.prev();
//   };
//   const shopCollections = [...collectionsResponse.data.items];
//   const preferredCollections =
//     process.env.EXPO_PUBLIC_DISPLAY_COLLECTIONS_SLUGS.split(" ").map((slug) =>
//       slug.toLowerCase(),
//     );
//   const displayedCollections =
//     preferredCollections.length > 0
//       ? shopCollections
//           .filter((collection) =>
//             preferredCollections.includes(collection.slug.toLowerCase()),
//           )
//           .sort(
//             (a, b) =>
//               preferredCollections.indexOf(a.slug.toLowerCase()) -
//               preferredCollections.indexOf(b.slug.toLowerCase()),
//           )
//       : shopCollections.length >= 0
//         ? shopCollections
//             .slice(0, Math.min(3, shopCollections.length))
//             .map((collection) => {
//               switch (collection.slug.toLowerCase()) {
//                 case process.env.EXPO_PUBLIC_NEW_COLLECTION_SLUG:
//                   return shopCollections[4] || collection;
//                 case "all-products":
//                   return shopCollections[3] || collection;
//                 default:
//                   return collection;
//               }
//             })
//         : StaticCollectionsData.items;

//   const newInCollection = shopCollections.find(
//     (collection) =>
//       collection.slug === process.env.EXPO_PUBLIC_NEW_COLLECTION_SLUG,
//   );
//   const newProducts = [...productsResponse.data.items].filter((product) =>
//     product.collectionIds.includes(newInCollection?._id),
//   );
//   const filteredProducts =
//     newProducts.length > 0 ? newProducts : StaticProductsData.items;
//   return (
//     <View style={styles.view}>
//       <Text style={styles.title}>Shop Collections</Text>
//       <View style={styles.collections}>
//         {displayedCollections.map((item, index) => {
//           return (
//             <View
//               key={index}
//               style={{
//                 marginVertical: 10,
//               }}
//             >
//               <Pressable
//                 onPress={() => {
//                   navigation.navigate(Routes.Store, {
//                     screen: Routes.Products,
//                     params: { items: item },
//                   });
//                 }}
//               >
//                 {item.media?.mainMedia?.image?.url ? (
//                   <WixMediaImage
//                     media={item.media.mainMedia.image.url}
//                     width={screenWidth * 0.8}
//                     height={screenWidth * 0.8}
//                   >
//                     {({ url }) => {
//                       return (
//                         <ImageCard
//                           imageSrc={{
//                             uri: url,
//                           }}
//                           title={item.name}
//                         />
//                       );
//                     }}
//                   </WixMediaImage>
//                 ) : (
//                   <ImageCard
//                     imageSrc={require("../../assets/placeHolder.png")}
//                     title={item.name}
//                   />
//                 )}
//               </Pressable>
//             </View>
//           );
//         })}
//       </View>
//       <View style={styles.carouselContainer}>
//         <Text
//           style={[
//             styles.title,
//             {
//               marginTop: 20,
//             },
//           ]}
//         >
//           New In
//         </Text>
//         <Carousel
//           style={{
//             position: "relative",
//           }}
//           loop
//           width={screenWidth * 0.6}
//           height={screenWidth}
//           autoPlay={false}
//           data={filteredProducts}
//           scrollAnimationDuration={1000}
//           ref={carouselRef}
//           renderItem={({ index }) => {
//             return (
//               <View style={styles.carousel}>
//                 <Pressable
//                   onPress={() => {
//                     navigation.navigate(Routes.Store, {
//                       screen: Routes.Product,
//                       params: {
//                         product: filteredProducts[index],
//                         collectionName: filteredProducts[index].name,
//                       },
//                     });
//                   }}
//                 >
//                   <Image
//                     style={styles.carouselImage}
//                     source={{
//                       uri:
//                         filteredProducts[index]?.media?.mainMedia?.image?.url ||
//                         `https://via.placeholder.com/${screenWidth / 2}`,
//                     }}
//                   />
//                   <Text style={styles.carouselTitle}>
//                     {filteredProducts[index].name}
//                   </Text>
//                   <Text style={styles.carouselPrice}>
//                     {
//                       filteredProducts[index].convertedPriceData.formatted
//                         ?.price
//                     }
//                   </Text>
//                 </Pressable>
//               </View>
//             );
//           }}
//         />
//         <View style={styles.indicators}>
//           <TouchableOpacity
//             onPress={handlePrev}
//             style={styles.indicatorButtonLeft}
//           >
//             <IconButton icon={"chevron-left"} size={30} color={"#333"} />
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={handleNext}
//             style={styles.indicatorButtonRight}
//           >
//             <IconButton icon={"chevron-right"} size={30} color={"#333"} />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// };


import { useQuery } from "@tanstack/react-query";
import { useRef, useState } from "react";
import {
  Dimensions,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import { IconButton } from "react-native-paper";
import Carousel from "react-native-reanimated-carousel";
import { wixCient } from "../../authentication/wixClient";
import { data as StaticCollectionsData } from "../../data/staticCollectionsData/data";
import { data as StaticProductsData } from "../../data/staticdProductsData/data";
import Routes from "../../routes/routes";
import { styles as baseStyles } from "../../styles/home/shop-collection/shop-collection";
import { ErrorView } from "../ErrorView/ErrorView";
import { LoadingIndicator } from "../LoadingIndicator/LoadingIndicator";

const screenWidth = Dimensions.get("window").width;
const carouselWidth = Math.round(screenWidth * 0.85);
const imageSize = Math.round(carouselWidth * 0.7);

export const ShopCollectionsHome = ({ navigation }) => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const productsResponse = useQuery(["products"], () =>
    wixCient.products.queryProducts().find(),
  );
  const collectionsResponse = useQuery(["collections"], () =>
    wixCient.collections.queryCollections().find(),
  );

  if (productsResponse.isLoading || collectionsResponse.isLoading) {
    return <LoadingIndicator />;
  }
  if (productsResponse.isError) {
    return <ErrorView message={productsResponse.error.message} />;
  }
  if (collectionsResponse.isError) {
    return <ErrorView message={collectionsResponse.error.message} />;
  }

  const handleNext = () => {
    carouselRef.current?.next();
  };
  const handlePrev = () => {
    carouselRef.current?.prev();
  };

  // --- Recent Products Logic ---
  let allProducts = [...productsResponse.data.items];
  allProducts.sort((a, b) => {
    const aDate = new Date(a.createdDate || a.updatedDate || 0);
    const bDate = new Date(b.createdDate || b.updatedDate || 0);
    return bDate - aDate;
  });
  const recentProducts = allProducts.slice(0, 10).length > 0
    ? allProducts.slice(0, 10)
    : StaticProductsData.items;

  return (
    <View style={baseStyles.view}>
      <View style={localStyles.carouselContainer}>
        <Text style={localStyles.heading}>Get Your Blessings</Text>
        <View style={localStyles.carouselWrapper}>
          <TouchableOpacity onPress={handlePrev} style={localStyles.arrowButton}>
            <IconButton icon="chevron-left" size={32} color="#c57a32" />
          </TouchableOpacity>
          <Carousel
            loop
            ref={carouselRef}
            width={carouselWidth}
            height={imageSize + 70}
            autoPlay={false}
            data={recentProducts}
            scrollAnimationDuration={900}
            snapEnabled
            onSnapToItem={setActiveIndex}
            renderItem={({ index }) => {
              const product = recentProducts[index];
              return (
                <Pressable
                  key={product._id || product.name || index}
                  style={localStyles.card}
                  onPress={() =>
                    navigation.navigate(Routes.Store, {
                      screen: Routes.Product,
                      params: {
                        product,
                        collectionName: product.name || "All Products",
                        cameFrom: Routes.Collections,
                      },
                      // params: { items: { name: "All Products", _id: null } },
                    })
                  }
                >
                  <Image
                    style={localStyles.productImage}
                    source={{
                      uri:
                        product?.media?.mainMedia?.image?.url ||
                        `https://via.placeholder.com/${imageSize}`,
                    }}
                    resizeMode="contain"
                  />
                  <Text style={localStyles.productName} numberOfLines={2}>
                    {product.name}
                  </Text>
                  <Text style={localStyles.productPrice}>
                    {product.convertedPriceData?.formatted?.price}
                  </Text>
                </Pressable>
              );
            }}
          />
          <TouchableOpacity onPress={handleNext} style={localStyles.arrowButton}>
            <IconButton icon="chevron-right" size={32} color="#c57a32" />
          </TouchableOpacity>
        </View>
        <View style={localStyles.indicatorRow}>
          {recentProducts.map((_, idx) => (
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
  );
};

const localStyles = StyleSheet.create({
  carouselContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 24,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#c57a32",
    fontFamily: "Arial",
    marginBottom: 18,
    letterSpacing: 1,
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
     height: imageSize + 60,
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
   borderRadius: 10, // Reduce or set to 0 for no cropping
    backgroundColor: "#f1ede6",
    marginBottom: 8,
    resizeMode: "contain",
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
  productPrice: {
    fontSize: 15,
    color: "#c57a32",
    fontFamily: "Arial",
    fontWeight: "bold",
    textAlign: "center",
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