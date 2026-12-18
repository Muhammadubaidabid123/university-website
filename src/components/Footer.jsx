import React from 'react';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { CiLinkedin } from "react-icons/ci";
import { useState } from 'react';
import axios from 'axios';
import Growth from '../assets/Growth.png';

import {  
  Mail, 
  ChevronRight, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  ArrowUp, 
  Form
} from 'lucide-react';

// Aap ki image ka import
import { NavLink } from 'react-router-dom';
const Footer = () => {

  const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', msg: '' });

  const [formData, setFormData] = useState({
      email_address: '',
    });

     const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 
  const footLinkStyles = ({ isActive }) =>
  isActive
    ? "text-blue-600 flex border-blue-600  font-semibold transition items-center gap-2"
    : "hover:text-blue-600 flex font-semibold transition text-slate-400 items-center gap-2";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

   const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    // Direct Django API Endpoint par POST request bheji
    const res = await axios.post('http://127.0.0.1:8000/api/onlyemail/', formData);

    // Success alert show kiya aur form reset kar diya
    setStatus({ type: 'success', msg: 'subscribed' });
    setFormData({ email_address: ''});

  } catch (err) {
    // Connection fail hone par error pakda
    setStatus({ type: 'error', msg: ' not subscribed' });
  } finally {
    setLoading(false);
  }
};

  return (
    <div className='pt-8'>
    <footer className="w-full bg-[#03152d] text-slate-300 pt-16 pb-8 px-6 md:px-16 sm:w-auto font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* --- TOP SECTION: 5 COLUMNS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand Info & Socials */}
          <div className="lg:col-span-1">
            {/* Logo Custom Image */}
            <div className="flex items-center gap-2 mb-4">
              <img 
                src={Growth} 
                alt="Logo" 
                className="h-10 w-auto object-contain" 
              />
            </div>
            
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              We help businesses generate high quality leads using Facebook Lead Ads that convert and grow your sales.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full border border-slate-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 text-slate-300 hover:text-white transition-all">
                <FaFacebookF size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-slate-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 text-slate-300 hover:text-white transition-all">
                <FaInstagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-slate-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 text-slate-300 hover:text-white transition-all">
                <CiLinkedin size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-slate-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 text-slate-300 hover:text-white transition-all">
                <Mail size={16} />
              </a>
            </div>
          </div>

         

          {/* Column 3: Our Services */}
          
          <div >
            <h3 className="text-white font-bold text-base mb-4 relative inline-block">
              Our Services
              <span className="block w-6 h-0.5 bg-blue-600 mt-1"></span>
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {['Facebook Lead Ads', 'Lead Generation', 'Targeted Audience', 'Ad Campaign Setup', 'Optimization', 'Consultation'].map((item, idx) => (
                <li key={idx}>
                  <a href="#" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                    <ChevronRight size={14} className="text-blue-500" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
         {/* Column 4: Resources */}
<div>
  <h3 className="text-white font-bold text-base mb-4 relative inline-block">
    Resources
    <span className="block w-6 h-0.5 bg-blue-600 mt-1"></span>
  </h3>

  <ul className="space-y-3 text-sm text-slate-400">
    <li>
      <NavLink
        to="/privacy-policy"
        className={footLinkStyles}
        
      >
                <ChevronRight size={14} className="text-blue-500 " />

        Privacy Policy
      </NavLink>
    </li>

    <li>
      <NavLink
        to="/terms"
        className={footLinkStyles}
      >
        <ChevronRight size={14} className="text-blue-500 " />
        Terms & Conditions
      </NavLink>
    </li>
  </ul>
</div>

          {/* Column 5: Get In Touch */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 relative inline-block">
              Get In Touch
              <span className="block w-6 h-0.5 bg-blue-600 mt-1"></span>
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0">
                  <Mail size={16} />
                </div>
                <span className="break-all">leadgenexpert@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0">
                  <Mail size={16} />
                </div>
                <span className="break-all">marketingleads@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0">
                  <Phone size={16} />
                </div>
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0">
                  <MapPin size={16} />
                </div>
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
          </div>

        </div>

        {/* --- MIDDLE SECTION: NEWSLETTER BANNER --- */}
        <div className="py-8 border-t border-slate-800/80 my-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Box: Subscribe */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-lg">
                <Mail size={26} />
              </div>
              <div className="flex-1 w-full text-center sm:text-left">
                <h4 className="text-white font-bold text-base">Subscribe to Our Newsletter</h4>
                <p className="text-xs text-slate-400 mb-3 sm:mb-0">
                  Get tips & updates on lead generation straight to your inbox.
                </p>
                
              </div>
              <form className=" w-full sm:w-auto  items-center" onSubmit={handleSubmit}>
                {status.msg && (
        <div className={`rounded-lg mb-1 justify-center text-sm flex font-medium ${
          status.type === 'success' ? ' text-green-700' : 'text-red-700'
        }`}>
          {status.msg}
        </div >
      )}
                <input 
                  
                  name='email_address'
                  type="email"
                  value={formData.email_address}
                  onChange={handleChange}
                  placeholder="Enter your email address" 
                  className="bg-[#020d1c] border border-slate-700/80 rounded-l-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 w-full sm:w-60"
                />
                <button
                

                  disabled={loading}
                  type='submit'
                  
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-r-lg transition-colors shrink-0">
                           

                     Subscribe
                </button>
              </form>
            </div>

            {/* Right Box: Privacy */}
            <div className="lg:col-span-5 flex items-center gap-4 sm:pl-8 sm:border-l border-slate-800">
              <div className="w-12 h-12 rounded-full bg-blue-600/20 text-blue-500 flex items-center justify-center shrink-0">
                <ShieldCheck size={26} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">We Respect Your Privacy</h4>
                <p className="text-xs text-slate-400">
                  Your information is safe with us. We never share your data.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* --- BOTTOM SECTION: COPYRIGHT & SCROLL TOP --- */}
        <div className="pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>© 2024 LeadGenPro. All Rights Reserved.</span>
            <span className="hidden sm:inline">|</span>
            <span>Made with <span className="text-blue-500">💙</span> for your business growth.</span>
          </div>

          {/* Scroll to Top Button */}
          <button 
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full bg-slate-800/80 border border-slate-700/80 hover:bg-blue-600 text-blue-400 hover:text-white flex items-center justify-center transition-all"
          >
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
    </div>
  );
};

export default Footer;