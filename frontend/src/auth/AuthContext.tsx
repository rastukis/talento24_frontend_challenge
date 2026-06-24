import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import api from "../api/client";
import {
    getToken,
    removeToken,
    saveToken,
} from "./token";

interface AuthContextType {
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>(
    {} as AuthContextType
);

export function AuthProvider({children,}: {
    children: React.ReactNode;
}) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = getToken();

        if (token) {
            setIsAuthenticated(true);
        }
    }, []);

    async function login(
        email: string,
        password: string
    ) {
        const response = await api.post("/token/", {
            "username": email,
            "password": password,
        });

        const token = response.data.access;

        saveToken(token);

        setIsAuthenticated(true);
    }

    function logout() {
        removeToken();
        setIsAuthenticated(false);
    }

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}