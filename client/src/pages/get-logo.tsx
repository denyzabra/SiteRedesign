import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";

export default function GetLogo() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-logos-primary to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-6xl font-bold text-center mb-4">
            GET A LOGO
          </h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <h4 className="text-gray-600">Home &gt; <span className="text-logos-primary">Get A Logo</span></h4>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-logos-primary mb-4 uppercase">
              Branding and Logos
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://via.placeholder.com/600x400/781d7e/ffffff?text=Logo+Design" 
                alt="Professional Logo Design Services" 
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-logos-primary">
                Get A Logo and Bring Your Ideas To Life
              </h2>
              <p className="text-gray-600 text-justify leading-7">
                Let's help you come up with the perfect logo. You need a great logo design to 
                stand-apart and intimately connect with your customers. No matter the uniqueness of your 
                idea, you are bound to find yourself head-to-head with very strong competition.
              </p>
              <p className="text-gray-600 text-justify leading-7">
                A professional logo is more than just a pretty picture - it's the cornerstone of your 
                brand identity. Our expert designers work closely with you to create a memorable visual 
                representation that captures the essence of your business and resonates with your target audience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-logos-primary hover:bg-purple-800">
                  Get Logo
                </Button>
                <Button variant="outline" className="border-logos-primary text-logos-primary hover:bg-logos-primary hover:text-white">
                  View Our Work
                </Button>
              </div>
            </div>
          </div>

          {/* Logo Process */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-logos-primary mb-12">
              Our Logo Design Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Discovery</h3>
                <p className="text-gray-600">We learn about your business, values, and target audience</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Concept</h3>
                <p className="text-gray-600">Our designers create multiple logo concepts for your review</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Refinement</h3>
                <p className="text-gray-600">We refine your chosen concept based on your feedback</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">4</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Delivery</h3>
                <p className="text-gray-600">Final logo delivered in all formats you need</p>
              </div>
            </div>
          </div>

          {/* What You Get */}
          <div className="bg-gray-50 rounded-lg p-12 mb-16">
            <h2 className="text-3xl font-bold text-center text-logos-primary mb-12">
              What You Get With Your Logo Package
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🎨</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Multiple Formats</h3>
                <p className="text-gray-600">PNG, JPG, SVG, PDF, and AI files for all your needs</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🔄</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Unlimited Revisions</h3>
                <p className="text-gray-600">We work until you're 100% satisfied with your logo</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">📄</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Brand Guidelines</h3>
                <p className="text-gray-600">Complete usage guidelines to maintain brand consistency</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Color Variations</h3>
                <p className="text-gray-600">Full color, single color, and black & white versions</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">⚡</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">Fast Turnaround</h3>
                <p className="text-gray-600">Professional logo design completed within 5-7 business days</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">💯</span>
                </div>
                <h3 className="text-xl font-bold text-logos-primary mb-2">100% Original</h3>
                <p className="text-gray-600">Completely original designs created specifically for your business</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-logos-primary text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Create Your Brand Identity?</h2>
            <p className="text-xl mb-8 text-purple-100">
              Let our expert designers create a logo that perfectly represents your business vision.
            </p>
            <Button className="bg-logos-accent hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold">
              Start Your Logo Project Today
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}