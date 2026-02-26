import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[var(--deep-ink)] text-white pt-20 pb-10">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand & Charter */}
                    <div>
                        <Link href="/" className="block relative w-80 h-24 mb-6">
                            <Image
                                src="/bramwell-logo-v2.png"
                                alt="Bramwell House"
                                fill
                                className="object-contain object-left"
                            />
                        </Link>
                        <p className="text-white/70 mb-6 leading-relaxed">
                            Private Client Insurance & Risk Concierge.
                            Protecting the legacy of individuals and families with complex lives.
                        </p>
                        <div className="border-l-2 border-[var(--soft-brass)] pl-4">
                            <h4 className="text-[var(--soft-brass)] font-medium mb-2 uppercase text-sm tracking-wider">Private Client Charter</h4>
                            <p className="text-sm text-white/60">
                                We act for you, not the insurer. Total transparency. Uncompromising discretion.
                            </p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg mb-6 text-[var(--warm-stone)]">Concierge</h4>
                        <ul className="space-y-3">
                            <li><Link href="/what-we-cover" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">All Services</Link></li>
                            <li><Link href="/private-client" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">Private Client</Link></li>
                            <li><Link href="/estates-property" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">Estates & Property</Link></li>
                            <li><Link href="/collections" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">Collections</Link></li>
                            <li><Link href="/motoring" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">Specialist Motor</Link></li>
                            <li><Link href="/travel-lifestyle" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">Travel & Lifestyle</Link></li>
                        </ul>
                    </div>

                    {/* Insights */}
                    <div>
                        <h4 className="font-serif text-lg mb-6 text-[var(--warm-stone)]">Insights</h4>
                        <ul className="space-y-3">
                            <li><Link href="/insights" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">Market Reports</Link></li>
                            <li><Link href="/insights" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">Risk Guides</Link></li>
                            <li><Link href="/about" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">Our Ethos</Link></li>
                            <li><Link href="/contact" className="text-white/70 hover:text-[var(--soft-brass)] transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif text-lg mb-6 text-[var(--warm-stone)]">Contact</h4>
                        <address className="not-italic text-white/70 space-y-2 mb-6">
                            <p>Bramwell House</p>
                            <p>Mayfair, London</p>
                            <p>United Kingdom</p>
                        </address>
                        <p className="text-white/70 mb-1">Enquiries:</p>
                        <a href="mailto:concierge@bramwellhouse.com" className="text-[var(--soft-brass)] hover:text-white transition-colors">concierge@bramwellhouse.com</a>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
                    <p>&copy; {currentYear} Bramwell House. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Business</Link>
                        <Link href="/regulatory" className="hover:text-white transition-colors">Regulatory Info</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
