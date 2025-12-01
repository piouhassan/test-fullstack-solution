"use client";
import React from 'react';
import { usePathname } from 'next/navigation';
import Link from "next/link";

const Header = () => {
    const pathname = usePathname();


    const isActiveLink = (path: string) => {
        return pathname === path;
    };

    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-black rounded-md flex items-center justify-center">
                            <span className="text-white font-mono font-bold text-sm">LS</span>
                        </div>
                        <span className="font-mono font-bold text-lg text-gray-900">
                            LIVESHOPPING
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            href="/"
                            className={`text-sm font-mono transition-colors ${
                                isActiveLink('/') ? 'text-black' : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Accueil
                        </Link>
                        <Link
                            href="/live"
                            className={`text-sm font-mono transition-colors ${
                                isActiveLink('/live') ? 'text-black' : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Lives
                        </Link>
                        <Link
                            href="/sellers"
                            className={`text-sm font-mono transition-colors ${
                                isActiveLink('/sellers') ? 'text-black' : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Vendeurs
                        </Link>
                        <Link
                            href="/categories"
                            className={`text-sm font-mono transition-colors ${
                                isActiveLink('/categories') ? 'text-black' : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Catégories
                        </Link>
                        <Link
                            href="/about"
                            className={`text-sm font-mono transition-colors ${
                                isActiveLink('/about') ? 'text-black' : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            À propos
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href="/dashboard/seller" className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-md text-sm font-mono font-medium transition-colors">
                            Vendeur
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;