import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    href?: string;
    children: React.ReactNode;
}

export function Button({
    className,
    variant = "primary",
    size = "md",
    href,
    children,
    ...props
}: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center transition-all duration-300 font-medium tracking-wide focus:outline-none disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-[var(--deep-ink)] text-white hover:bg-[var(--soft-brass)] hover:text-[var(--deep-ink)]",
        secondary: "bg-[var(--soft-brass)] text-[var(--deep-ink)] hover:bg-[var(--deep-ink)] hover:text-white",
        outline: "border border-[var(--deep-ink)] text-[var(--deep-ink)] hover:bg-[var(--deep-ink)] hover:text-white",
        ghost: "text-[var(--deep-ink)] hover:text-[var(--soft-brass)] hover:bg-transparent",
    };

    const sizes = {
        sm: "h-9 px-4 text-xs uppercase",
        md: "h-12 px-6 text-sm uppercase",
        lg: "h-14 px-8 text-base uppercase",
    };

    const combinedClassName = cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
    );

    if (href) {
        return (
            <Link href={href} className={combinedClassName}>
                {children}
            </Link>
        );
    }

    return (
        <button className={combinedClassName} {...props}>
            {children}
        </button>
    );
}
