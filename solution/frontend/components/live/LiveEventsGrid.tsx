'use client';
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { SERVER_URL } from "@/lib/utils";

import {
    Eye,
    Play,
    Radio,
    Clock,
    CheckCircle2,
    Package,
    Users,
    Calendar
} from "lucide-react";


const LiveEventsGrid = ({ status }: { status: 'live' | 'scheduled' | 'ended' }) => {

    const [events, setEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const statusConfig: any = {
        live: { icon: Radio, label: 'EN DIRECT', color: 'bg-red-600' },
        scheduled: { icon: Clock, label: 'PROGRAMMÉ', color: 'bg-yellow-600' },
        ended: { icon: CheckCircle2, label: 'TERMINÉ', color: 'bg-gray-600' }
    };

    const config = statusConfig[status];
    const StatusIcon = config.icon;

    useEffect(() => {
        loadEvents();
    }, [status]);

    const loadEvents = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                `${SERVER_URL}/live-events?status=${status}&limit=20`
            );

            setEvents(response.data.data || []);
        } catch (error) {
            console.error("API Error :", error);
        } finally {
            setLoading(false);
        }
    };


    if (!loading && events.length === 0) {
        return (
            <div className="text-center py-16">
                <StatusIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-gray-500 font-mono text-sm">
                    {status === 'live' && 'Aucun live en cours pour le moment'}
                    {status === 'scheduled' && 'Aucun événement programmé'}
                    {status === 'ended' && 'Aucun événement terminé'}
                </p>
            </div>
        );
    }


    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {(loading ? Array(8).fill(null) : events).map((event: any, index) => (
                <Link
                    key={event?._id || index}
                    href={event ? `/live/${event._id}` : "#"}
                    className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-gray-900 transition-all duration-200 cursor-pointer block"
                >
                    <div className="relative aspect-video bg-gray-100">

                        {/* Status Badge */}
                        <div className="absolute top-4 left-4 z-10">
                            <div className={`${config.color} text-white px-3 py-1.5 rounded-md text-xs font-mono font-semibold flex items-center gap-2`}>
                                <StatusIcon className="w-3 h-3" />
                                {config.label}
                            </div>
                        </div>

                        {/* Live Viewer Count */}
                        {status === 'live' && event && (
                            <div className="absolute top-4 right-4 z-10">
                                <div className="bg-black/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-md text-xs font-mono flex items-center gap-1.5">
                                    <Eye className="w-3 h-3" />
                                    {event.viewerCount?.toLocaleString()}
                                </div>
                            </div>
                        )}

                        {/* Scheduled Time */}
                        {status === 'scheduled' && event && (
                            <div className="absolute top-4 right-4 z-10">
                                <div className="bg-black/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-md text-xs font-mono">
                                    {new Date(event.startTime).toLocaleTimeString('fr-FR', {
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Thumbnail / Placeholder */}
                        <div className="w-full h-full flex items-center justify-center">
                            <Play className="w-16 h-16 text-gray-300" />
                        </div>
                    </div>

                    <div className="p-5">
                        <h3 className="font-mono font-semibold text-base mb-2 text-gray-900 group-hover:text-black transition-colors line-clamp-2">
                            {event?.title || "Chargement..."}
                        </h3>

                        <p className="text-gray-600 text-sm mb-4 line-clamp-2 font-mono">
                            {event?.description || "—"}
                        </p>

                        {/* Products / Participants */}
                        <div className="flex items-center justify-between text-xs font-mono text-gray-500">
                            <div className="flex items-center gap-1">
                                <Package className="w-3.5 h-3.5" />
                                {event?.products?.length ?? 0}
                            </div>
                            <div className="flex items-center gap-1">
                                <Users className="w-3.5 h-3.5" />
                                {event?.participants?.length ?? 0}
                            </div>
                        </div>

                        {/* Scheduled date details */}
                        {status === 'scheduled' && event && (
                            <div className="mt-4 pt-4 border-t border-gray-200">
                                <p className="text-xs font-mono text-gray-600 flex items-center gap-1.5">
                                    <Calendar className="w-3 h-3" />
                                    {new Date(event.startTime).toLocaleDateString('fr-FR', {
                                        weekday: 'short',
                                        day: 'numeric',
                                        month: 'short',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </p>
                            </div>
                        )}
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default LiveEventsGrid;
