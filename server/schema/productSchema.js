import mongoose from "mongoose";

// Define the products structure
const productSchema = new mongoose.Schema({
    "code": {type: Number},
    "title": {type: String},
    "des": {type: String},
    "oldPrice": {type: Number},
    "price": {type: Number},
    "brand": {type: String},
    "image": {type: String},
    "isNewProd": {type: Boolean},
    "category": {type: String}
})

// Create the Product model
const productModel = mongoose.model("products", productSchema)

export default productModel