import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";

export default function NewsPage() {
  const articles = [
    {
      title: "Vision Points Expands Premium OOH Network in Abuja",
      date: "May 15, 2026",
      category: "Company News",
      excerpt: "We are excited to announce the launch of 15 new high-impact digital billboards in strategic locations across the capital.",
      image: "/vision_points_billboard_1778252127705.png"
    },
    {
      title: "The Future of Digital PR in the African Market",
      date: "May 10, 2026",
      category: "Industry Insights",
      excerpt: "Exploring how data-driven storytelling is reshaping brand reputations for regional fintech leaders.",
      image: "/vision_points_digital_marketing_1778252230265.png"
    },
    {
      title: "Vision Points Wins 'OOH Agency of the Year' Award",
      date: "April 28, 2026",
      category: "Awards",
      excerpt: "Recognized for our innovative use of technology and strategic media planning at the Regional Advertising Awards.",
      image: "/billboard.png"
    }
  ];

  return (
    <main className="pt-32">
      <section className="py-20 md:py-32 border-b border-zinc-100">
        <div className="container-custom">
          <span className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-[0.2em] mb-6 border-l-2 border-brand-blue">
            Latest Updates
          </span>
          <h1 className="font-display text-6xl md:text-8xl font-black text-brand-dark leading-[0.9] mb-8 tracking-tighter uppercase">
            News & <br />
            <span className="text-brand-blue">Insights.</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-500 max-w-3xl leading-relaxed font-medium">
            Stay informed with the latest developments from Vision Points and expert perspectives on the marketing landscape.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-zinc-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-12">
            {articles.map((article, i) => (
              <div key={i} className="bg-white border border-zinc-200 group hover:border-brand-blue transition-all duration-500">
                <div className="aspect-video relative overflow-hidden">
                  <Image src={article.image} alt={article.title} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105" />
                  <div className="absolute top-6 left-6 px-3 py-1 bg-brand-navy text-white text-[8px] font-bold uppercase tracking-widest">
                    {article.category}
                  </div>
                </div>
                <div className="p-10">
                  <div className="flex items-center gap-2 text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </div>
                  <h3 className="text-xl font-black text-brand-dark uppercase tracking-tight mb-6 leading-tight group-hover:text-brand-blue transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed font-medium mb-8">
                    {article.excerpt}
                  </p>
                  <button className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-brand-blue group-hover:gap-5 transition-all">
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
