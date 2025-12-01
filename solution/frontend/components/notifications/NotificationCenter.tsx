'use client';

import { useState, useRef, useEffect } from 'react';
import { useNotifications } from '@/hooks/useNotifications';
import NotificationItem from './NotificationItem';
import { Notification } from '@/types';
import {generateMockNotifications} from "@/lib/notificationGenerator";
import {Bell, BellIcon} from "lucide-react";

function NotificationCenter() {
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState('all');
    const [notifications, setNotifications] = useState(() => generateMockNotifications(10));
    const dropdownRef = useRef(null);

    const unreadCount = notifications.filter(n => !n.read).length;

    useEffect(() => {
        const handleClickOutside = (event: { target: any; }) => {
            // @ts-ignore
            if (dropdownRef.current && !dropdownRef?.current?.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredNotifications = notifications.filter(notif =>
        filter === 'all' ? true : !notif.read
    );

    const markAsRead = (id : string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const removeNotification = (id : string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg focus:outline-none transition-all"
            >
                <Bell className="h-6 w-6" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-mono font-bold shadow-lg">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-3 w-[420px] bg-white rounded-lg shadow-2xl border-2 border-gray-200 z-50">
                    <div className="flex items-center justify-between p-5 border-b-2 border-gray-200 bg-gray-50">
                        <h3 className="font-bold text-gray-900 font-mono text-lg flex items-center gap-2">
                            <Bell className="w-5 h-5" />
                            Notifications
                        </h3>
                        <div className="flex items-center space-x-3">
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="text-xs border-2 border-gray-300 rounded-md px-3 py-1.5 font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
                            >
                                <option value="all">Toutes</option>
                                <option value="unread">Non lues</option>
                            </select>

                            {unreadCount > 0 && (
                                <button
                                    onClick={markAllAsRead}
                                    className="text-xs text-gray-900 hover:text-black font-mono font-bold underline"
                                >
                                    Tout lire
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="max-h-[500px] overflow-y-auto p-3 bg-gray-50">
                        {filteredNotifications.length === 0 ? (
                            <div className="p-12 text-center text-gray-500 font-mono text-sm">
                                <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                <p className="font-semibold">Aucune notification</p>
                            </div>
                        ) : (
                            filteredNotifications.map((notification) => (
                                <NotificationItem
                                    key={notification.id}
                                    notification={notification}
                                    onClick={() => {
                                        markAsRead(notification.id);
                                        setIsOpen(false);
                                    }}
                                    onRemove={() => removeNotification(notification.id)}
                                />
                            ))
                        )}
                    </div>

                    <div className="p-4 border-t-2 border-gray-200 bg-gray-50">
                        <button className="w-full text-sm text-center text-gray-700 hover:text-black py-2.5 font-mono font-bold transition-colors hover:bg-gray-100 rounded-md border-2 border-gray-300 hover:border-gray-900">
                            Voir toutes les notifications →
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default NotificationCenter;