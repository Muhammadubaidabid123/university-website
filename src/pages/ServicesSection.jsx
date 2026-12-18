import { 
  Megaphone, 
  Target, 
  UserCheck, 
  Settings, 
  TrendingUp, 
  MessageSquareText, 
  ArrowRight,
  Check 
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ServicesSection = () => {
  
  const services = [
    {
      icon: Megaphone,
      title: "Facebook Lead Ads",
      description: "Capture high-intent customer details directly within Facebook using frictionless, pre-filled instant forms.",
      features: ["Instant Form Design", "Custom Lead Questions", "Real-time CRM Sync"]
    },
    {
      icon: UserCheck,
      title: "Lead Generation",
      description: "End-to-end B2B and B2C lead pipelines crafted to keep your sales team packed with high-converting prospects.",
      features: ["Verified Contact Data", "High Intent Filtering", "Scalable Daily Volume"]
    },
    {
      icon: Target,
      title: "Targeted Audience",
      description: "Reach the exact buyers most likely to convert using deep demographic, behavioral, and interest-based profiling.",
      features: ["Custom & Lookalike Audiences", "Competitor Research", "Buyer Persona Mapping"]
    },
    {
      icon: Settings,
      title: "Ad Campaign Setup",
      description: "Complete technical setup including Business Manager configuration, Pixel/API integration, and ad creative building.",
      features: ["Ad Creative & Copywriting", "Technical Pixel Tracking", "A/B Split Testing"]
    },
    {
      icon: TrendingUp,
      title: "Optimization",
      description: "Continuous daily tweaking of bids, audiences, and ad copies to drive down your Cost Per Lead (CPL).",
      features: ["Daily Bid Management", "Ad Fatigue Prevention", "ROI & CPL Tracking"]
    },
    {
      icon: MessageSquareText,
      title: "Consultation",
      description: "One-on-one strategic sessions to evaluate your current acquisition funnels and build a roadmap for growth.",
      features: ["Funnel Audit", "Growth Strategy Blueprint", "Actionable Performance Insights"]
    }
  ];

  return (
    <div>
      <Navbar />
    <section className="w-full bg-[#f8fafc] py-16 px-6 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* --- HEADER SECTION --- */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-wider block">
            OUR SERVICES
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            High-Impact Solutions for <br />
            <span className="text-blue-600">Business Growth</span>
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            From audience targeting to campaign optimization, we provide end-to-end lead generation services to scale your business.
          </p>
        </div>

        {/* --- 6 SERVICES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <IconComponent size={24} />
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                      <div className="w-4 h-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                        <Check size={10} strokeWidth={3} />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* --- BOTTOM CALL-TO-ACTION BANNER --- */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">Ready to Scale Your Lead Pipeline?</h3>
            <p className="text-xs md:text-sm text-slate-400 max-w-xl">
              Book a consultation today to discover how our tailored Facebook Lead Ad strategies can boost your sales.
            </p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg hover:shadow-blue-500/25 transition-all flex items-center gap-2 shrink-0">
            <span>Get Started Now</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
     <Footer />
    </div>
  );
};

export default ServicesSection;