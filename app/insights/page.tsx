import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';

const articles = [
    {
        category: "Property Risk",
        title: "Listed Buildings: Why 'Standard' Cover Leaves You Exposed",
        excerpt: "Owning a piece of national heritage is a privilege, but it carries unique liabilities that standard insurers often misunderstand.",
        date: "12 Oct 2025",
        href: "/insights/listed-buildings",
        image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9a4?auto=format&fit=crop&q=80"
    },
    {
        category: "Market Watch",
        title: "The Silent Wealth Destroyer: Inflation and Underinsurance",
        excerpt: "In a volatile market, your assets may have outpaced your policy limits. The result? The 'Average Clause' could cost you millions.",
        date: "28 Sep 2025",
        href: "/insights/underinsurance",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a223690?auto=format&fit=crop&q=80"
    },
    {
        category: "Collections",
        title: "Watch Collections: The Rising Cost of Replacement",
        excerpt: "With luxury timepieces outperforming traditional investments, ensuring your valuation is current is critical.",
        date: "15 Sep 2025",
        href: "/insights/watches",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80"
    },
    {
        category: "Travel",
        title: "Navigating Local Laws for Overseas Holiday Homes",
        excerpt: "From French liability laws to US litigation risks, your second home requires more than just a standard policy extension.",
        date: "02 Sep 2025",
        href: "/insights/overseas-homes",
        image: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80"
    }
];

export default function Insights() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero */}
            <section className="relative pt-40 pb-24 bg-[var(--deep-ink)] text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80")' }}
                />
                <div className="absolute inset-0 bg-[var(--deep-ink)]/70 z-10" />
                <div className="container relative z-20 mx-auto px-6 md:px-12">
                    <h1 className="font-serif text-4xl md:text-5xl mb-6">Insights & Intelligence</h1>
                    <p className="text-lg text-white/80 max-w-2xl font-light">
                        Analysis and guidance on risk, lifestyle, and asset protection.
                    </p>
                </div>
            </section>

            {/* Featured Article */}
            <section className="py-16 container mx-auto px-6 md:px-12">
                <div className="relative group cursor-pointer block">
                    <div className="aspect-[21/9] w-full mb-8 relative overflow-hidden bg-gray-200">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80")' }}
                        />
                        <div className="absolute inset-0 bg-[var(--deep-ink)]/20 group-hover:bg-[var(--deep-ink)]/40 transition-colors duration-500 z-10" />
                        <div className="absolute bottom-0 left-0 p-8 md:p-12 bg-gradient-to-t from-[var(--deep-ink)]/90 via-[var(--deep-ink)]/40 to-transparent w-full h-full flex flex-col justify-end z-20">
                            <span className="text-[var(--soft-brass)] uppercase tracking-widest text-sm mb-3 font-medium">Featured Analysis</span>
                            <h2 className="text-white font-serif text-3xl md:text-5xl mb-4 leading-tight group-hover:text-[var(--soft-brass)] transition-colors duration-300">
                                The Stewardship of History: <br />
                                Why Listed Buildings Demand Specialist Care.
                            </h2>
                            <p className="text-white/80 max-w-2xl text-lg hidden md:block">
                                We explore the legal obligations of restoring heritage properties and the
                                financial pitfalls of generic insurance policies.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid */}
            <section className="pb-24 container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {articles.map((article) => (
                        <article key={article.title} className="group cursor-pointer">
                            <div className="aspect-[3/2] bg-gray-100 mb-6 overflow-hidden relative">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${article.image})` }}
                                />
                            </div>
                            <div className="flex items-center space-x-4 mb-3 text-xs uppercase tracking-widest text-[var(--slate-grey)]">
                                <span className="text-[var(--soft-brass)] font-medium">{article.category}</span>
                                <span>|</span>
                                <span>{article.date}</span>
                            </div>
                            <h3 className="font-serif text-2xl text-[var(--deep-ink)] mb-3 group-hover:text-[var(--soft-brass)] transition-colors">
                                {article.title}
                            </h3>
                            <p className="text-[var(--slate-grey)] leading-relaxed mb-4">
                                {article.excerpt}
                            </p>
                            <Link href={article.href} className="text-[var(--deep-ink)] text-sm font-medium border-b border-[var(--soft-brass)] pb-1 hover:text-[var(--soft-brass)] transition-colors inline-block">
                                Read Article
                            </Link>
                        </article>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Button variant="outline">View Archive</Button>
                </div>
            </section>

            <Footer />
        </div>
    );
}
