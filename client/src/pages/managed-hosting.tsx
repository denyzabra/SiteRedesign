import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ManagedHosting() {
  const hostingPlans = [
    {
      platform: "Digital Ocean",
      price: "$14/month",
      description: "Starter plan with reliable performance"
    },
    {
      platform: "VULTR", 
      price: "$15/month",
      description: "High-performance cloud hosting"
    },
    {
      platform: "Linode",
      price: "$14/month", 
      description: "Developer-friendly cloud platform"
    },
    {
      platform: "AWS",
      price: "$38.51/month",
      description: "Amazon Web Services enterprise hosting"
    },
    {
      platform: "Google Cloud",
      price: "$35.18/month",
      description: "Google's scalable cloud infrastructure"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-logos-primary to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-6xl font-bold text-center mb-4">
            MANAGED HOSTING
          </h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <h4 className="text-gray-600">Home &gt; <span className="text-logos-primary">Managed Hosting</span></h4>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://via.placeholder.com/600x400/781d7e/ffffff?text=Managed+Hosting" 
                alt="Managed Cloud Hosting Services" 
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-logos-primary">
                Managed Cloud Hosting
              </h2>
              <p className="text-gray-600 text-justify leading-7">
                Power your business with zero hassle, let us take care of all your hosting needs while 
                you focus on growth. Get a managed cloud hosting plan that guarantees you unmatched 
                performance, fastest speed, highest uptime, intuitive analytics and 24/7 after-sale 
                technical support.
              </p>
              <p className="text-gray-600 text-justify leading-7">
                Our unique managed hosting is provided off the innovative Cloudways platform. 
                Every hosting plan comes with a free SSL certificate to secure your website and app.
              </p>
              <Button className="bg-logos-primary hover:bg-purple-800">
                Choose Your Plan
              </Button>
            </div>
          </div>

          {/* Hosting Plans */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-logos-primary mb-12">
              Choose Your Cloud Platform
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {hostingPlans.map((plan, index) => (
                <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8 text-center">
                    <h3 className="text-2xl font-bold text-logos-primary mb-4">{plan.platform}</h3>
                    <div className="text-4xl font-bold text-logos-accent mb-4">{plan.price}</div>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    <Button className="w-full bg-logos-primary hover:bg-purple-800">
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-gray-50 rounded-lg p-12">
            <h2 className="text-3xl font-bold text-center text-logos-primary mb-12">
              Added Benefits
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">24/7</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">24/7/365 Support</h3>
                <p className="text-gray-600">Reliable after sale support from edits updates to immediate technical help</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">💰</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Pay Once</h3>
                <p className="text-gray-600">Only bill once a year which covers maintenance, support and training</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🔄</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Free Migration</h3>
                <p className="text-gray-600">Migrate your first website free of charge with training</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🔒</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Free SSL Certificates</h3>
                <p className="text-gray-600">Secure your website with easy-to-install SSL certificates</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🔓</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">No Lock-in</h3>
                <p className="text-gray-600">Freely use services without being tied up in a contract</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">∞</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Unlimited Applications</h3>
                <p className="text-gray-600">Freedom to host unlimited applications on any plan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}