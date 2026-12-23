import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
    name: "",
    gst: "",
    address: "",
    nameLoading: false,
    loading: false,
    error: false,
    errorMessage: "",
    count: 0,
    orders: [],
    status: ""
};

const extractError = (errorData) =>
    errorData?.ClientGst?.error || errorData?.error || errorData?.message || "Request failed";

const parseJsonSafe = async (response) => {
    try {
        return await response.json();
    } catch {
        return {};
    }
};

export const getClientName = createAsyncThunk("client/getName", async (id, { rejectWithValue }) => {
    try {
        const response = await fetch(`https://star-gas-api.onrender.com/api/getClientNameById?id=${encodeURIComponent(id)}`);
        const data = await parseJsonSafe(response);
        if (!response.ok) return rejectWithValue(extractError(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.message || "Network Connection Failed");
    }
});

export const getClientGstAndAddressByName = createAsyncThunk("client/getGstAndAddressByName", async (name, { rejectWithValue }) => {
    if (!name || !name.trim()) return rejectWithValue("Company name is required");
    try {
        const response = await fetch(`https://star-gas-api.onrender.com/api/getClientGstAndAddressByName?name=${encodeURIComponent(name)}`);
        const data = await parseJsonSafe(response);
        if (!response.ok) return rejectWithValue(extractError(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.message || "Network Connection Failed");
    }
});

export const getClientOrdersByName = createAsyncThunk("client/getOrdersByName", async (name, { rejectWithValue }) => {
    if (!name || !name.trim()) return rejectWithValue("Company name is required");
    try {
        const response = await fetch(`https://star-gas-api.onrender.com/api/getOrdersCountByName?name=${encodeURIComponent(name)}`);
        const data = await parseJsonSafe(response);
        if (!response.ok) return rejectWithValue(extractError(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.message || "Network Connection Failed");
    }
});

export const getClientGstByName = createAsyncThunk("client/getGstByName", async (name, { rejectWithValue }) => {
    if (!name || !name.trim()) return rejectWithValue("Company name is required");
    try {
        const response = await fetch(`https://star-gas-api.onrender.com/api/getGstFromNewOrder?name=${encodeURIComponent(name)}`);
        const data = await parseJsonSafe(response);
        if (!response.ok) return rejectWithValue(extractError(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.message || "Network Connection Failed");
    }
});

export const getClientAddressByName = createAsyncThunk("client/getAddressByName", async (name, { rejectWithValue }) => {
    if (!name || !name.trim()) return rejectWithValue("Company name is required");
    try {
        const response = await fetch(`https://star-gas-api.onrender.com/api/getAddressFromNewOrder?name=${encodeURIComponent(name)}`);
        const data = await parseJsonSafe(response);
        if (!response.ok) return rejectWithValue(extractError(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.message || "Network Connection Failed");
    }
});

export const getClientAllOrdersByName = createAsyncThunk("client/getAllOrdersByName", async (name, { rejectWithValue }) => {
    if (!name || !name.trim()) return rejectWithValue("Company name is required");
    try {
        const response = await fetch(`https://star-gas-api.onrender.com/api/getOrdersFromName?name=${encodeURIComponent(name)}`);
        const data = await parseJsonSafe(response);
        if (!response.ok) return rejectWithValue(extractError(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.message || "Network Connection Failed");
    }
});

const clientSlice = createSlice({
    name: "clientName",
    initialState,
    reducers: {
        clearClient: () => initialState
    },
    extraReducers: (builder) => {
        builder
            // Only getClientName controls nameLoading
            .addCase(getClientName.pending, (state) => {
                state.nameLoading = true;
                state.error = false;
                state.errorMessage = "";
            })
            .addCase(getClientName.fulfilled, (state, action) => {
                state.name = action.payload?.clientName ?? "";
                state.nameLoading = false;
                state.error = false;
            })
            .addCase(getClientName.rejected, (state, action) => {
                state.name = "";
                state.nameLoading = false;
                state.error = true;
                state.errorMessage = action.payload || "Failed to fetch client name";
            })

            .addCase(getClientGstAndAddressByName.pending, (state) => {
                state.loading = true;
                state.error = false;
                state.errorMessage = "";
            })
            .addCase(getClientGstAndAddressByName.fulfilled, (state, action) => {
                state.gst = action.payload?.ClientGst?.gst ?? "";
                state.address = action.payload?.ClientGst?.address ?? "";
                state.loading = false;
                state.error = false;
            })
            .addCase(getClientGstAndAddressByName.rejected, (state, action) => {
                state.loading = false;
                state.error = true;
                state.errorMessage = action.payload || "Failed to fetch GST and address";
            })

            .addCase(getClientOrdersByName.pending, (state) => {
                state.loading = true;
                state.error = false;
                state.errorMessage = "";
            })
            .addCase(getClientOrdersByName.fulfilled, (state, action) => {
                state.count = action.payload?.ClientGst?.count ?? 0;
                state.loading = false;
                state.error = false;
            })
            .addCase(getClientOrdersByName.rejected, (state, action) => {
                state.count = 0;
                state.loading = false;
                state.error = true;
                state.errorMessage = action.payload || "Failed to fetch order count";
            })

            .addCase(getClientGstByName.pending, (state) => {
                state.loading = true;
                state.error = false;
                state.errorMessage = "";
            })
            .addCase(getClientGstByName.fulfilled, (state, action) => {
                state.gst = action.payload?.ClientGst?.gst ?? state.gst;
                state.loading = false;
                state.error = false;
            })
            .addCase(getClientGstByName.rejected, (state, action) => {
                state.loading = false;
                state.error = true;
                state.errorMessage = action.payload || "Failed to fetch GST";
            })

            .addCase(getClientAddressByName.pending, (state) => {
                state.loading = true;
                state.error = false;
                state.errorMessage = "";
            })
            .addCase(getClientAddressByName.fulfilled, (state, action) => {
                state.address = action.payload?.ClientGst?.address ?? state.address;
                state.loading = false;
                state.error = false;
            })
            .addCase(getClientAddressByName.rejected, (state, action) => {
                state.loading = false;
                state.error = true;
                state.errorMessage = action.payload || "Failed to fetch address";
            })

            .addCase(getClientAllOrdersByName.pending, (state) => {
                state.loading = true;
                state.error = false;
                state.errorMessage = "";
            })
            .addCase(getClientAllOrdersByName.fulfilled, (state, action) => {
                state.orders = action.payload?.Client?.orders ?? [];
                state.loading = false;
                state.error = false;
            })
            .addCase(getClientAllOrdersByName.rejected, (state, action) => {
                state.orders = [];
                state.loading = false;
                state.error = true;
                state.errorMessage = action.payload || "Failed to fetch orders";
            });
    }
});

export const { clearClient } = clientSlice.actions;
export default clientSlice.reducer;
