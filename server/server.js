const connectDB = require("./src/config/db");
const env = require("./src/config/env");
const app = require("./src/app");

const startServer = async () => {
  await connectDB();
  app.listen(env.port, () => {
    console.log(`Server listening on port ${env.port}`);
  });
};

startServer();