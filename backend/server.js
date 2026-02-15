const express = require("express");
// Importing axios for HTTP requests and cors for handling cross-origin requests
const axios = require("axios");
// Importing cors to allow cross-origin requests from the frontend
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/stock/:symbol", async (req, res) => {
  try {
    const { symbol } = req.params;

    const response = await axios.get(
      `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}`
    );

    const result = response.data?.chart?.result;

    // NEW VALIDATION
    if (!result || result.length === 0) {
      return res.status(404).json({ error: "Symbol not found on Yahoo Finance" });
    }

    const price = result[0].meta.regularMarketPrice;

    if (!price) {
      return res.status(404).json({ error: "Invalid or unlisted stock" });
    }

    res.json({ price });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Failed to fetch price" });
  }
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
