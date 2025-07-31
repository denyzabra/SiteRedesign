import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Margaret Kisakye",
    title: "CEO, Tech Solutions Uganda",
    content: "LogosAfrica transformed our online presence completely. Their professional approach and technical expertise helped us reach more customers than ever before.",
    initials: "MK"
  },
  {
    name: "James Mugisha", 
    title: "Director, Kampala Enterprises",
    content: "Excellent service! They delivered our website on time and provided outstanding support. Their hosting service is reliable and fast.",
    initials: "JM"
  },
  {
    name: "Sarah Nakato",
    title: "Founder, Creative Designs", 
    content: "Professional team with great expertise. They helped us establish a strong online presence and our business has grown significantly.",
    initials: "SN"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600">Trusted by businesses across Uganda</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-6">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-logos-primary rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">{testimonial.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
