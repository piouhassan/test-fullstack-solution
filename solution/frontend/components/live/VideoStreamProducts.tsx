'use client';
import {Maximize2, Play, ShoppingCart, Star, Tag, Volume2} from "lucide-react";
import {useEffect, useState} from "react";
import axios from "axios";
import {SERVER_URL} from "@/lib/utils";

const VideoStreamProduct = ({liveEventId } : { liveEventId : string}) => {

    const [event,setEvents] = useState<any | null>(null)
    const [loading, setLoading] = useState(true);



    useEffect(() => {
        loadEvent()
    }, []);

    const loadEvent = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                `${SERVER_URL}/live-events/${liveEventId}`
            );

            setEvents(response.data.data || []);
        } catch (error) {
            console.error("API Error :", error);
        } finally {
            setLoading(false);
        }
    }




    return(
        <div className="lg:col-span-2 space-y-6">
            {/* Video Stream */}
            <div className="bg-black rounded-lg aspect-video flex items-center justify-center relative group">
                {/* Video Controls Overlay */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white p-2 rounded-md transition-colors">
                        <Volume2 className="w-4 h-4" />
                    </button>
                    <button className="bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white p-2 rounded-md transition-colors">
                        <Maximize2 className="w-4 h-4" />
                    </button>
                </div>

                {/* Video Content */}
                <div className="text-white text-center">
                    <Play className="w-20 h-20 mx-auto mb-4 text-white/50" />
                    <p className="text-xl font-mono font-semibold mb-2">Streaming Live</p>
                    <p className="text-sm font-mono text-gray-400">{event?.title}</p>
                    {event?.status === 'live' && (
                        <div className="flex items-center justify-center mt-4 gap-2">
                            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                            <span className="text-red-500 font-mono text-sm font-semibold">EN DIRECT</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Products Section */}
            <div>
                <h2 className="text-lg font-mono font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Produits présentés
                </h2>

                {/* Products Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {event?.products.map((product: any) => (
                        <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-900 transition-colors group cursor-pointer">
                            <div className="aspect-square bg-gray-100 rounded-md mb-3 flex items-center justify-center relative overflow-hidden">
                                {product.thumbnail ? (
                                    <img
                                        src={product.thumbnail}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <ShoppingCart className="w-12 h-12 text-gray-300" />
                                )}
                                {product.featuredTime && (
                                    <div className="absolute top-2 right-2 bg-yellow-600 text-white p-1 rounded">
                                        <Star className="w-3 h-3" />
                                    </div>
                                )}
                            </div>

                            <h3 className="font-mono font-semibold text-sm mb-2 text-gray-900 line-clamp-2 group-hover:text-black">
                                {product.name}
                            </h3>

                            <div className="flex items-center justify-between">
                                {product.salePrice ? (
                                    <div className="flex items-center gap-2">
                          <span className="text-base font-mono font-bold text-gray-900">
                            {product.salePrice}€
                          </span>
                                        <span className="text-xs font-mono text-gray-500 line-through">
                            {product.price}€
                          </span>
                                    </div>
                                ) : (
                                    <span className="text-base font-mono font-bold text-gray-900">
                          {product.price}€
                        </span>
                                )}

                                {product.salePrice && (
                                    <div className="bg-red-600 text-white px-2 py-0.5 rounded text-xs font-mono font-semibold flex items-center gap-1">
                                        <Tag className="w-3 h-3" />
                                        -{Math.round((1 - product.salePrice / product.price) * 100)}%
                                    </div>
                                )}
                            </div>

                            <button className="w-full mt-3 bg-black hover:bg-gray-800 text-white py-2 rounded-md text-xs font-mono font-semibold transition-colors opacity-0 group-hover:opacity-100">
                                Ajouter au panier
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default VideoStreamProduct