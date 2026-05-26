import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ThankYou = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#e5e5e5] text-black font-mono overflow-hidden selection:bg-[#00ff00] selection:text-black cursor-crosshair flex items-center justify-center p-6 relative">
      
      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.04]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      
      {/* Custom Cursor */}
      <div 
        className="fixed w-10 h-10 border-4 border-[#ff00ff] bg-transparent rounded-full pointer-events-none z-[110] transition-transform duration-75 ease-out hidden md:block mix-blend-difference"
        style={{ transform: `translate(${mousePos.x - 20}px, ${mousePos.y - 20}px)` }}
      ></div>

      <div className="max-w-3xl w-full bg-white border-8 border-black p-8 sm:p-16 shadow-[16px_16px_0px_0px_#ff00ff] text-center transform -rotate-1 hover:rotate-0 transition-transform group hover:shadow-[24px_24px_0px_0px_#00ff00]">
        
        <h1 className="text-6xl sm:text-8xl font-black uppercase mb-6 tracking-tighter bg-black text-[#00ff00] inline-block px-6 py-2 border-4 border-black group-hover:scale-105 transition-transform duration-300 shadow-[8px_8px_0px_0px_#ff00ff]">
          Thank You!
        </h1>
        
        <p className="text-2xl sm:text-3xl font-bold uppercase mb-12 border-b-4 border-black pb-8 border-dashed">
          Your message has been successfully received. I will get back to you shortly.
        </p>

        <Link to="/" className="inline-block border-8 border-black bg-black text-white px-10 py-5 font-black text-3xl uppercase hover:bg-[#ff00ff] hover:text-black shadow-[8px_8px_0px_0px_#000000] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[16px_16px_0px_0px_#00ff00] transition-all">
          Return Home
        </Link>

      </div>
    </div>
  );
};

export default ThankYou;
