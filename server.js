console.log("Web serverni boshlash by Ahadjon");
const express = require("express");
const app = express();
const http = require("http");
const fs = require("fs");

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
  if (err) {
    console.log("ERROR:", err);
  } else {
    user = JSON.parse(data);
  }
});
//******************************************************** */

//1 KIRISH KODLAR

app.use(express.static("public"));
// bu yerda buning manosi public har qanday brauzerdan krib kelayotgan zaproslar public foldir ochiq degani.

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
/************************************************************************** */

// 2  Sesion kodlar

/*************************************************************** */

//3 Views kodlar

app.set("views", "views");
app.set("view engine", "ejs");
/**************************************************** */

//4 Routing kodlar

app.post("/create-item", (req, res) => {
  // console.log(req.body);
  // res.json({ test: "success " });
});

app.get("/author", (req, res) => {
  res.render("author", { user: user });
});

app.get("/", function (req, res) {
  res.render("reja");
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
  console.log(
    `The server is running successfuly on port: ${PORT}, http://localhost:${PORT}`,
  );
});
