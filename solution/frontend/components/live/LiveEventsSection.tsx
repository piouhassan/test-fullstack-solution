'use client';
import {Eye, Package, Play, Radio, Users} from "lucide-react";
import {useEffect, useState} from "react";
import axios from "axios";
import {SERVER_URL} from "@/lib/utils";
import Link from "next/link";

const  LiveEventsSection = () => {

    const [events, setEvents] = useState([])

    useEffect(() => {
        loadLive()
    }, []);

    const loadLive = async () => {
        try {
            const response = await axios.get(SERVER_URL+"/live-events?status=live&limit=6");
            console.log(response.data)
             setEvents(response.data.data)
        } catch (error: any) {
            console.error(`API Error :`, error);
        }
    }


    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events?.map((event : any) => (
                <Link
                    href={event ? `/live/${event._id}` : "#"}
                    key={event._id}
                    className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-gray-900 transition-all duration-200 cursor-pointer"
                >
                    <div className="relative aspect-video bg-gray-100">
                        {/* Live Badge */}
                        <div className="absolute top-4 left-4 z-10">
                            <div className="bg-red-600 text-white px-3 py-1.5 rounded-md text-xs font-mono font-semibold flex items-center gap-2">
                                <Radio className="w-3 h-3" />
                                LIVE
                            </div>
                        </div>

                        {/* Viewer Count */}
                        <div className="absolute top-4 right-4 z-10">
                            <div className="bg-black/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-md text-xs font-mono flex items-center gap-1.5">
                                <Eye className="w-3 h-3" />
                                {event.viewerCount.toLocaleString()}
                            </div>
                        </div>

                        {/* Placeholder */}
                        <div className="w-full h-full flex items-center justify-center">
                            <Play className="w-16 h-16 text-gray-300" />
                        </div>
                    </div>

                    <div className="p-5">
                        <h3 className="font-mono font-semibold text-base mb-2 text-gray-900 group-hover:text-black transition-colors">
                            {event.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2 font-mono">
                            {event.description}
                        </p>

                        <div className="flex items-center justify-between text-xs font-mono text-gray-500">
                            <div className="flex items-center gap-1">
                                <Package className="w-3.5 h-3.5" />
                                {event.products.length}
                            </div>
                            <div className="flex items-center gap-1">
                                <Users className="w-3.5 h-3.5" />
                                {event.participants.length}
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}

export default LiveEventsSection