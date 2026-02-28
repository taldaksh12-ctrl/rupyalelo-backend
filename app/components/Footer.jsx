'use client';
import { useRouter } from "next/navigation";
import { FaFacebook } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { BsYoutube } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";

export default function Footer() {
    const router = useRouter();
    const handleNavigation = (href) => {
    router.push(href);
  };
  return (
    <footer className="fotter w-full text-white py-15">
      <div className="w-full fotter px-6 md:px-16">
        <div className="">
          {/* LOGO TEXT */}
          <div className="flex justify-center ">
            <div className=" font-brok leading-none tracking-tight px-4 sm:px-8 md:px-10 text-center md:text-right mx-auto">
              <h1
                className="
      text-5xl
      sm:text-4xl
      md:text-[100px]
      lg:text-[150px]
      xl:text-[200px]
      text-shadow-2xl
      font-tiltwarp
    "
              >
                RUPYALELO
              </h1>

    
            </div>
          </div>

          {/* DESCRIPTION */}
          <p className="mt-10 text-center  text-base mb-10 md:text-lg leading-relaxed font-medium">
            Rupyalelo is a trusted digital lending platform designed to provide
            fast, transparent, and secure personal loans. With a paperless
            process, clear terms, and customer-first approach, Rupyalelo makes
            borrowing simple, safe, and reliable for everyone.
          </p>
        </div>
      </div>
      {/* Main fotter Content */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div
            className={`transition-all duration-1000 ease-out translate-y-0 `}
          >
            <h3 className=" font-bold text-lg mb-4">
              QUICK LINKS
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigation("/")}
                  className=" hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigation("/about")}
                  className=" hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigation("/contact")}
                  className=" hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    handleNavigation(
                     '/contact',
                    )
                  }
                  className=" hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Apply Now
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div
            className={`transition-all duration-1000 delay-200 ease-out translate-y-0`}
          >
            <h3 className=" font-bold text-lg mb-4">LEGAL</h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigation("/faq")}
                  className=" hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Faq's
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigation("/legal")}
                  className=" hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigation("/legal")}
                  className=" hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Declaration And Undertaking
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigation("/legal")}
                  className=" hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigation("/legal")}
                  className=" hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Cancellation & Refund
                </button>
              </li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div
            className={`transition-all duration-1000 delay-300 ease-out translate-y-0`}
          >
            <h3 className=" font-bold text-lg mb-4">
              SOCIAL MEDIA LINKS
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.facebook.com/p/Rupya-Lelo-61580662378644/?hr=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" hover:underline flex items-center gap-2"
                >
                  <FaFacebook/>Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/rupya_lelo?igsh=MTYzcXZqNjJkN2pmeg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" hover:underline  flex items-center gap-2"
                >
                  <RiInstagramFill/>Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://share.google/QEBgH6oBirHsVXt8P"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" hover:underline  flex items-center gap-2"
                >
                  <FaLinkedin/>LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@RupyaLelo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" hover:underline  flex items-center gap-2"
                >
                  <BsYoutube />Youtube
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div
            className={`transition-all duration-1000 delay-400 ease-out translate-y-0`}
          >
            <h3 className=" font-bold text-lg mb-4">
              CONTACT US
            </h3>
            <div className="space-y-3 ">
              <p>
                <a
                  href="mailto:info@Rupyalelo.com"
                  className="hover:underline"
                >
                  info@Rupyalelo.com
                </a>
              </p>
              <p>
                <a href="tel:18003092745" className="hover:underline">
                  18003092745
                </a>
              </p>
              <div className="mt-4">
                <p className="font-semibold mb-1">Corporate Office:</p>
                <p className="text-sm leading-relaxed">
                  F 40, Phase 1, Sector 6,
                  <br />
                  Noida Gautambuddha Nagar, Uttar Pradesh
                  <br />
                  201301
                </p>
              </div>
              <div className="mt-4">
                <p className="font-semibold mb-1">Registered Office:</p>
                <p className="text-sm leading-relaxed">
                  276, First Floor, Gagan Vihar, Shahdara,
                  <br />
                  Delhi - 110051
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="fotter py-4 px-6">
        <p className=" text-sm text-center">
          Copyright RBI Registered NBFC Agrim Fincap Private Limited
        </p>
      </div>
    </footer>
  );
}
