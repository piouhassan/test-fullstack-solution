'use client';

import { useState } from 'react';
import { Notification} from '@/types';
import {X} from "lucide-react";

interface NotificationItemProps {
    notification: Notification;
    onClick: () => void;
    onRemove: () => void;
    showActions?: boolean;
}

function NotificationItem({ notification, onClick, onRemove } : NotificationItemProps) {
    const notificationConfig = {
        'new-order': { icon: '🛒', bgColor: 'bg-green-50', borderColor: 'border-green-300', textColor: 'text-green-800' },
        'order-status-changed': { icon: '📦', bgColor: 'bg-blue-50', borderColor: 'border-blue-300', textColor: 'text-blue-800' },
        'payment-received': { icon: '💳', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-300', textColor: 'text-emerald-800' },
        'product-featured': { icon: '⭐', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-300', textColor: 'text-yellow-800' },
        'low-stock': { icon: '⚠️', bgColor: 'bg-orange-50', borderColor: 'border-orange-300', textColor: 'text-orange-800' },
        'event-reminder': { icon: '⏰', bgColor: 'bg-indigo-50', borderColor: 'border-indigo-300', textColor: 'text-indigo-800' }
    }  as const;

    type NotificationType = keyof typeof notificationConfig;

    const config = notificationConfig[notification.type as NotificationType]
        || { icon: '🔔', bgColor: 'bg-gray-50', borderColor: 'border-gray-300', textColor: 'text-gray-800' };


    const formatTimeAgo = (date: number | Date | undefined) => {
        if (!date) return "";
        const dateObj = typeof date === "number" ? new Date(date) : date;
        const now = new Date();
        const diffInMinutes = Math.floor((now.getTime() - dateObj.getTime()) / 60000);
        if (diffInMinutes < 1) return "À l'instant";
        if (diffInMinutes < 60) return `Il y a ${diffInMinutes} min`;
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `Il y a ${diffInHours} h`;
        const diffInDays = Math.floor(diffInHours / 24);
        return `Il y a ${diffInDays} j`;
    };


    return (
        <div
            className={`relative p-5 ${
                notification.read
                    ? 'bg-white border-gray-300'
                    : `${config.bgColor} ${config.borderColor}`
            }  cursor-pointer group rounded-r-md`}
            onClick={onClick}
        >
            {!notification.read && (
                <div className="absolute top-5 left-3 w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse"></div>
            )}

            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onRemove();
                }}
                className="absolute top-3 right-3 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-700 hover:bg-gray-200"
            >
                <X className="w-4 h-4" />
            </button>

            <div className="flex items-start space-x-4 pr-8">
                <div className={`flex-shrink-0 w-12 h-12 rounded-full ${config.bgColor} border-2 ${config.borderColor} flex items-center justify-center text-xl`}>
                    {config.icon}
                </div>

                <div className="flex-1 min-w-0">
                    <h4 className={`text-sm font-bold font-mono ${notification.read ? 'text-gray-900' : config.textColor} mb-1.5`}>
                        {notification.title}
                    </h4>

                    <p className="text-sm text-gray-700 font-mono mb-3 leading-relaxed">
                        {notification.message}
                    </p>

                    {notification.data && (
                        <div className="text-xs text-gray-600 font-mono space-y-1 mb-2 bg-gray-50 p-2 rounded border border-gray-200">
                            {notification.data.orderNumber && <div className="font-semibold">Commande: #{notification.data.orderNumber}</div>}
                            {notification.data.productName && <div>Produit: {notification.data.productName}</div>}
                            {notification.data.amount && <div className="font-bold text-green-700">€{notification.data.amount}</div>}
                        </div>
                    )}

                    <span className="text-xs text-gray-500 font-mono font-semibold inline-block">
            {formatTimeAgo(notification.timestamp)}
          </span>
                </div>
            </div>

            {notification.priority === 'high' && !notification.read && (
                <div className="absolute bottom-3 right-3">
                    <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse"></div>
                </div>
            )}
        </div>
    );
}

export default NotificationItem;