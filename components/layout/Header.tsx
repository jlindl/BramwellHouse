'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const navigation = [
    { name: 'What We Cover', href: '/what-we-cover' },
    { name: 'Claims Advocacy', href: '/claims' },
    { name: 'Insights', href: '/insights' },
    { name: 'About', href: '/about' },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
                isScrolled
                    ? 'bg-[var(--deep-ink)]/95 backdrop-blur-sm py-3 shadow-lg'
                    : 'bg-transparent py-5'
            )}
        >
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className="relative w-80 h-20 transition-opacity duration-300 hover:opacity-90"
                >
                    <Image
                        src="/bramwell-logo-v2.png"
                        alt="Bramwell House"
                        fill
                        className="object-contain object-left"
                        priority
                    />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden xl:flex items-center space-x-8">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "text-sm uppercase tracking-wider font-medium hover:text-[var(--soft-brass)] transition-colors",
                                // Always white text for visibility against dark hero and dark scrolled header
                                "text-white/90"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Button
                        // Button variant adjustment for visibility
                        variant={isScrolled ? "secondary" : "secondary"}
                        size="sm"
                        href="/contact"
                    >
                        Consultation
                    </Button>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="xl:hidden text-current"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? (
                        <X className={cn("h-6 w-6 text-white")} />
                    ) : (
                        <Menu className={cn("h-6 w-6 text-white")} />
                    )}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "fixed inset-0 bg-[var(--deep-ink)] z-[-1] pt-24 px-6 transition-transform duration-500 ease-in-out xl:hidden flex flex-col",
                    mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
                )}
            >
                <div className="flex flex-col space-y-6 flex-grow">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-2xl font-serif text-white hover:text-[var(--soft-brass)] transition-colors border-b border-white/10 pb-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <div className="mt-8">
                        <Button variant="secondary" href="/contact" className="w-full justify-center mb-4">
                            Request Private Consultation
                        </Button>
                        <div className="flex items-center justify-center text-white/70 space-x-2">
                            <Phone className="h-4 w-4" />
                            <span className="text-sm">Speak to a Specialist</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
