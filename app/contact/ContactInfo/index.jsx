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
          
        </div>
      </div>
    </>
  );
};

export default ContactInfo;
