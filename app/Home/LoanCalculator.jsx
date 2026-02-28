'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState(80000);
  const [loanTenure, setLoanTenure] = useState(40);
  const [interestRate, setInterestRate] = useState(1.25);
  const [showTotal, setShowTotal] = useState(false);

  // New Calculation: Processing Fee (10%)
  const processingFee = loanAmount * 0.10;
  
  const dailyInterest = loanAmount * (interestRate / 100);
  const interest = dailyInterest * loanTenure;
  
  // Total includes Principal + Interest + Fee
  const totalAmount = loanAmount + interest + processingFee;

  // Percentage logic for the Donut Chart
  const principalPercent = (loanAmount / totalAmount) * 100;
  const interestPercent = (interest / totalAmount) * 100;
  const feePercent = (processingFee / totalAmount) * 100;

  return (
    <section className="w-full text-white">
      <div className='w-full contain min-h-screen bg-gradient-to-br from-[#FA9F42] to-[#FA9F42] px-4 sm:px-6 md:px-8 lg:px-14 py-8 sm:py-12 md:py-16 flex items-center justify-center'>
        
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start lg:items-center">

          {/* LEFT — CALCULATOR */}
          <div className="space-y-6 sm:space-y-8 animate-fade-in-left w-full">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wide sm:tracking-wider font-brok font-extrabold leading-tight">
              CALCULATE YOUR LOAN
            </h1>

            {/* Loan Amount */}
            <div className="space-y-3 sm:space-y-4">
              <p className="opacity-80 text-sm sm:text-base">Loan Amount ₹</p>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">₹{loanAmount.toLocaleString()}</p>
              <input type="range" min="5000" max="100000" step="1" value={loanAmount}
                onChange={(e) => { setLoanAmount(+e.target.value); setShowTotal(false); }}
                className="slider w-full"
              />
            </div>

            {/* Processing Fee Display (Visual Only) */}
            <div className="bg-white/10 p-4 rounded-xl border border-white/20">
               <p className="opacity-80 text-xs sm:text-sm uppercase tracking-wider">Processing Fee (10%)</p>
               <p className="text-xl font-bold">₹ {processingFee.toLocaleString()}</p>
            </div>

            {/* Tenure */}
            <div className="space-y-3 sm:space-y-4">
              <p className="opacity-80 text-sm sm:text-base">Loan Tenure (Days)</p>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">{loanTenure} Days</p>
              <input type="range" min="1" max="42" value={loanTenure}
                onChange={(e) => { setLoanTenure(+e.target.value); setShowTotal(false); }}
                className="slider w-full"
              />
            </div>

            {/* Interest */}
            <div className="space-y-3 sm:space-y-4">
              <p className="opacity-80 text-sm sm:text-base">Daily Interest %</p>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">{interestRate}%</p>
              <input type="range" min="0.5" max="1.5" step="0.1" value={interestRate}
                onChange={(e) => { setInterestRate(+e.target.value); setShowTotal(false); }}
                className="slider w-full"
              />
            </div>

            {/* Total + Calculate */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-2 sm:pt-3">
              {showTotal && (
                <div className="animate-fade-up">
                  <p className="opacity-80 text-xs sm:text-sm">Total Repayment Amount</p>
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold">
                    ₹ {Math.round(totalAmount).toLocaleString()}
                  </p>
                </div>
              )}
              <button onClick={() => setShowTotal(true)}
                className="bg-white text-[#F57C00] px-6 sm:px-8 md:px-10 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition cursor-pointer whitespace-nowrap text-sm sm:text-base"
              >
                Calculate Now
              </button>
            </div>
          </div>

          {/* RIGHT — DONUT */}
          <div className="space-y-8 animate-fade-in-right w-full flex flex-col items-center">
            
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                {/* Background Ring */}
                <circle cx="18" cy="18" r="16" fill="none" stroke="white" strokeWidth="3.5" opacity="0.1" />

                {/* 1. Principal (Green) */}
                <circle cx="18" cy="18" r="16" fill="none" stroke="#14F195" strokeWidth="4"
                  strokeDasharray={`${showTotal ? principalPercent : 0} 100`}
                  strokeDashoffset="0"
                  className="transition-all duration-1000 ease-out"
                />

                {/* 2. Interest (Yellow) - Offset by Principal */}
                <circle cx="18" cy="18" r="16" fill="none" stroke="#E7F60F" strokeWidth="4"
                  strokeDasharray={`${showTotal ? interestPercent : 0} 100`}
                  strokeDashoffset={-(principalPercent)}
                  className="transition-all duration-1000 ease-out"
                />

                {/* 3. Processing Fee (Pink/Red) - Offset by Principal + Interest */}
                <circle cx="18" cy="18" r="16" fill="none" stroke="#FF4081" strokeWidth="4"
                  strokeDasharray={`${showTotal ? feePercent : 0} 100`}
                  strokeDashoffset={-(principalPercent + interestPercent)}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] md:text-xs uppercase">
                    <span className="w-2 h-2 rounded-full bg-[#14F195]"></span> Principal
                  </div>
                  <div className="flex items-center gap-2 text-[10px] md:text-xs uppercase">
                    <span className="w-2 h-2 rounded-full bg-[#E7F60F]"></span> Interest
                  </div>
                  <div className="flex items-center gap-2 text-[10px] md:text-xs uppercase">
                    <span className="w-2 h-2 rounded-full bg-[#FF4081]"></span> Fee (10%)
                  </div>
                </div>
              </div>
            </div>

            {/* Legend / Expert Box */}
            <div className="text-center w-full max-w-sm mx-auto mt-4">
              <h3 className="text-xl font-bold mb-2">Detailed Breakdown</h3>
              <div className="grid grid-cols-2 gap-4 text-left bg-black/10 p-4 rounded-xl">
                 <div>
                    <p className="text-xs opacity-70">Interest Cost</p>
                    <p className="font-bold">₹{Math.round(interest).toLocaleString()}</p>
                 </div>
                 <div>
                    <p className="text-xs opacity-70">Processing Fee</p>
                    <p className="font-bold">₹{Math.round(processingFee).toLocaleString()}</p>
                 </div>
              </div>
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
