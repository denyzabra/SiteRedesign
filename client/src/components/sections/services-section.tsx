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
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Professional Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete digital solutions to establish and grow your business online with world-class reliability and support
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.id} 
              className={`group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-3 animate-scale-in animate-stagger-${index + 1}`}
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-125 group-hover:rotate-6 transition-all duration-300 animate-pulse-gentle">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-logos-primary transition-colors duration-300">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <a href={service.link} target={service.id === "domain" ? "_blank" : "_self"}>
                  <Button className="bg-logos-primary hover:bg-purple-800 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                    {service.buttonText}
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
