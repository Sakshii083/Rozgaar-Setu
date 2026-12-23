import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { ASSISTANCE_CONTACT_1, ASSISTANCE_CONTACT_2 } from "../constants/assistance";

function Footer({ compact = false, workersPage = false }) {
  const { t, language, changeLanguage } = useLanguage();

  if (compact) {
    return (
      <footer className="border-t border-[#DCE6EF] bg-white py-1.5 px-4 sm:px-6 text-xs text-[#64748B] shrink-0">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#173B57]">Rozgaar Setu</span>
            <span>•</span>
            <span className="text-[11px]">{t("footer.tagline") || t("nav.tagline") || "Local Skills. Local Opportunities."}</span>
            <span className="hidden md:inline">•</span>
            <Link to="/assistance" className="hidden md:inline text-[11px] font-bold text-[#0F9D8A] hover:underline">
              📞 Helpline: {ASSISTANCE_CONTACT_1} / {ASSISTANCE_CONTACT_2}
            </Link>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-[#173B57]">
            <Link to="/assistance" className="font-bold text-amber-600 hover:text-amber-700">📞 Need Help?</Link>
            <Link to="/about" className="hover:text-[#0F9D8A]">{t("footer.about") || "About"}</Link>
            <Link to="/contact" className="hover:text-[#0F9D8A]">{t("footer.contact") || "Contact"}</Link>
            <Link to="/jobs" className="hover:text-[#0F9D8A]">{t("nav.jobs") || "Find Jobs"}</Link>
            <Link to="/workers" className="hover:text-[#0F9D8A]">{t("nav.workers") || "Find Workers"}</Link>
            <span className="text-slate-400">|</span>
            <span className="text-[11px] text-[#64748B]">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#173B57] text-white">
      <div className={`mx-auto max-w-7xl ${workersPage ? "px-4 py-5 sm:px-6 sm:py-6 lg:px-8" : "px-6 py-12 lg:px-8"}`}>
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 ${workersPage ? "gap-x-6 gap-y-5" : "gap-8"}`}>
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F9D8A] text-lg font-bold text-white shadow-md">
                R
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                Rozgaar<span className="text-[#F4B942]"> Setu</span>
              </span>
            </div>

            <p className={`${workersPage ? "mt-2 leading-5" : "mt-4 leading-6"} text-sm text-slate-300`}>
              {t("hero.description")}
            </p>

            <div className={`${workersPage ? "mt-2" : "mt-4"} flex items-center gap-2 text-xs text-slate-300`}>
              <span className="inline-block h-2 w-2 rounded-full bg-[#0F9D8A]"></span>
              <span>{t("nav.tagline") || "Local Opportunities • Direct Connections"}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#F4B942]">
              {t("common.explore") || "Explore"}
            </h3>
            <ul className={`${workersPage ? "mt-2 space-y-1.5" : "mt-4 space-y-2.5"} text-sm`}>
              <li>
                <Link to="/" className="text-slate-300 transition hover:text-white">
                  {t("nav.home") || "Home"}
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="text-slate-300 transition hover:text-white">
                  {t("nav.jobs") || "Find Jobs"}
                </Link>
              </li>
              <li>
                <Link to="/workers" className="text-slate-300 transition hover:text-white">
                  {t("nav.workers") || "Find Workers"}
                </Link>
              </li>
              <li>
                <Link to="/worker-register" className="text-slate-300 transition hover:text-white">
                  {t("nav.registerWorker") || "Worker Registration"}
                </Link>
              </li>
              <li>
                <Link to="/post-job" className="text-slate-300 transition hover:text-white">
                  {t("nav.postJob") || "Post Job"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#F4B942]">
              {t("footer.helpSupport") || "Help & Support"}
            </h3>
            <ul className={`${workersPage ? "mt-2 space-y-1.5" : "mt-4 space-y-2.5"} text-sm`}>
              <li>
                <Link to="/assistance" className="font-bold text-amber-300 transition hover:text-amber-200">
                  📞 Offline Assistance & Helpline
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 transition hover:text-white">
                  {t("footer.about") || "About Rozgaar Setu"}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 transition hover:text-white">
                  {t("footer.contact") || "Contact Support"}
                </Link>
              </li>
              <li className={`${workersPage ? "pt-1" : "pt-2"} text-xs text-slate-300`}>
                <span className="block font-bold text-white">📞 Assistance Contacts:</span>
                <span className="block font-mono text-amber-300">{ASSISTANCE_CONTACT_1}</span>
                <span className="block font-mono text-amber-300">{ASSISTANCE_CONTACT_2}</span>
              </li>
            </ul>
          </div>

          {/* Languages & Accessibility */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#F4B942]">
              {t("nav.language") || "Vernacular Support"}
            </h3>
            <p className={`${workersPage ? "mt-2" : "mt-4"} text-xs leading-5 text-slate-300`}>
              {t("footer.vernacularDesc") || "Rozgaar Setu supports Indian vernacular languages for easy access:"}
            </p>

            <div className={`${workersPage ? "mt-2 gap-1.5" : "mt-3 gap-2"} flex flex-wrap`}>
              {[
                { code: "en", label: "English" },
                { code: "hi", label: "हिन्दी" },
                { code: "kn", label: "ಕನ್ನಡ" },
                { code: "mr", label: "मराठी" },
                { code: "te", label: "తెలుగు" },
              ].map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`rounded-lg ${workersPage ? "px-2" : "px-2.5"} py-1 text-xs font-bold transition ${
                    language === lang.code
                      ? "bg-[#0F9D8A] text-white"
                      : "bg-slate-700/60 text-slate-300 hover:bg-slate-700 hover:text-white"
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={`${workersPage ? "mt-5 pt-3" : "mt-10 pt-6"} border-t border-slate-700/60 text-center text-xs text-slate-400`}>
          <p>© {new Date().getFullYear()} Rozgaar Setu. Local Employment Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
