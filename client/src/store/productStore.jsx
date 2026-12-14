import { configureStore } from "@reduxjs/toolkit";
import productSlice from "../slice/productsSlice"

const productStore = configureStore(
    {
        reducer: {
            myStore : productSlice
        }
    }
)

export default productStore