import {useEffect, useState} from "react";
import { Link } from "react-router-dom";

import { createUser } from "../services/user.service";

import {getCountries} from "../services/country.service.ts";
import type {Country} from "../services/country.service.ts";

export default function CreateUser() {
    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        email: "",
        age: "",
        country: "",
    });

    const [loading, setLoading] = useState(false);

    const [countries, setCountries] = useState<Country[]>([]);

    async function loadCountries(){
        try {
            setLoading(true);
            const response = await getCountries();
            console.log(response);
            setCountries(response.results);
        }
        catch (error){
            console.log(error);
        }
        finally {
            setLoading(false);
            console.log(loading);
        }
    }

    async function handleSubmit(
        e: React.FormEvent
    ) {
        e.preventDefault();

        try {
            setLoading(true);

            await createUser({
                first_name: form.first_name,
                last_name: form.last_name,
                email: form.email,
                age: Number(form.age),
                country: form.country,
            });

            alert("Usuario creado");

            setForm({
                first_name: "",
                last_name: "",
                email: "",
                age: "",
                country: "",
            });
        } catch (error) {
            console.error(error);

            alert(
                "Error creando usuario"
            );
        } finally {
            setLoading(false);
        }
    }

    function updateField(
        field: string,
        value: string
    ) {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    }

    useEffect(() => {
        loadCountries();
    }, []);

    return (
        <div style={{ padding: 40 }}>
            <h2>Crear Usuario</h2>

            <form onSubmit={handleSubmit}>
                <div className="input-field">
                    <input
                        type="text"
                        placeholder="Nombre"
                        value={form.first_name}
                        onChange={(e) =>
                            updateField(
                                "first_name",
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <div className="input-field">
                    <input
                        type="text"
                        placeholder="Apellido"
                        value={form.last_name}
                        onChange={(e) =>
                            updateField(
                                "last_name",
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <div className="input-field">
                    <input
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) =>
                            updateField(
                                "email",
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <div className="input-field">
                    <input
                        type="number"
                        placeholder="Edad"
                        value={form.age}
                        onChange={(e) =>
                            updateField(
                                "age",
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <div className="input-field">
                    <select
                        value={form.country}
                        onChange={(e) =>
                            updateField(
                                "country",
                                e.target.value
                            )
                        }
                        style={{display: "block"}}
                    >
                        <option value="" disabled selected>Selecciona una opción...</option>
                        {countries.map((item_country: Country) => (
                            <option value={item_country.id} key={item_country.id}>{item_country.iso} - {item_country.name}</option>
                        ))}
                    </select>
                </div>

                <br />

                <button
                    type="submit"
                    disabled={loading}
                    className="btn"
                    style={{marginRight: "1rem"}}
                >
                    {loading
                        ? "Creando..."
                        : "Crear Usuario"}
                </button>

                <Link to="/users" className="btn">Regresar</Link>


            </form>
        </div>
    );
}