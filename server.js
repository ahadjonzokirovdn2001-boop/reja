console.log("Web serverni boshlash by Ahadjon");
const express = require("express");
const app = express();
const http = require("http");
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

app.get("/", function (req, res) {
  res.end(`<h1 style="color: blue;">WEB SERVERNI boshlash by Ahadjon</h1>`);
});

app.get("/gift", function (req, res) {
  res.end(`<h1 style="color: blue;">Siz sovg'alar bo'limidasiz</h1>`);
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
  console.log(`The server is running successfuly on port: ${PORT}`);
});
