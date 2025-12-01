import { useState, useEffect, useCallback } from 'react';
import { useSocket } from './useSocket';
import { Notification } from '@/types';

interface UseNotificationsReturn {
    notifications: Notification[];
    unreadCount: number;
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    removeNotification: (id: string) => void;
    clearAll: () => void;
}

export const useNotifications = (): UseNotificationsReturn => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const { socket, connected } = useSocket();

    // Load notifications from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('notifications');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setNotifications(parsed.map((n: any) => ({
                    ...n,
                    timestamp: new Date(n.timestamp)
                })));
            } catch (error) {
                console.error('Failed to load notifications from localStorage:', error);
            }
        }
    }, []);

    // Save to localStorage when notifications change
    useEffect(() => {
        localStorage.setItem('notifications', JSON.stringify(notifications));
    }, [notifications]);

    // Socket event listeners for real-time notifications
    useEffect(() => {
        if (!socket || !connected) return;

        const handleNewOrder = (data: any) => {
            addNotification({
                userId: "",
                type: 'new-order',
                title: 'Nouvelle commande !',
                message: `Commande #${data.orderId} reçue`,
                data,
                priority: 'high'
            });
        };

        const handleProductFeatured = (data: any) => {
            addNotification({
                userId: "",
                type: 'product-featured',
                title: 'Produit mis en avant',
                message: `"${data.productName}" est maintenant en vedette`,
                data,
                priority: 'medium'
            });
        };

        const handleViewerJoined = (data: any) => {
            addNotification({
                userId: "",
                type: 'viewer-joined',
                title: 'Nouveau viewer',
                message: `${data.viewerName} a rejoint le live`,
                data,
                priority: 'low'
            });
        };

        const handleLowStock = (data: any) => {
            addNotification({
                userId: "",
                type: 'low-stock',
                title: 'Stock faible',
                message: `"${data.productName}" - Plus que ${data.remainingStock} unités`,
                data,
                priority: 'high'
            });
        };

        socket.on('notification:new-order', handleNewOrder);
        socket.on('notification:product-featured', handleProductFeatured);
        socket.on('notification:viewer-joined', handleViewerJoined);
        socket.on('notification:low-stock', handleLowStock);

        return () => {
            socket.off('notification:new-order', handleNewOrder);
            socket.off('notification:product-featured', handleProductFeatured);
            socket.off('notification:viewer-joined', handleViewerJoined);
            socket.off('notification:low-stock', handleLowStock);
        };
    }, [socket, connected]);

    const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
        const newNotification: Notification = {
            ...notification,
            id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date(),
            read: false
        };

        setNotifications(prev => [newNotification, ...prev]);

        // Play sound for high priority notifications
        if (notification.priority === 'high') {
            playNotificationSound();
        }
    }, []);

    const markAsRead = useCallback((id: string) => {
        setNotifications(prev =>
            prev.map(notif =>
                notif.id === id ? { ...notif, read: true } : notif
            )
        );
    }, []);

    const markAllAsRead = useCallback(() => {
        setNotifications(prev =>
            prev.map(notif => ({ ...notif, read: true }))
        );
    }, []);

    const removeNotification = useCallback((id: string) => {
        setNotifications(prev => prev.filter(notif => notif.id !== id));
    }, []);

    const clearAll = useCallback(() => {
        setNotifications([]);
    }, []);

    const unreadCount = notifications.filter(notif => !notif.read).length;

    return {
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        removeNotification,
        clearAll
    };
};

const playNotificationSound = () => {
    const audio = new Audio('/sounds/notification.mp3');
    audio.volume = 0.3;
    audio.play().catch(() => {
        // Ignore errors if audio can't play
    });
};