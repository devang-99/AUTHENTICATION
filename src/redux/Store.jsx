import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";

import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

const persistConfig = {
  key: "auth",
  storage,
};

const persistedAuthReducer = persistReducer(
  persistConfig,
  authReducer
);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
  },
});


//Instead of normal store we will use persisted store
// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
//   },
// });

export const persistor = persistStore(store);
// export default store;
