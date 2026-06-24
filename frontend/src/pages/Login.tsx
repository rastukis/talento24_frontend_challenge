import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(
        e: React.FormEvent
    ) {
        e.preventDefault();
        try {
            await login(email, password);
            navigate("/users");
        } catch {
            alert("Credenciales inválidas");
        }
    }

    return (
        <div className="form-login-container">
            <form onSubmit={handleSubmit} className="form-login-control">
                <h2 className="center-align">Login</h2>
                <input
                    type="email"
                    placeholder="Correo"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />
                <br />
                <br />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />
                <br />
                <br />
                <button type="submit" className="waves-effect waves-light btn">
                    Ingresar
                </button>
            </form>
        </div>
    );
}