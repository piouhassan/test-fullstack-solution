'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useChat, ChatMessage, TypingUser } from '@/hooks/useChat';
import ChatMessageComponent from './ChatMessage';
import ChatInput from './ChatInput';
import TypingIndicator from './TypingIndicator';
import EmojiPicker from './EmojiPicker';
import { User } from '@/types';
import { Users, MoreVertical, Search, Wifi, WifiOff, User as UserIcon, X, Check } from 'lucide-react';

interface EnhancedChatProps {
    liveEventId: string;
}

// Hook pour gérer le nom d'utilisateur
const useUserName = () => {
    const [userName, setUserName] = useState('');
    const [isNameSet, setIsNameSet] = useState(false);

    useEffect(() => {
        const savedName = localStorage.getItem('chatUserName');
        if (savedName) {
            setUserName(savedName);
            setIsNameSet(true);
        }
    }, []);

    const saveUserName = (name: string) => {
        localStorage.setItem('chatUserName', name);
        setUserName(name);
        setIsNameSet(true);
    };

    const clearUserName = () => {
        localStorage.removeItem('chatUserName');
        setUserName('');
        setIsNameSet(false);
    };

    return { userName, isNameSet, saveUserName, clearUserName };
};

// Modal pour définir le nom
const UserNameModal = ({ isOpen, onClose, onSave }: { isOpen: boolean; onClose: () => void; onSave: (name: string) => void }) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = () => {
        if (!firstName.trim()) {
            setError('Le prénom est requis');
            return;
        }

        const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
        onSave(fullName);
        setFirstName('');
        setLastName('');
        setError('');
        onClose();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <UserIcon className="w-5 h-5" />
                        Présentez-vous
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <p className="text-sm text-gray-600">
                        Pour participer au chat en direct, veuillez entrer votre nom et prénom.
                    </p>

                    <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                            Prénom <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            value={firstName}
                            onChange={(e) => {
                                setFirstName(e.target.value);
                                setError('');
                            }}
                            onKeyPress={handleKeyPress}
                            placeholder="Jean"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            maxLength={50}
                        />
                    </div>

                    <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                            Nom
                        </label>
                        <input
                            type="text"
                            id="lastName"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Dupont"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            maxLength={50}
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-600">{error}</p>
                    )}

                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={onClose}
                            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Annuler
                        </button>
                        <button
                            onClick={handleSubmit}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                        >
                            <Check className="w-4 h-4" />
                            Confirmer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function EnhancedChat({liveEventId}: EnhancedChatProps) {
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [currentMessage, setCurrentMessage] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [showNameModal, setShowNameModal] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const chatInputRef = useRef<HTMLTextAreaElement>(null);

    const { userName, isNameSet, saveUserName } = useUserName();

    const {
        messages,
        typingUsers,
        unreadCount,
        sendMessage,
        sendTyping,
        addReaction,
        markAsRead,
        searchTerm,
        setSearchTerm,
        connected,
        onlineUsersCount
    } = useChat(liveEventId);


    useEffect(() => {
        if (!isNameSet && !localStorage.getItem("chatUserName")) {
            setShowNameModal(true);
        }
    }, [isNameSet]);

    // const scrollToBottom = useCallback(() => {
    //     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    // }, []);
    //
    // useEffect(() => {
    //     if (messages.length > 0) {
    //         scrollToBottom();
    //     }
    // }, [messages, scrollToBottom]);

    useEffect(() => {
        markAsRead();
    }, [messages, markAsRead]);

    const handleSendMessage = useCallback((content: string) => {
        if (!isNameSet) {
            setShowNameModal(true);
            return;
        }
        sendMessage(content);
        setCurrentMessage('');
    }, [sendMessage, isNameSet]);

    const handleReply = useCallback((message: ChatMessage, content: string) => {
        if (!isNameSet) {
            setShowNameModal(true);
            return;
        }
        sendMessage(content, message.id);
        setCurrentMessage('');
    }, [sendMessage, isNameSet]);

    const handleReaction = useCallback((messageId: string, emoji: string) => {
        if (!isNameSet) {
            setShowNameModal(true);
            return;
        }
        addReaction(messageId, emoji);
    }, [addReaction, isNameSet]);

    const handleTyping = useCallback((isTyping: boolean) => {
        if (isTyping && isNameSet) {
            sendTyping();
        }
    }, [sendTyping, isNameSet]);

    const handleEmojiSelect = useCallback((emoji: string) => {
        setCurrentMessage(prev => prev + emoji);

        setTimeout(() => {
            if (chatInputRef.current) {
                chatInputRef.current.focus();
                const length = chatInputRef.current.value.length;
                chatInputRef.current.setSelectionRange(length, length);
            }
        }, 0);

        setShowEmojiPicker(false);
    }, []);

    const handleEmojiPickerToggle = useCallback(() => {
        setShowEmojiPicker(prev => !prev);
    }, []);

    const handleEmojiPickerClose = useCallback(() => {
        setShowEmojiPicker(false);
    }, []);

    return (
        <>
            <div className={`flex flex-col h-[calc(100vh-265px)] bg-white text-gray-900 border border-gray-200 rounded-lg relative`}>

                <div className={`border-b border-gray-200 px-4 py-3`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <h3 className="font-mono font-semibold text-sm flex items-center gap-2">
                                <Users className="w-4 h-4" />
                                Chat en direct
                            </h3>

                            {unreadCount > 0 && (
                                <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full font-mono font-semibold">
                                    {unreadCount}
                                </span>
                            )}

                            {connected ? (
                                <Wifi className="w-3 h-3 text-green-600" />
                            ) : (
                                <WifiOff className="w-3 h-3 text-red-600" />
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowSearch(!showSearch)}
                                className={`p-1.5 rounded transition-colors hover:bg-gray-100 text-gray-600`}
                            >
                                <Search className="w-4 h-4" />
                            </button>

                            {isNameSet && (
                                <button
                                    onClick={() => setShowNameModal(true)}
                                    className={`p-1.5 rounded transition-colors hover:bg-gray-100 text-gray-600`}
                                    title="Modifier mon nom"
                                >
                                    <UserIcon className="w-4 h-4" />
                                </button>
                            )}

                            <button className={`p-1.5 rounded transition-colors hover:bg-gray-100 text-gray-600`}>
                                <MoreVertical className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {showSearch && (
                        <div className="mt-3">
                            <input
                                type="text"
                                placeholder="Rechercher dans le chat..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className={`w-full px-3 py-2 text-sm rounded-md border font-mono focus:outline-none bg-white border-gray-300 text-gray-900 focus:border-gray-900`}
                            />
                        </div>
                    )}

                    {isNameSet && (
                        <p className="text-xs font-mono text-gray-500 mt-2">
                            Connecté en tant que <span className="font-semibold">{userName}</span>
                        </p>
                    )}

                    <p className="text-xs font-mono text-gray-500 mt-1">
                        {onlineUsersCount} spectateur(s)
                    </p>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {!isNameSet && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center">
                            <p className="text-sm text-yellow-800 mb-2">
                                Veuillez définir votre nom pour participer au chat
                            </p>
                            <button
                                onClick={() => setShowNameModal(true)}
                                className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm"
                            >
                                Définir mon nom
                            </button>
                        </div>
                    )}

                    {messages.length === 0 ? (
                        <div className="flex items-center justify-center h-32">
                            <p className={`text-sm font-mono text-gray-500`}>
                                Aucun message pour le moment
                            </p>
                        </div>
                    ) : (
                        <>
                            {messages.map((message) => (
                                <ChatMessageComponent
                                    key={message.id}
                                    message={message}
                                    onReply={handleReply}
                                    onReaction={handleReaction}
                                />
                            ))}

                            <TypingIndicator users={typingUsers}  />
                            <div ref={messagesEndRef} />
                        </>
                    )}
                </div>

                <div className={`p-4 border-t border-gray-200 relative`}>
                    <ChatInput
                        ref={chatInputRef}
                        onSendMessage={handleSendMessage}
                        onTyping={handleTyping}
                        onEmojiPickerToggle={handleEmojiPickerToggle}
                        disabled={!connected || !isNameSet}
                        value={currentMessage}
                        onChange={setCurrentMessage}
                    />

                    {showEmojiPicker && (
                        <EmojiPicker
                            onEmojiSelect={handleEmojiSelect}
                            onClose={handleEmojiPickerClose}
                            position="top"
                        />
                    )}
                </div>
            </div>

            <UserNameModal
                isOpen={showNameModal}
                onClose={() => {
                    if (isNameSet) {
                        setShowNameModal(false);
                    }
                }}
                onSave={saveUserName}
            />
        </>
    );
}