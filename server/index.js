
import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"

import productModel from "./schema/productSchema.js"

dotenv.config()

const app = new express()
app.use(cors())
app.use(express.json())

app.listen(process.env.PORT || 5000, async () => {

    try {
        console.log(`Server running on port ${process.env.PORT}`)
        await mongoose.connect(`mongodb+srv://${process.env.USER}:${process.env.PWD}@cluster0.uqhgnwr.mongodb.net/${process.env.DB}`)
        console.log(`MongoDB database "${process.env.DB}" Connected !`)
    }
    catch (err) {
        console.log(err)
    }
})






// API to retrieve all products
app.get("/show", async (req, res) => {
    try {
        const products = await productModel.find().sort({ code: -1 })
        res.send(products)
    }
    catch (err) {
        console.log(err)
    }
})


// API to insert a new product
app.post("/add", async (req, res) => {
    try {
        const products = await productModel.create(req.body)
        res.send("success")
    }
    catch (err) {
        console.log(err)
    }
})

