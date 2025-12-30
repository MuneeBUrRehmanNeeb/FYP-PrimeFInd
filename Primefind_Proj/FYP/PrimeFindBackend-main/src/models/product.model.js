import mongoose from 'mongoose'
const ProductSchema = mongoose.Schema({
  name: String,
  actual_price: Number,
  Discount: String,
  Product_URL: String,
  image_url: String,
  description: String,
  no_of_ratings:String,
  features: String,
  ratings: String,
  brand:String,
  sub_category:String,
  reviews: [
    {
      stars: String,
      title: String,
      content: String,
      meta: String,
    }
  ]
});
const Product = new mongoose.model("product", ProductSchema);
export default Product;