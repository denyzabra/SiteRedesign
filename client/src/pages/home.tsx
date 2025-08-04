import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Globe, Lock, Zap, Shield, Users, Clock, Star, TrendingUp, Award, Server, Monitor, Mail, Palette, Search, ShoppingCart } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-logos-primary via-purple-800 to-purple-900 text-white py-20 lg:py-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-logos-accent animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-white animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-32 left-1/4 w-20 h-20 rounded-full bg-logos-accent animate-float" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-in-left">
              <div className="inline-flex items-center bg-logos-accent/20 text-logos-accent px-6 py-3 rounded-full text-sm font-semibold backdrop-blur-sm">
                <CheckCircle className="w-4 h-4 mr-2" />
                Professional IT Services In Uganda
              </div>
              <h1 className="text-4xl lg:text-7xl font-bold leading-tight">
                SHIFT YOUR BUSINESS
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-logos-accent to-green-400">
                  ONLINE
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-purple-100 leading-relaxed max-w-2xl">
                Get a secure internet address and reach more clients with our comprehensive digital solutions. From stunning websites to reliable hosting - we've got you covered.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://client.logoswebsiteservices.com/cart.php?a=add&domain=register" target="_blank">
                  <Button className="bg-gradient-to-r from-logos-accent to-green-500 hover:from-green-500 hover:to-logos-accent text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl w-full sm:w-auto" data-testid="button-get-started-free">
                    Get Started Free
                  </Button>
                </a>
                <a href="https://logoswebsiteservices.com/website-design.html" target="_blank">
                  <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-logos-primary px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl w-full sm:w-auto" data-testid="button-view-portfolio">
                    View Our Work
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="animate-slide-in-right">
              <div className="relative group">
                {/* Website mockup */}
                <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transform rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  {/* Browser chrome */}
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
                  
                  {/* Website content */}
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-white">
                    <div className="h-6 bg-gradient-to-r from-logos-primary to-purple-600 rounded mb-4"></div>
                    <div className="space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    </div>
                    <div className="mt-4 h-20 bg-gradient-to-r from-logos-accent to-green-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-semibold">Your Website</span>
                    </div>
                  </div>
                </div>
                
                {/* Floating icons */}
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-r from-logos-accent to-green-500 rounded-full flex items-center justify-center animate-bounce-gentle shadow-lg">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-float shadow-lg">
                  <Lock className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="animate-scale-in" style={{animationDelay: '0.5s'}}>
              <div className="text-4xl lg:text-5xl font-bold text-logos-accent mb-2">500+</div>
              <div className="text-purple-200 text-lg">Clients Served</div>
            </div>
            <div className="animate-scale-in" style={{animationDelay: '0.7s'}}>
              <div className="text-4xl lg:text-5xl font-bold text-logos-accent mb-2">99.9%</div>
              <div className="text-purple-200 text-lg">Uptime Guarantee</div>
            </div>
            <div className="animate-scale-in" style={{animationDelay: '0.9s'}}>
              <div className="text-4xl lg:text-5xl font-bold text-logos-accent mb-2">24/7</div>
              <div className="text-purple-200 text-lg">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Domain Registration Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
              Register Your Business Now!
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-slide-in-left">
              <h3 className="text-3xl lg:text-4xl font-bold text-logos-primary">
                Spread the Word. Get an online address and reach more clients faster.
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Start your online journey with a memorable and secure internet address - .com, .org, .co.ug, .ug, and so much more at the best rates ever. Pick the right name to enable people find you easily and quickly over the internet.
              </p>
              <a href="https://client.logosafrica.com/" target="_blank">
                <Button className="bg-gradient-to-r from-logos-primary to-purple-800 hover:from-purple-800 hover:to-logos-primary text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl" data-testid="button-buy-domain">
                  Buy Domain
                </Button>
              </a>
            </div>

            <div className="animate-slide-in-right">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                  <h4 className="text-2xl font-bold text-logos-primary mb-4">Domain Pricing</h4>
                  <p className="text-logos-accent font-semibold">10% Discount on all available Domains</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">.com</span>
                      </div>
                      <span className="font-semibold text-gray-700">Perfect for businesses</span>
                    </div>
                    <div className="text-2xl font-bold text-logos-primary">$13</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">.org</span>
                      </div>
                      <span className="font-semibold text-gray-700">Great for organizations</span>
                    </div>
                    <div className="text-2xl font-bold text-logos-primary">$15</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xs">.co.ug</span>
                      </div>
                      <span className="font-semibold text-gray-700">Uganda businesses</span>
                    </div>
                    <div className="text-2xl font-bold text-logos-primary">$30</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
              Transform Your Business
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Complete digital solutions to establish and grow your business online with world-class reliability and support
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Monitor,
                title: "Professional Website Design",
                description: "Get a modern, professional and secure website unique to your business needs. We design responsive websites that work perfectly on all devices.",
                href: "/website-design",
                gradient: "from-blue-500 to-purple-600"
              },
              {
                icon: Server,
                title: "Managed Cloud Hosting",
                description: "Power your business with zero hassle. Get unmatched performance, fastest speed, highest uptime, and 24/7 technical support.",
                href: "/managed-hosting",
                gradient: "from-green-500 to-emerald-600"
              },
              {
                icon: Mail,
                title: "Business Email Solutions",
                description: "Switch to a company-based email and boost your credibility. Get world-class security with industry-leading spam and virus filters.",
                href: "/get-emails",
                gradient: "from-purple-500 to-indigo-600"
              },
              {
                icon: Palette,
                title: "Professional Logo Design",
                description: "Create a memorable brand identity with our custom logo design services that capture the essence of your business.",
                href: "/get-logo",
                gradient: "from-orange-500 to-red-600"
              },
              {
                icon: Search,
                title: "Digital Marketing",
                description: "Grow your online presence with our comprehensive digital marketing strategies designed to increase visibility and drive growth.",
                href: "/digital-marketing",
                gradient: "from-teal-500 to-cyan-600"
              },
              {
                icon: Globe,
                title: "Domain Registration",
                description: "Secure your online identity with professional domain registration services at competitive rates with reliable support.",
                href: "https://client.logosafrica.com/",
                gradient: "from-pink-500 to-rose-600",
                external: true
              }
            ].map((service, index) => (
              <Card key={index} className="group hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                <CardContent className="p-8 text-center h-full flex flex-col">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-logos-primary mb-4 group-hover:text-purple-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed flex-grow mb-6">
                    {service.description}
                  </p>
                  {service.external ? (
                    <a href={service.href} target="_blank" className="inline-flex items-center text-logos-primary hover:text-purple-700 font-semibold transition-colors">
                      Learn More →
                    </a>
                  ) : (
                    <a href={service.href} className="inline-flex items-center text-logos-primary hover:text-purple-700 font-semibold transition-colors">
                      Learn More →
                    </a>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
              DISCOUNTED OFFERS
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Sign up online and instantly get started. It is simple, quick and safe.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Startup",
                price: "$500",
                period: "/year",
                href: "https://logos.co.ug/product/startup/",
                gradient: "from-blue-500 to-purple-600",
                features: [
                  "Secure Domain",
                  "Reliable Hosting",
                  "Website Design",
                  "SSL Certificate",
                  "Basic SEO",
                  "Content Creation",
                  "Inventory (Store)",
                  "Online Payment",
                  "24/7 Support"
                ]
              },
              {
                name: "SME",
                price: "$1000",
                period: "/year",
                href: "https://logos.co.ug/product/sme/",
                gradient: "from-purple-500 to-indigo-600",
                popular: true,
                features: [
                  "Secure Domain",
                  "Reliable Hosting",
                  "Website Design",
                  "SSL Certificate",
                  "Basic SEO",
                  "Content Creation",
                  "Inventory (Store)",
                  "Online Payment",
                  "24/7 Support"
                ]
              },
              {
                name: "Online Shop",
                price: "$1500",
                period: "/year",
                href: "https://logos.co.ug/product/online-shop/",
                gradient: "from-green-500 to-emerald-600",
                features: [
                  "Secure Domain",
                  "Reliable Hosting",
                  "Website Design",
                  "SSL Certificate",
                  "Basic SEO",
                  "Content Creation",
                  "Inventory (Store)",
                  "Online Payment",
                  "24/7 Support"
                ]
              }
            ].map((plan, index) => (
              <Card key={index} className={`relative group hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in ${plan.popular ? 'ring-2 ring-logos-primary' : ''}`} style={{animationDelay: `${index * 0.2}s`}}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-logos-primary to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <ShoppingCart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-logos-primary mb-4">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-logos-primary">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-600">
                        <CheckCircle className="w-5 h-5 text-logos-accent mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a href={plan.href} target="_blank">
                    <Button className={`bg-gradient-to-r ${plan.gradient} hover:shadow-lg text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 w-full`} data-testid={`button-get-${plan.name.toLowerCase()}`}>
                      Get Started
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Clients Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
              FEATURED CLIENTS
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
            {[
              { name: "ACPCU LTD", url: "https://acpcultd.com/", logo: "logosafrica_web_services_client_acpcultd.png" },
              { name: "FDF", url: "https://fdf.co.ug/", logo: "logosafrica_web_services_focal%20logo3.png" },
              { name: "Ezana Coffee", url: "https://ezanacofffee.com/", logo: "logosafrica_web_services_client.png" },
              { name: "Kamro Capital", url: "https://kamrocapital.com/", logo: "logosafrica_web_services_transparentkamlogo.png" },
              { name: "Organic Secrets", url: "https://organicsecrets.net/", logo: "logosafrica_web_services_organicsecretsclient.png" },
              { name: "KDI", url: "https://kwefaako.com/", logo: "logosafrica_web_services_kdi.png" },
              { name: "La'Scent Store", url: "https://lascentstore.com/", logo: "logosafrica_web_services_lascentstore.png" },
              { name: "Inspirations Spa", url: "https://inspirationsspa.com/", logo: "logosafrica_web_services_spa.png" }
            ].map((client, index) => (
              <div key={index} className="group animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                <a href={client.url} target="_blank" rel="noopener noreferrer" className="block">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100 group-hover:border-logos-primary/30">
                    <div className="w-full h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg flex items-center justify-center group-hover:from-logos-primary/10 group-hover:to-purple-100 transition-all duration-300">
                      <span className="text-logos-primary font-semibold text-sm text-center leading-tight">{client.name}</span>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}