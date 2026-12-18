import React from 'react';
import { 
  Target, 
  Eye, 
  Handshake, 
  Users, 
  ShieldCheck, 
  BarChart3, 
  Headphones 
} from 'lucide-react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const AboutSection = () => {
  return (
    <div>
      <Navbar />
    <section className="w-full bg-[#f8fafc] py-16 px-6 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* --- TOP SECTION (Left Content, Right Illustration) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE: Text & Mission/Vision/Commitment (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-blue-600 font-bold text-xs uppercase tracking-wider block mb-2">
                ABOUT US
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
                We Help Businesses <br />
                Grow with <span className="text-blue-600">Quality Leads</span>
              </h1>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-2xl">
                At LeadGenPro, we specialize in generating high-quality Facebook leads that help businesses connect with the right audience, increase engagement, and boost sales.
              </p>
            </div>

            {/* 3 Columns: Mission, Vision, Commitment */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              
              {/* Our Mission */}
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <Target size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Our Mission</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  To help businesses grow by delivering targeted and high-converting leads.
                </p>
              </div>

              {/* Our Vision */}
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <Eye size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Our Vision</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  To be a trusted global partner in lead generation and business growth.
                </p>
              </div>

              {/* Our Commitment */}
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <Handshake size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Our Commitment</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We are committed to quality, transparency, and delivering real results.
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE: Illustration Image (5 Columns) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img 
              src="https://img.freepik.com/free-vector/business-team-discussing-ideas-startup_74855-4388.jpg" 
              alt="Business Growth Illustration" 
              className="w-full max-w-md h-auto object-contain"
            />
          </div>

        </div>

        {/* --- BOTTOM SECTION: WHY CHOOSE US? --- */}
        <div className="pt-6">
          
          {/* Section Heading */}
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Why Choose Us?</h2>
            <div className="w-10 h-0.5 bg-blue-600 mx-auto mt-2 rounded-full"></div>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            
            {/* Card 1: Experienced Team */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                <Users size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Experienced Team</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Our team has expertise in Facebook Lead Ads and digital marketing.
                </p>
              </div>
            </div>

            {/* Card 2: Quality Leads */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Quality Leads</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We focus on real, active, and high-quality leads that convert.
                </p>
              </div>
            </div>

            {/* Card 3: Proven Results */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                <BarChart3 size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Proven Results</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We deliver measurable results that help your business grow.
                </p>
              </div>
            </div>

            {/* Card 4: Dedicated Support */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                <Headphones size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Dedicated Support</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We are always here to support you at every step.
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

export default AboutSection;