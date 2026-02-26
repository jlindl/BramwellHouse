import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Car, ChevronRight } from 'lucide-react';

export default function Motoring() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero */}
            <section className="relative pt-40 pb-24 bg-[var(--deep-ink)] text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544829099-b0a0c449c287?auto=format&fit=crop&q=80")' }}
                />
                <div className="absolute inset-0 bg-[var(--deep-ink)]/70 z-10" />
                <div className="container relative z-20 mx-auto px-6 md:px-12">
                    <span className="text-[var(--soft-brass)] uppercase tracking-widest text-sm mb-4 block">Service</span>
                    <h1 className="font-serif text-5xl md:text-6xl mb-6 max-w-3xl leading-tight">
                        Driven by Excellence.
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl font-light leading-relaxed mb-8">
                        For supercars, classics, and multi-vehicle family fleets.
                    </p>
                    <Button variant="secondary" href="/contact">Review your fleet</Button>
                </div>
            </section>

            {/* Content */}
            <section className="py-24">
                <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">

                    <div className="lg:col-span-8 space-y-12">
                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Choice of Repairer</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                Standard policies force you into approved networks. We ensure that you decide who touches
                                your vehicle—whether it's the original manufacturer or a specialist restorer you trust.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Diminution in Value</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                A serious repair can impact the future resale value of a prestige vehicle.
                                Our policies compensate you for this loss of market value, protecting your asset
                                beyond the workshop.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Family Fleets</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                Simplify administration with a single policy for all household vehicles,
                                including young drivers, staff vehicles, and horseboxes.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-white p-8 border border-[var(--mist)]">
                            <h3 className="font-serif text-xl mb-4 text-[var(--deep-ink)]">Key Benefits</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Agreed value for classics
                                </li>
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Fully comprehensive driving other cars
                                </li>
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Track day cover (optional)
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
