import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';

export default function About() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero */}
            <section className="relative pt-40 pb-24 bg-[var(--deep-ink)] text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80")' }}
                />
                <div className="absolute inset-0 bg-[var(--deep-ink)]/70 z-10" />
                <div className="container relative z-20 mx-auto px-6 md:px-12 text-center">
                    <h1 className="font-serif text-4xl md:text-5xl mb-6">Quiet Confidence.</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto font-light">
                        We are built on the belief that true luxury is the absence of worry.
                    </p>
                </div>
            </section>

            {/* Ethos */}
            <section className="py-24">
                <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <h2 className="font-serif text-3xl text-[var(--deep-ink)]">Our Approach</h2>
                        <p className="text-[var(--slate-grey)] leading-relaxed">
                            Bramwell House was founded to provide an antidote to the transactional nature
                            of the modern insurance market. We operate as a private office, limiting our client
                            intake to ensure we can deliver a level of service that is truly personal.
                        </p>
                        <p className="text-[var(--slate-grey)] leading-relaxed">
                            We are not salespeople. We are technical experts, former underwriters, and
                            claims specialists who understand the mechanics of risk better than anyone else.
                        </p>
                    </div>
                    <div className="relative bg-[var(--mist)]/30 aspect-square overflow-hidden">
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80")' }}
                        />
                    </div>
                </div>
            </section>

            {/* Insurer Panel */}
            <section className="py-24 bg-white border-y border-[var(--mist)]">
                <div className="container mx-auto px-6 md:px-12 text-center">
                    <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-12">Our Partners</h2>
                    <p className="text-[var(--slate-grey)] mb-12 max-w-2xl mx-auto">
                        We are independent, but we have deep relationships with the world's most
                        respected high-net-worth insurers.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Placeholders for logos */}
                        <div className="h-16 bg-gray-100 flex items-center justify-center font-bold text-[var(--deep-ink)]">CHUBB</div>
                        <div className="h-16 bg-gray-100 flex items-center justify-center font-bold text-[var(--deep-ink)]">HISCOX</div>
                        <div className="h-16 bg-gray-100 flex items-center justify-center font-bold text-[var(--deep-ink)]">AIG PRIVATE</div>
                        <div className="h-16 bg-gray-100 flex items-center justify-center font-bold text-[var(--deep-ink)]">AVIVA PRIVATE</div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
