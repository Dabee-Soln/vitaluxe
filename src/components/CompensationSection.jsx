import { EARNING_STREAMS, RANKS, STOCKISTS } from "../data";
import PackagesSection from "./PackagesSection";

export default function CompensationSection() {
  return (
    <div id="compensation" className="py-16 space-y-20">
      {/* Entry Packages */}
      <PackagesSection />

      <div className="max-w-7xl mx-auto px-4 space-y-24">
        {/* 17 Ways to Earn */}
        <div>
          <div className="text-center mb-14">
            <span className="text-xs font-header uppercase tracking-widest text-nexxuz-gold-600 font-bold block mb-2">
              Earning Opportunities
            </span>
            <h2 className="text-3xl sm:text-4xl font-header font-bold text-slate-900 mb-3">
              17 Ways to Earn
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              A clean, sustainable, and competitive hybrid compensation plan
              designed to reward retail, team growth, and executive leadership.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EARNING_STREAMS.map((stream) => (
              <div
                key={stream.id}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-nexxuz-green-600/40 transition-all"
              >
                <span className="text-xs font-header font-bold text-nexxuz-green-900 bg-nexxuz-green-100 px-3 py-1 rounded-full">
                  Stream {stream.id}
                </span>
                <h3 className="text-lg font-header font-bold text-slate-900 mt-3 mb-2">
                  {stream.name}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {stream.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Rank Advancement */}
        <div id="ranks">
          <div className="text-center mb-10">
            <span className="text-xs font-header uppercase tracking-widest text-nexxuz-gold-600 font-bold block mb-2">
              Career Progression
            </span>
            <h2 className="text-3xl font-header font-bold text-slate-900">
              Rank Advancement & Award Summary
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse bg-white text-sm">
              <thead>
                <tr className="bg-nexxuz-green-900 text-white font-header">
                  <th className="p-4">Rank</th>
                  <th className="p-4">Package Req</th>
                  <th className="p-4">Team Req</th>
                  <th className="p-4">Lesser Leg PV</th>
                  <th className="p-4 text-nexxuz-gold-300">
                    Award / Incentive
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {RANKS.map((r) => (
                  <tr
                    key={r.rank}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-4 font-header font-bold text-slate-900">
                      {r.rank}
                    </td>
                    <td className="p-4">{r.packReq}</td>
                    <td className="p-4">{r.teamReq}</td>
                    <td className="p-4 text-nexxuz-green-900 font-bold">
                      {r.pvReq}
                    </td>
                    <td className="p-4 font-header font-bold text-nexxuz-gold-600">
                      {r.reward}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stockist Opportunities */}
        <div id="stockists">
          <div className="text-center mb-10">
            <span className="text-xs font-header uppercase tracking-widest text-nexxuz-gold-600 font-bold block mb-2">
              Distribution Centers
            </span>
            <h2 className="text-3xl font-header font-bold text-slate-900">
              Stockist Opportunities
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Sponsor a stockist and earn <strong>10% of the total PVs</strong>{" "}
              allocated to the stockist category referred.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STOCKISTS.map((st) => (
              <div
                key={st.type}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div>
                  <h3 className="text-lg font-header font-bold text-nexxuz-green-900 mb-2">
                    {st.type}
                  </h3>
                  <p className="text-slate-600 text-sm mb-1">
                    Investment:{" "}
                    <strong className="text-slate-900">{st.investment}</strong>
                  </p>
                  <p className="text-nexxuz-gold-600 text-sm font-header font-bold">
                    {st.commission}
                  </p>
                </div>
                <p className="text-xs text-slate-500 border-t border-slate-100 pt-3">
                  {st.requirement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
