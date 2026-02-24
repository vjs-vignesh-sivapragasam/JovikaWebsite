import { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'HOME', href: '#home' },
    {
      label: 'COMPANY',
      href: '#company',
      dropdown: ['About Us', 'Our Team', 'Why Choose Us']
    },
    {
      label: 'WHAT WE DO',
      href: '#services',
      dropdown: ['Architecture Design', 'Interior Design', 'Project Management', 'Home Décor']
    },
    {
      label: 'PRODUCTS',
      href: '#products',
      dropdown: ['Modular Kitchen', 'Wardrobes', 'Furniture', 'Lighting']
    },
    { label: 'OFFERS', href: '#offers' },
    { label: 'GALLERY', href: '#gallery' },
    {
      label: 'LOCATIONS',
      href: '#locations',
      dropdown: ['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad']
    },
    { label: 'BLOGS', href: '#blogs' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="bg-slate-950 text-white py-2 px-4 text-xs md:text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4 overflow-x-auto">
            <span>BENGALURU</span>
            <span className="hidden sm:inline">KERALA</span>
            <span className="hidden sm:inline">CHENNAI</span>
            <span className="hidden md:inline">COIMBATORE</span>
            <span className="hidden md:inline">MANGALURU</span>
            <span className="hidden lg:inline">NAGERCOIL</span>
            <span className="hidden lg:inline">MYSORE</span>
            <span className="hidden lg:inline">HYDERABAD</span>
          </div>
          <button className="flex items-center gap-2 bg-emerald-600 px-4 py-1 rounded-full hover:bg-emerald-700 transition-colors">
            <Phone size={14} />
            <span>CALL NOW</span>
          </button>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-white text-2xl font-bold tracking-wider">
            ARCHIHOME
          </div>

          <div className="hidden lg:flex items-center gap-6">
            {menuItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="text-white text-sm font-medium hover:text-amber-400 transition-colors flex items-center gap-1"
                >
                  {item.label}
                  {item.dropdown && <ChevronDown size={14} />}
                </a>
                {item.dropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl py-2 min-w-[200px] animate-fadeIn">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem}
                        href="#"
                        className="block px-4 py-2 text-slate-700 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-slate-800 rounded-lg p-4 animate-slideDown">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-3 text-white border-b border-slate-700 last:border-0 hover:text-amber-400 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
