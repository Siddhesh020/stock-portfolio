import axios from "axios";

export const getStockPrice = async (symbol) => {
  try {
    const response = await axios.get(
      `http://localhost:5000/api/stock/${symbol}`
    );

    return Number(response.data.price);
  } catch (error) {

    // Handle invalid stock
    if (error.response?.status === 404) {
      alert("Symbol not found on Yahoo Finance");
    } else {
      alert("Error fetching stock price");
    }

    throw error;
  }
};
