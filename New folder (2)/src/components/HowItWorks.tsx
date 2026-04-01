import { ArrowUpRight } from "lucide-react";
import { VideoBackground } from "./VideoBackground";

export const HowItWorks = () => {
  return (
    <section className="relative min-h-[700px] py-32 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center bg-transparent overflow-hidden">
      <div className="absolute inset-0 z-0 bg-black">
        <VideoBackground
          src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
          className="w-full h-full object-cover opacity-60"
        />
        {/* Gradients to fade video into black background */}
        <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl">
        <div className="badge-pill mb-8">How It Works</div>
        <h2 className="section-heading mb-6 text-5xl md:text-6xl lg:text-7xl">
          You dream it. <br className="hidden md:block" /> We ship it.
        </h2>
        <p className="font-body font-light text-white/60 text-lg md:text-xl max-w-2xl mb-12">
          Share your vision. Our AI handles the rest—wireframes, design, code, launch. All in days, not quarters.
        </p>
        <button className="liquid-glass-strong rounded-full px-8 py-4 flex items-center gap-2 hover:scale-[1.02] transition-transform text-white border border-white/10">
          Get Started
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
