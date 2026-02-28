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
                  <p className="text-white font-normal text-lg max-w-80 hover:underline">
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
                  <span className="text-white text-xl font-bold">Contact us</span>
                  <p className="text-white font-normal text-lg max-w-80 ">
                    <a href="tel:18003092745" className="hover:underline">
                      Feel free to contact us at Toll Free Number 18003092745 we'll respond promptly
                </a>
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
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3503.2672964599064!2d77.31742507549933!3d28.59175697568707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDM1JzMwLjMiTiA3N8KwMTknMTIuMCJF!5e0!3m2!1sen!2sin!4v1772281967199!5m2!1sen!2sin"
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
