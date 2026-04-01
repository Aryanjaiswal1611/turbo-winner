import { ArrowUpRight } from "lucide-react";
import { VideoBackground } from "./VideoBackground";

export const Footer = () => {
  return (
    <footer className="relative min-h-[800px] flex flex-col items-center justify-center bg-black overflow-hidden px-6 md:px-12">
      <VideoBackground
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
      />
      
      {/* Gradients to fade video into black background */}
      <div className="absolute top-0 left-0 right-0 h-[300px] bg-gradient-to-b from-black to-transparent z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-t from-black to-transparent z-[1]" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl py-32">
        <h2 className="section-heading mb-8 text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight leading-[0.8]">
          Your next website <br className="hidden md:block" /> starts here.
        </h2>
        <p className="font-body font-light text-white/60 text-lg md:text-xl lg:text-2xl mb-12 max-w-2xl">
          Book a free strategy call. See what AI-powered design can do for your brand.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="liquid-glass-strong rounded-full px-10 py-5 flex items-center gap-2 hover:scale-[1.02] transition-transform text-white border border-white/20 text-base font-medium min-w-[200px] justify-center">
            Book a Call
            <ArrowUpRight className="w-5 h-5" />
          </button>
          <button className="bg-white text-black rounded-full px-10 py-5 text-base font-medium hover:bg-white/90 transition-all active:scale-95 min-w-[200px] justify-center">
            View Pricing
          </button>
        </div>
      </div>

      <div className="relative z-10 mt-auto w-full max-w-7xl pb-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-white/30 text-[10px] uppercase tracking-widest font-body font-light">
          © 2026 Studio. All rights reserved.
        </p>
        <div className="flex items-center gap-10 text-white/30 text-[10px] uppercase tracking-widest font-body font-light">
          <a href="#" className="hover:text-white/80 transition-colors">Privacy</a>
          <a href="#" className="hover:text-white/80 transition-colors">Terms</a>
          <a href="#" className="hover:text-white/80 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};
