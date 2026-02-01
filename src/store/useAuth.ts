import { create } from 'zustand';
import api from '@/lib/api';

interface User {
    id: string;
    name: string;
    email: string;
    role: 'STUDENT' | 'ADMIN';
}

interface Profile {
    id: string;
    userId: string;
    currentStage: string; // EducationStage
    marks?: any;
    rank?: number;
    interests: string[];
    financialBg?: string; // FinancialBg
    locationPref: string[];
    careerGoal?: string; // CareerGoal
    timeline?: string;
}

interface AuthState {
    user: User | null;
    profile: Profile | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;

    login: (credentials: any) => Promise<void>;
    register: (data: any) => Promise<void>;
    logout: () => void;
    checkAuth: () => void;
    getProfile: () => Promise<void>;
    updateProfile: (data: any) => Promise<void>;
}

export const useAuth = create<AuthState>((set, get) => ({
    user: null,
    profile: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,

    login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/login', credentials);
            const { access_token, user } = response.data;

            localStorage.setItem('token', access_token);
            localStorage.setItem('user', JSON.stringify(user));

            set({
                token: access_token,
                user,
                isAuthenticated: true,
                isLoading: false
            });

            // Fetch profile after login
            await get().getProfile();
        } catch (error: any) {
            set({
                isLoading: false,
                error: error.response?.data?.message || 'Login failed. Please check your credentials.'
            });
            throw error;
        }
    },

    register: async (data) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/register', data);
            set({ isLoading: false });
            return response.data;
        } catch (error: any) {
            set({
                isLoading: false,
                error: error.response?.data?.message || 'Registration failed. Please try again.'
            });
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({
            user: null,
            profile: null,
            token: null,
            isAuthenticated: false
        });
    },

    checkAuth: () => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        const userStr = typeof window !== 'undefined' ? localStorage.getItem('user') : null;

        if (token && userStr) {
            try {
                const user = JSON.parse(userStr);
                set({
                    token,
                    user,
                    isAuthenticated: true
                });
                // Optionally fetch profile if not present
                if (!get().profile) {
                    get().getProfile();
                }
            } catch (e) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false
                });
            }
        }
    },

    getProfile: async () => {
        try {
            const response = await api.get('/profile');
            set({ profile: response.data });
        } catch (error) {
            // console.error('Failed to fetch profile', error);
        }
    },

    updateProfile: async (data) => {
        set({ isLoading: true });
        try {
            const response = await api.put('/profile', data);
            set({ profile: response.data, isLoading: false });
        } catch (error: any) {
            set({ isLoading: false, error: 'Failed to update profile' });
            throw error;
        }
    }
}));
