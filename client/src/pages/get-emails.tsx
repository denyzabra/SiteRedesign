import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Shield, Globe, Users, Smartphone, Cloud, CheckCircle, Settings, Lock, Zap } from "lucide-react";
import { EmailIllustration } from "@/components/ui/tech-illustrations";

export default function GetEmails() {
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
                <Mail className="w-4 h-4 mr-2" />
                Professional Email Solutions
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                GET EMAILS
              </h1>
              <p className="text-xl text-purple-100 leading-relaxed mb-8">
                Boost your credibility with professional business email addresses that build trust and confidence
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-logos-accent to-green-500 hover:from-green-500 hover:to-logos-accent text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl">
                  Get Business Email
                </Button>
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-logos-primary px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl">
                  View Plans
                </Button>
              </div>
            </div>
            
            <div className="animate-slide-in-right">
              <div className="relative bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-2xl overflow-hidden p-8 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="h-64">
                  <EmailIllustration />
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
            <span className="text-logos-primary font-semibold">Get Emails</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-slide-in-left">
              <div className="relative group">
                {/* Email visualization */}
                <div className="relative bg-gradient-to-br from-logos-primary to-purple-900 rounded-2xl p-8 shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-logos-accent/20 to-transparent"></div>
                  
                  {/* Email interface mockup */}
                  <div className="relative bg-white rounded-xl overflow-hidden shadow-xl">
                    {/* Email header */}
                    <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-700 rounded px-3 py-1 ml-4">
                        <span className="text-gray-300 text-xs">mail.yourcompany.com</span>
                      </div>
                    </div>
                    
                    {/* Email content */}
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-gradient-to-r from-logos-primary to-purple-600 rounded-full flex items-center justify-center">
                          <Mail className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-logos-primary">you@yourcompany.com</div>
                          <div className="text-sm text-gray-600">Professional Business Email</div>
                        </div>
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="h-8 bg-gradient-to-r from-logos-primary to-purple-600 rounded-lg flex items-center px-4">
                          <div className="text-white text-sm font-medium">Inbox (12)</div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                            <div className="w-2 h-2 bg-logos-accent rounded-full"></div>
                            <div className="flex-1">
                              <div className="text-sm font-medium">Important Business Meeting</div>
                              <div className="text-xs text-gray-500">client@company.com</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <div className="flex-1">
                              <div className="text-sm font-medium">Project Updates</div>
                              <div className="text-xs text-gray-500">team@partner.com</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating icons */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-logos-accent to-green-500 rounded-full flex items-center justify-center animate-bounce-gentle shadow-lg">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-float shadow-lg">
                    <Lock className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8 animate-slide-in-right">
              <h2 className="text-3xl lg:text-4xl font-bold text-logos-primary">
                Get Professional Business Emails
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  Switch to a company-based email and boost your credibility instantly. Professional email 
                  addresses using your domain name make your business look more trustworthy and established 
                  in the eyes of your customers and partners.
                </p>
                <p className="text-lg">
                  Our business email solutions come with world-class security features including 
                  industry-leading spam and virus filters to protect your communications. Get reliable, 
                  secure, and professional email hosting that works seamlessly with all your devices.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-logos-primary to-purple-800 hover:from-purple-800 hover:to-logos-primary text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-xl" data-testid="button-get-started">
                  Get Started
                </Button>
                <Button variant="outline" className="border-2 border-logos-primary text-logos-primary hover:bg-logos-primary hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-lg rounded-xl" data-testid="button-view-plans">
                  View Plans
                </Button>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-20">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl lg:text-5xl font-bold text-logos-primary mb-6">
                Why Choose Professional Email?
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-logos-primary to-logos-accent mx-auto rounded"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Users,
                  title: "Professional Appearance",
                  description: "Use your domain name (you@yourbusiness.com) instead of generic email providers to look more professional.",
                  gradient: "from-blue-500 to-purple-600"
                },
                {
                  icon: Shield,
                  title: "Advanced Security",
                  description: "World-class security with industry-leading spam and virus filters to protect your business communications.",
                  gradient: "from-red-500 to-pink-600"
                },
                {
                  icon: Globe,
                  title: "Global Access",
                  description: "Access your email from anywhere in the world using webmail, mobile apps, or desktop email clients.",
                  gradient: "from-green-500 to-emerald-600"
                },
                {
                  icon: Cloud,
                  title: "Cloud Integration",
                  description: "Seamless integration with Microsoft 365 and other cloud productivity tools for better workflow.",
                  gradient: "from-purple-500 to-indigo-600"
                },
                {
                  icon: Smartphone,
                  title: "Mobile Ready",
                  description: "Full mobile compatibility ensures you can manage your business email on any device, anywhere.",
                  gradient: "from-orange-500 to-red-600"
                },
                {
                  icon: Settings,
                  title: "Easy Management",
                  description: "Simple admin panel to manage users, set up aliases, and configure email forwarding with ease.",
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

          {/* Email Examples */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-12 animate-slide-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-logos-primary mb-4">
                Professional vs Generic Email
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                See the difference a professional email address makes for your business credibility
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Generic Email */}
              <Card className="border-2 border-red-200 bg-white shadow-lg">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-red-600 text-2xl">❌</span>
                    </div>
                    <h3 className="text-xl font-bold text-red-600 mb-2">Generic Email</h3>
                    <p className="text-gray-600">Looks unprofessional and untrustworthy</p>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="text-center text-red-700 font-mono">
                      yourname123@gmail.com
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Professional Email */}
              <Card className="border-2 border-green-200 bg-white shadow-lg">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="text-green-600 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-green-600 mb-2">Professional Email</h3>
                    <p className="text-gray-600">Builds trust and credibility instantly</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="text-center text-green-700 font-mono">
                      info@yourbusiness.com
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}