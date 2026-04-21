const express = require("express");
const axios = require("axios");
const crypto = require("crypto");

const app = express();
app.use(express.json());

const config = {
  app_id: 2553,
  key1: "your_key1_here",
  key2: "your_key2_here",
  endpoint: "https://sb-openapi.zalopay.vn/v2/create"
};

// API tạo đơn hàng
app.post("/create-order", async (req, res) => {
  const embed_data = {};
  const items = [{}];
  const transID = Math.floor(Math.random() * 1000000);

  const order = {
    app_id: config.app_id,
    app_trans_id: `${Date.now()}_${transID}`,
    app_user: "demo",
    app_time: Date.now(),
    item: JSON.stringify(items),
    embed_data: JSON.stringify(embed_data),
    amount: 10000,
    description: `Demo order #${transID}`,
    bank_code: "zalopayapp"
  };

  const data = `${config.app_id}|${order.app_trans_id}|${order.app_user}|${order.amount}|${order.app_time}|${order.embed_data}|${order.item}`;
  order.mac = crypto.createHmac("sha256", config.key1).update(data).digest("hex");

  try {
    const result = await axios.post(config.endpoint, null, { params: order });
    res.json(result.data);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Callback từ ZaloPay
//app.post("/callback", (req, res) => {
app.post("https://underfoot-constant-duly.ngrok-free.dev/callback", (req, res) => {
  console.log("Callback data:", req.body);
  res.json({ return_code: 1, return_message: "OK" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
