import { ArrowUpRight } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12">
      <div className="flex-1 flex justify-start">
        <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20">
          <img src="/logo.png" alt="Studio Logo" className="w-full h-full object-cover" />
        </div>
      </div>
      
      <div className="liquid-glass rounded-full px-2 py-1.5 flex items-center gap-1 md:gap-4">
        <div className="hidden md:flex items-center gap-6 text-xs lg:text-sm font-medium text-white/90 px-4">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#process" className="hover:text-white transition-colors">Process</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>
        
        <button className="bg-white text-black rounded-full px-4 md:px-6 py-2.5 text-xs md:text-sm font-medium flex items-center gap-2 hover:bg-white/90 transition-all active:scale-95">
          Get Started
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 hidden md:block" />
    </nav>
  );
};
