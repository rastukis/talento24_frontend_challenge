import { useEffect, useState} from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";

import UsersTable from "../components/UserTable.tsx";
import Pagination from "../components/Pagination.tsx";
import UserFilters from "../components/UserFilters.tsx";

import { getUsers } from "../services/user.service.ts";
import type {User} from "../services/user.service.ts";

export default function Users() {
    const { logout } = useAuth();

    const [users, setUsers] = useState<User[]>([]);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [next, setNext] = useState(null);
    const [previous, setPrevious] = useState(null);

    const [search, setSearch] = useState("");

    const [country, setCountry] = useState("");

    const [loading, setLoading] = useState(false);

    async function loadUsers() {
        try {
            setLoading(true);
            const response = await getUsers({
                page,
                limit: 10,
                country,
                search,
            });

            setUsers(response.results);
            setNext(response.next);
            setPrevious(response.previous);
            setTotalPages(response.total_pages);
        } catch (error) {
            console.error(error);
            alert("Error cargando usuarios");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadUsers();
    }, [page, search, country]);

    return (
        <div style={{ padding: 40 }}>
            <div className="header">
                <h2>Usuarios</h2>
                <div>
                    <Link to="/users/create" className="btn btn-small">Agregar usuario</Link>
                </div>
            </div>

            <div className="filters">
                <UserFilters
                    search={search}
                    country={country}
                    onSearchChange={(value) => {
                        setPage(1);
                        setSearch(value);
                    }}
                    onCountryChange={(value) => {
                        setPage(1);
                        setCountry(value);
                    }}
                />
            </div>


            {loading ? (
                <p>Cargando...</p>
            ) : (
                <>
                    <UsersTable users={users} />

                    <Pagination
                        page={page}
                        totalPages={totalPages}
                        previous={previous}
                        next={next}
                        onPageChange={setPage}
                    />
                </>
            )}
        </div>
    );
}