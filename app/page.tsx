import Image from "next/image";
import {
  BarChart3,
  Megaphone,
  Monitor,
  Search,
  Users,
  Globe,
  ArrowRight,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Quote
} from "lucide-react";

import { FaInstagram, FaFacebook, FaLinkedin, FaXTwitter } from "react-icons/fa6";


import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";

export default function Home() {
  return (
    <>
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-zinc-100">
          <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
            <div className="relative z-10">
              <Reveal delay={0.2}>
                <span className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-[0.2em] mb-6 border-l-2 border-brand-blue">
                  Established 2012
                </span>
              </Reveal>
              <Reveal delay={0.4}>
                <h1 className="font-display text-5xl sm:text-7xl md:text-9xl font-black text-brand-dark leading-[0.85] mb-10 tracking-tighter uppercase">
                  YOUR VISION. <br />
                  <span className="text-brand-blue">OUR FOCUS.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.6}>
                <p className="text-lg sm:text-xl md:text-2xl text-zinc-500 max-w-lg mb-12 font-medium leading-relaxed">
                  Strategic Marketing Communications that bridge the gap between brands and their audiences.
                </p>
              </Reveal>
              <Reveal delay={0.8}>
                <div className="flex flex-col sm:flex-row gap-6">
                  <Magnetic>
                    <a href="#services" className="px-10 py-5 bg-brand-navy text-white font-bold text-xs uppercase tracking-widest hover:bg-brand-dark transition-all text-center inline-block w-full sm:w-auto">
                      Our Services
                    </a>
                  </Magnetic>
                  <Magnetic>
                    <a href="#work" className="px-10 py-5 border border-zinc-200 text-brand-dark font-bold text-xs uppercase tracking-widest hover:bg-zinc-50 transition-all text-center inline-block w-full sm:w-auto">
                      Explore Portfolio
                    </a>
                  </Magnetic>
                </div>
              </Reveal>
            </div>

            <div className="relative aspect-[4/5] md:aspect-square">
              <div className="absolute inset-0 bg-brand-blue/5 -translate-x-6 translate-y-6" />
              <div className="relative w-full h-full border border-zinc-200">
                <Image
                  src="/billboard.png"
                  alt="Vision Points OOH Advertising"
                  fill
                  className="object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000 ease-in-out"
                />
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-white border border-zinc-100 shadow-2xl">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-blue mb-2">Featured Project</p>
                  <p className="text-lg font-bold text-brand-dark">Metropolitan OOH Campaign</p>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Grid Background */}
          <div className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </section>

        {/* Stats Section */}
        <section className="border-b border-zinc-200 py-16 bg-white">
          <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="relative pl-8 border-l border-zinc-100">
              <div className="text-4xl font-black text-brand-dark mb-2 tracking-tighter">500+</div>
              <div className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-black">Campaigns Delivered</div>
            </div>
            <div className="relative pl-8 border-l border-zinc-100">
              <div className="text-4xl font-black text-brand-dark mb-2 tracking-tighter">50+</div>
              <div className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-black">OOH Locations</div>
            </div>
            <div className="relative pl-8 border-l border-zinc-100">
              <div className="text-4xl font-black text-brand-dark mb-2 tracking-tighter">12+</div>
              <div className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-black">Years Expertise</div>
            </div>
            <div className="relative pl-8 border-l border-zinc-100">
              <div className="text-4xl font-black text-brand-dark mb-2 tracking-tighter">98%</div>
              <div className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-black">Client Retention</div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-24 md:py-32 bg-zinc-50">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
              <div className="max-w-2xl">
                <h2 className="font-display text-5xl md:text-6xl font-black text-brand-dark mb-8 tracking-tighter uppercase leading-[0.9]">
                  Comprehensive <br /> Solutions.
                </h2>
                <p className="text-xl text-zinc-500 leading-relaxed font-medium">
                  We combine traditional outdoor reach with cutting-edge digital precision to deliver results that matter.
                </p>
              </div>
              <a href="/services" className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-blue flex items-center gap-3 group border-b-2 border-brand-blue pb-2 mb-2">
                View All Services
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-0 border-t border-l border-zinc-200">
              {[
                {
                  title: "OOH ADVERTISING",
                  desc: "Strategic billboard placements and transit advertising that capture attention in high-traffic areas.",
                  icon: <Megaphone className="w-8 h-8" />,
                },
                {
                  title: "DIGITAL MARKETING",
                  desc: "Data-driven SEO, SEM, and social media strategies designed to scale your online presence.",
                  icon: <Globe className="w-8 h-8" />,
                },
                {
                  title: "BRAND STRATEGY",
                  desc: "Full-scale brand identity development and competitive positioning for market leaders.",
                  icon: <Users className="w-8 h-8" />,
                },
                {
                  title: "MARKET RESEARCH",
                  desc: "Deep-dive analytics and consumer behavior tracking to inform your next big move.",
                  icon: <Search className="w-8 h-8" />,
                },
                {
                  title: "DIGITAL PR",
                  desc: "Elevating your brand's reputation through strategic online media relations and influencer partnerships.",
                  icon: <Monitor className="w-8 h-8" />,
                },
                {
                  title: "MEDIA PLANNING",
                  desc: "Optimized media buying and scheduling to maximize your return on ad spend.",
                  icon: <BarChart3 className="w-8 h-8" />,
                }
              ].map((service, i) => (
                <div key={i} className="p-12 border-r border-b border-zinc-200 bg-white hover:bg-zinc-50 transition-all duration-500 group">
                  <div className="text-brand-blue mb-10 transition-transform group-hover:-translate-y-2 group-hover:text-brand-navy">{service.icon}</div>
                  <h3 className="text-lg font-black text-brand-dark mb-6 tracking-tight">{service.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-medium">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Work / Visual Section */}
        <section id="work" className="py-24 md:py-32 bg-black text-white overflow-hidden">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-24 items-center">
              <div className="relative aspect-video md:aspect-square group">
                <Image
                  src="/digital-marketing.png"
                  alt="Vision Points Strategy"
                  fill
                  className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute inset-0 border-[24px] border-brand-dark/80 group-hover:border-brand-dark/20 transition-all duration-700" />
              </div>
              <div>
                <h2 className="font-display text-5xl md:text-7xl font-black mb-10 tracking-tighter uppercase leading-[0.9]">
                  DATA-DRIVEN <br />
                  <span className="text-brand-accent">PRECISION.</span>
                </h2>
                <p className="text-xl text-zinc-400 mb-12 leading-relaxed font-medium">
                  We don't just put your brand out there. We ensure it's seen by the right people, at the right time, with the right message. Our monitoring tools provide real-time feedback on campaign performance.
                </p>
                <ul className="space-y-8 mb-16">
                  {[
                    "REAL-TIME CAMPAIGN MONITORING",
                    "COMPETITOR ACTIVITY ANALYSIS",
                    "ROI-FOCUSED MEDIA BUYING",
                    "GEOGRAPHICAL TARGET OPTIMIZATION"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-6 group">
                      <div className="w-8 h-px bg-brand-accent group-hover:w-12 transition-all" />
                      <span className="text-xs font-black uppercase tracking-[0.2em]">{item}</span>
                    </li>
                  ))}
                </ul>
                <button className="px-12 py-5 bg-white text-brand-dark font-black text-xs uppercase tracking-[0.3em] hover:bg-brand-accent hover:text-white transition-all">
                  View Case Studies
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-24 md:py-32 bg-zinc-50 border-t border-zinc-100">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-24">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-blue mb-6 block">Client Voices</span>
              <h2 className="text-4xl md:text-6xl font-black text-brand-dark uppercase tracking-tighter leading-[0.9]">
                TRUSTED BY <br />
                <span className="text-brand-blue">INDUSTRY LEADERS.</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {[
                {
                  quote: "Vision Points transformed our outdoor presence. Their strategic placements and data-driven approach delivered a 40% increase in brand recall within six months.",
                  author: "Chidi Okechukwu",
                  role: "Marketing Director, Telecomm Global"
                },
                {
                  quote: "The precision of their digital PR campaigns is unmatched. They don't just generate noise; they build meaningful reputation and authority for our brand.",
                  author: "Sarah Jenkins",
                  role: "Head of Strategy, Fintech Solutions UK"
                }
              ].map((testimonial, i) => (
                <div key={i} className="bg-white p-12 border border-zinc-200 relative group hover:border-brand-blue transition-all duration-500">
                  <Quote className="w-12 h-12 text-brand-blue/10 absolute top-12 right-12 group-hover:text-brand-blue/20 transition-colors" />
                  <p className="text-xl md:text-2xl font-medium text-brand-dark mb-10 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-zinc-100 flex items-center justify-center font-black text-brand-blue border border-zinc-200 uppercase text-xs">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-black text-brand-dark text-sm uppercase tracking-widest">{testimonial.author}</h4>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Client Logos Grid */}
            <div className="mt-24 pt-24 border-t border-zinc-200">
              <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-zinc-300 mb-12">Proudly Serving</p>
              <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-30 grayscale contrast-125">
                {["LOGO 1", "LOGO 2", "LOGO 3", "LOGO 4", "LOGO 5"].map((logo, i) => (
                  <span key={i} className="text-sm font-black tracking-widest text-brand-dark">{logo}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-32 bg-white">
          <div className="container-custom">
            <div className="bg-black p-6 sm:p-12 md:p-24 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/10 -mr-48 -mt-48 rotate-45" />

              <div className="relative z-10 grid md:grid-cols-2 gap-24">
                <div>
                  <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.9]">
                    LET'S BUILD <br />
                    THE FUTURE.
                  </h2>
                  <p className="text-zinc-400 mb-12 text-lg sm:text-xl font-medium max-w-sm">
                    Ready to elevate your brand's presence? Our team is standing by to develop a custom strategy for your business.
                  </p>

                  <div className="space-y-8">
                    <div className="flex items-center gap-4 sm:gap-6 text-white group">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 border border-white/10 flex items-center justify-center group-hover:border-brand-accent transition-colors flex-shrink-0">
                        <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-brand-accent" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold tracking-widest uppercase break-all">hello@visionpointsng.com</span>
                    </div>
                    <div className="flex items-center gap-4 sm:gap-6 text-white group">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 border border-white/10 flex items-center justify-center group-hover:border-brand-accent transition-colors flex-shrink-0">
                        <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-brand-accent" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold tracking-widest uppercase">+234 (0) 800 VISION</span>
                    </div>
                    <div className="flex items-center gap-4 sm:gap-6 text-white group">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 border border-white/10 flex items-center justify-center group-hover:border-brand-accent transition-colors flex-shrink-0">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-brand-accent" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold tracking-widest uppercase">LAGOS, NIGERIA</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 p-6 sm:p-12 border border-white/10 backdrop-blur-sm">
                  <form className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Full Name</label>
                      <input
                        type="text"
                        className="w-full p-5 bg-transparent border-b border-white/20 text-white focus:outline-none focus:border-brand-accent transition-all font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Email Address</label>
                      <input
                        type="email"
                        className="w-full p-5 bg-transparent border-b border-white/20 text-white focus:outline-none focus:border-brand-accent transition-all font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Message</label>
                      <textarea
                        rows={3}
                        className="w-full p-5 bg-transparent border-b border-white/20 text-white focus:outline-none focus:border-brand-accent transition-all font-bold resize-none"
                      ></textarea>
                    </div>
                    <button className="w-full py-6 bg-brand-accent text-white font-black text-xs uppercase tracking-[0.4em] hover:bg-brand-blue transition-all active:scale-95">
                      Send Inquiry
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
