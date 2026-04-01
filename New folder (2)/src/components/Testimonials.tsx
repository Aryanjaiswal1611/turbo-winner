export const Testimonials = () => {
  const testimonials = [
    {
      quote: "A complete rebuild in five days. I thought it was impossible until we saw the first draft on day two. The level of detail AI can achieve is breathtaking.",
      name: "Sarah Chen",
      role: "CEO Luminary"
    },
    {
      quote: "Conversions up 4x since we launched the new experience. The real-time optimization feature is like having a full-time design team working for you 24/7.",
      name: "Marcus Webb",
      role: "Head of Growth Arcline"
    },
    {
      quote: "They didn't just design our site; they designed our future. The aesthetic is so far beyond anything else in our industry. It's premium, fast, and intuitive.",
      name: "Elena Voss",
      role: "Brand Director Helix"
    }
  ];

  return (
    <section className="py-32 px-6 md:px-16 lg:px-24 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="badge-pill mb-8">What They Say</div>
        <h2 className="section-heading mb-20 text-5xl md:text-6xl text-center">Don't take our word for it.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {testimonials.map((testi, i) => (
            <div key={i} className="liquid-glass rounded-[32px] p-10 border border-white/5 flex flex-col justify-between hover:border-white/20 transition-all group min-h-[350px]">
              <p className="font-body font-light text-white/70 text-lg italic mb-12 leading-relaxed group-hover:text-white/90 transition-colors">
                "{testi.quote}"
              </p>
              <div>
                <h4 className="font-body font-medium text-white text-sm mb-1">{testi.name}</h4>
                <p className="font-body font-light text-white/40 text-[10px] tracking-wider uppercase">{testi.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
