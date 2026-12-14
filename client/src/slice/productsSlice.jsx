import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import axios from "axios"

const loadProducts = createAsyncThunk("prod/loadProducts", async()=> {
    try{
        const myData = await axios.get("http://localhost:5500/show")
        return myData.data
    }catch(err){
        console.log(err)
    }
})


const addProduct = createAsyncThunk("prod/addProduct", async(newProduct) => {
    try{
        const myData = await axios.post("http://localhost:5500/add", newProduct)
        return myData.data
    }catch(err){
        console.log(err)
    }
})

const initialState = {
    products : [],
    status: "idle",
    // error: null
}

const productSlice = createSlice(
    {
        name: "prod",
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            // Display
            builder.addCase(loadProducts.pending, (state, action) => {
                state.status = "loading"
            })
            
            builder.addCase(loadProducts.fulfilled, (state, action) => {
                state.status = "success"
                state.products = action.payload
                // state.status = "idle"
            })

            builder.addCase(loadProducts.rejected, (state, action) => {
                state.status = "error"
                // state.error = action.payload
            })


            // Add
            builder.addCase(addProduct.pending, (state, action) => {
                state.status = "loading"
            })

            builder.addCase(addProduct.fulfilled, (state, action) => {
                state.status = "success"
                // state.products = action.payload
            })

            builder.addCase(addProduct.rejected, (state, action) => {
                state.status = "error"
            })
        }
    }
)

export {loadProducts, addProduct}
export default productSlice.reducer
