import { ArrowRight, ArrowUpRight, ChevronRight, Check } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-hero hero-glow">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-shasti-purple/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-shasti-light-purple/10 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 animate-fade-in-left">
            <div className="inline-flex items-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 mb-6">
              <span className="text-xs font-medium text-shasti-purple mr-2">Learn. Analyse. Grow.</span>
              <span className="text-xs text-gray-300">Stock Market Education </span>
              <ChevronRight className="h-4 w-4 text-gray-400 ml-1" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Learn How the <span className="text-gradient">Stock Market Really Works</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg">
              Structured lessons on Equity, Derivatives and Options — explained in simple language, with a strong focus on risk awareness and discipline.
            </p>
            <ul className="mb-8 space-y-2">
              {['Step-by-step learning programs', 'Simple, easy-to-follow explanations', 'Risk awareness and trading discipline'].map((t) => (
                <li key={t} className="flex items-center text-gray-300">
                  <span className="mr-3 flex h-5 w-5 items-center justify-center rounded-full bg-shasti-purple/20">
                    <Check className="h-3.5 w-3.5 text-shasti-purple" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#pricing">
                <Button size="lg" className="bg-shasti-purple hover:bg-shasti-dark-purple text-white px-8 py-6">
                  Explore Learning Programs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <a href="#contact">
                <Button variant="outline" size="lg" className="border-gray-700 text-white hover:bg-white/5 py-6">
                  Get Course Details
                  <ArrowUpRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
            <div className="mt-8 flex items-center space-x-6">
              <div>
                <p className="text-2xl font-bold text-white">Equity</p>
              </div>
              <div className="h-8 w-px bg-gray-700"></div>
              <div>
                <p className="text-2xl font-bold text-white">Derivatives</p>
              </div>
              <div className="h-8 w-px bg-gray-700"></div>
              <div>
                <p className="text-2xl font-bold text-white">Options</p>
              </div>
            </div>
            {/* <p className="mt-6 text-xs text-gray-500 max-w-md">
              Educational content only. No stock tips, trading signals or guaranteed returns. Not a SEBI-registered Investment Adviser or Research Analyst.
            </p> */}
          </div>

          <div className="lg:w-1/2 mt-12 lg:mt-0 animate-fade-in-right">
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl mx-auto animate-float">
              <img
                src="/stock.webp"
                alt="Stock market charts used for educational purposes"
                className="w-full h-[280px] sm:h-[340px] lg:h-[420px] object-cover rounded-xl shadow-2xl border border-white/10"
              />
              <div className="absolute -right-6 -bottom-6 bg-shasti-purple/20 backdrop-blur-md rounded-lg p-4 border border-shasti-purple/30 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-green-500/20 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Our Philosophy</p>
                    <p className="text-lg font-bold text-green-500">Learn Continuously</p>
                  </div>
                </div>
              </div>
              <div className="absolute -left-6 -top-6 bg-shasti-purple/20 backdrop-blur-md rounded-lg p-4 border border-shasti-purple/30 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-shasti-purple/20 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-shasti-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Our Focus</p>
                    <p className="text-lg font-bold text-white">Risk Awareness</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;