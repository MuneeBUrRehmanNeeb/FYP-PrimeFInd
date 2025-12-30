import { exec } from 'child_process';
import Product from "../models/product.model.js";
const getHomePageProducts = async (req, res) => {
    try {
        const grouped = await Product.aggregate([
            {
              $group: {
                _id: "$sub_category",
                products: { $push: "$$ROOT" }
              }
            },
            {
              $project: {
                products: { $slice: ["$products", 4] }
              }
            }
          ]);
      
          // Flatten into one array
          const flatProducts = grouped.flatMap(group => group.products);
    console.log("the products r: ", flatProducts);
    res.status(200).send(flatProducts);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
const getProductsByCategory = async (req,res)=>{
  try {
      const sub_category = req.params.category;
  const products = await Product.find({sub_category})
  res.status(200).send(products);
  } catch (error) {
    res.status(500).send(error.message);
  }
}

const searchProducts = async (req, res) => {
  const query = req.params.query;

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  const command = `python recommender.py "${query}"`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('Python Error:', stderr);
      return res.status(500).json({ error: 'Internal server error' });
    }
    try {
      const result = JSON.parse(stdout);
      res.json(result);
    } catch (e) {
      console.error('JSON Parse Error:', stdout);
      res.status(500).json({ error: 'Failed to parse recommender response' });
    }
  });
};
export {getHomePageProducts,getProductsByCategory,searchProducts};
// serch product code: try {
  //   const query = req.params.query.trim();
  //   const words = query.split(/\s+/).map(word => new RegExp(word, 'i'));

  //   const products = await Product.aggregate([
  //     {
  //       $addFields: {
  //         score: {
  //           $add: [
  //             {
  //               $size: {
  //                 $filter: {
  //                   input: words,
  //                   as: "word",
  //                   cond: { $regexMatch: { input: "$title", regex: "$$word" } }
  //                 }
  //               }
  //             },
  //             {
  //               $multiply: [
  //                 0.8, 
  //                 {
  //                   $size: {
  //                     $filter: {
  //                       input: words,
  //                       as: "word",
  //                       cond: { $regexMatch: { input: "$category", regex: "$$word" } }
  //                     }
  //                   }
  //                 }
  //               ]
  //             },
  //             {
  //               $multiply: [
  //                 0.5, // Even lower priority
  //                 {
  //                   $size: {
  //                     $filter: {
  //                       input: words,
  //                       as: "word",
  //                       cond: {
  //                         $or: [
  //                           { $regexMatch: { input: "$product_details", regex: "$$word" } },
  //                           { $regexMatch: { input: "$key_features", regex: "$$word" } }
  //                         ]
  //                       }
  //                     }
  //                   }
  //                 }
  //               ]
  //             }
  //           ]
  //         }
  //       }
  //     },
  //     { $match: { score: { $gt: 0 } } },
  //     { $sort: { score: -1 } } 
  //   ]);
  //   res.status(200).send(products);
  // } catch (err) {
  //   console.error(err);
  //   res.status(500).send({ error: 'Server Error' });
  // }