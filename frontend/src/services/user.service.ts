import api from "../api/client";
import { v4 as uuidv4 } from "uuid";

interface Country{
    id: number,
    iso: string,
    name: string
}

export interface User {
    first_name: string;
    last_name: string;
    email: string;
    age: number;
    country_data: Country;
}

export interface UsersResponse {
    count: number;
    total_pages: number;
    current_page: number;
    next: number;
    previous: number;
    results: User[];
}

interface Params {
    page: number;
    limit: number;
    country?: string;
    search?: string;
}

export async function getUsers(
    params: Params
): Promise<UsersResponse> {
    const response = await api.get("/v1/get-users/", {
        params,
    });

    return response.data;
}

export async function createUser(
    user: User
) {
    const idempotencyKey = uuidv4();

    const response = await api.post(
        "/v1/users/",
        user,
        {
            headers: {
                "Idempotency-Key":
                idempotencyKey,
            },
        }
    );

    return response.data;
}