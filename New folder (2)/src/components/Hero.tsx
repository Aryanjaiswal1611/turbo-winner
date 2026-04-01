import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { BlurText } from "./BlurText";
import { VideoBackground } from "./VideoBackground";

export const Hero = () => {
  return (
    <section className="relative h-[1000px] w-full overflow-hidden bg-black flex flex-col items-center justify-start pt-[150px]">
      <VideoBackground
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
        poster="/images/hero_bg.jpeg"
        className="absolute top-[20%] w-full h-auto object-contain z-0"
      />
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-black/5 z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-t from-black to-transparent z-[1]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl">
        <div className="badge-pill flex items-center gap-2">
          <span className="bg-white text-black px-1.5 py-0.5 rounded-full text-[10px] uppercase font-bold">New</span>
          <span>Introducing AI-powered web design.</span>
        </div>
        
        <BlurText 
          text="The Website Your Brand Deserves" 
          className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] tracking-[-4px] mb-8"
        />
        
        <motion.p
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-body font-light text-white/60 text-lg md:text-xl max-w-2xl mb-10"
        >
          Stunning design. Blazing performance. Built by AI, refined by experts. This is web design, wildly reimagined.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button className="liquid-glass-strong rounded-full px-8 py-4 flex items-center gap-2 hover:scale-[1.02] transition-transform text-white">
            Get Started
            <ArrowUpRight className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 text-white/80 hover:text-white transition-colors px-6 py-4">
            <Play className="w-5 h-5 fill-white/80" />
            Watch the Film
          </button>
        </motion.div>
      </div>

      <div className="mt-auto pb-12 pt-16 relative z-10 w-full flex justify-center">
        {/* We can put a small indicator or partners logo here as requested */}
      </div>
    </section>
  );
};
