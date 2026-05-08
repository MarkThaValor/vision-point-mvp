export default function CompliancePage() {
  return (
    <main className="pt-32">
      <section className="py-20 md:py-32 border-b border-zinc-100">
        <div className="container-custom">
          <h1 className="font-display text-6xl md:text-8xl font-black text-brand-dark leading-[0.9] mb-8 tracking-tighter uppercase">
            Regulatory <br />
            <span className="text-brand-blue">Compliance.</span>
          </h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">Last Updated: May 2026</p>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-zinc prose-invert max-w-none space-y-12">
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">Industry Standards</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                Vision Points operates in full compliance with the Advertising Regulatory Council of Nigeria (ARCON) and international advertising standards in the United Kingdom.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">Ethical Advertising</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                We are committed to ethical advertising practices, ensuring all our campaigns are legal, decent, honest, and truthful.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
