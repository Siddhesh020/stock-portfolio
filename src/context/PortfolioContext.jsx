import { createContext, useState, useEffect } from "react";
import { getStockPrice } from "../services/stockApi";

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("stocks");
    if (saved) {
      setStocks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("stocks", JSON.stringify(stocks));
  }, [stocks]);

  const addStock = async (symbol, quantity, buyPrice) => {
    try {
      const currentPrice = await getStockPrice(symbol);

      const newStock = {
        id: symbol,  // use symbol as unique ID
        symbol,
        quantity,
        buyPrice,
        currentPrice,
      };

      setStocks((prev) => [...prev, newStock]);
    } catch (error) {
      console.log("Stock not added");
    }
  };

  const deleteStock = (id) => {
    setStocks(stocks.filter((s) => s.id !== id));
  };

  return (
    <PortfolioContext.Provider
      value={{ stocks, addStock, deleteStock }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
