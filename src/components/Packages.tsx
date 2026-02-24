import { useState } from 'react';
import { Plus, Minus, Check } from 'lucide-react';

const Packages = () => {
  const [expandedPackage, setExpandedPackage] = useState<number | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const packages = [
    {
      name: 'BASIC PACKAGE',
      price: '1999',
      color: 'from-amber-400 to-amber-500',
      sections: [
        {
          title: 'Design',
          items: ['2D Floor Plans', 'Basic Elevation', 'Standard Material Selection']
        },
        {
          title: 'Project Management',
          items: ['Site Supervision', 'Progress Updates', 'Quality Checks']
        },
        {
          title: 'Structure',
          items: ['RCC Structure', 'Foundation Work', 'Structural Design']
        },
        {
          title: 'Bathroom & Plumbing',
          items: ['Standard Fixtures', 'Basic Tiles', 'Plumbing Work']
        },
        {
          title: 'Flooring',
          items: ['Vitrified Tiles', 'Standard Quality', 'Professional Installation']
        },
        {
          title: 'Kitchen & Dining',
          items: ['Modular Kitchen Base', 'Standard Counter', 'Basic Accessories']
        },
        {
          title: 'Door, Windows and Railing',
          items: ['UPVC Windows', 'Flush Doors', 'Standard Hardware']
        },
        {
          title: 'Painting',
          items: ['Premium Emulsion', 'Exterior Paint', 'Professional Finish']
        },
        {
          title: 'Electrical',
          items: ['Standard Wiring', 'Basic Switches', 'LED Lights']
        },
        {
          title: "What's Not Included",
          items: ['Furniture', 'AC Installation', 'Landscaping']
        }
      ]
    },
    {
      name: 'STANDARD PACKAGE',
      price: '2199',
      color: 'from-amber-400 to-amber-600',
      sections: [
        {
          title: 'Design',
          items: ['3D Design', 'Detailed Elevation', 'Premium Material Selection', 'Interior Design']
        },
        {
          title: 'Project Management',
          items: ['Dedicated Manager', 'Weekly Reports', 'Quality Assurance', 'Timeline Management']
        },
        {
          title: 'Structure',
          items: ['Enhanced RCC', 'Earthquake Resistant', 'Structural Engineering', 'Strong Foundation']
        },
        {
          title: 'Bathroom & Plumbing',
          items: ['Premium Fixtures', 'Designer Tiles', 'Hot Water System', 'Modern Fittings']
        },
        {
          title: 'Flooring',
          items: ['Premium Tiles', 'Wooden Flooring Options', 'Expert Installation', 'Anti-Skid Treatment']
        },
        {
          title: 'Kitchen & Dining',
          items: ['Modular Kitchen Premium', 'Granite Counter', 'Chimney & Hob', 'Storage Solutions']
        },
        {
          title: 'Door, Windows and Railing',
          items: ['Premium UPVC', 'Designer Doors', 'Quality Hardware', 'Safety Railings']
        },
        {
          title: 'Painting',
          items: ['Premium Paint', 'Texture Options', 'Weather Resistant', 'Professional Finish']
        },
        {
          title: 'Electrical',
          items: ['Premium Wiring', 'Modular Switches', 'Designer Lights', 'Power Backup Provisions']
        },
        {
          title: "What's Not Included",
          items: ['High-End Furniture', 'Smart Home Systems', 'Pool Construction']
        }
      ]
    },
    {
      name: 'PREMIUM PACKAGE',
      price: '2499',
      color: 'from-amber-500 to-amber-600',
      sections: [
        {
          title: 'Design',
          items: ['Complete 3D Walkthrough', 'Architectural Excellence', 'Luxury Materials', 'Custom Interior Design', 'Landscape Design']
        },
        {
          title: 'Project Management',
          items: ['Senior Project Manager', 'Daily Updates', 'Premium QC', 'Fast-Track Execution', 'Single Point Contact']
        },
        {
          title: 'Structure',
          items: ['Premium Grade RCC', 'Advanced Engineering', 'Seismic Design', 'Waterproofing', 'Extra Strong Foundation']
        },
        {
          title: 'Bathroom & Plumbing',
          items: ['Luxury Fixtures', 'Imported Tiles', 'Jacuzzi Ready', 'Premium Sanitary Ware', 'Designer Fittings']
        },
        {
          title: 'Flooring',
          items: ['Imported Tiles', 'Hardwood Flooring', 'Marble Options', 'Premium Installation', 'Anti-Skid Premium']
        },
        {
          title: 'Kitchen & Dining',
          items: ['Designer Kitchen', 'Quartz Counter', 'Premium Appliances', 'Wine Storage', 'Breakfast Counter']
        },
        {
          title: 'Door, Windows and Railing',
          items: ['Imported Windows', 'Luxury Doors', 'Premium Hardware', 'Designer Railings', 'Security Features']
        },
        {
          title: 'Painting',
          items: ['Luxury Paint Brands', 'Special Textures', 'Weather Shield', 'Anti-Fungal', 'Premium Finish']
        },
        {
          title: 'Electrical',
          items: ['Premium Wiring', 'Designer Switches', 'Luxury Lighting', 'Home Automation Ready', 'Generator Provision']
        },
        {
          title: "What's Not Included",
          items: ['Ultra-Luxury Furniture', 'Full Smart Automation', 'Swimming Pool']
        }
      ]
    },
    {
      name: 'ULTRA LUXURY',
      price: '2999',
      color: 'from-amber-600 to-amber-700',
      sections: [
        {
          title: 'Design',
          items: ['VR Experience', 'Celebrity Architect', 'Imported Materials', 'Bespoke Design', 'Complete Landscape', 'Custom Everything']
        },
        {
          title: 'Project Management',
          items: ['Executive PM', 'Real-Time Tracking', 'Ultra-Premium QC', 'Priority Execution', '24/7 Support', 'Concierge Service']
        },
        {
          title: 'Structure',
          items: ['Ultra-Premium RCC', 'International Standards', 'Advanced Seismic', 'Complete Waterproofing', 'Lifetime Warranty', 'Smart Structure']
        },
        {
          title: 'Bathroom & Plumbing',
          items: ['International Brands', 'Designer Tiles', 'Spa Features', 'Luxury Sanitary', 'Smart Controls', 'Steam Room Ready']
        },
        {
          title: 'Flooring',
          items: ['Italian Marble', 'Exotic Wood', 'Premium Stone', 'Luxury Installation', 'Heated Flooring Ready', 'Custom Inlays']
        },
        {
          title: 'Kitchen & Dining',
          items: ['Ultra-Luxury Kitchen', 'Imported Counter', 'Premium Appliances', 'Wine Cellar', 'Smart Kitchen', 'Pantry Design']
        },
        {
          title: 'Door, Windows and Railing',
          items: ['International Windows', 'Designer Doors', 'Luxury Hardware', 'Custom Railings', 'Smart Security', 'Automated Systems']
        },
        {
          title: 'Painting',
          items: ['International Brands', 'Luxury Finishes', 'Special Effects', 'Anti-Pollution', 'Lifetime Warranty', 'Custom Colors']
        },
        {
          title: 'Electrical',
          items: ['Smart Wiring', 'Luxury Controls', 'Architectural Lighting', 'Complete Automation', 'Solar Integration', 'EV Charging']
        },
        {
          title: "What's Not Included",
          items: ['Land Purchase', 'Legal Fees', 'Luxury Vehicles']
        }
      ]
    }
  ];

  const toggleSection = (packageIndex: number, sectionTitle: string) => {
    if (expandedPackage === packageIndex && expandedSection === sectionTitle) {
      setExpandedSection(null);
    } else {
      setExpandedPackage(packageIndex);
      setExpandedSection(sectionTitle);
    }
  };

  return (
    <section id="packages" className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-4">
          Our Home Construction Packages
        </h2>
        <p className="text-center text-slate-600 mb-16 text-lg">
          Choose the perfect package for your dream home
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
            >
              <div className={`bg-gradient-to-r ${pkg.color} text-white p-6 text-center`}>
                <h3 className="text-lg font-bold mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold">
                  ₹ {pkg.price}
                </div>
                <div className="text-sm mt-1">per sqft</div>
              </div>

              <div className="p-4">
                {pkg.sections.map((section, sectionIndex) => (
                  <div key={sectionIndex} className="border-b border-slate-200 last:border-0">
                    <button
                      onClick={() => toggleSection(index, section.title)}
                      className="w-full flex items-center justify-between py-3 text-left hover:bg-slate-50 transition-colors rounded"
                    >
                      <span className="font-semibold text-slate-800 text-sm">
                        {section.title}
                      </span>
                      {expandedPackage === index && expandedSection === section.title ? (
                        <Minus size={18} className="text-amber-600" />
                      ) : (
                        <Plus size={18} className="text-slate-400" />
                      )}
                    </button>
                    {expandedPackage === index && expandedSection === section.title && (
                      <div className="pb-3 pl-4 space-y-2 animate-fadeIn">
                        {section.items.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-start gap-2 text-sm text-slate-600">
                            <Check size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-4">
                <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg text-sm">
                  GET DETAILED SPECIFICATION
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-600">
            *T&C Apply. Prices may vary based on location and specific requirements.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Packages;
