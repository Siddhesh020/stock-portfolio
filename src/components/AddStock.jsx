import { useState, useContext } from "react";
import { PortfolioContext } from "../context/PortfolioContext";
import { ThemeContext } from "../context/ThemeContext";

function AddStock() {
  const { addStock } = useContext(PortfolioContext);
  const { darkMode } = useContext(ThemeContext);

  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!symbol || !quantity || !buyPrice) {
      alert("Please fill all fields");
      return;
    }

    await addStock(symbol.toUpperCase(), Number(quantity), Number(buyPrice));

    setSymbol("");
    setQuantity("");
    setBuyPrice("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`p-6 rounded-xl shadow-md mb-6 ${
        darkMode ? "bg-gray-700 text-gray-100" : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">Add Stock</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Symbol (e.g. SUZLON.NS)"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          className={`border p-2 rounded ${
            darkMode ? "bg-gray-800 text-gray-100 border-gray-600" : ""
          }`}
          required
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className={`border p-2 rounded ${
            darkMode ? "bg-gray-800 text-gray-100 border-gray-600" : ""
          }`}
          required
        />

        <input
          type="number"
          placeholder="Buy Price"
          value={buyPrice}
          onChange={(e) => setBuyPrice(e.target.value)}
          className={`border p-2 rounded ${
            darkMode ? "bg-gray-800 text-gray-100 border-gray-600" : ""
          }`}
          required
        />
      </div>

      <button
        type="submit"
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Stock
      </button>
    </form>
  );
}

export default AddStock;
