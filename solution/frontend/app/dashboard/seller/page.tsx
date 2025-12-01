'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { TrendingUp, ShoppingBag, DollarSign, Package, Users, ArrowRight, Star, StarOff, Loader2, RefreshCw, Search, Eye, ShoppingCart, User, Store, Trophy } from 'lucide-react';
import { apiService, Product, DashboardStats, EventStats, ParticipantStats } from '@/services/api';
import NotificationCenter from "@/components/notifications/NotificationCenter";

// StatsCard Component
function StatsCard({ title, value, icon, trend, description, source }: {
    title: string;
    value: string;
    icon: JSX.Element;
    trend?: { value: number; isPositive: boolean };
    description?: string;
    source?: string;
}) {
    return (
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200 relative">
            {source && (
                <span className="absolute top-2 right-2 text-xs font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded">
                    {source}
                </span>
            )}
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 font-mono">
                        {title}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-gray-900 font-mono">
                        {value}
                    </p>
                    {description && (
                        <p className="mt-1 text-sm text-gray-500 font-mono">
                            {description}
                        </p>
                    )}
                    {trend && (
                        <div className={`mt-2 flex items-center text-sm ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                            <span>{trend.isPositive ? '↑' : '↓'}</span>
                            <span className="ml-1 font-medium font-mono">{Math.abs(trend.value)}%</span>
                            <span className="ml-1 text-gray-500 font-mono">vs mois dernier</span>
                        </div>
                    )}
                </div>
                <div className="flex-shrink-0 ml-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                        {icon}
                    </div>
                </div>
            </div>
        </div>
    );
}

// Participant Card
function ParticipantCard({ participant, rank }: { participant: ParticipantStats; rank: number }) {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full flex items-center justify-center">
                        {rank === 1 ? (
                            <Trophy className="w-5 h-5 text-yellow-500" />
                        ) : rank === 2 ? (
                            <Trophy className="w-5 h-5 text-gray-400" />
                        ) : rank === 3 ? (
                            <Trophy className="w-5 h-5 text-amber-600" />
                        ) : (
                            <User className="w-5 h-5 text-gray-600" />
                        )}
                    </div>
                    <div>
                        <h4 className="font-mono font-semibold text-gray-900">{participant.sellerName}</h4>
                        <p className="text-xs font-mono text-gray-500">{participant.storeName}</p>
                    </div>
                </div>
                <span className="text-xs font-mono font-medium bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                    #{rank}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm font-mono">
                <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="text-gray-600">Ventes</div>
                    <div className="font-semibold text-gray-900">€{participant.sales.toFixed(2)}</div>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="text-gray-600">Commandes</div>
                    <div className="font-semibold text-gray-900">{participant.orderCount}</div>
                </div>
            </div>
        </div>
    );
}

// ProductRow Component
function ProductRow({
                        product,
                        index,
                        onFeature,
                        onUnfeature,
                        featuredProductId,
                        isProcessing,
                        isLiveEvent
                    }: {
    product: Product;
    index: number;
    onFeature: (eventId: string, productId: number) => Promise<void>;
    onUnfeature: (eventId: string, productId: number) => Promise<void>;
    featuredProductId?: number | null;
    isProcessing: number | null;
    isLiveEvent: boolean;
}) {
    const isFeatured = featuredProductId === product.productId;
    const isLoading = isProcessing === product.productId;
    const hasSalePrice = product.salePrice && product.salePrice < product.price;

    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12">
                        {product.thumbnail ? (
                            <img
                                className="h-12 w-12 rounded object-cover"
                                src={product.thumbnail}
                                alt={product.name}
                            />
                        ) : (
                            <div className="h-12 w-12 rounded bg-gray-100 flex items-center justify-center">
                                📦
                            </div>
                        )}
                    </div>
                    <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900 font-mono flex items-center gap-2">
                            {product.name}
                            {isFeatured && (
                                <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-amber-100 text-amber-800 rounded-full">
                                    <Star className="w-3 h-3" />
                                    En avant
                                </span>
                            )}
                        </div>
                        <div className="text-xs text-gray-500 font-mono mt-1">
                            {product.eventTitle}
                        </div>
                        <div className="text-xs text-gray-400 font-mono">
                            ID: {product.productId}
                        </div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex flex-col">
                    {hasSalePrice ? (
                        <>
                            <span className="text-sm line-through text-gray-400 font-mono">
                                €{product.price.toFixed(2)}
                            </span>
                            <span className="text-sm font-semibold text-red-600 font-mono">
                                €{product.salePrice!.toFixed(2)}
                            </span>
                        </>
                    ) : (
                        <span className="text-sm text-gray-900 font-mono">
                            €{product.price.toFixed(2)}
                        </span>
                    )}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900 font-mono">
                    {product.salesCount} unités
                </div>
                <div className="text-sm font-semibold text-gray-900 font-mono">
                    €{product.salesAmount.toFixed(2)}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                {!isLiveEvent ? (
                    <span className="text-xs text-gray-400 font-mono italic">
                        Événement terminé
                    </span>
                ) : isLoading ? (
                    <div className="flex items-center justify-center">
                        <Loader2 className="w-4 h-4 animate-spin text-gray-500" />
                    </div>
                ) : isFeatured ? (
                    <button
                        onClick={() => onUnfeature(product.eventId, product.productId)}
                        className="flex items-center gap-2 text-sm font-mono font-medium text-amber-700 hover:text-amber-800 hover:bg-amber-50 px-3 py-2 rounded-md border border-amber-200 transition-colors w-full justify-center"
                        title="Retirer la mise en avant"
                    >
                        <StarOff className="w-4 h-4" />
                        Retirer
                    </button>
                ) : (
                    <button
                        onClick={() => onFeature(product.eventId, product.productId)}
                        className="flex items-center gap-2 text-sm font-mono font-medium bg-gray-900 hover:bg-black text-white px-3 py-2 rounded-md transition-colors w-full justify-center"
                        title="Mettre ce produit en avant"
                    >
                        <Star className="w-4 h-4" />
                        Mettre en avant
                    </button>
                )}
            </td>
        </tr>
    );
}

// MyProducts Component
function MyProducts({
                        products,
                        featuredProductId,
                        onFeature,
                        onUnfeature,
                        isProcessing,
                        liveEventIds
                    }: {
    products: Product[];
    featuredProductId?: number | null;
    onFeature: (eventId: string, productId: number) => Promise<void>;
    onUnfeature: (eventId: string, productId: number) => Promise<void>;
    isProcessing: number | null;
    liveEventIds: string[];
}) {
    return (
        <div className="bg-white rounded-lg shadow border border-gray-200">
            <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-900 font-mono">
                        Produits Disponibles
                    </h3>
                    <div className="flex items-center gap-2 text-sm font-mono">
                        <span className="text-gray-600">
                            {products.length} produit{products.length > 1 ? 's' : ''}
                        </span>
                        {liveEventIds.length > 0 && (
                            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                                {liveEventIds.length} événement{liveEventIds.length > 1 ? 's' : ''} en direct
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-mono">
                            Produit
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-mono">
                            Prix
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-mono">
                            Ventes & Revenu
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-mono">
                            Actions
                        </th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                    {products.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="px-6 py-12 text-center">
                                <div className="flex flex-col items-center justify-center text-gray-400">
                                    <Package className="w-12 h-12 mb-3" />
                                    <p className="font-mono">Aucun produit disponible</p>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        products.map((product, index) => (
                            <ProductRow
                                key={`${product._id}-${product.productId}`}
                                product={product}
                                index={index}
                                onFeature={onFeature}
                                onUnfeature={onUnfeature}
                                featuredProductId={featuredProductId}
                                isProcessing={isProcessing}
                                isLiveEvent={liveEventIds.includes(product.eventId)}
                            />
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// Main Dashboard
export default function Dashboard() {
    const [stats, setStats] = useState<DashboardStats>({
        totalRevenue: 0,
        totalOrders: 0,
        totalProductsSold: 0,
        totalCustomers: 0
    });

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [processingProduct, setProcessingProduct] = useState<number | null>(null);
    const [liveEvents, setLiveEvents] = useState<any[]>([]);
    const [featuredProductId, setFeaturedProductId] = useState<number | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [liveEventIds, setLiveEventIds] = useState<string[]>([]);
    const [eventStats, setEventStats] = useState<EventStats | null>(null);

    // Charger les données
    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            // Charger les événements live
            const events = await apiService.getLiveEvents();
            setLiveEvents(events);
            setLiveEventIds(events.map((event: any) => event._id));

            // Trouver le produit mis en avant
            let featuredId = null;
            events.forEach((event: any) => {
                if (event.featuredProduct?.productId) {
                    featuredId = event.featuredProduct.productId;
                }
            });
            setFeaturedProductId(featuredId);

            // Charger les statistiques du dashboard
            const dashboardStats = await apiService.getDashboardStats();
            setStats(dashboardStats);

            // Stocker les stats d'événement si disponibles
            if (dashboardStats.liveEventStats) {
                setEventStats(dashboardStats.liveEventStats);
            }

            // Charger les produits
            const productsData = await apiService.getAllProducts(currentPage, 3, searchTerm);
            setProducts(productsData.products);
            setTotalPages(productsData.pagination.pages);
        } catch (error) {
            console.error('Error loading data:', error);
            // Données par défaut en cas d'erreur
            setStats({
                totalRevenue: 24567,
                totalOrders: 342,
                totalProductsSold: 1248,
                totalCustomers: 892
            });
        } finally {
            setLoading(false);
        }
    }, [currentPage, searchTerm]);

    // Chargement initial
    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleFeatureProduct = async (eventId: string, productId: number) => {
        setProcessingProduct(productId);
        try {
            const success = await apiService.featureProduct(eventId, productId);
            if (success) {
                setFeaturedProductId(productId);
                // Recharger les données pour mettre à jour l'interface
                await loadData();
            }
        } catch (error: any) {
            console.error('Error featuring product:', error);
            alert(error.message || 'Erreur lors de la mise en avant du produit');
        } finally {
            setProcessingProduct(null);
        }
    };

    const handleUnfeatureProduct = async (eventId: string, productId: number) => {
        setProcessingProduct(productId);
        try {
            const success = await apiService.unfeatureProduct(eventId, productId);
            if (success) {
                setFeaturedProductId(null);
                await loadData();
            }
        } catch (error: any) {
            console.error('Error unfeaturing product:', error);
            alert(error.message || 'Erreur lors du retrait de la mise en avant');
        } finally {
            setProcessingProduct(null);
        }
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleRefresh = () => {
        loadData();
    };

    const statsDisplay = [
        {
            title: 'Revenu Total',
            value: `€${stats.totalRevenue.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            icon: <DollarSign className="w-6 h-6 text-gray-700" />,
            trend: { value: 12.5, isPositive: true },
            description: 'Ventes totales',
            source: eventStats?.source
        },
        {
            title: 'Commandes',
            value: stats.totalOrders.toLocaleString('fr-FR'),
            icon: <ShoppingBag className="w-6 h-6 text-gray-700" />,
            trend: { value: 8.2, isPositive: true },
            description: 'Nombre de commandes'
        },
        {
            title: 'Produits Vendus',
            value: stats.totalProductsSold.toLocaleString('fr-FR'),
            icon: <Package className="w-6 h-6 text-gray-700" />,
            trend: { value: 3.1, isPositive: false },
            description: 'Unités vendues'
        },
        {
            title: 'Spectateurs',
            value: (eventStats?.totalViewers || stats.totalCustomers).toLocaleString('fr-FR'),
            icon: <Users className="w-6 h-6 text-gray-700" />,
            trend: { value: 15.3, isPositive: true },
            description: 'Total viewers'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center">
                                <span className="text-white font-mono font-bold text-sm">LS</span>
                            </div>
                            <div>
                                <h1 className="text-2xl font-mono font-bold text-gray-900">
                                    Dashboard LiveShopping
                                </h1>
                                <p className="text-sm text-gray-600 font-mono mt-1">
                                    Gérez vos produits et événements en direct
                                </p>
                            </div>
                        </div>
                        <NotificationCenter />
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Banner Live Events */}
                {liveEvents.length > 0 && (
                    <div className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                                    <div className="w-3 h-3 bg-green-600 rounded-full absolute top-0"></div>
                                </div>
                                <div>
                                    <h3 className="font-mono font-semibold text-green-900">
                                        {liveEvents.length} événement{liveEvents.length > 1 ? 's' : ''} en direct
                                    </h3>
                                    <p className="text-sm font-mono text-green-700">
                                        {liveEvents.map((event: any) => event.title).join(', ')}
                                    </p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-mono font-medium">
                                EN DIRECT
                            </span>
                        </div>
                    </div>
                )}

                {/* Stats Grid */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-mono font-bold text-gray-900">
                            Vue d'ensemble
                        </h2>
                        {eventStats && (
                            <div className="text-sm font-mono text-gray-600">
                                Événement: {liveEvents.find(e => e._id === eventStats.eventId)?.title || 'Actuel'}
                            </div>
                        )}
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="bg-white rounded-lg shadow p-6 border border-gray-200 animate-pulse">
                                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                                    <div className="h-8 bg-gray-300 rounded w-3/4 mb-2"></div>
                                    <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {statsDisplay.map((stat, index) => (
                                <StatsCard key={index} {...stat} />
                            ))}
                        </div>
                    )}
                </div>

                {/* Participants Section (si disponible) */}
                {eventStats?.participants && eventStats.participants.length > 0 && (
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-mono font-bold text-gray-900 flex items-center gap-2">
                                <Store className="w-5 h-5" />
                                Top Vendeurs
                            </h2>
                            <p className="text-sm font-mono text-gray-600">
                                {eventStats.participants.length} participant{eventStats.participants.length > 1 ? 's' : ''}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {eventStats.participants
                                .sort((a: { sales: number; }, b: { sales: number; }) => b.sales - a.sales)
                                .map((participant: any, index: number) => (
                                    <ParticipantCard
                                        key={participant.sellerId}
                                        participant={participant}
                                        rank={index + 1}
                                    />
                                ))}
                        </div>
                    </div>
                )}

                {/* Products Section */}
                <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                        <div>
                            <h2 className="text-xl font-mono font-bold text-gray-900 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5" />
                                Produits
                            </h2>
                            <p className="text-sm text-gray-600 font-mono mt-1">
                                Gérez la mise en avant de vos produits
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Rechercher un produit..."
                                    value={searchTerm}
                                    onChange={handleSearch}
                                    className="pl-10 border border-gray-200 rounded-md px-4 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-gray-900 w-full sm:w-64"
                                />
                            </div>

                            {totalPages > 1 && (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className="px-3 py-2 text-sm font-mono border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        ←
                                    </button>
                                    <span className="text-sm font-mono text-gray-600 px-3 py-2">
                                        {currentPage} / {totalPages}
                                    </span>
                                    <button
                                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className="px-3 py-2 text-sm font-mono border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        →
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {loading ? (
                        <div className="bg-white rounded-lg shadow border border-gray-200 p-12">
                            <div className="flex flex-col items-center justify-center">
                                <Loader2 className="w-8 h-8 animate-spin text-gray-500 mb-4" />
                                <p className="font-mono text-gray-600">Chargement des produits...</p>
                            </div>
                        </div>
                    ) : (
                        <MyProducts
                            products={products}
                            featuredProductId={featuredProductId}
                            onFeature={handleFeatureProduct}
                            onUnfeature={handleUnfeatureProduct}
                            isProcessing={processingProduct}
                            liveEventIds={liveEventIds}
                        />
                    )}
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mb-4">
                            <span className="text-white font-mono font-bold">🎥</span>
                        </div>
                        <h3 className="font-mono font-semibold text-gray-900 mb-2">Créer un Live</h3>
                        <p className="text-sm text-gray-600 font-mono mb-4">
                            Lancez un événement shopping en direct
                        </p>
                        <button className="text-sm font-mono font-semibold text-gray-900 hover:underline">
                            Commencer →
                        </button>
                    </div>

                    <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mb-4">
                            <span className="text-white font-mono font-bold">📦</span>
                        </div>
                        <h3 className="font-mono font-semibold text-gray-900 mb-2">Gérer l'Inventaire</h3>
                        <p className="text-sm text-gray-600 font-mono mb-4">
                            Ajoutez ou modifiez vos produits
                        </p>
                        <button className="text-sm font-mono font-semibold text-gray-900 hover:underline">
                            Gérer →
                        </button>
                    </div>

                    <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mb-4">
                            <span className="text-white font-mono font-bold">📊</span>
                        </div>
                        <h3 className="font-mono font-semibold text-gray-900 mb-2">Analyses</h3>
                        <p className="text-sm text-gray-600 font-mono mb-4">
                            Consultez vos statistiques détaillées
                        </p>
                        <button className="text-sm font-mono font-semibold text-gray-900 hover:underline">
                            Explorer →
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 py-8 mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <p className="text-xs font-mono text-gray-600">
                            © {new Date().getFullYear()} LIVESHOPPING. Tous droits réservés.
                        </p>
                        <p className="text-xs font-mono text-gray-500 mt-2">
                            Dashboard v1.0 • Dernière mise à jour: {new Date().toLocaleDateString('fr-FR')}
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}