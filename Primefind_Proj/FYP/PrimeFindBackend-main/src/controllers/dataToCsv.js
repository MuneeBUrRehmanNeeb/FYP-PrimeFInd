// import fs from 'fs';
// import { Parser } from 'json2csv';
// import mongoose from 'mongoose';
// import Product from '../models/product.model.js'; // Adjust path as needed

// async function exportProductsToCSV(filePath = 'products.csv') {
//   try {
    
//    const products = await Product.aggregate([
//   {
//     $group: {
//       _id: "$name",        // group by name
//       doc: { $first: "$$ROOT" } // take the first full document per group
//     }
//   },
//   {
//     $replaceRoot: { newRoot: "$doc" } // flatten out the grouped document
//   }
// ]);

//  // lean = plain objects
//     const flattened = [];
//     for (const product of products) {
//       const base = {
//         name: product.name || '',
//         actual_price: product.actual_price || '',
//         Discount: product.Discount || '',
//         Product_URL: product.Product_URL || '',
//         image_url: product.image_url || '',
//         description: product.description || '',
//         no_of_ratings: product.no_of_ratings || '',
//         features: product.features || '',
//         ratings: product.ratings || '',
//         brand:product.brand || '',
//         sub_category: product.sub_category || '',
//         main_category:'',
//       };

//       if (product.reviews?.length > 0) {
//         for (const review of product.reviews) {
//           flattened.push({
//             ...base,
//             review_stars: review.stars || '',
//             review_title: review.title || '',
//             review_content: review.content || '',
//             review_meta: review.meta || '',
//           });
//         }
//       } else {
//         // Push product even if it has no reviews
//         flattened.push({
//           ...base,
//           review_stars: '',
//           review_title: '',
//           review_content: '',
//           review_meta: '',
//         });
//       }
//     }

//     const parser = new Parser();
//     const csv = parser.parse(flattened);
//     fs.writeFileSync(filePath, csv);

//     console.log(`✅ Exported ${flattened.length} rows to ${filePath}`);
//   } catch (error) {
//     console.error('❌ Failed to export products to CSV:', error);
//   }
// }

// export default exportProductsToCSV;
import fs from 'fs';
import { Parser } from 'json2csv';
import mongoose from 'mongoose';
import Product from '../models/product.model.js'; // Adjust if needed

async function exportProductsToCSV(filePath = 'products.csv') {
  try {
  

    const products = await Product.find().lean();

    const flattened = products.map(product => {
      const review_summary = (product.reviews || [])
        .map(r => `(${r.stars}) ${r.title}: ${r.content}`)
        .join(' || ');

      return {
        name: product.name || '',
        actual_price: product.actual_price || '',
        Discount: product.Discount || '',
        Product_URL: product.Product_URL || '',
        image_url: product.image_url || '',
        description: product.description || '',
        no_of_ratings: product.no_of_ratings || '',
        features: product.features || '',
        ratings: product.ratings || '',
        brand: product.brand || '',
        sub_category: product.sub_category || '',
        review_summary,
        main_category:"",
      };
    });

    const parser = new Parser();
    const csv = parser.parse(flattened);
    fs.writeFileSync(filePath, csv);
    console.log(`✅ Exported ${flattened.length} products to ${filePath}`);
  } catch (error) {
    console.error('❌ CSV export failed:', error);
  }
}

export default exportProductsToCSV;
