import { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  User, 
  FileText, 
  PenTool, 
  Send, 
  Users, 
  MessageCircle, 
  PhoneCall 
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
// import axios from 'axios';


const ContactSection = () => {
  const [formData, setFormData] = useState({
    your_name: '',
    your_email: '',
    subject: '',
    phone_number: '',
    your_message: ''
  });

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', msg: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);

//   try {
//     // Direct Django API Endpoint par POST request bheji
//     const res = await axios.post('http://127.0.0.1:8000/api/contact/', formData);

//     // Success alert show kiya aur form reset kar diya
//     setStatus({ type: 'success', msg: 'Form submit!' });
//     setFormData({ your_name: '', your_email: '', phone_number: '', subject: '', your_message: '' });

//   } catch (err) {
//     // Connection fail hone par error pakda
//     setStatus({ type: 'error', msg: 'form not submit' });
//   } finally {
//     setLoading(false);
//   }
// };

  return (
    <div>
        <Navbar />

    <section className="w-full bg-[#f8fafc] py-16 px-6 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* --- MAIN GRID (Left Text & Info Cards, Right Form) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT SIDE (7 Columns) */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Top Subheading & Heading */}
            <div>
              <span className="text-blue-600 font-bold text-xs uppercase tracking-wider block mb-2">
                CONTACT US
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
                Let's Grow Your <br />
                <span className="text-blue-600">Business</span> Together
              </h1>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xl">
                Have a question or want to start your lead generation journey? We're here to help. Reach out to us and we'll get back to you as soon as possible.
              </p>
            </div>

            {/* 4 Info Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1: Email Us */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Mail size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Email Us</h3>
                  <p className="text-xs text-slate-500 leading-snug">leadgenexpert@gmail.com</p>
                  <p className="text-xs text-slate-500 leading-snug">marketingleads@gmail.com</p>
                </div>
              </div>

              {/* Card 2: Call Us */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Phone size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Call Us</h3>
                  <p className="text-xs text-slate-500 leading-snug">+92 300 1234567</p>
                  <p className="text-[11px] text-slate-400 mt-1">Mon - Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>

              {/* Card 3: Location */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Location</h3>
                  <p className="text-xs text-slate-500 leading-snug">Karachi, Pakistan</p>
                  <p className="text-[11px] text-slate-400 mt-1">Serving clients worldwide</p>
                </div>
              </div>

              {/* Card 4: Response Time */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Response Time</h3>
                  <p className="text-xs text-slate-500 leading-snug">We usually reply within</p>
                  <p className="text-xs text-slate-500 leading-snug">1-2 business hours</p>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE (5 Columns - Form) */}
          <div className="lg:col-span-6 bg-white p-8 rounded-2xl border border-slate-100 shadow-xl">
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Send Us a Message</h2>
            <p className="text-xs text-slate-500 mb-6">
              Fill out the form below and we'll get back to you.
            </p>
             {/* Alert Message Box */}
      {status.msg && (
        <div className={`p-3 rounded-lg mb-4 text-sm font-medium ${
          status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {status.msg}
        </div>
      )}

            {/* <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type="text"
                    name="your_name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 text-xs text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50/30"
                    required
                  />
                </div>

                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type="email"
                    name="your_email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 text-xs text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50/30"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <FileText size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 text-xs text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50/30"
                />
              </div>

              {/* Phone Number */}
              <div className="relative">
                <Phone size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="tel"
                  name="phone_number"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 text-xs text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50/30"
                />
              </div>

              {/* Your Message */}
              <div className="relative">
                <PenTool size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                <textarea
                  name="your_message"
                  rows={4}
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 text-xs text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-slate-50/30 resize-none"
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                disabled={loading}
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm shadow-md mt-2"
              >
                  {loading ? 'Submitting...' : 'Get My Free Leads Strategy'}

                <Send size={16} />
                <span>Send Message</span>
              </button>

            {/* </form> */} */
          </div>

        </div>

        {/* --- BOTTOM BANNER: DIRECT CHAT CTA --- */}
        <div className="bg-[#03152d] text-white p-6 md:p-8 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          
          {/* Left Side: Icon & Info */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0 text-slate-300">
              <Users size={22} />
            </div>
            <div>
              <h3 className="font-bold text-base md:text-lg">Prefer to chat directly?</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                You can chat with us directly on Messenger or WhatsApp.
              </p>
            </div>
          </div>

          {/* Right Side: Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Messenger Button */}
            <a
              href="#"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 text-xs transition-colors shadow-sm"
            >
              <MessageCircle size={16} />
              <span>Message Us on Messenger</span>
            </a>

            {/* WhatsApp Button */}
            <a
              href="#"
              className="w-full sm:w-auto bg-[#10b981] hover:bg-[#059669] text-white font-medium px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 text-xs transition-colors shadow-sm"
            >
              <PhoneCall size={16} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

        </div>

      </div>
    </section>
     <Footer />
    </div>
  );
};

export default ContactSection;