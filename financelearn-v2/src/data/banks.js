export const banks = [
  {
    id: "sbi",
    name: "State Bank of India",
    tagline: "India's Largest Public Sector Bank",
    about: "India's largest bank with 450M+ customers and a 70-year legacy.",
    stats: { established: "1955", hq: "Mumbai", branches: "22,000+", atms: "58,000+" },
    loans: [
      { type: "Home Loan", interest: "8.4% - 9.0%", processing: "0.35%", tenure: "30 yrs" },
      { type: "Car Loan", interest: "8.7% - 9.8%", processing: "0.45%", tenure: "7 yrs" },
      { type: "Personal Loan", interest: "10.5% - 12.5%", processing: "1-2%", tenure: "5 yrs" },
    ],
    official: "https://sbi.co.in",
  },
  {
    id: "hdfc",
    name: "HDFC Bank",
    tagline: "India's Leading Private Sector Bank",
    about: "HDFC Bank is India's largest private sector bank by assets.",
    stats: { established: "1994", hq: "Mumbai", branches: "8,000+", atms: "20,000+" },
    loans: [
      { type: "Home Loan", interest: "8.5% - 9.4%", processing: "0.50%", tenure: "30 yrs" },
      { type: "Car Loan", interest: "9.0% - 10.0%", processing: "0.50%", tenure: "7 yrs" },
      { type: "Personal Loan", interest: "10.75% - 24%", processing: "2.5%", tenure: "5 yrs" },
    ],
    official: "https://hdfcbank.com",
  },
  {
    id: "icici",
    name: "ICICI Bank",
    tagline: "Technology-First Banking",
    about: "ICICI Bank offers a wide range of banking products and financial services.",
    stats: { established: "1994", hq: "Mumbai", branches: "6,500+", atms: "16,000+" },
    loans: [
      { type: "Home Loan", interest: "8.75% - 9.8%", processing: "0.50%", tenure: "30 yrs" },
      { type: "Car Loan", interest: "9.1% - 10.5%", processing: "0.50%", tenure: "7 yrs" },
      { type: "Personal Loan", interest: "10.85% - 19%", processing: "2.25%", tenure: "6 yrs" },
    ],
    official: "https://icicibank.com",
  },
];
