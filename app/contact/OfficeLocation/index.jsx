import React from "react";
import Link from "next/link";

const Location = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/contact", text: "Contact" },
  ];
  return (
    <>
      <div className="bg-[#2563EB] py-24 my-8">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="grid sm:grid-cols-3 grid-cols-1 sm:gap-24 gap-4 border-b border-solid border-white/30 pb-11">
            <div>
              <h2 className="text-white text-3xl leading-tight font-bold">
                Registered Office
              </h2>
            </div>
            <div>
              <p className="text-lg font-normal leading-10 text-white/50">
                276, First Floor, Gagan Vihar, Shahdara,
                <br />
                  Delhi - 110051
              </p>
            </div>
            <div>
              <Link
                href="mailto:headoffice@rupyalelo.com"
                className="text-lg text-white font-medium underline hover:text-white/80"
              >
                headoffice@rupyalelo.com
              </Link>
              <Link
                href="tel:731-621-5503"
                className="text-lg text-white/80 flex items-center gap-2 hover:text-white w-fit"
              >
                <span className="text-white/40">Call :</span>731-621-5503
              </Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 grid-cols-1 sm:gap-24 gap-4 pt-12">
            <div>
              <h2 className="text-white text-3xl leading-tight font-bold">
                Corporate Office
              </h2>
            </div>
            <div>
              <p className="text-lg text-white/50 font-normal leading-10">
                F 40, Phase 1, Sector 6,
                  <br />
                  Noida Gautambuddha Nagar, Uttar Pradesh
                  <br />
                  201301
              </p>
            </div>
            <div>
              <Link
                href="mailto:Office@rupyalelo.com"
                className="text-lg text-white hover:text-white/80 font-medium underline"
              >
                Office@rupyalelo.com
              </Link>
              <Link
                href="tel:731-235-7993"
                className="text-lg text-white/80 hover:text-white flex items-center gap-2 hover:text-opacity-100 w-fit"
              >
                <span className="text-white/40">Call :</span>731-235-7993
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Location;
