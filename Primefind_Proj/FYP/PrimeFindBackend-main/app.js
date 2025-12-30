import express from "express";
import Product from "./src/models/product.model.js";
import exportProductsToCSV from "./src/controllers/dataToCsv.js";
import cron from "node-cron";
import jumiaScrapperRunner from "./src/utils/RunnerForScraper.js";
import { verifyingToken } from "./src/middlewares/authentication.js";
import cors from "cors";
import cookieParser from "cookie-parser";
//Middleware import
import dotenv from "dotenv";
dotenv.config();
// exportProductsToCSV()
const app = express();
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// jumiaScrapperRunner();
// Scheduling for Webscrapping
cron.schedule("0 0 * * *", () => {
  console.log("Running daily scraping...");
  jumiaScrapperRunner();
});
// middlewares
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());
//routes import
import userRoutes from "./src/routes/user.routes.js";
import ProductRoutes from "./src/routes/product.routes.js";
import cartRoutes from "./src/routes/cart.routes.js";
import contactRoute from "./src/routes/contactUs.routes.js";
//middleware import
//routes registration
app.use("/user", userRoutes);
app.use("/contact", contactRoute);
app.use("/cart", verifyingToken(), cartRoutes);
app.use("/product", verifyingToken(), ProductRoutes);
export { app };
