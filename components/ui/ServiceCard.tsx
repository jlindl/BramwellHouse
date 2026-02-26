import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
    title: string;
    description: string;
    href: string;
    icon?: React.ReactNode;
}

export function ServiceCard({ title, description, href, icon }: ServiceCardProps) {
    return (
        <Link
            href={href}
            className="group block p-10 bg-white border border-[var(--mist)] hover:border-[var(--soft-brass)] transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
        >
            <div className="h-full flex flex-col justify-between space-y-6">
                <div>
                    {icon && <div className="mb-6 text-[var(--soft-brass)] group-hover:scale-110 transition-transform duration-500">{icon}</div>}
                    <h3 className="font-serif text-2xl text-[var(--deep-ink)] mb-3 group-hover:text-[var(--soft-brass)] transition-colors">
                        {title}
                    </h3>
                    <p className="text-[var(--slate-grey)] leading-relaxed">
                        {description}
                    </p>
                </div>

                <div className="flex items-center text-[var(--deep-ink)] text-sm font-medium uppercase tracking-wider group-hover:text-[var(--soft-brass)] transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
                </div>
            </div>
        </Link>
    );
}
