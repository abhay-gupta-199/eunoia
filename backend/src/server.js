require("dotenv").config();
const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI;

async function start() {
  try {
    await connectDB(MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.warn("MongoDB connection failed.", err.message);
  }

  const server = http.createServer(app);
  server.listen(PORT, () => {
    console.log(`Eunoia backend running on port ${PORT}`);
  });
}

start();
