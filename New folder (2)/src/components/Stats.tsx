import { VideoBackground } from "./VideoBackground";

export const Stats = () => {
  const stats = [
    { value: "200+", label: "Sites launched" },
    { value: "98%", label: "Client satisfaction" },
    { value: "3.2x", label: "More conversions" },
    { value: "5 days", label: "Average delivery" }
  ];

  return (
    <section className="relative py-32 px-6 md:px-16 lg:px-24 bg-black overflow-hidden flex items-center justify-center min-h-[600px]">
      <VideoBackground
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        desaturated
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
      />
      
      {/* Gradients to fade video into black background */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-black to-transparent z-[1]" />

      <div className="relative z-10 w-full max-w-6xl">
        <div className="liquid-glass rounded-[40px] p-12 md:p-20 border border-white/5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 md:gap-x-12 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center group">
                <span className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white mb-4 transition-transform duration-500 group-hover:scale-110">
                  {stat.value}
                </span>
                <span className="font-body font-light text-white/40 text-xs md:text-sm tracking-[0.2em] uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
