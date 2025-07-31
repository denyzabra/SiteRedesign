import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-20 bg-logos-primary text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
        <p className="text-xl mb-8 text-purple-100 max-w-3xl mx-auto">
          Join hundreds of businesses in Uganda who trust LogosAfrica for their digital needs. 
          Get started today and take your business to the next level.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-logos-accent hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105">
            Get Free Consultation
          </Button>
          <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-logos-primary px-8 py-4 text-lg font-semibold transition-all duration-300">
            Call Us Now
          </Button>
        </div>
      </div>
    </section>
  );
}
