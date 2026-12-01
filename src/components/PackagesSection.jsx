import { PACKAGES } from "../data";

export default function PackagesSection() {
  return (
    <section id="packages" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-xs font-header uppercase tracking-widest text-nexxuz-gold-600 font-bold block mb-2">
            Get Started
          </span>
          <h2 className="text-3xl sm:text-4xl font-header font-bold text-slate-900 mb-3">
            Entry Packages
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Select products that make up the required package PV. Conversion
            Rate: <strong>₦570 / PV</strong>.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className="bg-nexxuz-bg p-6 rounded-2xl border border-slate-200 flex flex-col justify-between hover:border-nexxuz-gold-500 hover:shadow-md transition-all"
            >
              <div>
                <h3 className="text-lg font-header font-bold text-nexxuz-green-900 mb-1">
                  {pkg.name}
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-header font-black text-slate-900">
                    {pkg.price}
                  </span>
                  <span className="text-xs font-header font-semibold text-nexxuz-gold-600">
                    ({pkg.usdPrice})
                  </span>
                </div>
                <div className="space-y-2 text-sm text-slate-600 border-t border-slate-200 pt-4">
                  <p>
                    <strong className="text-slate-900">PV:</strong> {pkg.pv} PV
                  </p>
                  <p>
                    <strong className="text-slate-900">
                      Direct Referral (30%):
                    </strong>{" "}
                    {pkg.referralBonus}
                  </p>
                  <p>
                    <strong className="text-slate-900">Binary Match:</strong>{" "}
                    {pkg.pairingMatch}
                  </p>
                  <p>
                    <strong className="text-slate-900">Max Daily Pairs:</strong>{" "}
                    {pkg.maxDailyPairs}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
