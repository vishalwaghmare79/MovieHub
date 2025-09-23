import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/api';
import type { User, LoginResponse, RegisterResponse } from '../../types/auth.types';
import { jwtDecode } from 'jwt-decode'; // Import jwt-decode

interface AuthState {
    user: User | null;
    loading: boolean;
    error: string | null;
    message: string | null; // Add message field for success messages
    isAuthenticated: boolean;
}

// Function to get initial state from localStorage
const getInitialAuthState = (): AuthState => {
    const token = localStorage.getItem('token');
    const userJson = localStorage.getItem('user');

    if (token && userJson) {
        try {
            const decodedToken: { exp: number } = jwtDecode(token); // Decode to check expiration
            const currentTime = Date.now() / 1000; // Current time in seconds

            if (decodedToken.exp < currentTime) {
                // Token expired
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                return {
                    user: null,
                    loading: false,
                    error: null,
                    message: null, // Initialize message
                    isAuthenticated: false,
                };
            }

            const storedUser: User = JSON.parse(userJson);
            return {
                user: storedUser,
                loading: false,
                error: null,
                message: null, // Initialize message
                isAuthenticated: true,
            };
        } catch (error) {
            console.error("Failed to decode token or parse user data:", error);
            localStorage.removeItem('token'); // Remove invalid token
            localStorage.removeItem('user'); // Remove invalid user data
            return {
                user: null,
                loading: false,
                error: null,
                message: null, // Initialize message
                isAuthenticated: false,
            };
        }
    }
    return {
        user: null,
        loading: false,
        error: null,
        message: null, // Initialize message
        isAuthenticated: false,
    };
};

const initialState: AuthState = getInitialAuthState();

export const login = createAsyncThunk<LoginResponse, { email: string; password: string }>( // Change return type to LoginResponse
    'auth/login',
    async (payload, thunkAPI) => {
        try {
            const res = await api.post<LoginResponse>('/auth/login', payload);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user)); // Store user object
            return res.data; // Return full response to get message
        } catch (err: any) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const register = createAsyncThunk<RegisterResponse, { name: string; email: string; password: string }>( // Change return type to RegisterResponse
    'auth/register',
    async (payload, thunkAPI) => {
        try {
            const res = await api.post<RegisterResponse>('/auth/register', payload);
            return res.data; // Return full response to get message
        } catch (err: any) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem('token');
            localStorage.removeItem('user'); // Remove user object
            state.message = null; // Clear message on logout
        },
        // Action to rehydrate auth state from token on app load
        rehydrateAuth: (state) => {
            const token = localStorage.getItem('token');
            const userJson = localStorage.getItem('user');

            if (token && userJson) {
                try {
                    const decodedToken: { exp: number } = jwtDecode(token);
                    const currentTime = Date.now() / 1000;

                    if (decodedToken.exp < currentTime) {
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        state.user = null;
                        state.isAuthenticated = false;
                        state.message = null; // Clear message
                        return;
                    }

                    const storedUser: User = JSON.parse(userJson);
                    state.user = storedUser;
                    state.isAuthenticated = true;
                    state.message = null; // Clear message on rehydrate
                } catch (error) {
                    console.error("Failed to decode token or parse user data during rehydration:", error);
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    state.user = null;
                    state.isAuthenticated = false;
                    state.message = null; // Clear message
                }
            } else {
                state.user = null;
                state.isAuthenticated = false;
                state.message = null; // Clear message
            }
        },
    },
    extraReducers: (builder) => {
        builder
            // login
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.message = null; // Clear message on pending
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user; // Access user from payload
                state.isAuthenticated = true;
                state.message = action.payload.message; // Set success message
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                state.message = null; // Clear message on error
                state.isAuthenticated = false; // Ensure isAuthenticated is false on login failure
            })
            // register
            .addCase(register.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.message = null; // Clear message on pending
            })
            .addCase(register.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user; // Access user from payload
                state.isAuthenticated = true;
                state.message = action.payload.message; // Set success message
            })
            .addCase(register.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                state.message = null; // Clear message on error
                state.isAuthenticated = false; // Ensure isAuthenticated is false on register failure
            });
    },
});

export const { logout, rehydrateAuth } = authSlice.actions;
export default authSlice.reducer;
