import { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  Database, 
  UserCheck, 
  FileText, 
  Mail 
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PrivacyPolicySection = () => {
  const [activeTab, setActiveTab] = useState('overview');

  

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
            LEGAL & PRIVACY
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Privacy <span className="text-blue-600">Policy</span>
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Last updated: September 1, 2026. Please read our privacy terms carefully to understand how we handle your data.
          </p>
        </div>

        {/* --- MAIN CONTENT CONTAINER --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDEBAR: Navigation Menu (4 Columns) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2 sticky top-8">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-3">
              Table of Contents
            </p>

            <button
              onClick={() => scrollToSection('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'overview' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ShieldCheck size={16} />
              <span>1. Overview</span>
            </button>

            <button
              onClick={() => scrollToSection('data-collection')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'data-collection' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Database size={16} />
              <span>2. Information We Collect</span>
            </button>

            <button
              onClick={() => scrollToSection('data-use')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'data-use' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Eye size={16} />
              <span>3. How We Use Your Data</span>
            </button>

            <button
              onClick={() => scrollToSection('data-protection')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'data-protection' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Lock size={16} />
              <span>4. Security & Storage</span>
            </button>

            <button
              onClick={() => scrollToSection('user-rights')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'user-rights' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <UserCheck size={16} />
              <span>5. Your Privacy Rights</span>
            </button>
          </div>

          {/* RIGHT SIDE: Detailed Content (8 Columns) */}
          <div className="lg:col-span-8 bg-white p-8 md:p-10 rounded-2xl border border-slate-100 shadow-sm space-y-10">
            
            {/* Section 1 */}
            <div id="overview" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <ShieldCheck size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">1. Overview</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                At LeadGenPro, we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy outlines how we collect, use, store, and safeguard data gathered through our Facebook Lead Ad services and website.
              </p>
            </div>

            {/* Section 2 */}
            <div id="data-collection" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Database size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">2. Information We Collect</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                When you submit forms on our website or interact with our Facebook Lead Campaigns, we may collect the following information:
              </p>
              <ul className="list-disc list-inside text-xs md:text-sm text-slate-600 space-y-2 pl-2">
                <li>Full Name and Contact Information (Email Address, Phone Number).</li>
                <li>Business Details (Company Name, Industry Type, Monthly Ad Budget).</li>
                <li>Technical Information (IP Address, Browser Type, Cookie Data).</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div id="data-use" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Eye size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">3. How We Use Your Data</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                We strictly use your collected information to provide and enhance our services. Specifically, your data is used to:
              </p>
              <ul className="list-disc list-inside text-xs md:text-sm text-slate-600 space-y-2 pl-2">
                <li>Deliver qualified business leads directly to your inbox or CRM.</li>
                <li>Optimize Facebook lead generation campaigns for better performance.</li>
                <li>Communicate critical updates, audit reports, and billing details.</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div id="data-protection" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Lock size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">4. Security & Storage</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                We implement strict administrative, technical, and physical security measures to prevent unauthorized access, alteration, or disclosure of your personal information. We do not sell or rent your personal data to third parties.
              </p>
            </div>

            {/* Section 5 */}
            <div id="user-rights" className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <UserCheck size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">5. Your Privacy Rights</h2>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                You have the right to request access to the personal data we hold about you, request corrections, or request deletion of your data at any time. If you wish to exercise your privacy rights, please contact our support team.
              </p>
            </div>

            {/* Contact Box inside Policy */}
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-600 text-white rounded-lg shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Questions about this policy?</h4>
                  <p className="text-[11px] text-slate-500">Reach out to privacy@leadgenpro.com</p>
                </div>
              </div>
              <button className="text-blue-600 font-bold text-xs hover:underline shrink-0">
                Contact Us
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

export default PrivacyPolicySection;