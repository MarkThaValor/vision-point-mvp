export default function TermsPage() {
  return (
    <main className="pt-32">
      <section className="py-20 md:py-32 border-b border-zinc-100">
        <div className="container-custom">
          <h1 className="font-display text-6xl md:text-8xl font-black text-brand-dark leading-[0.9] mb-8 tracking-tighter uppercase">
            Terms of <br />
            <span className="text-brand-blue">Use.</span>
          </h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">Last Updated: May 2026</p>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-zinc prose-invert max-w-none space-y-12">
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">1. Acceptance of Terms</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                By accessing and using this website, you agree to be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">2. Intellectual Property</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                The content, logos, and visual assets on this website are the intellectual property of Vision Points Marketing Communications Ltd. Any unauthorized use or reproduction is strictly prohibited.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">3. Disclaimer</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                The materials on this website are provided on an 'as is' basis. Vision Points makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">4. Limitations</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                In no event shall Vision Points or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit) arising out of the use or inability to use the materials on this website.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
