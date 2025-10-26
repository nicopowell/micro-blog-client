import { create } from 'zustand';
import clienteAxios from '../helpers/clienteAxios';

const initialToken = sessionStorage.getItem('token') || null;

const useAuthStore = create((set) => ({
    token: initialToken,
    isAuthenticated: !!initialToken,

    login: (token) => {
        sessionStorage.setItem('token', token);
        set({ token: token, isAuthenticated: true });
    },

    logout: () => {
        sessionStorage.removeItem('token');
        set({ token: null, isAuthenticated: false });
    },
}));

export default useAuthStore;