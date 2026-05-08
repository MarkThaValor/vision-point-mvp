import { FaInstagram, FaFacebook, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white pt-32 pb-16 border-t border-zinc-100">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-20 mb-32">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-8 h-8 bg-brand-navy flex items-center justify-center text-white text-[12px] font-black">V</div>
              <span className="font-display text-xl font-black tracking-tight text-brand-dark uppercase">VISION POINTS</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-10 font-medium">
              Providing innovative marketing communications solutions since 2012. Your vision is our focus.
            </p>
            <div className="flex gap-2">
              {[FaFacebook, FaXTwitter, FaInstagram, FaLinkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 border border-zinc-100 flex items-center justify-center text-brand-dark hover:bg-brand-navy hover:text-white transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          
          {[
            {
              title: "Company",
              links: [
                { name: "Who We Are", href: "/about" },
                { name: "Our Team", href: "/about#team" },
                { name: "Careers", href: "/careers" },
                { name: "News", href: "/news" }
              ]
            },
            {
              title: "Services",
              links: [
                { name: "OOH Advertising", href: "/services#ooh" },
                { name: "Digital Strategy", href: "/services#digital" },
                { name: "Brand Identity", href: "/services#strategy" },
                { name: "Market Research", href: "/services#strategy" }
              ]
            },
            {
              title: "Legal",
              links: [
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Use", href: "/terms" },
                { name: "Cookie Policy", href: "/cookies" },
                { name: "Compliance", href: "/compliance" }
              ]
            }
          ].map((col, i) => (
            <div key={i}>
              <h4 className="font-black text-brand-dark mb-10 uppercase text-[10px] tracking-[0.4em]">{col.title}</h4>
              <ul className="space-y-6 text-xs font-bold text-zinc-400 uppercase tracking-widest">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <Link href={link.href} className="hover:text-brand-blue transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="pt-12 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-zinc-300 uppercase tracking-[0.3em] font-black">
          <p>© 2026 VISION POINTS MARKETING COMMUNICATIONS LTD.</p>
          <div className="flex gap-12">
            <span>NIGERIA</span>
            <span>UNITED KINGDOM</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
