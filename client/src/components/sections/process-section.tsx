export default function ProcessSection() {
  const steps = [
    {
      number: "1",
      title: "Consultation",
      description: "We understand your business needs and goals to create the perfect digital solution."
    },
    {
      number: "2", 
      title: "Design & Development",
      description: "Our expert team creates and develops your custom solution with attention to every detail."
    },
    {
      number: "3",
      title: "Launch & Support", 
      description: "We launch your project and provide ongoing support to ensure continued success."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">How We Work</h2>
          <p className="text-xl text-gray-600">Our proven process ensures your success</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="text-center group">
              <div className="w-20 h-20 bg-logos-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-2xl font-bold">{step.number}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
