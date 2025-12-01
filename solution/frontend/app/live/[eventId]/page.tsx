import { Suspense } from 'react';
import { apiService } from '@/services/api';
import {
    Play,
    Users,
    Radio,
    Eye,
    Star,
    ShoppingCart,
    MoreVertical,
    Maximize2,
    Volume2,
    Tag
} from 'lucide-react';
import EnhancedChat from '@/components/chat/EnhancedChat';
import Header from "@/components/Header";
import VideoStreamProduct from "@/components/live/VideoStreamProducts";

interface LiveEventPageProps {
    params: {
        eventId: string;
    };
}


export default async function LiveEventPage({ params }: LiveEventPageProps) {

    return (
        <div className="flex h-screen bg-white">
            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <Header />

                {/* Main Area */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 overflow-y-auto">
                    {/* Video Stream & Products */}
                    <VideoStreamProduct liveEventId={params.eventId} />


                    {/* Chat */}
                    <div className="h-[calc(50vh-180px)] lg:h-auto">
                        <Suspense fallback={
                            <div className="bg-white border border-gray-200 rounded-lg h-full flex items-center justify-center">
                                <div className="text-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-900 border-t-transparent mx-auto mb-3"></div>
                                    <p className="text-sm font-mono text-gray-500">Chargement du chat...</p>
                                </div>
                            </div>
                        }>
                            <EnhancedChat
                                liveEventId={params.eventId}
                            />
                        </Suspense>
                    </div>
                </div>
            </div>
        </div>
    );
}