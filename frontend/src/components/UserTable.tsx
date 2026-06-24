import type {User} from "../services/user.service.ts";
interface Props {
    users: User[];
}

export default function UsersTable({users,}: Props) {
    return (
        <table className="responsive-table striped">
            <thead>
            <tr>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Email</th>
                <th>Edad</th>
                <th>País</th>
            </tr>
            </thead>

            <tbody>
            {users.map((user: User, index: number) => (
                <tr key={index}>
                    <td>{user.first_name}</td>
                    <td>{user.last_name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>
                    <td>{user.country_data.name}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}