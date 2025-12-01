'use client';

import { useState, useRef, useCallback, useEffect, forwardRef } from 'react';
import { Send, Smile } from 'lucide-react';

interface ChatInputProps {
    onSendMessage: (content: string) => void;
    onTyping: (isTyping: boolean) => void;
    onEmojiPickerToggle?: () => void;
    disabled?: boolean;
    value?: string;
    onChange?: (value: string) => void;
}

const ChatInput = forwardRef<HTMLTextAreaElement, ChatInputProps>(
    ({
         onSendMessage,
         onTyping,
         onEmojiPickerToggle,
         disabled = false,
         value = '',
         onChange
     }, ref) => {
        const [internalValue, setInternalValue] = useState('');
        const [isTyping, setIsTyping] = useState(false);
        const textareaRef = useRef<HTMLTextAreaElement>(null);
        const typingTimeoutRef = useRef<NodeJS.Timeout>();

        // Utiliser la valeur externe si fournie, sinon la valeur interne
        const inputValue = onChange !== undefined ? value : internalValue;

        const handleChange = useCallback((newValue: string) => {
            if (onChange) {
                onChange(newValue);
            } else {
                setInternalValue(newValue);
            }
        }, [onChange]);

        // Notifier quand l'utilisateur commence/arrête de taper
        useEffect(() => {
            if (isTyping) {
                onTyping(true);
            } else {
                onTyping(false);
            }
        }, [isTyping, onTyping]);

        const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            const newMessage = e.target.value;
            handleChange(newMessage);

            // Gérer l'indicateur de typing
            if (newMessage.trim() && !isTyping) {
                setIsTyping(true);
            } else if (!newMessage.trim() && isTyping) {
                setIsTyping(false);
            }

            // Réinitialiser le timeout de typing
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }

            typingTimeoutRef.current = setTimeout(() => {
                setIsTyping(false);
            }, 1000);
        };

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();

            if (inputValue.trim() && !disabled) {
                onSendMessage(inputValue.trim());
                handleChange('');
                setIsTyping(false);

                // Nettoyer le timeout
                if (typingTimeoutRef.current) {
                    clearTimeout(typingTimeoutRef.current);
                }
            }
        };

        const handleKeyPress = (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
            }
        };

        const adjustTextareaHeight = useCallback(() => {
            const textarea = textareaRef.current;
            if (textarea) {
                textarea.style.height = 'auto';
                textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
            }
        }, []);

        // Combiner les refs
        const combinedRef = useCallback((element: HTMLTextAreaElement | null) => {
            // @ts-ignore
            textareaRef.current = element;
            if (typeof ref === 'function') {
                ref(element);
            } else if (ref) {
                ref.current = element;
            }
        }, [ref]);

        // Ajuster la hauteur quand la valeur change
        useEffect(() => {
            adjustTextareaHeight();
        }, [inputValue, adjustTextareaHeight]);

        // Nettoyer les timeouts à la destruction
        useEffect(() => {
            return () => {
                if (typingTimeoutRef.current) {
                    clearTimeout(typingTimeoutRef.current);
                }
            };
        }, []);

        return (
            <form onSubmit={handleSubmit} className="flex gap-2">
                <div className="flex-1 relative">
                    <textarea
                        ref={combinedRef}
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyPress}
                        placeholder={disabled ? "Connexion en cours..." : "Envoyer un message..."}
                        disabled={disabled}
                        className={`w-full px-4 py-2 pr-10 border rounded-md resize-none font-mono text-sm focus:outline-none 
                        transition-colors bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-gray-900
                         ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                        rows={1}
                    />

                    {/* Bouton Emoji */}
                    {onEmojiPickerToggle && (
                        <button
                            type="button"
                            onClick={onEmojiPickerToggle}
                            disabled={disabled}
                            className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 rounded transition-colors 
                            text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                             ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                            title="Insérer un emoji"
                        >
                            <Smile className="w-4 h-4" />
                        </button>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={!inputValue.trim() || disabled}
                    className={`px-4 py-2 rounded-md font-mono text-sm font-semibold transition-colors flex items-center gap-2 
                    bg-black text-white hover:bg-gray-800 disabled:bg-gray-300 disabled:text-gray-500
                     ${disabled ? 'cursor-not-allowed' : ''}`}
                >
                    <Send className="w-4 h-4" />
                </button>
            </form>
        );
    }
);

ChatInput.displayName = 'ChatInput';

export default ChatInput;