import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Gem, ChevronRight } from 'lucide-react';

export default function Collections() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero */}
            <section className="relative pt-40 pb-24 bg-[var(--deep-ink)] text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1578301978693-85fa9c02611d?auto=format&fit=crop&q=80")' }}
                />
                <div className="absolute inset-0 bg-[var(--deep-ink)]/70 z-10" />
                <div className="container relative z-20 mx-auto px-6 md:px-12">
                    <span className="text-[var(--soft-brass)] uppercase tracking-widest text-sm mb-4 block">Service</span>
                    <h1 className="font-serif text-5xl md:text-6xl mb-6 max-w-3xl leading-tight">
                        Passion, Protected.
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl font-light leading-relaxed mb-8">
                        Deficits in cover can be devastating. We ensure your art, jewellery, and wine are insured
                        for their true market appreciation.
                    </p>
                    <Button variant="secondary" href="/contact">Arrange a valuation</Button>
                </div>
            </section>

            {/* Content */}
            <section className="py-24">
                <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">

                    <div className="lg:col-span-8 space-y-12">
                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Agreed Value</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                Market volatility should not dictate your settlement. We agree the value of your items
                                upfront, providing certainty of the payout figure in the event of a total loss.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Defective Title</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                Provenance disputes can arise years after purchase. Our policies include legal defence
                                and compensation if you are forced to relinquish an item due to a pre-existing title defect.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Worldwide Transit</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                Whether lending to a gallery or moving between residences, your collection is covered
                                door-to-door, including professional packing and shipping risks.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-white p-8 border border-[var(--mist)]">
                            <h3 className="font-serif text-xl mb-4 text-[var(--deep-ink)]">Covered Assets</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Fine Art & Sculpture
                                </li>
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Jewellery & Watches
                                </li>
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Fine Wine & Spirits
                                </li>
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Antiques & Collectibles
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
