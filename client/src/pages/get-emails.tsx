import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AIChatWidget from "@/components/chat/ai-chat-widget";
import { Button } from "@/components/ui/button";

export default function GetEmails() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-logos-primary to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-6xl font-bold text-center mb-4">
            GET EMAILS
          </h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <h4 className="text-gray-600">Home &gt; <span className="text-logos-primary">Get Emails</span></h4>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://via.placeholder.com/600x400/781d7e/ffffff?text=Business+Email" 
                alt="Professional Business Email Solutions" 
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-logos-primary">
                Get Professional Business Emails
              </h2>
              <p className="text-gray-600 text-justify leading-7">
                Switch to a company-based email and boost your credibility instantly. Professional email 
                addresses using your domain name make your business look more trustworthy and established 
                in the eyes of your customers and partners.
              </p>
              <p className="text-gray-600 text-justify leading-7">
                Our business email solutions come with world-class security features including 
                industry-leading spam and virus filters to protect your communications. Get reliable, 
                secure, and professional email hosting that works seamlessly with all your devices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-logos-primary hover:bg-purple-800">
                  Get Started
                </Button>
                <Button variant="outline" className="border-logos-primary text-logos-primary hover:bg-logos-primary hover:text-white">
                  View Plans
                </Button>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📧</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Professional Appearance</h3>
              <p className="text-gray-600">
                Use your domain name (you@yourbusiness.com) instead of generic email providers to look more professional.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Advanced Security</h3>
              <p className="text-gray-600">
                Industry-leading spam and virus filters protect your inbox from threats and unwanted emails.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Multi-Device Access</h3>
              <p className="text-gray-600">
                Access your emails from any device - computer, smartphone, or tablet with seamless synchronization.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">☁️</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Cloud Storage</h3>
              <p className="text-gray-600">
                Generous storage space for all your emails and attachments with automatic backup and sync.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🏢</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">Microsoft 365 Integration</h3>
              <p className="text-gray-600">
                Full integration with Microsoft Office suite including Word, Excel, PowerPoint, and Teams.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border text-center">
              <div className="w-16 h-16 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📞</span>
              </div>
              <h3 className="text-xl font-bold text-logos-primary mb-4">24/7 Support</h3>
              <p className="text-gray-600">
                Round-the-clock technical support to ensure your email service runs smoothly at all times.
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-logos-primary text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Upgrade Your Business Email?</h2>
            <p className="text-xl mb-8 text-purple-100">
              Join thousands of businesses in Uganda who trust LogosAfrica for their professional email needs.
            </p>
            <Button className="bg-logos-accent hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold">
              Get Your Business Email Today
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}