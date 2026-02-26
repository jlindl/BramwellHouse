'use client';

import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils'; // Keep assuming utils exists, if not I'll fix it.

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-[var(--deep-ink)] text-white">
            {/* Background Image / Video Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--deep-ink)]/90 via-[var(--deep-ink)]/50 to-transparent z-10" />
            <div
                className="absolute inset-0 bg-cover bg-center z-0 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
                style={{ backgroundImage: 'url(/hero-bg.png)' }}
            >
                {/* Note: I'll need to add a hero-bg.jpg to public later or use a placeholder color */}
            </div>

            <div className="relative z-20 container mx-auto px-6 md:px-12 h-full flex flex-col justify-center">
                <div className="max-w-4xl space-y-8 mt-[50px]">
                    <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] opacity-0 animate-[fade-up_1s_ease-out_forwards]">
                        Protecting Legacy, <br />
                        <span className="text-[var(--soft-brass)]">Preserving Heritage.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-light opacity-0 animate-[fade-up_1s_ease-out_0.3s_forwards]">
                        Bespoke risk protection and concierge services for complex lives.
                        UK-based, discreet, and unequivocally on your side.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 opacity-0 animate-[fade-up_1s_ease-out_0.6s_forwards]">
                        <Button variant="primary" size="lg" href="/contact?type=consultation">
                            Request a Private Consultation
                        </Button>
                        <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-[var(--deep-ink)]" href="/contact?type=speak">
                            Speak to a Specialist
                        </Button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 opacity-0 animate-[fade-in_2s_ease-out_1s_forwards]">
                <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent mx-auto"></div>
                <span className="text-xs uppercase tracking-widest text-white/70 mt-2 block">Scroll</span>
            </div>
        </section>
    );
}
