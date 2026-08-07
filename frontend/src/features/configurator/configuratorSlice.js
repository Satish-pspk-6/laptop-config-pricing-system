import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axiosInstance";

export const saveConfiguration = createAsyncThunk(
  "configurator/save",
  async (payload, thunkAPI) => {
    try {
      const { data } = await api.post("/configurations", payload);
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to save configuration"
      );
    }
  }
);

const initialState = {
  configName: "",
  customerName: "",
  // selections keyed by category -> full component object (for live price preview)
  selections: {},
  status: "idle",
  error: null,
  savedConfig: null,
};

const configuratorSlice = createSlice({
  name: "configurator",
  initialState,
  reducers: {
    setConfigName: (state, action) => {
      state.configName = action.payload;
    },
    setCustomerName: (state, action) => {
      state.customerName = action.payload;
    },
    selectComponent: (state, action) => {
      const component = action.payload;
      state.selections[component.category] = component;
    },
    removeSelection: (state, action) => {
      delete state.selections[action.payload];
    },
    resetConfigurator: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveConfiguration.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(saveConfiguration.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.savedConfig = action.payload;
      })
      .addCase(saveConfiguration.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { setConfigName, setCustomerName, selectComponent, removeSelection, resetConfigurator } =
  configuratorSlice.actions;
export default configuratorSlice.reducer;
