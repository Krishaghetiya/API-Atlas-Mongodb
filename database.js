const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://KrishaGhetiya:krisha123@test.liwupnw.mongodb.net/MVC1?retryWrites=true&w=majority"
);

const db = mongoose.connection;


db.once("connected", () => {
  console.log("MongoDB Atlas connected successfully");
});

module.exports = { db };
