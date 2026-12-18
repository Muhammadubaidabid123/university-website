import { useState } from 'react';
import { User, Mail, Phone, Globe, Pencil } from 'lucide-react';
import axios from 'axios';

const ConsultForm = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email_address: '',
    phone_number: '',
    business: '',
    description: ''
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    // Direct Django API Endpoint par POST request bheji
    const res = await axios.post('http://127.0.0.1:8000/api/customer/', formData);

    // Success alert show kiya aur form reset kar diya
    setStatus({ type: 'success', msg: 'Form submit!' });
    setFormData({ full_name: '', email_address: '', phone_number: '', business: '', description: '' });

  } catch (err) {
    // Connection fail hone par error pakda
    setStatus({ type: 'error', msg: 'form not submit' });
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 max-w-md w-full">
      <h2 className="text-2xl font-bold text-slate-900 mb-1">
        Get a Free Consultation
      </h2>
      <p className="text-slate-500 text-sm mb-6 pt-2">
        If you want a free offer fill out the form and we will get back to you.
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
        {/* Full Name */}
        <div className="relative flex items-center">
          <User className="absolute left-3.5 text-slate-400 w-5 h-5 pointer-events-none" />
          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
            required
          />
        </div>

        {/* Email Address */}
        <div className="relative flex items-center">
          <Mail className="absolute left-3.5 text-slate-400 w-5 h-5 pointer-events-none" />
          <input
            type="email_address"
            name="email_address"
            placeholder="Email Address"
            value={formData.email_address}
            onChange={handleChange}
            className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
            required
          />
        </div>

        {/* Phone Number */}
        <div className="relative flex items-center">
          <Phone className="absolute left-3.5 text-slate-400 w-5 h-5 pointer-events-none" />
          <input
            type="phone_number"
            name="phone_number"
            placeholder="Phone Number"
            value={formData.phone_number}
            onChange={handleChange}
            className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
            required
          />
        </div>

        {/* Business / Website */}
        <div className="relative flex items-center">
          <Globe className="absolute left-3.5 text-slate-400 w-5 h-5 pointer-events-none" />
          <input
            type="business"
            name="business"
            placeholder="Business / Website"
            value={formData.business}
            onChange={handleChange}
            className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
          />
        </div>

        {/* Tell us about your business */}
        <div className="relative flex items-start">
          <Pencil className="absolute left-3.5 top-3.5 text-slate-400 w-5 h-5 pointer-events-none" />
          <textarea
            name="description"
            rows="3"
            placeholder="Tell us about your business"
            value={formData.description}
            onChange={handleChange}
            className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition resize-y"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-lg shadow-md hover:shadow-lg transition duration-200 text-sm mt-2"
        >
         {loading ? 'Submitting...' : 'Get My Free Leads Strategy'}
        </button> */
      {/* </form> */}
    </div>
  );
};

export default ConsultForm;