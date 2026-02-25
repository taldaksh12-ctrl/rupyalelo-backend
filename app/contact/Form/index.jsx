"use client"
import React, { useState, useEffect } from "react";
import Image from "next/image";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css"; // Required for the phone input's default styling

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    Project: "",
    Message: ""
  });
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const [loader, setLoader] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  // Validate all fields, phone number format, and checkbox consent
  useEffect(() => {
    const isTextValid = 
      formData.name.trim() !== "" && 
      formData.email.trim() !== "" && 
      formData.Project.trim() !== "" && 
      formData.Message.trim() !== "";
      
    // Check if phone exists and is a valid international format
    const isPhoneValid = formData.phone ? isValidPhoneNumber(formData.phone) : false;

    setIsFormValid(isTextValid && isPhoneValid && consent);
  }, [formData, consent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle Phone input separately since it doesn't return a standard event object
  const handlePhoneChange = (value) => {
    setFormData((prevData) => ({
      ...prevData,
      phone: value
    }));
  };

  const reset = () => {
    // CORRECTED: Never mutate state directly (e.g., formData.name = ""). Use the setter.
    setFormData({
      name: "",
      phone: "",
      email: "",
      Project: "",
      Message: ""
    });
    setConsent(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoader(true);

    fetch("/", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        Name: formData.name,
        Phone: formData.phone, // Updated payload key
        Email: formData.email,
        Project: formData.Project,
        Message: formData.Message,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setSubmitted(true);
          setShowThanks(true);
          reset();

          setTimeout(() => {
            setShowThanks(false);
          }, 5000);
        }
        setLoader(false);
      })
      .catch((error) => {
        console.log(error.message);
        setLoader(false);
      });
  };

  return (
    <section className="dark:bg-darkmode pb-24 !pt-0">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <div className="grid md:grid-cols-12 grid-cols-1 gap-8">
          <div className="col-span-6 md:pt-12 pt-0 relative">
            <h2 className="max-w-72 text-[40px] leading-[3rem] font-bold mb-9">Contact Us</h2>
            <form onSubmit={handleSubmit} className="flex flex-wrap w-full m-auto justify-between">
              <div className="sm:flex gap-3 w-full">
                <div className="mx-0 my-2.5 flex-1">
                  <label htmlFor="name" className="pb-3 inline-block text-base">
                    User Name*
                  </label>
                  <input
                    id='name'
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full text-base px-4 rounded-lg py-2.5 border-border border-solid dark:border-darkborder dark:text-white dark:bg-transparent border transition-all duration-500 focus:border-primary dark:focus:border-primary focus:outline-0"
                  />
                </div>
                
                {/* REPLACED: Project Name with Phone Number */}
                <div className="mx-0 my-2.5 flex-1">
                  <label htmlFor="phone" className="pb-3 inline-block text-base">
                    Phone Number*
                  </label>
                  <div className="w-full text-base px-4 py-2.5 rounded-lg border border-border dark:border-darkborder border-solid dark:text-white dark:bg-transparent transition-all duration-500 focus-within:border-primary dark:focus-within:border-primary">
                    <PhoneInput
                      international
                      defaultCountry="IN" // Change this to your preferred default country code (e.g., 'IN', 'GB')
                      id='phone'
                      name='phone'
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className="bg-transparent outline-none border-none w-full"
                    />
                  </div>
                  {formData.phone && !isValidPhoneNumber(formData.phone) && (
                    <span className="text-red-500 text-xs mt-1 block">Invalid phone number</span>
                  )}
                </div>
              </div>

              <div className="sm:flex gap-3 w-full">
                <div className="mx-0 my-2.5 flex-1">
                  <label htmlFor="email" className="pb-3 inline-block text-base">
                    Email address*
                  </label>
                  <input
                    id='email'
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full text-base px-4 py-2.5 rounded-lg border-border dark:border-darkborder border-solid dark:text-white dark:bg-transparent border transition-all duration-500 focus:border-primary dark:focus:border-primary focus:outline-0"
                  />
                </div>
                <div className="mx-0 my-2.5 flex-1">
                  <label htmlFor="Project" className="pb-3 inline-block text-base">
                    Select Service
                  </label>
                  <select 
                    name="Project"
                    id="Project"
                    value={formData.Project}
                    onChange={handleChange} 
                    className="w-full text-base px-4 py-2.5 rounded-lg border-border dark:text-white border-solid dark:bg-transparent border transition-all duration-500 focus:border-primary dark:focus:border-primary dark:border-darkborder focus:outline-0"
                  >
                    <option value="">Choose the type of service</option>
                    <option value="EdTech App">A</option>
                    <option value="eCommerce Apps">B</option>
                    <option value="CRM Apps">C</option>
                  </select>
                </div>
              </div>

              <div className="w-full">
                <label htmlFor="Message" className="text-base inline-block pb-4">
                  Message
                </label>
                <textarea
                  id='Message'
                  name='Message'
                  value={formData.Message}
                  onChange={handleChange}
                  className='w-full border border-border px-4 py-2 focus:outline-hidden bg-white dark:bg-darkmode dark:border-border_color rounded-lg dark:focus:border-primary focus:border-primary'
                  placeholder='Anything else you wanna communicate'
                ></textarea>
              </div>

              {/* NEW: Consent Checkbox */}
              <div className="w-full my-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span className="text-sm dark:text-gray-300">
                    By clicking on submit you consent to receive communications via RCS, WhatsApp, email, or SMS.*
                  </span>
                </label>
                {!consent && (
                  <p className="text-red-500 text-xs mt-2">
                    *Please check this box to continue.
                  </p>
                )}
              </div>

              <div className="mx-0 my-2.5 w-full">
                <button
                  type="submit"
                  disabled={!isFormValid || loader}
                  className={`border leading-none px-6 text-lg font-medium py-4 rounded-lg transition-colors 
                    ${!isFormValid || loader ? 'bg-gray-300 text-gray-500 border-gray-300 cursor-not-allowed dark:bg-gray-700 dark:border-gray-700 dark:text-gray-500' : 'bg-primary border-primary text-white hover:bg-transparent hover:text-primary cursor-pointer'}`}
                >
                  {loader ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
            
            {showThanks && (
              <div className="text-white bg-green-400 rounded-full px-4 text-lg mb-4.5 mt-2 absolute flex items-center gap-2">
                Request submitted successfully. Thank you.
                <div className="w-3 h-3 rounded-full animate-spin border-2 border-solid border-white border-t-transparent"></div>
              </div>
            )}
          </div>
          
          <div className="col-span-6">
            <Image
              src="/contact.webp"
              alt="Contact"
              width={1300}
              height={0}
              quality={100}
              style={{ width: "100%", height: "auto" }}
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;