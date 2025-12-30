import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  useColorScheme,
  TextInput,
  ActivityIndicator,
  ScrollView,
  ToastAndroid,
} from "react-native";
import axios from "axios";
import { Ip } from "../../constants";
import { getToken } from "../components/colors/AuthFunctions";
import { getProducts } from "../services/ProductsApi";
import { getCategories } from "../services/Categories";
import Colors from "../components/colors/Colors";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
const HomeScreen = ({ navigation, cart, setCart }) => {
  const [products, setProducts] = useState([]);
  const [productCategories, setProductCategories] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [filterOption, setFilterOption] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const colorScheme = useColorScheme();
  const data = ["Apple", "Mango", "Onion", "Banana"];
  const itemsCategories = [
    {
      id: 1,
      name: "Jewellery",
      image: require("../assets/images/jewellery.png"),
    },
    {
      id: 2,
      name: "Electronics",
      image: require("../assets/images/electronics.png"),
    },
    {
      id: 3,
      name: "Men,s",
      image: require("../assets/images/mensClothes.png"),
    },
    {
      id: 4,
      name: "Women,s",
      image: require("../assets/images/womensClothes.png"),
    },
  ];
  useEffect(() => {
    if (searchText.trim() === "") {
      getProducts(); // If search is empty, fetch all
    }
  });
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const data = await getProducts();
        console.log("Products data:", data);
        setProducts(data);
        setFilteredData(data); // Set the initial filtered data to all products
      } catch (error) {
        ToastAndroid.show(error, ToastAndroid.SHORT);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      // setIsLoading(true);
      const data = await getCategories();
      setProductCategories(data);
    };
    fetchCategories();
  }, []);
  const isLoggedIn = async () => {
    const token = await getToken();
    if (token) {
      return true;
    }
    return false;
  };
  const addToCart = async (product) => {
    const LoggedIn = await isLoggedIn();
    if (!LoggedIn) {
      console.log(LoggedIn);
      navigation.navigate("AuthStack", { screen: "Login" });
      ToastAndroid.show("Please Login First", ToastAndroid.SHORT);
      return;
    }

    const {
      name,
      actual_price,
      Discount,
      Product_url,
      image_url,
      description,
      features,
      ratings,
      no_of_ratings,
      sub_category,
      brand,
    } = product;
    const quantity = 1;
    try {
      setIsLoading(true);
      const token = await getToken();

      const res = await axios.post(
        `http://${Ip}/cart/add`,
        {
          name,
          actual_price,
          Discount,
          Product_url,
          image_url,
          description,
          features,
          ratings,
          no_of_ratings,
          sub_category,
          brand,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // console.log(res);
      if (res.status == 200) {
        const item = res.data;
        setCart([...cart, item]);
        ToastAndroid.show("Successfully Added", ToastAndroid.SHORT);

        // const to = await saveToken(res.data);
        console.log(res.data); // Handle response data
        // navigation.navigate("HomeScreen");
      }

      // const sv = await getToken();
      // console.log("sved tken is:", sv);
    } catch (error) {
      ToastAndroid.show(
        error.response?.data || error.message,
        ToastAndroid.SHORT
      );
    } finally {
      setIsLoading(false);
    }
  };
  const searchProducts = async (query) => {
    // const [isLoading, setIsLoading] = useState(true);
    try {
      console.log("Searching :", query);
      const token = await getToken();
      console.log("Token22222:");
      // const response = await axios.get(`http://${Ip}/product/search/${query}`);
      const response = await axios.get(`http://${Ip}/product/search/${query}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Response", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    } finally {
      // setIsLoading(false);
    }
    // getProducts();
  };
  const handleSearch = async (text) => {
    console.log("Search text:", text);
    setSearchText(text);

    // If the search text is empty, reset the filtered data to all products
    if (text === "") {
      setFilteredData(products);
      return;
    }
    try {
      console.log("Searching for products with text:", text);
      const { best, cold } = await searchProducts(text);
      // const { best, cold } = await searchedProducts();
      console.log("Best products:", best);
      console.log("Cold products:", cold);

      const allProducts = best.concat(cold);
      const updatedProducts = allProducts.map((product, index) => ({
        ...product,
        _id: index + 1, // example: add a rank number
      }));

      console.log("All products:", updatedProducts);

      // console.log("All products:", allProducts);
      // console.log("All products:", allProducts);
      setFilteredData(updatedProducts);

      setProducts(updatedProducts); // Update the filtered data state
    } catch (error) {
      console.error("Search failed:", error);
      setFilteredData([]); // Optionally clear the filtered data on error
    }
    // Filter the data based on the search text
    // const searchedProducts = await searchProducts(text);
    // console.log("searched products:", searchedProducts, "Searched");
    // Update the filtered data state;
    // setProducts(searchedProducts);
  };
  const applyFilter = (option) => {
    let dataToSort = [...(filteredData.length > 0 ? filteredData : products)];

    if (option === "lowToHigh") {
      dataToSort.sort((a, b) => a.price - b.price);
    } else if (option === "highToLow") {
      dataToSort.sort((a, b) => b.price - a.price);
    } else if (option === "rating") {
      dataToSort.sort((a, b) => {
        const ratingA = a.rating?.rate ?? 0;
        const ratingB = b.rating?.rate ?? 0;
        return ratingB - ratingA;
      });
    }

    setFilterOption(option);
    setFilteredData(dataToSort);
    setShowFilterOptions(false);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={() => navigation.navigate("ProductScreen", { product: item })}>
        <Image
          source={{ uri: item.image_url }} // Use the image URL from the API
          style={styles.productImage}
        />
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>Price:{item.actual_price} Ksh</Text>
        <Text style={styles.productName}>Discount:{item.Discount}</Text>
        {/* <Text style={styles.productName}>
          Product Detail:{item.product_details}
        </Text> */}
        {/* <Text style={styles.productName}>Key Features:{item.key_features}</Text> */}
        <Text style={styles.productName}>Rating:{item.ratings}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.cartAdd}
        onPress={
          () => addToCart(item)

          // quantity: 1,
        }>
        <Icon name="cart-plus" size={30} color="red" />
      </TouchableOpacity>
    </View>
  );

  // const categories = ({ item }) => (
  //   <View style={styles.categoriesView}>
  //     <TouchableOpacity
  //     // onPress={() => navigation.navigate("ProductScreen", { product: item })}
  //     >
  //       <Image
  //         source={item.image} // Use the image URL from the API
  //         style={styles.categoriesImage}
  //       />

  //       <Text style={styles.categoriesProductName}>
  //         {item.name}
  //         {/* name */}
  //       </Text>
  //     </TouchableOpacity>
  //   </View>
  // );

  return (
    <>
      <View style={styles.container}>
        <StatusBar
          barStyle={"dark-content"}
          backgroundColor="rgba(5,4,5,0.4)"
          translucent={true}
        />
        {isLoading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size={"large"} color="#4CAF50" />
            <Text style={styles.loaderText}>Loading...</Text>
          </View>
        ) : (
          <>
            {/* <View style={styles.searchContainer}>
              <TextInput
                placeholder="Search..."
                placeholderTextColor="#000"
                style={styles.searchBar}
                value={searchText}
                onChangeText={handleSearch}
              />
              {searchText.length > 0 && (
                <TouchableOpacity onPress={() => handleSearch("")}>
                  <Icon
                    name="close-circle"
                    size={24}
                    color="gray"
                    style={styles.clearIcon}
                  />
                </TouchableOpacity>
              )}
            </View> */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 10,
              }}>
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#fff",
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor: "#000",
                }}>
                <TextInput
                  placeholder="Search...."
                  placeholderTextColor={"#000"}
                  style={[styles.searchBar, { flex: 1, borderWidth: 0 }]}
                  value={searchText}
                  onChangeText={setSearchText}
                />
                <TouchableOpacity
                  onPress={() => handleSearch(searchText)}
                  style={{
                    padding: 10,
                    backgroundColor: "#ddd",
                    borderRadius: 20,
                  }}>
                  <Icon name="magnify" size={26} color="#000" />
                </TouchableOpacity>
                {searchText.length > 0 && (
                  <TouchableOpacity onPress={() => handleSearch("")}>
                    <Icon
                      name="close-circle"
                      size={24}
                      color="gray"
                      style={{ marginRight: 10 }}
                    />
                  </TouchableOpacity>
                )}
              </View>
              {/* <TouchableOpacity
                onPress={() => setShowFilterOptions(!showFilterOptions)}
                style={styles.filterButton}>
                <Icon name="filter-variant" size={26} color="#000" />
              </TouchableOpacity> */}
            </View>
            {/* {showFilterOptions && (
              <View style={styles.filterMenu}>
                <TouchableOpacity onPress={() => applyFilter("lowToHigh")}>
                  <Text>Price: Low to High</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => applyFilter("highToLow")}>
                  <Text>Price: High to Low</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => applyFilter("rating")}>
                  <Text>Rating</Text>
                </TouchableOpacity>
              </View>
            )} */}

            {/* <TextInput
              // ref="searchBar"
              placeholder="Search...."
              placeholderTextColor={"#000"}
              style={styles.searchBar}
              value={searchText}
              onChangeText={handleSearch}
              // <Icon name="magnify" size={20} color="#000" />
            /> */}
            {/* <Text style={{ color: "#000", fontSize: 20 }}>Categories</Text> */}
            {/* <ScrollView style={styles.categories} horizontal={true}> */}
            {/* <FlatList
              data={itemsCategories}
              horizontal={true}
              renderItem={categories}
              keyExtractor={(item) => item.id.toString()}
            />
            {filteredData.length === 0 && searchText.length > 0 && (
              <Text
                style={{ color: "gray", textAlign: "center", marginTop: 20 }}>
                No products found.
              </Text>
            )} */}

            {/* </ScrollView> */}
            {/* <Text style={{ color: "#000", fontSize: 20 }}>
              SHOP BEST SELLERS
            </Text> */}
            <FlatList
              data={filteredData.length > 0 ? filteredData : products}
              renderItem={renderItem}
              numColumns={2}
              keyExtractor={(item) => item._id.toString()}
            />
          </>
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: Colors.backgroundColorLight,
    justifyContent: "center",
    // backgroundColor: "black",
  },
  // searchContainer: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   borderWidth: 1,
  //   borderColor: "#000",
  //   borderRadius: 20,
  //   paddingHorizontal: 10,
  //   marginBottom: 10,
  //   backgroundColor: "#fff",
  // },
  filterButton: {
    marginLeft: 10,
    padding: 10,
    backgroundColor: "#ddd",
    borderRadius: 20,
  },
  filterMenu: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    marginBottom: 10,
  },
  searchBar: {
    flex: 1,
    height: 40,
    color: "#000",
  },
  clearIcon: {
    marginLeft: 8,
  },
  loaderContainer: {
    width: 120,
    height: 120,
    backgroundColor: "#fff",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    elevation: 5,
    alignSelf: "center",
    // alignContent: "center",
  },
  loaderText: {
    fontSize: 18,
  },
  // searchBar: {
  //   height: 40,
  //   width: "auto",
  //   borderWidth: 1,
  //   borderColor: "#000",
  //   padding: 10,
  //   justifyContent: "center",
  //   alignItems: "center",
  //   borderRadius: 20,
  //   color: "#000",
  // },
  // categories: {
  //   padding: 4,
  //   // flexDirection: "row",
  //   height: "45%",
  //   width: "100%",
  // },
  categoriesView: {
    // flex: 1,
    flexDirection: "row",
    margin: 5,
    // padding: 4,
    // flexDirection: "row",
    // height: 98,
    // width: 98,
    // padding: 10,
    width: 100,
    height: 250,
    // borderWidth: 1,
    // borderColor: "#ccc",
    // backgroundColor: "white",
    // borderRadius: 125,
  },
  categoriesImage: {
    width: 98,
    height: 98,
    // margin: 2,
    borderRadius: 47,
    alignSelf: "center",
    // justifyContent: "center",
  },
  categoriesProductName: {
    fontSize: 18,
    fontWeight: "bold",
    alignSelf: "center",
  },
  card: {
    margin: 5,
    paddingTop: 0,
    padding: 10,
    width: "47%",
    height: "auto",
    // borderWidth: 1,
    // borderColor: "#000",
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 7,
    // justifyContent: "center",
    // alignItems: "center",
  },
  cartAdd: {
    // position: "fixed",
    alignSelf: "flex-end",
    alignItems: "flex-end",
    alignContent: "flex-end",
    justifyContent: "flex-end",
    borderRadius: 5,
    borderWidth: 1,
  },
  productName: {
    fontSize: 10,
    fontWeight: "500",
    alignSelf: "center",
  },
  productPrice: {
    fontSize: 16,
    color: "#5392F0",
    alignSelf: "center",
  },
  productImage: {
    width: 154,
    height: 150,
    // marginRight: 2,
    borderRadius: 8,
    alignSelf: "center",
  },
});

export default HomeScreen;
