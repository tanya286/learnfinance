import { useState } from "react";
import { banks } from "../data/banks";

const PolicyModal = ({ bank, onClose }) => (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
    <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full p-6 max-h-[80vh] overflow-y-auto">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">{bank.name}</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xl">✕</button>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{bank.about}</p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        {Object.entries(bank.stats).map(([k, v]) => (
          <div key={k} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{k}</p>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{v}</p>
          </div>
        ))}
      </div>
      <a
        href={bank.official}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-green-500 hover:underline"
      >
        Visit official website →
      </a>
    </div>
  </div>
);

const BankCard = ({ bank }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{bank.name}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{bank.tagline}</p>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="text-green-600 text-sm font-medium hover:underline"
          >
            View Details →
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          {bank.loans.map((loan, i) => (
            <div key={i} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
              <h4 className="text-sm font-medium mb-2 text-gray-900 dark:text-white">{loan.type}</h4>
              <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                <li>Interest: {loan.interest}</li>
                <li>Processing: {loan.processing}</li>
                <li>Tenure: {loan.tenure}</li>
              </ul>
            </div>
          ))}
        </div>
      </div>
      {open && <PolicyModal bank={bank} onClose={() => setOpen(false)} />}
    </>
  );
};

const Policies = () => {
  const [search, setSearch] = useState("");

  const filtered = banks.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-xl font-semibold mb-1">Financial Policies & Guidelines</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Compare banking, investment, and government policies
        </p>

        <div className="flex gap-2 mb-6">
          <input
            placeholder="Search banks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <select className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm">
            <option>All Categories</option>
            <option>Banking</option>
            <option>Investment</option>
            <option>Government</option>
          </select>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold mb-3 text-gray-900 dark:text-white text-sm">Quick Navigation</h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                {["Banking Policies", "Government Schemes", "Investment Policies", "Consumer Protection"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold mb-3 text-gray-900 dark:text-white text-sm">Download Center</h3>
              <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                {["Policy Handbook", "Interest Chart", "Tax Guide"].map((item) => (
                  <div key={item} className="flex justify-between hover:text-green-500 cursor-pointer transition-colors">
                    {item} <span>⬇</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="md:col-span-3 space-y-4">
            {filtered.length > 0 ? filtered.map((bank) => (
              <BankCard key={bank.id} bank={bank} />
            )) : (
              <div className="text-center py-12 text-gray-400 dark:text-gray-500">
                <p className="text-3xl mb-2">🔍</p>
                <p>No banks found matching "{search}"</p>
              </div>
            )}

            {/* Comparison table */}
            <div className="mt-4 p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">Compare Home Loan Policies</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-gray-500 dark:text-gray-400">
                    <tr>
                      <th className="text-left py-2">Bank</th>
                      <th className="text-center py-2">Interest Rate</th>
                      <th className="text-center py-2">Processing Fee</th>
                      <th className="text-center py-2">Max Tenure</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-800 dark:text-gray-200">
                    {banks.map((b, i) => (
                      <tr key={b.id} className="border-t border-gray-200 dark:border-gray-700">
                        <td className="py-2 font-medium">{b.name}</td>
                        <td className="text-center text-green-600">{b.loans[0].interest}</td>
                        <td className="text-center">{b.loans[0].processing}</td>
                        <td className="text-center">{b.loans[0].tenure}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Policies;
