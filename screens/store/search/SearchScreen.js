import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    FlatList,
    TouchableOpacity,
    Image,
    StyleSheet,
    Dimensions,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import { wixCient } from "../../../authentication/wixClient";
import { LoadingIndicator } from "../../../components/LoadingIndicator/LoadingIndicator";
import { ErrorView } from "../../../components/ErrorView/ErrorView";
import { IconButton } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

const screenWidth = Dimensions.get("window").width;
const CARD_WIDTH = screenWidth / 2 - 28;

export function SearchScreen(props) {
    const navigation = useNavigation();
    const [query, setQuery] = useState("");
    const { data, isLoading, isError, error } = useQuery(["products"], () =>
        wixCient.products.queryProducts().find()
    );

    if (isLoading) return <LoadingIndicator />;
    if (isError) return <ErrorView message={error.message} />;

    const products = data.items.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase())
    );

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() =>
                navigation.navigate("Home", {
                    screen: "Store",
                    params: {
                        screen: "Product",
                        params: {
                            product: item,
                            collectionName: item.name,
                        },
                    },
                })
            }
        >
            <Image
                source={{
                    uri:
                        item.media?.mainMedia?.image?.url ||
                        "https://via.placeholder.com/200",
                }}
                style={styles.image}
            />
            <Text style={styles.name} numberOfLines={2}>
                {item.name}
            </Text>
            <Text style={styles.price}>
                {item.convertedPriceData?.formatted?.price || ""}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <IconButton
                    icon="arrow-left"
                    size={28}
                    onPress={() => navigation.goBack()}
                    style={styles.backIcon}
                />
                <Text style={styles.headerTitle}>Search</Text>
            </View>
            <View style={styles.searchBarContainer}>
                <TextInput
                    style={styles.searchBar}
                    placeholder="Search products..."
                    placeholderTextColor="#aaa"
                    value={query}
                    onChangeText={setQuery}
                    autoFocus
                />
            </View>
            {products.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No products found.</Text>
                </View>
            ) : (
                <FlatList
                    data={products}
                    keyExtractor={(item) => item._id}
                    renderItem={renderItem}
                    numColumns={2}
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FEFBEF",
        paddingTop: 40,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    backIcon: {
        marginRight: 4,
        backgroundColor: "#fff",
        borderRadius: 50,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#c57a32",
        fontFamily: "Arial",
        marginLeft: 8,
    },
    searchBarContainer: {
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    searchBar: {
        backgroundColor: "#fff",
        borderRadius: 12,
        paddingHorizontal: 18,
        paddingVertical: 10,
        fontSize: 16,
        color: "#403f2b",
        borderWidth: 1,
        borderColor: "#fac991ff",
        fontFamily: "Arial",
    },
    list: {
        paddingHorizontal: 8,
        paddingBottom: 20,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        margin: 8,
        padding: 10,
        alignItems: "center",
        width: CARD_WIDTH,
        elevation: 3,
        shadowColor: "#fac991ff",
        shadowOpacity: 0.12,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
    },
    image: {
        width: CARD_WIDTH - 16,
        height: CARD_WIDTH - 16,
        borderRadius: 12,
        marginBottom: 10,
        backgroundColor: "#f1ede6",
    },
    name: {
        fontSize: 15,
        color: "#403f2b",
        fontFamily: "Arial",
        textAlign: "center",
        marginBottom: 4,
    },
    price: {
        fontSize: 14,
        color: "#c57a32",
        fontWeight: "bold",
        fontFamily: "Fraunces-Bold",
        marginBottom: 2,
    },
    emptyContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    emptyText: {
        fontSize: 18,
        color: "#aaa",
        fontFamily: "Arial",
    },
});