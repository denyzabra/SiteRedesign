import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Paintbrush, Eye, Lightbulb, Zap, Palette, Target, Users, TrendingUp, Award, CheckCircle } from "lucide-react";
import { LogoIllustration } from "@/components/ui/tech-illustrations";

export default function GetLogo() {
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
                <Paintbrush className="w-4 h-4 mr-2" />
                Creative Brand Identity Design
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                GET A LOGO
              </h1>
              <p className="text-xl text-purple-100 leading-relaxed mb-8">
                Create a memorable brand identity that captures your business essence and resonates with your audience
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-logos-accent to-green-500 hover:from-green-500 hover:to-logos-accent text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl">
                  Design Logo
                </Button>
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-logos-primary px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl">
                  View Gallery
                </Button>
              </div>
            </div>
            
            <div className="animate-slide-in-right">
              <div className="relative bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-2xl overflow-hidden p-8 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="h-64">
                  <LogoIllustration />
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
            <span className="text-logos-primary font-semibold">Get A Logo</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6 uppercase">
              Branding and Logos
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-slide-in-left">
              <div className="relative group">
                {/* Logo design visualization */}
                <div className="relative bg-gradient-to-br from-logos-primary to-purple-900 rounded-2xl p-8 shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-logos-accent/20 to-transparent"></div>
                  
                  {/* Design workspace mockup */}
                  <div className="relative bg-white rounded-xl overflow-hidden shadow-xl">
                    {/* Design tool header */}
                    <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-700 rounded px-3 py-1 ml-4">
                        <span className="text-gray-300 text-xs">Logo Design Studio</span>
                      </div>
                    </div>
                    
                    {/* Design canvas */}
                    <div className="p-6 space-y-4">
                      <div className="bg-gray-50 rounded-lg p-6 min-h-[200px] flex items-center justify-center">
                        <div className="text-center space-y-4">
                          {/* Logo mockup */}
                          <div className="relative">
                            <div className="w-24 h-24 bg-gradient-to-r from-logos-primary to-purple-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg">
                              <span className="text-white font-bold text-2xl">L</span>
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-logos-accent to-green-500 rounded-full flex items-center justify-center">
                              <Zap className="w-4 h-4 text-white" />
                            </div>
                          </div>
                          <div className="space-y-1">
                            <div className="font-bold text-logos-primary text-lg">YOUR LOGO</div>
                            <div className="text-sm text-gray-600">Professional Brand Identity</div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Design tools */}
                      <div className="grid grid-cols-4 gap-2">
                        <div className="h-8 bg-gradient-to-r from-red-400 to-red-600 rounded"></div>
                        <div className="h-8 bg-gradient-to-r from-blue-400 to-blue-600 rounded"></div>
                        <div className="h-8 bg-gradient-to-r from-green-400 to-green-600 rounded"></div>
                        <div className="h-8 bg-gradient-to-r from-purple-400 to-purple-600 rounded"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating icons */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-logos-accent to-green-500 rounded-full flex items-center justify-center animate-bounce-gentle shadow-lg">
                    <Palette className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-float shadow-lg">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8 animate-slide-in-right">
              <h2 className="text-3xl lg:text-4xl font-bold text-logos-primary">
                Get A Logo and Bring Your Ideas To Life
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  Let's help you come up with the perfect logo. You need a great logo design to 
                  stand-apart and intimately connect with your customers. No matter the uniqueness of your 
                  idea, you are bound to find yourself head-to-head with very strong competition.
                </p>
                <p className="text-lg">
                  A professional logo is more than just a pretty picture - it's the cornerstone of your 
                  brand identity. Our expert designers work closely with you to create a memorable visual 
                  representation that captures the essence of your business and resonates with your target audience.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-logos-primary to-purple-800 hover:from-purple-800 hover:to-logos-primary text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl" data-testid="button-get-logo">
                  Get Logo
                </Button>
                <Button variant="outline" className="border-2 border-logos-primary text-logos-primary hover:bg-logos-primary hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl" data-testid="button-view-work">
                  View Our Work
                </Button>
              </div>
            </div>
          </div>

          {/* Logo Design Process */}
          <div className="mb-20">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
                Our Logo Design Process
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: "1",
                  icon: Lightbulb,
                  title: "Discovery",
                  description: "We explore your business, target audience, and brand vision to understand your unique requirements.",
                  gradient: "from-blue-500 to-purple-600"
                },
                {
                  step: "2",
                  icon: Paintbrush,
                  title: "Design",
                  description: "Our creative team develops multiple logo concepts that align with your brand identity and values.",
                  gradient: "from-purple-500 to-indigo-600"
                },
                {
                  step: "3",
                  icon: Eye,
                  title: "Review",
                  description: "We present the designs for your feedback and refine them based on your preferences and suggestions.",
                  gradient: "from-green-500 to-emerald-600"
                },
                {
                  step: "4",
                  icon: Award,
                  title: "Deliver",
                  description: "Final logo delivered in multiple formats for web, print, and marketing materials with brand guidelines.",
                  gradient: "from-orange-500 to-red-600"
                }
              ].map((process, index) => (
                <Card key={index} className="group hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.2}s`}}>
                  <CardContent className="p-8 text-center relative">
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-logos-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {process.step}
                    </div>
                    <div className={`w-16 h-16 mx-auto mb-6 mt-4 rounded-2xl bg-gradient-to-r ${process.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <process.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-logos-primary mb-4 group-hover:text-purple-700 transition-colors">
                      {process.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {process.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-20">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
                Why Choose Our Logo Design?
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: "Unique & Memorable",
                  description: "Custom logos that represent your business uniquely and leave a lasting impression on your audience.",
                  gradient: "from-blue-500 to-purple-600"
                },
                {
                  icon: Palette,
                  title: "Multiple Formats",
                  description: "Logo delivered in various formats (PNG, SVG, EPS) for web, print, and marketing materials.",
                  gradient: "from-green-500 to-emerald-600"
                },
                {
                  icon: Users,
                  title: "Professional Team",
                  description: "Experienced designers who understand branding and create logos that align with your business goals.",
                  gradient: "from-purple-500 to-indigo-600"
                },
                {
                  icon: Zap,
                  title: "Fast Delivery",
                  description: "Quick turnaround time without compromising on quality. Get your logo ready for immediate use.",
                  gradient: "from-orange-500 to-red-600"
                },
                {
                  icon: TrendingUp,
                  title: "Brand Guidelines",
                  description: "Complete brand guidelines including color codes, typography, and usage instructions included.",
                  gradient: "from-teal-500 to-cyan-600"
                },
                {
                  icon: CheckCircle,
                  title: "Unlimited Revisions",
                  description: "We work with you until you're completely satisfied with the final logo design.",
                  gradient: "from-pink-500 to-rose-600"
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
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}