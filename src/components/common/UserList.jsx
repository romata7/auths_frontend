import { useState } from "react";
import useSocket from "../../hooks/useSocket";

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Manejador de eventos para actualizaciones en tiempo real
    const handleUserUpdate = updatedUser => {
        setUsers(prevUsers =>
            prevUsers.map(user =>
                user.id === updatedUser.id ? updatedUser : user
            )
        );
    };

    // Conectar al socket y escuchar actualizaciones
    useSocket({
        'user-updated': handleUserUpdate,
        'user-created': newUser => {
            setUsers(prevUsers => [...prevUsers, newUser]);
        }
    });

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await api.get('/users');
                setUsers(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error al cargar usuario:', error);
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) return <div>Cargando usuarios...</div>;

    return (
        <div>
            <h2>Lista de Usuarios</h2>
            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        {user.name} ({user.username} - {user.role})
                    </li>
                ))}
            </ul>
        </div>
    );
};
export default UserList;