export const FeaturesChess = () => {
  return (
    <section className="py-32 px-6 md:px-16 lg:px-24 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="badge-pill mb-6">Capabilities</div>
          <h2 className="section-heading mb-4 text-5xl md:text-6xl">Pro features. Zero complexity.</h2>
        </div>
        
        {/* Row 1 */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mb-32">
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <h3 className="section-heading text-3xl md:text-4xl mb-6">Designed to convert. <br/> Built to perform.</h3>
            <p className="font-body font-light text-white/60 text-lg mb-10 max-w-xl">
              Every pixel is intentional. Our AI studies what works across thousands of top sites—then builds yours to outperform them all.
            </p>
            <button className="liquid-glass-strong rounded-full px-8 py-4 flex items-center gap-2 hover:scale-[1.02] transition-transform text-white border border-white/10 mx-auto lg:mx-0">
              Learn more
            </button>
          </div>
          <div className="flex-1 w-full aspect-video rounded-3xl overflow-hidden liquid-glass border border-white/10 group order-1 lg:order-2">
             <img src="/feature1.png" alt="Capability 1" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" />
          </div>
        </div>
        
        {/* Row 2 */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 w-full aspect-video rounded-3xl overflow-hidden liquid-glass border border-white/10 group">
             <img src="/feature2.png" alt="Capability 2" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <h3 className="section-heading text-3xl md:text-4xl mb-6">It gets smarter. <br/> Automatically.</h3>
            <p className="font-body font-light text-white/60 text-lg mb-10 max-w-xl">
              Your site evolves on its own. AI monitors every click, scroll, and conversion—then optimizes in real time. No manual updates. Ever.
            </p>
            <button className="liquid-glass-strong rounded-full px-8 py-4 flex items-center gap-2 hover:scale-[1.02] transition-transform text-white border border-white/10 mx-auto lg:mx-0">
              See how it works
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
