import { MapPin, Phone, Clock, ExternalLink, MessageCircle } from 'lucide-react';

interface Branch {
  name: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
  whatsapp: string;
}

const BRANCHES: Branch[] = [
  {
    name: 'Periyakulam',
    address: 'Main Road, Periyakulam, Theni District, TN 625601',
    phone: '+91 98765 43210',
    hours: '10AM-9PM',
    mapUrl: 'https://maps.google.com/?q=Main+Road+Periyakulam+Theni+District+TN+625601',
    whatsapp: 'https://wa.me/919876543210',
  },
  {
    name: 'Bodi',
    address: 'Bazaar Street, Bodi, Theni District, TN 625513',
    phone: '+91 98765 43211',
    hours: '10AM-9PM',
    mapUrl: 'https://maps.google.com/?q=Bazaar+Street+Bodi+Theni+District+TN+625513',
    whatsapp: 'https://wa.me/919876543211',
  },
  {
    name: 'Batlagundu',
    address: 'Main Road, Batlagundu, Dindigul District, TN 624202',
    phone: '+91 98765 43212',
    hours: '10AM-9PM',
    mapUrl: 'https://maps.google.com/?q=Main+Road+Batlagundu+Dindigul+District+TN+624202',
    whatsapp: 'https://wa.me/919876543212',
  },
  {
    name: 'Aandipatti',
    address: 'Bus Stand Road, Aandipatti, Theni District, TN 625512',
    phone: '+91 98765 43213',
    hours: '10AM-9PM',
    mapUrl: 'https://maps.google.com/?q=Bus+Stand+Road+Aandipatti+Theni+District+TN+625512',
    whatsapp: 'https://wa.me/919876543213',
  },
  {
    name: 'Chinnamanur',
    address: 'Main Bazaar, Chinnamanur, Theni District, TN 625515',
    phone: '+91 98765 43214',
    hours: '10AM-9PM',
    mapUrl: 'https://maps.google.com/?q=Main+Bazaar+Chinnamanur+Theni+District+TN+625515',
    whatsapp: 'https://wa.me/919876543214',
  },
  {
    name: 'Theni',
    address: 'Anna Nagar, Theni, TN 625531',
    phone: '+91 98765 43215',
    hours: '10AM-9PM',
    mapUrl: 'https://maps.google.com/?q=Anna+Nagar+Theni+TN+625531',
    whatsapp: 'https://wa.me/919876543215',
  },
];

export function BranchesSection() {
  return (
    <section id="branches" className="bg-[#F5F5F5] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center uppercase mb-2 text-[#1C1C1E]">
          OUR 6 BRANCHES
        </h2>
        <p className="text-gray-500 text-center mb-4">
          Visit us at any of our stores across Tamil Nadu
        </p>
        <div className="w-20 h-1 bg-[#E2A93B] mx-auto mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANCHES.map((branch) => (
            <div
              key={branch.name}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-bold text-[#1C1C1E] mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#E2A93B] shrink-0" />
                  <span>{branch.name}</span>
                </h3>

                <p className="text-sm text-gray-600 mb-2 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </p>

                <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                  <span>{branch.phone}</span>
                </p>

                <p className="text-sm text-gray-600 mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                  <span>{branch.hours}</span>
                </p>
              </div>

              <div className="flex gap-3">
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1C1C1E] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#E2A93B] transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={branch.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <iframe
          src="https://maps.google.com/maps?q=Theni+District+Tamil+Nadu&output=embed"
          title="BIGG BOSS Menswear Branches - Theni District, Tamil Nadu"
          width="100%"
          height="400"
          className="w-full h-[400px] rounded-xl mt-12 border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}

export default BranchesSection;
