"use client";
import React, { useState } from "react";
import {
  ChevronLeft,
  X,
  Instagram,
  Phone,
  User,
  Check,
  ShieldCheck,
} from "lucide-react";

export default function App() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    instagram: "",
    phone: "",
  });

  const handleOpenSheet = () => {
    setIsSheetOpen(true);
    setStep(1); // Always start at step 1
  };

  const handleCloseSheet = () => {
    setIsSheetOpen(false);
    setTimeout(() => {
      setStep(1);
      setFormData({ name: "", instagram: "", phone: "" });
    }, 300);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAcceptClick = () => setStep(2);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 font-sans text-[#111]">
      {/* Mobile Device Frame */}
      <div className="w-full max-w-[375px] h-[812px] bg-[#FAFAFA] rounded-[40px] shadow-2xl relative overflow-hidden border-[8px] border-gray-900 flex flex-col">
        {/* --- DUMMY BACKGROUND SCREEN (Context) --- */}
        {/* Status Bar */}
        <div className="flex justify-between items-center px-6 pt-4 pb-2 text-xs font-medium">
          <span>9:41</span>
          <div className="flex gap-1 items-center">
            <div className="flex gap-0.5 items-end h-2.5">
              <div className="w-0.5 h-1 bg-black rounded-sm"></div>
              <div className="w-0.5 h-1.5 bg-black rounded-sm"></div>
              <div className="w-0.5 h-2 bg-black rounded-sm"></div>
              <div className="w-0.5 h-2.5 bg-black rounded-sm"></div>
            </div>
            <div className="w-6 h-3 border border-gray-300 rounded-sm p-[1px] ml-1 relative">
              <div className="bg-black w-[80%] h-full rounded-[1px]"></div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="px-4 py-2 flex items-center gap-2">
          <button className="p-2">
            <ChevronLeft size={20} />
          </button>
          <span className="font-semibold text-[15px]">Help Request</span>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-5 pb-10">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-4 mt-2 text-[15px] leading-relaxed">
            How should I approach getting an internship at Zomato in marketing
            <div className="text-[11px] text-gray-400 mt-2">2h ago</div>
          </div>

          {/* Connection Request Card */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <span className="text-[11px] font-semibold text-gray-400 tracking-wider uppercase">
                Connection Request
              </span>
            </div>
            <div className="text-[15px] font-medium text-[#111] mb-4">
              New Connection request from Ved
            </div>
            <button
              onClick={handleOpenSheet}
              className="bg-[#111] text-white px-5 py-2 rounded-full text-[13px] font-medium hover:bg-black transition-colors"
            >
              View
            </button>
          </div>

          <div className="text-[11px] font-semibold text-gray-400 mb-2 tracking-wider uppercase">
            Your Response
          </div>
          <div className="text-[15px] leading-relaxed text-[#222] opacity-50">
            What helped me most was separating process from outcome. I set a
            "daily minimum" — one application per day...
          </div>
        </div>

        {/* --- BOTTOM SHEET OVERLAY --- */}
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 z-40 ${isSheetOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
          onClick={handleCloseSheet}
        />

        {/* Sheet */}
        <div
          className={`absolute bottom-0 left-0 w-full bg-white rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transition-transform duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] z-50 flex flex-col max-h-[90%] ${isSheetOpen ? "translate-y-0" : "translate-y-full"}`}
        >
          {/* Drag Handle & Close */}
          <div className="flex justify-center items-center pt-4 pb-2 relative">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full"></div>
            {step !== 3 && (
              <button
                onClick={handleCloseSheet}
                className="absolute right-5 top-4 p-2 text-gray-400 hover:text-black transition-colors rounded-full hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            )}
          </div>

          <div className="p-6 pt-2 overflow-y-auto">
            {/* --- STEP 1: VIEW REQUEST --- */}
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Visual */}
                <div className="flex justify-center mb-6 h-20 items-center">
                  <div className="relative flex items-center justify-center w-full max-w-[160px]">
                    <div className="w-12 h-12 rounded-full bg-[#E8F3E8] border-2 border-[#A7D7A7] flex items-center justify-center z-10 relative">
                      <span className="text-xl">👋</span>
                    </div>
                    <div className="flex-1 h-0.5 bg-gray-200 relative overflow-hidden mx-2">
                      <div className="absolute top-0 left-0 h-full w-1/2 bg-[#111] animate-[slideRight_1.5s_ease-in-out_infinite]"></div>
                      <style>{`@keyframes slideRight { 0% { transform: translateX(-100%); } 100% { transform: translateX(200%); } }`}</style>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-[#111] border-2 border-[#111] flex items-center justify-center z-10">
                      <User size={20} className="text-white" />
                    </div>
                  </div>
                </div>

                <div className="text-center mb-6">
                  <h2 className="text-[22px] font-semibold text-[#111] mb-2 tracking-tight">
                    Ved wants to connect
                  </h2>
                  <p className="text-[14px] text-gray-500 px-2 leading-relaxed">
                    Ved found your advice incredibly helpful and shared their
                    details to stay in touch.
                  </p>
                </div>

                {/* Sender Details Box */}
                <div className="bg-[#FAFAFA] border border-gray-100 rounded-[20px] p-5 mb-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#A7D7A7]"></div>
                  <p className="text-[14px] text-gray-800 italic mb-4 leading-relaxed">
                    "Loved your advice on the Zomato process, it really calmed
                    my nerves. Would love to chat more!"
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center gap-3 text-[14px] text-[#111] font-medium">
                      <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400">
                        <User size={14} />
                      </div>
                      Ved Sharma
                    </div>
                    <div className="flex items-center gap-3 text-[14px] text-[#111]">
                      <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400">
                        <Instagram size={14} />
                      </div>
                      @ved_designs
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-[12px] text-gray-400 bg-gray-50 p-3 rounded-xl mb-6 border border-gray-100">
                  <ShieldCheck
                    size={16}
                    className="text-gray-400 shrink-0 mt-0.5"
                  />
                  <p>
                    Accepting this request will prompt you to share your contact
                    details in return.
                  </p>
                </div>

                <div className="flex gap-3 mt-2">
                  <button
                    onClick={handleCloseSheet}
                    className="flex-1 py-3.5 rounded-full border border-gray-200 text-[14px] font-medium bg-white hover:bg-gray-50 transition-colors text-gray-600"
                  >
                    Decline
                  </button>
                  <button
                    onClick={handleAcceptClick}
                    className="flex-[2] py-3.5 rounded-full bg-[#111] text-white text-[14px] font-medium hover:bg-black transition-colors shadow-md"
                  >
                    Accept & Connect
                  </button>
                </div>
              </div>
            )}

            {/* --- STEP 2: SHARE DETAILS FORM --- */}
            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex justify-center mb-6 h-20 items-center">
                  <div className="w-16 h-16 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center">
                    <div className="flex -space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[#E8F3E8] border-2 border-white z-20"></div>
                      <div className="w-8 h-8 rounded-full bg-[#111] border-2 border-white z-10"></div>
                    </div>
                  </div>
                </div>

                <div className="text-center mb-6">
                  <h2 className="text-[22px] font-semibold text-[#111] mb-2 tracking-tight">
                    Share your details
                  </h2>
                  <p className="text-[14px] text-gray-500 px-4">
                    Send your contact info back to Ved to establish the
                    connection.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name Input */}
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-200 rounded-[18px] py-4 px-5 text-[15px] focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 transition-all placeholder:text-gray-400"
                    />
                  </div>

                  {/* Insta Input */}
                  <div className="relative">
                    <input
                      type="text"
                      name="instagram"
                      placeholder="Instagram Id (optional)"
                      value={formData.instagram}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-200 rounded-[18px] py-4 px-5 text-[15px] focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 transition-all placeholder:text-gray-400"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone / WhatsApp number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-200 rounded-[18px] py-4 px-5 text-[15px] focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 transition-all placeholder:text-gray-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#111] text-white rounded-full py-4 text-[15px] font-medium mt-4 hover:bg-black transition-colors active:scale-[0.98] transform"
                  >
                    Send & Connect
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full text-gray-400 text-[13px] font-medium py-2 mt-2 hover:text-gray-600 transition-colors"
                  >
                    Back
                  </button>
                </form>
              </div>
            )}

            {/* --- STEP 3: SUCCESS --- */}
            {step === 3 && (
              <div className="animate-in fade-in zoom-in-95 duration-500 py-6 flex flex-col items-center justify-center min-h-[360px]">
                {/* Success Visual: Merged Nodes */}
                <div className="relative w-40 h-40 mb-8 flex items-center justify-center">
                  {/* Pink Aura */}
                  <div
                    className="absolute w-[120px] h-[120px] bg-[#FCF3F3] rounded-full animate-pulse"
                    style={{ animationDuration: "3s" }}
                  ></div>

                  {/* Orbiting dots */}
                  <div
                    className="absolute w-[140px] h-[140px] rounded-full animate-spin-slow"
                    style={{ animationDuration: "20s" }}
                  >
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#A7F3D0] rounded-full"></div>
                    <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2.5 h-2.5 bg-[#BFDBFE] rounded-full"></div>
                    <div className="absolute bottom-5 left-3 w-2.5 h-2.5 bg-[#FBCFE8] rounded-full"></div>
                  </div>

                  {/* Merged Nodes overlapping */}
                  <div className="relative z-10 flex items-center justify-center w-full">
                    {/* Ved's node sliding in */}
                    <div className="absolute w-16 h-16 rounded-full bg-[#E8F3E8] border-[3px] border-white animate-[slideInLeft_0.6s_ease-out_forwards] translate-x-[-20px] z-10"></div>
                    {/* Your node sliding in */}
                    <div className="absolute w-16 h-16 rounded-full bg-[#111] border-[3px] border-white animate-[slideInRight_0.6s_ease-out_forwards] translate-x-[20px] z-20 flex items-center justify-center">
                      <Check
                        size={24}
                        className="text-white opacity-0 animate-[fadeIn_0.3s_ease-out_0.6s_forwards]"
                        strokeWidth={3}
                      />
                    </div>

                    <style>{`
                      @keyframes slideInLeft { to { transform: translateX(-12px); } }
                      @keyframes slideInRight { to { transform: translateX(12px); } }
                      @keyframes fadeIn { to { opacity: 1; } }
                    `}</style>
                  </div>
                </div>

                <div className="text-center mb-8">
                  <h2 className="font-serif text-[32px] text-[#111] mb-3 tracking-tight">
                    You're connected
                  </h2>
                  <p className="text-[14px] text-gray-500 leading-relaxed max-w-[260px] mx-auto">
                    Your details have been shared securely. We hope this leads
                    to a great conversation.
                  </p>
                </div>

                <button
                  onClick={handleCloseSheet}
                  className="w-full border border-gray-200 bg-white text-[#111] rounded-full py-4 text-[16px] font-medium hover:bg-gray-50 transition-colors shadow-sm active:scale-[0.98] transform"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
