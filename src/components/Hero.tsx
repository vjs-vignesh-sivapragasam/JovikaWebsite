import { MessageCircle, Mail, FileText, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full filter blur-3xl animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <div className="animate-fadeInUp">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Construct Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              Dream Home
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-4">
            Architecture | Interior Design | Construction Excellence
          </p>
          <p className="text-lg text-slate-400 mb-8 max-w-3xl mx-auto">
            Transforming visions into reality with innovative architectural planning, creative interiors,
            and flawless project execution
          </p>

          <div className="inline-block bg-amber-500 text-slate-900 px-8 py-3 rounded-lg text-2xl font-bold mb-8 animate-pulse">
            Starting at ₹1999/sqft*
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              <MessageCircle size={20} />
              WhatsApp
            </button>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              <Mail size={20} />
              Email Us
            </button>
            <button className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              <FileText size={20} />
              Free Estimate
            </button>
          </div>

          <button className="text-white hover:text-amber-400 transition-colors flex items-center gap-2 mx-auto group">
            <span>Explore Our Services</span>
            <ChevronRight className="group-hover:translate-x-2 transition-transform" size={20} />
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
