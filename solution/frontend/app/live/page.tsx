import React, { Suspense } from 'react';
import {
    Play,
    Users,
    Calendar,
    ShoppingBag,
    Clock,
    Package,
    Radio,
    Eye,
    Plus,
    ArrowRight,
    CheckCircle2
} from 'lucide-react';
import Header from "@/components/Header";
import Link from "next/link";
import LiveEventsGrid from "@/components/live/LiveEventsGrid";


// Loading Skeleton Component
function LoadingSkeleton({ count = 4 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(count)].map((_, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div className="aspect-video bg-gray-100 animate-pulse"></div>
                    <div className="p-5 space-y-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2"></div>
                        <div className="flex justify-between pt-2">
                            <div className="h-3 bg-gray-200 rounded animate-pulse w-1/4"></div>
                            <div className="h-3 bg-gray-200 rounded animate-pulse w-1/4"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}


export default function LiveEventsPage() {
    return (
        <div className="min-h-screen bg-white">
            <Header />


            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <h1 className="text-4xl font-mono font-bold text-gray-900 mb-3 flex items-center gap-3">
                                <Play className="w-10 h-10" />
                                Lives Shopping
                            </h1>
                            <p className="text-gray-600 font-mono text-sm">
                                Découvrez tous les événements de shopping en direct
                            </p>
                        </div>

                        <button className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-md font-mono text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2">
                            <Plus className="w-4 h-4" />
                            Créer un live
                        </button>
                    </div>
                </div>
            </div>


            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <section className="mb-20">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-mono font-bold text-gray-900 flex items-center gap-3">
                            <Radio className="w-6 h-6 text-red-600" />
                            En Direct Maintenant
                            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                        </h2>
                        <button className="hidden md:flex items-center gap-2 text-sm font-mono font-semibold text-gray-900 hover:gap-3 transition-all">
                            Voir tout
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <Suspense fallback={<LoadingSkeleton />}>
                        <LiveEventsGrid status="live" />
                    </Suspense>
                </section>


                <section className="mb-20">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-mono font-bold text-gray-900 flex items-center gap-3">
                            <Clock className="w-6 h-6" />
                            Événements à Venir
                        </h2>
                        <button className="hidden md:flex items-center gap-2 text-sm font-mono font-semibold text-gray-900 hover:gap-3 transition-all">
                            Voir tout
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <Suspense fallback={<LoadingSkeleton />}>
                        <LiveEventsGrid status="scheduled" />
                    </Suspense>
                </section>

                {/* Past Events */}
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-mono font-bold text-gray-900 flex items-center gap-3">
                            <CheckCircle2 className="w-6 h-6" />
                            Événements Passés
                        </h2>
                        <button className="hidden md:flex items-center gap-2 text-sm font-mono font-semibold text-gray-900 hover:gap-3 transition-all">
                            Voir tout
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <Suspense fallback={<LoadingSkeleton />}>
                        <LiveEventsGrid status="ended" />
                    </Suspense>
                </section>
            </div>

            {/* CTA Section */}
            <section className="py-16 bg-gray-50 border-t border-gray-200 mt-20">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-mono font-bold mb-6 text-gray-900">
                        Envie de lancer votre live ?
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 font-mono">
                        Partagez vos produits en direct avec des milliers d'acheteurs
                    </p>
                    <button className="bg-black text-white px-8 py-4 rounded-md font-mono text-sm font-semibold hover:bg-gray-800 transition-colors inline-flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Devenir vendeur
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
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