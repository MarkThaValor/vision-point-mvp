import { MapPin, Phone, Mail, Globe, ExternalLink } from "lucide-react";

export default function LocationsPage() {
  const offices = [
    {
      city: "LAGOS",
      country: "NIGERIA",
      address: "24B Adeola Hopewell Street, Victoria Island",
      phone: "+234 (0) 800 VISION",
      email: "lagos@visionpointsng.com",
      status: "Headquarters"
    },
    {
      city: "ABUJA",
      country: "NIGERIA",
      address: "Plot 12, Garki District, Phase II",
      phone: "+234 (0) 801 VISION",
      email: "abuja@visionpointsng.com",
      status: "Regional Office"
    },
    {
      city: "LONDON",
      country: "UNITED KINGDOM",
      address: "71-75 Shelton Street, Covent Garden",
      phone: "+44 (0) 20 7000 VISION",
      email: "uk@visionpointsng.com",
      status: "International Liaison"
    }
  ];

  return (
    <main className="pt-32">
      {/* Hero */}
      <section className="py-20 md:py-32 border-b border-zinc-100">
        <div className="container-custom">
          <span className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-[0.2em] mb-6 border-l-2 border-brand-blue">
            Our Presence
          </span>
          <h1 className="font-display text-6xl md:text-8xl font-black text-brand-dark leading-[0.9] mb-8 tracking-tighter uppercase">
            Where We <br />
            <span className="text-brand-blue">Operate.</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-500 max-w-3xl leading-relaxed font-medium">
            With a strategic presence across Nigeria and a liaison office in the UK, we are positioned to serve regional and global brands.
          </p>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-24 md:py-32 bg-zinc-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-0 border-t border-l border-zinc-200">
            {offices.map((office, i) => (
              <div key={i} className="bg-white p-12 border-r border-b border-zinc-200 hover:bg-zinc-50 transition-all duration-500 group">
                <div className="mb-10 flex justify-between items-start">
                  <MapPin className="w-8 h-8 text-brand-blue group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-300 group-hover:text-brand-accent">{office.status}</span>
                </div>
                <h3 className="text-sm font-black text-zinc-400 mb-2 tracking-[0.3em] uppercase">{office.country}</h3>
                <h2 className="text-4xl font-black text-brand-dark mb-10 tracking-tighter uppercase">{office.city}</h2>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <span className="text-[10px] font-black text-brand-blue uppercase tracking-widest min-w-[80px]">Address</span>
                    <p className="text-sm font-bold text-brand-dark leading-relaxed">{office.address}</p>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[10px] font-black text-brand-blue uppercase tracking-widest min-w-[80px]">Phone</span>
                    <p className="text-sm font-bold text-brand-dark">{office.phone}</p>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[10px] font-black text-brand-blue uppercase tracking-widest min-w-[80px]">Email</span>
                    <p className="text-sm font-bold text-brand-dark">{office.email}</p>
                  </div>
                </div>
                
                <div className="mt-16">
                  <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 hover:text-brand-blue transition-colors group/btn">
                    View on Map
                    <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container-custom grid md:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-brand-dark mb-10 uppercase tracking-tighter leading-[0.9]">
              NATIONAL <br />
              <span className="text-brand-blue">COVERAGE.</span>
            </h2>
            <p className="text-xl text-zinc-500 mb-12 font-medium leading-relaxed">
              Beyond our physical offices, we manage high-visibility OOH assets in all major Nigerian cities, including Lagos, Abuja, Port Harcourt, Kano, and Enugu.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-8 bg-zinc-50 border border-zinc-100">
                <span className="text-3xl font-black text-brand-dark block mb-2">36</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">States Covered</span>
              </div>
              <div className="p-8 bg-zinc-50 border border-zinc-100">
                <span className="text-3xl font-black text-brand-dark block mb-2">500+</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Premium Sites</span>
              </div>
            </div>
          </div>
          <div className="relative aspect-video md:aspect-square bg-zinc-100 border border-zinc-200 overflow-hidden group">
             {/* Map Placeholder Graphic */}
             <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
                  style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }} />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1/2 h-1/2 border-2 border-brand-blue/20 rotate-45 animate-pulse" />
                <div className="absolute w-1/3 h-1/3 border-2 border-brand-accent/20 -rotate-45" />
                <MapPin className="w-12 h-12 text-brand-blue relative z-10" />
             </div>
             <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur border border-zinc-200">
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-blue mb-2">Our Reach</p>
                <p className="text-lg font-black text-brand-dark">Connecting brands to millions across the continent.</p>
             </div>
          </div>
        </div>
      </section>
    </main>
  );
}
