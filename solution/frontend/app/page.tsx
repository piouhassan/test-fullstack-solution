import React, { Suspense } from 'react';
import {
    Play,
    Users,
    Calendar,
    ShoppingBag,
    TrendingUp,
    Shield,
    Zap,
    MessageSquare,
    ArrowRight,
    Eye,
    Package,
    Radio
} from 'lucide-react'

import {apiService} from "@/services/api"
import Link from "next/link";
import Header from "@/components/Header";
import LiveEventsSection from "@/components/live/LiveEventsSection";

// Mock data

const mockUpcomingEvents = [
    {
        id: 7,
        title: "Sneakers Limited Edition",
        startTime: new Date(Date.now() + 3600000).toISOString()
    },
    {
        id: 8,
        title: "Cuisine & Ustensiles Design",
        startTime: new Date(Date.now() + 7200000).toISOString()
    },
    {
        id: 9,
        title: "Bijouterie Artisanale",
        startTime: new Date(Date.now() + 10800000).toISOString()
    }
];


// Platform Stats Component
function PlatformStats() {
    const stats = [
        { value: '128+', label: 'Lives réalisés', icon: Play },
        { value: '4.5K', label: 'Produits vendus', icon: ShoppingBag },
        { value: '89', label: 'Vendeurs actifs', icon: Users },
        { value: '12.3K', label: 'Clients satisfaits', icon: TrendingUp }
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 text-center">
                        <Icon className="w-6 h-6 mx-auto mb-3 text-gray-900" />
                        <div className="text-3xl font-mono font-bold mb-1 text-gray-900">{stat.value}</div>
                        <div className="text-xs font-mono text-gray-600">{stat.label}</div>
                    </div>
                );
            })}
        </div>
    );
}

// Main Component
export default function HomePage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <Header />

            {/* Hero Section */}
            <section className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl md:text-6xl font-mono font-bold mb-6 text-gray-900 leading-tight">
                            Le shopping
                            <br />
                            <span className="text-gray-400">devient live</span>
                        </h1>

                        <p className="text-lg md:text-xl mb-8 text-gray-600 font-mono max-w-2xl">
                            Découvrez des produits exceptionnels en direct,
                            interagissez avec les vendeurs et achetez en temps réel
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/live" className="bg-black text-white px-8 py-4 rounded-md font-mono text-sm font-semibold hover:bg-gray-800 transition-colors inline-flex items-center justify-center gap-2">
                                <Play className="w-4 h-4" />
                                Découvrir les lives
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <PlatformStats />
                </div>
            </section>

            {/* Live Events Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h2 className="text-3xl font-mono font-bold text-gray-900 mb-2 flex items-center gap-3">
                                <Radio className="w-8 h-8 text-red-600" />
                                Lives en cours
                            </h2>
                            <p className="text-gray-600 font-mono text-sm">
                                Rejoignez les shopping lives en direct maintenant
                            </p>
                        </div>
                        <Link href="/live" className="hidden md:flex items-center gap-2 text-sm font-mono font-semibold text-gray-900 hover:gap-3 transition-all">
                            Voir tous les lives
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <LiveEventsSection />

                    <div className="text-center mt-8 md:hidden">
                        <button className="inline-flex items-center gap-2 text-sm font-mono font-semibold text-gray-900">
                            Voir tous les lives
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Upcoming Events & Features */}
            <section className="py-16 bg-gray-50 border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="">
                            <h3 className="text-2xl font-mono font-bold text-gray-900 mb-6">
                                Pourquoi LiveShopping ?
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                {[
                                    {
                                        icon: MessageSquare,
                                        title: 'Shopping interactif',
                                        description: 'Posez vos questions en direct aux vendeurs et voyez les produits sous tous les angles'
                                    },
                                    {
                                        icon: Zap,
                                        title: 'Offres exclusives',
                                        description: 'Bénéficiez de promotions spéciales disponibles uniquement pendant les lives'
                                    },
                                    {
                                        icon: Shield,
                                        title: 'Achat sécurisé',
                                        description: 'Paiement 100% sécurisé et livraison garantie pour tous vos achats'
                                    },
                                    {
                                        icon: Users,
                                        title: 'Communauté',
                                        description: 'Rejoignez une communauté de shoppers passionnés et partagez vos découvertes'
                                    }
                                ].map((feature, index) => {
                                    const Icon = feature.icon;
                                    return (
                                        <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-900 transition-colors">
                                            <Icon className="w-8 h-8 mb-4 text-gray-900" />
                                            <h4 className="font-mono font-bold text-base mb-2">{feature.title}</h4>
                                            <p className="text-gray-600 text-sm font-mono">
                                                {feature.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-black text-white">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-mono font-bold mb-6">
                        Prêt à vivre l'expérience ?
                    </h2>
                    <p className="text-lg text-gray-400 mb-8 font-mono">
                        Rejoignez des milliers d'utilisateurs qui révolutionnent leur façon de shopper
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-white text-black px-8 py-4 rounded-md font-mono text-sm font-semibold hover:bg-gray-100 transition-colors">
                            Créer un compte gratuit
                        </button>
                        <button className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-md font-mono text-sm font-semibold transition-colors">
                            Explorer sans compte
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Brand */}
                        <div className="md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-black rounded-md flex items-center justify-center">
                                    <span className="text-white font-mono font-bold text-sm">LS</span>
                                </div>
                                <span className="font-mono font-bold text-lg">LIVESHOPPING</span>
                            </div>
                            <p className="text-gray-600 text-xs font-mono">
                                La plateforme de shopping en direct qui révolutionne votre expérience d'achat.
                            </p>
                        </div>

                        {/* Links */}
                        {[
                            {
                                title: 'Plateforme',
                                links: ['Lives', 'Vendeurs', 'Catégories', 'Application']
                            },
                            {
                                title: 'Entreprise',
                                links: ['À propos', 'Carrières', 'Presse', 'Contact']
                            },
                            {
                                title: 'Légal',
                                links: ['Confidentialité', 'Conditions', 'Cookies', 'Sécurité']
                            }
                        ].map((section, index) => (
                            <div key={index}>
                                <h4 className="font-mono font-semibold text-sm mb-4 text-gray-900">{section.title}</h4>
                                <ul className="space-y-2">
                                    {section.links.map((link, i) => (
                                        <li key={i}>
                                            <a href="#" className="text-xs font-mono text-gray-600 hover:text-gray-900 transition-colors">
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-gray-200 mt-8 pt-8 text-center">
                        <p className="text-xs font-mono text-gray-600">
                            © {new Date().getFullYear()} LIVESHOPPING. Tous droits réservés.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}