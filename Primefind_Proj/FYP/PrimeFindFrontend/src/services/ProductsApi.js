import axios from "axios";
import { useState } from "react";
// import { ActivityIndicator } from "react-native";
import { Ip } from "@/constants";
// const API_URL = "https://fakestoreapi.com";
const API_URL = `http://${Ip}/product/home`;
import { getToken } from "../components/colors/AuthFunctions";
export const getProducts = async () => {
  // const [isLoading, setIsLoading] = useState(true);
  try {
    const token = await getToken();
    console.log("Token: ", token);
    console.log(" Fetching products from API");
    // const response = await axios.get(`${API_URL}`);
    const response = await axios.get(API_URL, {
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
