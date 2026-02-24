import { Building2, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 size={32} className="text-amber-500" />
              <h3 className="text-2xl font-bold">ARCHIHOME</h3>
            </div>
            <p className="text-slate-400 mb-4">
              Creating dream homes with innovative architecture, stunning interiors, and flawless execution.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-400">
                <Phone size={16} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Mail size={16} />
                <span>info@archihome.com</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin size={16} />
                <span>Bengaluru, Karnataka</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-slate-400 hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-amber-500 transition-colors">Services</a></li>
              <li><a href="#packages" className="text-slate-400 hover:text-amber-500 transition-colors">Packages</a></li>
              <li><a href="#gallery" className="text-slate-400 hover:text-amber-500 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-amber-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Architecture Design</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Interior Design</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Project Management</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Home Décor</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Renovation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Locations</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Bengaluru</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Mumbai</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Delhi</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Chennai</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Hyderabad</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © {currentYear} ArchiHome. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Terms of Service</a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
