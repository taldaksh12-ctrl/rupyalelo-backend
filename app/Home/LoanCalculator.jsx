'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState(80000);
  const [loanTenure, setLoanTenure] = useState(40);
  const [interestRate, setInterestRate] = useState(1.25);
  const [showTotal, setShowTotal] = useState(false);

  // Calculations
  const dailyInterest = loanAmount * (interestRate / 100);
  const interest = dailyInterest * loanTenure;
  const totalAmount = loanAmount + interest;

  const interestPercent = (interest / totalAmount) * 100;
  const principalPercent = (loanAmount / totalAmount) * 100;

  return (
    <section className="w-full text-white">

      {/* Main Grid */}
      <div className='w-full contain min-h-screen bg-gradient-to-br from-[#FA9F42] to-[#FA9F42] px-4 sm:px-6 md:px-8 lg:px-14 py-8 sm:py-12 md:py-16 flex items-center justify-center'>
        
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start lg:items-center">

          {/* LEFT — CALCULATOR */}
          <div className="space-y-6 sm:space-y-8 animate-fade-in-left w-full">

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wide sm:tracking-wider font-extrabold leading-tight">
              CALCULATE<br className="hidden sm:block" /> YOUR LOAN
            </h1>

            {/* Loan Amount */}
            <div className="space-y-3 sm:space-y-4">
              <p className="opacity-80 text-sm sm:text-base">Loan Amount ₹</p>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">
                ₹{loanAmount.toLocaleString()}
              </p>
              <input
                type="range"
                min="5000"
                max="100000"
                step="1"
                value={loanAmount}
                onChange={(e) => {
                  setLoanAmount(+e.target.value);
                  setShowTotal(false);
                }}
                className="slider w-full"
              />
            </div>

            {/* Tenure */}
            <div className="space-y-3 sm:space-y-4">
              <p className="opacity-80 text-sm sm:text-base">Loan Tenure (Days)</p>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">{loanTenure} Days</p>
              <input
                type="range"
                min="1"
                max="90"
                value={loanTenure}
                onChange={(e) => {
                  setLoanTenure(+e.target.value);
                  setShowTotal(false);
                }}
                className="slider w-full"
              />
            </div>

            {/* Interest */}
            <div className="space-y-3 sm:space-y-4">
              <p className="opacity-80 text-sm sm:text-base">Interest % (1% interest per day)</p>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">{interestRate}%</p>
              <input
                type="range"
                min="0.5"
                max="1"
                step="0.1"
                value={interestRate}
                onChange={(e) => {
                  setInterestRate(+e.target.value);
                  setShowTotal(false);
                }}
                className="slider w-full"
              />
            </div>

            {/* Total + Calculate */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-2 sm:pt-3">

              {showTotal && (
                <div className="animate-fade-up">
                  <p className="opacity-80 text-xs sm:text-sm">Total Loan Amount</p>
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold">
                    ₹ {Math.round(totalAmount).toLocaleString()}
                  </p>
                </div>
              )}

              <button
                onClick={() => setShowTotal(true)}
                className="bg-white text-[#F57C00] px-6 sm:px-8 md:px-10 py-2 sm:py-2 rounded-full font-bold shadow-xl hover:scale-105 transition cursor-pointer whitespace-nowrap text-sm sm:text-base"
              >
                Calculate
              </button>
            </div>
          </div>

          {/* RIGHT — DONUT + EXPERT */}
          <div className="space-y-8 sm:space-y-12 lg:space-y-16 animate-fade-in-right w-full flex flex-col items-center lg:items-center">

            {/* Donut Chart */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 mx-auto flex items-center justify-center">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">

                {/* Base Ring */}
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="4"
                  opacity="0.25"
                />

                {/* Interest */}
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="#E7F60F"
                  strokeWidth="4"
                  strokeDasharray={`${showTotal ? interestPercent : 0} 100`}
                  strokeDashoffset={-interestPercent}
                  className="transition-all duration-1000 ease-out"
                />

                {/* Principal */}
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="#14F195"
                  strokeWidth="4"
                  strokeDasharray={`${showTotal ? principalPercent : 0} 100`}
                  strokeDashoffset={-interestPercent}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <p className="text-xs sm:text-sm md:text-base">
                  Loan: <b>₹{loanAmount.toLocaleString()}</b>
                </p>
                <p className="text-xs sm:text-sm md:text-base">Tenure: {loanTenure} Days</p>
                <p className="text-xs sm:text-sm md:text-base">Interest: {interestRate}%</p>
              </div>
            </div>

            {/* Experts */}
            <div className="text-center w-full max-w-sm mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
                Speak to our experts
              </h3>
              <p className="opacity-90 leading-relaxed text-sm sm:text-base mb-4 sm:mb-6">
                With 5+ years in digital lending, our consultants provide expert
                guidance throughout the loan process. We're here to help you
                secure your loan quickly and confidently.
              </p>

              <Link href="/contact-us">
                <button className="border-2 border-white px-6 sm:px-8 py-2 rounded-full font-semibold hover:bg-white hover:text-[#F57C00] transition cursor-pointer text-sm sm:text-base w-full sm:w-auto">
                  Contact us
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .slider {
          appearance: none;
          height: 6px;
          background: rgba(255, 255, 255, 0.4);
          border-radius: 999px;
          outline: none;
          -webkit-appearance: none;
        }

        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          background: white;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        .slider::-moz-range-thumb {
          width: 22px;
          height: 22px;
          background: white;
          border-radius: 50%;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        @keyframes fadeLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes fadeRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in-left {
          animation: fadeLeft 1s ease-out both;
        }

        .animate-fade-in-right {
          animation: fadeRight 1.2s ease-out both;
        }

        .animate-fade-up {
          animation: fadeUp 0.6s ease-out both;
        }

        @media (max-width: 640px) {
          .animate-fade-in-right {
            animation: fadeUp 1.2s ease-out both;
          }
        }
      `}</style>
    </section>
  );
}
