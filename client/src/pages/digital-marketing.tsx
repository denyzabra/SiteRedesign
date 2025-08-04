import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Search, Target, Users, BarChart3, Megaphone, Eye, MousePointer, Smartphone, Globe } from "lucide-react";
import { MarketingIllustration } from "@/components/ui/tech-illustrations";

export default function DigitalMarketing() {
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
                <TrendingUp className="w-4 h-4 mr-2" />
                Strategic Growth Solutions
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                DIGITAL MARKETING
              </h1>
              <p className="text-xl text-purple-100 leading-relaxed mb-8">
                Accelerate your business growth with data-driven digital marketing strategies that deliver results
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-logos-accent to-green-500 hover:from-green-500 hover:to-logos-accent text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl">
                  Start Marketing
                </Button>
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-logos-primary px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl">
                  View Services
                </Button>
              </div>
            </div>
            
            <div className="animate-slide-in-right">
              <div className="relative bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-2xl overflow-hidden p-8 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="h-64">
                  <MarketingIllustration />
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
            <span className="text-logos-primary font-semibold">Digital Marketing</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6 uppercase">
              Grow Your Sales Funnel
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-slide-in-left">
              <div className="relative group">
                {/* Digital marketing dashboard visualization */}
                <div className="relative bg-gradient-to-br from-logos-primary to-purple-900 rounded-2xl p-8 shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-logos-accent/20 to-transparent"></div>
                  
                  {/* Analytics dashboard mockup */}
                  <div className="relative bg-white rounded-xl overflow-hidden shadow-xl">
                    {/* Dashboard header */}
                    <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-700 rounded px-3 py-1 ml-4">
                        <span className="text-gray-300 text-xs">Marketing Analytics</span>
                      </div>
                    </div>
                    
                    {/* Dashboard content */}
                    <div className="p-6 space-y-4">
                      {/* Stats cards */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg p-3 text-white text-center">
                          <div className="text-lg font-bold">245%</div>
                          <div className="text-xs">Growth</div>
                        </div>
                        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-3 text-white text-center">
                          <div className="text-lg font-bold">15.2K</div>
                          <div className="text-xs">Visitors</div>
                        </div>
                        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-lg p-3 text-white text-center">
                          <div className="text-lg font-bold">8.9%</div>
                          <div className="text-xs">Conversion</div>
                        </div>
                      </div>
                      
                      {/* Chart visualization */}
                      <div className="h-24 bg-gray-50 rounded-lg p-4 relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between h-16 px-2">
                          <div className="w-4 bg-gradient-to-t from-logos-primary to-purple-600 rounded-t" style={{height: '40%'}}></div>
                          <div className="w-4 bg-gradient-to-t from-logos-primary to-purple-600 rounded-t" style={{height: '60%'}}></div>
                          <div className="w-4 bg-gradient-to-t from-logos-primary to-purple-600 rounded-t" style={{height: '80%'}}></div>
                          <div className="w-4 bg-gradient-to-t from-logos-primary to-purple-600 rounded-t" style={{height: '70%'}}></div>
                          <div className="w-4 bg-gradient-to-t from-logos-primary to-purple-600 rounded-t" style={{height: '90%'}}></div>
                          <div className="w-4 bg-gradient-to-t from-logos-primary to-purple-600 rounded-t" style={{height: '100%'}}></div>
                        </div>
                      </div>
                      
                      {/* Performance indicators */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-logos-accent rounded-full"></div>
                          <span className="text-gray-600">SEO Traffic</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-gray-600">Social Media</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating icons */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-logos-accent to-green-500 rounded-full flex items-center justify-center animate-bounce-gentle shadow-lg">
                    <BarChart3 className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-float shadow-lg">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8 animate-slide-in-right">
              <h2 className="text-3xl lg:text-4xl font-bold text-logos-primary">
                Create Compelling Content
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  Professionally curated content enables businesses lure, engage and hook clients. Through 
                  content, a business communicates what it does and demonstrates its uniqueness. LOGOS 
                  enables you develop irresistible content i.e. text, imagery and artwork with memorable 
                  short messages that leave viewers excited to work with your business.
                </p>
                <p className="text-lg">
                  We also ensure that the content developed helps your business rank higher in online searches. 
                  Our comprehensive digital marketing strategies are designed to increase your online visibility, 
                  drive quality traffic to your website, and convert visitors into loyal customers.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-logos-primary to-purple-800 hover:from-purple-800 hover:to-logos-primary text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl" data-testid="button-get-started">
                  Get Started
                </Button>
                <Button variant="outline" className="border-2 border-logos-primary text-logos-primary hover:bg-logos-primary hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl" data-testid="button-view-work">
                  View Our Work
                </Button>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="mb-20">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
                Digital Marketing Services
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Search,
                  title: "SEO Services",
                  description: "Improve your search engine rankings and drive organic traffic to your website with strategic SEO optimization.",
                  gradient: "from-green-500 to-emerald-600"
                },
                {
                  icon: Users,
                  title: "Social Media Marketing",
                  description: "Build your brand presence across social platforms and engage with your audience effectively.",
                  gradient: "from-blue-500 to-purple-600"
                },
                {
                  icon: Eye,
                  title: "Content Creation",
                  description: "Develop compelling content that tells your story and resonates with your target audience.",
                  gradient: "from-purple-500 to-indigo-600"
                },
                {
                  icon: BarChart3,
                  title: "Analytics & Reporting",
                  description: "Track your marketing performance with detailed analytics and actionable insights for growth.",
                  gradient: "from-orange-500 to-red-600"
                },
                {
                  icon: MousePointer,
                  title: "PPC Advertising",
                  description: "Maximize your ROI with targeted pay-per-click campaigns across Google and social platforms.",
                  gradient: "from-teal-500 to-cyan-600"
                },
                {
                  icon: Megaphone,
                  title: "Brand Strategy",
                  description: "Develop a comprehensive brand strategy that differentiates you from the competition.",
                  gradient: "from-pink-500 to-rose-600"
                }
              ].map((service, index) => (
                <Card key={index} className="group hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardContent className="p-8 text-center">
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-logos-primary mb-4 group-hover:text-purple-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-12 animate-slide-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-logos-primary mb-4">
                Proven Results for Growing Businesses
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our digital marketing strategies deliver measurable results that help businesses achieve their growth objectives
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: TrendingUp,
                  metric: "300%",
                  label: "Average Traffic Increase",
                  description: "Organic website traffic growth within 6 months"
                },
                {
                  icon: Target,
                  metric: "85%",
                  label: "Lead Quality Improvement",
                  description: "Higher quality leads through targeted campaigns"
                },
                {
                  icon: Globe,
                  metric: "250%",
                  label: "Social Media Growth",
                  description: "Follower and engagement rate increase"
                },
                {
                  icon: Smartphone,
                  metric: "45%",
                  label: "Conversion Rate Boost",
                  description: "Improved conversion rates across all channels"
                }
              ].map((stat, index) => (
                <Card key={index} className="group hover-lift border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-logos-primary to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-4xl font-bold text-logos-primary mb-2">
                      {stat.metric}
                    </div>
                    <h3 className="text-lg font-semibold text-logos-primary mb-2">
                      {stat.label}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {stat.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}