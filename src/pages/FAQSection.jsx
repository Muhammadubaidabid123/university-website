import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);


  const faqs = [
    {
      question: "How do Facebook Lead Ads work for my business?",
      answer: "Facebook Lead Ads capture user contact information directly within the Facebook platform using pre-filled forms. When a user clicks your ad, their details (like name, email, and phone number) are automatically populated, making it effortless for them to submit."
    },
    {
      question: "How long does it take to start receiving leads?",
      answer: "Once the ad campaign strategy is finalized, creative assets are built, and lead forms are approved by Facebook, your campaign goes live. You can start receiving leads within 24 to 48 hours of campaign launch."
    },
    {
      question: "How do I receive the leads generated from campaigns?",
      answer: "We set up real-time delivery system for your leads. You can receive leads directly in your email inbox, a connected Google Sheet, or synchronized automatically with your CRM platform (like HubSpot, Salesforce, etc.)."
    },
    {
      question: "How do you ensure the leads are high quality?",
      answer: "We implement custom screening questions inside the instant lead forms and target specific high-intent demographics and lookalike audiences. This filters out casual browsers and ensures only interested buyers reach you."
    },
    {
      question: "What is your typical Cost Per Lead (CPL)?",
      answer: "Cost Per Lead varies depending on your target industry, geographic location, and audience competition. During our initial setup, we perform optimization to keep your CPL as low as possible while maintaining top lead quality."
    },
    {
      question: "Can you help optimize existing inactive campaigns?",
      answer: "Yes, we offer audit and optimization services. We evaluate your existing audiences, ad copy, creative designs, and lead forms to restructure your setup for higher conversion rates."
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
        <Navbar />

    <section className="w-full bg-[#f8fafc] py-16 px-6 md:px-16 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* --- HEADER SECTION --- */}
        <div className="text-center space-y-4">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-wider block">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Have Questions? <span className="text-blue-600">We Have Answers</span>
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Everything you need to know about our lead generation process, setup times, and campaign delivery.
          </p>
        </div>

        {/* --- FAQ ACCORDION LIST --- */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                      <HelpCircle size={18} />
                    </div>
                    <span className="font-bold text-slate-900 text-sm md:text-base">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-full bg-slate-50 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-blue-50 text-blue-600' : ''}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-xs md:text-sm text-slate-500 leading-relaxed border-t border-slate-50 ml-11">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* --- BOTTOM SUPPORT BOX --- */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <MessageCircle size={22} />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Still have questions?</h4>
              <p className="text-xs text-slate-500">We're here to help you get started with your leads.</p>
            </div>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-md shrink-0">
            Contact Support
          </button>
        </div>

      </div>
    </section>
     <Footer />
    </div>
  );
};

export default FAQSection;