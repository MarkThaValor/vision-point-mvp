import Image from "next/image";
import Link from "next/link";

import { ArrowRight, CheckCircle2, Users, Target, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="pt-32">
      {/* Hero Section */}
      <section className="py-20 md:py-32 border-b border-zinc-100">
        <div className="container-custom">
          <span className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-[0.2em] mb-6 border-l-2 border-brand-blue">
            Who We Are
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-8xl font-black text-brand-dark leading-[0.9] mb-8 tracking-tighter uppercase">
            Pioneering <br />
            <span className="text-brand-blue">Excellence.</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-zinc-500 max-w-3xl leading-relaxed font-medium">
            Vision Points is more than a marketing agency. We are strategic partners dedicated to transforming brands through innovative OOH and digital communications.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 md:py-32 bg-zinc-50">
        <div className="container-custom grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          <div className="relative aspect-square border border-zinc-200 bg-white p-4">
            <div className="relative w-full h-full grayscale hover:grayscale-0 transition-all duration-1000">
              <Image
                src="/vision_points_digital_marketing_1778252230265.png"
                alt="Vision Points Story"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-navy flex flex-col items-center justify-center text-white p-6">
              <span className="text-5xl font-black mb-2">12+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-center">Years of Innovation</span>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-black text-brand-dark mb-8 tracking-tight uppercase">Our Story</h2>
            <div className="space-y-6 text-zinc-600 font-medium leading-relaxed">
              <p>
                Founded in 2012, Vision Points Marketing Communications Ltd started with a simple mission: to bridge the gap between brands and their audiences through high-impact visual storytelling.
              </p>
              <p>
                What began as a boutique OOH firm has evolved into a full-service marketing powerhouse, serving blue-chip clients across Nigeria and the United Kingdom. Our journey is defined by a relentless pursuit of "The Point"—the exact intersection where creativity meets results.
              </p>
              <p>
                Today, we manage a vast portfolio of premium outdoor assets and digital campaigns that reach millions of consumers daily.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-zinc-200">
              <div>
                <h4 className="text-brand-blue font-black uppercase text-xs tracking-widest mb-4">Our Mission</h4>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium">To deliver measurable growth for our clients through precision-targeted communication strategies.</p>
              </div>
              <div>
                <h4 className="text-brand-blue font-black uppercase text-xs tracking-widest mb-4">Our Vision</h4>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium">To be the most trusted name in African marketing communications, known for data-driven results.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-6 uppercase tracking-tighter">Our Core Values</h2>
            <p className="text-zinc-500 font-medium">The principles that guide every campaign and client partnership.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "INTEGRITY",
                desc: "We believe in radical transparency and ethical practices in everything we do.",
                icon: <Target className="w-10 h-10" />
              },
              {
                title: "INNOVATION",
                desc: "Constantly pushing the boundaries of what's possible in advertising technology.",
                icon: <Award className="w-10 h-10" />
              },
              {
                title: "IMPACT",
                desc: "Focusing on metrics that actually drive business growth, not just vanity numbers.",
                icon: <Users className="w-10 h-10" />
              }
            ].map((value, i) => (
              <div key={i} className="p-12 border border-zinc-100 hover:border-brand-blue transition-all group">
                <div className="text-brand-blue mb-8 group-hover:scale-110 transition-transform">{value.icon}</div>
                <h3 className="text-xl font-black text-brand-dark mb-4 tracking-tight">{value.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 md:py-32 bg-zinc-50 border-t border-zinc-100">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-6 uppercase tracking-tighter">The Visionaries</h2>
              <p className="text-zinc-500 font-medium text-lg">Meet the experts behind our most successful campaigns.</p>
            </div>
            <Link href="/careers" className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-blue border-b-2 border-brand-blue pb-2 mb-2">Join Our Team</Link>
          </div>

          <div className="grid md:grid-cols-4 gap-12">
            {[
              { name: "ABAYOMI OLUWATOBI", role: "MD/CEO", initial: "A" },
              { name: "SARAH WILLIAMS", role: "Head of Strategy", initial: "S" },
              { name: "CHIDI OKE", role: "Creative Director", initial: "C" },
              { name: "DAVID SMITH", role: "Technical Lead", initial: "D" }
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-[3/4] bg-white border border-zinc-200 mb-8 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-700 relative overflow-hidden p-8">
                  <div className="text-8xl font-black text-zinc-50 group-hover:text-brand-blue/10 transition-colors">{member.initial}</div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="w-8 h-px bg-brand-blue mb-4 group-hover:w-full transition-all duration-700" />
                  </div>
                </div>
                <h3 className="text-sm font-black text-brand-dark uppercase tracking-widest mb-1">{member.name}</h3>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-black text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black mb-10 tracking-tighter uppercase leading-[0.9]">
            Want to see how we can <br />
            <span className="text-brand-accent">Transform Your Brand?</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="/services" className="px-12 py-5 bg-white text-brand-dark font-black text-xs uppercase tracking-[0.3em] hover:bg-brand-accent hover:text-white transition-all">
              Our Services
            </a>
            <a href="/#contact" className="px-12 py-5 border border-white/20 text-white font-black text-xs uppercase tracking-[0.3em] hover:bg-white/10 transition-all">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
