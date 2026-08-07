import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import componentReducer from "../features/components/componentSlice";
import configuratorReducer from "../features/configurator/configuratorSlice";
import configurationReducer from "../features/configurations/configurationSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    components: componentReducer,
    configurator: configuratorReducer,
    configurations: configurationReducer,
  },
});
