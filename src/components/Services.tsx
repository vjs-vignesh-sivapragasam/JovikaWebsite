import { Building2, Palette, ClipboardCheck, Home } from 'lucide-react';

const Services = () => {
  const services = [
    {
      number: '1',
      icon: Building2,
      title: 'Architecture Design Consultancy',
      description: 'Innovative architectural planning that balances aesthetics, function, and sustainability',
      color: 'from-rose-100 to-rose-200'
    },
    {
      number: '2',
      icon: Palette,
      title: 'Interior Design Consultancy',
      description: 'Transforming interiors with creative layouts, moodboards, and personalized solutions that reflect your lifestyle',
      color: 'from-rose-100 to-rose-200'
    },
    {
      number: '3',
      icon: ClipboardCheck,
      title: 'Project Management Consultancy (PMC) Services',
      description: 'End-to-end project management ensuring smooth execution, timely delivery, and uncompromised quality',
      color: 'from-rose-100 to-rose-200'
    },
    {
      number: '4',
      icon: Home,
      title: 'Handcrafted Home Décor',
      description: 'Unique, artisanal pieces curated to add charm, warmth, and individuality to your space',
      color: 'from-rose-100 to-rose-200'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-16">
          Services We Offer
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-3xl font-bold text-rose-800">{service.number}</span>
                </div>

                <div className="w-16 h-16 mx-auto mb-6 text-slate-700 group-hover:text-amber-600 transition-colors">
                  <service.icon size={64} strokeWidth={1.5} />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-4 text-center min-h-[60px]">
                  {service.title}
                </h3>

                <p className="text-slate-600 text-center leading-relaxed">
                  {service.description}
                </p>
              </div>

              {index < services.length - 1 && (
                <div className="hidden lg:block absolute top-10 -right-4 w-8 h-0.5 bg-gradient-to-r from-rose-300 to-transparent"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
