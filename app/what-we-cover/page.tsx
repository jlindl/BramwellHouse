import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { Users, Anchor, Gem, Car, Plane, Scale, Shield, Landmark, Globe } from 'lucide-react';

const allServices = [
    {
        title: "Private Client",
        description: "Tailored insurance for your lifestyle, health, and family. Includes Kidnap & Ransom, Cyber, and Reputation protection.",
        href: "/private-client",
        icon: <Users className="w-8 h-8" />
    },
    {
        title: "Estates & Property",
        description: "From Grade I listed manors to city penthouses. We understand the nuances of heritage repair and accurate valuation.",
        href: "/estates-property",
        icon: <Landmark className="w-8 h-8" />
    },
    {
        title: "Collections",
        description: "Market-leading cover for fine art, jewellery, wine, and watches. Includes defective title and transit protection.",
        href: "/collections",
        icon: <Gem className="w-8 h-8" />
    },
    {
        title: "Specialist Motor",
        description: "Agreed value and choice of repairer for supercars, classics, and multi-vehicle family fleets.",
        href: "/motoring",
        icon: <Car className="w-8 h-8" />
    },
    {
        title: "Travel & Lifestyle",
        description: "Annual worldwide travel, second homes, and staff liability. One policy for your global footprint.",
        href: "/travel-lifestyle",
        icon: <Plane className="w-8 h-8" />
    },
    {
        title: "Claims Advocacy",
        description: "We don't just sell insurance; we ensure it pays out. Our in-house claims team fights for you.",
        href: "/claims",
        icon: <Scale className="w-8 h-8" />
    },
    {
        title: "Marine & Aviation",
        description: "Hull and liability cover for superyachts and private aircraft, managed by specialist underwriters.",
        href: "/marine-aviation",
        icon: <Anchor className="w-8 h-8" />
    },
    {
        title: "International Assets",
        description: "Unified protection for assets across multiple jurisdictions, navigating local compliance and tax laws.",
        href: "/international",
        icon: <Globe className="w-8 h-8" />
    },
    {
        title: "Cyber & Fraud",
        description: "Advanced protection against digital threats, social engineering, and identity theft for HNW individuals.",
        href: "/cyber",
        icon: <Shield className="w-8 h-8" />
    }
];

export default function WhatWeCover() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero */}
            <section className="relative pt-40 pb-24 bg-[var(--deep-ink)] text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80")' }}
                />
                <div className="absolute inset-0 bg-[var(--deep-ink)]/70 z-10" />
                <div className="container relative z-20 mx-auto px-6 md:px-12 text-center">
                    <h1 className="font-serif text-5xl md:text-6xl mb-6">Holistic Protection</h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
                        We do not silo your risks. We view your life as a connected whole,
                        designing a program that leaves no gaps and no redundancies.
                    </p>
                </div>
            </section>

            {/* Grid */}
            <section className="py-24">
                <div className="container mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {allServices.map((service) => (
                            <ServiceCard key={service.title} {...service} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-[var(--warm-stone)] text-center">
                <div className="container mx-auto px-6 md:px-12">
                    <h2 className="font-serif text-3xl md:text-4xl text-[var(--deep-ink)] mb-8">
                        Unsure where your risks lie?
                    </h2>
                    <p className="text-[var(--slate-grey)] mb-8 max-w-xl mx-auto">
                        Our Risk Concierge service includes a comprehensive lifestyle review
                        to identify exposures you may not have considered.
                    </p>
                    <Button size="lg" href="/contact?type=review">Request a Risk Review</Button>
                </div>
            </section>

            <Footer />
        </div>
    );
}
