import './index.css'
import { motion } from "motion/react"

import CallToActionCard from './components/CallToActionCard'
import { Routes, Route } from 'react-router-dom' // 1. Router components import kiye
import Navbar from './components/Navbar'
import Hero from './components/Hero'

import FAQSection from './pages/FAQSection'
import ServicesSection from './pages/ServicesSection'
import AboutSection from './pages/AboutSection'
import ContactSection from './pages/ContactSection'
import HowItWorksSection from './pages/HowItWorksSection'
import TermsAndConditionsSection from './pages/TermsAndConditionsSection'
import PrivacyPolicySection from './pages/PrivacyPolicySection'
import Footer from './components/Footer'
import Chatbot from './pages/Chatbot'


function App() {

  return (
  //   <div style={{
  //     // position: 'relative', 
  // overflow: 'hidden', 
  // width: '100%', 
  // minHeight: '4000px'}}>
  //   <motion.div className="Box" >
      


  //   </motion.div>
  //   </div>

          <Routes>
        Home Route (Root Path)
        <Route 
          path="/" 
          element={
            <>
              <Navbar />
              <Hero />
              <CallToActionCard />
              <Chatbot />
              <Footer />
            </>
          } 
        />

        <Route path="/services" element={<ServicesSection />} />
        <Route path="/faq" element={<FAQSection />} />
        <Route path="/privacy-policy" element={<PrivacyPolicySection />} />
        <Route path="/terms" element={<TermsAndConditionsSection />} />
        <Route path="/how-it-works" element={<HowItWorksSection />} />
        <Route path="/contact" element={<ContactSection />} />
        <Route path="/about" element={<AboutSection />} />
      </Routes>

        
  )
}

export default App
