'use client';

import { memo, useMemo, useState } from 'react';
import { ChatMessage as ChatMessageType } from '@/hooks/useChat';
import EmojiPicker from './EmojiPicker';
import { User } from '@/types';

interface ChatMessageProps {
    message: ChatMessageType;
    onReply: (message: ChatMessageType, content: string) => void;
    onReaction: (messageId: string, emoji: string) => void;
    replyToMessage?: ChatMessageType;
}

function ChatMessage({
                         message,
                         onReply,
                         onReaction,
                         replyToMessage
                     }: ChatMessageProps) {
    const [showReplyInput, setShowReplyInput] = useState(false);
    const [replyContent, setReplyContent] = useState('');
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const formattedTime = useMemo(() => {
        return new Date(message.timestamp).toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
        });
    }, [message.timestamp]);

    const reactionCounts = useMemo(() => {
        if (!message.reactions) return {};
        return Object.entries(message.reactions).reduce((acc, [emoji, users]) => {
            acc[emoji] = users.length;
            return acc;
        }, {} as Record<string, number>);
    }, [message.reactions]);

    const userName = localStorage.getItem('chatUserName')
    const isOwnMessage = message.userName === userName;

    const handleReplySubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (replyContent.trim()) {
            onReply(message, replyContent);
            setReplyContent('');
            setShowReplyInput(false);
        }
    };

    const handleEmojiSelect = (emoji: string) => {
        onReaction(message.id, emoji);
        setShowEmojiPicker(false);
    };

    const handleReplyClick = () => {
        setShowReplyInput(true);
    };

    return (
        <div className={`group relative px-4 py-2 transition-colors hover:bg-gray-50
        ${isOwnMessage ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}>
            <div className="flex items-start space-x-3">
                {/* Avatar */}
                <div className="flex-shrink-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                        isOwnMessage
                            ? 'bg-gradient-to-br from-green-500 to-green-500'
                            : 'bg-gradient-to-br from-blue-500 to-blue-600'
                    }`}>
                        {message.userName.charAt(0).toUpperCase()}
                    </div>
                </div>

                {/* Message Content */}
                <div className="flex-1 min-w-0">
                    {/* Header avec nom et heure */}
                    <div className="flex items-baseline space-x-2">
            <span className={`font-semibold text-gray-900`}>
              {message.userName}
                {isOwnMessage && (
                    <span className="ml-2 text-xs text-blue-600 dark:text-blue-400">(Vous)</span>
                )}
            </span>
                        <span className={`text-xs text-gray-500`}>
              {formattedTime}
            </span>
                    </div>

                    {/* Message de réponse (si applicable) */}
                    {replyToMessage && (
                        <div className={`mt-1 pl-3 border-l-2 border-gray-300 text-gray-600 text-sm`}>
                            <span className="font-medium">{replyToMessage.userName}: </span>
                            <span>{replyToMessage.message}</span>
                        </div>
                    )}

                    {/* Contenu du message */}
                    <p className={`mt-1 break-words text-gray-800`}>
                        {message.message}
                    </p>

                    {/* Réactions */}
                    {Object.keys(reactionCounts).length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                            {Object.entries(reactionCounts).map(([emoji, count]) => (
                                <button
                                    key={emoji}
                                    onClick={() => onReaction(message.id, emoji)}
                                    className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-sm transition-colors bg-gray-100 hover:bg-gray-200 text-gray-600`}
                                >
                                    <span>{emoji}</span>
                                    <span className="text-xs">{count}</span>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input de réponse */}
                    {showReplyInput && (
                        <form onSubmit={handleReplySubmit} className="mt-3">
                            <div className="flex space-x-2">
                                <input
                                    type="text"
                                    value={replyContent}
                                    onChange={(e) => setReplyContent(e.target.value)}
                                    placeholder={`Répondre à ${message.userName}...`}
                                    className={`flex-1 px-3 py-2 rounded border text-sm bg-white border-gray-300 text-gray-900 placeholder-gray-500
                                   `}
                                    autoFocus
                                />
                                <button
                                    type="submit"
                                    disabled={!replyContent.trim()}
                                    className={`px-4 py-2 rounded text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white disabled:bg-gray-300`}
                                >
                                    Envoyer
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowReplyInput(false)}
                                    className={`px-3 py-2 rounded text-sm bg-gray-200 hover:bg-gray-300 text-gray-600`}
                                >
                                    Annuler
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                {/* Actions (apparaissent au survol) */}
                <div className={`flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1 text-gray-500`}>
                    {/* Bouton Répondre */}
                    <button
                        onClick={handleReplyClick}
                        className={`p-2 rounded transition-colors hover:bg-gray-200 hover:text-gray-700`}
                        title="Répondre"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                        </svg>
                    </button>

                    {/* Bouton Réactions */}
                    <div className="relative">
                        <button
                            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                            className={`p-2 rounded transition-colors hover:bg-gray-200 hover:text-gray-700`}
                            title="Ajouter une réaction"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </button>

                        {showEmojiPicker && (
                            <div className="absolute right-0 top-full z-10 mt-1">
                                <EmojiPicker
                                    onEmojiSelect={handleEmojiSelect}
                                    onClose={() => setShowEmojiPicker(false)}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default memo(ChatMessage);