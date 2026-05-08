import { Megaphone, Globe, Users, Search, Monitor, BarChart3, ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function ServicesPage() {
  const services = [
    {
      id: "ooh",
      title: "OOH ADVERTISING",
      desc: "High-impact outdoor placements that dominate urban landscapes and capture massive audience attention.",
      features: ["Billboard Advertising", "Transit Advertising", "Lamppost Signs", "Street Furniture"],
      icon: <Megaphone className="w-12 h-12" />,
      image: "/vision_points_billboard_1778252127705.png"
    },
    {
      id: "digital",
      title: "DIGITAL MARKETING",
      desc: "Full-funnel digital strategies that combine performance marketing with creative excellence.",
      features: ["SEO & SEM", "Social Media Management", "Content Strategy", "Email Marketing"],
      icon: <Globe className="w-12 h-12" />,
      image: "/vision_points_digital_marketing_1778252230265.png"
    },
    {
      id: "strategy",
      title: "BRAND STRATEGY",
      desc: "Defining your brand's voice, purpose, and visual identity for maximum market impact.",
      features: ["Identity Design", "Market Positioning", "Competitor Analysis", "Brand Audits"],
      icon: <Users className="w-12 h-12" />,
      image: "/billboard.png"
    }
  ];

  return (
    <main className="pt-32">
      {/* Hero */}
      <section className="py-20 md:py-32 border-b border-zinc-100 bg-zinc-50">
        <div className="container-custom">
          <span className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-[0.2em] mb-6 border-l-2 border-brand-blue">
            Our Expertise
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-8xl font-black text-brand-dark leading-[0.9] mb-8 tracking-tighter uppercase">
            What We <br />
            <span className="text-brand-blue">Do Best.</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-zinc-500 max-w-3xl leading-relaxed font-medium">
            We provide integrated marketing solutions that blend traditional reach with digital precision to deliver unparalleled business results.
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-12">
        <div className="container-custom">
          {services.map((service, i) => (
            <div key={service.id} id={service.id} className={`py-24 md:py-32 flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 md:gap-24 items-center border-b border-zinc-100 last:border-0 scroll-mt-32`}>
              <div className="flex-1">
                <div className="text-brand-blue mb-8">{service.icon}</div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark mb-8 tracking-tight uppercase leading-none">{service.title}</h2>
                <p className="text-lg sm:text-xl text-zinc-500 mb-12 font-medium leading-relaxed">{service.desc}</p>
                <ul className="grid grid-cols-2 gap-y-6 gap-x-8">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-dark">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-16">
                  <a href="/#contact" className="px-10 py-5 bg-brand-navy text-white font-bold text-xs uppercase tracking-widest hover:bg-brand-dark transition-all inline-flex items-center gap-3 group">
                    Request Proposal
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
              <div className="flex-1 relative aspect-square w-full">
                <div className="absolute inset-0 bg-brand-blue/5 border border-zinc-100 -translate-x-4 translate-y-4" />
                <div className="relative w-full h-full border border-zinc-200 grayscale hover:grayscale-0 transition-all duration-1000">
                  <Image src={service.image} alt={service.title} fill className="object-cover" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 md:py-32 bg-black text-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-24">
            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter">Our Methodology</h2>
            <p className="text-zinc-400 font-medium">A systematic approach to ensuring campaign success.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-12">
            {[
              { step: "01", title: "RESEARCH", desc: "Deep analysis of market trends and audience behavior." },
              { step: "02", title: "STRATEGY", desc: "Developing a custom roadmap tailored to your objectives." },
              { step: "03", title: "EXECUTION", desc: "Flawless deployment across selected media channels." },
              { step: "04", title: "OPTIMIZATION", desc: "Real-time tracking and adjustment for maximum ROI." }
            ].map((item, i) => (
              <div key={i} className="relative pt-12 border-t border-white/10">
                <span className="absolute top-0 left-0 text-brand-accent font-black text-xs tracking-widest mt-4">{item.step}</span>
                <h3 className="text-xl font-black mb-6 uppercase tracking-tight">{item.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
