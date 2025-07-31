import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section id="home" className="relative bg-gradient-to-r from-logos-primary to-purple-900 text-white">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-logos-accent/20 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-white/10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-32 left-1/4 w-12 h-12 bg-logos-accent/30 rounded-full animate-float" style={{animationDelay: '2s'}}></div>

      <div className="relative container mx-auto px-4 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="animate-slide-up">
              <div className="inline-flex items-center bg-logos-accent/20 text-logos-accent px-6 py-3 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
                <span className="mr-2">🚀</span>
                Professional IT Services in Uganda
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                SHIFT YOUR BUSINESS 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-logos-accent to-green-300 block"> ONLINE</span>
              </h1>
              <p className="text-xl text-purple-100 leading-relaxed mb-8 max-w-lg">
                Get a secure internet address and reach more clients with our comprehensive digital solutions. From stunning websites to reliable hosting - we've got you covered.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up animate-stagger-1">
              <Button className="bg-gradient-to-r from-logos-accent to-green-600 hover:from-green-600 hover:to-logos-accent text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl">
                Get Started Free
              </Button>
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-logos-primary px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl backdrop-blur-sm">
                View Portfolio
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 animate-slide-up animate-stagger-2">
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-logos-accent">500+</div>
                <div className="text-sm text-purple-200">Websites Built</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-logos-accent">99.9%</div>
                <div className="text-sm text-purple-200">Uptime Guarantee</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-logos-accent">24/7</div>
                <div className="text-sm text-purple-200">Support Available</div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Visual Element */}
          <div className="relative animate-slide-in-right">
            <div className="relative">
              <div className="w-full max-w-lg mx-auto">
                {/* Modern Device Mockup */}
                <div className="relative bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                  <div className="bg-gray-900 rounded-2xl overflow-hidden">
                    {/* Browser Bar */}
                    <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-700 rounded px-3 py-1 ml-4">
                        <span className="text-gray-300 text-xs">logoswebsiteservices.com</span>
                      </div>
                    </div>
                    
                    {/* Website Content */}
                    <div className="bg-white p-6 space-y-4">
                      <div className="h-8 bg-logos-primary rounded"></div>
                      <div className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="h-12 bg-gradient-to-r from-logos-primary to-purple-600 rounded opacity-80"></div>
                        <div className="h-12 bg-gradient-to-r from-logos-accent to-green-500 rounded opacity-80"></div>
                        <div className="h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded opacity-80"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Icons */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-logos-accent to-green-500 rounded-full flex items-center justify-center animate-bounce-gentle shadow-lg">
                    <span className="text-white text-xl">💻</span>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-gradient-to-r from-purple-500 to-logos-primary rounded-full flex items-center justify-center animate-pulse-gentle shadow-lg">
                    <span className="text-white text-lg">🚀</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
          <path fill="#ffffff" d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
}
