import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";

export default function WebsiteDesign() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-logos-primary to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-6xl font-bold text-center mb-4">
            MODERN WEBSITE DESIGN
          </h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <h4 className="text-gray-600">Home &gt; <span className="text-logos-primary">Modern Website Design</span></h4>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-logos-primary mb-4 uppercase">
              Shift Your Business Address Online
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://via.placeholder.com/600x400/781d7e/ffffff?text=Website+Design" 
                alt="Professional Website Design Services" 
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-logos-primary">
                Move Your Business Address Online
              </h2>
              <p className="text-gray-600 text-justify leading-7">
                Get a modern, professional and secure website unique to your business needs. 
                Our expert team specializes in creating responsive websites that work perfectly 
                on all devices - from desktop computers to mobile phones and tablets.
              </p>
              <p className="text-gray-600 text-justify leading-7">
                We understand that your website is often the first impression potential customers 
                have of your business. That's why we focus on creating visually appealing, 
                user-friendly designs that effectively communicate your brand message and 
                convert visitors into customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-logos-primary hover:bg-purple-800">
                  Get Started Today
                </Button>
                <Button variant="outline" className="border-logos-primary text-logos-primary hover:bg-logos-primary hover:text-white">
                  View Our Portfolio
                </Button>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg border">
              <h3 className="text-xl font-bold text-logos-primary mb-4">Responsive Design</h3>
              <p className="text-gray-600">
                Your website will look perfect and function flawlessly on all devices and screen sizes.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border">
              <h3 className="text-xl font-bold text-logos-primary mb-4">SEO Optimized</h3>
              <p className="text-gray-600">
                Built with search engine optimization in mind to help your business rank higher in search results.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border">
              <h3 className="text-xl font-bold text-logos-primary mb-4">Content Management</h3>
              <p className="text-gray-600">
                Easy-to-use content management systems like WordPress, Joomla, and Drupal.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border">
              <h3 className="text-xl font-bold text-logos-primary mb-4">E-commerce Ready</h3>
              <p className="text-gray-600">
                Online shop functionality for businesses looking to sell products and services online.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border">
              <h3 className="text-xl font-bold text-logos-primary mb-4">Security First</h3>
              <p className="text-gray-600">
                Advanced security features to protect your website and customer data from threats.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border">
              <h3 className="text-xl font-bold text-logos-primary mb-4">Ongoing Support</h3>
              <p className="text-gray-600">
                Comprehensive support and maintenance to keep your website running smoothly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}