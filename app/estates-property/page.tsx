import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Anchor, ChevronRight } from 'lucide-react';

export default function EstatesProperty() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero */}
            <section className="relative pt-40 pb-24 bg-[var(--deep-ink)] text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80")' }}
                />
                <div className="absolute inset-0 bg-[var(--deep-ink)]/70 z-10" />
                <div className="container relative z-20 mx-auto px-6 md:px-12">
                    <span className="text-[var(--soft-brass)] uppercase tracking-widest text-sm mb-4 block">Service</span>
                    <h1 className="font-serif text-5xl md:text-6xl mb-6 max-w-3xl leading-tight">
                        Custodians of the Exceptional.
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl font-light leading-relaxed mb-8">
                        Specialist insurance for listed buildings, country estates, and international residences.
                    </p>
                    <Button variant="secondary" href="/contact">Request a comparative review</Button>
                </div>
            </section>

            {/* Content */}
            <section className="py-24">
                <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">

                    <div className="lg:col-span-8 space-y-12">
                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Accurate Valuation</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                The most common risk for estate owners is underinsurance. We facilitate RICS-accredited
                                rebuild valuations to ensure you are covered for the true cost of restoration,
                                eliminating the risk of the 'Average Clause' reducing your claim.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Heritage Repair</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                Standard insurers suggest standard repairs. We understand that a Grade I listed property
                                requires lime plaster, specific stone, and master craftsmen. Our policies guarantee
                                restoration to the original specification, not just a 'modern equivalent'.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Unoccupied Cover</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                Whether for seasonal usage, renovation projects, or periods between tenants,
                                we arrange flexible terms that maintain full cover without onerous inspection conditions.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-white p-8 border border-[var(--mist)]">
                            <h3 className="font-serif text-xl mb-4 text-[var(--deep-ink)]">Key Features</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Alternative accommodation (up to 5 years)
                                </li>
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Garden & landscaping restoration
                                </li>
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Trace & Success for leak detection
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
