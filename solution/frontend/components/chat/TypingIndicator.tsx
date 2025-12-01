'use client';

import { TypingUser } from '@/hooks/useChat';

interface TypingIndicatorProps {
    users: TypingUser[];
}

export default function TypingIndicator({ users }: TypingIndicatorProps) {
    if (!users || users.length === 0) {
        return null;
    }

    // Formater le message des utilisateurs en train de taper
    const getTypingMessage = () => {
        if (users.length === 1) {
            return `${users[0].userName} est en train d'écrire...`; // userName au lieu de user.name
        }

        if (users.length === 2) {
            return `${users[0].userName} et ${users[1].userName} sont en train d'écrire...`;
        }

        return `${users[0].userName} et ${users.length - 1} autres sont en train d'écrire...`;
    };

    return (
        <div className={`flex items-center space-x-2 p-3 rounded-lg bg-gray-100`}>
            {/* Animation de typing */}
            <div className="flex space-x-1">
                <div className={`w-2 h-2 rounded-full bg-gray-500 animate-bounce`} style={{ animationDelay: '0ms' }}></div>
                <div className={`w-2 h-2 rounded-full bg-gray-500 animate-bounce`} style={{ animationDelay: '150ms' }}></div>
                <div className={`w-2 h-2 rounded-full bg-gray-500 animate-bounce`} style={{ animationDelay: '300ms' }}></div>
            </div>

            {/* Message */}
            <span className={`text-sm text-gray-600`}>
                {getTypingMessage()}
            </span>
        </div>
    );
}