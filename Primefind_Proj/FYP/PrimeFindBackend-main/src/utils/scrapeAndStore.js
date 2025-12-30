import { exec } from 'child_process';
import product from '../models/product.model.js';
import util from 'util';
const execAsync = util.promisify(exec);
async function scrapeAndStoreProductData(query) {
  console.log("Starting scraper...");

  return new Promise((resolve, reject) => {
    const command = `python jumiaScrapper.py "${query}" "json"`;

    exec(command, async (error, stdout, stderr) => {
      if (error) {
        console.error(`❌ Python script failed: ${error.message}`);
        return reject(error);
      }

      try {
        const products = JSON.parse(stdout);

        if (products.status === 'error') {
          return reject(new Error(products.message));
        }
        const productsWithCategory = products.data.map((productItem) => ({
          ...productItem,
          sub_category: query,
        }));

        try {
          const deleted = await product.deleteMany({ sub_category: query });
          console.log("🗑️ Deleted old products:", deleted);

          await product.insertMany(productsWithCategory);
          console.log(`✅ Saved ${products.data.length} "${query}" products to MongoDB.`);

          resolve();
        } catch (mongoErr) {
          console.error("❌ MongoDB operation error:", mongoErr);
          reject(mongoErr);
        }

      } catch (parseErr) {
        console.error("❌ JSON parse error:", parseErr.message);
        reject(parseErr);
      }
    });
  });
}

export default scrapeAndStoreProductData;
