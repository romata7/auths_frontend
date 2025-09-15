import { useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const useSocket = (eventHandlers = {}) => {
    const socketRef = useRef(null);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            // Conectar con el servidor de sockets
            socketRef.current = io(import.meta.env.VITE_SCOKET_URL || 'http://localhost:3000');

            // Unirse a la sala el usuario
            socketRef.current.emit('join-user-rom', user.id);

            // Configurar manejadores de eventos
            Object.entries(eventHandlers).forEach(([event, handler]) => {
                socketRef.current.on(eventHandlers, handler);
            });
        }
        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [user, eventHandlers]);

    return socketRef.current;
};

export default useSocket;