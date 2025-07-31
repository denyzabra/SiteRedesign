import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";

export default function DigitalMarketing() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-logos-primary to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-6xl font-bold text-center mb-4">
            DIGITAL MARKETING
          </h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <h4 className="text-gray-600">Home &gt; <span className="text-logos-primary">Digital Marketing</span></h4>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-logos-primary mb-4 uppercase">
              Grow Your Sales Funnel
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://via.placeholder.com/600x400/781d7e/ffffff?text=Digital+Marketing" 
                alt="Digital Marketing Services" 
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-logos-primary">
                Create Compelling Content
              </h2>
              <p className="text-gray-600 text-justify leading-7">
                Professionally curated content enables businesses lure, engage and hook clients. Through 
                content, a business communicates what it does and demonstrates its uniqueness. LOGOS 
                enables you develop irresistible content i.e. text, imagery and artwork with memorable 
                short messages that leave viewers excited to work with your business.
              </p>
              <p className="text-gray-600 text-justify leading-7">
                We also ensure that the content developed helps your business rank higher in online searches. 
                Our comprehensive digital marketing strategies are designed to increase your online visibility, 
                drive quality traffic to your website, and convert visitors into loyal customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-logos-primary hover:bg-purple-800">
                  Get Started
                </Button>
                <Button variant="outline" className="border-logos-primary text-logos-primary hover:bg-logos-primary hover:text-white">
                  View Our Work
                </Button>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📝</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Content Creation</h3>
              <p className="text-gray-600">
                Professional copywriting, blog posts, and engaging content that resonates with your audience.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🔍</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">SEO Optimization</h3>
              <p className="text-gray-600">
                Search engine optimization to help your business rank higher in Google and other search engines.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Social Media Marketing</h3>
              <p className="text-gray-600">
                Strategic social media campaigns across Facebook, Instagram, Twitter, and LinkedIn.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Analytics & Reporting</h3>
              <p className="text-gray-600">
                Detailed analytics and performance reports to track your marketing success and ROI.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Paid Advertising</h3>
              <p className="text-gray-600">
                Google Ads, Facebook Ads, and other paid advertising campaigns for immediate results.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📧</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Email Marketing</h3>
              <p className="text-gray-600">
                Targeted email campaigns to nurture leads and maintain customer relationships.
              </p>
            </div>
          </div>

          {/* Process Section */}
          <div className="bg-gray-50 rounded-lg p-12 mb-16">
            <h2 className="text-3xl font-bold text-center text-logos-primary mb-12">
              Our Digital Marketing Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Strategy</h3>
                <p className="text-gray-600">We analyze your business and create a customized marketing strategy</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Implementation</h3>
                <p className="text-gray-600">Execute campaigns across all relevant digital channels</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Monitor</h3>
                <p className="text-gray-600">Track performance and gather data on campaign effectiveness</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">4</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Optimize</h3>
                <p className="text-gray-600">Continuously improve campaigns for better results and ROI</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-logos-primary text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Grow Your Online Presence?</h2>
            <p className="text-xl mb-8 text-purple-100">
              Let us help you reach more customers and increase your revenue with proven digital marketing strategies.
            </p>
            <Button className="bg-logos-accent hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold">
              Start Your Marketing Campaign
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}