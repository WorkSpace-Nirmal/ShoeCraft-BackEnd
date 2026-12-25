
import {
  createSlice,
  createAsyncThunk,
  createSelector,
} from "@reduxjs/toolkit";

const DB = "http://localhost:3000";

// FETCH CART
export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (userId) => {
    const response = await fetch(
      `${DB}/cart?userId=${userId}&status=1`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch cart");
    }

    return response.json();
  }
);

// Adding to cart
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ userId, productId, quantity = 1 }) => {
    const response = await fetch(
      `${DB}/cart?userId=${userId}&productId=${productId}&status=1`
    );

    if (!response.ok) {
      throw new Error("Failed to check cart");
    }

    const existing = await response.json();

    if (existing.length > 0) {
      const item = existing[0];

      const updateResponse = await fetch(
        `${DB}/cart/${item.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            quantity: Number(item.quantity) + Number(quantity),
          }),
        }
      );

      if (!updateResponse.ok) {
        throw new Error("Failed to update quantity");
      }

      return updateResponse.json();
    }

    const createResponse = await fetch(`${DB}/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        productId,
        quantity: Number(quantity),
        status: 1,
      }),
    });

    if (!createResponse.ok) {
      throw new Error("Failed to add product");
    }

    return createResponse.json();
  }
);

// quantity 
export const updateCartQuantity = createAsyncThunk(
  "cart/updateQuantity",
  async ({ id, quantity }) => {
    const response = await fetch(`${DB}/cart/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quantity: Number(quantity),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to update quantity");
    }

    return response.json();
  }
);

// Removing
export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (id) => {
    const response = await fetch(`${DB}/cart/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete item");
    }

    return id;
  }
);

// first state
const initialState = {
  items: [],
  loading: false,
  error: null,
};

// cart slices
const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    clearCartState: (state) => {
      state.items = [];
      state.loading = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetching cart
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })



      // Update quantity
      .addCase(updateCartQuantity.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      .addCase(updateCartQuantity.rejected, (state, action) => {
        state.error = action.error.message;
      })

      // Remove product
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item.id !== action.payload
        );
      })

      .addCase(removeFromCart.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export const { clearCartState } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0
    )
);

export default cartSlice.reducer;
