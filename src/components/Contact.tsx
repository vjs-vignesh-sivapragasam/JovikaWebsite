import { Phone, Mail, MapPin, MessageCircle, Instagram, Facebook, Linkedin, Youtube, Twitter } from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      detail: '+91 98765 43210',
      link: 'tel:+919876543210',
      color: 'bg-emerald-500'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      detail: '+91 98765 43210',
      link: 'https://wa.me/919876543210',
      color: 'bg-green-500'
    },
    {
      icon: Mail,
      title: 'Email',
      detail: 'info@archihome.com',
      link: 'mailto:info@archihome.com',
      color: 'bg-blue-500'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      detail: 'Bengaluru, Karnataka',
      link: '#',
      color: 'bg-red-500'
    }
  ];

  const socialMedia = [
    { icon: Instagram, link: 'https://instagram.com', color: 'hover:text-pink-500' },
    { icon: Facebook, link: 'https://facebook.com', color: 'hover:text-blue-600' },
    { icon: Linkedin, link: 'https://linkedin.com', color: 'hover:text-blue-700' },
    { icon: Youtube, link: 'https://youtube.com', color: 'hover:text-red-600' },
    { icon: Twitter, link: 'https://twitter.com', color: 'hover:text-sky-500' }
  ];

  const locations = [
    'Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad',
    'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Kochi',
    'Coimbatore', 'Mysore', 'Mangaluru', 'Nagercoil'
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-slate-600 text-lg">
            We're here to help bring your vision to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.link}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`${method.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <method.icon className="text-white" size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 text-center mb-2">
                {method.title}
              </h3>
              <p className="text-slate-600 text-center">
                {method.detail}
              </p>
            </a>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 md:p-12 text-white text-center mb-16">
          <h3 className="text-3xl font-bold mb-4">
            Follow Us on Social Media
          </h3>
          <p className="text-amber-100 mb-8 text-lg">
            Stay updated with our latest projects, design tips, and inspiration
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            {socialMedia.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-slate-700 w-14 h-14 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white">
          <h3 className="text-3xl font-bold text-center mb-8">
            Our Service Locations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {locations.map((location, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg p-4 text-center hover:bg-amber-600 transition-colors duration-300 cursor-pointer"
              >
                <p className="font-semibold">{location}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
