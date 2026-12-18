import React from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';

const CallToActionCard = () => {
  return (
    <div className="w-full max-w-6xl mx-auto bg-[#062046] text-white px-8 py-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
      
      {/* Left Heading */}
      <h2 className="text-xs md:text-xl font-medium tracking-tight text-center md:text-left">
        Let's Grow Your Business Together!
      </h2>

      {/* Right Action Buttons Container */}
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
        
        {/* Messenger Button */}
        <a
          href="#"
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl flex items-center justify-center gap-3 transition-colors text-sm shadow-md"
        >
          <MessageCircle size={20} className="fill-current text-blue-600 bg-white rounded-full p-0.5" />
          <span>Message Us on Messenger</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href="#"
          className="w-full sm:w-auto bg-[#10b981] hover:bg-[#059669] text-white font-semibold px-6 py-3 rounded-xl flex items-center justify-center gap-3 transition-colors text-sm shadow-md"
        >
          <PhoneCall size={20} className="fill-current text-[#10b981] bg-white rounded-full p-0.5" />
          <span>Chat on WhatsApp</span>
        </a>

      </div>

    </div>
  );
};

export default CallToActionCard;