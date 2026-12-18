import { useState } from 'react';
import { 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  CreditCard, 
  ShieldAlert, 
  Scale, 
  HelpCircle 
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const TermsAndConditionsSection = () => {
  const [activeTab, setActiveTab] = useState('acceptance');

  

  const scrollToSection = (id) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
        <Navbar />
    
    <section className="w-full bg-[#f8fafc] py-16 px-6 md:px-16 font-sans">
        

      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* --- HEADER SECTION --- */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-wider block">
            LEGAL AGREEMENT
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Terms & <span className="text-blue-600">Conditions</span>
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Effective Date: September 1, 2026. Please review the terms governing our lead generation services and platform usage.
          </p>
        </div>

        {/* --- MAIN CONTENT CONTAINER --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDEBAR: Navigation Menu (4 Columns) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2 sticky top-8">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-3">
              Navigation
            </p>

            <button
              onClick={() => scrollToSection('acceptance')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'acceptance' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <CheckCircle size={16} />
              <span>1. Acceptance of Terms</span>
            </button>

            <button
              onClick={() => scrollToSection('services')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'services' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <FileText size={16} />
              <span>2. Scope of Services</span>
            </button>

            <button
              onClick={() => scrollToSection('payments')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'payments' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <CreditCard size={16} />
              <span>3. Payments & Billing</span>
            </button>

            <button
              onClick={() => scrollToSection('responsibilities')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'responsibilities' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <AlertCircle size={16} />
              <span>4. Client Responsibilities</span>
            </button>

            <button
              onClick={() => scrollToSection('limitation')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'limitation' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ShieldAlert size={16} />
              <span>5. Limitation of Liability</span>
            </button>

            <button
              onClick={() => scrollToSection('termination')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'termination' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Scale size={16} />
              <span>6. Termination & Governing Law</span>
            </button>
          </div>

          {/* RIGHT SIDE: Terms Content (8 Columns) */}
          <div className="lg:col-span-8 bg-white p-8 md:p-10 rounded-2xl border border-slate-100 shadow-sm space-y-10">
            
            {/* Clause 1 */}
            <div id="acceptance" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <CheckCircle size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                By accessing our website or contracting our Facebook Lead Generation services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you should discontinue use of our services immediately.
              </p>
            </div>

            {/* Clause 2 */}
            <div id="services" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <FileText size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">2. Scope of Services</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                We provide digital marketing, audience targeting, Facebook Lead Ad setup, and lead delivery automation. While we design campaigns to maximize high-intent leads, final sales conversion depends on the client’s internal sales process and response times.
              </p>
            </div>

            {/* Clause 3 */}
            <div id="payments" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <CreditCard size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">3. Payments & Billing</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                All management fees are billed upfront before campaign activation. Ad spend budget is paid directly to Meta (Facebook) unless agreed otherwise in writing. Setup and retainer fees are non-refundable once campaign assets are created and approved.
              </p>
            </div>

            {/* Clause 4 */}
            <div id="responsibilities" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <AlertCircle size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">4. Client Responsibilities</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                Clients must provide necessary access permissions (Facebook Business Manager, Ad Accounts, CRM integrations) in a timely manner. Clients are also responsible for ensuring their product/service offerings comply with Facebook Advertising Policies.
              </p>
            </div>

            {/* Clause 5 */}
            <div id="limitation" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <ShieldAlert size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">5. Limitation of Liability</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                We shall not be liable for campaign interruptions or account suspensions caused by Meta policy changes, payment failures on client ad accounts, or third-party CRM outages. Maximum liability shall not exceed the management fee paid for the relevant billing cycle.
              </p>
            </div>

            {/* Clause 6 */}
            <div id="termination" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Scale size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">6. Termination & Governing Law</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                Either party may terminate the monthly service contract with a 7-day written notice before the next billing cycle. These terms are governed by and construed in accordance with applicable business regulations.
              </p>
            </div>

            {/* Support Box */}
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-600 text-white rounded-lg shrink-0">
                  <HelpCircle size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Need clarification on terms?</h4>
                  <p className="text-[11px] text-slate-500">Contact legal@leadgenpro.com</p>
                </div>
              </div>
              <button className="text-blue-600 font-bold text-xs hover:underline shrink-0">
                Contact Legal
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
    <Footer />
    </div>

  );
};

export default TermsAndConditionsSection;