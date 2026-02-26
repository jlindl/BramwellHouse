'use client';

import { Hero } from '@/components/ui/Hero';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { Button } from '@/components/ui/Button';
import { Shield, Anchor, Gem, Car, Plane, Scale, Lock, TrendingUp, Users } from 'lucide-react';

const services = [
  {
    title: "Private Client",
    description: "Comprehensive liability, health, and lifestyle coverage for high-net-worth individuals and families.",
    href: "/private-client",
    icon: <Users className="w-8 h-8" />
  },
  {
    title: "Estates & Property",
    description: "Specialist protection for listed buildings, country estates, and multiple international residences.",
    href: "/estates-property",
    icon: <Anchor className="w-8 h-8" />
  },
  {
    title: "Collections",
    description: "Agreed value coverage for fine art, jewellery, wine, and other appreciable assets.",
    href: "/collections",
    icon: <Gem className="w-8 h-8" />
  },
  {
    title: "Specialist Motor",
    description: "Flexible fleet policies for supercars, classics, and family vehicles with choice of repairer.",
    href: "/motoring",
    icon: <Car className="w-8 h-8" />
  },
  {
    title: "Travel & Lifestyle",
    description: "Seamless global protection including annual travel, second homes, and staff liability.",
    href: "/travel-lifestyle",
    icon: <Plane className="w-8 h-8" />
  },
  {
    title: "Claims Advocacy",
    description: "We stand between you and the insurer, fighting for full and fair settlement of every claim.",
    href: "/claims",
    icon: <Scale className="w-8 h-8" />
  }
];

const differentiators = [
  {
    title: "Risk Concierge",
    description: "Proactive management of valuations, travel safety, and seasonal property checks.",
    icon: <Shield className="w-6 h-6" />
  },
  {
    title: "Underwriting Access",
    description: "Direct lines to senior decision-makers at world-leading insurers.",
    icon: <Lock className="w-6 h-6" />
  },
  {
    title: "Uncompromising Discretion",
    description: "Privacy-first protocols protecting your data as rigorously as your assets.",
    icon: <Users className="w-6 h-6" />
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] selection:bg-[var(--soft-brass)] selection:text-white">
      <Header />

      <Hero />

      {/* Intro Section */}
      <section className="py-24 md:py-32 container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--deep-ink)] leading-tight">
            Bramwell House is not a broker in the traditional sense. <br />
            <span className="italic text-[var(--slate-grey)]">We are a private office for risk.</span>
          </h2>
          <p className="text-xl text-[var(--slate-grey)] font-light leading-relaxed">
            We serve individuals and families for whom standard insurance is not just inadequate, but a liability.
            We advocate, we protect, and we resolve.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-xl">
              <h2 className="font-serif text-4xl text-[var(--deep-ink)] mb-4">What We Cover</h2>
              <p className="text-[var(--slate-grey)]">Holistic protection for every aspect of a complex life.</p>
            </div>
            <Button variant="ghost" href="/what-we-cover" className="mt-6 md:mt-0">
              View All Services
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-24 bg-[var(--deep-ink)] text-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
                Signature <br />
                <span className="text-[var(--soft-brass)]">Differentiators</span>
              </h2>
              <p className="text-lg text-white/80 mb-10 leading-relaxed max-w-md">
                We believe that true protection goes beyond the policy document.
                It requires proactive care, fierce advocacy, and an understanding of the nuance of wealth.
              </p>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--deep-ink)]" href="/about">
                Our Approach
              </Button>
            </div>

            <div className="space-y-8">
              {differentiators.map((diff) => (
                <div key={diff.title} className="flex gap-6 p-6 border border-white/10 hover:border-[var(--soft-brass)] transition-colors duration-300 bg-white/5">
                  <div className="text-[var(--soft-brass)] shrink-0 mt-1">
                    {diff.icon}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl mb-2">{diff.title}</h3>
                    <p className="text-white/60 leading-relaxed font-light">
                      {diff.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Charter */}
      <section className="py-24 bg-[var(--warm-stone)]">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--deep-ink)] mb-12">A Charter of Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="space-y-4">
              <TrendingUp className="w-10 h-10 mx-auto text-[var(--soft-brass)]" />
              <h3 className="font-serif text-xl">Client First</h3>
              <p className="text-[var(--slate-grey)] text-sm">We act for you, not the insurer. Our duty is to your protection.</p>
            </div>
            <div className="space-y-4">
              <Lock className="w-10 h-10 mx-auto text-[var(--soft-brass)]" />
              <h3 className="font-serif text-xl">Total Transparency</h3>
              <p className="text-[var(--slate-grey)] text-sm">Clear fees, no hidden commissions, and jargon-free advice.</p>
            </div>
            <div className="space-y-4">
              <Shield className="w-10 h-10 mx-auto text-[var(--soft-brass)]" />
              <h3 className="font-serif text-xl">Claims Resolution</h3>
              <p className="text-[var(--slate-grey)] text-sm">We don't just report claims; we manage them to successful conclusion.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white text-center">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="font-serif text-4xl md:text-6xl text-[var(--deep-ink)] mb-8">
            Ready to discuss your requirements?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button size="lg" href="/contact">Request Private Consultation</Button>
            <Button variant="outline" size="lg" href="/contact">Speak to a Specialist</Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
