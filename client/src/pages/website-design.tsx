import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Smartphone, Globe, Zap, Shield, Paintbrush, Search, Users, ShoppingCart, HeadphonesIcon } from "lucide-react";
import { WebsiteIllustration } from "@/components/ui/tech-illustrations";

export default function WebsiteDesign() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-logos-primary to-purple-900 text-white py-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-logos-accent animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-white animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-32 left-1/4 w-20 h-20 rounded-full bg-logos-accent animate-float" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <div className="inline-flex items-center bg-logos-accent/20 text-logos-accent px-6 py-3 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
                <Code className="w-4 h-4 mr-2" />
                Professional Web Development
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                MODERN WEBSITE DESIGN
              </h1>
              <p className="text-xl text-purple-100 leading-relaxed mb-8">
                Transform your business with stunning, professional websites that captivate visitors and drive results
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-logos-accent to-green-500 hover:from-green-500 hover:to-logos-accent text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl">
                  Get Your Website
                </Button>
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-logos-primary px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl">
                  View Portfolio
                </Button>
              </div>
            </div>
            
            <div className="animate-slide-in-right">
              <div className="relative bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-2xl overflow-hidden p-8 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="h-64">
                  <WebsiteIllustration />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 py-4 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center text-sm text-gray-600">
            <span>Home</span>
            <span className="mx-2">→</span>
            <span className="text-logos-primary font-semibold">Modern Website Design</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6 uppercase">
              Shift Your Business Address Online
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-slide-in-left">
              <div className="relative group">
                {/* Tech-inspired image with overlay */}
                <div className="relative bg-gradient-to-br from-logos-primary to-purple-900 rounded-2xl p-8 shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-logos-accent/20 to-transparent"></div>
                  
                  {/* Modern website mockup */}
                  <div className="relative bg-white rounded-xl overflow-hidden shadow-xl">
                    {/* Browser bar */}
                    <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-700 rounded px-3 py-1 ml-4">
                        <span className="text-gray-300 text-xs">yourcompany.com</span>
                      </div>
                    </div>
                    
                    {/* Website content */}
                    <div className="p-6 space-y-4">
                      <div className="h-12 bg-gradient-to-r from-logos-primary to-purple-600 rounded-lg flex items-center px-4">
                        <div className="w-8 h-8 bg-white/20 rounded"></div>
                        <div className="ml-3 space-y-1">
                          <div className="h-2 bg-white/60 rounded w-20"></div>
                          <div className="h-1 bg-white/40 rounded w-16"></div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="h-20 bg-gradient-to-br from-logos-accent to-green-600 rounded-lg"></div>
                        <div className="h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg"></div>
                        <div className="h-20 bg-gradient-to-br from-pink-500 to-red-500 rounded-lg"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-full"></div>
                        <div className="h-3 bg-gray-200 rounded w-4/5"></div>
                        <div className="h-3 bg-gray-200 rounded w-3/5"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating icons */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-logos-accent to-green-500 rounded-full flex items-center justify-center animate-bounce-gentle shadow-lg">
                    <Globe className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-float shadow-lg">
                    <Smartphone className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8 animate-slide-in-right">
              <h2 className="text-3xl lg:text-4xl font-bold text-logos-primary">
                Move Your Business Address Online
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  Get a modern, professional and secure website unique to your business needs. 
                  Our expert team specializes in creating responsive websites that work perfectly 
                  on all devices - from desktop computers to mobile phones and tablets.
                </p>
                <p className="text-lg">
                  We understand that your website is often the first impression potential customers 
                  have of your business. That's why we focus on creating visually appealing, 
                  user-friendly designs that effectively communicate your brand message and 
                  convert visitors into customers.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-logos-primary to-purple-800 hover:from-purple-800 hover:to-logos-primary text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl" data-testid="button-get-started">
                  Get Started Today
                </Button>
                <Button variant="outline" className="border-2 border-logos-primary text-logos-primary hover:bg-logos-primary hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl" data-testid="button-view-portfolio">
                  View Our Portfolio
                </Button>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              {
                icon: Smartphone,
                title: "Responsive Design", 
                description: "Your website will look perfect and function flawlessly on all devices and screen sizes.",
                gradient: "from-blue-500 to-purple-600"
              },
              {
                icon: Search,
                title: "SEO Optimized",
                description: "Built with search engine optimization in mind to help your business rank higher in search results.",
                gradient: "from-orange-500 to-red-600"
              },
              {
                icon: Paintbrush,
                title: "Content Management",
                description: "Easy-to-use content management systems like WordPress, Joomla, and Drupal.",
                gradient: "from-purple-500 to-indigo-600"
              },
              {
                icon: ShoppingCart,
                title: "E-commerce Ready",
                description: "Online shop functionality for businesses looking to sell products and services online.",
                gradient: "from-logos-accent to-green-600"
              },
              {
                icon: Shield,
                title: "Security First",
                description: "Advanced security features to protect your website and customer data from threats.",
                gradient: "from-red-500 to-pink-600"
              },
              {
                icon: HeadphonesIcon,
                title: "Ongoing Support",
                description: "Comprehensive support and maintenance to keep your website running smoothly.",
                gradient: "from-teal-500 to-cyan-600"
              }
            ].map((feature, index) => (
              <Card key={index} className="group hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-logos-primary mb-4 group-hover:text-purple-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}