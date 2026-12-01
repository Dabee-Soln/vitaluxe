import { useMemo } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { PRODUCTS } from "../data";
import { shuffleArray } from "../utils/utils";
import { FaArrowRight } from "react-icons/fa";

export default function ProductsSection({ limit }) {
  const displayedProducts = useMemo(() => {
    if (limit) {
      return shuffleArray(PRODUCTS).slice(0, limit);
    }
    return PRODUCTS;
  }, [limit]);

  return (
    <section className="py-20 bg-nexxuz-green-900 text-white border-y border-nexxuz-green-800 my-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-header uppercase tracking-widest text-nexxuz-gold-400 font-bold block mb-2">
              Natural Formulations
            </span>
            <h2 className="text-3xl sm:text-4xl font-header font-bold text-white">
              Premium Wellness Products
            </h2>
            <p className="text-nexxuz-green-100 text-sm sm:text-base mt-2 max-w-xl">
              Botanical formulations crafted for everyday health, sustained
              energy, and holistic well-being.
            </p>
          </div>

          {limit && (
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-header text-sm font-bold text-nexxuz-gold-400 hover:text-nexxuz-gold-300 transition-colors self-start sm:self-auto"
            >
              View All Products <FaArrowRight />
            </Link>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProducts.map((prod, idx) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between text-slate-800 border border-nexxuz-green-800/20"
            >
              <div className="h-52 bg-slate-50 flex items-center justify-center p-4 border-b border-slate-100">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="max-h-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/300x200/e8f5ee/084227?text=Nexxuz+Product";
                  }}
                />
              </div>

              <div className="p-6 flex flex-col grow justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-header font-bold text-nexxuz-gold-600 uppercase tracking-wider">
                      {prod.category}
                    </span>
                    <span className="text-xs font-header font-bold bg-nexxuz-green-100 text-nexxuz-green-900 px-2.5 py-0.5 rounded-full">
                      PV: {prod.pv}
                    </span>
                  </div>
                  <h3 className="text-lg font-header font-bold text-slate-900 mt-1 mb-2">
                    {prod.name}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                    {prod.shortDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <span className="text-xl font-header font-bold text-nexxuz-green-900">
                      {prod.price}
                    </span>
                    {prod.usdPrice && (
                      <span className="text-xs font-header text-slate-400 ml-2">
                        ({prod.usdPrice})
                      </span>
                    )}
                  </div>
                  <Link
                    to={`/products/${prod.id}`}
                    className="bg-nexxuz-gold-400 hover:bg-nexxuz-gold-500 text-nexxuz-navy-950 font-header text-sm font-bold px-4 py-2 rounded-lg transition-colors shadow-xs"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
