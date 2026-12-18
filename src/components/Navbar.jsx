import React from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import RollingNavLink from './RollingNavLink'; // Animated link component import
import Growth from '../assets/Growth.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkStyles = ({ isActive }) =>
  isActive
    ? "text-blue-600 border-b-2 border-blue-600 pb-1 font-semibold transition"
    : "hover:text-blue-600 pb-1 font-semibold transition text-slate-700";

  return (

    
    <header className="w-full font-sans">
      {/* Top Bar */}
    

      {/* Main Navbar */}
      <nav className="bg-white py-3 px-4 flex items-center justify-between shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          {/* Funnel Icon Placeholder / SVG */}
          <div className="w-14 h-12 rounded-lg flex items-center justify-center font-bold text-xl">
            <img 
      src={Growth}
      alt="Visible Leads Logo" className="h-full w-auto object-contain rounded-full" 
    />
          </div>
          <div className='pr-4'>
            <h1 className="text-sm md:text-xl pt-2 font-bold text-slate-900 leading-none">
              Growth<span className="text-blue-600">Leads</span>
            </h1>
            <p className="text-[10px] text-slate-500 font-medium mt-0.5">
              Leads that grow your business
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        {/* Desktop Navigation Links */}
<div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
  <RollingNavLink text="Home" to="/" end={true} />
  <RollingNavLink text="Services" to="/services" />
  <RollingNavLink text="How It Works" to="/how-it-works" />
  <RollingNavLink text="About Us" to="/about" />
  <RollingNavLink text="FAQ" to="/faq" />
  <RollingNavLink text="Contact" to="/contact" />
</div>
        {/* Action Buttons */}
        <div className="hidden md:flex  items-center gap-3">
          <a
            href="#"
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-sm transition"
          >
            <MessageCircle size={15} />
            Message Us
          </a>
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noreferrer"
            className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-sm transition"
          >
            <Phone size={15} />
            WhatsApp
          </a>
        </div>
        <button 
  onClick={() => setIsOpen(!isOpen)} 
  className="md:hidden text-slate-800 p-2 focus:outline-none"
>
  {isOpen ? <X size={26} /> : <Menu size={26} />}
</button>

        
      </nav>
      {/* Mobile Menu Dropdown */}
{isOpen && (
  <div className="md:hidden bg-white border-b border-slate-200 px-6 py-6 flex flex-col gap-4 shadow-xl">
    {/* Navigation Links */}
    <NavLink to="/" onClick={() => setIsOpen(false)} className="text-slate-700 font-semibold text-base hover:text-blue-600 transition">
      Home
    </NavLink>
    <NavLink to="/services" onClick={() => setIsOpen(false)} className="text-slate-700 font-semibold text-base hover:text-blue-600 transition">
      Services
    </NavLink>
    <NavLink to="/how-it-works" onClick={() => setIsOpen(false)} className="text-slate-700 font-semibold text-base hover:text-blue-600 transition">
      How It Works
    </NavLink>
    <NavLink to="/about" onClick={() => setIsOpen(false)} className="text-slate-700 font-semibold text-base hover:text-blue-600 transition">
      About Us
    </NavLink>
    <NavLink to="/faq" onClick={() => setIsOpen(false)} className="text-slate-700 font-semibold text-base hover:text-blue-600 transition">
      FAQ
    </NavLink>
    <NavLink to="/contact" onClick={() => setIsOpen(false)} className="text-slate-700 font-semibold text-base hover:text-blue-600 transition">
      Contact
    </NavLink>

    {/* Mobile Buttons */}
    <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
      <a href="#" className="bg-blue-600 text-white text-sm font-bold py-3 rounded-lg flex items-center justify-center gap-2 shadow-sm">
        <MessageCircle size={16} /> Message Us
      </a>
      <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer" className="bg-emerald-500 text-white text-sm font-bold py-3 rounded-lg flex items-center justify-center gap-2 shadow-sm">
        <Phone size={16} /> WhatsApp
      </a>
    </div>
  </div>
)}
    </header>
  );
};

export default Navbar;