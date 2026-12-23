import { useState } from "react";
import {
  ASSISTANCE_CONTACT_1,
  ASSISTANCE_CONTACT_2,
  ASSISTANCE_CONTACTS,
  AREA_COORDINATORS,
  DEFAULT_SMS_TEMPLATE,
} from "../constants/assistance";
import { CITIES } from "../constants/cities";

export default function OfflineAssistanceModal({
  isOpen,
  onClose,
  isNetworkOffline = false,
  onRetry = null,
}) {
  const [selectedLocation, setSelectedLocation] = useState("Belgaum (Belagavi)");
  const [userRequirement, setUserRequirement] = useState("");
  const [userName, setUserName] = useState("");
  const [selectedContactPhone, setSelectedContactPhone] = useState(ASSISTANCE_CONTACT_1);

  if (!isOpen && !isNetworkOffline) {
    return null;
  }

  // Find coordinator for selected area
  const matchedCoordinator =
    AREA_COORDINATORS.find((c) => c.area === selectedLocation) ||
    AREA_COORDINATORS[0];

  // Build SMS URL
  const smsMessage = DEFAULT_SMS_TEMPLATE(userRequirement, selectedLocation, userName);
  const encodedSms = encodeURIComponent(smsMessage);
  // Detect iOS vs Android/General for SMS URL scheme
  const isIOS = typeof navigator !== "undefined" && /iPad|iPhone|iPod/.test(navigator.userAgent);
  const smsDelimiter = isIOS ? "&" : "?";
  const smsHref = `sms:${selectedContactPhone}${smsDelimiter}body=${encodedSms}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border-4 border-[#173B57] p-4 sm:p-6 my-auto max-h-[95vh] overflow-y-auto">
        
        {/* Header Close button (Only show if not forced by zero-connectivity offline state) */}
        {!isNetworkOffline && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 w-8 h-8 flex items-center justify-center font-bold text-sm"
            aria-label="Close"
          >
            ✕
          </button>
        )}

        {/* STATUS BADGE & HEADING */}
        <div className="text-center">
          {isNetworkOffline ? (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 border border-rose-300 px-3 py-1 text-xs font-black text-rose-700 mb-2">
              <span className="h-2 w-2 rounded-full bg-rose-600 animate-ping" />
              OFFLINE MODE ACTIVE
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 border border-emerald-300 px-3 py-1 text-xs font-black text-emerald-800 mb-2">
              <span>📞</span>
              DIRECT HUMAN ASSISTANCE
            </div>
          )}

          <h2 className="text-xl sm:text-2xl font-black text-[#173B57] tracking-tight">
            {isNetworkOffline ? "NO INTERNET CONNECTION" : "ROZGAAR SETU ASSISTANCE"}
          </h2>

          <div className="mt-2 rounded-xl bg-slate-50 border border-slate-200 p-3 text-left">
            <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
              {isNetworkOffline
                ? "Internet connection is currently unavailable."
                : "Need help finding work, hiring a skilled worker, or using the app?"}
            </p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Don't worry! You can still contact the Rozgaar Setu assistance team directly by phone.
              Tell us what job, worker, service, or help you need. Our team will assist you.
            </p>
          </div>
        </div>

        {/* TWO PRIMARY CONTACT CARDS */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Contact Card 1 */}
          <div className="flex flex-col justify-between rounded-xl border-2 border-[#0F9D8A] bg-[#F4FBF9] p-3.5 shadow-sm text-center">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F9D8A]">
                Assistance Contact 1
              </span>
              <div className="my-1.5 flex items-center justify-center gap-2">
                <span className="text-xl">📞</span>
                <span className="text-lg sm:text-xl font-black tracking-wider text-[#173B57]">
                  {ASSISTANCE_CONTACT_1}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">
                Toll-free mobile direct calling
              </p>
            </div>

            <a
              href={`tel:${ASSISTANCE_CONTACT_1}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#0F9D8A] hover:bg-[#0c8272] py-2.5 px-4 text-sm font-black text-white shadow-md transition active:scale-95"
            >
              <span>📞</span>
              <span>CALL NOW</span>
            </a>
          </div>

          {/* Contact Card 2 */}
          <div className="flex flex-col justify-between rounded-xl border-2 border-[#173B57] bg-[#F7F9FC] p-3.5 shadow-sm text-center">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#173B57]">
                Assistance Contact 2
              </span>
              <div className="my-1.5 flex items-center justify-center gap-2">
                <span className="text-xl">📞</span>
                <span className="text-lg sm:text-xl font-black tracking-wider text-[#173B57]">
                  {ASSISTANCE_CONTACT_2}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">
                Toll-free mobile direct calling
              </p>
            </div>

            <a
              href={`tel:${ASSISTANCE_CONTACT_2}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#173B57] hover:bg-[#0f2638] py-2.5 px-4 text-sm font-black text-white shadow-md transition active:scale-95"
            >
              <span>📞</span>
              <span>CALL NOW</span>
            </a>
          </div>
        </div>

        {/* AREA COORDINATOR SUPPORT SYSTEM */}
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50/70 p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-black text-amber-950 uppercase tracking-wide">
              📍 Area-Specific Coordinator
            </span>
            <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
              7 Locations Supported
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <div className="sm:col-span-6">
              <label className="block text-[11px] font-bold text-slate-700 mb-0.5">
                Select Your Location:
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full rounded-lg border border-amber-300 bg-white px-2 py-1.5 text-xs font-bold text-slate-800 outline-none focus:ring-2 focus:ring-amber-500"
              >
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-6 flex items-center justify-between bg-white rounded-lg p-2 border border-amber-200">
              <div className="min-w-0 pr-2">
                <p className="text-[11px] font-bold text-[#173B57] truncate">
                  {matchedCoordinator.coordinatorName}
                </p>
                <p className="text-xs font-black text-[#0F9D8A]">
                  {matchedCoordinator.phone}
                </p>
              </div>

              <a
                href={`tel:${matchedCoordinator.phone}`}
                className="shrink-0 rounded-lg bg-[#0F9D8A] hover:bg-[#0c8272] px-2.5 py-1 text-xs font-bold text-white transition"
              >
                Call
              </a>
            </div>
          </div>
        </div>

        {/* SMS ASSISTANCE FEATURE */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-black text-slate-800 uppercase tracking-wide">
              💬 SMS Assistance (No Internet Needed)
            </span>
            <span className="text-[10px] font-bold text-slate-500">
              Native SMS
            </span>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-700">
                  Your Name (Optional):
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Patil"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs outline-none focus:border-[#0F9D8A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700">
                  Send SMS to Line:
                </label>
                <select
                  value={selectedContactPhone}
                  onChange={(e) => setSelectedContactPhone(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-slate-800 outline-none"
                >
                  <option value={ASSISTANCE_CONTACT_1}>Line 1: {ASSISTANCE_CONTACT_1}</option>
                  <option value={ASSISTANCE_CONTACT_2}>Line 2: {ASSISTANCE_CONTACT_2}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700">
                What do you need help with?
              </label>
              <input
                type="text"
                placeholder="e.g. Need painter in Khanapur / Want carpenter job in Chikodi"
                value={userRequirement}
                onChange={(e) => setUserRequirement(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#0F9D8A]"
              />
            </div>

            {/* Preview of Generated SMS */}
            <div className="rounded-lg bg-white p-2 border border-slate-200 text-[11px] text-slate-600">
              <span className="font-bold text-slate-800">SMS Preview: </span>
              <span>"{smsMessage}"</span>
            </div>

            <a
              href={smsHref}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#F4B942] hover:bg-[#e0a833] py-2.5 px-4 text-xs font-black text-[#172B4D] shadow-sm transition active:scale-95"
            >
              <span>📩</span>
              <span>SEND SMS FOR HELP</span>
            </a>
          </div>
        </div>

        {/* FOOTER ACTIONS & RETRY BUTTON */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-200 pt-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="w-full sm:w-auto rounded-xl border border-slate-300 bg-white hover:bg-slate-100 py-2 px-4 text-xs font-bold text-slate-700 transition"
            >
              🔄 Check Connection & Retry
            </button>
          )}

          {!isNetworkOffline && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto rounded-xl bg-slate-200 hover:bg-slate-300 py-2 px-4 text-xs font-bold text-slate-800 transition"
            >
              Close
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
