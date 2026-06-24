import { useEffect, useState } from "react";

import {getCountries} from "../services/country.service.ts";
import type {Country} from "../services/country.service.ts";

interface Props {
    search: string;
    country: string;
    onSearchChange: (value: string) => void;
    onCountryChange: (value: string) => void;
}

export default function UserFilters({search, country, onSearchChange, onCountryChange}: Props) {

    const [countries, setCountries] = useState<Country[]>([]);

    const [loading, setLoading] = useState(false);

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

    useEffect(() => {
        loadCountries();
    }, []);

    return (
        <div
            style={{
                display: "flex",
                gap: 10,
                marginBottom: 20,
            }}
        >
            <input
                type="text"
                placeholder="Buscar nombre o email"
                value={search}
                onChange={(e) =>
                    onSearchChange(e.target.value)
                }
            />

            {loading ? (
                <p>Cargando...</p>
            ) : (
                <div className="input-field col m6">
                    <select
                        value={country}
                        onChange={(e) =>
                            onCountryChange(e.target.value)
                        }
                        style={{display: "block"}}
                    >
                        <option value="" disabled selected>Selecciona una opción...</option>
                        {countries.map((item_country: Country) => (
                            <option value={item_country.id} key={item_country.id}>{item_country.iso} - {item_country.name}</option>
                        ))}
                    </select>
                </div>

            )}
        </div>
    );
}