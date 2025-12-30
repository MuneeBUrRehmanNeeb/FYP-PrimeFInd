import Cart from "../models/cart.model.js";
const addCart = async (req, res) => {
  try {
    const user = req.user.user;
    console.log(user);
    const {
      name,
      ratings,
      actual_price,
      Discount,
      Product_URL,
      image_url,
      description,
      no_of_ratings,
      features,
      sub_category,
      brand,
    } = req.body;
    const exists = await Cart.findOne({ name, createdBy: user._id });
    console.log(exists);
    if (exists) {
      throw new Error("the product already exists in the cart");
    }
    const cart = await Cart.create({
      createdBy: user._id,
      name,
      ratings,
      actual_price,
      Discount,
      Product_URL,
      image_url,
      description,
      no_of_ratings,
      features,
      sub_category,
      brand,
    });
    res.status(200).send(cart);
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};
const deleteCart = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedCart = await Cart.findOneAndDelete({ _id: id });
    res.status(200).send(deletedCart);
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};
const getNumberOfCartsByUser = async (req, res) => {
  try {
    const user = req.user.user;
    const carts = await Cart.find({ createdBy: user._id });
    const numberOfCarts = carts.length;
    console.log(numberOfCarts);
    return res.status(200).json(numberOfCarts);
  } catch (error) {
    return res.status(500).send(error.message);
  }
};
const getCartsByUser = async (req, res) => {
  try {
    const user = req.user.user;
    console.log("hitting get crts");
    const carts = await Cart.find({ createdBy: user._id });
    console.log("the crts r: ", carts);
    res.status(200).send(carts);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
export { addCart, deleteCart, getCartsByUser, getNumberOfCartsByUser };
