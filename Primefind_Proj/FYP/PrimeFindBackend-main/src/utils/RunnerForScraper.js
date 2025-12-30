import scrapeAndStoreProductData from "./scrapeAndStore.js"; // Your original file
import product from "../models/product.model.js";
import exportProductsToCSV from "../controllers/dataToCsv.js";

const categories = [
  "laptops",
  "mobiles",
  "tablets",
  "cameras",
  "headphones",
  "smartwatches",
  "speakers",
  "printers",
  "monitors",
  "accessories",
  "electronics",
  "furniture",
  "clothing",
  "books",
  "toys",
  "kitchenware",
  "sports",
  "beauty",
  "automotive",
  "garden",
  "health",
  "grocery",
  "pet supplies",
  "tools",
  "office supplies",
  "jewelry",
  "musical instruments",
  "video games",
  "home improvement",
  "baby products",
  "outdoor gear",
  "appliances",
  "fashion",
  "arts and crafts",
  "photography",
  "watches",
  "collectibles",
  "seasonal items",
];

async function runScraping() {
  for (const category of categories) {
    try {
      console.log(`⏳ Scraping: ${category}`);
      await scrapeAndStoreProductData(category); // waits for it to finish
    } catch (err) {
      console.error(`❌ Failed for ${category}:`, err.message);
    }
  }
  // exporting all scraped data to CSV
  exportProductsToCSV();
  console.log("All categories scraped.");
}
export default runScraping;
