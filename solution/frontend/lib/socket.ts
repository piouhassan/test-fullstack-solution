import { io, Socket } from 'socket.io-client';

class SocketService {
    private socket: Socket | null = null;
    private static instance: SocketService;

    public static getInstance(): SocketService {
        if (!SocketService.instance) {
            SocketService.instance = new SocketService();
        }
        return SocketService.instance;
    }

    public connect(url: string): Promise<Socket> {
        return new Promise((resolve, reject) => {
            this.socket = io(url, {
                transports: ['websocket'],
                timeout: 10000,
            });

            this.socket.on('connect', () => {
                console.log('Connected to server');
                resolve(this.socket!);
            });

            this.socket.on('connect_error', (error) => {
                console.error('Connection error:', error);
                reject(error);
            });

            this.socket.on('disconnect', (reason) => {
                console.log('Disconnected:', reason);
            });
        });
    }

    public getSocket(): Socket | null {
        return this.socket;
    }

    public disconnect(): void {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    public joinRoom(room: string): void {
        if (this.socket) {
            this.socket.emit('join:room', room);
        }
    }

    public leaveRoom(room: string): void {
        if (this.socket) {
            this.socket.emit('leave:room', room);
        }
    }

    public onEvent(event: string, callback: (...args: any[]) => void): void {
        if (this.socket) {
            this.socket.on(event, callback);
        }
    }

    public offEvent(event: string, callback?: (...args: any[]) => void): void {
        if (this.socket) {
            this.socket.off(event, callback);
        }
    }

    public emitEvent(event: string, data: any): void {
        if (this.socket) {
            this.socket.emit(event, data);
        }
    }
}

export const socketService = SocketService.getInstance();