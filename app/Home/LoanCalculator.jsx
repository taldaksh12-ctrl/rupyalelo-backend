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
      <div className='contain bg-linear-to-br px-4 lg:px-14 py-16 from-[#FA9F42] to-[#FA9F42] w-full h-full flex items-center justify-center  relative'>
        <div className=" w-full h-fit  relative flex justify-around">

        {/* LEFT — CALCULATOR */}
        <div className="space-y-8 animate-fade-in-left">

          <h1 className="text-4xl md:text-6xl tracking-wider font-brok font-extrabold">
            CALCULATE YOUR LOAN
          </h1>

          {/* Loan Amount */}
          <div>
            <p className="opacity-80">Loan Amount ₹</p>
            <p className="text-4xl font-bold mb-2">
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
              className="slider"
            />
          </div>

          {/* Tenure */}
          <div>
            <p className="opacity-80">Loan Tenure (Days)</p>
            <p className="text-4xl font-bold mb-2">{loanTenure} Days</p>
            <input
              type="range"
              min="1"
              max="90"
              value={loanTenure}
              onChange={(e) => {
                setLoanTenure(+e.target.value);
                setShowTotal(false);
              }}
              className="slider"
            />
          </div>

          {/* Interest */}
          <div>
            <p className="opacity-80">Interest % (1% interest per day) </p>
            <p className="text-4xl font-bold mb-2">{interestRate}%</p>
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
              className="slider"
            />
          </div>

          {/* Total + Calculate */}
          <div className="flex items-center gap-10 pt-3">

            {showTotal && (
              <div className="animate-fade-up">
                <p className="opacity-80">Total Loan Amount</p>
                <p className="text-2xl md:text-4xl font-extrabold">
                  ₹ {Math.round(totalAmount).toLocaleString()}
                </p>
              </div>
            )}

            <button
              onClick={() => setShowTotal(true)}
              className="bg-white text-[#F57C00] px-5 md:px-10 py-1 rounded-full font-bold shadow-xl hover:scale-105 transition cursor-pointer"
            >
              Calculate
            </button>
          </div>
        </div>

        {/* RIGHT — DONUT + EXPERT */}
        <div className="space-y-16 animate-fade-in-right ">

          {/* Donut Chart */}
          <div className="relative w-72 h-72 mx-auto items-center justify-center flex">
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

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <p className="text-lg">
                Loan: <b>₹{loanAmount.toLocaleString()}</b>
              </p>
              <p>Tenure: {loanTenure} Days</p>
              <p>Interest: {interestRate}%</p>
            </div>
          </div>

          {/* Experts */}
          <div className="text-center max-w-md mx-auto">
            <h3 className="text-3xl font-bold mb-4">
              Speak to our experts
            </h3>
            <p className="opacity-90 leading-relaxed mb-6">
              With 5+ years in digital lending, our consultants provide expert
              guidance throughout the loan process. We’re here to help you
              secure your loan quickly and confidently.
            </p>

            <Link href="/contact-us">
              <button className="border-2 border-white px-8 py-1 rounded-full font-semibold hover:bg-white hover:text-[#F57C00] transition cursor-pointer">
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
          width: 100%;
          appearance: none;
          height: 6px;
          background: rgba(255, 255, 255, 0.4);
          border-radius: 999px;
        }

        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 22px;
          height: 22px;
          background: white;
          border-radius: 50%;
          cursor: pointer;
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
      `}</style>
    </section>
  );
}
