import { useContext, useEffect } from "react";
import { PortfolioContext } from "./context/PortfolioContext";
import { ThemeContext } from "./context/ThemeContext";
import AddStock from "./components/AddStock";
import StockCard from "./components/StockCard";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const { stocks } = useContext(PortfolioContext);
  const { darkMode } = useContext(ThemeContext);

  // Apply dark/light mode to <body>
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  const totalInvestment = stocks.reduce(
    (acc, stock) => acc + stock.buyPrice * stock.quantity,
    0
  );

  const totalValue = stocks.reduce(
    (acc, stock) => acc + stock.currentPrice * stock.quantity,
    0
  );

  const totalProfit = totalValue - totalInvestment;

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Header with toggle */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">📈 WealthLens</h1>
        <ThemeToggle />
      </div>

      <AddStock />

      {/* Portfolio Summary */}
      <div
        className={`p-6 rounded-xl shadow-md mb-6 transition-colors duration-300 ${
          darkMode ? "bg-gray-700 text-gray-100" : "bg-white text-gray-900"
        }`}
      >
        <h2 className="text-xl font-bold">Portfolio Summary</h2>
        <p>Total Investment: ₹{totalInvestment}</p>
        <p>Current Value: ₹{totalValue}</p>
        <p
          className={`font-bold ${
            totalProfit >= 0 ? "text-green-500" : "text-red-500"
          }`}
        >
          Total P/L: ₹{totalProfit.toFixed(2)}
        </p>
      </div>

      {/* Stock Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {stocks.map((stock) => (
          <StockCard key={stock.id} stock={stock} />
        ))}
      </div>
    </div>
  );
}

export default App;
