import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Bengaluru',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      text: 'ArchiHome transformed our dream into reality. Their attention to detail and professional approach made the entire construction process smooth and stress-free. Highly recommended!'
    },
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      text: 'The interior design team exceeded our expectations. They understood our vision perfectly and created a space that truly feels like home. Outstanding service from start to finish.'
    },
    {
      name: 'Amit Patel',
      location: 'Delhi',
      image: 'https://images.pexels.com/photos/2955376/pexels-photo-2955376.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      text: 'Excellent project management and quality construction. They delivered our home on time and within budget. The Premium Package was worth every rupee!'
    },
    {
      name: 'Meera Iyer',
      location: 'Chennai',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      text: 'Professional, reliable, and creative. ArchiHome handled everything from design to execution flawlessly. Our modern villa is now the talk of the neighborhood!'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-slate-300 text-lg">
            Real stories from homeowners who trusted us with their dreams
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-amber-500"
                />
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-slate-600">{testimonial.location}</p>
                </div>
                <Quote className="text-amber-500" size={32} />
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="fill-amber-500 text-amber-500" size={20} />
                ))}
              </div>

              <p className="text-slate-700 leading-relaxed">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-8 bg-white/10 backdrop-blur-md rounded-full px-8 py-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">500+</div>
              <div className="text-slate-300 text-sm">Happy Clients</div>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">750+</div>
              <div className="text-slate-300 text-sm">Projects Completed</div>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">15+</div>
              <div className="text-slate-300 text-sm">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
