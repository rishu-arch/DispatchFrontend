import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import _storage from "redux-persist/lib/storage";
import userAddReducer from "./dispatchSignUpSlice.js"
import profileReducer from "./dispatchProfilesSlice.js"
import loginReducer from "./dispatchLoginSlice.js"
import orderReducer from "./dispatchOrdersSlice.js"
import gasReducer from "../../../../Store/gasSlice.js"
import {
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from "redux-persist";
const storage = _storage.default ? _storage.default : _storage;

const signUpPersistConfig = {
    key: "addUser",
    storage,
    blacklist: ["loading", "password"],
};
const loginPersistConfig = {
    key: "dispatchLogin",
    storage,
    blacklist: ["loading", "password"]
}
const orderPersistConfig =
{
    key: "DispatchGetOrders",
    storage,
    blacklist: ["gst", "address"]
}
const rootPersistConfig =
{
    key: "root",
    storage,
    whitelist: ["dispatchProfiles"]
}
const rootReducer = combineReducers({
    addUser: persistReducer(signUpPersistConfig, userAddReducer),
    dispatchLogin: persistReducer(loginPersistConfig, loginReducer),
    dispatchProfiles: profileReducer,
    DispatchGetOrders: persistReducer(orderPersistConfig, orderReducer),
    gasForm:gasReducer
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);
export default store;
