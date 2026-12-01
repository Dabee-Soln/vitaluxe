import { motion } from "framer-motion";
import { Link } from "react-router";
import { FaArrowRight, FaLeaf, FaAward } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-nexxuz-gold-100/50 via-nexxuz-bg to-white py-16 sm:py-24 border-b border-slate-200">
      {/* Background Glow Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-nexxuz-green-100/70 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-nexxuz-gold-100/60 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LHS: Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 text-center lg:text-left space-y-6"
          >
            <span className="inline-block bg-nexxuz-green-100 border border-nexxuz-green-600/30 text-nexxuz-green-900 font-header text-xs px-4 py-1.5 rounded-full uppercase tracking-widest font-bold">
              Clean • Sustainable • Competitive
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-header font-black tracking-tight text-slate-900 leading-tight">
              Your Wellness,{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-nexxuz-green-900 via-nexxuz-green-600 to-nexxuz-gold-600">
                Your Wealth,
              </span>{" "}
              Your Future
            </h1>

            <p className="text-slate-600 text-base sm:text-lg lg:text-xl font-body leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Empowering global health and financial independence through
              innovative botanical formulations and a transparent hybrid
              compensation plan.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/products"
                className="flex items-center justify-center gap-2 bg-nexxuz-green-900 hover:bg-nexxuz-green-950 text-white font-header font-bold px-8 py-3.5 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                Explore Products{" "}
                <FaArrowRight className="text-nexxuz-gold-400" />
              </Link>
              <Link
                to="/complan"
                className="bg-white border border-slate-300 hover:border-nexxuz-gold-500 text-slate-800 font-header font-bold px-8 py-3.5 rounded-xl transition-all shadow-xs hover:-translate-y-0.5"
              >
                Compensation Plan
              </Link>
            </div>
          </motion.div>

          {/* RHS: Group Product Lineup Image Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full bg-linear-to-tr from-nexxuz-green-900 via-nexxuz-green-800 to-nexxuz-gold-600/90 p-3 sm:p-4 rounded-3xl shadow-2xl border border-nexxuz-green-700/40">
              {/* Landscape Product Lineup Container */}
              <div className="relative overflow-hidden rounded-2xl bg-white aspect-16/10 flex items-center justify-center p-4 sm:p-6 shadow-inner">
                <img
                  src="/hero.png"
                  alt="Nexxuz Multinational Wellness Product Lineup"
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating Badge 1: Top Right */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-3 sm:-right-4 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-nexxuz-gold-100 flex items-center justify-center text-nexxuz-gold-600">
                  <FaAward className="text-lg" />
                </div>
                <div>
                  <p className="font-header text-xs font-bold text-slate-900">
                    100% Natural
                  </p>
                  <p className="text-[10px] text-slate-500 font-body">
                    NAFDAC Registered
                  </p>
                </div>
              </motion.div>

              {/* Floating Badge 2: Bottom Left */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-4 -left-3 sm:-left-4 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-nexxuz-green-100 flex items-center justify-center text-nexxuz-green-900">
                  <FaLeaf className="text-lg" />
                </div>
                <div>
                  <p className="font-header text-xs font-bold text-slate-900">
                    17 Ways to Earn
                  </p>
                  <p className="text-[10px] text-slate-500 font-body">
                    Hybrid Matrix Rewards
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
