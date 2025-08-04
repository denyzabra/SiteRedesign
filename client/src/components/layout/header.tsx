import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, Lock } from "lucide-react";
import logoImage from "@assets/logoslogo_1753970262125.jpg";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleExternalRedirect = (type: 'login' | 'register') => {
    if (type === 'login') {
      window.open('https://client.logoswebsiteservices.com/index.php?rp=/login', '_blank');
    } else {
      window.open('https://client.logoswebsiteservices.com/cart.php?a=add&domain=register', '_blank');
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-logos-primary text-white py-2 hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex space-x-6">
              <a href="tel:+256414691240" className="hover:text-logos-accent transition-colors duration-200 flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                +256 414 691 240
              </a>
              <a href="tel:+256393256581" className="hover:text-logos-accent transition-colors duration-200 flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                +256 393 256 581
              </a>
              <a href="mailto:enquiries@logos.co.ug" className="hover:text-logos-accent transition-colors duration-200 flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                enquiries@logos.co.ug
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-3">
                <a href="https://www.instagram.com/logosafrica/" target="_blank" rel="noopener noreferrer" className="hover:text-logos-accent transition-colors duration-200">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://www.facebook.com/logoskla/" target="_blank" rel="noopener noreferrer" className="hover:text-logos-accent transition-colors duration-200">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="https://twitter.com/logoskla" target="_blank" rel="noopener noreferrer" className="hover:text-logos-accent transition-colors duration-200">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="https://www.youtube.com/channel/UC3s600T7yxTb8zy0Ft-fD7Q" target="_blank" rel="noopener noreferrer" className="hover:text-logos-accent transition-colors duration-200">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
              <div className="border-l border-purple-300 pl-4 flex items-center space-x-2">
                <Lock className="w-4 h-4" />
                <button 
                  onClick={() => handleExternalRedirect('login')}
                  className="hover:text-logos-accent transition-colors duration-200"
                >
                  Login
                </button>
                <span>/</span>
                <button 
                  onClick={() => handleExternalRedirect('register')}
                  className="hover:text-logos-accent transition-colors duration-200"
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src={logoImage} 
                alt="LOGOS Managed IT Services - Professional website services in Uganda" 
                className="h-12 transition-transform duration-300 hover:scale-105"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  // Fallback to text logo if image fails
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'block';
                }}
              />
              <div className="hidden items-center">
                <div className="text-xl font-bold text-logos-primary">LOGOS</div>
                <div className="text-sm text-logos-accent ml-2">Managed IT Services</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2">
              <a href="/" className="px-6 py-3 text-gray-700 hover:text-logos-primary hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 rounded-xl transition-all duration-300 font-semibold relative group">
                Home
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-logos-primary to-logos-accent group-hover:w-4 transition-all duration-300 rounded-full"></span>
              </a>
              <a href="/website-design" className="px-6 py-3 text-gray-700 hover:text-logos-primary hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 rounded-xl transition-all duration-300 font-semibold relative group">
                Website Design
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-logos-primary to-logos-accent group-hover:w-4 transition-all duration-300 rounded-full"></span>
              </a>
              <a href="/managed-hosting" className="px-6 py-3 text-gray-700 hover:text-logos-primary hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 rounded-xl transition-all duration-300 font-semibold relative group">
                Web Hosting
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-logos-primary to-logos-accent group-hover:w-4 transition-all duration-300 rounded-full"></span>
              </a>
              <a href="/get-emails" className="px-6 py-3 text-gray-700 hover:text-logos-primary hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 rounded-xl transition-all duration-300 font-semibold relative group">
                Business Email
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-logos-primary to-logos-accent group-hover:w-4 transition-all duration-300 rounded-full"></span>
              </a>
              <a href="/get-logo" className="px-6 py-3 text-gray-700 hover:text-logos-primary hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 rounded-xl transition-all duration-300 font-semibold relative group">
                Logo Design
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-logos-primary to-logos-accent group-hover:w-4 transition-all duration-300 rounded-full"></span>
              </a>
              <a href="/digital-marketing" className="px-6 py-3 text-gray-700 hover:text-logos-primary hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 rounded-xl transition-all duration-300 font-semibold relative group">
                Digital Marketing
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-logos-primary to-logos-accent group-hover:w-4 transition-all duration-300 rounded-full"></span>
              </a>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <a href="https://client.logoswebsiteservices.com/cart.php?a=add&domain=register" target="_blank">
                <Button className="bg-gradient-to-r from-logos-primary to-purple-700 hover:from-purple-700 hover:to-logos-primary text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Get Started Free
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <a href="/" className="block text-gray-700 hover:text-logos-primary transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
              <a href="https://client.logoswebsiteservices.com/cart.php?a=add&domain=register" target="_blank" className="block text-gray-700 hover:text-logos-primary transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>Register Online</a>
              <a href="/website-design" className="block text-gray-700 hover:text-logos-primary transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>Get A Website</a>
              <a href="/managed-hosting" className="block text-gray-700 hover:text-logos-primary transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>Managed Hosting</a>
              <a href="/get-emails" className="block text-gray-700 hover:text-logos-primary transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>Get Emails</a>
              <a href="/get-logo" className="block text-gray-700 hover:text-logos-primary transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>Get A Logo</a>
              <a href="/digital-marketing" className="block text-gray-700 hover:text-logos-primary transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>Digital Marketing</a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
