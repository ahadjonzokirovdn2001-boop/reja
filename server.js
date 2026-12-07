const http = require("http");
const mongodb = require("mongodb");

let db;

const connectionString =
  "mongodb+srv://ahadjonzokirovdn2001_db_user:ahad2001@plan.3l5rqz8.mongodb.net/";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR on connection MongoDB", err);
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;
      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;
      server.listen(PORT, function () {
        console.log(
          `The server is running successfuly on port: ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);
