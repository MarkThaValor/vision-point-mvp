import { ArrowRight, Briefcase, Globe, Zap } from "lucide-react";

export default function CareersPage() {
  const openings = [
    { title: "Senior Account Manager", type: "Full-time", location: "Lagos / Hybrid" },
    { title: "Creative Strategist", type: "Full-time", location: "Remote / UK" },
    { title: "OOH Operations Lead", type: "Full-time", location: "Abuja" },
    { title: "Digital Media Planner", type: "Contract", location: "Lagos" }
  ];

  return (
    <main className="pt-32">
      <section className="py-20 md:py-32 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-6">
          <span className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-[0.2em] mb-6 border-l-2 border-brand-blue">
            Join the Vision
          </span>
          <h1 className="font-display text-6xl md:text-8xl font-black text-brand-dark leading-[0.9] mb-8 tracking-tighter uppercase">
            Build The <br />
            <span className="text-brand-blue">Future.</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-500 max-w-3xl leading-relaxed font-medium">
            We are looking for bold thinkers, creative rebels, and strategic masterminds to join our growing team.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-24">
            {[
              { icon: <Briefcase className="w-8 h-8" />, title: "Growth Mindset", desc: "We invest in your professional development and continuous learning." },
              { icon: <Zap className="w-8 h-8" />, title: "High Impact", desc: "Your work will be seen by millions across the continent daily." },
              { icon: <Globe className="w-8 h-8" />, title: "Global Reach", desc: "Work on campaigns that span across regional and international borders." }
            ].map((benefit, i) => (
              <div key={i} className="p-10 bg-white border border-zinc-200 group">
                <div className="text-brand-blue mb-6 group-hover:scale-110 transition-transform">{benefit.icon}</div>
                <h3 className="text-lg font-black text-brand-dark mb-4 uppercase tracking-tight">{benefit.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium">{benefit.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white border border-zinc-200 overflow-hidden">
            <div className="p-8 md:p-12 border-b border-zinc-100 bg-zinc-50/50">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">Open Positions</h2>
            </div>
            <div className="divide-y divide-zinc-100">
              {openings.map((job, i) => (
                <div key={i} className="p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-zinc-50 transition-colors group">
                  <div>
                    <h3 className="text-xl font-black text-brand-dark uppercase tracking-tight mb-2">{job.title}</h3>
                    <div className="flex gap-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                      <span>{job.type}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <button className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-brand-blue group-hover:gap-5 transition-all">
                    Apply Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-black text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-8 uppercase tracking-tighter">Don't see a fit?</h2>
          <p className="text-zinc-400 mb-10 font-medium">We're always looking for exceptional talent. Send your CV and portfolio to careers@visionpointsng.com</p>
          <a href="mailto:careers@visionpointsng.com" className="px-12 py-5 bg-white text-brand-dark font-black text-xs uppercase tracking-[0.3em] hover:bg-brand-accent hover:text-white transition-all">
            General Application
          </a>
        </div>
      </section>
    </main>
  );
}
