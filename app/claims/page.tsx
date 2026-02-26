import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Scale, Phone, FileText, CheckCircle } from 'lucide-react';

export default function Claims() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero */}
            <section className="relative pt-40 pb-24 bg-[var(--deep-ink)] text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80")' }}
                />
                <div className="absolute inset-0 bg-[var(--deep-ink)]/70 z-10" />
                <div className="container relative z-20 mx-auto px-6 md:px-12">
                    <span className="text-[var(--soft-brass)] uppercase tracking-widest text-sm mb-4 block">Our Promise</span>
                    <h1 className="font-serif text-5xl md:text-6xl mb-6 max-w-3xl leading-tight">
                        Your Advocate in Crisis.
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl font-light leading-relaxed mb-8">
                        Why we exist: to ensure the promise on the paper is honoured in full.
                    </p>
                    <Button variant="secondary" href="/contact">Report a Claim</Button>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 md:px-12">
                    <h2 className="font-serif text-4xl text-[var(--deep-ink)] mb-16 text-center">The Resolution Process</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-0 right-0 h-[1px] bg-[var(--mist)] z-0" />

                        <div className="relative z-10 bg-white p-6 text-center">
                            <div className="w-24 h-24 mx-auto bg-[var(--deep-ink)] rounded-full flex items-center justify-center text-white mb-6 shadow-lg">
                                <Phone className="w-10 h-10" />
                            </div>
                            <h3 className="font-serif text-2xl text-[var(--deep-ink)] mb-4">1. Immediate Response</h3>
                            <p className="text-[var(--slate-grey)] text-sm leading-relaxed">
                                You call us, not a call centre. You speak directly to a senior handler who mobilises
                                loss adjusters and disaster recovery teams immediately.
                            </p>
                        </div>

                        <div className="relative z-10 bg-white p-6 text-center">
                            <div className="w-24 h-24 mx-auto bg-[var(--deep-ink)] rounded-full flex items-center justify-center text-white mb-6 shadow-lg">
                                <FileText className="w-10 h-10" />
                            </div>
                            <h3 className="font-serif text-2xl text-[var(--deep-ink)] mb-4">2. Strategy & Filing</h3>
                            <p className="text-[var(--slate-grey)] text-sm leading-relaxed">
                                We define the claim strategy before notifying the insurer. We ensure every detail is
                                presented correctly to prevent delays or disputes.
                            </p>
                        </div>

                        <div className="relative z-10 bg-white p-6 text-center">
                            <div className="w-24 h-24 mx-auto bg-[var(--deep-ink)] rounded-full flex items-center justify-center text-white mb-6 shadow-lg">
                                <CheckCircle className="w-10 h-10" />
                            </div>
                            <h3 className="font-serif text-2xl text-[var(--deep-ink)] mb-4">3. Negotiation & Settlement</h3>
                            <p className="text-[var(--slate-grey)] text-sm leading-relaxed">
                                We negotiate tirelessly with the insurer on your behalf. We do not stop until
                                you receive the maximum settlement you are entitled to.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
