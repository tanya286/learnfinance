import { useParams, Link } from "react-router-dom";
import { banks } from "../data/banks";

const PolicyDetails = () => {
  const { id } = useParams();
  const bank = banks.find((b) => b.id === id);

  if (!bank) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Policy Not Found</h2>
        <Link to="/policies" className="text-green-500 hover:underline">Back to Policies</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/policies" className="text-sm text-green-500 hover:underline mb-4 block">
        ← Back to Policies
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{bank.name}</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6">{bank.tagline}</p>

      <div className="grid sm:grid-cols-4 gap-3 mb-8">
        {Object.entries(bank.stats).map(([k, v]) => (
          <div key={k} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize mb-1">{k}</p>
            <p className="font-bold text-gray-900 dark:text-white">{v}</p>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Loan Products</h2>
      <div className="space-y-4">
        {bank.loans.map((loan, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">{loan.type}</h3>
            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Interest Rate</p>
                <p className="font-medium text-green-600">{loan.interest}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Processing Fee</p>
                <p className="font-medium text-gray-900 dark:text-white">{loan.processing}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Max Tenure</p>
                <p className="font-medium text-gray-900 dark:text-white">{loan.tenure}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PolicyDetails;
