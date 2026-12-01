import { motion } from "framer-motion";
import { CORE_VALUES } from "../data";
import { FaBullseye, FaEye } from "react-icons/fa";

export default function About() {
  return (
    <div className="py-16 space-y-20">
      {/* Page Header & Mission/Vision */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <span className="text-xs font-header uppercase tracking-widest text-nexxuz-gold-600 font-bold block">
            Corporate Overview
          </span>
          <h1 className="text-4xl sm:text-5xl font-header font-black text-slate-900 tracking-tight">
            About Nexxuz Multinational Ltd.
          </h1>
          <p className="text-slate-600 font-body text-lg leading-relaxed">
            Dedicated to promoting holistic wellness through organic natural
            science and structured wealth creation opportunities worldwide.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-nexxuz-green-100 flex items-center justify-center text-nexxuz-green-900 text-xl font-bold">
              <FaBullseye className="text-nexxuz-gold-600" />
            </div>
            <div>
              <span className="text-xs font-header uppercase tracking-widest text-nexxuz-gold-600 font-bold block mb-1">
                Our Purpose
              </span>
              <h2 className="text-2xl font-header font-bold text-slate-900">
                Our Mission
              </h2>
            </div>
            <p className="text-slate-600 font-body leading-relaxed">
              To provide innovative, high-quality wellness products that improve
              lives while creating sustainable opportunities for personal
              growth, financial empowerment, and community development
              worldwide.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-nexxuz-green-100 flex items-center justify-center text-nexxuz-green-900 text-xl font-bold">
              <FaEye className="text-nexxuz-gold-600" />
            </div>
            <div>
              <span className="text-xs font-header uppercase tracking-widest text-nexxuz-green-900 font-bold block mb-1">
                Our Destination
              </span>
              <h2 className="text-2xl font-header font-bold text-slate-900">
                Our Vision
              </h2>
            </div>
            <p className="text-slate-600 font-body leading-relaxed">
              To become a globally trusted leader in health and wellness,
              empowering millions of people to live healthier, more prosperous,
              and purpose-driven lives.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Core Values Section — CSS Background + Positioned Corner Mint Leaves */}
      <section className="relative py-16 sm:py-20 bg-slate-50 border-y border-slate-200 overflow-hidden">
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
          className="pointer-events-none select-none absolute -top-4 right-2 sm:right-8 w-36 sm:w-52 opacity-95 rotate-12 z-0"
        />

        {/* Bottom-Left Positioned Mint Leaf Accent */}
        <img
          src="/core-value-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-6 left-2 sm:left-8 w-36 sm:w-52 opacity-95 -rotate-45 z-0"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Slide-Style Title Block */}
          <div className="space-y-4">
            <div className="border-l-4 border-nexxuz-gold-500 pl-4">
              <span className="text-xs font-header uppercase tracking-widest text-nexxuz-gold-600 font-bold block mb-1">
                Our Foundation
              </span>
              <h2 className="text-3xl sm:text-4xl font-header font-black text-slate-800 tracking-tight">
                Core Values
              </h2>
            </div>

            {/* Navy Horizontal Rule */}
            <div className="h-2.5 w-full bg-nexxuz-navy-900 rounded-xs shadow-xs" />
          </div>

          {/* 4x2 Alternating Checkerboard Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val, idx) => {
              const row = Math.floor(idx / 4);
              const col = idx % 4;
              const isGreen = (row + col) % 2 === 0;

              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className={`p-7 rounded-md shadow-md transition-all flex flex-col justify-center min-h-47.5 text-white ${
                    isGreen
                      ? "bg-nexxuz-green-900 hover:bg-nexxuz-green-950"
                      : "bg-nexxuz-gold-500 hover:bg-nexxuz-gold-600"
                  }`}
                >
                  <h3 className="font-header font-extrabold text-xl mb-3 tracking-tight text-white">
                    {val.title}
                  </h3>
                  <p className="text-white/95 text-sm sm:text-base font-body leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
