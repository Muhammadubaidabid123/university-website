import { 
  Search, 
  Rocket, 
  TrendingUp, 
  Sliders, 
  CheckCircle2, 
  Users2, 
  BarChart, 
  ArrowRight,
  Database,
  Filter,
  Send
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HowItWorksSection = () => {
  return (
    <div>
      <Navbar />
    <section className="w-full bg-[#f8fafc] py-16 px-6 md:px-16 font-sans">

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* --- TOP SECTION (Text Left, Visual Illustration Right) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE: Text & Process Steps (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-blue-600 font-bold text-xs uppercase tracking-wider block mb-2">
                HOW IT WORKS
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
                Our Proven Framework for <br />
                <span className="text-blue-600">Generating Quality Leads</span>
              </h1>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-2xl">
                We take care of the entire end-to-end setup so you can focus on closing deals. From audience targeting to instant lead delivery, here is how we power your business growth.
              </p>
            </div>

            {/* 3 Steps Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              
              {/* Step 1 */}
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <Search size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">1. Target Audience</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We analyze your market to pinpoint high-intent prospects for maximum reach.
                </p>
              </div>

              {/* Step 2 */}
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <Rocket size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">2. Launch Ads</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Custom copy & high-converting Facebook lead forms created for your offer.
                </p>
              </div>

              {/* Step 3 */}
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <TrendingUp size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">3. Receive Leads</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Verified leads delivered directly to your inbox or CRM in real time.
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE: Custom Illustrated Graphic Visual (5 Columns) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md bg-white p-6 rounded-3xl shadow-xl border border-slate-100 space-y-6">
              
              {/* Top Graphic Banner */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Workflow Funnel
                </span>
              </div>

              {/* Visual Funnel Steps */}
              <div className="space-y-3 relative">
                
                {/* Visual Step 1 */}
                <div className="flex items-center justify-between bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                      <Filter size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">1. Audience Filter</h4>
                      <p className="text-[10px] text-slate-400">Demographics & Interests</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-400">100%</span>
                </div>

                <div className="flex justify-center text-blue-500 -my-1">
                  <ArrowRight size={14} className="rotate-90" />
                </div>

                {/* Visual Step 2 */}
                <div className="flex items-center justify-between bg-blue-50/60 p-3.5 rounded-xl border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-600 text-white rounded-lg shadow-sm">
                      <Send size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">2. Instant Lead Form</h4>
                      <p className="text-[10px] text-slate-500">Facebook Ad Campaign</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-600">High Intent</span>
                </div>

                <div className="flex justify-center text-blue-500 -my-1">
                  <ArrowRight size={14} className="rotate-90" />
                </div>

                {/* Visual Step 3 */}
                <div className="flex items-center justify-between bg-slate-900 text-white p-3.5 rounded-xl shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-500 text-white rounded-lg">
                      <Database size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold">3. Direct CRM Delivery</h4>
                      <p className="text-[10px] text-slate-400">Email / WhatsApp / Sheets</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full font-bold">
                    REAL-TIME
                  </span>
                </div>

              </div>

              {/* Bottom Metric Card */}
              <div className="pt-2 grid grid-cols-2 gap-3 border-t border-slate-100">
                <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100">
                  <p className="text-[10px] text-slate-400 font-medium">Avg. Response Time</p>
                  <p className="text-base font-extrabold text-slate-800">&lt; 5 Mins</p>
                </div>
                <div className="p-3 bg-blue-600 text-white rounded-xl text-center shadow-sm">
                  <p className="text-[10px] text-blue-100 font-medium">Lead Conversion</p>
                  <p className="text-base font-extrabold">+30% Boost</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* --- BOTTOM SECTION: WHY OUR WORKFLOW DELIVERS RESULTS --- */}
        <div className="pt-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Why Our Workflow Delivers Results</h2>
            <div className="w-10 h-0.5 bg-blue-600 mx-auto mt-2 rounded-full"></div>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                <Sliders size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Precise Filtering</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Custom qualifier questions to eliminate fake or unqualified inquiries.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">High Intent Forms</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Frictionless instant lead forms pre-filled by Facebook user data.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                <Users2 size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Real-Time Sync</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Automatic export to Google Sheets, Email alerts, or custom CRM.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                <BarChart size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Ongoing Scaling</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Daily monitoring to lower Cost-Per-Lead (CPL) and improve lead quality.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
     <Footer />
    </div>
  );
};

export default HowItWorksSection;