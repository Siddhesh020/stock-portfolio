import { useContext } from "react";
import { PortfolioContext } from "../context/PortfolioContext";
import { ThemeContext } from "../context/ThemeContext";

function StockCard({ stock }) {
  const { deleteStock } = useContext(PortfolioContext);
  const { darkMode } = useContext(ThemeContext);

  const investment = stock.buyPrice * stock.quantity;
  const currentValue = stock.currentPrice * stock.quantity;
  const profitLoss = currentValue - investment;

  return (
    <div
      className={`p-5 rounded-xl shadow-md ${
        darkMode ? "bg-gray-700 text-gray-100" : "bg-white text-gray-900"
      }`}
    >
      <h3 className="font-bold text-lg">{stock.symbol}</h3>

      <p>Quantity: {stock.quantity}</p>
      <p>Buy Price: ₹{stock.buyPrice.toFixed(2)}</p>
      <p>Current Price: ₹{stock.currentPrice.toFixed(2)}</p>
      <p>Invested Amount: ₹{investment.toFixed(2)}</p>
      <p>Total Value: ₹{currentValue.toFixed(2)}</p>

      <p
        className={`font-bold ${
          profitLoss >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {profitLoss >= 0 ? "Profit" : "Loss"}: ₹{profitLoss.toFixed(2)}
      </p>

      <button
        onClick={() => deleteStock(stock.id)}
        className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
}

export default StockCard;
