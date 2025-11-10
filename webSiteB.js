const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <h1>WebServer B </h1>
    <p> 아래는 WebServer A에서 가지고 온 배너</p>
    <iframe src="https://52.79.53.89:4000/banner"
      width="400" height="120" style="border:1px solid #ccc;"></iframe>
  `);
});

app.listen(3000, () => {
  console.log("✅ WebServerB running on http://localhost:3000");
});
