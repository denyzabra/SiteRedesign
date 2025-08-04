import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Cloud, Server, Shield, Zap, Clock, CheckCircle, Users, TrendingUp, Cpu, Database } from "lucide-react";

export default function ManagedHosting() {
  const hostingPlans = [
    {
      platform: "Digital Ocean",
      price: "$14/month",
      description: "Starter plan with reliable performance",
      color: "from-blue-500 to-blue-700",
      features: ["1GB RAM", "25GB SSD", "1TB Transfer"]
    },
    {
      platform: "VULTR", 
      price: "$15/month",
      description: "High-performance cloud hosting",
      color: "from-purple-500 to-purple-700",
      features: ["1GB RAM", "25GB SSD", "2TB Transfer"]
    },
    {
      platform: "Linode",
      price: "$14/month", 
      description: "Developer-friendly cloud platform",
      color: "from-green-500 to-green-700",
      features: ["1GB RAM", "25GB SSD", "1TB Transfer"]
    },
    {
      platform: "AWS",
      price: "$38.51/month",
      description: "Amazon Web Services enterprise hosting",
      color: "from-orange-500 to-orange-700",
      features: ["1GB RAM", "30GB SSD", "Unlimited Transfer"]
    },
    {
      platform: "Google Cloud",
      price: "$35.18/month",
      description: "Google's scalable cloud infrastructure",
      color: "from-red-500 to-red-700",
      features: ["1GB RAM", "30GB SSD", "Unlimited Transfer"]
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "24/7/365 Support",
      description: "Reliable after sale support from edits updates to immediate technical help",
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      icon: TrendingUp,
      title: "Pay Once",
      description: "Only bill once a year which covers maintenance, support and training",
      gradient: "from-green-500 to-emerald-600"
    },
    {
      icon: Users,
      title: "Free Migration",
      description: "Migrate your first website free of charge with training",
      gradient: "from-purple-500 to-indigo-600"
    },
    {
      icon: Shield,
      title: "Free SSL Certificates",
      description: "Secure your website with easy-to-install SSL certificates",
      gradient: "from-orange-500 to-red-600"
    },
    {
      icon: CheckCircle,
      title: "No Lock-in",
      description: "Freely use services without being tied up in a contract",
      gradient: "from-teal-500 to-cyan-600"
    },
    {
      icon: Database,
      title: "Unlimited Applications",
      description: "Freedom to host unlimited applications on any plan",
      gradient: "from-pink-500 to-rose-600"
    }
  ];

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
          <div className="text-center animate-slide-up">
            <div className="inline-flex items-center bg-logos-accent/20 text-logos-accent px-6 py-3 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
              <Cloud className="w-4 h-4 mr-2" />
              Powered by Cloudways Platform
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              MANAGED HOSTING
            </h1>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto leading-relaxed">
              Power your business with zero hassle - unmatched performance, fastest speed, highest uptime
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 py-4 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center text-sm text-gray-600">
            <span>Home</span>
            <span className="mx-2">→</span>
            <span className="text-logos-primary font-semibold">Managed Hosting</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-slide-in-left">
              <div className="relative group">
                {/* Tech cloud hosting visualization */}
                <div className="relative bg-gradient-to-br from-logos-primary to-purple-900 rounded-2xl p-8 shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-logos-accent/20 to-transparent"></div>
                  
                  {/* Cloud infrastructure mockup */}
                  <div className="relative space-y-6">
                    {/* Cloud servers */}
                    <div className="flex justify-center items-center space-x-4">
                      <div className="w-16 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                        <Server className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-16 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                        <Cpu className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-16 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                        <Database className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    
                    {/* Connection lines */}
                    <div className="flex justify-center">
                      <div className="grid grid-cols-3 gap-8 w-48">
                        <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
                        <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
                        <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
                      </div>
                    </div>
                    
                    {/* Central cloud */}
                    <div className="flex justify-center">
                      <div className="w-20 h-20 bg-gradient-to-r from-logos-accent to-green-500 rounded-full flex items-center justify-center shadow-xl animate-pulse-slow">
                        <Cloud className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    
                    {/* Performance indicators */}
                    <div className="grid grid-cols-3 gap-4 text-center text-white text-sm">
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-bold text-logos-accent">99.9%</div>
                        <div className="text-xs">Uptime</div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-bold text-logos-accent">24/7</div>
                        <div className="text-xs">Support</div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-bold text-logos-accent">Fast</div>
                        <div className="text-xs">Loading</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating icons */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-logos-accent to-green-500 rounded-full flex items-center justify-center animate-bounce-gentle shadow-lg">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-float shadow-lg">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8 animate-slide-in-right">
              <h2 className="text-3xl lg:text-4xl font-bold text-logos-primary">
                Managed Cloud Hosting
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  Power your business with zero hassle, let us take care of all your hosting needs while 
                  you focus on growth. Get a managed cloud hosting plan that guarantees you unmatched 
                  performance, fastest speed, highest uptime, intuitive analytics and 24/7 after-sale 
                  technical support.
                </p>
                <p className="text-lg">
                  Provided off the innovative Cloudways platform, our hosting solutions come with 
                  free SSL certificates and are available across multiple premium cloud providers 
                  including Digital Ocean, VULTR, Linode, AWS, and Google Cloud.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-logos-primary to-purple-800 hover:from-purple-800 hover:to-logos-primary text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl" data-testid="button-choose-plan">
                  Choose Your Plan
                </Button>
                <Button variant="outline" className="border-2 border-logos-primary text-logos-primary hover:bg-logos-primary hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl" data-testid="button-free-migration">
                  Free Migration
                </Button>
              </div>
            </div>
          </div>

          {/* Hosting Plans */}
          <div className="mb-20">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
                Choose Your Platform
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
              <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
                All starter plans include premium features and 24/7 support
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {hostingPlans.map((plan, index) => (
                <Card key={index} className="group hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${plan.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Server className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-logos-primary group-hover:text-purple-700 transition-colors">
                      {plan.platform}
                    </h3>
                    <div className="text-3xl font-bold text-logos-accent mb-2">
                      {plan.price}
                    </div>
                    <p className="text-sm text-gray-600">
                      {plan.description}
                    </p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2 mb-6">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-logos-accent mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    <Button className="w-full bg-gradient-to-r from-logos-primary to-purple-800 hover:from-purple-800 hover:to-logos-primary text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105" data-testid={`button-select-${plan.platform.toLowerCase().replace(' ', '-')}`}>
                      Select Plan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Added Benefits */}
          <div className="mb-20">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
                Added Benefits
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="group hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardContent className="p-8 text-center">
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${benefit.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <benefit.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-logos-primary mb-4 group-hover:text-purple-700 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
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