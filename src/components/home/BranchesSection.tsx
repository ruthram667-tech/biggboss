import { MapPin, Phone, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import { BRANCHES } from '@/lib/constants';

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
          src={`https://maps.google.com/maps?q=${BRANCHES[0].lat},${BRANCHES[0].lng}&output=embed`}
          title="BIGG BOSS Menswear Branches - Batlagundu, Tamil Nadu"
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
