'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Phone, Mail, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Contact() {
    const [activeTab, setActiveTab] = useState<'consultation' | 'callback'>('consultation');

    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            <section className="relative pt-40 pb-24 bg-[var(--deep-ink)] text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80")' }}
                />
                <div className="absolute inset-0 bg-[var(--deep-ink)]/70 z-10" />
                <div className="container relative z-20 mx-auto px-6 md:px-12 text-center">
                    <h1 className="font-serif text-4xl md:text-5xl mb-6">Start the Conversation.</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto font-light">
                        Whether for a specific risk requirement or a holistic review, our team is at your disposal.
                    </p>
                </div>
            </section>

            <section className="py-24">
                <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Details */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="font-serif text-3xl text-[var(--deep-ink)] mb-6">Personal Service</h2>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-8">
                                We operate traditional business hours for administrative matters, but our
                                Risk Concierge and Claims teams are available to clients 24/7.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <Phone className="w-5 h-5 text-[var(--soft-brass)] mt-1 mr-4" />
                                    <div>
                                        <p className="text-[var(--deep-ink)] font-medium">Speak to a Specialist</p>
                                        <p className="text-[var(--slate-grey)]">+44 (0) 20 7123 4567</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <Mail className="w-5 h-5 text-[var(--soft-brass)] mt-1 mr-4" />
                                    <div>
                                        <p className="text-[var(--deep-ink)] font-medium">Email Us</p>
                                        <a href="mailto:concierge@bramwellhouse.com" className="text-[var(--slate-grey)] hover:text-[var(--deep-ink)]">concierge@bramwellhouse.com</a>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <MapPin className="w-5 h-5 text-[var(--soft-brass)] mt-1 mr-4" />
                                    <div>
                                        <p className="text-[var(--deep-ink)] font-medium">Private Office</p>
                                        <p className="text-[var(--slate-grey)]">
                                            Bramwell House, Berkeley Square<br />
                                            Mayfair, London W1J
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-8 md:p-12 border border-[var(--mist)] shadow-sm">
                        <div className="flex mb-8 border-b border-[var(--mist)]">
                            <button
                                onClick={() => setActiveTab('consultation')}
                                className={cn(
                                    "pb-4 mr-8 text-sm uppercase tracking-wider font-medium transition-colors",
                                    activeTab === 'consultation'
                                        ? "text-[var(--deep-ink)] border-b-2 border-[var(--soft-brass)]"
                                        : "text-[var(--slate-grey)] hover:text-[var(--deep-ink)]"
                                )}
                            >
                                Private Consultation
                            </button>
                            <button
                                onClick={() => setActiveTab('callback')}
                                className={cn(
                                    "pb-4 text-sm uppercase tracking-wider font-medium transition-colors",
                                    activeTab === 'callback'
                                        ? "text-[var(--deep-ink)] border-b-2 border-[var(--soft-brass)]"
                                        : "text-[var(--slate-grey)] hover:text-[var(--deep-ink)]"
                                )}
                            >
                                Concierge Callback
                            </button>
                        </div>

                        {activeTab === 'consultation' ? (
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-wide text-[var(--slate-grey)]">First Name</label>
                                        <input type="text" className="w-full p-3 bg-[var(--background)] border border-[var(--mist)] focus:border-[var(--soft-brass)] outline-none transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-wide text-[var(--slate-grey)]">Last Name</label>
                                        <input type="text" className="w-full p-3 bg-[var(--background)] border border-[var(--mist)] focus:border-[var(--soft-brass)] outline-none transition-colors" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-wide text-[var(--slate-grey)]">Email Address</label>
                                    <input type="email" className="w-full p-3 bg-[var(--background)] border border-[var(--mist)] focus:border-[var(--soft-brass)] outline-none transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-wide text-[var(--slate-grey)]">Interests</label>
                                    <select className="w-full p-3 bg-[var(--background)] border border-[var(--mist)] focus:border-[var(--soft-brass)] outline-none transition-colors text-[var(--deep-ink)]">
                                        <option>Please select...</option>
                                        <option>Private Client (General)</option>
                                        <option>Property & Estates</option>
                                        <option>Fine Art & Collections</option>
                                        <option>Motor Fleet</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <Button className="w-full justify-center">Request Consultation</Button>
                            </form>
                        ) : (
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-wide text-[var(--slate-grey)]">Phone Number</label>
                                    <input type="tel" className="w-full p-3 bg-[var(--background)] border border-[var(--mist)] focus:border-[var(--soft-brass)] outline-none transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-wide text-[var(--slate-grey)]">Best time to call</label>
                                    <select className="w-full p-3 bg-[var(--background)] border border-[var(--mist)] focus:border-[var(--soft-brass)] outline-none transition-colors text-[var(--deep-ink)]">
                                        <option>Morning (9am - 12pm)</option>
                                        <option>Afternoon (12pm - 5pm)</option>
                                        <option>Evening (5pm - 8pm)</option>
                                    </select>
                                </div>
                                <Button className="w-full justify-center" variant="secondary">Request Callback</Button>
                            </form>
                        )}

                        <p className="mt-6 text-xs text-[var(--slate-grey)] text-center">
                            Your privacy is absolute. We do not share data with third parties without your explicit consent.
                        </p>
                    </div>

                </div>
            </section>

            <Footer />
        </div>
    );
}
