// import { StyleSheet, Text, View, Button, TouchableOpacity } from "react-native";
// import React from "react";
// import {
//   NavigationContainer,
//   NavigationIndependentTree,
// } from "@react-navigation/native";
// import Colors from "../components/colors/Colors";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { createDrawerNavigator } from "@react-navigation/drawer";
// import Welcome from "../screens/Welcome";
// import Register from "../screens/Register";
// import Login from "../screens/Login";
// import ForgetPassword from "../screens/ForgetPassword";
// import HomeScreen from "../screens/HomeScreen";
// import ProductScreen from "../screens/ProductScreen";
// import AuthStackScreen from "./AuthStackScreen";
// import Profile from "../screens/Profile";
// import Cart from "../screens/Cart";
// import Icon from "react-native-vector-icons/MaterialCommunityIcons";
// const stack = createNativeStackNavigator();
// const tab = createBottomTabNavigator();

// const AccountScreen = ({ navigation }) => {
//   return (
//     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//       <Text style={{ fontSize: 20, marginBottom: 20 }}>Account Section</Text>
//       <Button
//         title="Go to Login/Register"
//         onPress={() => navigation.navigate("AuthStackScreen")}
//       />
//     </View>
//   );
// };
// const tabNavigator = () => {
//   return (
//     <NavigationIndependentTree>
//       <NavigationContainer>
//         <tab.Navigator initialRouteName="HomeScreen">
//           <tab.Screen
//             name="HomeScreen"
//             component={HomeScreen}
//             options={({ navigation }) => ({
//               title: "Home",
//               headerTitleAlign: "center",
//               tabBarIcon: ({ color }) => (
//                 <Icon size={28} name="home" color={color} />
//               ),
//               drawerIcon: () => (
//                 <Icon name="home" size={24} color={Colors.primary} />
//               ),
//               headerRight: () => (
//                 <TouchableOpacity
//                   style={{ marginRight: 10 }}
//                   onPress={() => navigation.navigate("Cart")}>
//                   <Icon name="cart-outline" size={30} color="black" />
//                 </TouchableOpacity>
//               ),
//             })}
//           />
//           <tab.Screen
//             name="ProductScreen"
//             component={ProductScreen}
//             options={{
//               headerShown: false,
//               tabBarIcon: ({ color }) => (
//                 <Icon size={28} name="text-search" color={color} />
//               ),
//             }}
//           />
//           <tab.Screen
//             name="You"
//             component={AccountScreen}
//             options={{
//               headerTitleAlign: "center",
//               tabBarIcon: ({ color }) => (
//                 <Icon size={28} name="account" color={color} />
//               ),
//             }}
//           />

//           <tab.Screen
//             name="Cart"
//             component={Cart}
//             options={{
//               headerTitleAlign: "center",
//               tabBarIcon: ({ color }) => (
//                 <Icon size={28} name="cart-outline" color={color} />
//               ),
//             }}
//           />

//           {/* // options={{
//           //   drawerIcon: ({ color, size }) => (
//           //       <Icon name="cart-outline" size={size} color={color} />
//           //   }} */}
//         </tab.Navigator>
//       </NavigationContainer>
//     </NavigationIndependentTree>
//   );
// };

// const AppNavigation = () => {
//   return (
//     <NavigationIndependentTree>
//       <NavigationContainer>
//         <stack.Navigator initialRouteName="Welcome">
//           <stack.Screen
//             name="Welcome"
//             component={Welcome}
//             options={{
//               headerShown: false,
//             }}
//           />
//           {/* <stack.Screen
//             name="AuthStack"
//             component={AuthStackScreen}
//             options={{ headerShown: false }}
//           /> */}
//           <stack.Screen
//             name="AuthStackScreen"
//             component={AuthStackScreen} // ⬅️ Added Auth Stack
//             options={{ headerShown: false }}
//           />

//           <stack.Screen
//             name="Login"
//             component={Login}
//             options={{
//               headerShown: false,
//             }}
//           />
//           <stack.Screen
//             name="Register"
//             component={Register}
//             options={{
//               headerShown: false,
//             }}
//           />
//           <stack.Screen
//             name="ForgetPassword"
//             component={ForgetPassword}
//             options={{
//               headerShown: false,
//             }}
//           />
//           <stack.Screen
//             name="HomeScreen"
//             component={tabNavigator}
//             options={({ navigation }) => ({
//               headerShown: false,
//               title: "PRIMEFIND",
//               headerStyle: {
//                 backgroundColor: "#fff",
//               },
//               headerLeft: () => (
//                 <TouchableOpacity
//                   style={{ flexDirection: "row", borderWidth: 1 }}
//                   onPress={() => navigation.navigate("ProfileScreen")}>
//                   {/* <Icon name="account-circle-outline" size={39} color="#000" /> */}
//                   <Icon name="menu" size={39} color="#000" />
//                 </TouchableOpacity>
//               ),

//               headerRight: () => (
//                 // <Icon name="cog-outline" size={39} color="#000" />
//                 <TouchableOpacity
//                   onPress={() => {
//                     navigation.navigate("Cart");
//                   }}>
//                   <Icon name="cart" size={39} color="#000" />
//                 </TouchableOpacity>
//               ),
//               headerTintColor: "#000",
//               headerTitleAlign: "center",
//               headerTitleStyle: {
//                 fontWeight: "500",
//               },
//             })}
//           />
//           {/* <stack.Screen
//             name="ProductScreen"
//             component={ProductScreen}
//             options={{
//               title: "Product",
//               headerStyle: {
//                 backgroundColor: "white",
//               },
//               headerTintColor: "grey",
//               headerTitleAlign: "center",
//               headerTitleStyle: {
//                 fontWeight: "500",
//               },
//             }}
//           /> */}
//           {/* <stack.Screen
//             name="ProfileScreen"
//             component={Profile}
//             options={({ navigation }) => ({
//               title: "Profile",
//               headerStyle: {
//                 backgroundColor: "white",
//               },
//               headerTintColor: "grey",
//               headerTitleAlign: "center",
//               headerTitleStyle: {
//                 fontWeight: "500",
//               },
//               headerLeft: () => <Text></Text>,
//             })}
//           /> */}
//           {/* <stack.Screen name="Cart" component={Cart} /> */}
//         </stack.Navigator>
//       </NavigationContainer>
//     </NavigationIndependentTree>
//   );
// };

// export default AppNavigation;

// const styles = StyleSheet.create({});

import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  TouchableOpacity,
  ToastAndroid,
  Image,
  Alert,
} from "react-native";
import axios from "axios";
import { Ip } from "../../constants";
import {
  NavigationContainer,
  NavigationIndependentTree,
} from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import * as ImagePicker from "expo-image-picker";
// import Icon from "react-native-vector-icons/MaterialCommunityIcons";
// import { useState } from "react";
// Import Screens
import Welcome from "../screens/Welcome";
import Register from "../screens/Register";
import Login from "../screens/Login";
import HomeScreen from "../screens/HomeScreen";
import ProductScreen from "../screens/ProductScreen";
import Profile from "../screens/Profile";
import Cart from "../screens/Cart";
import ForgetPassword from "../screens/ForgetPassword";
import OtpVerification from "../screens/OtpVerification";
import FPOtp from "../screens/FPOtp";
import ChangePassword from "../screens/ChangePassword";
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
import { deleteToken, getToken } from "../components/colors/AuthFunctions";

// const AccountScreen = ({ navigation }) => {
//   const [name, setName] = useState("John Doe");
//   return (
//     <View style={styles.accountContainer}>
//       {/* Simulate profile picture */}
//       {/* <View style={styles.profilePicPlaceholder}>
//         <Icon name="account-circle" size={100} color="#ccc" />
//       </View> */}
//       <View style={styles.profileContainer}>
//         <Image
//           source={{ uri: "https://via.placeholder.com/100" }}
//           style={styles.profileImage}
//         />
//         {/* <Icon name="account-circle" size={100} color="#ccc" /> */}
//         <TouchableOpacity
//           style={styles.editIcon}
//           // onPress={handleEditProfile}
//         >
//           <Icon name="edit-2" size={18} color="#fff" />
//         </TouchableOpacity>
//       </View>
//       <Text style={styles.userName}>{name}</Text>
//       {/* Buttons directly under the profile pic */}
//       <View style={styles.buttonContainer}>
//         <Button
//           title="Go to Login/Register"
//           onPress={() => navigation.navigate("AuthStack")}
//         />
//         <View style={{ marginVertical: 10 }} />
//         <Button
//           title="Logout"
//           onPress={async () => {
//             try {
//               await deleteToken();
//               ToastAndroid.show("Logout successful", ToastAndroid.SHORT);
//               navigation.reset({
//                 index: 0,
//                 routes: [
//                   {
//                     name: "AuthStack",
//                     state: {
//                       index: 0,
//                       routes: [{ name: "Login" }],
//                     },
//                   },
//                 ],
//               });
//             } catch (error) {
//               console.error("Logout error:", error);
//             }
//           }}
//         />
//       </View>
//     </View>
//   );
// };
const AccountScreen = ({ navigation }) => {
  // Initial profile image URI (can be from API or local state)
  // const [profileImage, setProfileImage] = useState(
  //   "data:image/jpeg;base64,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"
  // );
  const [userName, setUserName] = useState("Zain ");
  const [Token, setToken] = useState();

  const [image, setImage] = useState();
  const [imageURL, setImageURL] = useState();
  useEffect(() => {
    (async () => {
      const token = await getToken();
      setToken(token);
      console.log("Token:", token);
      // use the token as needed
    })();
    // Fetch the initial profile image when the component mounts
    getImage();
  }, []);
  const pickImage = async () => {
    console.log("Picking image...");
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    console.log("Permission status:", status);
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Camera roll permission is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      const selected = result.assets[0];
      console.log("Picked image:", selected);
      // setImage(selected);
      ToastAndroid.show("Uploading image...", ToastAndroid.SHORT);
      await uploadImage(selected);
    }
  };
  const getImage = async () => {
    const token = await getToken();
    console.log("Token:", token);
    try {
      const response = await axios.get(
        `http://${Ip}/user/getProfileImage`, // API URL

        {
          headers: {
            Authorization: `Bearer ${token}`,
            // "Content-Type": "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      const resJson = response.data;

      console.log("Upload success:", resJson);
      setImageURL(resJson);
      console.log("Response data:", resJson);
      // Alert.alert("Uploaded", resJson.message || "Success");
      return response.data;
    } catch (error) {
      console.error("image getting failed:", error);
    }
  };
  const uploadImage = async (selected) => {
    if (!selected || !selected.uri) {
      Alert.alert("Error", "No image selected");
      return;
    }

    console.log("Uploading image:", selected); // This should print

    const formData = new FormData();
    console.log("Selected image URI:", selected.uri);
    formData.append("image", {
      uri: selected.uri,
      name: selected.fileName || "photo.jpg",
      type: selected.mimeType || "image/jpeg",
    });

    formData.append("oldImageUrl", imageURL);
    console.log("Form data prepared:", formData);

    // console.log("Form data:", formData);
    const token = await getToken();

    console.log("Token:", token);
    try {
      const response = await axios.post(
        `http://${Ip}/user/replaceImage`, // API URL
        formData, // Empty body (if not needed)
        {
          headers: {
            Authorization: `Bearer ${token}`,
            // "Content-Type": "application/json",
            "Content-Type": "multipart/form-data",
          },
        }
      );
      const resJson = response.data;
      setImageURL(resJson);
      // console.log("Upload success:", resJson);
      ToastAndroid.show("Image uploaded successfully", ToastAndroid.SHORT);
      console.log("Response data:", resJson);
      // Alert.alert("Uploaded", resJson.message || "Success");
      return response.data;
    } catch (error) {
      console.error("Upload failed:", error);
      Alert.alert("Upload failed", error.message);
    }
  };
  const deleteImage = async () => {
    console.log("deleting image:", imageURL); // console.log("Form data:", formData);
    const token = await getToken();
    console.log("Token::", token);
    try {
      const response = await axios.post(
        `http://${Ip}/user/deleteProfile`, // API URL
        // Empty body (if not needed)
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            // "Content-Type": "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      const resJson = response.data;
      if (response.status === 200) {
        setImageURL(null);
      }
      // console.log("Upload success:", resJson);
      ToastAndroid.show("Image deleted successfully", ToastAndroid.SHORT);
      console.log("Response data:", resJson);
      // Alert.alert("Uploaded", resJson.message || "Success");
      return response.data;
    } catch (error) {
      console.error("delete failed:", error);
      Alert.alert("delete failed", error.message);
    }
  };
  const handleDeleteProfileImage = () => {
    Alert.alert(
      "Delete Profile Image",
      "Are you sure you want to delete the profile image?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          onPress: () => {
            setImageURL(null); // or your MobX update function
          },
          style: "destructive",
        },
      ]
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.profileContainer}>
        {imageURL ? (
          <Image
            // source={require(profileImage)}
            source={{ uri: imageURL }}
            style={styles.profileImage}
            resizeMode="cover"
          />
        ) : (
          <Icon name="account-circle" size={100} color="#ccc" />
          // <View style={[styles.profileImage, styles.placeholder]}>
          //   <Text style={{ color: "#999" }}>No Image</Text>
          // </View>
        )}

        {/* Edit icon */}
        {/* {profileImage && ( */}
        <TouchableOpacity style={styles.editIcon} onPress={pickImage}>
          <Icon name="pencil" size={18} color="#fff" />
        </TouchableOpacity>
        {/* )} */}
        {/* Delete icon */}
        {imageURL && (
          <TouchableOpacity
            style={styles.deleteIcon}
            onPress={() => deleteImage()}>
            <Icon name="delete" size={18} color="black" />
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.userName}>{userName}</Text>

      {!Token && (
        <View style={styles.LoginButtonContainer}>
          <Button
            title="Login/Register"
            onPress={() => navigation.navigate("AuthStack")}
          />
        </View>
      )}
      {Token && (
        <View style={styles.LogoutButtonContainer}>
          <Button
            title="Logout"
            onPress={async () => {
              try {
                await deleteToken();
                ToastAndroid.show("Logout successful", ToastAndroid.SHORT);
                navigation.reset({
                  index: 0,
                  routes: [
                    {
                      name: "AuthStack",
                      state: { routes: [{ name: "Login" }] },
                    },
                  ],
                });
              } catch (error) {
                console.error("Logout error:", error);
              }
            }}
          />
        </View>
      )}
    </View>
  );
};

const AuthStackScreen = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen
        name="Login"
        component={Login}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Register"
        component={Register}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ForgetPassword"
        component={ForgetPassword}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OtpVerification"
        component={OtpVerification}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="FPOtp"
        component={FPOtp}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ChangePassword"
        component={ChangePassword}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

const TabNavigator = () => {
  const [cart, setCart] = useState([]);
  return (
    <Tab.Navigator
    //  initialRouteName="HomeScreen"
    >
      <Tab.Screen
        name="HomeScreen"
        options={({ navigation }) => ({
          onPress: () => console.log("HomeScreen"),
          title: "Home",
          headerTitleAlign: "center",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Icon size={28} name="home" color={color} />
          ),
          headerRight: () => (
            <TouchableOpacity
              style={{ marginRight: 10 }}
              onPress={() => navigation.navigate("Cart")}>
              <Icon name="cart-outline" size={30} color="black" />
            </TouchableOpacity>
          ),
        })}>
        {(props) => <HomeScreen {...props} cart={cart} setCart={setCart} />}
      </Tab.Screen>

      {/* <Tab.Screen
        name="ProductScreen"
        component={ProductScreen}
        options={{
          headerShown: false,
          // tabBarIcon: ({ color }) => (
          //   <Icon size={28} name="text-search" color={color} />
          // ),
        }}
      /> */}
      <Tab.Screen
        name="You"
        component={AccountScreen} // Updated to AccountScreen
        options={{
          headerTitleAlign: "center",
          tabBarIcon: ({ color }) => (
            <Icon size={28} name="account" color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        options={{
          headerTitleAlign: "center",
          tabBarIcon: ({ color }) => (
            <Icon size={28} name="cart-outline" color={color} />
          ),
          tabBarIcon: ({ color, size }) => (
            <View style={{ position: "relative" }}>
              <Icon name="cart-outline" size={size} color={color} />
              {cart.length > 0 && (
                <View
                  style={{
                    position: "absolute",
                    right: -6,
                    top: -3,
                    backgroundColor: "red",
                    borderRadius: 8,
                    minWidth: 16,
                    height: 16,
                    alignItems: "center",
                    justifyContent: "center",
                    paddingHorizontal: 2,
                  }}>
                  <Text
                    style={{
                      color: "white",
                      fontSize: 10,
                      fontWeight: "bold",
                    }}>
                    {cart.length}
                  </Text>
                </View>
              )}
            </View>
          ),
        }}>
        {(props) => <Cart {...props} cart={cart} setCart={setCart} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

const AppNavigation = () => {
  return (
    <NavigationIndependentTree>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Welcome">
          <Stack.Screen
            name="Welcome"
            component={Welcome}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="HomeScreen"
            component={TabNavigator}
            options={{
              headerShown: false,
              onPress: () => console.log("HomeScreen"),
            }}
          />
          <Stack.Screen
            name="AuthStack"
            component={AuthStackScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ProductScreen"
            component={ProductScreen}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </NavigationIndependentTree>
  );
};

export default AppNavigation;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20 },
  text: { fontSize: 20, marginBottom: 20 },
  accountContainer: {
    flex: 1,
    alignItems: "center",
    paddingTop: 40,
    backgroundColor: "#fff",
  },
  profilePicPlaceholder: {
    marginBottom: 20,
    alignItems: "center",
  },
  profileContainer: {
    position: "relative",
    alignItems: "center",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#ccc",
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: -17,
    backgroundColor: "#007AFF",
    borderRadius: 12,
    padding: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteIcon: {
    position: "absolute",
    bottom: 0,
    right: 90,
    backgroundColor: "#FF3B30",
    borderRadius: 12,
    padding: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  LoginButtonContainer: {
    width: "80%",
    alignItems: "center",
    marginTop: 50,
  },
  LogoutButtonContainer: {
    width: "80%",
    alignItems: "center",
    marginTop: 20,
  },
  userName: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },
});
