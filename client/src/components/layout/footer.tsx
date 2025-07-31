export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-6">
              <img 
                src="/attached_assets/logoslogo_1753970262125.jpg" 
                alt="LOGOS Managed IT Services - Professional website services in Uganda" 
                className="h-12 brightness-0 invert transition-transform duration-300 hover:scale-105"
              />
            </div>
            <p className="text-gray-300 mb-6">
              Professional IT service provider based in Kampala, Uganda. We specialize in quality website design, reliable web hosting, and comprehensive digital solutions.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/logoskla/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-logos-primary rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors duration-200">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="https://twitter.com/logoskla" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-logos-primary rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors duration-200">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://www.instagram.com/logosafrica/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-logos-primary rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors duration-200">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.youtube.com/channel/UC3s600T7yxTb8zy0Ft-fD7Q" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-logos-primary rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors duration-200">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#website" className="hover:text-logos-accent transition-colors duration-200">Website Design</a></li>
              <li><a href="#hosting" className="hover:text-logos-accent transition-colors duration-200">Managed Hosting</a></li>
              <li><a href="#emails" className="hover:text-logos-accent transition-colors duration-200">Business Emails</a></li>
              <li><a href="#logo" className="hover:text-logos-accent transition-colors duration-200">Logo Design</a></li>
              <li><a href="#marketing" className="hover:text-logos-accent transition-colors duration-200">Digital Marketing</a></li>
              <li><a href="#" className="hover:text-logos-accent transition-colors duration-200">Domain Registration</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#home" className="hover:text-logos-accent transition-colors duration-200">Home</a></li>
              <li><a href="#" className="hover:text-logos-accent transition-colors duration-200">About Us</a></li>
              <li><a href="#" className="hover:text-logos-accent transition-colors duration-200">Our Work</a></li>
              <li><a href="#" className="hover:text-logos-accent transition-colors duration-200">Pricing</a></li>
              <li><a href="#" className="hover:text-logos-accent transition-colors duration-200">Support</a></li>
              <li><a href="#" className="hover:text-logos-accent transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Contact Info</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center">
                <i className="fas fa-phone mr-3 text-logos-accent"></i>
                <a href="tel:+256414691240" className="hover:text-logos-accent transition-colors duration-200">+256 414 691 240</a>
              </li>
              <li className="flex items-center">
                <i className="fas fa-mobile-alt mr-3 text-logos-accent"></i>
                <a href="tel:+256393256581" className="hover:text-logos-accent transition-colors duration-200">+256 393 256 581</a>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-3 text-logos-accent"></i>
                <a href="mailto:enquiries@logos.co.ug" className="hover:text-logos-accent transition-colors duration-200">enquiries@logos.co.ug</a>
              </li>
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt mr-3 text-logos-accent mt-1"></i>
                <span>Kampala, Uganda<br />East Africa</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-300">
          <p>&copy; 2024 LogosAfrica Web Services. All rights reserved. | Powered by professional web solutions in Uganda</p>
        </div>
      </div>
      
      {/* Font Awesome CDN */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
    </footer>
  );
}
