import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axiosInstance";

export const fetchComponents = createAsyncThunk(
  "components/fetch",
  async (params = {}, thunkAPI) => {
    try {
      const { data } = await api.get("/components", { params });
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to load components");
    }
  }
);

export const createComponent = createAsyncThunk(
  "components/create",
  async (payload, thunkAPI) => {
    try {
      const { data } = await api.post("/components", payload);
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to create component");
    }
  }
);

export const updateComponent = createAsyncThunk(
  "components/update",
  async ({ id, payload }, thunkAPI) => {
    try {
      const { data } = await api.put(`/components/${id}`, payload);
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to update component");
    }
  }
);

export const deleteComponent = createAsyncThunk(
  "components/delete",
  async (id, thunkAPI) => {
    try {
      await api.delete(`/components/${id}`);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to delete component");
    }
  }
);

const componentSlice = createSlice({
  name: "components",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchComponents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchComponents.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchComponents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createComponent.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateComponent.fulfilled, (state, action) => {
        const idx = state.items.findIndex((c) => c._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteComponent.fulfilled, (state, action) => {
        const idx = state.items.findIndex((c) => c._id === action.payload);
        if (idx !== -1) state.items[idx].isActive = false;
      });
  },
});

export default componentSlice.reducer;
