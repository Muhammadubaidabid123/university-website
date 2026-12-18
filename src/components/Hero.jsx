import React from 'react';
import { Target, Users, TrendingUp, ShieldCheck, Zap, Award } from 'lucide-react';
import ConsultForm from './ConsultForm';


const Hero = () => {
  return (
    <section className="w-full bg-slate-50/50 py-16 px-6 md:px-16">
  
       
      <div className="max-w-6xl mx-auto">

        

     <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

  {/* LEFT SIDE */}
  <div>

    {/* Top Badge */}
    <div className="inline-block bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md mb-6 shadow-sm">
      FACEBOOK LEAD ADS EXPERT
    </div>

    {/* Main Heading & Text */}
    <div className="max-w-2xl">

      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
        Get High Quality Leads with{" "}
        <span className="text-blue-600">
          Facebook Lead Ads
        </span>
      </h1>

      <p className="text-slate-600 text-base md:text-lg mb-8 leading-relaxed">
        We help businesses generate high quality leads using Facebook Lead Ads
        that convert and grow your sales.
      </p>

      {/* 3 Small Feature Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">

        {/* Feature 1 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shrink-0">
            <Target size={20} />
          </div>

          <span className="font-bold text-slate-800 text-sm leading-tight">
            Targeted
            <br />
            Audience
          </span>
        </div>

        {/* Feature 2 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shrink-0">
            <Users size={20} />
          </div>

          <span className="font-bold text-slate-800 text-sm leading-tight">
            High Quality
            <br />
            Leads
          </span>
        </div>

        {/* Feature 3 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shrink-0">
            <TrendingUp size={20} />
          </div>

          <span className="font-bold text-slate-800 text-sm leading-tight">
            Grow Your
            <br />
            Business
          </span>
        </div>


      </div>

    </div>

  </div>


  {/* RIGHT SIDE */}
  <div className="flex justify-center md:justify-end pb-14">
    <ConsultForm />
  </div>

</div>
</div>

        
        {/* --- Top Badge --- */}
        
       

        {/* --- Why Choose Us Section --- */}
        <div className="pt-8 border-t border-slate-200">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Why Choose Us?</h2>
            <div className="w-12 h-1 bg-blue-600 mx-auto mt-2 rounded-full"></div>
          </div>

          {/* 4 Feature Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                <Award size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Proven Results</h3>
                <p className="text-xs text-slate-500 leading-relaxed">We deliver real leads that increase your sales.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                <Target size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Targeted Leads</h3>
                <p className="text-xs text-slate-500 leading-relaxed">We target the right audience for your business.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Fast Delivery</h3>
                <p className="text-xs text-slate-500 leading-relaxed">Get leads quickly and improve your ROI.</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">100% Satisfaction</h3>
                <p className="text-xs text-slate-500 leading-relaxed">Your satisfaction is our top priority.</p>
              </div>
            </div>

          </div>

      </div>
    </section>
  );
};

export default Hero;



