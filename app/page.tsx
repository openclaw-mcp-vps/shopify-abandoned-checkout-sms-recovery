export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Shopify SMS Recovery
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Recover abandoned checkouts<br />
          <span className="text-[#58a6ff]">automatically via SMS</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your Shopify store, and we'll send personalized SMS messages with unique discount codes to customers who leave without buying — recovering up to 15% of lost revenue on autopilot.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors"
        >
          Start recovering revenue — $19/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">No contracts. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          {[['15%', 'avg checkout recovery'], ['2 min', 'setup time'], ['$0 extra', 'per SMS sent']].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] rounded-xl p-5 border border-[#30363d]">
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-sm text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <h2 className="text-xl font-semibold text-white text-center mb-8">How it works</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            ['1', 'Connect Shopify', 'Install the webhook in one click. No code required.'],
            ['2', 'Auto-detect abandonment', 'We monitor checkouts and trigger SMS after 1 hour of inactivity.'],
            ['3', 'Recover the sale', 'Customers receive a personalized SMS with a unique discount code.']
          ].map(([num, title, desc]) => (
            <div key={num} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="w-8 h-8 rounded-full bg-[#58a6ff]/10 text-[#58a6ff] font-bold text-sm flex items-center justify-center mb-3">{num}</div>
              <div className="font-semibold text-white mb-1">{title}</div>
              <div className="text-sm text-[#8b949e]">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <h2 className="text-xl font-semibold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center">
          <div className="text-4xl font-bold text-white mb-1">$19<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-sm text-[#8b949e] mb-6">Everything included</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            {[
              'Unlimited SMS recovery messages',
              'Auto-generated discount codes',
              'Shopify webhook integration',
              'Real-time recovery dashboard',
              'Twilio-powered delivery'
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-xl font-semibold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            ['Do I need a Twilio account?', 'No. SMS delivery is included in your $19/mo subscription. We handle Twilio on your behalf.'],
            ['Which Shopify plans are supported?', 'All Shopify plans that support webhooks — Basic and above. Works with Shopify Plus too.'],
            ['Can I customize the SMS message?', 'Yes. You can edit the message template and discount percentage from your dashboard after signing up.']
          ].map(([q, a]) => (
            <div key={q as string} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} SMS Recovery. All rights reserved.
      </footer>
    </main>
  )
}
