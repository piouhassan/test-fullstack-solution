'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSocket } from './useSocket';

export interface ChatMessage {
    id: string;
    userId: string;
    userName: string;
    message: string;
    timestamp: Date;
    replyTo?: string;
    reactions?: Record<string, string[]>;
}

export interface TypingUser {
    userId: string;
    userName: string;
}

interface UseChatReturn {
    messages: ChatMessage[];
    typingUsers: TypingUser[];
    unreadCount: number;
    onlineUsersCount: number;
    sendMessage: (message: string, replyTo?: string) => void;
    sendTyping: () => void;
    addReaction: (messageId: string, emoji: string) => void;
    markAsRead: () => void;
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    connected: boolean;
}

export const useChat = (eventId: string): UseChatReturn => {
    const { socket, connected } = useSocket();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isTyping, setIsTyping] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [onlineUsersCount, setOnlineUsersCount] = useState(0);

    useEffect(() => {
        if (!socket || !connected) return;

        socket.emit('join:live-event', eventId);

        // Écouter les messages du chat
        socket.on('chat:message', (message: ChatMessage) => {
            setMessages((prev) => [...prev, { ...message, timestamp: new Date(message.timestamp) }]);
            setUnreadCount((prev) => prev + 1);
        });

        // Écouter les indicateurs de frappe
        socket.on('chat:typing', ({ userId, userName }: TypingUser) => {
            setTypingUsers((prev) => {
                if (prev.find(u => u.userId === userId)) return prev;
                return [...prev, { userId, userName }];
            });
        });

        socket.on('chat:stop-typing', ({ userId }: { userId: string }) => {
            setTypingUsers((prev) => prev.filter(u => u.userId !== userId));
        });

        // Écouter les réactions
        socket.on('chat:reaction', ({ messageId, emoji, userId }: { messageId: string; emoji: string; userId: string }) => {
            setMessages((prev) => prev.map(msg => {
                if (msg.id === messageId) {
                    const reactions = { ...msg.reactions };
                    if (!reactions[emoji]) reactions[emoji] = [];
                    if (!reactions[emoji].includes(userId)) {
                        reactions[emoji].push(userId);
                    }
                    return { ...msg, reactions };
                }
                return msg;
            }));
        });

        // Écouter le nombre d'utilisateurs en ligne
        socket.on('online-users:count', ({ count }: { count: number }) => {
            setOnlineUsersCount(count);
            console.log('👥 Online users updated:', count);
        });

        // Demander le nombre initial d'utilisateurs
        socket.emit('get:online-users-count', eventId);

        return () => {
            socket.emit('leave:live-event', eventId);
            socket.off('chat:message');
            socket.off('chat:typing');
            socket.off('chat:stop-typing');
            socket.off('chat:reaction');
            socket.off('online-users:count');
        };
    }, [socket, connected, eventId]);

    const sendMessage = useCallback((message: string, replyTo?: string) => {
        if (!socket || !connected) return;

        const userName = localStorage.getItem('chatUserName') || 'Anonyme';

        socket.emit('chat:send-message', {
            eventId,
            message,
            replyTo,
            userName,
        });
    }, [socket, connected, eventId]);

    const sendTyping = useCallback(() => {
        if (!socket || !connected || isTyping) return;

        setIsTyping(true);
        socket.emit('chat:typing', { eventId });

        setTimeout(() => {
            setIsTyping(false);
            socket.emit('chat:stop-typing', { eventId });
        }, 3000);
    }, [socket, connected, eventId, isTyping]);

    const addReaction = useCallback((messageId: string, emoji: string) => {
        if (!socket || !connected) return;

        socket.emit('chat:add-reaction', {
            eventId,
            messageId,
            emoji,
        });
    }, [socket, connected, eventId]);

    const markAsRead = useCallback(() => {
        setUnreadCount(0);
    }, []);

    const filteredMessages = useMemo(() => {
        if (!searchTerm) return messages;

        return messages.filter(msg =>
            msg.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
            msg.userName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [messages, searchTerm]);

    return {
        messages: filteredMessages,
        typingUsers,
        unreadCount,
        onlineUsersCount,
        sendMessage,
        sendTyping,
        addReaction,
        markAsRead,
        searchTerm,
        setSearchTerm,
        connected,
    };
};