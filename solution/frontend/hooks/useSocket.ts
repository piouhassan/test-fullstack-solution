import { useEffect, useState, useRef } from 'react';
import { Socket } from 'socket.io-client';
import { socketService } from '@/lib/socket';

interface UseSocketReturn {
    socket: Socket | null;
    connected: boolean;
    error: string | null;
    reconnect: () => void;
}

export const useSocket = (url?: string): UseSocketReturn => {
    const [connected, setConnected] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        const initSocket = async () => {
            try {
                setError(null);
                const socketUrl = url || process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:7000';

                const socket = await socketService.connect(socketUrl);
                socketRef.current = socket;

                socket.on('connect', () => {
                    setConnected(true);
                    setError(null);
                });

                socket.on('disconnect', () => {
                    setConnected(false);
                });

                socket.on('connect_error', (err) => {
                    setError(`Connection failed: ${err.message}`);
                    setConnected(false);
                });

                socket.on('reconnect_attempt', () => {
                    console.log('Attempting to reconnect...');
                });

                socket.on('reconnect', () => {
                    setError(null);
                    setConnected(true);
                });

            } catch (err) {
                setError(err instanceof Error ? err.message : 'Connection failed');
                setConnected(false);
            }
        };

        initSocket();

        return () => {
            if (socketRef.current) {
                socketRef.current.off('connect');
                socketRef.current.off('disconnect');
                socketRef.current.off('connect_error');
                socketRef.current.off('reconnect_attempt');
                socketRef.current.off('reconnect');
            }
        };
    }, [url]);

    const reconnect = () => {
        socketService.disconnect();
        const socketUrl = url || process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001';
        socketService.connect(socketUrl);
    };

    return {
        socket: socketRef.current,
        connected,
        error,
        reconnect
    };
};