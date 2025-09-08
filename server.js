const express = require("express");
const fetch = require("node-fetch"); // eski versiyonu kullanıyoruz çünkü daha stabil
const app = express();

// 🟢 Deprem Proxy
app.get("/deprem", async (req, res) => {
  try {
    const r = await fetch("https://api.orhanaydogdu.com.tr/deprem/live.php?limit=10");
    const data = await r.text();
    res.setHeader("Content-Type", "application/json");
    res.send(data);
  } catch (e) {
    res.status(500).send("Deprem API alınamadı: " + e.message);
  }
});

// 🔥 Yangın Proxy
app.get("/fires", async (req, res) => {
  try {
    const r = await fetch("https://firms.modaps.eosdis.nasa.gov/data/active_fire/viirs-snpp-c2/csv/VNP14IMGTDL_NRT_Global_24h.csv");
    const data = await r.text();
    res.setHeader("Content-Type", "text/csv");
    res.send(data);
  } catch (e) {
    res.status(500).send("Yangın API alınamadı: " + e.message);
  }
});

app.listen(3000, () => console.log("Proxy çalışıyor port:3000"));