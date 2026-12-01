import { motion } from "framer-motion";
import { Link } from "react-router";
import { FaArrowRight, FaBullseye, FaEye, FaShieldAlt } from "react-icons/fa";

export default function AboutSection() {
  return (
    <section className="relative py-20 overflow-hidden bg-nexxuz-bg border-y border-slate-200/70">
      {/* Subtle Mint Leaf CSS Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/core-value-bg.png')] bg-no-repeat bg-center bg-cover opacity-10 z-0"
      />

      {/* Top-Right Positioned Mint Leaf Accent */}
      <img
        src="/core-value-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-6 -right-6 w-44 sm:w-56 opacity-90 rotate-12 z-0"
      />

      {/* Bottom-Left Positioned Mint Leaf Accent */}
      <img
        src="/core-value-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-8 -left-8 w-44 sm:w-56 opacity-85 -rotate-45 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/95 backdrop-blur-xs rounded-3xl border border-slate-200/90 shadow-md p-8 sm:p-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Visual / Image Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="aspect-4/3 rounded-2xl bg-nexxuz-green-100/50 border border-nexxuz-green-600/20 overflow-hidden shadow-inner p-2">
                  <img
                    src="/about-img.png"
                    alt="Values, Mission, and Vision Signpost"
                    className="w-full h-full object-contain bg-white rounded-xl hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-5 -right-3 bg-nexxuz-green-900 text-white p-4 rounded-2xl shadow-xl border border-nexxuz-green-800 flex items-center gap-3"
                >
                  <div className="p-2.5 bg-nexxuz-gold-400 rounded-xl text-nexxuz-navy-950 font-bold">
                    <FaShieldAlt className="text-lg" />
                  </div>
                  <div>
                    <p className="font-header text-xs font-bold text-nexxuz-gold-300 uppercase tracking-wider">
                      Our Foundation
                    </p>
                    <p className="font-header text-sm font-black text-white">
                      Wellness First
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Content Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Clean Header */}
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-header uppercase tracking-widest text-nexxuz-gold-600 font-bold block mb-1">
                    Who We Are
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-header font-extrabold text-slate-900 tracking-tight leading-tight">
                    Pioneering Natural Health & Global Empowerment
                  </h2>
                </div>
                <div className="h-1.5 w-full bg-nexxuz-navy-900 rounded-full" />
              </div>

              <p className="text-slate-600 font-body text-base sm:text-lg leading-relaxed">
                Nexxuz Multinational Ltd. combines high-grade organic
                formulations with an inclusive compensation structure designed
                to elevate daily wellness, community growth, and economic
                potential.
              </p>

              {/* Alternating Green & Gold Cards */}
              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                <div className="p-5 rounded-xl bg-nexxuz-green-900 text-white shadow-sm space-y-1.5">
                  <div className="flex items-center gap-2 font-header text-base font-bold">
                    <FaBullseye className="text-nexxuz-gold-400" /> Our Mission
                  </div>
                  <p className="text-white/90 text-xs sm:text-sm font-body leading-relaxed line-clamp-3">
                    Providing innovative wellness products while creating
                    sustainable growth and financial empowerment worldwide.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-nexxuz-gold-500 text-white shadow-sm space-y-1.5">
                  <div className="flex items-center gap-2 font-header text-base font-bold">
                    <FaEye className="text-white" /> Our Vision
                  </div>
                  <p className="text-white/95 text-xs sm:text-sm font-body leading-relaxed line-clamp-3">
                    To become a globally trusted leader empowering millions to
                    live healthier, purpose-driven lives.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-nexxuz-green-900 hover:bg-nexxuz-green-950 text-white font-header font-bold text-sm px-6 py-3 rounded-xl shadow-xs transition-all hover:shadow-md hover:-translate-y-0.5"
                >
                  Read Our Full Story{" "}
                  <FaArrowRight className="text-nexxuz-gold-400 text-xs" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
