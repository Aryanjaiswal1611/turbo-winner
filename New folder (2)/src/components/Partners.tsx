export const Partners = () => {
  const partners = ["Stripe", "Vercel", "Linear", "Notion", "Figma"];
  
  return (
    <section className="py-24 px-6 md:px-12 flex flex-col items-center justify-center bg-black">
      <div className="badge-pill mb-12">Trusted by the teams behind</div>
      
      <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 opacity-50 hover:opacity-100 transition-opacity duration-700 max-w-6xl w-full">
        {partners.map((name, i) => (
          <span 
            key={i} 
            className="text-2xl md:text-3xl lg:text-4xl font-heading italic text-white tracking-tighter"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
};
