import {
    BrowserRouter,
    Route,
    Routes,
} from "react-router-dom";

import { AuthProvider } from "./auth/AuthContext";

import './App.css'

import Login from "./pages/Login";
import Users from "./pages/Users";

import ProtectedRoute from "./auth/ProtectedRoute";
import CreateUser from "./pages/CreateUser.tsx";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route
                        path="/"
                        element={<Login />}
                    />

                    <Route
                        path="/users"
                        element={
                            <ProtectedRoute>
                                <Users />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/users/create"
                        element={
                            <ProtectedRoute>
                                <CreateUser />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;