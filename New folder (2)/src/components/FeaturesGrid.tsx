import { Zap, Palette, BarChart3, Shield } from "lucide-react";

export const FeaturesGrid = () => {
  const cards = [
    {
      icon: Zap,
      title: "Days, Not Months",
      description: "Concept to launch at a pace that redefines fast."
    },
    {
      icon: Palette,
      title: "Obsessively Crafted",
      description: "Every detail considered. Every element refined."
    },
    {
      icon: BarChart3,
      title: "Built to Convert",
      description: "Layouts informed by data. Decisions backed by performance."
    },
    {
      icon: Shield,
      title: "Secure by Default",
      description: "Enterprise-grade protection comes standard."
    }
  ];

  return (
    <section className="py-32 px-6 md:px-16 lg:px-24 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="badge-pill mb-8">Why Us</div>
        <h2 className="section-heading mb-20 text-5xl md:text-6xl text-center">The difference is everything.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {cards.map((card, i) => (
            <div key={i} className="liquid-glass rounded-3xl p-8 flex flex-col items-start border border-white/5 hover:border-white/20 transition-all group min-h-[250px]">
              <div className="liquid-glass-strong rounded-full w-12 h-12 flex items-center justify-center mb-12 border border-white/10 group-hover:scale-110 transition-transform">
                <card.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-heading italic text-white mb-4 transition-colors group-hover:text-white/100">{card.title}</h3>
              <p className="font-body font-light text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
