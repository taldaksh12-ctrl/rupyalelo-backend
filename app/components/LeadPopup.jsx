import { useState, useEffect } from "react";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz5Lsu_rgn3hRXrvzn2M3FB3cUauu1NJVfy_Y-0gsu0kbichENnxixz54f0EwUdlKy3/exec";

export default function LeadPopup() {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  useEffect(() => {
    setShow(true);
    setTimeout(() => setMounted(true), 10);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setMounted(false);
    setTimeout(() => setShow(false), 300);
  };

  if (!show) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');

        .popup-overlay {
          font-family: 'DM Sans', sans-serif;
          position: fixed;
          inset: 0;
          background: rgba(10, 5, 20, 0.75);
          backdrop-filter: blur(6px);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          padding: 16px;
          transition: opacity 0.3s ease;
          opacity: ${mounted ? 1 : 0};
        }

        .popup-card {
          position: relative;
          background: #0f0a1a;
          width: 460px;
          max-width: 100%;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06);
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease;
          transform: ${mounted ? "translateY(0) scale(1)" : "translateY(40px) scale(0.95)"};
          opacity: ${mounted ? 1 : 0};
        }

        .popup-banner {
          position: relative;
          height: 230px;
          overflow: hidden;
        }

        .popup-banner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 6s ease;
        }

        .popup-banner:hover img {
          transform: scale(1.04);
        }

        .popup-banner::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(15,10,26,0) 40%, rgba(15,10,26,1) 100%);
        }

        .popup-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 2;
          background: linear-gradient(135deg, #ff6b35, #ff1f7a);
          color: white;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 5px 12px;
          border-radius: 20px;
          box-shadow: 0 4px 15px rgba(255, 31, 122, 0.4);
        }

        .popup-close {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 10;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.2);
          color: white;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, transform 0.2s;
          line-height: 1;
        }

        .popup-close:hover {
          background: rgba(255,255,255,0.25);
          transform: rotate(90deg);
        }

        .popup-body {
          padding: 8px 24px 24px;
        }

        .popup-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 900;
          color: #fff;
          margin: 0 0 4px;
          line-height: 1.2;
          background: linear-gradient(135deg, #fff 30%, #ff9a6c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .popup-subtitle {
          font-size: 13px;
          color: rgba(255,255,255,0.45);
          margin: 0 0 18px;
          font-weight: 300;
          letter-spacing: 0.01em;
        }

        .popup-form {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .input-wrap {
          position: relative;
        }

        .input-wrap svg {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          color: rgba(255,255,255,0.3);
          pointer-events: none;
          flex-shrink: 0;
        }

        .input-wrap.textarea-wrap svg {
          top: 13px;
          transform: none;
        }

        .popup-input {
          width: 100%;
          height: 44px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 0 14px 0 38px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: #fff;
          box-sizing: border-box;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
          outline: none;
        }

        .popup-input::placeholder {
          color: rgba(255,255,255,0.3);
        }

        .popup-input:focus {
          border-color: rgba(255, 107, 53, 0.7);
          background: rgba(255,255,255,0.08);
          box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.12);
        }

        textarea.popup-input {
          height: 76px;
          padding-top: 11px;
          padding-bottom: 11px;
          resize: none;
          line-height: 1.5;
        }

        .popup-btn {
          height: 48px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #ff6b35 0%, #ff1f7a 100%);
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.03em;
          cursor: pointer;
          margin-top: 4px;
          position: relative;
          overflow: hidden;
          transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
          box-shadow: 0 6px 24px rgba(255, 31, 122, 0.35);
        }

        .popup-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.2s;
        }

        .popup-btn:hover::before { opacity: 1; }
        .popup-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 32px rgba(255, 31, 122, 0.45);
        }
        .popup-btn:active { transform: translateY(0); }
        .popup-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        .spinner {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          vertical-align: middle;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .success-wrap {
          text-align: center;
          padding: 32px 24px;
        }

        .success-icon {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, #ff6b35, #ff1f7a);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          box-shadow: 0 8px 30px rgba(255, 31, 122, 0.4);
          animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes popIn {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .success-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 900;
          color: #fff;
          margin: 0 0 8px;
        }

        .success-msg {
          font-size: 14px;
          color: rgba(255,255,255,0.5);
          font-weight: 300;
          line-height: 1.6;
          margin: 0 0 24px;
        }

        .divider {
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent);
          margin: 2px 0 14px;
        }
      `}</style>

      <div className="popup-overlay" onClick={handleClose}>
        <div className="popup-card" onClick={(e) => e.stopPropagation()}>
          <button className="popup-close" onClick={handleClose}>×</button>

          <div className="popup-banner">
            <span className="popup-badge">✦ Limited Period Offer</span>
            <img src="/holi-poster.jpeg" alt="Amnesty Scheme" />
          </div>

          {submitted ? (
            <div className="success-wrap">
              <div className="success-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="success-title">You're All Set!</p>
              <p className="success-msg">Thank you for applying. Our team will<br/>reach out to you shortly.</p>
              <button className="popup-btn" onClick={handleClose} style={{width:"100%"}}>
                Close
              </button>
            </div>
          ) : (
            <div className="popup-body">
              <h2 className="popup-title">Claim Your Offer Today</h2>
              <p className="popup-subtitle">Fill in your details and we'll be in touch within 24 hours</p>
              <div className="divider" />

              <form className="popup-form" onSubmit={handleSubmit}>
                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                  <input className="popup-input" name="name" placeholder="Full Name" required onChange={handleChange} />
                </div>

                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <input
                    className="popup-input"
                    name="phone"
                    placeholder="Phone Number"
                    required
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={form.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      if (value.length <= 10) setForm({ ...form, phone: value });
                    }}
                  />
                </div>

                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                  <input className="popup-input" name="email" type="email" placeholder="Email Address" required onChange={handleChange} />
                </div>

                <div className="input-wrap textarea-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  <textarea className="popup-input" name="address" placeholder="Your Address (optional)" onChange={handleChange} />
                </div>

                <button className="popup-btn" type="submit" disabled={loading}>
                  {loading ? <span className="spinner" /> : "Apply Now →"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
