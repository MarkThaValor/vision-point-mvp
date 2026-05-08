export default function PrivacyPage() {
  return (
    <main className="pt-32">
      <section className="py-20 md:py-32 border-b border-zinc-100">
        <div className="container-custom">
          <h1 className="font-display text-6xl md:text-8xl font-black text-brand-dark leading-[0.9] mb-8 tracking-tighter uppercase">
            Privacy <br />
            <span className="text-brand-blue">Policy.</span>
          </h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">Last Updated: May 2026</p>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-zinc prose-invert max-w-none space-y-12">
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">1. Introduction</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                Vision Points Marketing Communications Ltd ("we", "us", "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">2. Information Collection</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                We may collect personal information such as your name, email address, and phone number when you fill out our contact forms or inquire about our services. We also collect non-personal data through cookies to improve our website experience.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">3. Use of Information</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                Your information is used to respond to inquiries, provide requested services, and keep you updated on company news. We do not sell or share your personal data with third parties for marketing purposes.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-brand-dark uppercase tracking-tight">4. Data Security</h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                We implement robust security measures to protect your data. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
