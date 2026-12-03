import { Link } from "react-router";
import { FaMapMarkerAlt, FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const officeAddress = "5, Clement Isong Street, By APICO House, off Abak Road, Uyo, Akwa Ibom State. State, Nigeria";
  const googleMapsUrl = "https://maps.app.goo.gl/dB5mh2uqXKu68yZh9";

  return (
    <footer className="bg-nexxuz-navy-950 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Footer Logo & Info Slot */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src="/icon.png"
                alt="Nexxuz Brand Logo"
                className="w-9 h-9 object-contain"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <div>
                <span className="text-lg font-header font-bold tracking-wider text-white block leading-none">
                  NEXXUZ
                </span>
                <span className="text-[9px] font-header tracking-widest text-nexxuz-gold-400 uppercase font-semibold">
                  Multinational Ltd.
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Your wellness, your wealth, your future. Transforming lives
              through organic wellness formulations and sustainable empowerment
              models.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://web.facebook.com/Nexxuzmultinational"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexxuz Multinational on Facebook"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:bg-nexxuz-green-900 hover:text-nexxuz-gold-400 hover:border-nexxuz-gold-500/40 transition-all"
              >
                <FaFacebookF className="text-sm" />
              </a>
              <a
                href="https://www.instagram.com/nexxuzmultinational/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexxuz Multinational on Instagram"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:bg-nexxuz-green-900 hover:text-nexxuz-gold-400 hover:border-nexxuz-gold-500/40 transition-all"
              >
                <FaInstagram className="text-base" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-header font-bold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="hover:text-nexxuz-gold-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-nexxuz-gold-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-nexxuz-gold-400 transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/complan"
                  className="hover:text-nexxuz-gold-400 transition-colors"
                >
                  Compensation Plan
                </Link>
              </li>
              <li>
                <a
                  href="https://nexxmulti.com/default.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-nexxuz-gold-400 transition-colors"
                >
                  Distributor Login
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-header font-bold text-white mb-4">
              Wellness Products
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/products/liveup"
                  className="hover:text-nexxuz-gold-400 transition-colors"
                >
                  LiveUp Herbal Drink
                </Link>
              </li>
              <li>
                <Link
                  to="/products/noir-vigor"
                  className="hover:text-nexxuz-gold-400 transition-colors"
                >
                  Noir Vigor Ganoderma+
                </Link>
              </li>
              <li>
                <Link
                  to="/products/zestyl-man"
                  className="hover:text-nexxuz-gold-400 transition-colors"
                >
                  Zestyl Syrup
                </Link>
              </li>
              <li>
                <Link
                  to="/products/artemix-infusion"
                  className="hover:text-nexxuz-gold-400 transition-colors"
                >
                  Artemix Infusion
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-header font-bold text-white mb-4">
              Contact Us
            </h4>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 text-sm leading-relaxed text-slate-400 hover:text-nexxuz-gold-400 transition-colors"
            >
              <FaMapMarkerAlt className="text-nexxuz-gold-400 text-base mt-1 shrink-0 group-hover:scale-110 transition-transform" />
              <span>{officeAddress}</span>
            </a>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-center text-xs text-slate-500 font-header">
          © {new Date().getFullYear()} Nexxuz Multinational Ltd. All Rights
          Reserved.
        </div>
      </div>
    </footer>
  );
}