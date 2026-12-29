const express = require("express");
const cors = require("cors");
const path = require("path");
const env = require("./config/env");
const routes = require("./routes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();
app.set("trust proxy", 1);

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "Sernite API running" });
});

app.post("/api/contacts", require("./middleware/validateSubmission")("contacts"));
app.post("/api/inquiries", require("./middleware/validateSubmission")("inquiries"));
app.use("/api", routes);
app.use("/api/manage", require("./routes/manageRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));

app.use(notFound);
app.use(errorHandler);

module.exports = app;


