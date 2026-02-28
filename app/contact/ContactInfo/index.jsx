import React from "react";
import Link from "next/link";

const ContactInfo = () => {
  return (
    <>
      <div className="dark:bg-darkmode conn">
        <div className="container mx-auto px-4">
          <div className="flex md:flex-row flex-col items-stretch justify-center sm:gap-28 gap-8">
            <div className="flex sm:flex-row flex-col p-4 sm:gap-8 gap-4 border-black/20 border-2 rounded-xl items-center">
              <div className="bg-black/20 w-15 h-15 flex items-center justify-center rounded-full">
                <i className="bg-[url('/email.svg')] bg-no-repeat bg-contain w-8 h-8 inline-block"></i>
              </div>
              <div className="flex flex-col h-full justify-center ">
                <div className=" flex-col flex h-full justify-center">
                  <span className="text-white text-xl font-bold">Email Us</span>
                  <p className="text-white font-normal text-lg max-w-80 ">
                    Feel free to contact us at info@rupyalelo.com we’ll respond
                    promptly
                  </p>
                </div>
              </div>
            </div>
            <div className="flex sm:flex-row flex-col p-4 sm:gap-8 gap-4 border-black/20 border-2 rounded-xl items-center">
              <div className="bg-black/20 w-15 h-15 flex items-center justify-center rounded-full">
                <i className="bg-[url('/Career.svg')] bg-no-repeat bg-contain w-9 h-9 inline-block"></i>
              </div>
              <div className="flex flex-col h-full justify-center ">
                <div className=" ">
                  <span className="text-white text-xl font-bold">Address</span>
                  <p className="text-white font-normal text-lg max-w-80 ">
                    221b Baker St, London NW1 6XE, United Kingdom
                  </p>
                </div>
              </div>
            </div>
          </div>
          <h1 className="text-[white] text-7xl text-center mt-10 font-brok">
            FIND US NEAR YOU !
          </h1>
          <div className="pt-3 md:pb-6.75 pb-8">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d938779.7831767448!2d71.05098621661072!3d23.20271516446136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e82dd003ff749%3A0x359e803f537cea25!2sGANESH%20GLORY%2C%20Gota%2C%20Ahmedabad%2C%20Gujarat%20382481!5e0!3m2!1sen!2sin!4v1715676641521!5m2!1sen!2sin"
              width="1114"
              height="477"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg w-full"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactInfo;
