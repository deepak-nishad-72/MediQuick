import React, { useState } from "react";
import {
  FaUserCircle,
  FaEnvelope,
  FaLock,
  FaGoogle,
  FaFacebook,
  FaCheckCircle,
} from "react-icons/fa";

const Forgot_Password = () => {
  const [email, setEmail] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const isFormValid = email.trim() !== "";

  const handleReset = (e) => {
    e.preventDefault();
    if (isFormValid) {
      setShowAlert(true);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-pink-100 p-4 relative">
      
      {/* Success Modal */}
      {showAlert && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-80 text-center border-t-4 border-[#7a1c4b]">
            <div className="flex justify-center mb-3">
              <FaCheckCircle className="text-5xl text-[#7a1c4b]" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">Email Sent!</h3>
            <p className="text-sm text-gray-500 mb-6">
              Password reset link has been sent to your email.
            </p>
            <button
              onClick={() => setShowAlert(false)}
              className="inline-block w-full bg-gradient-to-r from-[#8d2b63] to-[#b34d87] text-white py-2.5 rounded-full font-semibold text-sm shadow-md hover:opacity-95 transition cursor-pointer text-center"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="w-full max-w-[900px] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative">
        
        {/* Left Side Panel */}
        <div className="hidden md:flex relative w-[40%] bg-gradient-to-br from-[#7a1c4b] via-[#9e2d67] to-[#c8568c] overflow-hidden flex-col justify-between p-8">
          <div className="absolute -left-20 top-0 w-80 h-80 rotate-45 bg-pink-300 opacity-30 blur-sm pointer-events-none"></div>
          <div className="absolute -left-32 top-24 w-96 h-96 rotate-45 bg-pink-400 opacity-30 blur-sm pointer-events-none"></div>
          <div className="absolute -left-44 bottom-0 w-[420px] h-[420px] rotate-45 bg-pink-600 opacity-20 blur-sm pointer-events-none"></div>

          <div className="absolute top-16 -right-6 z-10">
            <div className="bg-white text-gray-800 font-bold px-6 py-2 rounded-l-full shadow-md text-sm tracking-wider">
              RESET
            </div>
          </div>

          <div className="mt-auto mb-16 relative z-10">
            <h2 className="text-white text-3xl font-bold tracking-widest opacity-90">
              RECOVER
            </h2>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 sm:px-12 py-10 bg-white w-full">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#8d2b63] to-[#d98ab5] flex items-center justify-center text-white text-3xl sm:text-4xl shadow-md mb-3">
            <FaLock />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#7a1c4b] tracking-wide mb-2">
            Forgot Password?
          </h1>
          <p className="text-gray-400 text-xs text-center mb-8">
            Enter your registered email address and we'll send you a link to reset your password.
          </p>

          <form onSubmit={handleReset} className="w-full max-w-sm space-y-6">
            <div>
              <label className="text-black text-sm block mb-1">Your Email :-</label>
              <div className="flex items-center border-b-2 border-gray-200 pb-2 focus-within:border-[#7a1c4b] transition-colors">
                <FaEnvelope className="text-gray-400 mr-3 text-lg" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full outline-none text-gray-700 bg-transparent text-sm"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <a
                href="/login"
                className="text-xs text-pink-600 hover:underline font-medium"
              >
                Back to Login
              </a>
              <button
                type="submit"
                disabled={!isFormValid}
                className={`px-6 py-2.5 rounded-full text-white font-semibold text-sm shadow-md transition ${
                  isFormValid
                    ? "bg-gradient-to-r from-[#8d2b63] to-[#b34d87] hover:opacity-95 cursor-pointer"
                    : "bg-gray-300 cursor-not-allowed opacity-70"
                }`}
              >
                Send Link
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Forgot_Password;