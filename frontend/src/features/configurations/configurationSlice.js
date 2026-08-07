import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axiosInstance";

export const fetchConfigurations = createAsyncThunk(
  "configurations/fetch",
  async (params = {}, thunkAPI) => {
    try {
      const { data } = await api.get("/configurations", { params });
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to load configurations"
      );
    }
  }
);

export const fetchConfigurationById = createAsyncThunk(
  "configurations/fetchOne",
  async (id, thunkAPI) => {
    try {
      const { data } = await api.get(`/configurations/${id}`);
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to load configuration"
      );
    }
  }
);

export const deleteConfiguration = createAsyncThunk(
  "configurations/delete",
  async (id, thunkAPI) => {
    try {
      await api.delete(`/configurations/${id}`);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to delete configuration"
      );
    }
  }
);

const configurationSlice = createSlice({
  name: "configurations",
  initialState: { items: [], current: null, status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchConfigurations.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchConfigurations.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchConfigurations.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchConfigurationById.fulfilled, (state, action) => {
        state.current = action.payload;
      })
      .addCase(deleteConfiguration.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c._id !== action.payload);
      });
  },
});

export default configurationSlice.reducer;
