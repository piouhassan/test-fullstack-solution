'use client';

import { useState, useRef, useEffect } from 'react';

interface EmojiPickerProps {
    onEmojiSelect: (emoji: string) => void;
    onClose: () => void;
    position?: 'top' | 'bottom';
}


const EMOJI_CATEGORIES = {
    visages: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳'],
    emotions: ['🥺', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥱', '😤', '😡', '😠', '🤬', '😈', '👿', '💀', '☠️', '💩', '🤡', '👹', '👺', '👻', '👽', '👾', '🤖'],
    gestes: ['👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👍', '👎', '👊', '✊', '🤛', '🤜', '👏', '🙌', '👐', '🤲', '🤝', '🙏'],
    objets: ['⌚', '📱', '📲', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '🖲️', '🕹️', '🗜️', '💽', '💾', '💿', '📀', '📼', '📷', '📸', '📹', '🎥', '📽️', '🎞️', '📞', '☎️', '📟', '📠', '📺', '📻', '🎙️', '🎚️', '🎛️'],
    symboles: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❤️‍🔥', '❤️‍🩹', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️', '✝️', '☪️', '🕉️', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️'],
    divers: ['🎉', '🎊', '🎂', '🎀', '🎁', '🤗', '🔥', '💯', '⭐', '🌟', '✨', '🎈', '🎁', '🎂', '🎄', '🎃', '🎆', '🎇', '🧨', '✨', '🎉', '🎊', '🎋', '🎍', '🎎', '🎏', '🎐', '🎑', '🧧', '🎀']
};

export default function EmojiPicker({
                                        onEmojiSelect,
                                        onClose,
                                        position = 'bottom'
                                    }: EmojiPickerProps) {
    const [activeCategory, setActiveCategory] = useState<string>('visages');
    const pickerRef = useRef<HTMLDivElement>(null);

    // Fermer le picker en cliquant à l'extérieur
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    // Fermer avec la touche Escape
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [onClose]);

    const handleEmojiClick = (emoji: string) => {
        onEmojiSelect(emoji);
        onClose(); // Fermer après sélection
    };

    const categories = Object.keys(EMOJI_CATEGORIES);

    return (
        <div
            ref={pickerRef}
            className={`absolute ${
                position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
            } left-0 z-50 w-80 bg-white border-gray-200  border rounded-lg shadow-xl`}
        >
            {/* Header avec catégories */}
            <div className={`flex border-b 'border-gray-200 p-2 overflow-x-auto`}>
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`flex-shrink-0 px-3 py-1 rounded text-sm font-medium transition-colors ${
                            activeCategory === category
                                ? 'bg-blue-500 text-white'
                                :'text-gray-600 hover:bg-gray-100'
                        }`}
                    >
                        {category === 'visages' && '😀'}
                        {category === 'emotions' && '😢'}
                        {category === 'gestes' && '👋'}
                        {category === 'objets' && '📱'}
                        {category === 'symboles' && '❤️'}
                        {category === 'divers' && '🎉'}
                    </button>
                ))}
            </div>

            {/* Grille d'emojis */}
            <div className="p-3 max-h-60 overflow-y-auto">
                <div className="grid grid-cols-8 gap-2">
                    {EMOJI_CATEGORIES[activeCategory as keyof typeof EMOJI_CATEGORIES]?.map((emoji) => (
                        <button
                            key={emoji}
                            onClick={() => handleEmojiClick(emoji)}
                            className={`w-8 h-8 rounded text-lg flex items-center justify-center transition-colors hover:scale-110 hover:bg-gray-100`}
                            title={emoji}
                        >
                            {emoji}
                        </button>
                    ))}
                </div>
            </div>

            {/* Footer avec recherche et fermeture */}
            <div className={`flex justify-between items-center p-3 border-t border-gray-200 bg-gray-50`}>
                <button
                    onClick={onClose}
                    className={`px-3 py-1 text-sm rounded transition-colors text-gray-600 hover:bg-gray-200`}
                >
                    Fermer
                </button>

                <span className={`text-xs text-gray-500`}>
                   {EMOJI_CATEGORIES[activeCategory as keyof typeof EMOJI_CATEGORIES]?.length} emojis
                </span>
            </div>
        </div>
    );
}