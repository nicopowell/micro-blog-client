import { create } from 'zustand';
import clienteAxios from '../helpers/clienteAxios';
import { jwtDecode } from 'jwt-decode';

const getUserDataFromToken = (token) => {
    if(!token) return { userId: null, isAuthenticated: false }
    try {
        const decoded = jwtDecode(token);
        return { userId: decoded.idUsuario, isAuthenticated: true }
    } catch (error) {
        console.error("Error al decodificar el token: ", error)
        return { userId: null, isAuthenticated: false }
    }   
}

const initialToken = sessionStorage.getItem('token') || null;
const initiaUserData = getUserDataFromToken(initialToken)

const useAuthStore = create((set) => ({
    token: initialToken,
    userId: initiaUserData.userId,
    isAuthenticated: initiaUserData.isAuthenticated,

    login: (token) => {
        sessionStorage.setItem('token', token);
        const userData = getUserDataFromToken(token)
        set({ token: token, userId: userData.userId, isAuthenticated: userData.isAuthenticated });
    },

    logout: () => {
        sessionStorage.removeItem('token');
        set({ token: null, userId: null, isAuthenticated: false });
    },
}));

export default useAuthStore;