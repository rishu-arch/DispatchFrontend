import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
const initialState =
{
    gasList: [],
    loading: false,
    error: null,
}
export const getGases = createAsyncThunk("gasForm/getNames", async (_, { rejectWithValue }) => {
    try {
        const response = await fetch("https://star-gas-api.onrender.com/api/getGases")
        const gasList = await response.json();
        if (!response.ok) {
            return rejectWithValue(gasList.message)
        }
        return gasList
    }
    catch (err) {
        return rejectWithValue(err.message || "Database Connection Failed")
    }
})
const gasSlice = createSlice({
    name: "gasForm",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getGases.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(getGases.fulfilled, (state, action) => {
                state.loading = false;
                state.error = false;
                state.gasList = action.payload
            })
            .addCase(getGases.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload
            })
    }
})
export default gasSlice.reducer;