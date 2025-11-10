const fs = require("fs");
const https = require("https");
const express = require("express");
const cors = require("cors");

const app = express();

// WebSite B (localhost:3000)에서 third-party 리소스 요청 허용
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// 1) /visit endpoint 로 사용자 방문시 쿠키 설정 (1st-party)
app.get("/visit", (req, res) => {
  res.cookie("ad_user", "dweb", {
    sameSite: "none",
    secure: true, // HTTPS 필수
  });
  res.send("<h2> WebServer A </br></br> 방문 완료 - ad_user cookie 설정 </h2>");
});

// 2) WebSite B에 들어가는 /banner endpoint (3rd-party)
app.get("/banner", (req, res) => {
  console.log("🍪 Cookies from browser:", req.headers.cookie || "(no cookie)");
  res.send('<div style="padding:10px;border:1px solid #999;"> 👠 (99💰) </br>👜 (500💰) </div>');
});

const options = {
  key: fs.readFileSync("server.key"),
  cert: fs.readFileSync("server.cert"),
};

https.createServer(options, app).listen(4000, () => {
  console.log("✅ WebServerA running on https://<EC2-IP>:4000");
});
