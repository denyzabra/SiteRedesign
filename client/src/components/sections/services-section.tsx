import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Laptop, Server, Mail, Palette, TrendingUp, Globe } from "lucide-react";

const services = [
  {
    icon: Laptop,
    title: "Professional Website Design",
    description: "Get a modern, professional and secure website unique to your business needs. We design responsive websites that work perfectly on all devices.",
    buttonText: "Learn More",
    id: "website",
    link: "/website-design"
  },
  {
    icon: Server,
    title: "Managed Cloud Hosting",
    description: "Power your business with zero hassle. Get unmatched performance, fastest speed, highest uptime, and 24/7 technical support.",
    buttonText: "View Pricing",
    id: "hosting",
    link: "/managed-hosting"
  },
  {
    icon: Mail,
    title: "Business Email Solutions",
    description: "Switch to a company-based email and boost your credibility. Get world-class security with industry-leading spam and virus filters.",
    buttonText: "Get Started",
    id: "emails",
    link: "/get-emails"
  },
  {
    icon: Palette,
    title: "Professional Logo Design",
    description: "Create a memorable brand identity with our custom logo design services. Stand out with a unique visual representation of your business.",
    buttonText: "View Portfolio",
    id: "logo",
    link: "/get-logo"
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Grow your online presence with our comprehensive digital marketing strategies. Reach more customers and increase your revenue.",
    buttonText: "Get Quote",
    id: "marketing",
    link: "/digital-marketing"
  },
  {
    icon: Globe,
    title: "Domain Registration",
    description: "Secure your online identity with professional domain registration services. Get the perfect web address for your business.",
    buttonText: "Register Now",
    id: "domain",
    link: "https://client.logoswebsiteservices.com/cart.php?a=add&domain=register"
  }
];

export default function ServicesSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-purple-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="services-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#781d7e" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#services-grid)"/>
        </svg>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center bg-logos-primary/10 text-logos-primary px-6 py-3 rounded-full text-sm font-semibold mb-6">
            <span className="mr-2">💼</span>
            Professional Services
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Transform Your Business 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-logos-primary to-purple-600"> Digitally</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Complete digital solutions to establish and grow your business online with world-class reliability and support
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.id} 
              className={`group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 animate-scale-in animate-stagger-${index + 1} bg-white/80 backdrop-blur-sm border-0 shadow-lg`}
            >
              <CardContent className="p-8 text-center relative overflow-hidden">
                {/* Card Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-50/30 to-logos-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-r from-logos-primary to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                    <service.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-logos-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                    {service.description}
                  </p>
                  <a href={service.link} target={service.id === "domain" ? "_blank" : "_self"}>
                    <Button 
                      className="bg-gradient-to-r from-logos-primary to-purple-600 hover:from-purple-600 hover:to-logos-primary text-white px-6 py-3 transition-all duration-300 transform group-hover:scale-105 rounded-xl font-semibold shadow-lg hover:shadow-xl"
                    >
                      {service.buttonText}
                    </Button>
                  </a>
                </div>

                {/* Floating Icon */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-logos-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                  <span className="text-white text-xs">✨</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 animate-slide-up animate-stagger-6">
          <div className="bg-gradient-to-r from-logos-primary to-purple-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="text-lg mb-6 text-purple-100 max-w-2xl mx-auto">
                Join hundreds of successful businesses that trust us with their digital presence
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://client.logoswebsiteservices.com/cart.php?a=add&domain=register" target="_blank">
                  <Button className="bg-logos-accent hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 rounded-xl shadow-lg">
                    Get Started Today
                  </Button>
                </a>
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-logos-primary px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-xl">
                  Contact Us
                </Button>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-logos-accent/20 rounded-full translate-y-12 -translate-x-12"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
