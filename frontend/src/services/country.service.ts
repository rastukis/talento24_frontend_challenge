import api from "../api/client";

export interface Country{
    id: number,
    iso: string,
    name: string
}

export interface CountryResponse {
    data: Country[];
}

export async function getCountries(): Promise<CountryResponse> {
    const response = await api.get("/v1/countries/");
    return response.data;
}