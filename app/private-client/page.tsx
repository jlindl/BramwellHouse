import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Shield, ChevronRight } from 'lucide-react';

export default function PrivateClient() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero */}
            <section className="relative pt-40 pb-24 bg-[var(--deep-ink)] text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&q=80")' }}
                />
                <div className="absolute inset-0 bg-[var(--deep-ink)]/70 z-10" />
                <div className="container relative z-20 mx-auto px-6 md:px-12">
                    <span className="text-[var(--soft-brass)] uppercase tracking-widest text-sm mb-4 block">Service</span>
                    <h1 className="font-serif text-5xl md:text-6xl mb-6 max-w-3xl leading-tight">
                        Personal Protection for an Evolving World.
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl font-light leading-relaxed mb-8">
                        Comprehensive liability, health, and lifestyle coverage for you and your family.
                    </p>
                    <Button variant="secondary" href="/contact">Discuss your requirements</Button>
                </div>
            </section>

            {/* Content */}
            <section className="py-24">
                <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">

                    <div className="lg:col-span-8 space-y-12">
                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Kidnap, Ransom & Extortion</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                In an increasingly volatile world, high-profile individuals face specific threats.
                                Our policies provide access to crisis response teams and specialist negotiators,
                                ensuring a swift and discreet resolution to any threat against you or your family.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Cyber & Reputation</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                Digital footprints are the new perimeter. We protect against identity theft,
                                social engineering fraud, and reputational damage caused by malicious online activity.
                                Includes active monitoring and takedown services.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Travel & Aviation</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                Whether you fly commercial or private, our annual travel policies cover
                                medical emergencies, evacuation, and trip cancellation with limits that match your lifestyle.
                                Includes winter sports and hazardous activity cover as standard.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-white p-8 border border-[var(--mist)]">
                            <h3 className="font-serif text-xl mb-4 text-[var(--deep-ink)]">At a Glance</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Worldwide jurisdiction
                                </li>
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Unlimited legal expenses
                                </li>
                                <li className="flex items-start text-sm text-[var(--slate-grey)]">
                                    <ChevronRight className="w-4 h-4 text-[var(--soft-brass)] mt-1 mr-2 shrink-0" />
                                    Crisis management team
                                </li>
                            </ul>
                        </div>

                        <div className="bg-[var(--deep-ink)] p-8 text-white">
                            <Shield className="w-8 h-8 text-[var(--soft-brass)] mb-4" />
                            <h3 className="font-serif text-xl mb-2">Private Client Charter</h3>
                            <p className="text-sm text-white/70 mb-4">
                                We handle your data with the same security classification as a financial institution.
                            </p>
                            <Button variant="outline" size="sm" className="w-full border-white/20 hover:bg-white hover:text-[var(--deep-ink)]" href="/about">
                                Read Charter
                            </Button>
                        </div>
                    </div>

                </div>
            </section>

            <Footer />
        </div>
    );
}
