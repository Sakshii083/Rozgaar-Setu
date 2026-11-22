import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ASSISTANCE_CONTACT_1,
  ASSISTANCE_CONTACT_2,
  AREA_COORDINATORS,
  DEFAULT_SMS_TEMPLATE,
} from "../constants/assistance";
import { CITIES } from "../constants/cities";
import useOfflineStatus from "../hooks/useOfflineStatus";

export default function OfflineAssistance() {
  const { isOffline, checkConnection } = useOfflineStatus();
  const [selectedLocation, setSelectedLocation] = useState("Belgaum (Belagavi)");
  const [userRequirement, setUserRequirement] = useState("");
  const [userName, setUserName] = useState("");
  const [selectedContactPhone, setSelectedContactPhone] = useState(ASSISTANCE_CONTACT_1);

  const matchedCoordinator =
    AREA_COORDINATORS.find((c) => c.area === selectedLocation) ||
    AREA_COORDINATORS[0];

  const smsMessage = DEFAULT_SMS_TEMPLATE(userRequirement, selectedLocation, userName);
  const encodedSms = encodeURIComponent(smsMessage);
  const isIOS = typeof navigator !== "undefined" && /iPad|iPhone|iPod/.test(navigator.userAgent);
  const smsDelimiter = isIOS ? "&" : "?";
  const smsHref = `sms:${selectedContactPhone}${smsDelimiter}body=${encodedSms}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 sm:py-10">
        {/* Offline Status Alert if Network is Lost */}
        {isOffline && (
          <div className="mb-6 rounded-2xl border-2 border-rose-500 bg-rose-50 p-4 shadow-md flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h3 className="text-sm font-black text-rose-800">
                  NO INTERNET CONNECTION DETECTED
                </h3>
                <p className="text-xs text-rose-700">
                  You are viewing the offline emergency assistance system. All phone numbers and SMS features work without internet.
                </p>
              </div>
            </div>
            <button
              onClick={checkConnection}
              className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-rose-700"
            >
              Retry
            </button>
          </div>
        )}

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6EF] bg-white px-3 py-1 text-xs font-bold text-[#173B57] shadow-xs mb-3">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Direct Phone & SMS Support System
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-[#173B57] tracking-tight">
            Need Help? Call Rozgaar Setu
          </h1>

          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Internet connection is weak or unavailable? Don't worry! You can contact the Rozgaar Setu assistance team directly by phone or SMS. Tell us what job, worker, or service you need, and our human coordinators will help you.
          </p>
        </div>

        {/* TWO CONTACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {/* Card 1 */}
          <div className="rounded-2xl border-2 border-[#0F9D8A] bg-white p-6 shadow-md text-center flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-[#E8F7F4] px-3 py-1 text-xs font-bold text-[#0F9D8A]">
                Assistance Line 1
              </span>
              <div className="my-3 flex items-center justify-center gap-2">
                <span className="text-2xl">📞</span>
                <span className="text-2xl sm:text-3xl font-black text-[#173B57] tracking-wider">
                  {ASSISTANCE_CONTACT_1}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Direct phone helpline for worker/job assistance
              </p>
            </div>

            <a
              href={`tel:${ASSISTANCE_CONTACT_1}`}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#0F9D8A] hover:bg-[#0c8272] py-3 text-base font-black text-white shadow-md transition active:scale-95"
            >
              <span>📞</span>
              <span>CALL NOW</span>
            </a>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border-2 border-[#173B57] bg-white p-6 shadow-md text-center flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-[#173B57]">
                Assistance Line 2
              </span>
              <div className="my-3 flex items-center justify-center gap-2">
                <span className="text-2xl">📞</span>
                <span className="text-2xl sm:text-3xl font-black text-[#173B57] tracking-wider">
                  {ASSISTANCE_CONTACT_2}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Direct phone helpline for local employers & questions
              </p>
            </div>

            <a
              href={`tel:${ASSISTANCE_CONTACT_2}`}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#173B57] hover:bg-[#0f2638] py-3 text-base font-black text-white shadow-md transition active:scale-95"
            >
              <span>📞</span>
              <span>CALL NOW</span>
            </a>
          </div>
        </div>

        {/* REGIONAL COORDINATOR SELECTOR */}
        <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-5 mb-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="text-base font-black text-amber-950">
                📍 Connect with Your Local Area Coordinator
              </h2>
              <p className="text-xs text-amber-900">
                Select your area to get your dedicated regional coordinator's contact details.
              </p>
            </div>
            <span className="text-xs font-bold text-amber-800 bg-amber-200/70 px-2.5 py-1 rounded-full self-start">
              7 Locations Active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-5">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Select Location:
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full rounded-xl border border-amber-300 bg-white p-2.5 text-xs sm:text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-amber-500"
              >
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-7 bg-white rounded-xl p-3 border border-amber-200 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#173B57]">
                  {matchedCoordinator.coordinatorName}
                </p>
                <p className="text-sm font-black text-[#0F9D8A]">
                  {matchedCoordinator.phone}
                </p>
                <p className="text-[10px] text-slate-500">
                  Regional support for {matchedCoordinator.area}
                </p>
              </div>

              <a
                href={`tel:${matchedCoordinator.phone}`}
                className="rounded-xl bg-[#0F9D8A] hover:bg-[#0c8272] px-4 py-2 text-xs font-bold text-white shadow-xs transition"
              >
                Call Coordinator
              </a>
            </div>
          </div>
        </div>

        {/* SMS ASSISTANCE FORM */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-black text-slate-900">
              💬 Send SMS For Help (Works Without Internet)
            </h2>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
              No Data Plan Required
            </span>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Patil"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2.5 text-xs outline-none focus:bg-white focus:border-[#0F9D8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Send SMS to Line
                </label>
                <select
                  value={selectedContactPhone}
                  onChange={(e) => setSelectedContactPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2.5 text-xs font-bold text-slate-800 outline-none focus:bg-white"
                >
                  <option value={ASSISTANCE_CONTACT_1}>Line 1: {ASSISTANCE_CONTACT_1}</option>
                  <option value={ASSISTANCE_CONTACT_2}>Line 2: {ASSISTANCE_CONTACT_2}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Your Requirement or Question
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Need a skilled mason for 3 days in Khanapur / Looking for driving jobs"
                value={userRequirement}
                onChange={(e) => setUserRequirement(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2.5 text-xs outline-none focus:bg-white focus:border-[#0F9D8A]"
              />
            </div>

            <div className="rounded-xl bg-[#F7F9FC] border border-slate-200 p-3 text-xs text-slate-700">
              <span className="font-bold text-[#173B57]">Prepared SMS Message: </span>
              <p className="mt-1 font-mono text-[11px] text-slate-600 bg-white p-2 rounded-lg border border-slate-200">
                {smsMessage}
              </p>
            </div>

            <a
              href={smsHref}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#F4B942] hover:bg-[#e5ad3a] py-3 text-sm font-black text-[#172B4D] shadow-md transition active:scale-95"
            >
              <span>📩</span>
              <span>SEND SMS FOR HELP</span>
            </a>
          </div>
        </div>
      </main>

      <Footer compact={false} />
    </div>
  );
}
