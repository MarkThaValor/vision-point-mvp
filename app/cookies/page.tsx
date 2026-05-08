export default function CookiesPage() {
  return (
    <main className="pt-32">
      <section className="py-20 md:py-32 border-b border-zinc-100">
        <div className="container-custom">
          <h1 className="font-display text-6xl md:text-8xl font-black text-brand-dark leading-[0.9] mb-8 tracking-tighter uppercase">
            Cookie <br />
            <span className="text-brand-blue">Policy.</span>
          </h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">Last Updated: May 2026</p>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-zinc prose-invert max-w-none space-y-12">
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">How We Use Cookies</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                We use cookies to understand how you interact with our website and to improve your browsing experience. This includes essential cookies for website functionality and analytical cookies to track usage patterns.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">Managing Cookies</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                You can choose to disable cookies through your browser settings. However, please note that some parts of our website may not function properly if cookies are disabled.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
