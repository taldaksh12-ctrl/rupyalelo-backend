"use client"
import React, { useState, useEffect } from "react";
import Image from "next/image";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css"; 

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    Message: ""
  });
  const [consent, setConsent] = useState(false);
  const [loader, setLoader] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const isTextValid = 
      formData.name.trim() !== "" && 
      formData.email.trim() !== "" && 
      formData.Message.trim() !== "";
    const isPhoneValid = formData.phone ? isValidPhoneNumber(formData.phone) : false;
    setIsFormValid(isTextValid && isPhoneValid && consent);
  }, [formData, consent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (value) => {
    setFormData(prev => ({ ...prev, phone: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoader(true);

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    
  } catch {
    setStatus('error');
    setErrorMessage('Network error. Please try again.');
  }
    setTimeout(() => { // Simulating success for demo
       setLoader(false);
       setShowThanks(true);
       setFormData({ name: "", phone: "", email: "", Message: "" });
       setConsent(false);
    }, 1500);
  };

  return (
    <section className="bg-white py-12 md:py-20 lg:py-28">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* - grid-cols-1 for mobile, md:grid-cols-12 for desktop
            - items-center ensures vertical centering on desktop 
        */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* IMAGE COLUMN: 
              - order-1: Comes first on mobile
              - md:order-2: Moves to the right on desktop
          */}
          <div className="md:col-span-6 order-1 md:order-2 flex justify-center">
            <div className="w-full max-w-[450px] lg:max-w-full">
              <Image
                src="/Agrim.png"
                alt="Contact Us"
                width={1300}
                height={1300}
                priority
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* FORM COLUMN:
              - order-2: Comes second on mobile
              - md:order-1: Moves to the left on desktop
          */}
          <div className="md:col-span-6 order-2 md:order-1">
            <h2 className="text-5xl sm:text-6xl lg:text-8xl font-brok mb-5 leading-none text-black">
              CONTACT  US
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">User Name*</label>
                  <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
                
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Phone Number*</label>
                  <div className="px-4 py-3 rounded-lg border border-gray-200 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                    <PhoneInput
                      international
                      defaultCountry="IN"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className="phone-input-custom"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1  gap-4">
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Email address*</label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary outline-none"
                  />
                </div>
                {/* <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Select Service</label>
                  <select 
                    name="Project"
                    value={formData.Project}
                    onChange={handleChange} 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary outline-none bg-transparent"
                  >
                    <option value="">Choose service</option>
                    <option value="EdTech App">EdTech App</option>
                    <option value="eCommerce Apps">eCommerce Apps</option>
                    <option value="CRM Apps">CRM Apps</option>
                  </select>
                </div> */}
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Message</label>
                <textarea
                  name='Message'
                  rows="4"
                  value={formData.Message}
                  onChange={handleChange}
                  className='w-full border border-gray-200 px-4 py-3 rounded-lg focus:border-primary outline-none'
                  placeholder='How can we help?'
                ></textarea>
              </div>

              <div className="flex items-start gap-3 py-2">
                <input
                  type="checkbox"
                  id="consent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="consent" className="text-sm text-gray-600">
                  I consent to receive communications via WhatsApp, email, or SMS.
                </label>
              </div>

              <button
                type="submit"
                disabled={!isFormValid || loader}
                className={`w-full md:w-auto px-10 py-4 rounded-full font-bold transition-all duration-300
                  ${!isFormValid || loader 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-black text-white hover:bg-primary hover:scale-105 active:scale-95'}`}
              >
                {loader ? "Submitting..." : "SEND MESSAGE"}
              </button>
            </form>

            {showThanks && (
              <p className="mt-4 text-green-600 font-medium animate-bounce">
                ✓ Success! We'll be in touch soon.
              </p>
            )}
          </div>

        </div>
      </div>
      
      {/* Global CSS for PhoneInput cleanup */}
      <style jsx global>{`
        .phone-input-custom .PhoneInputInput {
          outline: none;
          border: none;
          background: transparent;
          font-size: 1rem;
        }
      `}</style>
    </section>
  );
};

export default ContactForm;