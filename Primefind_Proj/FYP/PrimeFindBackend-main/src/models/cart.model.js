import mongoose from "mongoose";
const cartSchema = new mongoose.Schema({
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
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
const Cart = new mongoose.model("cart", cartSchema);
export default Cart;
