import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios";


export const STATUS = Object.freeze({
  LOADING: 'loading',
  IDLE: 'idle',
  ERROR: 'error'
})

// using method 1

// const productSlice = createSlice({
//   name: 'products',
//   initialState: {
//     data: [],
//     status: STATUS.IDLE
//   },
//   reducers: {
//     setProducts(state, action) {
//       state.data = action.payload;

//     },
//     setStatus(state, action) {
//       state.status = action.payload;

//     },

//   }

// })


// using method 2


const productSlice = createSlice({
  name: 'products',
  initialState: {
    data: [],
    status: STATUS.IDLE
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state, action) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.data = action.payload;
        state.status = STATUS.IDLE;

      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = STATUS.ERROR;

      })
  }

})

export const { setProducts, setStatus } = productSlice.actions;
export default productSlice.reducer;


// Thunks for Async Task of data fetching

// method 1

// export function fetchProducts() {
//   return async function fetchProductsThunks(dispatch, getState) {
//     dispatch(setStatus(STATUS.LOADING));
//     try {
//       const response = await axios.get("https://fakestoreapi.com/products")
//       const data = response.data;
//       dispatch(setProducts(data));
//       dispatch(setStatus(STATUS.IDLE));


//     } catch (error) {
//       console.log(error);
//       dispatch(setStatus(STATUS.ERROR));


//     }

//   }
// }


// method 2

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const response = await axios.get("https://fakestoreapi.com/products")
  return response.data;

})

